// The same engine serves the Pages UI and the numerical parity tests in Node.
(function (root) {
  "use strict";
  const TIE = 1e-12;

  function sum(values) {
    let total = 0, correction = 0;
    for (const value of values) {
      const next = total + value;
      correction += Math.abs(total) >= Math.abs(value) ? (total - next) + value : (value - next) + total;
      total = next;
    }
    return total + correction;
  }

  function period(method, days, memory, columns, objective) {
    const daily = [], missing = [], missingFills = [];
    const scenarioValues = columns.map(() => []);
    let fills = 0;
    for (const day of days) {
      const account = method.accounts[memory]?.[day];
      if (!account || columns.some(col => !Number.isFinite(account.net[col]))) {
        missing.push(day);
        continue;
      }
      const net = columns.map(col => account.net[col]);
      daily.push(sum(net));
      net.forEach((v, i) => scenarioValues[i].push(v));
      if (columns.some(col => !Number.isInteger(account.fills[col]))) missingFills.push(day);
      else fills += sum(columns.map(col => account.fills[col]));
    }
    const totals = scenarioValues.map(sum);
    if (missing.length) return {score: null, net: null, totals: null, missing, missingFills};
    const net = sum(daily);
    let score = net;
    if (objective === "worst") score = Math.min(...totals);
    if (objective === "hjb") {
      // trainer/controller_optim.py::_score_candidate_on_days uses 2 fills per day.
      const downside = Math.sqrt(sum(daily.map(v => Math.min(0, v) ** 2)) / days.length);
      score = missingFills.length ? null : net - 0.15 * days.length * downside - (fills < 2 * days.length ? 0.02 : 0);
    }
    return {score, net, totals, missing, missingFills};
  }

  function place(rows) {
    rows.sort((a, b) => b.score - a.score);
    const ranked = [];
    let i = 0;
    while (i < rows.length) {
      let end = i + 1;
      while (end < rows.length && rows[i].score - rows[end].score <= TIE) end++;
      const tied = rows.slice(i, end).sort((a, b) => a.order - b.order);
      for (const row of tied) ranked.push({...row, rank: i + 1});
      i = end;
    }
    return ranked;
  }

  function choose(weights) {
    return weights.indexOf(Math.max(...weights));
  }

  // Port of adaptive/settled_experts.py. Each fee/latency case owns its own weights.
  // The next account is chosen before the current day's outcomes are read.
  function fixedShare(methods, prefix, later, memory, columns) {
    if (methods.length < 2) return null;
    const n = methods.length;
    const states = columns.map(() => Array(n).fill(1 / n));
    const history = [];
    let lastObserved = null;
    for (const day of [...prefix, ...later]) {
      const selected = states.map(choose);
      const rows = methods.map(m => m.accounts[memory]?.[day]);
      const full = rows.every(r => r && columns.every(c => Number.isFinite(r.net[c])));
      if (day > prefix[prefix.length - 1]) {
        history.push({
          day, asOf: lastObserved, ids: selected.map(i => methods[i].id),
          net: selected.map((i, j) => rows[i]?.net[columns[j]] ?? null), updated: full,
        });
      }
      if (!full) continue;
      columns.forEach((col, j) => {
        const cash = rows.map(r => r.net[col]);
        const lo = Math.min(...cash), hi = Math.max(...cash);
        const range = hi - lo;
        const scale = Number.isFinite(range) ? 1 : Math.max(Math.abs(lo), Math.abs(hi));
        const gains = cash.map(v => hi === lo ? 0 : (v / scale - lo / scale) / (hi / scale - lo / scale));
        const updated = states[j].map((w, i) => w * 2 ** gains[i]);
        const normalizer = sum(updated);
        states[j] = updated.map(v => (15 / 16) * v / normalizer + 1 / (16 * n));
      });
      lastObserved = day;
    }
    const totals = columns.map((_, j) => history.some(r => r.net[j] === null) ? null : sum(history.map(r => r.net[j])));
    return {history, totals, net: totals.includes(null) ? null : sum(totals)};
  }

  function searchStrategies(data, config) {
    const days = data.calendars[config.calendar], memory = String(config.memory);
    if (!Array.isArray(days) || !Number.isInteger(config.split) || config.split < 1 || config.split >= days.length) {
      throw new Error("invalid_splits");
    }
    if (!["1", "3"].includes(memory) || !["any", "one", "multi"].includes(config.training ?? "any") ||
        !["fixed", "manifest"].includes(config.protocol) ||
        !["net", "worst", "hjb"].includes(config.objective)) throw new Error("invalid_settings");
    const requested = config.scenarios;
    if (!Array.isArray(requested) || !requested.length || requested.some(s => !data.scenarios.includes(s)) ||
        new Set(requested).size !== requested.length) throw new Error("invalid_scenarios");
    const scenarios = data.scenarios.filter(s => requested.includes(s));
    const columns = scenarios.map(s => data.scenarios.indexOf(s));
    const prefix = days.slice(0, config.split), later = days.slice(config.split);
    const selectedIds = new Set(config.ids ?? data.methods.map(m => m.id));
    if ([...selectedIds].some(id => !data.methods.some(m => m.id === id))) throw new Error("invalid_settings");
    const excluded = [], eligible = [], trials = [];
    data.methods.forEach((method, order) => {
      let reason;
      if (method.protocol !== config.protocol) reason = "protocol";
      else if (config.training && config.training !== "any" && method.training !== config.training) reason = "training";
      else if (!selectedIds.has(method.id)) reason = "unchecked";
      if (reason) {
        excluded.push({id: method.id, reason, days: []});
        return;
      }
      const train = period(method, prefix, memory, columns, config.objective);
      if (train.score === null) {
        excluded.push({
          id: method.id, reason: train.missing.length ? "no_accounts" : "no_fills",
          days: train.missing.length ? train.missing : train.missingFills,
        });
        return;
      }
      eligible.push(method);
      trials.push({id: method.id, order, score: train.score, train});
    });
    const ranked = place(trials);
    const winner = ranked[0]?.id ?? null;
    // Freeze the choice before reading any later account, even its availability.
    const validation = winner ? period(data.methods.find(m => m.id === winner), later, memory, columns, config.objective) : null;
    return {
      mode: "strategies", archive_sha256: data.archive_sha256,
      config: {...config, scenarios, ids: data.methods.filter(m => selectedIds.has(m.id)).map(m => m.id)},
      prefix, later, ranked, excluded, winner, ties: ranked.filter(r => r.rank === 1).map(r => r.id),
      validation, adaptive: fixedShare(eligible, prefix, later, memory, columns),
    };
  }

  function searchForecasts(data, config) {
    const grid = data.forecast;
    const days = config.rank === "both" ? grid.rank : grid.rank.slice(0, 1);
    if (!["both", "first"].includes(config.rank) ||
        !["any", "static", "relax", "oscillator", "mlp", "neural_de"].includes(config.family) ||
        !["any", "original", "flow", "all"].includes(config.bank) ||
        ![0, 5, 15, 30].includes(config.horizon)) throw new Error("invalid_settings");
    const trials = [];
    const available = grid.candidates.filter(c => (config.family === "any" || c.config.family === config.family) &&
      (config.bank === "any" || c.config.bank === config.bank) && (!config.horizon || c.horizon_s === config.horizon));
    function skill(c, d) {
      const row = c.per_day[d];
      if (!row || !(row.n > 0) || !(row.zero_rmse_bp > 0) ||
          !Number.isFinite(row.zero_rmse_bp) || !Number.isFinite(row.rmse_bp)) return null;
      return 1 - (row.rmse_bp / row.zero_rmse_bp) ** 2;
    }
    const excluded = [];
    available.forEach((c, order) => {
      const id = [c.config.family, c.candidate_order, c.horizon_s].join("/");
      const scores = days.map(d => skill(c, d));
      if (scores.includes(null)) { excluded.push(id); return; }
      trials.push({id, order, config: c.config, horizon: c.horizon_s, score: sum(scores) / scores.length, scores});
    });
    // The release grid is in family, configuration, horizon order, which is its documented tie order.
    const ranked = place(trials), winner = ranked[0] ?? null;
    const later = grid.rank.slice(days.length);
    const best = winner && available.find(c => [c.config.family, c.candidate_order, c.horizon_s].join("/") === winner.id);
    const validation = best ? later.map(day => ({day, ...best.per_day[day], skill: skill(best, day)})) : [];
    return {
      mode: "forecasts", grid_sha256: data.grid_sha256, config, fit: grid.train, prefix: days, later,
      ranked, excluded, winner: winner?.id ?? null, ties: ranked.filter(r => r.rank === 1).map(r => r.id), validation,
    };
  }

  // Lab priors have no published catalogue order. Resolve equally scored replays by stable ID.
  function rankLabPriors(trials) {
    const ordered = trials.slice().sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    if (!ordered.length || ordered.some(row => !Number.isFinite(row.score))) {
      throw new Error("No complete comparison of eligible adapter priors.");
    }
    return place(ordered.map((row, order) => ({...row, order})));
  }

  const api = {searchStrategies, searchForecasts, rankLabPriors};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.OlivieOptimizer = api;
})(globalThis);
