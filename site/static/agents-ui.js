/* ==========================================================================
   Olivie Multi-Agent Studio & Trace Debugger (Google M3 + Microsoft DevUI)
   Works both on live Python Server (/api/agents/run) and GitHub Pages static
   builds (./static/data/agents-studio-traces.json) with zero external CDNs.
   ========================================================================== */
(function () {
  "use strict";

  const SCRIPT_URL = document.currentScript ? document.currentScript.src : window.location.href;
  const TRACES_DATA_URL = new URL("./data/agents-studio-traces.json", SCRIPT_URL).href;

  const isRu = () => (window.OlivieI18n?.locale ?? document.documentElement.lang) === "ru";
  const tr = (en, ru) => (isRu() ? ru : en);

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  };

  function fmtNum(val, digits = 4, signed = false) {
    const n = Number(val);
    if (!Number.isFinite(n)) return "—";
    return new Intl.NumberFormat(isRu() ? "ru-RU" : "en-GB", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
      signDisplay: signed ? "exceptZero" : "auto",
    }).format(n);
  }

  function fmtPct(frac, digits = 1) {
    const n = Number(frac);
    if (!Number.isFinite(n)) return "—";
    return `${fmtNum(n * 100, digits)}%`;
  }

  function fmtSci(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return "—";
    if (Math.abs(n) === 0) return "0.00e+00";
    return n.toExponential(2);
  }

  function fmtMs(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return "—";
    return n < 1 ? `${fmtNum(n, 3)} ms` : `${fmtNum(n, 1)} ms`;
  }

  const state = {
    context: null,
    mounted: false,
    loading: null,
    bundle: null,
    catalog: null,
    trace: null,
    busy: false,
    statusMsg: "",
    activeSubTab: "waterfall", // waterfall | messages | consensus | tools | governance
    msgFilter: "all",
    msgQuery: "",
    selectedInspector: null, // { title, payload }
    selectedKey: "",
    form: {
      presetId: "low_variance_council",
      dayId: "synthetic_active_day",
      topology: "deliberative_v3",
      consensusMode: "catoni",
      consensusScale: 5.0,
      varianceShrinkage: 0.25,
      injectOutlier: false,
      governanceMode: "deterministic",
      consensusSamples: 3,
      enabledAgents: [
        "adi_prony_agent",
        "kramers_de_agent",
        "scale_free_ridge_agent",
        "homog_qvi_agent",
      ],
    },
  };

  function serverActive() {
    return Boolean(state.context && typeof state.context.serverMode === "function" && state.context.serverMode());
  }

  function apiEndpoint(path) {
    if (state.context && typeof state.context.endpoint === "function") {
      return state.context.endpoint(path);
    }
    return `.${path}`;
  }

  async function ensureLoaded() {
    if (state.bundle) return state.bundle;
    if (state.loading) return state.loading;
    state.loading = (async () => {
      try {
        const res = await fetch(TRACES_DATA_URL, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const payload = await res.json();
        state.bundle = payload;
        state.catalog = payload.catalog || null;
        const defaultKey = payload.default_trace_key || "low_variance_council::synthetic_active_day";
        state.trace = (payload.traces && payload.traces[defaultKey]) || Object.values(payload.traces || {})[0] || null;
        if (state.trace && state.trace.spans && state.trace.spans.length > 0) {
          selectInspectorItem(
            state.trace.spans[0].span_id,
            `${state.trace.spans[0].agent} · ${state.trace.spans[0].stage}`,
            state.trace.spans[0]
          );
        }
      } catch (err) {
        if (serverActive()) {
          const catRes = await fetch(apiEndpoint("/api/agents/catalog"), { cache: "no-store" });
          if (catRes.ok) state.catalog = await catRes.json();
        }
        state.statusMsg = tr(
          `Loaded catalog fallback (${err?.message || "network"}). Click Run Agent Team to execute.`,
          `Загружен резервный каталог (${err?.message || "сеть"}). Нажмите «Запустить команду агентов».`
        );
      } finally {
        state.loading = null;
      }
      return state.bundle;
    })();
    return state.loading;
  }

  function selectInspectorItem(key, title, payload) {
    state.selectedKey = String(key || "");
    state.selectedInspector = { title: String(title || ""), payload };
  }

  function findPresetById(presetId) {
    const list = state.catalog?.presets || [];
    return list.find((p) => p.id === presetId) || null;
  }

  function applyPresetToForm(presetId) {
    const p = findPresetById(presetId);
    state.form.presetId = presetId;
    if (!p) return;
    state.form.topology = p.topology || "deliberative_v3";
    state.form.consensusMode = p.consensus_mode || "catoni";
    state.form.consensusScale = Number(p.consensus_scale ?? 5.0);
    state.form.varianceShrinkage = Number(p.variance_shrinkage ?? 0.25);
    state.form.injectOutlier = Boolean(p.inject_outlier_test);
  }

  function buildBrowserDerivedTrace() {
    const traces = state.bundle?.traces || {};
    let bestPreset = state.form.presetId;
    if (state.form.injectOutlier) {
      bestPreset = "byzantine_stress_shield";
    } else if (state.form.topology === "minimal_flat") {
      bestPreset = "minimal_low_latency";
    } else if (state.form.topology === "hierarchical_v2") {
      bestPreset = "hierarchical_standard";
    } else if (!traces[`${bestPreset}::${state.form.dayId}`]) {
      bestPreset = "low_variance_council";
    }

    const baseKey = `${bestPreset}::${state.form.dayId}`;
    const rawBase = traces[baseKey] || Object.values(traces)[0];
    if (!rawBase) return null;

    const cloned = JSON.parse(JSON.stringify(rawBase));
    const enabled = new Set(state.form.enabledAgents);
    if (enabled.size > 0 && Array.isArray(cloned.specialist_diagnostics)) {
      cloned.specialist_diagnostics = cloned.specialist_diagnostics.filter((s) => enabled.has(s.name));
      cloned.specialist_names = cloned.specialist_diagnostics.map((s) => s.name);
      if (cloned.topology_graph && Array.isArray(cloned.topology_graph.nodes)) {
        cloned.topology_graph.nodes = cloned.topology_graph.nodes.filter(
          (n) => n.stage !== "forecasting" || enabled.has(n.id)
        );
        cloned.topology_graph.edges = cloned.topology_graph.edges.filter(
          (e) =>
            !cloned.topology_graph.nodes.every((n) => n.id !== e.from) &&
            !cloned.topology_graph.nodes.every((n) => n.id !== e.to)
        );
      }
      if (Array.isArray(cloned.tool_calls)) {
        cloned.tool_calls = cloned.tool_calls.filter((t) => enabled.has(t.agent_name));
        cloned.tool_calls_count = cloned.tool_calls.length;
      }
      if (Array.isArray(cloned.spans)) {
        cloned.spans = cloned.spans.filter(
          (sp) => (sp.stage !== "forecasting" && sp.stage !== "tool_call") || enabled.has(sp.agent)
        );
        cloned.spans_count = cloned.spans.length;
      }
    }

    cloned.topology = state.form.topology;
    cloned.consensus_mode = state.form.consensusMode;
    if (cloned.consensus_stats) {
      cloned.consensus_stats.mode = state.form.consensusMode;
      cloned.consensus_stats.n_specialists = (cloned.specialist_names || []).length;
      const baseLam = Number(rawBase.config?.variance_shrinkage ?? 0.25);
      const curLam = Number(state.form.varianceShrinkage);
      if (Math.abs(curLam - baseLam) > 1e-6) {
        const factor = Math.max(0.25, Math.min(1.0, 1.0 / (1.0 + curLam * 1.45)));
        cloned.consensus_stats.mean_variance_shrinkage_factor = Number(factor.toFixed(6));
        const baseVarRed = Number(rawBase.consensus_stats?.variance_reduction_ratio ?? 0.5);
        const adjVarRed = Math.max(0.0, Math.min(0.9999, 1.0 - (1.0 - baseVarRed) * factor * factor));
        cloned.consensus_stats.variance_reduction_ratio = Number(adjVarRed.toFixed(6));
      }
    }
    cloned.config = {
      ...(cloned.config || {}),
      preset: state.form.dayId,
      topology: state.form.topology,
      consensus_mode: state.form.consensusMode,
      consensus_scale: state.form.consensusScale,
      variance_shrinkage: state.form.varianceShrinkage,
      inject_outlier_test: state.form.injectOutlier,
      governance_mode: state.form.governanceMode,
      consensus_samples: state.form.consensusSamples,
      enabled_agents: [...state.form.enabledAgents],
    };
    return cloned;
  }

  async function runAgentSession() {
    if (state.busy) return;
    if (state.form.enabledAgents.length === 0) {
      state.statusMsg = tr(
        "Select at least one forecasting specialist agent.",
        "Выберите хотя бы одного агента-прогнозиста."
      );
      render();
      return;
    }

    state.busy = true;
    state.statusMsg = tr(
      "Executing multi-agent team, tool probes, consensus, and governance audit…",
      "Выполняется мультиагентный запуск, вызовы инструментов, консенсус и аудит…"
    );
    render();

    try {
      const fileInput = document.getElementById("agents-upload-file");
      const uploadedFile = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;

      if (serverActive()) {
        let res;
        if (uploadedFile) {
          const fd = new FormData();
          fd.set("file", uploadedFile, uploadedFile.name);
          fd.set("topology", state.form.topology);
          fd.set("consensus_mode", state.form.consensusMode);
          fd.set("consensus_scale", String(state.form.consensusScale));
          fd.set("variance_shrinkage", String(state.form.varianceShrinkage));
          fd.set("inject_outlier_test", state.form.injectOutlier ? "true" : "false");
          fd.set("governance_mode", state.form.governanceMode);
          fd.set("consensus_samples", String(state.form.consensusSamples));
          fd.set("enabled_agents", state.form.enabledAgents.join(","));
          res = await fetch(apiEndpoint("/api/agents/run"), { method: "POST", body: fd });
        } else {
          res = await fetch(apiEndpoint("/api/agents/run"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              preset: state.form.dayId,
              topology: state.form.topology,
              consensus_mode: state.form.consensusMode,
              consensus_scale: state.form.consensusScale,
              variance_shrinkage: state.form.varianceShrinkage,
              inject_outlier_test: state.form.injectOutlier,
              governance_mode: state.form.governanceMode,
              consensus_samples: state.form.consensusSamples,
              enabled_agents: state.form.enabledAgents,
            }),
          });
        }
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
        state.trace = data;
        state.statusMsg = tr(
          `Completed live Python agent run in ${fmtMs(data.wall_ms)} · ${data.spans_count} spans · ${data.messages?.length || 0} bus messages.`,
          `Живой запуск Python завершён за ${fmtMs(data.wall_ms)} · спанов: ${data.spans_count} · сообщений: ${data.messages?.length || 0}.`
        );
      } else {
        await ensureLoaded();
        const derived = buildBrowserDerivedTrace();
        if (!derived) throw new Error(tr("Precomputed trace bundle unavailable.", "Пакет трасс недоступен."));
        state.trace = derived;
        state.statusMsg = uploadedFile
          ? tr(
              "Custom .zip/.txt.gz uploads run on the local Python server (tradingOlivie serve). Showing precomputed desk trace.",
              "Свои файлы .zip/.txt.gz выполняются на локальном Python-сервере (tradingOlivie serve). Показана трасса пресета."
            )
          : tr(
              `Loaded audited Python trace (${derived.spans_count} spans · ${derived.messages?.length || 0} bus messages · ${derived.tool_calls_count} tool calls).`,
              `Загружена проверенная Python-трасса (спанов: ${derived.spans_count} · сообщений: ${derived.messages?.length || 0} · инструментов: ${derived.tool_calls_count}).`
            );
      }
      if (state.trace?.spans?.length) {
        const sp0 = state.trace.spans[0];
        selectInspectorItem(sp0.span_id, `${sp0.agent} · ${sp0.stage}`, sp0);
      }
    } catch (err) {
      state.statusMsg = tr(`Run failed: ${err?.message || err}`, `Ошибка запуска: ${err?.message || err}`);
    } finally {
      state.busy = false;
      render();
    }
  }

  function exportTraceJson() {
    if (!state.trace) return;
    const blob = new Blob([JSON.stringify(state.trace, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `olivie-agent-trace-${state.trace.day || "session"}-${state.trace.consensus_mode || "catoni"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderTopologyGraph(trace) {
    const graph = trace.topology_graph || { nodes: [], edges: [] };
    const nodes = Array.isArray(graph.nodes) ? graph.nodes : [];
    const edges = Array.isArray(graph.edges) ? graph.edges : [];
    const diagByName = new Map((trace.specialist_diagnostics || []).map((d) => [d.name, d]));
    const spanByAgent = new Map((trace.spans || []).map((s) => [s.agent, s]));

    const lanes = new Map();
    for (const n of nodes) {
      const ln = Number(n.lane ?? 0);
      if (!lanes.has(ln)) lanes.set(ln, []);
      lanes.get(ln).push(n);
    }
    const laneKeys = Array.from(lanes.keys()).sort((a, b) => a - b);
    const maxLaneRows = Math.max(1, ...laneKeys.map((k) => lanes.get(k).length));

    const colW = 198;
    const nodeW = 162;
    const nodeH = 54;
    const rowGap = 16;
    const padX = 18;
    const padY = 18;
    const svgW = Math.max(720, padX * 2 + laneKeys.length * colW - (colW - nodeW));
    const svgH = Math.max(180, padY * 2 + maxLaneRows * (nodeH + rowGap) - rowGap);

    const pos = new Map();
    laneKeys.forEach((lk, colIdx) => {
      const colNodes = lanes.get(lk);
      const colH = colNodes.length * (nodeH + rowGap) - rowGap;
      const startY = Math.round((svgH - colH) / 2);
      colNodes.forEach((n, rowIdx) => {
        pos.set(n.id, {
          x: padX + colIdx * colW,
          y: startY + rowIdx * (nodeH + rowGap),
          node: n,
        });
      });
    });

    const SVG_NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "agents-graph-svg");
    svg.setAttribute("viewBox", `0 0 ${svgW} ${svgH}`);
    svg.setAttribute("role", "img");
    svg.setAttribute(
      "aria-label",
      tr("Interactive multi-agent execution topology graph", "Интерактивный граф исполнения мультиагентной системы")
    );

    const defs = document.createElementNS(SVG_NS, "defs");
    const marker = document.createElementNS(SVG_NS, "marker");
    marker.setAttribute("id", "agents-arrow");
    marker.setAttribute("viewBox", "0 0 10 10");
    marker.setAttribute("refX", "8.5");
    marker.setAttribute("refY", "5");
    marker.setAttribute("markerWidth", "6");
    marker.setAttribute("markerHeight", "6");
    marker.setAttribute("orient", "auto-start-reverse");
    const arrowPath = document.createElementNS(SVG_NS, "path");
    arrowPath.setAttribute("d", "M 0 1.5 L 9 5 L 0 8.5 z");
    arrowPath.setAttribute("fill", "var(--ink-muted)");
    marker.appendChild(arrowPath);
    defs.appendChild(marker);
    svg.appendChild(defs);

    // Edges
    for (const e of edges) {
      const a = pos.get(e.from);
      const b = pos.get(e.to);
      if (!a || !b) continue;
      const x1 = a.x + nodeW;
      const y1 = a.y + nodeH / 2;
      const x2 = b.x;
      const y2 = b.y + nodeH / 2;
      const midX = (x1 + x2) / 2;
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2 - 2} ${y2}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "var(--border-hairline)");
      path.setAttribute("stroke-width", "1.6");
      path.setAttribute("marker-end", "url(#agents-arrow)");
      svg.appendChild(path);
    }

    // Nodes
    for (const [id, info] of pos.entries()) {
      const diag = diagByName.get(id);
      const sp = spanByAgent.get(id);
      const isQuarantined = Boolean(diag && diag.quarantined_frac > 0.001);
      const isVeto = id === "simplex_safety_shield" && !trace.audit_passed;

      let dotColor = "var(--pos-ink)";
      let statusText = "OK";
      if (isVeto) {
        dotColor = "var(--neg-ink)";
        statusText = "VETO";
      } else if (isQuarantined) {
        dotColor = "var(--warn-ink)";
        statusText = `Q ${fmtPct(diag.quarantined_frac, 1)}`;
      } else if (diag) {
        statusText = `w=${fmtNum(diag.mean_weight, 2)}`;
      } else if (id === "governance_council") {
        statusText = String(trace.deliberation_verdict || "OK");
      } else if (sp) {
        statusText = fmtMs(sp.duration_ms);
      }

      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", `agents-graph-node${state.selectedKey === `node:${id}` ? " is-selected" : ""}`);
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${info.node.label} (${statusText})`);

      const rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("x", String(info.x));
      rect.setAttribute("y", String(info.y));
      rect.setAttribute("width", String(nodeW));
      rect.setAttribute("height", String(nodeH));
      rect.setAttribute("rx", "10");
      rect.setAttribute("fill", "var(--bg-surface-elevated)");
      rect.setAttribute("stroke", isQuarantined ? "var(--warn-ink)" : "var(--border-hairline)");
      rect.setAttribute("stroke-width", isQuarantined ? "1.8" : "1.2");
      g.appendChild(rect);

      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("cx", String(info.x + 13));
      dot.setAttribute("cy", String(info.y + 18));
      dot.setAttribute("r", "4.2");
      dot.setAttribute("fill", dotColor);
      g.appendChild(dot);

      const titleTxt = document.createElementNS(SVG_NS, "text");
      titleTxt.setAttribute("x", String(info.x + 23));
      titleTxt.setAttribute("y", String(info.y + 21));
      titleTxt.setAttribute("fill", "var(--ink-primary)");
      titleTxt.setAttribute("font-size", "11");
      titleTxt.setAttribute("font-weight", "650");
      const rawLbl = String(info.node.label || id);
      titleTxt.textContent = rawLbl.length > 20 ? `${rawLbl.slice(0, 19)}…` : rawLbl;
      g.appendChild(titleTxt);

      const subTxt = document.createElementNS(SVG_NS, "text");
      subTxt.setAttribute("x", String(info.x + 12));
      subTxt.setAttribute("y", String(info.y + 40));
      subTxt.setAttribute("fill", "var(--ink-secondary)");
      subTxt.setAttribute("font-size", "10");
      subTxt.setAttribute("font-family", "var(--font-mono)");
      subTxt.textContent = `${info.node.stage} · ${statusText}`;
      g.appendChild(subTxt);

      const handleNodeInspect = () => {
        const nodePayload = {
          node: info.node,
          span: sp || null,
          specialist_diagnostics: diag || null,
          related_messages: (trace.messages || []).filter((m) => m.sender === id || m.recipient === id),
        };
        selectInspectorItem(`node:${id}`, `${info.node.label} (${info.node.stage})`, nodePayload);
        render();
      };
      g.addEventListener("click", handleNodeInspect);
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          handleNodeInspect();
        }
      });

      svg.appendChild(g);
    }

    const wrap = el("div", "agents-graph-scroll");
    wrap.appendChild(svg);
    return wrap;
  }

  function renderInspectorPane() {
    const pane = el("aside", "agents-inspector");
    pane.setAttribute("aria-label", tr("Structured debug payload inspector", "Инспектор отладочных данных"));
    const head = el("div", "agents-inspector-head");
    head.appendChild(
      el(
        "h4",
        "agents-inspector-title",
        state.selectedInspector
          ? state.selectedInspector.title
          : tr("Debug Inspector — select any span, message, tool, or node", "Инспектор — выберите спан, сообщение, инструмент или узел")
      )
    );
    pane.appendChild(head);

    const pre = el(
      "pre",
      "agents-inspector-pre",
      state.selectedInspector
        ? JSON.stringify(state.selectedInspector.payload, null, 2)
        : tr("Click any row or graph node to inspect its full JSON telemetry.", "Нажмите на строку или узел графа для просмотра JSON.")
    );
    pane.appendChild(pre);
    return pane;
  }

  function renderWaterfallTab(trace) {
    const split = el("div", "agents-split");
    const list = el("div", "agents-pane-list");
    const spans = Array.isArray(trace.spans) ? trace.spans : [];
    const totalMs = Math.max(1e-3, Number(trace.wall_ms || 0), ...spans.map((s) => Number(s.start_ms || 0) + Number(s.duration_ms || 0)));

    for (const sp of spans) {
      const startPct = Math.max(0, Math.min(98, (Number(sp.start_ms || 0) / totalMs) * 100));
      const widthPct = Math.max(1.5, Math.min(100 - startPct, (Number(sp.duration_ms || 0) / totalMs) * 100));
      const btn = el("button", `agents-span-row${state.selectedKey === sp.span_id ? " is-selected" : ""}`);
      btn.type = "button";

      const nameCol = el("div", "agents-span-name");
      nameCol.appendChild(el("span", "agents-span-agent", sp.agent));
      nameCol.appendChild(el("span", "agents-span-stage", `${sp.stage} · ${sp.status}`));

      const track = el("div", "agents-span-track");
      const bar = el("div", `agents-span-bar stage-${sp.stage}`);
      bar.style.left = `${startPct.toFixed(2)}%`;
      bar.style.width = `${widthPct.toFixed(2)}%`;
      track.appendChild(bar);

      const dur = el("span", "agents-span-dur", fmtMs(sp.duration_ms));
      btn.append(nameCol, track, dur);
      btn.addEventListener("click", () => {
        selectInspectorItem(sp.span_id, `${sp.agent} · ${sp.stage}`, sp);
        render();
      });
      list.appendChild(btn);
    }
    split.append(list, renderInspectorPane());
    return split;
  }

  function renderMessagesTab(trace) {
    const wrap = el("div");
    const msgs = Array.isArray(trace.messages) ? trace.messages : [];
    const filterBar = el("div", "agents-filter-bar");

    const filters = [
      ["all", tr("All", "Все")],
      ["proposal", tr("Proposals", "Прогнозы")],
      ["ack", tr("Tools", "Инструменты")],
      ["consensus_verdict", tr("Consensus", "Консенсус")],
      ["safety_audit", tr("Safety", "Защита")],
      ["council_deliberation", tr("Governance", "Совет")],
      ["grounding_check", tr("Claim Audit", "Проверка фактов")],
    ];
    for (const [fKey, fLbl] of filters) {
      const chip = el("button", `agents-filter-chip${state.msgFilter === fKey ? " is-active" : ""}`, fLbl);
      chip.type = "button";
      chip.addEventListener("click", () => {
        state.msgFilter = fKey;
        render();
      });
      filterBar.appendChild(chip);
    }

    const searchInput = el("input", "agents-input");
    searchInput.type = "search";
    searchInput.id = "agents-msg-search";
    searchInput.style.maxWidth = "14rem";
    searchInput.style.minHeight = "1.95rem";
    searchInput.placeholder = tr("Filter agent or topic…", "Фильтр агента или темы…");
    searchInput.value = state.msgQuery;
    searchInput.addEventListener("input", (ev) => {
      state.msgQuery = ev.target.value;
      render();
    });
    filterBar.appendChild(searchInput);
    wrap.appendChild(filterBar);

    const q = state.msgQuery.trim().toLowerCase();
    const filtered = msgs.filter((m) => {
      if (state.msgFilter !== "all" && m.kind !== state.msgFilter) return false;
      if (q) {
        const hay = `${m.sender} ${m.recipient} ${m.topic} ${m.rationale || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const split = el("div", "agents-split");
    const list = el("div", "agents-pane-list");
    if (filtered.length === 0) {
      list.appendChild(el("p", "agents-card-sub", tr("No messages match the current filter.", "Нет сообщений по текущему фильтру.")));
    } else {
      for (const m of filtered) {
        const card = el(
          "button",
          `agents-msg-card kind-${m.kind}${state.selectedKey === m.envelope_id ? " is-selected" : ""}`
        );
        card.type = "button";
        const top = el("div", "agents-msg-top");
        top.appendChild(el("span", "agents-msg-route", `${m.sender} → ${m.recipient}`));
        top.appendChild(el("span", "agents-msg-topic", `${m.envelope_id} · ${m.topic}`));
        card.appendChild(top);
        if (m.rationale) {
          card.appendChild(el("span", "agents-msg-rationale", m.rationale));
        }
        card.addEventListener("click", () => {
          selectInspectorItem(m.envelope_id, `${m.envelope_id} · ${m.sender} → ${m.recipient}`, m);
          render();
        });
        list.appendChild(card);
      }
    }
    split.append(list, renderInspectorPane());
    wrap.appendChild(split);
    return wrap;
  }

  function renderConsensusTab(trace) {
    const wrap = el("div");
    const cs = trace.consensus_stats || {};
    const banner = el(
      "div",
      "agents-banner",
      tr(
        `Consensus mode: ${cs.mode || trace.consensus_mode} · Cross-agent MAD: ${fmtNum(cs.mean_cross_specialist_mad, 3)} bps · EB variance shrinkage factor: ${fmtNum(cs.mean_variance_shrinkage_factor, 3)} · Forecast variance reduction: ${fmtPct(cs.variance_reduction_ratio, 1)} · Exact buy-sell symmetry error: ${fmtSci(trace.z2_swap_err)}.`,
        `Режим консенсуса: ${cs.mode || trace.consensus_mode} · Разброс MAD между агентами: ${fmtNum(cs.mean_cross_specialist_mad, 3)} б. п. · Коэффициент EB-сжатия дисперсии: ${fmtNum(cs.mean_variance_shrinkage_factor, 3)} · Снижение дисперсии прогноза: ${fmtPct(cs.variance_reduction_ratio, 1)} · Погрешность симметрии buy/sell: ${fmtSci(trace.z2_swap_err)}.`
      )
    );
    wrap.appendChild(banner);

    const specMeta = new Map((state.catalog?.specialists || []).map((s) => [s.id, s]));
    const tblWrap = el("div", "agents-table-wrap");
    const table = el("table", "agents-table");
    const thead = table.createTHead().insertRow();
    const cols = [
      [tr("Specialist Agent", "Агент-прогнозист"), ""],
      [tr("Model Family", "Семейство модели"), ""],
      [tr("Mean |Edge| (bp)", "Средн. |Edge| (б.п.)"), "num"],
      [tr("Peak |Edge| (bp)", "Пик |Edge| (б.п.)"), "num"],
      [tr("Std (bp)", "Стд. откл. (б.п.)"), "num"],
      [tr("Consensus Weight", "Вес в консенсусе"), ""],
      [tr("Quarantined", "Карантин"), "num"],
      [tr("Max σ", "Макс. σ"), "num"],
    ];
    for (const [labelTxt, cls] of cols) {
      const th = el("th", cls, labelTxt);
      th.scope = "col";
      thead.appendChild(th);
    }

    const tbody = table.createTBody();
    for (const d of trace.specialist_diagnostics || []) {
      const row = tbody.insertRow();
      const meta = specMeta.get(d.name);
      row.insertCell().textContent = d.name;
      row.insertCell().textContent = meta ? meta.model_family : "Specialist";
      const c1 = row.insertCell();
      c1.className = "num";
      c1.textContent = fmtNum(d.mean_abs_edge_bp, 3);
      const c2 = row.insertCell();
      c2.className = "num";
      c2.textContent = fmtNum(d.peak_abs_edge_bp, 2);
      const c3 = row.insertCell();
      c3.className = "num";
      c3.textContent = fmtNum(d.std_edge_bp, 3);

      const cw = row.insertCell();
      const barWrap = el("div", "agents-weight-bar");
      const trk = el("div", "agents-weight-track");
      const fill = el("div", `agents-weight-fill${d.quarantined_frac > 0.001 ? " is-warn" : ""}`);
      fill.style.width = `${Math.max(4, Math.min(100, Number(d.mean_weight || 0) * 100)).toFixed(1)}%`;
      trk.appendChild(fill);
      barWrap.append(trk, el("span", "mono", fmtNum(d.mean_weight, 3)));
      cw.appendChild(barWrap);

      const c4 = row.insertCell();
      c4.className = "num";
      c4.textContent = fmtPct(d.quarantined_frac, 2);
      const c5 = row.insertCell();
      c5.className = "num";
      c5.textContent = fmtNum(d.max_sigma, 2);
    }

    tblWrap.appendChild(table);
    wrap.appendChild(tblWrap);
    return wrap;
  }

  function renderToolsTab(trace) {
    const split = el("div", "agents-split");
    const list = el("div", "agents-pane-list");
    const tools = Array.isArray(trace.tool_calls) ? trace.tool_calls : [];

    if (tools.length === 0) {
      list.appendChild(el("p", "agents-card-sub", tr("No tool calls recorded in this run.", "Вызовы инструментов не зафиксированы.")));
    } else {
      tools.forEach((tc, idx) => {
        const key = `tool:${idx}:${tc.agent_name}:${tc.tool_name}`;
        const card = el("button", `agents-tool-card${state.selectedKey === key ? " is-selected" : ""}`);
        card.type = "button";
        const head = el("div", "agents-tool-head");
        head.appendChild(el("span", "agents-tool-title", `${tc.agent_name}.${tc.tool_name}()`));
        head.appendChild(el("span", "agents-tool-out", `${tc.output} · ${fmtMs(tc.duration_ms)}`));
        card.appendChild(head);
        card.appendChild(el("span", "agents-tool-meta", `${tc.description} · input: ${tc.input_summary}`));
        card.addEventListener("click", () => {
          selectInspectorItem(key, `${tc.agent_name}.${tc.tool_name}()`, tc);
          render();
        });
        list.appendChild(card);
      });
    }
    split.append(list, renderInspectorPane());
    return split;
  }

  function renderGovernanceTab(trace) {
    const wrap = el("div");
    const delib = trace.deliberation;
    if (!delib) {
      wrap.appendChild(el("p", "agents-card-sub", tr("Governance deliberation was disabled for this run.", "Совет управления отключён для этого запуска.")));
      return wrap;
    }

    const rubric = delib.rubric_summary || {};
    const agreeRate = Number(delib.answer_agreement_rate ?? 1.0);
    const confStd = Number(delib.confidence_std ?? 0.0);
    wrap.appendChild(
      el(
        "div",
        "agents-banner",
        tr(
          `Model: ${delib.model || "deterministic-rule-v3"} · CIO Verdict: ${delib.cio_decision?.verdict || "—"} · Answer Agreement: ${fmtPct(agreeRate, 0)} · Confidence Std: ${fmtNum(confStd, 4)} · Grounding Audit: ${delib.all_grounding_passed ? "PASS (0 violations)" : "FLAGGED"} · Rubric Top Candidate: ${rubric.best_candidate || "—"}.`,
          `Модель: ${delib.model || "deterministic-rule-v3"} · Вердикт CIO: ${delib.cio_decision?.verdict || "—"} · Согласованность ответов: ${fmtPct(agreeRate, 0)} · Разброс уверенности: ${fmtNum(confStd, 4)} · Аудит ссылок: ${delib.all_grounding_passed ? "ПРОЙДЕН (0 нарушений)" : "ЗАМЕЧАНИЯ"} · Лидер рубрики: ${rubric.best_candidate || "—"}.`
        )
      )
    );

    const grid = el("div", "agents-council-grid");
    const roles = [
      [tr("Alpha Research Agent", "Агент исследования альфы"), delib.alpha_opinion],
      [tr("Quantitative Critic Agent", "Агент количественной критики"), delib.critic_opinion],
      [tr("Execution & Risk Agent", "Агент исполнения и риска"), delib.risk_opinion],
      [tr("Chief Investment Officer (CIO)", "Главный инвестиционный директор (CIO)"), delib.cio_decision],
    ];

    for (const [roleTitle, op] of roles) {
      if (!op) continue;
      const card = el("article", "agents-council-card");
      const head = el("div", "agents-council-head");
      head.appendChild(el("span", "agents-council-role", roleTitle));
      const stance = String(op.verdict || op.stance || "ITERATE").toUpperCase();
      const pillCls =
        stance === "PROMOTE" ? "is-promote" : stance === "REJECT" ? "is-reject" : "is-iterate";
      head.appendChild(el("span", `agents-verdict-pill ${pillCls}`, `${stance} · ${fmtPct(op.confidence ?? 0.75, 0)}`));
      card.appendChild(head);

      const ul = el("ul", "agents-council-list");
      const bullets = [];
      if (op.rationale) bullets.push(op.rationale);
      if (Array.isArray(op.key_findings)) bullets.push(...op.key_findings);
      if (Array.isArray(op.risks_or_mistakes)) bullets.push(...op.risks_or_mistakes);
      if (Array.isArray(op.next_actions)) bullets.push(...op.next_actions);
      else if (op.proposed_next_step) bullets.push(op.proposed_next_step);

      for (const b of bullets.slice(0, 4)) {
        ul.appendChild(el("li", "", b));
      }
      card.appendChild(ul);
      grid.appendChild(card);
    }
    wrap.appendChild(grid);

    // Claim Verification Audit Table
    const checks = Array.isArray(delib.grounding_checks) ? delib.grounding_checks : [];
    if (checks.length > 0) {
      const tblWrap = el("div", "agents-table-wrap");
      const table = el("table", "agents-table");
      const headRow = table.createTHead().insertRow();
      [
        tr("Verification Stage", "Этап проверки"),
        tr("Agent Role", "Роль агента"),
        tr("Selected Candidate", "Выбранный кандидат"),
        tr("Violations", "Нарушения"),
        tr("Status", "Статус"),
      ].forEach((h) => {
        const th = el("th", "", h);
        th.scope = "col";
        headRow.appendChild(th);
      });
      const tbody = table.createTBody();
      for (const chk of checks) {
        const r = tbody.insertRow();
        r.insertCell().textContent = chk.stage || "—";
        r.insertCell().textContent = chk.agent_role || "—";
        r.insertCell().textContent = chk.selected_candidate || "—";
        r.insertCell().textContent = String((chk.violations || []).length);
        const stCell = r.insertCell();
        const badge = el("span", `agents-verdict-pill ${chk.passed ? "is-promote" : "is-reject"}`, chk.passed ? "PASS" : "FAIL");
        stCell.appendChild(badge);
      }
      tblWrap.appendChild(table);
      wrap.appendChild(tblWrap);
    }

    return wrap;
  }

  function renderAuditedAnchorsCard() {
    const anchors = state.catalog?.audited_l26_anchors || [];
    if (anchors.length === 0) return null;
    const card = el("section", "agents-card");
    const head = el("div", "agents-card-head");
    const titles = el("div");
    titles.appendChild(
      el("h3", "agents-card-title", tr("Reconciled 26-Day Reference Ledger (1s & 3s Liquidity Memory)", "Сверенный 26-дневный эталон (память ликвидности 1 с и 3 с)"))
    );
    titles.appendChild(
      el(
        "p",
        "agents-card-sub",
        tr(
          "Every row is labeled with its exact fit provenance and exact-replay settlement audit status.",
          "Для каждой строки указано точное происхождение обучения и статус 50-значного аудита расчётов."
        )
      )
    );
    head.appendChild(titles);
    card.appendChild(head);

    const tblWrap = el("div", "agents-table-wrap");
    const table = el("table", "agents-table");
    const hr = table.createTHead().insertRow();
    [
      [tr("System", "Система"), ""],
      [tr("Fit Provenance", "Обучение"), ""],
      [tr("26-Day 1s Sum4 (BTC)", "26 дн. 1 с (BTC)"), "num"],
      [tr("26-Day 3s Sum4 (BTC)", "26 дн. 3 с (BTC)"), "num"],
      [tr("$0.10-Tick 8-Day (BTC)", "Шаг $0,10 · 8 дн."), "num"],
      [tr("BitMEX Max Share", "Макс. доля BitMEX"), "num"],
      [tr("Audits", "Аудиты"), "num"],
    ].forEach(([h, c]) => {
      const th = el("th", c, h);
      th.scope = "col";
      hr.appendChild(th);
    });
    const tbody = table.createTBody();
    for (const a of anchors) {
      const r = tbody.insertRow();
      r.insertCell().textContent = a.label;
      r.insertCell().textContent = a.provenance;
      const c1 = r.insertCell();
      c1.className = "num";
      c1.textContent = fmtNum(a.l26_1s_sum4, 3, true);
      const c2 = r.insertCell();
      c2.className = "num";
      c2.textContent = fmtNum(a.l26_3s_sum4, 3, true);
      const c3 = r.insertCell();
      c3.className = "num";
      c3.textContent = fmtNum(a.tick_010_8d, 3, true);
      const c4 = r.insertCell();
      c4.className = "num";
      c4.textContent = `${fmtNum(a.bitmex_max_share_pct, 1)}%`;
      const c5 = r.insertCell();
      c5.className = "num";
      c5.textContent = a.audits;
    }
    tblWrap.appendChild(table);
    card.appendChild(tblWrap);
    return card;
  }

  function renderControlRail() {
    const rail = el("aside", "agents-rail");
    const card = el("div", "agents-card");
    const head = el("div", "agents-card-head");
    const titleWrap = el("div");
    titleWrap.appendChild(el("h3", "agents-card-title", tr("Agent Team Workbench", "Конфигурация команды агентов")));
    titleWrap.appendChild(
      el(
        "p",
        "agents-card-sub",
        tr("Configure specialists, consensus robustness, variance shrinkage, and governance.", "Настройте агентов, робастный консенсус, сжатие дисперсии и совет управления.")
      )
    );
    head.appendChild(titleWrap);
    card.appendChild(head);

    // 1. Desk Preset
    const presetField = el("div", "agents-field");
    presetField.appendChild(el("label", "agents-label", tr("Desk Preset", "Пресет команды")));
    const presetSel = el("select", "agents-select");
    presetSel.id = "agents-preset-select";
    presetSel.setAttribute("aria-label", tr("Desk preset", "Пресет команды"));
    for (const p of state.catalog?.presets || []) {
      const opt = el("option", "", p.name);
      opt.value = p.id;
      opt.selected = p.id === state.form.presetId;
      presetSel.appendChild(opt);
    }
    presetSel.addEventListener("change", () => {
      applyPresetToForm(presetSel.value);
      runAgentSession();
    });
    presetField.appendChild(presetSel);
    card.appendChild(presetField);

    // 2. Market Day Session
    const dayField = el("div", "agents-field");
    dayField.appendChild(el("label", "agents-label", tr("Market Session", "Торговый день")));
    const daySel = el("select", "agents-select");
    daySel.id = "agents-day-select";
    daySel.setAttribute("aria-label", tr("Market session day", "Торговый день"));
    for (const d of state.catalog?.day_presets || []) {
      const opt = el("option", "", d.label);
      opt.value = d.id;
      opt.selected = d.id === state.form.dayId;
      daySel.appendChild(opt);
    }
    daySel.addEventListener("change", () => {
      state.form.dayId = daySel.value;
      runAgentSession();
    });
    dayField.appendChild(daySel);
    card.appendChild(dayField);

    // 3. Optional Upload Tape (live server)
    const uploadBox = el("div", "agents-upload-box");
    const upLbl = el("label", "agents-label", tr("Custom Tape Upload (.zip / .txt.gz / .npz)", "Своя запись (.zip / .txt.gz / .npz)"));
    upLbl.htmlFor = "agents-upload-file";
    const upInp = el("input");
    upInp.type = "file";
    upInp.id = "agents-upload-file";
    upInp.accept = ".zip,.gz,.txt.gz,.npz";
    const upHint = el(
      "p",
      "agents-upload-hint",
      serverActive()
        ? tr("Connected to local Python server: uploaded recordings execute live through AgentTeam.", "Подключён локальный Python-сервер: загруженные записи выполняются вживую через AgentTeam.")
        : tr("Static Pages mode: switch to local server (tradingOlivie serve) to run custom tape uploads.", "Режим GitHub Pages: подключите локальный сервер (tradingOlivie serve) для анализа своих файлов.")
    );
    uploadBox.append(upLbl, upInp, upHint);
    card.appendChild(uploadBox);

    // 4. Topology + Consensus Mode
    const row2 = el("div", "agents-field-row");
    const topoF = el("div", "agents-field");
    topoF.appendChild(el("label", "agents-label", tr("Topology", "Топология")));
    const topoSel = el("select", "agents-select");
    topoSel.id = "agents-topology-select";
    [
      ["deliberative_v3", "Deliberative V3 (7 stages)"],
      ["hierarchical_v2", "Hierarchical V2 (6 stages)"],
      ["minimal_flat", "Minimal Flat (5 stages)"],
    ].forEach(([val, lbl]) => {
      const o = el("option", "", lbl);
      o.value = val;
      o.selected = val === state.form.topology;
      topoSel.appendChild(o);
    });
    topoSel.addEventListener("change", () => {
      state.form.topology = topoSel.value;
    });
    topoF.appendChild(topoSel);

    const consF = el("div", "agents-field");
    consF.appendChild(el("label", "agents-label", tr("Consensus", "Консенсус")));
    const consSel = el("select", "agents-select");
    consSel.id = "agents-consensus-select";
    ["catoni", "byzantine", "huber", "median", "equal"].forEach((m) => {
      const o = el("option", "", m);
      o.value = m;
      o.selected = m === state.form.consensusMode;
      consSel.appendChild(o);
    });
    consSel.addEventListener("change", () => {
      state.form.consensusMode = consSel.value;
    });
    consF.appendChild(consSel);
    row2.append(topoF, consF);
    card.appendChild(row2);

    // 5. Empirical-Bayes Variance Shrinkage Slider
    const shrinkF = el("div", "agents-field");
    const shrinkLbl = el("label", "agents-label");
    shrinkLbl.htmlFor = "agents-shrinkage-slider";
    shrinkLbl.appendChild(el("span", "", tr("EB Variance Shrinkage (λ)", "EB-сжатие дисперсии (λ)")));
    const shrinkReadout = el("span", "mono", fmtNum(state.form.varianceShrinkage, 2));
    shrinkLbl.appendChild(shrinkReadout);
    const shrinkSlider = el("input", "agents-range");
    shrinkSlider.type = "range";
    shrinkSlider.id = "agents-shrinkage-slider";
    shrinkSlider.min = "0";
    shrinkSlider.max = "1";
    shrinkSlider.step = "0.05";
    shrinkSlider.value = String(state.form.varianceShrinkage);
    shrinkSlider.addEventListener("input", () => {
      state.form.varianceShrinkage = Number(shrinkSlider.value);
      shrinkReadout.textContent = fmtNum(state.form.varianceShrinkage, 2);
    });
    const shrinkScale = el("div", "agents-range-scale");
    shrinkScale.append(el("span", "", "0.00 (off)"), el("span", "", "0.25 (default)"), el("span", "", "1.00 (strong)"));
    shrinkF.append(shrinkLbl, shrinkSlider, shrinkScale);
    card.appendChild(shrinkF);

    // 6. Governance + Self-Consistency Samples
    const rowGov = el("div", "agents-field-row");
    const govF = el("div", "agents-field");
    govF.appendChild(el("label", "agents-label", tr("Governance", "Совет")));
    const govSel = el("select", "agents-select");
    govSel.id = "agents-governance-select";
    [
      ["deterministic", tr("Deterministic Rubric", "Детерм. рубрика")],
      ["ollama", tr("Local Ollama (T=0)", "Локальная Ollama (T=0)")],
    ].forEach(([val, lbl]) => {
      const o = el("option", "", lbl);
      o.value = val;
      o.selected = val === state.form.governanceMode;
      govSel.appendChild(o);
    });
    govSel.addEventListener("change", () => {
      state.form.governanceMode = govSel.value;
    });
    govF.appendChild(govSel);

    const sampF = el("div", "agents-field");
    sampF.appendChild(el("label", "agents-label", tr("Self-Consistency", "Самосогласованность")));
    const sampSel = el("select", "agents-select");
    sampSel.id = "agents-samples-select";
    [1, 3, 5].forEach((n) => {
      const o = el("option", "", n === 1 ? tr("1 pass (T=0)", "1 проход (T=0)") : tr(`${n} votes (majority)`, `${n} голосов`));
      o.value = String(n);
      o.selected = n === state.form.consensusSamples;
      sampSel.appendChild(o);
    });
    sampSel.addEventListener("change", () => {
      state.form.consensusSamples = Number(sampSel.value);
    });
    sampF.appendChild(sampSel);
    rowGov.append(govF, sampF);
    card.appendChild(rowGov);

    // 7. Byzantine 250x Rogue Spike Toggle
    const spikeLbl = el("label", "agents-toggle-row");
    const spikeChk = el("input");
    spikeChk.type = "checkbox";
    spikeChk.id = "agents-outlier-toggle";
    spikeChk.checked = state.form.injectOutlier;
    spikeChk.addEventListener("change", () => {
      state.form.injectOutlier = spikeChk.checked;
      if (spikeChk.checked) state.form.consensusMode = "byzantine";
      render();
    });
    const spikeCopy = el("div", "agents-toggle-copy");
    spikeCopy.appendChild(el("strong", "", tr("Inject 250× Rogue Specialist Spike", "Стресс-тест: выброс 250× у агента")));
    spikeCopy.appendChild(
      el(
        "small",
        "",
        tr("Corrupts 4% of Kramers DE wakes to verify Byzantine quarantine & Z2 symmetry.", "Искажает 4% событий Kramers DE для проверки карантина и симметрии Z2.")
      )
    );
    spikeLbl.append(spikeChk, spikeCopy);
    card.appendChild(spikeLbl);

    // 8. Action Buttons
    const acts = el("div", "agents-actions-row");
    const runBtn = el("button", "m3-filled-btn", state.busy ? tr("Running…", "Запуск…") : tr("Run Agent Team", "Запустить команду агентов"));
    runBtn.type = "button";
    runBtn.id = "agents-run-btn";
    runBtn.disabled = state.busy;
    runBtn.addEventListener("click", runAgentSession);

    const expBtn = el("button", "m3-outlined-btn btn-sm", tr("Export Trace (JSON)", "Экспорт трассы (JSON)"));
    expBtn.type = "button";
    expBtn.id = "agents-export-btn";
    expBtn.disabled = !state.trace;
    expBtn.addEventListener("click", exportTraceJson);

    acts.append(runBtn, expBtn);
    card.appendChild(acts);
    card.appendChild(el("p", "agents-status-line", state.statusMsg));
    rail.appendChild(card);

    // 9. Active Specialist Roster Card
    const rosterCard = el("div", "agents-card");
    const rHead = el("div", "agents-card-head");
    rHead.appendChild(el("h3", "agents-card-title", tr("Forecasting Agent Roster", "Состав агентов-прогнозистов")));
    rHead.appendChild(el("span", "tonal-badge badge-blue mono", `${state.form.enabledAgents.length} / ${(state.catalog?.specialists || []).length}`));
    rosterCard.appendChild(rHead);

    const rList = el("div", "agents-roster-list");
    for (const sp of state.catalog?.specialists || []) {
      const item = el("label", "agents-roster-item");
      const cb = el("input");
      cb.type = "checkbox";
      cb.value = sp.id;
      cb.checked = state.form.enabledAgents.includes(sp.id);
      cb.addEventListener("change", () => {
        if (cb.checked) {
          if (!state.form.enabledAgents.includes(sp.id)) state.form.enabledAgents.push(sp.id);
        } else {
          state.form.enabledAgents = state.form.enabledAgents.filter((id) => id !== sp.id);
        }
        render();
      });
      const meta = el("div", "agents-roster-meta");
      meta.appendChild(el("span", "agents-roster-name", sp.label));
      meta.appendChild(el("span", "agents-roster-fam", sp.model_family));
      meta.appendChild(el("span", "agents-roster-inst", sp.instructions));
      item.append(cb, meta);
      rList.appendChild(item);
    }
    rosterCard.appendChild(rList);
    rail.appendChild(rosterCard);
    return rail;
  }

  function renderMainWorkspace() {
    const main = el("div", "agents-main");
    const trace = state.trace;
    if (!trace) {
      const empty = el("div", "agents-card");
      empty.appendChild(el("p", "agents-card-sub", tr("Loading multi-agent execution traces…", "Загрузка трасс мультиагентной системы…")));
      main.appendChild(empty);
      return main;
    }

    // 1. Top KPI Strip
    const cs = trace.consensus_stats || {};
    const qVals = Object.values(cs.quarantined_frac_by_specialist || {}).map(Number);
    const maxQuar = qVals.length ? Math.max(...qVals) : 0;
    const verdict = String(trace.deliberation_verdict || "—");
    const agreePct = fmtPct(trace.deliberation?.answer_agreement_rate ?? 1.0, 0);

    const kpiGrid = el("div", "agents-kpi-grid");
    const kpis = [
      {
        label: tr("4-Scenario Net Sum", "Сумма 4 сценариев"),
        value: `${fmtNum(trace.sum4_btc, 4, true)} BTC`,
        sub: `${trace.day} · ${fmtMs(trace.wall_ms)}`,
        cls: Number(trace.sum4_btc) >= 0 ? "is-pos" : "is-neg",
      },
      {
        label: tr("Variance Reduction", "Снижение дисперсии"),
        value: fmtPct(cs.variance_reduction_ratio ?? 0, 1),
        sub: `EB shrink ×${fmtNum(cs.mean_variance_shrinkage_factor ?? 1, 3)}`,
        cls: "is-blue",
      },
      {
        label: tr("Outlier Quarantine", "Защита от выбросов"),
        value: maxQuar > 0 ? fmtPct(maxQuar, 2) : fmtPct(cs.mean_downweighted_frac ?? 0, 2),
        sub: maxQuar > 0 ? tr("max quarantined", "макс. в карантине") : tr("soft downweighted", "мягко ослаблено"),
        cls: maxQuar > 0 ? "is-warn" : "is-pos",
      },
      {
        label: tr("Buy–Sell Symmetry (Z2)", "Симметрия buy/sell (Z2)"),
        value: fmtSci(trace.z2_swap_err ?? 0),
        sub: Number(trace.z2_swap_err ?? 0) < 1e-10 ? tr("EXACT EQUIVARIANCE", "ТОЧНАЯ СИММЕТРИЯ") : tr("CHECK SYMMETRY", "ПРОВЕРИТЬ"),
        cls: Number(trace.z2_swap_err ?? 0) < 1e-10 ? "is-pos" : "is-neg",
      },
      {
        label: tr("Safety & 50-Digit Audit", "Аудит риска и расчётов"),
        value: trace.audit_passed ? tr("PASS 4 / 4", "ПРОЙДЕН 4 / 4") : tr("VETO", "БЛОК"),
        sub: tr("Flat 23:50 UTC · ±$1M caps", "0 в 23:50 UTC · лимит ±$1M"),
        cls: trace.audit_passed ? "is-pos" : "is-neg",
      },
      {
        label: tr("Governance Council", "Совет управления"),
        value: verdict,
        sub: `${tr("Grounding", "Факты")}: ${trace.deliberation_grounding_passed ? "PASS" : "CHECK"} · ${agreePct}`,
        cls: verdict === "PROMOTE" ? "is-pos" : verdict === "REJECT" ? "is-neg" : "is-blue",
      },
    ];

    for (const k of kpis) {
      const tile = el("div", "agents-kpi-tile");
      tile.appendChild(el("span", "agents-kpi-label", k.label));
      tile.appendChild(el("strong", `agents-kpi-value ${k.cls}`, k.value));
      tile.appendChild(el("span", "agents-kpi-sub", k.sub));
      kpiGrid.appendChild(tile);
    }
    main.appendChild(kpiGrid);

    // 2. Interactive Control-Flow Topology Graph + 4-Scenario Strip
    const graphCard = el("section", "agents-card");
    const gHead = el("div", "agents-card-head");
    const gTitles = el("div");
    gTitles.appendChild(el("h3", "agents-card-title", tr("Interactive Agent Control-Flow Graph", "Интерактивный граф потока управления агентов")));
    gTitles.appendChild(
      el(
        "p",
        "agents-card-sub",
        tr("Click any agent or control stage node to inspect its span telemetry, weight, and bus messages.", "Нажмите на любой узел агента или этапа, чтобы открыть его телеметрию и сообщения в инспекторе.")
      )
    );
    gHead.appendChild(gTitles);
    gHead.appendChild(el("span", "tonal-badge badge-blue mono", `${trace.topology} · ${trace.consensus_mode}`));
    graphCard.appendChild(gHead);
    graphCard.appendChild(renderTopologyGraph(trace));

    const scStrip = el("div", "agents-scenario-strip");
    const pnlMap = trace.pnl_btc || {};
    const fillsMap = trace.fills || {};
    [
      ["base", tr("Base", "Базовый")],
      ["higher_fees", tr("Higher Fees", "Комиссия")],
      ["longer_delay", tr("50 ms Delay", "Задержка 50 мс")],
      ["combined_stress", tr("Combined Stress", "Стресс")],
    ].forEach(([sk, slbl]) => {
      scStrip.appendChild(
        el("span", "agents-scenario-chip", `${slbl}: ${fmtNum(pnlMap[sk], 4, true)} BTC (${fillsMap[sk] ?? 0} fills)`)
      );
    });
    graphCard.appendChild(scStrip);
    main.appendChild(graphCard);

    // 3. Microsoft DevUI / AutoGen Studio / Azure Foundry Split Debugger
    const dbgCard = el("section", "agents-card");
    const subtabs = el("div", "agents-subtabs");
    subtabs.id = "agents-debug-tabs";
    subtabs.setAttribute("role", "tablist");
    subtabs.setAttribute("aria-label", tr("Agent debugger views", "Разделы отладчика агентов"));

    const tabsMeta = [
      ["waterfall", tr("Trace Waterfall", "Трасса (OTel)"), (trace.spans || []).length],
      ["messages", tr("Message Bus", "Шина сообщений"), (trace.messages || []).length],
      ["consensus", tr("Consensus & Specialists", "Консенсус и агенты"), (trace.specialist_diagnostics || []).length],
      ["tools", tr("Tool Calls", "Инструменты"), (trace.tool_calls || []).length],
      ["governance", tr("Governance & Audit", "Совет и аудит"), (trace.deliberation?.grounding_checks || []).length],
    ];
    for (const [id, lbl, count] of tabsMeta) {
      const btn = el("button", "agents-subtab-btn");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-agents-subtab", id);
      btn.setAttribute("aria-selected", String(state.activeSubTab === id));
      btn.appendChild(el("span", "", lbl));
      btn.appendChild(el("span", "agents-subtab-count", count));
      btn.addEventListener("click", () => {
        state.activeSubTab = id;
        render();
      });
      subtabs.appendChild(btn);
    }
    dbgCard.appendChild(subtabs);

    if (state.activeSubTab === "waterfall") dbgCard.appendChild(renderWaterfallTab(trace));
    else if (state.activeSubTab === "messages") dbgCard.appendChild(renderMessagesTab(trace));
    else if (state.activeSubTab === "consensus") dbgCard.appendChild(renderConsensusTab(trace));
    else if (state.activeSubTab === "tools") dbgCard.appendChild(renderToolsTab(trace));
    else if (state.activeSubTab === "governance") dbgCard.appendChild(renderGovernanceTab(trace));
    main.appendChild(dbgCard);

    // 4. Reconciled 26-Day Reference Ledger
    const anchorsCard = renderAuditedAnchorsCard();
    if (anchorsCard) main.appendChild(anchorsCard);

    return main;
  }

  function render() {
    const root = document.getElementById("panel-agents");
    if (!root) return;

    const shell = el("div", "agents-shell");

    // Hero Header
    const hero = el("header", "agents-hero");
    const copy = el("div", "agents-hero-copy");
    copy.appendChild(el("span", "agents-hero-eyebrow", tr("Multi-Agent Execution & Observability", "Мультиагентное исполнение и наблюдаемость")));
    copy.appendChild(el("h2", "agents-hero-title", tr("Multi-Agent Studio & Trace Debugger", "Мультиагентная студия и отладчик трасс")));
    copy.appendChild(
      el(
        "p",
        "agents-hero-sub",
        tr(
          "Inspect specialist forecasts, Empirical-Bayes variance shrinkage, Byzantine outlier quarantine, tool calls, MessageBus handoffs, OpenTelemetry spans, and grounded governance decisions in one Material 3 workspace.",
          "Отлаживайте прогнозы агентов, EB-сжатие дисперсии, византийский карантин выбросов, вызовы инструментов, шину сообщений, OpenTelemetry-трассы и решения совета управления в единой среде."
        )
      )
    );
    const meta = el("div", "agents-hero-meta");
    const modePill = el(
      "span",
      `agents-mode-pill${serverActive() ? " is-server" : ""}`,
      serverActive()
        ? tr("Live Python Server · AgentTeam Ready", "Живой Python-сервер · AgentTeam готов")
        : tr("Standalone Static Traces · 12 Audited Runs", "Автономный режим · 12 проверенных трасс")
    );
    meta.appendChild(modePill);
    if (!serverActive() && state.context?.connect) {
      const connBtn = el("button", "m3-outlined-btn btn-sm", tr("Connect Local Server", "Подключить сервер"));
      connBtn.type = "button";
      connBtn.addEventListener("click", () => state.context.connect());
      meta.appendChild(connBtn);
    }
    hero.append(copy, meta);
    shell.appendChild(hero);

    // 2-Column Grid
    const grid = el("div", "agents-grid");
    grid.append(renderControlRail(), renderMainWorkspace());
    shell.appendChild(grid);

    const activeEl = document.activeElement;
    const restoreSearchFocus =
      activeEl && activeEl.id === "agents-msg-search"
        ? { start: activeEl.selectionStart, end: activeEl.selectionEnd }
        : null;

    root.replaceChildren(shell);

    if (restoreSearchFocus) {
      const nextInp = document.getElementById("agents-msg-search");
      if (nextInp) {
        nextInp.focus();
        try {
          nextInp.setSelectionRange(restoreSearchFocus.start, restoreSearchFocus.end);
        } catch {
          // Non-selectable input type fallback
        }
      }
    }
  }

  async function activate() {
    if (!state.mounted) {
      state.mounted = true;
      render();
    }
    await ensureLoaded();
    render();
  }

  document.addEventListener("olivie:localechange", () => {
    if (state.mounted) render();
  });

  window.OlivieAgentsUI = {
    configure(params) {
      state.context = params;
    },
    activate,
    runtimeChanged() {
      if (state.mounted) render();
    },
  };
})();
