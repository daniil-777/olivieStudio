/* Chronological, single-account P&L at recorded session closes. */
(() => {
  "use strict";

  const accounts = ["base", "higher_fees", "delay_50ms", "combined"];

  function curveData(rows, history, calendar, account, measure) {
    const dates = history.calendars[calendar];
    const index = history.scenarios.indexOf(account);
    if (index < 0 || !dates || !["cumulative", "session"].includes(measure)) {
      throw new Error("Unknown P&L scenario, calendar or measure");
    }
    const counts = { full: 0, partial: 0, single: 0, unanchored: 0, missing: 0 };
    let min = 0, max = 0;
    const series = rows.map(row => {
      // The pre-task panel records a separate calibration for the overlapping January date.
      const record = history.methods[row.id]?.[calendar === "d12" ? "d12" : "days"] || {};
      let sum = 0, n = 0, drawn = 0;
      const points = dates.map(day => {
        const receipt = record[day];
        const net = receipt?.[1]?.[index];
        if (!Number.isFinite(net)) {
          // After a missing date we cannot determine cumulative P&L from the common start.
          sum = null;
          return { net: null, cumulative: null, value: null, source: null };
        }
        n++;
        if (sum !== null) sum += net;
        const value = measure === "cumulative" ? sum : net;
        if (value !== null) {
          drawn++;
          min = Math.min(min, value);
          max = Math.max(max, value);
        }
        return { net, cumulative: sum, value, source: receipt[0] };
      });
      const coverage = drawn === dates.length ? "full" : drawn > 1 ? "partial" : drawn ? "single" : n ? "unanchored" : "missing";
      counts[coverage]++;
      return { id: row.id, name: row.name, tick: row.tick_regime, points, observed: n, drawn, coverage };
    });
    return { dates, series, counts, min, max };
  }

  // A missing session starts a new path segment. No missing value becomes a zero.
  function segments(points) {
    const result = [];
    let current = [];
    points.forEach(({ value }, i) => {
      if (value === null) current = [];
      else {
        if (!current.length) result.push(current);
        current.push([i, value]);
      }
    });
    return result;
  }

  if (typeof module === "object" && module.exports) module.exports = { curveData, segments };
  if (typeof customElements === "undefined") return;

  const sourceUrl = new URL("method-pnl-history.json", document.currentScript.src);
  let reading;
  function loadHistory() {
    if (!reading) reading = fetch(sourceUrl).then(response => {
      if (!response.ok) throw new Error("Missing dated P&L");
      return response.json();
    }).then(data => {
      if (data.version !== 1 || data.liquidity_memory_s !== 1 || !data.methods ||
          accounts.some((scenario, i) => data.scenarios?.[i] !== scenario) ||
          !["all", "task", "monthly", "d12"].every(key => data.calendars?.[key]?.length > 1)) {
        throw new Error("Unexpected dated P&L schema");
      }
      return data;
    }).catch(error => { reading = null; throw error; });
    return reading;
  }

  const copy = {
    en: {
      account: "Scenario account", accounts: ["Base", "Higher fees", "50 ms delay", "Combined stress"],
      period: "Recorded sessions", calendars: ["January + L26 · 27", "Task pair · 2", "L26 monthly · 26", "D12 pre-task · 12"],
      measure: "Measure", cumulative: "Cumulative P&L", session: "Session P&L", method: "Highlight method", all: "All methods",
      date: "Read values on", values: "Method values", name: "Method", day: "Session net, BTC", sum: "Cumulative, BTC",
      observed: "Dates recorded", source: "Source", receipt: "Replay receipt", ledger: "Dated benchmark ledger",
      tick: "Price ticks", recorded: "Recorded ticks", fixed: "Fixed $0.50", unknown: "Unreported", none: "—",
      history: "Recorded accounts", loading: "Loading dated accounts…", failed: "Dated accounts could not be loaded.", retry: "Retry",
      catalog: "The benchmark catalog could not be loaded.", empty: "No methods match the current filters.",
      noPoints: "This selection has no plottable values.", currency: "Net BTC", full: "full", partial: "partial", single: "single point", unanchored: "start missing", missing: "no dates",
      caption: "One point is one session close. The horizontal axis gives equal space to the listed sessions.",
      inclusive: "January 30 is the task’s fit day. February 1 is the design day and the first L26 session. Training scope varies by method.",
      d12: "D12 uses its own archived calibration for the twelve sessions from March 2022 to January 2023, including January 30.",
      monthly: "L26 contains 26 historical first-of-month sessions from February 2023 through March 2025.",
      cumulNote: "Each curve starts with the first session’s net P&L and stops at the first missing account.",
      scope: "Historical replay, 1 s liquidity memory. Horizontal bars include methods with aggregate totals only.",
      dataLink: "Download dated accounts (JSON)",
      dailyNote: "Each point is that session’s net P&L. Lines connect adjacent recorded sessions.",
      tally: (label, n) => n + " " + label, methods: n => n + " methods", details: n => "Method values (" + n + ")", graph: "Comparison of recorded scenario account results",
    },
    ru: {
      account: "Сценарий исполнения", accounts: ["Базовый", "Повышенные комиссии", "Задержка 50 мс", "Комиссии и задержка"],
      period: "Торговые сессии", calendars: ["Январь + L26 · 27", "Даты задачи · 2", "По месяцам, L26 · 26", "До задачи, D12 · 12"],
      measure: "Показатель", cumulative: "С начала периода", session: "За сессию", method: "Выделить метод", all: "Все методы",
      date: "Значения на дату", values: "Значения по методам", name: "Метод", day: "За сессию, BTC", sum: "С начала периода, BTC",
      observed: "Даты с данными", source: "Источник", receipt: "Протокол исполнения", ledger: "Реестр результатов по датам",
      tick: "Шаг цены", recorded: "По записи", fixed: "Фикс. $0,50", unknown: "Не указан", none: "—",
      history: "Результаты по сессиям", loading: "Загружаются результаты по датам…", failed: "Не удалось загрузить результаты по датам.", retry: "Повторить",
      catalog: "Не удалось загрузить каталог методов.", empty: "Нет методов, соответствующих фильтрам.",
      noPoints: "Для выбранных условий нет точек на графике.", currency: "Чистый результат, BTC",
      full: "все даты", partial: "часть дат", single: "одна точка", unanchored: "нет начальной даты", missing: "нет данных",
      caption: "Точка соответствует закрытию сессии. На горизонтальной оси сессии расположены через равные интервалы.",
      inclusive: "Для задачи обучение приходится на 30 января. 1 февраля — день разработки и первая сессия L26. Период обучения зависит от метода.",
      d12: "Для 12 сессий D12 с марта 2022 г. по январь 2023 г., включая 30 января, использовалась отдельная калибровка из архива.",
      monthly: "Выборка L26 охватывает 26 торговых сессий в первый день месяца с февраля 2023 г. по март 2025 г.",
      cumulNote: "Накопление начинается с результата первой сессии и прерывается при первом пропуске данных.",
      scope: "В историческом воспроизведении ликвидность учитывается в течение 1 с. На диаграмме с полосами также видны методы, для которых опубликованы только итоги периода.",
      dataLink: "Скачать результаты по датам (JSON)",
      dailyNote: "Точка показывает чистый результат за одну сессию. Линия соединяет соседние сессии при наличии данных.",
      tally: (label, n) => label + " — " + n, methods: n => "Методов — " + n, details: n => "Значения по методам (" + n + ")", graph: "Сравнение результатов методов по одному сценарию",
    },
  };

  const svgNS = "http://www.w3.org/2000/svg";
  function svgNode(tag, attributes, label) {
    const el = document.createElementNS(svgNS, tag);
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
    if (label !== undefined) el.textContent = label;
    return el;
  }
  function options(select, choices, value) {
    // Preserve the focused native control across language and filter changes.
    select.replaceChildren(...choices.map(([key, label]) => new Option(label, key)));
    select.value = value;
  }
  const lineColor = id => {
    let hash = 0;
    for (const char of id) hash = (Math.imul(31, hash) + char.charCodeAt(0)) | 0;
    const palette = ["--accent-blue-ink", "--pos-ink", "--neg-ink", "--purple-accent",
      "--warn-ink", "--mp-aqua", "--mp-indigo", "--mp-rose"];
    return "var(" + palette[Math.abs(hash) % palette.length] + ")";
  };

  class PnlCurves extends HTMLElement {
    connectedCallback() {
      if (!this.firstElementChild) {
        this.innerHTML = `<div class="mp-curve-controls">
          <label><span data-label="account"></span><select data-curve-account></select></label>
          <label><span data-label="period"></span><select data-curve-calendar></select></label>
          <label><span data-label="measure"></span><select data-curve-measure></select></label>
        </div><div class="mp-curve-coverage" data-curve-coverage aria-live="polite"></div>
        <div data-curve-message role="status"></div><button type="button" data-curve-retry hidden></button>
        <div data-curve-content>
          <div class="mp-curve-readers"><label><span data-label="method"></span><select data-curve-method></select></label>
            <label><span data-label="date"></span><select data-curve-day></select></label></div>
          <svg class="mp-curve-svg" data-curve-svg role="img"></svg>
          <p class="mp-curve-caption"></p><p class="mp-curve-selected" aria-live="polite"></p>
          <details class="mp-curve-details"><summary></summary><div class="mp-curve-table"></div><a data-curve-source download="method-pnl-history.json"></a></details>
        </div>`;
        this.rows = [];
        this.catalogStatus = "loading";
        this.account = "base"; this.calendar = "all"; this.measure = "cumulative";
        this.selectedMethod = ""; this.day = "2023-02-01";
        this.accountSelect = this.querySelector("[data-curve-account]");
        this.calendarSelect = this.querySelector("[data-curve-calendar]");
        this.measureSelect = this.querySelector("[data-curve-measure]");
        this.methodSelect = this.querySelector("[data-curve-method]");
        this.daySelect = this.querySelector("[data-curve-day]");
        this.svg = this.querySelector("svg");
        this.addEventListener("change", event => {
          const select = event.target;
          if (select === this.accountSelect) {
            this.account = select.value;
            this.dispatchEvent(new CustomEvent("olivie:pnlsort", { bubbles: true, detail: { metric: this.account, order: "desc" } }));
          } else if (select === this.calendarSelect) this.calendar = select.value;
          else if (select === this.measureSelect) this.measure = select.value;
          else if (select === this.methodSelect) this.selectedMethod = select.value;
          else if (select === this.daySelect) this.day = select.value;
          this.render();
        });
        this.svg.addEventListener("click", event => {
          const id = event.target.closest("[data-curve-id]")?.dataset.curveId;
          if (id) { this.selectedMethod = this.selectedMethod === id ? "" : id; this.render(); }
        });
        this.querySelector("details").addEventListener("toggle", () => this.renderValues());
        this.querySelector("[data-curve-retry]").addEventListener("click", () => this.read());
        this.read();
      }
      if (typeof ResizeObserver === "function") {
        this.resizeObserver = new ResizeObserver(([entry]) => {
          const width = Math.round(entry.contentRect.width);
          if (!width || width === this.graphWidth) return;
          this.graphWidth = width;
          // draw() can change the observed SVG's height at the compact breakpoint.
          // Apply it in the next frame, after the browser has delivered this resize.
          if (!this.resizeFrame) {
            this.resizeFrame = requestAnimationFrame(() => {
              this.resizeFrame = 0;
              this.draw();
            });
          }
        });
        this.resizeObserver.observe(this.svg);
      }
    }

    disconnectedCallback() {
      this.resizeObserver?.disconnect();
      if (this.resizeFrame) cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = 0;
      this.graphWidth = 0;
    }

    async read() {
      this.failed = false;
      this.render();
      try { this.history = await loadHistory(); }
      catch { this.failed = true; }
      this.render();
    }

    update(rows, status) {
      this.rows = rows;
      this.catalogStatus = status;
      this.render();
    }

    render() {
      if (this.hidden || !this.svg) return;
      this.locale = document.documentElement.lang === "ru" ? "ru" : "en";
      const t = this.t = copy[this.locale];
      this.number = new Intl.NumberFormat(this.locale, { maximumFractionDigits: 6, signDisplay: "exceptZero" });
      this.querySelectorAll("[data-label]").forEach(el => { el.textContent = t[el.dataset.label]; });
      options(this.accountSelect, accounts.map((key, i) => [key, t.accounts[i]]), this.account);
      options(this.calendarSelect, ["all", "task", "monthly", "d12"].map((key, i) => [key, t.calendars[i]]), this.calendar);
      options(this.measureSelect, ["cumulative", "session"].map(key => [key, t[key]]), this.measure);
      const retry = this.querySelector("[data-curve-retry]");
      retry.hidden = !this.failed;
      retry.textContent = t.retry;
      const content = this.querySelector("[data-curve-content]");
      const ready = this.history && this.catalogStatus === "ready" && this.rows.length > 0;
      content.hidden = !ready;
      const message = this.querySelector("[data-curve-message]");
      const coverage = this.querySelector("[data-curve-coverage]");
      if (!ready) {
        this.data = null;
        coverage.textContent = "";
        message.textContent = this.catalogStatus === "unavailable" ? t.catalog : this.failed ? t.failed : this.catalogStatus === "ready" && !this.rows.length ? t.empty : t.loading;
        return;
      }
      this.data = curveData(this.rows, this.history, this.calendar, this.account, this.measure);
      const { counts, dates, series } = this.data;
      if (!series.some(row => row.id === this.selectedMethod)) this.selectedMethod = "";
      if (!dates.includes(this.day)) this.day = dates[dates.length - 1];
      coverage.textContent = [t.methods(series.length), ...Object.entries(counts).filter(([, n]) => n > 0).map(([k, n]) => t.tally(t[k], n))].join(" · ");
      for (const [key, value] of Object.entries(counts)) coverage.dataset[key] = value;
      message.textContent = counts.missing + counts.unanchored === series.length ? t.noPoints : "";
      const name = row => window.OlivieI18n?.t(row.name) ?? row.name;
      options(this.methodSelect, [["", t.all], ...series.map(row => [row.id, name(row)])], this.selectedMethod);
      options(this.daySelect, dates.map(day => [day, this.formatDay(day)]), this.day);
      const scopeNote = this.calendar === "monthly" || this.calendar === "d12" ? t[this.calendar] : t.inclusive;
      this.querySelector(".mp-curve-caption").textContent = [
        window.OlivieMethodPnl.accountDescription(this.account, this.locale), t.caption, scopeNote,
        this.measure === "session" ? t.dailyNote : t.cumulNote, t.scope,
      ].join(" ");
      const source = this.querySelector("[data-curve-source]");
      source.href = sourceUrl;
      source.textContent = t.dataLink;
      this.querySelector("summary").textContent = t.details(series.length);
      const selected = series.find(row => row.id === this.selectedMethod);
      const pt = selected?.points[dates.indexOf(this.day)];
      this.querySelector(".mp-curve-selected").textContent = selected ? [name(selected), this.formatDay(this.day), t.day + " " + this.fmt(pt.net), t.sum + " " + this.fmt(pt.cumulative)].join(" · ") : "";
      this.draw();
      this.renderValues();
    }

    fmt(value) { return value === null ? this.t.none : this.number.format(value); }
    formatDay(day) {
      this.dateFormatter ||= {};
      this.dateFormatter[this.locale] ||= new Intl.DateTimeFormat(this.locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
      return this.dateFormatter[this.locale].format(new Date(day + "T00:00:00Z"));
    }

    draw() {
      if (!this.data || this.hidden) return;
      const { series, dates, min, max } = this.data;
      const t = this.t;
      const width = this.graphWidth || this.svg.clientWidth || 760;
      const height = width < 550 ? 225 : 288;
      const left = width < 400 ? 40 : 48, right = 12, top = 24, bottom = height - 32;
      const delta = max - min || 1;
      const lo = min - delta * .055, hi = max + delta * .07;
      const x = i => left + (width - left - right) * i / (dates.length - 1);
      const y = value => top + (hi - value) / (hi - lo) * (bottom - top);
      this.svg.setAttribute("viewBox", [0, 0, width, height].join(" "));
      this.svg.setAttribute("height", height);
      this.svg.setAttribute("aria-label", [t.graph, t.accounts[accounts.indexOf(this.account)], t[this.measure]].join(" · "));
      const fragment = document.createDocumentFragment();
      fragment.append(svgNode("text", { x: 1, y: 13 }, t.currency));
      // Match the horizontal chart's evenly spaced units and keep the plotted range tight.
      const ticks = window.OlivieMethodPnl.scaleFor([min, max]).ticks.filter(tick => tick >= lo && tick <= hi);
      for (const tick of ticks) {
        const position = y(tick);
        fragment.append(svgNode("line", { x1: left, x2: width - right, y1: position, y2: position, class: tick === 0 ? "mp-zero-line" : "mp-grid-line" }));
        fragment.append(svgNode("text", { x: left - 5, y: position + 3, "text-anchor": "end" }, new Intl.NumberFormat(this.locale, { maximumFractionDigits: 2 }).format(tick)));
      }
      const selectedAt = dates.indexOf(this.day);
      fragment.append(svgNode("line", { x1: x(selectedAt), x2: x(selectedAt), y1: top, y2: bottom, class: "mp-date-line" }));
      const groups = [...series].sort((a, b) => Number(a.id === this.selectedMethod) - Number(b.id === this.selectedMethod));
      for (const method of groups) {
        if (!method.drawn) continue;
        const chosen = method.id === this.selectedMethod;
        const group = svgNode("g", { "data-curve-id": method.id, "data-drawn": method.drawn, stroke: lineColor(method.id), class: chosen ? "is-chosen" : this.selectedMethod ? "is-muted" : "" });
        group.append(svgNode("title", {}, window.OlivieI18n?.t(method.name) ?? method.name));
        for (const run of segments(method.points)) {
          if (run.length > 1) {
            const path = run.map(([i, value], j) => (j ? "L" : "M") + x(i).toFixed(2) + "," + y(value).toFixed(2)).join(" ");
            group.append(svgNode("path", { d: path, fill: "none", "data-points": run.length }));
          }
          // Endpoints identify partial runs and isolated observations. A highlighted line
          // exposes every measured close at full contrast.
          const marks = chosen ? run : run.length === 1 ? run : [run[0], run[run.length - 1]];
          for (const [i, value] of marks) {
            const dot = svgNode("circle", { cx: x(i), cy: y(value), r: chosen ? 3.2 : 2.0, fill: lineColor(method.id), "data-day": dates[i] });
            dot.append(svgNode("title", {}, this.formatDay(dates[i]) + " · " + this.fmt(value) + " BTC"));
            group.append(dot);
          }
        }
        fragment.append(group);
      }
      const indices = width > 520 && dates.length > 4 ? [0, Math.floor(dates.length / 2), dates.length - 1] : [0, dates.length - 1];
      for (const index of indices) {
        const anchor = index === 0 ? "start" : index === dates.length - 1 ? "end" : "middle";
        fragment.append(svgNode("text", { x: x(index), y: height - 9, "text-anchor": anchor }, this.formatDay(dates[index])));
      }
      this.svg.replaceChildren(fragment);
    }

    renderValues() {
      const details = this.querySelector("details");
      if (!details?.open || !this.data || this.hidden) return;
      const t = this.t;
      const table = document.createElement("table");
      table.setAttribute("aria-label", t.values + " · " + this.formatDay(this.day));
      const header = table.createTHead().insertRow();
      for (const caption of [t.name, t.day, t.sum, t.observed, t.source, t.tick]) {
        const th = document.createElement("th"); th.scope = "col"; th.textContent = caption; header.append(th);
      }
      const body = table.createTBody();
      const dayIndex = this.data.dates.indexOf(this.day);
      for (const method of this.data.series) {
        const row = body.insertRow(); row.dataset.curveRow = method.id;
        const pt = method.points[dayIndex];
        const name = document.createElement("th");
        name.scope = "row"; name.textContent = window.OlivieI18n?.t(method.name) ?? method.name; row.append(name);
        for (const value of [pt.net, pt.cumulative]) {
          const cell = row.insertCell(); cell.textContent = this.fmt(value);
          if (value !== null) { cell.dataset.btc = String(value); cell.title = String(value) + " BTC"; }
        }
        row.insertCell().textContent = method.observed + " / " + this.data.dates.length;
        row.insertCell().textContent = t[pt.source] ?? t.none;
        row.insertCell().textContent = method.tick === "recorded" ? t.recorded : method.tick === "fixed_050" ? t.fixed : t.unknown;
      }
      this.querySelector(".mp-curve-table").replaceChildren(table);
    }
  }
  customElements.define("olivie-pnl-curves", PnlCurves);
})();
