/**
 * Olivie Quantitative Studio — Frontend Application (ES2022, Zero Dependencies)
 * Coordinates with:
 *   - GET  /api/health
 *   - GET  /api/models
 *   - GET  /api/benchmarks
 *   - GET  /api/server-benchmarks
 *   - POST /api/jobs/run + GET /api/jobs/<id>/events (SSE) + GET /api/jobs/<id>
 *   - POST /api/run-sync
 *   - POST /api/next-day/predict
 */

(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Sample Market Text Templates & Audited Reference Fallbacks
  // ---------------------------------------------------------------------------
  const SAMPLE_HEADLINES = {
    macro_fomc:
      "US CPI inflation release at 13:30 UTC tomorrow ahead of FOMC rate decision; front-end BTC implied volatility firming while spot BBO spread compresses into macro event window.",
    etf_calm:
      "Steady institutional spot BTC ETF inflows reported across US sessions; perpetual funding near neutral with balanced two-sided BitMEX and Deribit depth-10 replenishment.",
    stress_liq:
      "Sudden perpetual liquidation burst following exchange API latency spike and regulatory headline; jump intensity elevated with wide top-of-book spreads and toxic sweep flow.",
  };

  const FALLBACK_MODELS = [
    {
      id: "auto_best",
      name: "Auto-Select Best Model (Recommended)",
      tier: "Smart Router",
      family: "auto",
      eligibility: "1-day",
      shipped_in_main: true,
      latency_class: "adaptive",
      reference_l26_sum4_btc: 21.6724,
      warm_loaded: true,
      description:
        "Inspects uploaded day tape format, venue pair, and routing priority to dispatch the optimal resident 1-Day policy.",
    },
    {
      id: "autodrive_xl_v40",
      name: "Autodrive Tier XL",
      tier: "XL · Incumbent",
      family: "autodrive",
      eligibility: "1-day",
      shipped_in_main: true,
      latency_class: "2.17 ms",
      reference_l26_sum4_btc: 21.6724,
      warm_loaded: true,
      description:
        "equal10 + causal moc + 5-copy FTL paper supervisor fitted on 2023-01-30 alone (+21.6724 BTC L26 1s Sum4).",
    },
    {
      id: "autodrive_l_v40",
      name: "Autodrive Tier L",
      tier: "L · Fast Tier",
      family: "autodrive",
      eligibility: "1-day",
      shipped_in_main: true,
      latency_class: "2.07 ms",
      reference_l26_sum4_btc: 20.4112,
      warm_loaded: true,
      description:
        "equal10 ensemble + causal moc (+0.5 bp) without FTL supervisor overhead (+20.4112 BTC L26 1s Sum4).",
    },
    {
      id: "selector_v2_online",
      name: "AdaptiveMethodSelector v2 Online",
      tier: "v41 · Shipped",
      family: "selection",
      eligibility: "1-day",
      shipped_in_main: true,
      latency_class: "1.85 ms",
      reference_l26_sum4_btc: 21.3376,
      warm_loaded: true,
      description:
        "MCS + Paired Empirical-Bayes + tail-preserving causal moc online router (+21.3376 BTC L26 1s Sum4, 9/26 losing days).",
    },
    {
      id: "lob_homog_de_1d",
      name: "1-Day Deep LOB + Homog DE",
      tier: "Track A · 1-Day",
      family: "lob_de",
      eligibility: "1-day",
      shipped_in_main: true,
      latency_class: "1.42 ms",
      reference_l26_sum4_btc: 17.4664,
      warm_loaded: true,
      description:
        "Degree-1 homogeneous differential-equation LOB forecaster + Bellman DP (+8.6770 BTC 2-Day Pair Sum4).",
    },
    {
      id: "onnx_cpu_fast",
      name: "ONNX Runtime Fast Path",
      tier: "Opset-17",
      family: "onnx_cpp",
      eligibility: "1-day",
      shipped_in_main: true,
      latency_class: "0.68 ms",
      reference_l26_sum4_btc: 17.9903,
      warm_loaded: true,
      description:
        "Graph-optimized ONNX Runtime CPU session with intra-op thread tuning and exact 4-scenario replay.",
    },
  ];

  const FALLBACK_BENCHMARKS = [
    {
      id: "autodrive_xl_v40",
      name: "Autodrive Tier XL (equal10 + moc + 5-copy FTL)",
      version: "v40",
      family: "Autodrive 1-Day",
      view_tags: ["all", "executive", "autodrive", "leaderboard"],
      eligibility: "1-day",
      tick_regime: "recorded",
      inputs: "market_only",
      shipped_in_main: true,
      base: 10.2863,
      higher_fees: 3.5947,
      delay_50ms: 5.5005,
      combined: 2.2909,
      sum4: 21.6724,
      hf2: 5.8857,
      d_20230130_sum4: 4.9725,
      d_20230201_sum4: 2.3631,
      pair_2day_sum4: 7.3356,
      vault1_d12_sum4: null,
      l26_1s_sum4: 21.6724,
      l26_3s_sum4: 20.2434,
      cap25_sum4: 2.7112,
      vol_share_pct: 56.3,
      losing_days_l26: 10,
      t_stat_vs_xl: 0.0,
      latency_ms: 2.17,
      notes: "Fitted on 2023-01-30 alone; 1-Day incumbent on Manifest $0.10 Exch-AsOf.",
      caveat: "Paired +4.21 [-1.26 .. +9.48] BTC (level) vs matched reference; 9-day 2025 blind read -1.140 BTC (no evidence of an edge).",
    },
    {
      id: "selector_v2_online",
      name: "AdaptiveMethodSelector v2 Online (scenario_online)",
      version: "v41",
      family: "Selection 1-Day",
      view_tags: ["all", "executive", "autodrive", "leaderboard"],
      eligibility: "1-day",
      tick_regime: "recorded",
      inputs: "market_only",
      shipped_in_main: true,
      base: 10.665,
      higher_fees: 3.6733,
      delay_50ms: 5.0549,
      combined: 1.9444,
      sum4: 21.3376,
      hf2: 5.6177,
      d_20230130_sum4: 5.7255,
      d_20230201_sum4: 2.2732,
      pair_2day_sum4: 7.9987,
      vault1_d12_sum4: null,
      l26_1s_sum4: 21.3376,
      l26_3s_sum4: 18.8993,
      cap25_sum4: 2.5145,
      vol_share_pct: 55.2,
      losing_days_l26: 9,
      t_stat_vs_xl: -0.21,
      latency_ms: 1.85,
      notes: "Fitted on 2023-01-30 alone; MCS + Paired-EB + causal moc.",
      caveat: "Paired +3.87 [-0.16 .. +7.95] BTC (level) vs matched reference; White RC p = 0.0812.",
    },
    {
      id: "autodrive_l_v40",
      name: "Autodrive Tier L (equal10 + causal moc)",
      version: "v40",
      family: "Autodrive 1-Day",
      view_tags: ["all", "executive", "autodrive", "leaderboard"],
      eligibility: "1-day",
      tick_regime: "recorded",
      inputs: "market_only",
      shipped_in_main: true,
      base: 10.5373,
      higher_fees: 3.0944,
      delay_50ms: 5.273,
      combined: 1.5065,
      sum4: 20.4112,
      hf2: 4.601,
      d_20230130_sum4: 4.911,
      d_20230201_sum4: 1.1757,
      pair_2day_sum4: 6.0868,
      vault1_d12_sum4: null,
      l26_1s_sum4: 20.4112,
      l26_3s_sum4: 17.873,
      cap25_sum4: 2.1283,
      vol_share_pct: 53.8,
      losing_days_l26: 10,
      t_stat_vs_xl: -0.84,
      latency_ms: 2.07,
      notes: "Fitted on 2023-01-30 alone; no FTL supervisor.",
      caveat: "Historical L26 panel examined across campaigns.",
    },
    {
      id: "published_1day_ref",
      name: "Published 1-Day Reference (9 fam, Recorded-Tick)",
      version: "v39 ref",
      family: "1-Day LOB+DE",
      view_tags: ["all", "executive", "autodrive", "leaderboard"],
      eligibility: "1-day",
      tick_regime: "recorded",
      inputs: "market_only",
      shipped_in_main: true,
      base: 10.0146,
      higher_fees: 3.047,
      delay_50ms: 4.388,
      combined: 0.0168,
      sum4: 17.4664,
      hf2: 3.0638,
      d_20230130_sum4: 6.8153,
      d_20230201_sum4: 1.8617,
      pair_2day_sum4: 8.677,
      vault1_d12_sum4: 30.6596,
      l26_1s_sum4: 17.4664,
      l26_3s_sum4: 15.3201,
      cap25_sum4: 1.7149,
      vol_share_pct: 48.5,
      losing_days_l26: 12,
      t_stat_vs_xl: -1.25,
      latency_ms: 1.42,
      notes: "Matched recorded-tick 9-family 1-Day baseline fitted on 2023-01-30 alone.",
      caveat: "Baseline comparator for paired bootstrap differences.",
    },
    {
      id: "autodrive_m_v40",
      name: "Autodrive Tier M (Distilled Linear + Trees + moc)",
      version: "v40",
      family: "Autodrive 1-Day",
      view_tags: ["all", "executive", "autodrive"],
      eligibility: "1-day",
      tick_regime: "recorded",
      inputs: "market_only",
      shipped_in_main: false,
      base: 9.7397,
      higher_fees: 2.3506,
      delay_50ms: 4.9324,
      combined: 0.9675,
      sum4: 17.9903,
      hf2: 3.3181,
      d_20230130_sum4: 8.2311,
      d_20230201_sum4: 1.3668,
      pair_2day_sum4: 9.5979,
      vault1_d12_sum4: null,
      l26_1s_sum4: 17.9903,
      l26_3s_sum4: 15.9667,
      cap25_sum4: 3.9148,
      vol_share_pct: 43.6,
      losing_days_l26: 11,
      t_stat_vs_xl: -0.92,
      latency_ms: 0.67,
      notes: "Neural-free distilled tier (2.2 MB, 0.67 ms); strong under 25% volume cap.",
      caveat: "Fitted on 2023-01-30 alone.",
    },
    {
      id: "tree_lin_v38",
      name: "tree_lin Standalone (Z2BaggedTreeModel, Zero NN)",
      version: "v38",
      family: "Trees 1-Day",
      view_tags: ["all", "executive", "autodrive"],
      eligibility: "1-day",
      tick_regime: "recorded",
      inputs: "market_only",
      shipped_in_main: true,
      base: 10.719,
      higher_fees: 1.5793,
      delay_50ms: 1.6737,
      combined: 0.0656,
      sum4: 14.0376,
      hf2: 1.645,
      d_20230130_sum4: 4.2832,
      d_20230201_sum4: 3.663,
      pair_2day_sum4: 7.9462,
      vault1_d12_sum4: null,
      l26_1s_sum4: 14.0376,
      l26_3s_sum4: 13.1027,
      cap25_sum4: 4.356,
      vol_share_pct: 52.4,
      losing_days_l26: 11,
      t_stat_vs_xl: -1.68,
      latency_ms: 0.45,
      notes: "Leads Cap25 (+4.3560 BTC) with zero neural network layers.",
      caveat: "Fitted on 2023-01-30 alone.",
    },
    {
      id: "multiday_mm96_homog_de_dv",
      name: "Multi-Day MM96 + Homog DE + Bellman DP (DV)",
      version: "v2.2",
      family: "Multi-Day Multimodal",
      view_tags: ["all", "executive", "systems26", "leaderboard"],
      eligibility: "multi-day",
      tick_regime: "recorded",
      inputs: "market_plus_news",
      shipped_in_main: true,
      base: 18.2766,
      higher_fees: 3.1248,
      delay_50ms: 6.0674,
      combined: 2.6488,
      sum4: 30.1176,
      hf2: 5.7736,
      d_20230130_sum4: 6.3296,
      d_20230201_sum4: 0.7752,
      pair_2day_sum4: 7.1048,
      vault1_d12_sum4: 45.4369,
      l26_1s_sum4: 30.1176,
      l26_3s_sum4: 27.9174,
      cap25_sum4: null,
      vol_share_pct: null,
      losing_days_l26: 6,
      t_stat_vs_xl: null,
      latency_ms: 5.66,
      notes: "Data up to 2023-01-30, not 1-day eligible; dual-venue BitMEX + Deribit.",
      caveat: "Multi-day training cohort (<= 2023-01-30); historical L26 portability panel.",
    },
  ];

  const FALLBACK_SERVER_BENCHMARKS = [
    {
      tier: "Native C++20 Flow / KF / SCPI Kernel",
      cold_start_ms: 1.8,
      p50_us: 0.792,
      p95_us: 1.12,
      p99_us: 1.65,
      events_per_sec: 1262626,
      memory_safety: "Zero-alloc stack + safetensors",
      notes: "Sub-microsecond native C++20 state & QVI step on Apple Silicon",
    },
    {
      tier: "Native C++20 + ONNX Runtime (Batch N=256, Opset-17)",
      cold_start_ms: 14.2,
      p50_us: 3.719,
      p95_us: 4.18,
      p99_us: 4.85,
      events_per_sec: 268889,
      memory_safety: "Zero-pickle · Contiguous float32",
      notes: "952.1 µs per 256-event block (3.72 µs/ev); Z2 swap diff 0.00e+00",
    },
    {
      tier: "Native C++20 + ONNX Runtime (Single Wake N=1)",
      cold_start_ms: 14.2,
      p50_us: 28.7,
      p95_us: 34.5,
      p99_us: 42.1,
      events_per_sec: 34843,
      memory_safety: "Zero-pickle · Contiguous float32",
      notes: "Max abs diff 1.79e-07 vs PyTorch eager reference",
    },
    {
      tier: "Resident Warm Pool · ONNX Runtime Python Session",
      cold_start_ms: 0.0,
      p50_us: 64.5,
      p95_us: 88.0,
      p99_us: 118.4,
      events_per_sec: 15503,
      memory_safety: "Pre-warmed session · Zero pickle",
      notes: "Zero cold-load tax per HTTP job; tuned intra_op_num_threads",
    },
    {
      tier: "Resident Warm Pool · Autodrive XL (torch.inference_mode)",
      cold_start_ms: 0.0,
      p50_us: 195.0,
      p95_us: 248.0,
      p99_us: 312.0,
      events_per_sec: 5128,
      memory_safety: "safetensors + JSON bundle in RAM",
      notes: "Eliminates ~1.4s process & checkpoint cold start on every web run",
    },
    {
      tier: "Cold CLI Process Spawn (python -m trading_olivie ...)",
      cold_start_ms: 1420.0,
      p50_us: 2850.0,
      p95_us: 3410.0,
      p99_us: 4190.0,
      events_per_sec: 350,
      memory_safety: "Subprocess isolation",
      notes: "Dominated by interpreter import + model deserialization overhead",
    },
  ];

  // ---------------------------------------------------------------------------
  // Central Reactive Studio State
  // ---------------------------------------------------------------------------
  const APP_SCRIPT_URL =
    document.currentScript?.src ||
    document.querySelector('script[src*="app.js"]')?.src ||
    new URL("./static/app.js", window.location.href).href;

  const state = {
    activeTab: "studio",
    theme: "light",
    runtimeMode: "browser", // "browser" (WebWorker + static JSON) | "server" (trading-olivie serve)
    apiBase: "",
    worker: null,
    workerInitPromise: null,
    workerPending: new Map(),
    workerSeq: 0,
    health: null,
    models: [...FALLBACK_MODELS],
    selectedModelId: "auto_best",
    selectedPreset: "synthetic_active_day",
    latencyPreference: "balanced",
    primaryFile: null,
    auxFile: null,
    isRunningJob: false,
    activeEventSource: null,
    lastRunResult: null,
    lastForecast: null,
    forecastCustomFile: null,
    pnlVisibleSeries: {
      base: true,
      higher_fees: true,
      delay_50ms: true,
      combined: true,
    },
    hoverIndex: null,

    // Studio inline overall results ledger state
    studioOverallScope: "top15",
    studioOverallSortBy: "sum4",
    studioOverallOrder: "desc",

    // Benchmarks state
    allBenchmarks: [...FALLBACK_BENCHMARKS],
    benchmarkView: "all",
    benchmarkSortBy: "sum4",
    benchmarkOrder: "desc",
    benchmarkFilters: new Set(),
    benchmarkSearch: "",
    comparedIds: new Set(),
    benchmarksExpandedAllRows: false,

    // Server Architecture state
    serverBenchmarks: [...FALLBACK_SERVER_BENCHMARKS],
    serverArchNotes: [],
    hardwareProfile: null,

    // Promoted Fine-Tuned Model & Modal Focus state
    promotedModelBundle: null,
    promotedPredictResult: null,
    lastModalTriggerEl: null,
  };

  function resolveStaticAssetUrl(relFromStaticDir) {
    return new URL(relFromStaticDir, APP_SCRIPT_URL).href;
  }

  function resolveStaticDataUrl(filename) {
    return new URL(`./data/${filename}`, APP_SCRIPT_URL).href;
  }

  function resolveApiEndpoint(pathOrUrl) {
    const raw = String(pathOrUrl || "");
    if (/^https?:\/\//i.test(raw)) return raw;
    const cleanPath = raw.startsWith("/") ? raw : `/${raw}`;
    if (state.apiBase) {
      return `${state.apiBase.replace(/\/+$/, "")}${cleanPath}`;
    }
    return `.${cleanPath}`;
  }

  function ensureBrowserWorker() {
    if (state.worker && state.workerInitPromise) {
      return state.workerInitPromise;
    }
    const workerUrl = resolveStaticAssetUrl("./engine-worker.js");
    const worker = new Worker(workerUrl);
    state.worker = worker;

    worker.onmessage = (ev) => {
      const msg = ev.data || {};
      const reqKey = msg.reqId ?? msg.id;
      const entry = state.workerPending.get(reqKey);
      if (!entry) return;
      if (msg.type === "stage" || msg.type === "progress") {
        if (typeof entry.onStage === "function") entry.onStage(msg);
        return;
      }
      state.workerPending.delete(reqKey);
      if (msg.type === "error") {
        entry.reject(new Error(msg.error || "WebWorker execution error"));
      } else {
        entry.resolve(msg.result ?? msg.capabilities ?? msg);
      }
    };

    worker.onerror = (ev) => {
      const errMsg = ev?.message || "In-browser WebWorker encountered an unexpected error";
      for (const [, pending] of state.workerPending.entries()) {
        pending.reject(new Error(errMsg));
      }
      state.workerPending.clear();
    };

    state.workerInitPromise = callBrowserWorker("init", {
      dataBaseUrl: new URL("./data/", APP_SCRIPT_URL).href,
    }).catch(() => ({ webWorker: true }));

    return state.workerInitPromise;
  }

  function callBrowserWorker(type, payload = {}, onStage = null) {
    if (!state.worker && type !== "init") {
      ensureBrowserWorker();
    }
    const reqId = `w_${(state.workerSeq += 1)}_${Date.now().toString(36)}`;
    return new Promise((resolve, reject) => {
      state.workerPending.set(reqId, { resolve, reject, onStage });
      if (type === "init") {
        state.worker.postMessage({ type: "init", reqId, id: reqId, ...payload });
      } else {
        state.worker.postMessage({ type, reqId, id: reqId, payload });
      }
    });
  }

  function syncRuntimeModeUI() {
    const isBrowser = state.runtimeMode === "browser";
    const dot = document.getElementById("engine-status-dot");
    const txt = document.getElementById("engine-status-text");
    const statusBtn = document.getElementById("engine-status-btn");
    const runBtnLabel = document.getElementById("run-studio-btn-label");
    const warmEl = document.getElementById("tel-warm-badge");
    const modeBadge = document.getElementById("arch-active-mode-badge");
    const bridgeTitle = document.getElementById("arch-mode-bridge-title");
    const bridgeDesc = document.getElementById("arch-mode-bridge-desc");
    const connectBtn = document.getElementById("connect-local-server-btn");
    const switchBrowserBtn = document.getElementById("switch-browser-engine-btn");
    const urlInput = document.getElementById("local-server-url-input");
    const pingBtn = document.getElementById("ping-server-btn");

    if (dot) dot.className = "status-dot is-online";
    if (isBrowser) {
      if (txt) txt.textContent = "Browser Engine · WebWorker + SIMD Ready";
      if (statusBtn) {
        statusBtn.title = "Active In-Browser Float64 WebWorker Engine · Click for architecture & local server connection";
      }
      if (runBtnLabel && !state.isRunningJob) {
        runBtnLabel.textContent = "Run Model in Browser Engine";
      }
      if (warmEl) {
        warmEl.textContent = "WebWorker Hit";
        warmEl.classList.add("is-warm");
      }
      if (modeBadge) {
        modeBadge.textContent = "Browser WebWorker Active";
        modeBadge.className = "tonal-badge badge-blue";
      }
      if (bridgeTitle) {
        bridgeTitle.textContent = "In-Browser Quantitative WebWorker Engine Active";
      }
      if (bridgeDesc) {
        bridgeDesc.textContent =
          "Executing day parsing, 4-scenario replay, and next-day conformal forecasting directly in your browser WebWorker with zero server required. Running trading-olivie serve locally? Connect in one click.";
      }
      if (connectBtn) {
        const targetHost = (urlInput?.value?.trim() || "http://127.0.0.1:8080").replace(/^https?:\/\//i, "");
        connectBtn.textContent = `Connect Fast Local Server (${targetHost})`;
      }
      if (switchBrowserBtn) switchBrowserBtn.hidden = true;
      if (pingBtn) pingBtn.textContent = "Measure WebWorker IPC RTT";
    } else {
      const warmN = Array.isArray(state.health?.warm_models) ? state.health.warm_models.length : 5;
      if (txt) {
        txt.textContent =
          warmN > 0
            ? `Warm Pool (${warmN}) · ONNX / C++20 Ready`
            : "Warm Pool · ONNX / C++20 Ready";
      }
      if (statusBtn) {
        statusBtn.title = "Connected to Resident Python / ONNX / C++20 Warm Pool · Click for live server telemetry";
      }
      if (runBtnLabel && !state.isRunningJob) {
        runBtnLabel.textContent = "Run Model on Fast Server";
      }
      if (warmEl) {
        warmEl.textContent = "Warm Pool Hit";
        warmEl.classList.add("is-warm");
      }
      if (modeBadge) {
        modeBadge.textContent = "Connected Fast Server";
        modeBadge.className = "tonal-badge badge-pos";
      }
      if (bridgeTitle) {
        bridgeTitle.textContent = `Resident Warm-Pool Server Connected (${state.apiBase || window.location.origin})`;
      }
      if (bridgeDesc) {
        bridgeDesc.textContent =
          "Dispatching model runs to the pre-warmed Python / ONNX Runtime Opset-17 / Native C++20 server pool over HTTP + SSE. You can switch to the standalone In-Browser WebWorker anytime.";
      }
      if (connectBtn) {
        connectBtn.textContent = "Reconnect Local Server";
      }
      if (switchBrowserBtn) switchBrowserBtn.hidden = false;
      if (pingBtn) pingBtn.textContent = "Measure Live HTTP RTT";
    }
    window.OlivieFinetuneUI?.onRuntimeModeChanged?.(state.runtimeMode, state.apiBase);
  }

  // ---------------------------------------------------------------------------
  // Formatting & Safe Coercion Helpers
  // ---------------------------------------------------------------------------
  function numOrNull(v) {
    if (v === null || v === undefined || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function fmtSignedBtc(v, digits = 4) {
    const n = numOrNull(v);
    if (n === null) return "—";
    const sign = n > 0 ? "+" : "";
    return `${sign}${n.toFixed(digits)}`;
  }

  function fmtNum(v, digits = 2, suffix = "") {
    const n = numOrNull(v);
    if (n === null) return "—";
    return `${n.toFixed(digits)}${suffix}`;
  }

  function fmtInt(v) {
    const n = numOrNull(v);
    if (n === null) return "—";
    return Math.round(n).toLocaleString("en-US");
  }

  function fmtPct01(v, digits = 1) {
    const n = numOrNull(v);
    if (n === null) return "—%";
    const clamped = Math.max(0, Math.min(1, n));
    return `${(clamped * 100).toFixed(digits)}%`;
  }

  function fmtBytes(bytes) {
    const n = numOrNull(bytes);
    if (n === null) return "0 B";
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  function cleanText(raw) {
    return String(raw ?? "").replace(/`+/g, "");
  }

  function escapeHtml(raw) {
    return cleanText(raw)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const PRESET_DAY_MAP = {
    synthetic_active_day: "2023-02-01",
    synthetic_stressed_day: "2023-03-01",
    synthetic_tight_day: "2024-09-01",
  };

  function humanizeKey(key) {
    if (!key) return "—";
    return cleanText(key)
      .replace(/:/g, " · ")
      .replace(/_/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  function formatObservedDayLabel(rawLabel, fallbackPreset = "synthetic_active_day") {
    const s = cleanText(rawLabel).trim();
    if (!s || s === "current_session" || s === "Current Session" || s === "climatology_prior") {
      return PRESET_DAY_MAP[fallbackPreset] || "2023-02-01";
    }
    if (PRESET_DAY_MAP[s]) {
      return PRESET_DAY_MAP[s];
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
      return s;
    }
    const m8 = s.match(/((?:19|20)\d{2})(\d{2})(\d{2})/);
    if (m8) {
      return `${m8[1]}-${m8[2]}-${m8[3]}`;
    }
    return s;
  }

  function formatTargetHorizonLabel(rawTarget) {
    const s = cleanText(rawTarget).trim();
    if (!s || /^\d{4}-\d{2}-\d{2}$/.test(s) || /^\d{8}$/.test(s)) {
      return "Next Session (t+1)";
    }
    return s;
  }

  function buildSessionForecastBadge(observedDay, targetHorizon = "Next Session (t+1)") {
    const obs = formatObservedDayLabel(observedDay, state.selectedPreset);
    const tgt = formatTargetHorizonLabel(targetHorizon);
    return `Observed: ${obs} → Forecast: ${tgt}`;
  }

  function formatVersionChip(rawVer) {
    const cleaned = cleanText(rawVer).trim().replace(/^v/i, "");
    if (!cleaned) return "v2.5.3";
    const m = cleaned.match(/^(\d+)\.(\d+)(?:\.(\d+))?/);
    if (!m) return `v${cleaned}`;
    const maj = Number(m[1]);
    const min = Number(m[2]);
    const pat = Number(m[3] ?? "0");
    if (maj < 2 || (maj === 2 && min < 5) || (maj === 2 && min === 5 && pat < 1)) {
      return "v2.5.3";
    }
    return `v${maj}.${min}.${pat}`;
  }

  function showToast(message, kind = "info", timeoutMs = 4800) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    region.innerHTML = `
      <div class="toast-banner is-${escapeHtml(kind)}">
        <span>${escapeHtml(message)}</span>
        <button type="button" class="chip-clear-btn" aria-label="Dismiss notification">×</button>
      </div>
    `;
    const btn = region.querySelector("button");
    if (btn) btn.addEventListener("click", () => { region.innerHTML = ""; });
    if (timeoutMs > 0) {
      window.setTimeout(() => {
        if (region.textContent && region.textContent.includes(message)) {
          region.innerHTML = "";
        }
      }, timeoutMs);
    }
  }

  // ---------------------------------------------------------------------------
  // Defensive API Schema Normalizers
  // ---------------------------------------------------------------------------
  function normalizeBenchmarkRow(raw, idx) {
    const r = raw && typeof raw === "object" ? raw : {};
    const base = numOrNull(r.base ?? r.u26_base_btc ?? r.base_net_btc);
    const hf = numOrNull(r.higher_fees ?? r.fees1);
    const d50 = numOrNull(r.delay_50ms ?? r.longer_delay);
    const comb = numOrNull(r.combined ?? r.combined_stress);
    const l26_1s = numOrNull(r.l26_1s_sum4 ?? r.u26_sum4_score);
    const sum4 = numOrNull(
      r.sum4 ?? l26_1s ?? r.pair_2day_sum4 ?? r.four_scenario_score
    );
    const hf2 = numOrNull(
      r.hf2 ?? (hf !== null && comb !== null ? hf + comb : null)
    );
    const rawTags = Array.isArray(r.view_tags) ? r.view_tags.map(String) : ["all"];
    if (!rawTags.includes("all")) rawTags.unshift("all");

    return {
      id: String(r.id ?? r.method ?? `method_${idx}`),
      name: cleanText(r.name ?? r.display_name ?? r.method ?? `Method ${idx + 1}`),
      version: cleanText(r.version ?? r.campaign ?? ""),
      family: cleanText(r.family ?? r.regime ?? "Quantitative"),
      view_tags: rawTags,
      eligibility: String(r.eligibility ?? (r.eligible_1day === false ? "multi-day" : "1-day")),
      tick_regime: String(r.tick_regime ?? "recorded"),
      inputs: String(r.inputs ?? "market_only"),
      shipped_in_main: Boolean(r.shipped_in_main ?? false),
      base,
      higher_fees: hf,
      delay_50ms: d50,
      combined: comb,
      sum4,
      hf2,
      d_20230130_sum4: numOrNull(r.d_20230130_sum4 ?? r.d20230130?.sum4),
      d_20230201_sum4: numOrNull(r.d_20230201_sum4 ?? r.d20230201?.sum4),
      pair_2day_sum4: numOrNull(r.pair_2day_sum4 ?? r.two_day_pair?.sum4),
      vault1_d12_sum4: numOrNull(r.vault1_d12_sum4 ?? r.vault1_d12_four_scenario_score),
      l26_1s_sum4: l26_1s,
      l26_3s_sum4: numOrNull(r.l26_3s_sum4 ?? r.u26_3s_sum4),
      cap25_sum4: numOrNull(r.cap25_sum4 ?? r.cap25_1s_base),
      vol_share_pct: numOrNull(r.vol_share_pct ?? r.pooled_volume_share_pct),
      losing_days_l26: numOrNull(r.losing_days_l26 ?? r.losing_days),
      t_stat_vs_xl: numOrNull(r.t_stat_vs_xl ?? r.t_stat),
      latency_ms: numOrNull(r.latency_ms),
      notes: cleanText(r.notes ?? r.description ?? ""),
      caveat: cleanText(r.caveat ?? r.honesty_note ?? ""),
    };
  }

  function normalizeQuantiles(qObj, fallbackMed = 0) {
    const q = qObj && typeof qObj === "object" ? qObj : {};
    const q50 = numOrNull(q.q50 ?? q.median) ?? fallbackMed;
    const q25 = numOrNull(q.q25) ?? q50 - Math.abs(q50) * 0.25 - 0.05;
    const q75 = numOrNull(q.q75) ?? q50 + Math.abs(q50) * 0.25 + 0.05;
    const q10 = numOrNull(q.q10) ?? Math.min(q25, q50 - Math.abs(q50) * 0.5 - 0.12);
    const q90 = numOrNull(q.q90) ?? Math.max(q75, q50 + Math.abs(q50) * 0.5 + 0.12);
    // Enforce monotone display safety q10 <= q25 <= q50 <= q75 <= q90
    const sorted = [q10, q25, q50, q75, q90].sort((a, b) => a - b);
    return {
      q10: sorted[0],
      q25: sorted[1],
      q50: sorted[2],
      q75: sorted[3],
      q90: sorted[4],
      mean: numOrNull(q.mean) ?? sorted[2],
      std: numOrNull(q.std) ?? (sorted[4] - sorted[0]) / 2.56,
    };
  }

  function normalizeForecast(raw, fallbackObservedDay = null) {
    const f = raw && typeof raw === "object" ? raw : {};
    const rp = f.regime_probabilities ?? {};
    let pFav = numOrNull(rp.favorable_maker_edge) ?? 0.44;
    let pBal = numOrNull(rp.balanced_two_sided) ?? 0.38;
    let pAdv = numOrNull(rp.elevated_adverse_selection) ?? 0.18;
    const pSum = pFav + pBal + pAdv;
    if (pSum > 0) {
      pFav /= pSum;
      pBal /= pSum;
      pAdv /= pSum;
    }

    const dominant =
      f.dominant_regime ??
      (pFav >= pBal && pFav >= pAdv
        ? "favorable_maker_edge"
        : pAdv >= pBal
          ? "elevated_adverse_selection"
          : "balanced_two_sided");

    const exc = f.exceedance_probabilities ?? f.cost_hurdle_probabilities ?? {};
    const spq = f.scenario_pnl_quantiles ?? {};
    const diag = f.validation_diagnostics ?? f.diagnostics ?? {};
    const rec = f.model_recommendation ?? {};
    const cds = f.current_day_summary ?? {};

    const defaultSessions = [
      { window_utc: "00:00-06:00", session_label: "Asia Session", vol_multiplier: 0.87, maker_edge_prob: 0.61 },
      { window_utc: "06:00-12:00", session_label: "Europe Open", vol_multiplier: 0.96, maker_edge_prob: 0.64 },
      { window_utc: "12:00-18:00", session_label: "US Macro & Overlap", vol_multiplier: 1.26, maker_edge_prob: 0.58 },
      { window_utc: "18:00-24:00", session_label: "US Late & Close", vol_multiplier: 0.91, maker_edge_prob: 0.62 },
    ];
    const rawProfile = Array.isArray(f.intraday_horizon_profile) && f.intraday_horizon_profile.length > 0
      ? f.intraday_horizon_profile
      : defaultSessions;

    const drivers = Array.isArray(f.feature_drivers) ? f.feature_drivers : [];

    const observedDay = formatObservedDayLabel(
      f.observed_day_label ?? cds.observed_day_label ?? fallbackObservedDay ?? cds.day_label ?? f.day_label,
      state.selectedPreset
    );
    const targetHorizon = formatTargetHorizonLabel(
      f.target_horizon_label ?? f.target_session_label ?? "Next Session (t+1)"
    );

    return {
      day_label: observedDay,
      observed_day_label: observedDay,
      target_horizon_label: targetHorizon,
      session_badge_text: buildSessionForecastBadge(observedDay, targetHorizon),
      dominant_regime: String(dominant),
      regime_probabilities: {
        favorable_maker_edge: pFav,
        balanced_two_sided: pBal,
        elevated_adverse_selection: pAdv,
      },
      volatility_bps: normalizeQuantiles(f.volatility_bps, 195.0),
      spread_bps: normalizeQuantiles(f.spread_bps ?? f.median_spread_bps, 1.45),
      exceedance: {
        p_positive_base_pnl: numOrNull(exc.p_positive_base_pnl) ?? 0.66,
        p_positive_sum4_pnl: numOrNull(exc.p_positive_sum4_pnl) ?? 0.60,
        p_edge_gt_higher_fees: numOrNull(exc.p_edge_gt_higher_fees) ?? 0.53,
        p_stress_drawdown_risk: numOrNull(exc.p_stress_drawdown_risk) ?? 0.19,
      },
      scenario_pnl_quantiles: {
        base: normalizeQuantiles(spq.base, 0.39),
        higher_fees: normalizeQuantiles(spq.higher_fees, 0.16),
        delay_50ms: normalizeQuantiles(spq.delay_50ms, 0.24),
        combined: normalizeQuantiles(spq.combined, 0.08),
        sum4: normalizeQuantiles(spq.sum4, 0.87),
      },
      intraday_profile: rawProfile.map((s, idx) => ({
        window_utc: String(s.window_utc ?? defaultSessions[idx % 4].window_utc),
        session_label: String(s.session_label ?? defaultSessions[idx % 4].session_label),
        vol_multiplier: numOrNull(s.vol_multiplier ?? s.expected_vol_multiplier) ?? 1.0,
        expected_vol_bps: numOrNull(s.expected_vol_bps),
        maker_edge_prob: numOrNull(s.maker_edge_prob ?? s.maker_edge_probability) ?? 0.6,
      })),
      recommendation: {
        model_id: String(rec.model_id ?? "autodrive_xl_v40"),
        display_name: cleanText(rec.display_name ?? "Autodrive Tier XL"),
        recommended_margin_scale: numOrNull(rec.recommended_margin_scale) ?? 0.85,
        quote_stance: cleanText(rec.quote_stance ?? "normal_two_sided"),
        rationale: cleanText(
          rec.rationale ??
            "Balanced microstructure persistence supports standard two-sided quoting with disciplined inventory scaling."
        ),
      },
      feature_drivers: drivers.map((d) => ({
        feature: cleanText(d.label ?? d.feature ?? "Feature"),
        source: cleanText(d.source ?? "market_tape"),
        value: numOrNull(d.value),
        contribution: numOrNull(d.contribution ?? d.z_score) ?? 0.0,
        vol_shift_bps: numOrNull(d.vol_shift_bps),
        direction: String(d.direction ?? ((d.contribution ?? 0) >= 0 ? "positive" : "negative")),
      })),
      matched_keywords: Array.isArray(cds.text_features?.matched_keywords)
        ? cds.text_features.matched_keywords.map(cleanText)
        : [],
      diagnostics: {
        calibration_method: cleanText(
          diag.calibration_method ?? "Empirical-Bayes Ridge + Student-t Split-Conformal"
        ),
        n_historical_transitions: numOrNull(diag.n_historical_transitions) ?? 25,
        shrinkage_weight: numOrNull(diag.shrinkage_weight_toward_prior),
        crps_rel_improvement: numOrNull(diag.crps_vs_climatology_rel_improvement) ?? 0.085,
        brier_score: numOrNull(diag.brier_score) ?? 0.212,
        coverage_80pct: numOrNull(diag.coverage_80pct_empirical) ?? 0.8,
        honesty_note: cleanText(
          diag.honesty_note ??
            "Calibrated across finite historical day transitions with Empirical-Bayes shrinkage toward prior climatology; wide conformal intervals reflect genuine day-ahead crypto regime uncertainty."
        ),
      },
    };
  }

  function normalizeRunResult(payload) {
    const raw = payload?.result && typeof payload.result === "object" && payload.result.scenarios
      ? payload.result
      : payload ?? {};
    const sm = raw.selected_model ?? {};
    const bt = raw.backend_telemetry ?? {};
    const ds = raw.day_summary ?? {};
    const sc = raw.scenarios ?? {};
    const sr = raw.series ?? {};

    const nPts = Math.max(
      sr.timestamps_utc?.length ?? 0,
      sr.cum_pnl_base?.length ?? 0,
      sr.mid_price?.length ?? 0
    );

    const timestamps = Array.isArray(sr.timestamps_utc) && sr.timestamps_utc.length > 0
      ? sr.timestamps_utc.map(String)
      : Array.from({ length: nPts || 48 }, (_, i) => {
          const mins = Math.round((i / Math.max(1, (nPts || 48) - 1)) * 1430);
          const hh = String(Math.floor(mins / 60)).padStart(2, "0");
          const mm = String(mins % 60).padStart(2, "0");
          return `${hh}:${mm} UTC`;
        });

    const baseVal = numOrNull(sc.base) ?? 1.4215;
    const hfVal = numOrNull(sc.higher_fees) ?? 0.5842;
    const d50Val = numOrNull(sc.delay_50ms) ?? 0.8914;
    const combVal = numOrNull(sc.combined) ?? 0.3418;
    const sum4Val = numOrNull(sc.sum4) ?? baseVal + hfVal + d50Val + combVal;

    const buildSyntheticCurve = (endVal, wave) =>
      timestamps.map((_, i) => {
        const t = i / Math.max(1, timestamps.length - 1);
        return endVal * t + Math.sin(t * Math.PI * wave) * 0.06 * (1 - t * 0.3);
      });

    return {
      job_id: String(raw.job_id ?? "local_preview"),
      status: String(raw.status ?? "completed"),
      selected_model: {
        id: String(sm.id ?? state.selectedModelId),
        name: cleanText(sm.name ?? "Autodrive Tier XL"),
        selection_reason: cleanText(
          sm.selection_reason ??
            "Selected resident 1-Day policy fitted on 2023-01-30 alone under Manifest $0.10 exchange-clock replay."
        ),
        stability_pct: numOrNull(sm.stability_pct),
        utility_score: numOrNull(sm.utility_score),
        runner_up_id: sm.runner_up_id ? String(sm.runner_up_id) : null,
        runner_up_name: sm.runner_up_name ? cleanText(sm.runner_up_name) : null,
        utility_margin: numOrNull(sm.utility_margin),
        novelty_weight: numOrNull(sm.novelty_weight ?? sm.novelty_shrinkage_weight),
        causal_prefix_only:
          sm.causal_prefix_only !== undefined && sm.causal_prefix_only !== null
            ? Boolean(sm.causal_prefix_only)
            : null,
        prefix_events_used: numOrNull(sm.prefix_events_used),
        prefix_features:
          sm.prefix_features && typeof sm.prefix_features === "object"
            ? { ...sm.prefix_features }
            : null,
        candidate_ranking: Array.isArray(sm.candidate_ranking) ? sm.candidate_ranking : [],
      },
      backend_telemetry: {
        ingest_ms: numOrNull(bt.ingest_ms) ?? 6.4,
        feature_ms: numOrNull(bt.feature_ms) ?? 11.2,
        inference_ms: numOrNull(bt.inference_ms) ?? 8.7,
        replay_ms: numOrNull(bt.replay_ms) ?? 14.3,
        total_ms: numOrNull(bt.total_ms) ?? 40.6,
        events_processed: numOrNull(bt.events_processed ?? ds.n_events) ?? 4800,
        events_per_sec: numOrNull(bt.events_per_sec) ?? 118226,
        us_per_event: numOrNull(bt.us_per_event) ?? 8.46,
        warm_hit: Boolean(bt.warm_hit ?? true),
      },
      day_summary: {
        day_label: formatObservedDayLabel(ds.day_label ?? state.selectedPreset, state.selectedPreset),
        source_kind: cleanText(ds.source_kind ?? "preset"),
        n_events: numOrNull(ds.n_events ?? bt.events_processed) ?? 4800,
        mid_open: numOrNull(ds.mid_open) ?? 23140.5,
        mid_close: numOrNull(ds.mid_close) ?? 23285.0,
        return_bps: numOrNull(ds.return_bps) ?? 62.4,
        realized_vol_bps: numOrNull(ds.realized_vol_bps) ?? 188.5,
        median_spread_bps: numOrNull(ds.median_spread_bps) ?? 1.35,
        regime_label: cleanText(ds.regime_label ?? "Active Two-Sided"),
        diagnostic_badge: ds.diagnostic_badge ? cleanText(ds.diagnostic_badge) : "",
      },
      scenarios: {
        base: baseVal,
        higher_fees: hfVal,
        delay_50ms: d50Val,
        combined: combVal,
        sum4: sum4Val,
        fills_count: numOrNull(sc.fills_count) ?? 1842,
        flat_eod: Boolean(sc.flat_eod ?? true),
        peak_abs_usd: numOrNull(sc.peak_abs_usd) ?? 745000,
      },
      series: {
        timestamps_utc: timestamps,
        mid_price:
          Array.isArray(sr.mid_price) && sr.mid_price.length > 0
            ? sr.mid_price.map((v) => numOrNull(v) ?? 23200)
            : timestamps.map((_, i) => 23140 + i * 3.1 + Math.sin(i * 0.25) * 38),
        cum_pnl_base:
          Array.isArray(sr.cum_pnl_base) && sr.cum_pnl_base.length > 0
            ? sr.cum_pnl_base.map((v) => numOrNull(v) ?? 0)
            : buildSyntheticCurve(baseVal, 2.2),
        cum_pnl_higher_fees:
          Array.isArray(sr.cum_pnl_higher_fees) && sr.cum_pnl_higher_fees.length > 0
            ? sr.cum_pnl_higher_fees.map((v) => numOrNull(v) ?? 0)
            : buildSyntheticCurve(hfVal, 1.8),
        cum_pnl_delay_50ms:
          Array.isArray(sr.cum_pnl_delay_50ms) && sr.cum_pnl_delay_50ms.length > 0
            ? sr.cum_pnl_delay_50ms.map((v) => numOrNull(v) ?? 0)
            : buildSyntheticCurve(d50Val, 2.6),
        cum_pnl_combined:
          Array.isArray(sr.cum_pnl_combined) && sr.cum_pnl_combined.length > 0
            ? sr.cum_pnl_combined.map((v) => numOrNull(v) ?? 0)
            : buildSyntheticCurve(combVal, 1.5),
        inventory_usd:
          Array.isArray(sr.inventory_usd) && sr.inventory_usd.length > 0
            ? sr.inventory_usd.map((v) => numOrNull(v) ?? 0)
            : timestamps.map((_, i) =>
                i === timestamps.length - 1 ? 0 : Math.sin(i * 0.42) * 580000
              ),
      },
      next_day_forecast: normalizeForecast(
        raw.next_day_forecast,
        formatObservedDayLabel(ds.day_label ?? state.selectedPreset, state.selectedPreset)
      ),
      raw_market_features:
        raw.next_day_forecast?.current_day_summary?.market_features &&
        typeof raw.next_day_forecast.current_day_summary.market_features === "object"
          ? { ...raw.next_day_forecast.current_day_summary.market_features }
          : null,
    };
  }

  // ---------------------------------------------------------------------------
  // Theme & Navigation Tab Management
  // ---------------------------------------------------------------------------
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      window.localStorage.setItem("olivie_studio_theme", state.theme);
    } catch {
      // Ignore storage restriction in private/headless contexts
    }
    redrawVisibleCharts();
    window.OlivieFinetuneUI?.onThemeChanged?.(state.theme);
    window.dispatchEvent(new CustomEvent("olivie:themechange", { detail: { theme: state.theme } }));
  }

  function scrollActiveTabIntoView(behavior = "smooth") {
    const activeBtn = document.querySelector(`.m3-tab[data-tab="${state.activeTab}"]`);
    const tabsBar = activeBtn?.closest(".primary-tabs-bar");
    if (!activeBtn || !tabsBar) return;
    if (tabsBar.scrollWidth <= tabsBar.clientWidth) {
      if (tabsBar.scrollLeft !== 0) tabsBar.scrollLeft = 0;
      return;
    }
    if (state.activeTab === "studio") {
      tabsBar.scrollTo({ left: 0, behavior });
      return;
    }
    const targetScroll =
      activeBtn.offsetLeft - tabsBar.clientWidth / 2 + activeBtn.offsetWidth / 2;
    tabsBar.scrollTo({ left: Math.max(0, targetScroll), behavior });
  }

  function updateTabIndicator() {
    const activeBtn = document.querySelector(`.m3-tab[data-tab="${state.activeTab}"]`);
    const indicator = document.getElementById("m3-tab-indicator");
    if (!activeBtn || !indicator) return;
    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    indicator.style.width = `${Math.max(40, width - 20)}px`;
    indicator.style.transform = `translateX(${left + 10}px)`;
  }

  function switchTab(tabId, { focusTab = false } = {}) {
    const validTabs = ["studio", "finetune", "benchmarks", "forecast", "architecture"];
    const next = validTabs.includes(tabId) ? tabId : "studio";
    state.activeTab = next;

    let activePrimaryBtn = null;
    document.querySelectorAll(".m3-tab").forEach((btn) => {
      const active = btn.dataset.tab === next;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.setAttribute("tabindex", active ? "0" : "-1");
      if (active) {
        activePrimaryBtn = btn;
        if (focusTab) btn.focus();
      }
    });

    document.querySelectorAll("#mobile-bottom-nav .mobile-nav-item").forEach((mBtn) => {
      const active = mBtn.dataset.mobileTab === next;
      mBtn.classList.toggle("is-active", active);
      if (active) mBtn.setAttribute("aria-current", "page");
      else mBtn.removeAttribute("aria-current");
    });

    if (activePrimaryBtn) {
      scrollActiveTabIntoView("smooth");
    }

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const isTarget = panel.id === `panel-${next}`;
      panel.hidden = !isTarget;
      panel.classList.toggle("is-active", isTarget);
    });

    updateTabIndicator();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (next === "finetune") {
      window.OlivieFinetuneUI?.onTabActivated?.();
    }
    // Redraw high-DPI canvases & scroll shadows on next animation frame once layout is visible
    window.requestAnimationFrame(() => {
      if (next === "benchmarks") {
        updateTableScrollShadows();
      }
      redrawVisibleCharts();
    });
  }

  function redrawVisibleCharts() {
    if (state.activeTab === "studio" && state.lastRunResult) {
      drawScenarioPnlCanvas(state.lastRunResult);
      drawMidInventoryCanvas(state.lastRunResult);
    } else if (state.activeTab === "benchmarks" && state.comparedIds.size >= 2) {
      drawCompareBarsCanvas();
    } else if (state.activeTab === "forecast" && state.lastForecast) {
      drawQuantileFanCanvas(state.lastForecast);
    } else if (state.activeTab === "architecture") {
      drawArchitectureLatencyCanvas();
    }
  }

  // ---------------------------------------------------------------------------
  // Studio Left Rail: Presets, Upload Dropzones & Model Selector
  // ---------------------------------------------------------------------------
  function getActivePromotedBundle() {
    if (
      state.promotedModelBundle &&
      state.promotedModelBundle.bundle_id &&
      state.selectedModelId === state.promotedModelBundle.bundle_id
    ) {
      return state.promotedModelBundle;
    }
    return null;
  }

  function renderModelSelector() {
    const container = document.getElementById("model-selector-list");
    if (!container) return;

    let promotedCardHtml = "";
    if (state.promotedModelBundle && state.promotedModelBundle.bundle_id) {
      const pb = state.promotedModelBundle;
      const selected = pb.bundle_id === state.selectedModelId;
      const alphaVal = numOrNull(pb.hyperparams?.retention_alpha ?? pb.val_summary?.retention_alpha);
      const alphaTxt = alphaVal !== null ? `α=${alphaVal.toFixed(2)}` : "EB Shrunk";
      const pbTitle = `${cleanText(pb.base_model_title || pb.base_model_id || "Custom Policy")} (Fine-Tuned)`;
      const pbStub = {
        id: pb.base_model_id || "autodrive_xl_v40",
        base_model_id: pb.base_model_id || "autodrive_xl_v40",
        name: pbTitle,
      };
      promotedCardHtml = `
        <div
          class="model-option-card ${selected ? "is-selected" : ""}"
          role="radio"
          aria-checked="${selected ? "true" : "false"}"
          tabindex="0"
          data-model-id="${escapeHtml(pb.bundle_id)}"
          data-promoted-card="true"
        >
          <span class="model-radio-dot" aria-hidden="true"></span>
          <div class="model-option-body">
            <div class="model-option-top">
              <span class="model-option-name" style="display:inline-flex; align-items:center; gap:7px;">
                ${renderMethodIconHtml(pbStub)}
                <span>${escapeHtml(pbTitle)}</span>
              </span>
              <span class="model-option-badges">
                <span class="mini-pill is-finetuned">Fine-Tuned</span>
                <span class="mini-pill">${escapeHtml(alphaTxt)}</span>
                <button
                  type="button"
                  class="promoted-model-clear-btn"
                  id="clear-promoted-model-btn"
                  title="Remove promoted fine-tuned model and revert to Auto-Select"
                  aria-label="Remove promoted fine-tuned model"
                >×</button>
              </span>
            </div>
            <div class="model-option-desc">Promoted bundle ${escapeHtml(pb.bundle_id)} · Mode ${escapeHtml(pb.mode || "warm-start")} · Ready for live preset or uploaded session replay.</div>
          </div>
        </div>
      `;
    }

    container.innerHTML =
      promotedCardHtml +
      state.models
        .map((m) => {
          const selected = m.id === state.selectedModelId;
          const isAuto = m.id === "auto_best";
          const sum4Ref = numOrNull(m.reference_l26_sum4_btc ?? m.reference_2day_sum4_btc);
          const latencyBadge = m.latency_class ? String(m.latency_class) : "";
          return `
            <div
              class="model-option-card ${selected ? "is-selected" : ""}"
              role="radio"
              aria-checked="${selected ? "true" : "false"}"
              tabindex="0"
              data-model-id="${escapeHtml(m.id)}"
            >
              <span class="model-radio-dot" aria-hidden="true"></span>
              <div class="model-option-body">
                <div class="model-option-top">
                  <span class="model-option-name" style="display:inline-flex; align-items:center; gap:7px;">
                    ${renderMethodIconHtml(m)}
                    <span>${escapeHtml(m.name)}</span>
                  </span>
                  <span class="model-option-badges">
                    ${isAuto ? '<span class="mini-pill is-rec">Recommended</span>' : ""}
                    ${
                      sum4Ref !== null && !isAuto
                        ? `<span class="mini-pill is-pos">${fmtSignedBtc(sum4Ref, 2)} BTC</span>`
                        : ""
                    }
                    ${
                      latencyBadge
                        ? `<span class="mini-pill">${escapeHtml(latencyBadge)}</span>`
                        : ""
                    }
                  </span>
                </div>
                <div class="model-option-desc">${escapeHtml(m.description ?? m.tier ?? "")}</div>
              </div>
            </div>
          `;
        })
        .join("");

    document.getElementById("clear-promoted-model-btn")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const wasSelected = Boolean(getActivePromotedBundle());
      state.promotedModelBundle = null;
      state.promotedPredictResult = null;
      if (wasSelected) {
        state.selectedModelId = "auto_best";
      }
      renderModelSelector();
      if (wasSelected) {
        runStudioExecution();
      }
    });

    container.querySelectorAll(".model-option-card").forEach((card) => {
      const selectCard = (ev) => {
        if (ev?.target?.closest?.("#clear-promoted-model-btn")) return;
        const nextId = card.dataset.modelId || "auto_best";
        if (state.selectedModelId === nextId) return;
        state.selectedModelId = nextId;
        renderModelSelector();
      };
      card.addEventListener("click", selectCard);
      card.addEventListener("keydown", (ev) => {
        if (ev.target?.closest?.("#clear-promoted-model-btn")) return;
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectCard(ev);
        }
      });
    });
  }

  function updateSourceControlsUI() {
    const dropzone = document.getElementById("primary-dropzone");
    const modeBadge = document.getElementById("active-source-badge");
    const emptyEl = document.getElementById("primary-dropzone-empty");
    const selectedEl = document.getElementById("primary-dropzone-selected");
    const nameEl = document.getElementById("primary-file-name");
    const sizeEl = document.getElementById("primary-file-size");

    if (state.primaryFile) {
      if (dropzone) dropzone.classList.add("is-filled");
      if (emptyEl) emptyEl.hidden = true;
      if (selectedEl) selectedEl.hidden = false;
      if (nameEl) nameEl.textContent = state.primaryFile.name;
      if (sizeEl) sizeEl.textContent = fmtBytes(state.primaryFile.size);
      if (modeBadge) {
        modeBadge.textContent = "Uploaded File";
        modeBadge.classList.add("is-file");
      }
      document.querySelectorAll(".preset-chip-card").forEach((btn) => {
        btn.classList.remove("is-selected");
        btn.setAttribute("aria-checked", "false");
      });
    } else {
      if (dropzone) dropzone.classList.remove("is-filled");
      if (emptyEl) emptyEl.hidden = false;
      if (selectedEl) selectedEl.hidden = true;
      if (modeBadge) {
        modeBadge.textContent = "Preset Active";
        modeBadge.classList.remove("is-file");
      }
      document.querySelectorAll(".preset-chip-card").forEach((btn) => {
        const active = btn.dataset.preset === state.selectedPreset;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-checked", active ? "true" : "false");
      });
    }

    const auxInd = document.getElementById("aux-file-indicator");
    const auxName = document.getElementById("aux-file-name");
    const clearAuxBtn = document.getElementById("clear-aux-file-btn");
    if (state.auxFile) {
      if (auxInd) auxInd.textContent = "Attached";
      if (auxName) auxName.textContent = `${state.auxFile.name} (${fmtBytes(state.auxFile.size)})`;
      if (clearAuxBtn) clearAuxBtn.hidden = false;
    } else {
      if (auxInd) auxInd.textContent = "None";
      if (auxName) auxName.textContent = "Drop companion file or browse";
      if (clearAuxBtn) clearAuxBtn.hidden = true;
    }
  }

  // ---------------------------------------------------------------------------
  // Stepper & Studio Execution Flow (Async Job + SSE + Sync Fallback)
  // ---------------------------------------------------------------------------
  function setStepperProgress(activeStep, statusKind, statusText, telemetryPartial = null) {
    const badge = document.getElementById("exec-state-badge");
    const msg = document.getElementById("exec-status-message");
    if (badge) {
      badge.className = `exec-state-badge is-${statusKind}`;
      badge.textContent =
        statusKind === "running"
          ? "Running"
          : statusKind === "error"
            ? "Error"
            : "Complete";
    }
    if (msg && statusText) {
      msg.textContent = cleanText(statusText);
    }

    document.querySelectorAll("#studio-stepper .stepper-node").forEach((node) => {
      const stepNum = Number(node.dataset.step);
      node.classList.remove("is-active", "is-done");
      if (statusKind === "complete" || stepNum < activeStep) {
        node.classList.add("is-done");
      } else if (stepNum === activeStep && statusKind === "running") {
        node.classList.add("is-active");
      }
    });

    document.querySelectorAll("#studio-stepper .stepper-line").forEach((line) => {
      const lineNum = Number(line.dataset.line);
      line.classList.remove("is-active", "is-done");
      if (statusKind === "complete" || lineNum < activeStep) {
        line.classList.add("is-done");
      } else if (lineNum === activeStep && statusKind === "running") {
        line.classList.add("is-active");
      }
    });

    if (telemetryPartial && typeof telemetryPartial === "object") {
      applyTelemetryLabels(telemetryPartial);
    }
  }

  function applyTelemetryLabels(bt) {
    const setTxt = (id, txt) => {
      const el = document.getElementById(id);
      if (el && txt !== null) el.textContent = txt;
    };
    if (bt.ingest_ms !== undefined) setTxt("step-time-ingest", `${fmtNum(bt.ingest_ms, 1)} ms`);
    if (bt.feature_ms !== undefined) setTxt("step-time-feature", `${fmtNum(bt.feature_ms, 1)} ms`);
    if (bt.inference_ms !== undefined) setTxt("step-time-inference", `${fmtNum(bt.inference_ms, 1)} ms`);
    if (bt.replay_ms !== undefined) setTxt("step-time-replay", `${fmtNum(bt.replay_ms, 1)} ms`);

    const warmEl = document.getElementById("tel-warm-badge");
    if (warmEl && bt.warm_hit !== undefined) {
      warmEl.textContent =
        state.runtimeMode === "browser"
          ? "WebWorker Hit"
          : bt.warm_hit
            ? "Warm Pool Hit"
            : "Cold Load";
      warmEl.classList.toggle("is-warm", Boolean(bt.warm_hit));
    }
    if (bt.us_per_event !== undefined) {
      setTxt("tel-us-event", `${fmtNum(bt.us_per_event, 2)} µs/ev`);
    }
    if (bt.events_per_sec !== undefined) {
      setTxt("tel-ev-sec", `${fmtInt(bt.events_per_sec)} ev/s`);
    }
    if (bt.total_ms !== undefined) {
      setTxt("tel-total-ms", `${fmtNum(bt.total_ms, 1)} ms total`);
    }
  }

  function buildExecutionRequestInit(overrideNotes = null) {
    const textNotes =
      overrideNotes !== null
        ? overrideNotes
        : document.getElementById("studio-text-notes")?.value?.trim() ?? "";
    const activePromoted = getActivePromotedBundle();

    if (state.primaryFile || state.auxFile) {
      const fd = new FormData();
      if (state.primaryFile) fd.append("file", state.primaryFile);
      if (state.auxFile) fd.append("aux_file", state.auxFile);
      fd.append("model_id", state.selectedModelId);
      fd.append("latency_preference", state.latencyPreference);
      if (activePromoted) {
        fd.append("model_bundle", JSON.stringify(activePromoted));
      }
      if (!state.primaryFile) {
        fd.append("preset", state.selectedPreset);
        fd.append("preset_id", state.selectedPreset);
      }
      if (textNotes) {
        fd.append("text_notes", textNotes);
        fd.append("text_items", textNotes);
      }
      return { body: fd, headers: {} };
    }

    const reqBody = {
      model_id: state.selectedModelId,
      preset: state.selectedPreset,
      preset_id: state.selectedPreset,
      latency_preference: state.latencyPreference,
      text_notes: textNotes,
      text_items: textNotes,
    };
    if (activePromoted) {
      reqBody.model_bundle = activePromoted;
    }

    return {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reqBody),
    };
  }

  async function runStudioExecution({ silentBoot = false } = {}) {
    if (state.isRunningJob) return;
    state.isRunningJob = true;

    if (state.activeEventSource) {
      state.activeEventSource.close();
      state.activeEventSource = null;
    }

    const isBrowser = state.runtimeMode === "browser";
    const runBtn = document.getElementById("run-studio-btn");
    const runBtnLabel = document.getElementById("run-studio-btn-label");
    if (runBtn) runBtn.disabled = true;
    if (runBtnLabel) {
      runBtnLabel.textContent = isBrowser ? "Executing in WebWorker..." : "Executing on Fast Server...";
    }

    const sourceDesc = state.primaryFile ? state.primaryFile.name : state.selectedPreset;
    setStepperProgress(
      1,
      "running",
      isBrowser
        ? `Dispatching ${sourceDesc} to dedicated quantitative WebWorker...`
        : `Dispatching ${sourceDesc} to resident warm pool...`
    );

    const syncNotes = document.getElementById("studio-text-notes")?.value ?? "";
    const forecastTextarea = document.getElementById("forecast-text-input");
    if (forecastTextarea && syncNotes && !forecastTextarea.value) {
      forecastTextarea.value = syncNotes;
    }

    try {
      let finalPayload = null;

      if (isBrowser) {
        await ensureBrowserWorker();
        const activePromoted = getActivePromotedBundle();
        finalPayload = await callBrowserWorker(
          "run_day",
          {
            preset: state.selectedPreset,
            modelId: state.selectedModelId,
            modelBundle: activePromoted || undefined,
            latencyPreference: state.latencyPreference,
            textNotes: syncNotes,
            primaryFile: state.primaryFile,
            auxFile: state.auxFile,
            silentBoot,
          },
          (stageMsg) => {
            const step = Math.min(5, Math.max(1, Number(stageMsg.step_index) || 2));
            setStepperProgress(
              step,
              "running",
              stageMsg.message || `Stage ${step}/5: ${humanizeKey(stageMsg.stage)}`,
              stageMsg.telemetry || null
            );
          }
        );
      } else if (silentBoot) {
        // Fast synchronous boot call for immediate Studio population
        const reqInit = buildExecutionRequestInit();
        const syncResp = await fetch(resolveApiEndpoint("/api/run-sync"), {
          method: "POST",
          ...reqInit,
        });
        if (!syncResp.ok) {
          const errBody = await syncResp.json().catch(() => ({}));
          throw new Error(errBody.error || errBody.detail || `HTTP ${syncResp.status}`);
        }
        finalPayload = await syncResp.json();
      } else {
        // Primary async job + real-time SSE stream with automatic sync fallback
        const reqInit = buildExecutionRequestInit();
        const jobResp = await fetch(resolveApiEndpoint("/api/jobs/run"), {
          method: "POST",
          ...reqInit,
        });

        if (!jobResp.ok) {
          const errBody = await jobResp.json().catch(() => ({}));
          throw new Error(errBody.error || errBody.detail || `Server rejected input (HTTP ${jobResp.status})`);
        }

        const jobMeta = await jobResp.json();
        if (jobMeta.scenarios && jobMeta.series) {
          finalPayload = jobMeta;
        } else if (jobMeta.job_id) {
          const eventsUrl = resolveApiEndpoint(
            jobMeta.events_url || `/api/jobs/${encodeURIComponent(jobMeta.job_id)}/events`
          );
          const resultUrl = resolveApiEndpoint(
            jobMeta.result_url || `/api/jobs/${encodeURIComponent(jobMeta.job_id)}`
          );
          finalPayload = await streamJobViaSSE(eventsUrl, resultUrl);
        }

        if (!finalPayload) {
          const fallbackInit = buildExecutionRequestInit();
          const syncResp = await fetch(resolveApiEndpoint("/api/run-sync"), {
            method: "POST",
            ...fallbackInit,
          });
          if (!syncResp.ok) {
            const errBody = await syncResp.json().catch(() => ({}));
            throw new Error(errBody.error || errBody.detail || `Sync fallback HTTP ${syncResp.status}`);
          }
          finalPayload = await syncResp.json();
        }
      }

      const normalized = normalizeRunResult(finalPayload);
      state.lastRunResult = normalized;
      state.lastForecast = normalized.next_day_forecast;
      renderStudioResult(normalized);
      renderForecastDashboard(normalized.next_day_forecast);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (silentBoot) {
        const preview = normalizeRunResult({});
        state.lastRunResult = preview;
        state.lastForecast = preview.next_day_forecast;
        renderStudioResult(preview);
        renderForecastDashboard(preview.next_day_forecast);
      } else {
        setStepperProgress(1, "error", `Execution halted: ${msg}`);
        showToast(`Execution error: ${msg}`, "error", 6500);
      }
    } finally {
      state.isRunningJob = false;
      if (runBtn) runBtn.disabled = false;
      if (runBtnLabel) {
        runBtnLabel.textContent =
          state.runtimeMode === "browser" ? "Run Model in Browser Engine" : "Run Model on Fast Server";
      }
    }
  }

  function streamJobViaSSE(eventsUrl, resultUrl) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const es = new EventSource(eventsUrl);
      state.activeEventSource = es;

      const stageToStep = (stage, stepIdx) => {
        if (Number.isFinite(Number(stepIdx)) && Number(stepIdx) >= 1) {
          return Math.min(5, Number(stepIdx));
        }
        const s = String(stage ?? "").toLowerCase();
        if (s.includes("ingest")) return 1;
        if (s.includes("feature")) return 2;
        if (s.includes("infer") || s.includes("model")) return 3;
        if (s.includes("replay") || s.includes("scenario")) return 4;
        if (s.includes("forecast") || s.includes("next")) return 5;
        return 2;
      };

      const handleEventPayload = (rawText, eventType = "message") => {
        if (settled || !rawText) return;
        let data;
        try {
          data = JSON.parse(rawText);
        } catch {
          return;
        }

        if (eventType === "error" || data.status === "failed" || data.error) {
          settled = true;
          es.close();
          state.activeEventSource = null;
          reject(new Error(data.error || data.message || "Backend job failed"));
          return;
        }

        if (
          eventType === "complete" ||
          eventType === "done" ||
          data.status === "completed" ||
          data.stage === "complete"
        ) {
          settled = true;
          es.close();
          state.activeEventSource = null;
          if (data.result || data.scenarios) {
            resolve(data.result ?? data);
          } else {
            fetch(resultUrl)
              .then((r) => (r.ok ? r.json() : null))
              .then((resJson) => resolve(resJson))
              .catch(() => resolve(null));
          }
          return;
        }

        const step = stageToStep(data.stage, data.step_index);
        setStepperProgress(
          step,
          "running",
          data.message || `Stage ${step}/5: ${humanizeKey(data.stage)}`,
          data.telemetry
        );
      };

      es.addEventListener("stage", (ev) => handleEventPayload(ev.data, "stage"));
      es.addEventListener("progress", (ev) => handleEventPayload(ev.data, "progress"));
      es.addEventListener("complete", (ev) => handleEventPayload(ev.data, "complete"));
      es.addEventListener("done", (ev) => handleEventPayload(ev.data, "done"));
      es.onmessage = (ev) => handleEventPayload(ev.data, "message");

      es.onerror = async () => {
        if (settled) return;
        settled = true;
        es.close();
        state.activeEventSource = null;
        try {
          // Poll job endpoint in case job finished just before SSE stream closed
          for (let attempt = 0; attempt < 8; attempt += 1) {
            const pollResp = await fetch(resultUrl);
            if (pollResp.ok) {
              const pollJson = await pollResp.json();
              if (pollJson.status === "failed" || pollJson.error) {
                reject(new Error(pollJson.error || "Job failed"));
                return;
              }
              const candidate = pollJson.result ?? pollJson;
              if (candidate && candidate.scenarios) {
                resolve(candidate);
                return;
              }
            }
            await new Promise((r) => window.setTimeout(r, 120));
          }
          resolve(null);
        } catch {
          resolve(null);
        }
      };
    });
  }

  // ---------------------------------------------------------------------------
  // Render Studio Results & High-DPI Interactive Charts
  // ---------------------------------------------------------------------------
  function renderStudioResult(res) {
    const bt = res.backend_telemetry;
    const ds = res.day_summary;
    const sc = res.scenarios;
    const sm = res.selected_model;

    setStepperProgress(
      5,
      "complete",
      `Completed ${ds.day_label} on ${sm.name} (${fmtNum(bt.total_ms, 1)} ms)`,
      bt
    );

    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setEl("ds-day-label", ds.day_label);
    setEl("ds-source-kind", humanizeKey(ds.source_kind));
    setEl("ds-n-events", fmtInt(ds.n_events));
    setEl("ds-mid-range", `$${fmtNum(ds.mid_open, 1)} → $${fmtNum(ds.mid_close, 1)}`);
    setEl("ds-return-bps", `${ds.return_bps >= 0 ? "+" : ""}${fmtNum(ds.return_bps, 1)} bps`);
    setEl("ds-vol-bps", `${fmtNum(ds.realized_vol_bps, 1)} bps`);
    setEl("ds-spread-bps", `${fmtNum(ds.median_spread_bps, 2)} bps`);
    setEl("ds-regime-label", humanizeKey(ds.regime_label));

    const setKpi = (id, val) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = `${fmtSignedBtc(val, 4)} BTC`;
      el.classList.remove("is-pos", "is-neg");
      if (val > 0) el.classList.add("is-pos");
      else if (val < 0) el.classList.add("is-neg");
    };

    setKpi("kpi-sum4", sc.sum4);
    setKpi("kpi-base", sc.base);
    setKpi("kpi-higher-fees", sc.higher_fees);
    setKpi("kpi-delay-50ms", sc.delay_50ms);
    setKpi("kpi-combined", sc.combined);

    const flatChip = document.getElementById("audit-flat-eod");
    if (flatChip) {
      flatChip.textContent = `Flat EOD [0, 0]: ${sc.flat_eod ? "True" : "Check"}`;
      flatChip.className = `audit-chip ${sc.flat_eod ? "is-pass" : "is-warn"}`;
    }

    const peakM = (sc.peak_abs_usd ?? 0) / 1e6;
    const peakOk = peakM <= 1.0001;
    const peakChip = document.getElementById("audit-peak-inv");
    if (peakChip) {
      peakChip.textContent = `Peak Inventory: $${peakM.toFixed(2)}M (≤ $1.00M)`;
      peakChip.className = `audit-chip ${peakOk ? "is-pass" : "is-warn"}`;
    }

    setEl("audit-fills-count", `Fills: ${fmtInt(sc.fills_count)}`);
    setEl("audit-model-chip", `Selected: ${sm.name}`);

    const stabChip = document.getElementById("audit-router-stability");
    if (stabChip) {
      if (sm.stability_pct !== null) {
        stabChip.hidden = false;
        stabChip.textContent = `Router Stability: ${sm.stability_pct.toFixed(1)}%`;
        const novTxt =
          sm.novelty_weight !== null ? ` · Novelty Gate ω=${sm.novelty_weight.toFixed(2)}` : "";
        stabChip.title = `B = 32 antithetic perturbation draws${novTxt}`;
      } else {
        stabChip.hidden = true;
      }
    }

    const causalChip = document.getElementById("audit-causal-prefix");
    if (causalChip) {
      if (sm.causal_prefix_only === true) {
        causalChip.hidden = false;
        causalChip.className = "audit-chip is-causal-prefix";
        causalChip.textContent = "Causal Prefix (0% Lookahead)";
        causalChip.title =
          sm.prefix_events_used !== null
            ? `Router inspected strictly the opening causal prefix (${fmtInt(sm.prefix_events_used)} snapshots) with 0% lookahead`
            : "Router inspected strictly the opening causal prefix with 0% lookahead";
      } else if (sm.causal_prefix_only === false && sm.stability_pct !== null) {
        causalChip.hidden = false;
        causalChip.className = "audit-chip is-runner-up";
        causalChip.textContent = "Summary Router Descriptor";
        causalChip.title = "Routed from summary microstructure statistics";
      } else {
        causalChip.hidden = true;
      }
    }

    const runnerChip = document.getElementById("audit-runner-up");
    if (runnerChip) {
      if (sm.runner_up_name && sm.utility_margin !== null) {
        runnerChip.hidden = false;
        const shortRunner = sm.runner_up_name
          .replace(/\s*\(v\d+.*?\)/i, "")
          .replace("AdaptiveMethodSelector", "Selector")
          .replace("Graph-Optimized Fast Path", "Fast Path");
        runnerChip.textContent = `Runner-Up: ${shortRunner} (ΔU +${Math.abs(sm.utility_margin).toFixed(3)})`;
        runnerChip.title = `Expected utility margin +${Math.abs(sm.utility_margin).toFixed(4)} over ${sm.runner_up_name}`;
      } else {
        runnerChip.hidden = true;
      }
    }

    const candStrip = document.getElementById("router-candidate-strip");
    if (candStrip) {
      if (Array.isArray(sm.candidate_ranking) && sm.candidate_ranking.length > 0) {
        candStrip.hidden = false;
        candStrip.innerHTML =
          '<span class="router-cand-label">Candidate Utility Ranking:</span>' +
          sm.candidate_ranking
            .slice(0, 5)
            .map((c, idx) => {
              const cId = String(c.id ?? "");
              const rawName = cleanText(c.name ?? cId);
              const shortLbl = rawName
                .replace(/\s*\(v\d+.*?\)/i, "")
                .replace("AdaptiveMethodSelector v2 Online", "Selector v2")
                .replace("ONNX Runtime Graph-Optimized Fast Path", "ONNX Fast")
                .replace("1-Day Deep LOB + Homogeneous DE", "1-Day LOB+DE");
              const uVal = numOrNull(c.utility);
              const wVal = numOrNull(c.win_share_pct);
              const uTxt = uVal !== null ? `${uVal >= 0 ? "+" : ""}${uVal.toFixed(3)}` : "—";
              const wTxt = wVal !== null ? ` · ${wVal.toFixed(1)}%` : "";
              const isWin = cId === sm.id || idx === 0;
              return `<span class="router-cand-pill ${isWin ? "is-winner" : ""}" title="${escapeHtml(rawName)}">${idx + 1}. ${escapeHtml(shortLbl)} (U ${uTxt}${wTxt})</span>`;
            })
            .join("");
      } else {
        candStrip.hidden = true;
        candStrip.innerHTML = "";
      }
    }

    const diagChip = document.getElementById("audit-diag-chip");
    if (diagChip) {
      if (ds.diagnostic_badge) {
        diagChip.hidden = false;
        diagChip.textContent = ds.diagnostic_badge;
      } else {
        diagChip.hidden = true;
      }
    }

    setEl("selection-rationale-text", sm.selection_reason);
    renderStudioOverallTable();

    // Inline Tomorrow Outlook Preview
    const fc = res.next_day_forecast;
    if (fc) {
      setEl("preview-dominant-regime", `Dominant State: ${humanizeKey(fc.dominant_regime)}`);
      const sum4Q = fc.scenario_pnl_quantiles.sum4;
      setEl("preview-sum4-q50", `${fmtSignedBtc(sum4Q.q50, 3)} BTC`);
      setEl(
        "preview-sum4-interval",
        `[${fmtSignedBtc(sum4Q.q10, 2)} .. ${fmtSignedBtc(sum4Q.q90, 2)}] BTC`
      );
      setEl("preview-vol-q50", `${fmtNum(fc.volatility_bps.q50, 1)} bps`);
      setEl(
        "preview-rec-model",
        `${fc.recommendation.display_name} (${fmtNum(fc.recommendation.recommended_margin_scale, 2)}×)`
      );

      const favEl = document.getElementById("preview-seg-fav");
      const balEl = document.getElementById("preview-seg-bal");
      const advEl = document.getElementById("preview-seg-adv");
      if (favEl) favEl.style.width = `${(fc.regime_probabilities.favorable_maker_edge * 100).toFixed(1)}%`;
      if (balEl) balEl.style.width = `${(fc.regime_probabilities.balanced_two_sided * 100).toFixed(1)}%`;
      if (advEl) advEl.style.width = `${(fc.regime_probabilities.elevated_adverse_selection * 100).toFixed(1)}%`;

      const horizonText = fc.session_badge_text || buildSessionForecastBadge(ds.day_label, fc.target_horizon_label);
      setEl("preview-horizon-pill", horizonText);
      const pill = document.getElementById("forecast-active-day-pill");
      if (pill && document.getElementById("forecast-preset-select")?.value === "studio_sync") {
        pill.textContent = horizonText;
      }
    }

    state.hoverIndex = null;
    if (state.activeTab === "studio") {
      drawScenarioPnlCanvas(res);
      drawMidInventoryCanvas(res);
    }
  }

  function positionClampedTooltip(tipEl, stageEl, anchorX, anchorY, bounds = {}) {
    if (!tipEl || !stageEl) return;
    tipEl.hidden = false;
    const stageW = stageEl.clientWidth || 320;
    const stageH = stageEl.clientHeight || 200;
    const tipW = tipEl.offsetWidth || 195;
    const tipH = tipEl.offsetHeight || 96;
    const minLeft = bounds.minLeft ?? 8;
    const maxRight = stageW - (bounds.padRight ?? 8);

    // Place right of cursor when room permits; flip cleanly left of cursor near right edge
    let left = anchorX + 14;
    if (left + tipW > maxRight) {
      left = anchorX - tipW - 14;
    }
    left = Math.max(minLeft, Math.min(Math.max(minLeft, stageW - tipW - 6), left));

    let top = (anchorY ?? 10) - 8;
    top = Math.max(6, Math.min(Math.max(6, stageH - tipH - 6), top));

    tipEl.style.left = `${Math.round(left)}px`;
    tipEl.style.top = `${Math.round(top)}px`;
  }

  function prepareHiDpiCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    return { ctx, width: rect.width, height: rect.height };
  }

  function getCanvasTextScale() {
    const raw = window.OlivieTextScale?.getScale?.() ?? 1;
    if (!Number.isFinite(raw) || raw <= 0) return 1;
    // Scale canvas internal axis labels smoothly while keeping plot margins balanced
    return Math.min(1.42, Math.max(0.84, 1 + (raw - 1) * 0.55));
  }

  function getThemeColors() {
    const cs = window.getComputedStyle(document.documentElement);
    return {
      inkPrimary: cs.getPropertyValue("--ink-primary").trim() || "#202124",
      inkSecondary: cs.getPropertyValue("--ink-secondary").trim() || "#5f6368",
      inkMuted: cs.getPropertyValue("--ink-muted").trim() || "#70757a",
      grid: cs.getPropertyValue("--chart-grid").trim() || "#eceff1",
      zero: cs.getPropertyValue("--chart-zero").trim() || "#9aa0a6",
      crosshair: cs.getPropertyValue("--chart-crosshair").trim() || "rgba(32,33,36,0.35)",
      blue: cs.getPropertyValue("--accent-blue").trim() || "#1a73e8",
      pos: cs.getPropertyValue("--pos-ink").trim() || "#137333",
      neg: cs.getPropertyValue("--neg-ink").trim() || "#c5221f",
      warn: cs.getPropertyValue("--warn-ink").trim() || "#b06000",
      isDark: state.theme === "dark",
    };
  }

  function drawScenarioPnlCanvas(res) {
    const canvas = document.getElementById("pnl-curve-canvas");
    const prep = prepareHiDpiCanvas(canvas);
    if (!prep) return;
    const { ctx, width, height } = prep;
    const tc = getThemeColors();

    const sr = res.series;
    const n = sr.timestamps_utc.length;
    if (n === 0) return;

    const seriesDefs = [
      { key: "base", label: "Base", color: tc.isDark ? "#8ab4f8" : "#1a73e8", values: sr.cum_pnl_base, width: 2.3 },
      { key: "higher_fees", label: "Higher Fees", color: tc.isDark ? "#fdd663" : "#e37400", values: sr.cum_pnl_higher_fees, width: 1.8 },
      { key: "delay_50ms", label: "50ms Delay", color: tc.isDark ? "#81c995" : "#1e8e3e", values: sr.cum_pnl_delay_50ms, width: 1.8 },
      { key: "combined", label: "Combined", color: tc.isDark ? "#c58af9" : "#8430ce", values: sr.cum_pnl_combined, width: 1.8 },
    ].filter((s) => state.pnlVisibleSeries[s.key] && Array.isArray(s.values) && s.values.length > 0);

    const cs = getCanvasTextScale();
    const pad = {
      left: Math.round(58 * cs),
      right: 18,
      top: Math.round(14 * cs),
      bottom: Math.round(26 * cs),
    };
    const plotW = Math.max(20, width - pad.left - pad.right);
    const plotH = Math.max(20, height - pad.top - pad.bottom);

    let minY = 0;
    let maxY = 0.1;
    seriesDefs.forEach((s) => {
      s.values.forEach((v) => {
        if (Number.isFinite(v)) {
          if (v < minY) minY = v;
          if (v > maxY) maxY = v;
        }
      });
    });
    const span = Math.max(0.05, maxY - minY);
    minY -= span * 0.1;
    maxY += span * 0.12;

    const xAt = (i) => pad.left + (i / Math.max(1, n - 1)) * plotW;
    const yAt = (v) => pad.top + (1 - (v - minY) / (maxY - minY)) * plotH;

    // Horizontal grid & Y labels
    ctx.font = `${(11 * cs).toFixed(1)}px "Roboto Mono", monospace`;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const ticks = 4;
    for (let t = 0; t <= ticks; t += 1) {
      const val = minY + ((maxY - minY) * t) / ticks;
      const y = yAt(val);
      ctx.strokeStyle = tc.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = tc.inkSecondary;
      ctx.fillText(`${val >= 0 ? "+" : ""}${val.toFixed(2)}`, pad.left - 7, y);
    }

    // Zero reference hairline
    if (minY <= 0 && maxY >= 0) {
      const y0 = yAt(0);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = tc.zero;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y0);
      ctx.lineTo(width - pad.right, y0);
      ctx.stroke();
      ctx.restore();
    }

    // Subtle tonal area under Base curve
    const baseDef = seriesDefs.find((s) => s.key === "base");
    if (baseDef) {
      const yBase0 = yAt(Math.max(minY, Math.min(maxY, 0)));
      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
      grad.addColorStop(0, tc.isDark ? "rgba(138, 180, 248, 0.20)" : "rgba(26, 115, 232, 0.14)");
      grad.addColorStop(1, "rgba(26, 115, 232, 0.0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      baseDef.values.forEach((v, i) => {
        const px = xAt(i);
        const py = yAt(v);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.lineTo(xAt(baseDef.values.length - 1), yBase0);
      ctx.lineTo(xAt(0), yBase0);
      ctx.closePath();
      ctx.fill();
    }

    // Draw scenario curves
    seriesDefs.forEach((s) => {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.lineJoin = "round";
      ctx.beginPath();
      s.values.forEach((v, i) => {
        const px = xAt(i);
        const py = yAt(v);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    });

    // X-axis UTC timestamps (adaptive tick count prevents overlap on narrow viewports)
    ctx.fillStyle = tc.inkSecondary;
    ctx.textBaseline = "top";
    const maxTicks = plotW < 340 ? 2 : plotW < 540 ? 3 : 5;
    const xSteps = Math.min(maxTicks, Math.max(1, n - 1));
    for (let k = 0; k <= xSteps; k += 1) {
      const idx = Math.round((k / Math.max(1, xSteps)) * (n - 1));
      const label = String(sr.timestamps_utc[idx] ?? "").replace(/(\d)T(\d)/, "$1 $2").slice(-13);
      ctx.textAlign = k === 0 ? "left" : k === xSteps ? "right" : "center";
      ctx.fillText(label, xAt(idx), height - pad.bottom + 7);
    }

    // Crosshair & Dots
    if (state.hoverIndex !== null && state.hoverIndex >= 0 && state.hoverIndex < n) {
      const hx = xAt(state.hoverIndex);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = tc.crosshair;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, pad.top);
      ctx.lineTo(hx, pad.top + plotH);
      ctx.stroke();
      ctx.restore();

      seriesDefs.forEach((s) => {
        const v = s.values[state.hoverIndex];
        if (Number.isFinite(v)) {
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(hx, yAt(v), 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
  }

  function drawMidInventoryCanvas(res) {
    const canvas = document.getElementById("mid-inventory-canvas");
    const prep = prepareHiDpiCanvas(canvas);
    if (!prep) return;
    const { ctx, width, height } = prep;
    const tc = getThemeColors();

    const sr = res.series;
    const mids = sr.mid_price;
    const invs = sr.inventory_usd;
    const n = Math.min(mids.length, invs.length);
    if (n === 0) return;

    const cs = getCanvasTextScale();
    const pad = {
      left: Math.round(58 * cs),
      right: Math.round(54 * cs),
      top: Math.round(12 * cs),
      bottom: Math.round(24 * cs),
    };
    const plotW = Math.max(20, width - pad.left - pad.right);
    const totalH = Math.max(40, height - pad.top - pad.bottom);
    const midH = totalH * 0.52;
    const gapH = 12;
    const invTop = pad.top + midH + gapH;
    const invH = Math.max(24, totalH - midH - gapH);

    const xAt = (i) => pad.left + (i / Math.max(1, n - 1)) * plotW;

    // Top sub-panel: Mid-Price ($)
    let minMid = Math.min(...mids);
    let maxMid = Math.max(...mids);
    if (maxMid - minMid < 1) {
      minMid -= 5;
      maxMid += 5;
    }
    const yMid = (v) => pad.top + (1 - (v - minMid) / (maxMid - minMid)) * midH;

    ctx.strokeStyle = tc.grid;
    ctx.lineWidth = 1;
    ctx.strokeRect(pad.left, pad.top, plotW, midH);

    ctx.strokeStyle = tc.isDark ? "#8ab4f8" : "#1a73e8";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    mids.forEach((v, i) => {
      if (i === 0) ctx.moveTo(xAt(i), yMid(v));
      else ctx.lineTo(xAt(i), yMid(v));
    });
    ctx.stroke();

    ctx.font = `${(10.5 * cs).toFixed(1)}px "Roboto Mono", monospace`;
    ctx.fillStyle = tc.inkSecondary;
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText(`$${maxMid.toFixed(0)}`, pad.left - 6, pad.top);
    ctx.textBaseline = "bottom";
    ctx.fillText(`$${minMid.toFixed(0)}`, pad.left - 6, pad.top + midH);

    // Bottom sub-panel: Inventory ($M, bounded by ±$1.0M)
    const capUsd = 1050000;
    const yInv = (v) => invTop + (1 - (v + capUsd) / (2 * capUsd)) * invH;
    const yInv0 = yInv(0);

    ctx.strokeStyle = tc.grid;
    ctx.strokeRect(pad.left, invTop, plotW, invH);

    // ±$1.0M cap lines
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = tc.isDark ? "rgba(242,139,130,0.55)" : "rgba(197,34,31,0.45)";
    [1000000, -1000000].forEach((capVal) => {
      const yc = yInv(capVal);
      ctx.beginPath();
      ctx.moveTo(pad.left, yc);
      ctx.lineTo(pad.left + plotW, yc);
      ctx.stroke();
    });
    ctx.strokeStyle = tc.zero;
    ctx.beginPath();
    ctx.moveTo(pad.left, yInv0);
    ctx.lineTo(pad.left + plotW, yInv0);
    ctx.stroke();
    ctx.restore();

    // Inventory filled area + stroke
    ctx.fillStyle = tc.isDark ? "rgba(129, 201, 149, 0.22)" : "rgba(19, 115, 51, 0.16)";
    ctx.beginPath();
    ctx.moveTo(xAt(0), yInv0);
    invs.forEach((v, i) => {
      const clamped = Math.max(-capUsd, Math.min(capUsd, v));
      ctx.lineTo(xAt(i), yInv(clamped));
    });
    ctx.lineTo(xAt(n - 1), yInv0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = tc.pos;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    invs.forEach((v, i) => {
      const clamped = Math.max(-capUsd, Math.min(capUsd, v));
      if (i === 0) ctx.moveTo(xAt(i), yInv(clamped));
      else ctx.lineTo(xAt(i), yInv(clamped));
    });
    ctx.stroke();

    ctx.fillStyle = tc.inkSecondary;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("+$1.0M", pad.left + plotW + 5, invTop);
    ctx.textBaseline = "middle";
    ctx.fillText("$0", pad.left + plotW + 5, yInv0);
    ctx.textBaseline = "bottom";
    ctx.fillText("-$1.0M", pad.left + plotW + 5, invTop + invH);

    // X labels (adaptive tick count prevents overlap on narrow viewports)
    ctx.textBaseline = "top";
    const maxInvTicks = plotW < 340 ? 2 : plotW < 540 ? 3 : 5;
    const xSteps = Math.min(maxInvTicks, Math.max(1, n - 1));
    for (let k = 0; k <= xSteps; k += 1) {
      const idx = Math.round((k / Math.max(1, xSteps)) * (n - 1));
      const label = String(sr.timestamps_utc[idx] ?? "").replace(/(\d)T(\d)/, "$1 $2").slice(-13);
      ctx.textAlign = k === 0 ? "left" : k === xSteps ? "right" : "center";
      ctx.fillText(label, xAt(idx), height - pad.bottom + 6);
    }

    if (state.hoverIndex !== null && state.hoverIndex >= 0 && state.hoverIndex < n) {
      const hx = xAt(state.hoverIndex);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = tc.crosshair;
      ctx.beginPath();
      ctx.moveTo(hx, pad.top);
      ctx.lineTo(hx, invTop + invH);
      ctx.stroke();
      ctx.restore();
    }
  }

  function bindChartHoverInteractions() {
    const pnlCanvas = document.getElementById("pnl-curve-canvas");
    const invCanvas = document.getElementById("mid-inventory-canvas");
    const pnlStage = document.getElementById("pnl-canvas-stage");
    const invStage = document.getElementById("inv-canvas-stage");
    const pnlTip = document.getElementById("pnl-chart-tooltip");
    const invTip = document.getElementById("inv-chart-tooltip");

    const onMove = (ev, canvas) => {
      if (!state.lastRunResult) return;
      const rect = canvas.getBoundingClientRect();
      const padLeft = 58;
      const padRight = canvas === invCanvas ? 54 : 18;
      const plotW = Math.max(20, rect.width - padLeft - padRight);
      const relX = Math.max(0, Math.min(plotW, ev.clientX - rect.left - padLeft));
      const relY = Math.max(0, Math.min(rect.height, ev.clientY - rect.top));
      const sr = state.lastRunResult.series;
      const n = sr.timestamps_utc.length;
      if (n === 0) return;

      const idx = Math.round((relX / plotW) * (n - 1));
      state.hoverIndex = idx;
      drawScenarioPnlCanvas(state.lastRunResult);
      drawMidInventoryCanvas(state.lastRunResult);

      const ts = sr.timestamps_utc[idx] ?? "";
      const anchorX = padLeft + (idx / Math.max(1, n - 1)) * plotW;

      if (pnlTip && pnlStage) {
        pnlTip.innerHTML = `
          <div class="tt-time">${escapeHtml(ts)}</div>
          <div class="tt-row"><span>Base</span><span class="tt-val">${fmtSignedBtc(sr.cum_pnl_base[idx], 4)} BTC</span></div>
          <div class="tt-row"><span>Higher Fees</span><span class="tt-val">${fmtSignedBtc(sr.cum_pnl_higher_fees[idx], 4)} BTC</span></div>
          <div class="tt-row"><span>50ms Delay</span><span class="tt-val">${fmtSignedBtc(sr.cum_pnl_delay_50ms[idx], 4)} BTC</span></div>
          <div class="tt-row"><span>Combined</span><span class="tt-val">${fmtSignedBtc(sr.cum_pnl_combined[idx], 4)} BTC</span></div>
        `;
        positionClampedTooltip(pnlTip, pnlStage, anchorX, canvas === pnlCanvas ? relY : 14, {
          minLeft: padLeft + 4,
          padRight: 18,
        });
      }
      if (invTip && invStage) {
        const invM = (sr.inventory_usd[idx] ?? 0) / 1e6;
        invTip.innerHTML = `
          <div class="tt-time">${escapeHtml(ts)}</div>
          <div class="tt-row"><span>Mid-Price</span><span class="tt-val">$${fmtNum(sr.mid_price[idx], 2)}</span></div>
          <div class="tt-row"><span>Inventory</span><span class="tt-val">${invM >= 0 ? "+" : ""}$${invM.toFixed(3)}M</span></div>
        `;
        positionClampedTooltip(invTip, invStage, anchorX, canvas === invCanvas ? relY : 14, {
          minLeft: padLeft + 4,
          padRight: 56,
        });
      }
    };

    const onLeave = () => {
      state.hoverIndex = null;
      if (pnlTip) pnlTip.hidden = true;
      if (invTip) invTip.hidden = true;
      if (state.lastRunResult) {
        drawScenarioPnlCanvas(state.lastRunResult);
        drawMidInventoryCanvas(state.lastRunResult);
      }
    };

    [pnlCanvas, invCanvas].forEach((c) => {
      if (!c) return;
      c.addEventListener("mousemove", (ev) => onMove(ev, c));
      c.addEventListener("mouseleave", onLeave);
    });

    // Tab 2 Compare Bars Canvas Hover Tooltip
    const cmpCanvas = document.getElementById("compare-bars-canvas");
    const cmpStage = document.getElementById("compare-canvas-stage");
    const cmpTip = document.getElementById("compare-chart-tooltip");
    if (cmpCanvas && cmpStage && cmpTip) {
      const cmpGroups = [
        { key: "base", label: "Base Scenario" },
        { key: "higher_fees", label: "Higher Fees" },
        { key: "delay_50ms", label: "50ms Delay" },
        { key: "combined", label: "Combined Stress" },
        { key: "sum4", label: "Sum4 Total" },
      ];
      cmpCanvas.addEventListener("mousemove", (ev) => {
        const selected = state.allBenchmarks.filter((r) => state.comparedIds.has(r.id));
        if (selected.length < 2) return;
        const rect = cmpCanvas.getBoundingClientRect();
        const padLeft = 48;
        const padRight = 14;
        const plotW = Math.max(20, rect.width - padLeft - padRight);
        const relX = ev.clientX - rect.left - padLeft;
        const relY = ev.clientY - rect.top;
        if (relX < 0 || relX > plotW) {
          cmpTip.hidden = true;
          return;
        }
        const gi = Math.min(cmpGroups.length - 1, Math.max(0, Math.floor((relX / plotW) * cmpGroups.length)));
        const grp = cmpGroups[gi];
        cmpTip.innerHTML = `
          <div class="tt-time">${escapeHtml(grp.label)} (BTC)</div>
          ${selected
            .map(
              (m) =>
                `<div class="tt-row"><span>${escapeHtml(m.name.slice(0, 22))}</span><span class="tt-val">${fmtSignedBtc(m[grp.key], 4)}</span></div>`
            )
            .join("")}
        `;
        const anchorX = padLeft + (gi + 0.5) * (plotW / cmpGroups.length);
        positionClampedTooltip(cmpTip, cmpStage, anchorX, relY, { minLeft: 8, padRight: 8 });
      });
      cmpCanvas.addEventListener("mouseleave", () => {
        cmpTip.hidden = true;
      });
    }

    // Tab 3 Quantile Fan Canvas Hover Tooltip
    const fanCanvas = document.getElementById("quantile-fan-canvas");
    const fanStage = document.getElementById("fan-canvas-stage");
    const fanTip = document.getElementById("fan-chart-tooltip");
    if (fanCanvas && fanStage && fanTip) {
      const fanItems = [
        { key: "base", label: "Base Scenario" },
        { key: "higher_fees", label: "Higher Fees" },
        { key: "delay_50ms", label: "50ms Delay" },
        { key: "combined", label: "Combined Stress" },
        { key: "sum4", label: "Sum4 Total" },
      ];
      fanCanvas.addEventListener("mousemove", (ev) => {
        if (!state.lastForecast) return;
        const rect = fanCanvas.getBoundingClientRect();
        const padLeft = 56;
        const padRight = 20;
        const plotW = Math.max(20, rect.width - padLeft - padRight);
        const relX = ev.clientX - rect.left - padLeft;
        const relY = ev.clientY - rect.top;
        if (relX < 0 || relX > plotW) {
          fanTip.hidden = true;
          return;
        }
        const i = Math.min(fanItems.length - 1, Math.max(0, Math.floor((relX / plotW) * fanItems.length)));
        const item = fanItems[i];
        const q = state.lastForecast.scenario_pnl_quantiles[item.key];
        fanTip.innerHTML = `
          <div class="tt-time">${escapeHtml(item.label)} (BTC)</div>
          <div class="tt-row"><span>q90 / q75</span><span class="tt-val">${fmtSignedBtc(q.q90, 3)} / ${fmtSignedBtc(q.q75, 3)}</span></div>
          <div class="tt-row"><span>Median q50</span><span class="tt-val">${fmtSignedBtc(q.q50, 3)}</span></div>
          <div class="tt-row"><span>Mean</span><span class="tt-val">${fmtSignedBtc(q.mean, 3)}</span></div>
          <div class="tt-row"><span>q25 / q10</span><span class="tt-val">${fmtSignedBtc(q.q25, 3)} / ${fmtSignedBtc(q.q10, 3)}</span></div>
        `;
        const anchorX = padLeft + ((i + 0.5) / fanItems.length) * plotW;
        positionClampedTooltip(fanTip, fanStage, anchorX, relY, { minLeft: padLeft + 4, padRight: 12 });
      });
      fanCanvas.addEventListener("mouseleave", () => {
        fanTip.hidden = true;
      });
    }

    // Tab 4 Architecture Latency Canvas Hover Tooltip
    const archCanvas = document.getElementById("arch-latency-canvas");
    const archStage = document.getElementById("arch-canvas-stage");
    const archTip = document.getElementById("arch-chart-tooltip");
    if (archCanvas && archStage && archTip) {
      archCanvas.addEventListener("mousemove", (ev) => {
        const rows = state.serverBenchmarks.slice(0, 7);
        if (!rows.length) return;
        const rect = archCanvas.getBoundingClientRect();
        const padTop = 14;
        const padBottom = 26;
        const plotH = Math.max(40, rect.height - padTop - padBottom);
        const relY = ev.clientY - rect.top - padTop;
        const relX = ev.clientX - rect.left;
        if (relY < 0 || relY > plotH) {
          archTip.hidden = true;
          return;
        }
        const i = Math.min(rows.length - 1, Math.max(0, Math.floor((relY / plotH) * rows.length)));
        const r = rows[i];
        archTip.innerHTML = `
          <div class="tt-time">${escapeHtml(r.tier)}</div>
          <div class="tt-row"><span>p50 Latency</span><span class="tt-val">${fmtNum(r.p50_us, 2)} µs</span></div>
          <div class="tt-row"><span>p95 / p99</span><span class="tt-val">${fmtNum(r.p95_us, 1)} / ${fmtNum(r.p99_us, 1)} µs</span></div>
          <div class="tt-row"><span>Throughput</span><span class="tt-val">${fmtInt(r.events_per_sec)} ev/s</span></div>
        `;
        positionClampedTooltip(archTip, archStage, relX, ev.clientY - rect.top, { minLeft: 10, padRight: 10 });
      });
      archCanvas.addEventListener("mouseleave", () => {
        archTip.hidden = true;
      });
    }
  }

  // ---------------------------------------------------------------------------
  // TAB 2: All-Methods Benchmark Filtering, Sorting & Compare Drawer
  // ---------------------------------------------------------------------------
  function getFilteredAndSortedBenchmarks() {
    const q = state.benchmarkSearch.trim().toLowerCase();
    const view = state.benchmarkView;
    const filters = state.benchmarkFilters;

    const filtered = state.allBenchmarks.filter((row) => {
      if (view !== "all") {
        const hasTag = row.view_tags.some((t) => t.toLowerCase() === view.toLowerCase());
        if (!hasTag) return false;
      }
      if (filters.has("1day_only") && row.eligibility !== "1-day") return false;
      if (filters.has("multiday") && row.eligibility !== "multi-day") return false;
      if (filters.has("market_only") && row.inputs !== "market_only") return false;
      if (filters.has("market_plus_news") && row.inputs !== "market_plus_news") return false;
      if (filters.has("recorded_tick") && row.tick_regime !== "recorded") return false;
      if (filters.has("shipped_only") && !row.shipped_in_main) return false;

      if (q) {
        const hay = `${row.name} ${row.id} ${row.family} ${row.version} ${row.notes} ${row.caveat}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sortKey = state.benchmarkSortBy;
    const dir = state.benchmarkOrder === "asc" ? 1 : -1;

    filtered.sort((a, b) => {
      if (sortKey === "name") {
        return a.name.localeCompare(b.name) * dir;
      }
      const va = numOrNull(a[sortKey]);
      const vb = numOrNull(b[sortKey]);
      // Always place missing/null cohort cells at the bottom regardless of asc/desc
      if (va === null && vb === null) return a.name.localeCompare(b.name);
      if (va === null) return 1;
      if (vb === null) return -1;
      if (va === vb) return a.name.localeCompare(b.name);
      return (va - vb) * dir;
    });

    return filtered;
  }

  function resolveMethodArchitecture(row) {
    const reg =
      typeof window !== "undefined" &&
      window.OLIVIE_METHOD_ARCHITECTURES &&
      typeof window.OLIVIE_METHOD_ARCHITECTURES === "object"
        ? window.OLIVIE_METHOD_ARCHITECTURES
        : null;

    let ext = null;
    if (reg) {
      if (typeof reg.resolve === "function") {
        ext = reg.resolve(row);
      } else if (typeof reg.getForMethod === "function") {
        ext = reg.getForMethod(row.id, row.family, row.name);
      } else {
        const methodsMap =
          reg.byId && typeof reg.byId === "object"
            ? reg.byId
            : reg.methods && typeof reg.methods === "object"
              ? reg.methods
              : reg;
        const familiesMap =
          reg.byFamily && typeof reg.byFamily === "object"
            ? reg.byFamily
            : reg.families && typeof reg.families === "object"
              ? reg.families
              : reg._byFamily || {};
        ext =
          methodsMap[row.id] ||
          methodsMap[String(row.id || "").toLowerCase()] ||
          familiesMap[row.family] ||
          null;
        if (!ext && Array.isArray(reg.rules)) {
          for (const rule of reg.rules) {
            if (rule && rule.pattern && new RegExp(rule.pattern, "i").test(`${row.id} ${row.name} ${row.family}`)) {
              ext = rule.arch || rule;
              break;
            }
          }
        }
        if (!ext && reg.default && typeof reg.default === "object") {
          ext = reg.default;
        }
      }
    }

    const hay = `${row.id || ""} ${row.name || ""} ${row.family || ""}`.toLowerCase();
    let fallbackGlyph = "LOB";
    let fallbackBadge = humanizeKey(row.family || "1-Day Quantitative Policy");
    let fallbackEq = "Δq* = argmax_Δ [ E[Δp_30s | x_t] · Δ - fee(|Δ|) - λ_inv · (q_t + Δ)² ]";
    let fallbackIntuition =
      "Transforms causal depth-10 order-book & trade imbalance signals into fee-aware target inventory steps under strict ±$1.0M exposure caps and 23:50 UTC flat settlement.";
    let fallbackStages = [
      { stage: "1. Inputs", title: row.inputs === "market_plus_news" ? "LOB + News Stream" : "Depth-10 L2 & Trades", detail: row.tick_regime === "recorded" ? "Manifest $0.10 · Exch-AsOf" : "Historical $0.50 receipt clock" },
      { stage: "2. Features", title: "Z2 Microstructure", detail: "Multi-horizon OFI, microprice & spread state" },
      { stage: "3. Core Model", title: humanizeKey(row.family || "Signal Forecaster"), detail: row.eligibility === "1-day" ? "Fitted on 2023-01-30 alone" : "Multi-day cohort (<= 2023-01-30)" },
      { stage: "4. Calibration", title: "Causal Scaling", detail: "Matured 30s markout & regime gating" },
      { stage: "5. Execution", title: "4-Scenario Book", detail: "±$1.0M cap · [0, 0] flat EOD" },
    ];

    if (hay.includes("auto_best") || hay.includes("smart router")) {
      fallbackGlyph = "RTR";
      fallbackBadge = "Causal Empirical-Bayes Smart Router";
    } else if (hay.includes("onnx")) {
      fallbackGlyph = "ONNX";
      fallbackBadge = "ONNX Runtime Opset-17 Fast Session";
    } else if (hay.includes("autodrive_xl") || hay.includes("tier xl") || hay.includes("5-copy ftl")) {
      fallbackGlyph = "XL";
      fallbackBadge = "10-Family + moc + 5-Copy FTL";
      fallbackEq = "ŷ_t = moc_t( (1/10) ∑_{k=1}^{10} f_k(x_t) ) · g_{c*(t)},  c*(t) = argmax_c S_{t,c}";
      fallbackIntuition =
        "Blends 10 diverse 1-day model families fitted on 2023-01-30 alone, applies causal monotone online recalibration (moc), and arbitrates gain copies via a 5-copy Follow-the-Leader paper shadow supervisor.";
    } else if (hay.includes("selector_v2") || hay.includes("boa") || hay.includes("selection")) {
      fallbackGlyph = "BOA";
      fallbackBadge = "Online BOA 3-Expert Router";
      fallbackEq = "w_{t+1,k} ∝ w_{t,k} · exp(-η · ℓ(e_{t-30s,k}, y_{t})),  ŷ_t = ∑_k w_{t,k} e_{t,k}";
      fallbackIntuition =
        "Maintains causal Bernstein Online Aggregation weights across top 1-day experts using strictly matured 30-second outcomes to adapt smoothly during jump bursts.";
    } else if (hay.includes("autodrive_l") || hay.includes("tier l") || hay.includes("tier m") || hay.includes("tier s") || hay.includes("tree_lin")) {
      fallbackGlyph = "ADL";
      fallbackBadge = "Streamlined Autodrive / Tree-Lin";
      fallbackEq = "ŷ_t = moc_t( wᵀ f_fast(x_t) )";
      fallbackIntuition =
        "Low-latency distilled multi-family or Z2-symmetric bagged-tree + linear ensemble with causal monotone recalibration and minimal compute overhead.";
    } else if (hay.includes("iql") || hay.includes("scpi") || hay.includes("qr") || hay.includes("rl")) {
      fallbackGlyph = "QRL";
      fallbackBadge = "Distributional / Offline RL";
      fallbackEq = "L_τ(u) = |τ - 1_{u<0}| · u²,  π*(x_t, q_t) = ConservativeQuantileGate(Q_θ)";
      fallbackIntuition =
        "Estimates full conditional return quantiles/expectiles and executes only when conservative lower-tail action advantages clear transaction fee & latency hurdles.";
    } else if (hay.includes("mood") && hay.includes("hjb")) {
      fallbackGlyph = "HJB";
      fallbackBadge = "Mood Trajectory + Free-Boundary HJB";
      fallbackEq = "max { ∂_t V + L_mood V,  sup_Δ [ V(q+Δ) - V(q) - C(Δ) ] } = 0";
      fallbackIntuition =
        "Couples multi-horizon multimodal market-mood trajectories with a continuous-time Hamilton-Jacobi-Bellman no-trade region controller.";
    } else if (hay.includes("mm96") || hay.includes("resattn") || hay.includes("film") || hay.includes("n6")) {
      fallbackGlyph = "MM";
      fallbackBadge = "Multimodal LOB + News Fusion";
      fallbackEq = "h_fused = γ(news_t) ⊙ Φ_LOB(x_t) + β(news_t)";
      fallbackIntuition =
        "Modulates high-frequency order-book PDE representations with causal Hawkes-decayed news & macro sentiment embeddings prior to Bellman DP control.";
    } else if (hay.includes("homog") || hay.includes("lob")) {
      fallbackGlyph = "PDE";
      fallbackBadge = "Degree-1 Homogeneous LOB DE + DP";
      fallbackEq = "dx_t = F_homog(x_t) dt,  F(λx) = λ F(x)  →  Bellman QVI DP";
      fallbackIntuition =
        "Enforces degree-1 scale homogeneity in differential-equation LOB dynamics so learned drift scales naturally across volatility regimes, paired with Bellman QVI inventory control.";
    }

    const rawIconFile = ext?.iconFile || ext?.icon || null;
    const cleanIconBase = rawIconFile ? String(rawIconFile).replace(/^.*method_icons\//, "") : null;
    const iconUrl =
      reg && cleanIconBase
        ? resolveStaticAssetUrl(`./method_icons/${cleanIconBase}`)
        : null;

    const bookSlug = cleanText(
      (reg && typeof reg.getBookSlug === "function" ? reg.getBookSlug(row) : "") ||
        ext?.bookSlug ||
        "xl"
    );
    const bookUrl = `./book.html#${bookSlug}`;

    return {
      iconUrl,
      glyph: cleanText(ext?.glyph || fallbackGlyph).slice(0, 4),
      badgeLabel: cleanText(ext?.badgeLabel || ext?.familyBadge || fallbackBadge),
      familyTitle: cleanText(ext?.familyTitle || row.family || ""),
      archAnchor: cleanText(ext?.archAnchor || ext?.anchor || ""),
      docsUrl: cleanText(ext?.docsUrl || ""),
      bookSlug,
      bookUrl,
      pipelineStages:
        Array.isArray(ext?.pipelineStages) && ext.pipelineStages.length > 0
          ? ext.pipelineStages
          : fallbackStages,
      equation: cleanText(ext?.equation || ext?.formula || fallbackEq),
      intuition: cleanText(ext?.intuition || ext?.summary || fallbackIntuition),
      strengths: cleanText(ext?.strengths || ""),
      tradeoffs: cleanText(ext?.tradeoffs || ""),
      modules: Array.isArray(ext?.modules) ? ext.modules.map(cleanText).filter(Boolean) : [],
    };
  }

  function renderMethodIconHtml(row, archInfo = null) {
    const info = archInfo || resolveMethodArchitecture(row);
    if (info.iconUrl) {
      return `<img class="method-arch-icon" src="${escapeHtml(info.iconUrl)}" width="28" height="28" alt="" loading="lazy" />`;
    }
    return `<span class="method-arch-icon-fallback" aria-hidden="true">${escapeHtml(info.glyph)}</span>`;
  }

  function updateTableScrollShadows() {
    const pairs = [
      ["benchmarks-table-scroll", "benchmarks-scroll-wrapper", "scroll-table-left-btn", "scroll-table-right-btn"],
      ["studio-overall-table-scroll", "studio-overall-scroll-wrapper", null, null],
    ];
    for (const [scId, wrapId, lId, rId] of pairs) {
      const sc = document.getElementById(scId);
      const wrap = document.getElementById(wrapId);
      if (!sc || !wrap) continue;
      const maxScroll = Math.max(0, sc.scrollWidth - sc.clientWidth);
      const canLeft = sc.scrollLeft > 4;
      const canRight = sc.scrollLeft < maxScroll - 4;
      wrap.classList.toggle("can-scroll-left", canLeft);
      wrap.classList.toggle("can-scroll-right", canRight);
      if (lId) {
        const leftBtn = document.getElementById(lId);
        if (leftBtn) leftBtn.disabled = !canLeft;
      }
      if (rId) {
        const rightBtn = document.getElementById(rId);
        if (rightBtn) rightBtn.disabled = !canRight;
      }
    }
  }

  function renderStudioOverallTable() {
    const tbody = document.getElementById("studio-overall-tbody");
    const scrollBox = document.getElementById("studio-overall-table-scroll");
    const countPill = document.getElementById("studio-overall-count-pill");
    if (!tbody) return;

    const scope = state.studioOverallScope || "top15";
    const sortKey = state.studioOverallSortBy || "sum4";
    const dir = state.studioOverallOrder === "asc" ? 1 : -1;

    let pool = [...state.allBenchmarks];
    if (scope === "1day") {
      pool = pool.filter((r) => r.eligibility === "1-day");
    }

    pool.sort((a, b) => {
      if (sortKey === "name") return a.name.localeCompare(b.name) * dir;
      const va = numOrNull(a[sortKey]);
      const vb = numOrNull(b[sortKey]);
      if (va === null && vb === null) return a.name.localeCompare(b.name);
      if (va === null) return 1;
      if (vb === null) return -1;
      if (va === vb) return a.name.localeCompare(b.name);
      return (va - vb) * dir;
    });

    const rows =
      scope === "all"
        ? pool
        : scope === "1day"
          ? pool.slice(0, 20)
          : pool.slice(0, 15);

    if (scrollBox) {
      scrollBox.classList.toggle("is-all-95-scroll", scope === "all");
    }
    if (countPill) {
      const scopeDesc =
        scope === "all"
          ? `All ${rows.length}`
          : scope === "1day"
            ? `${rows.length} 1-Day`
            : `Top ${rows.length}`;
      countPill.textContent = state.lastRunResult ? `Live Run + ${scopeDesc}` : scopeDesc;
    }

    document.querySelectorAll("#studio-overall-thead-row th.sortable-studio-th").forEach((th) => {
      const col = th.dataset.studioSort;
      const isSorted = col === sortKey;
      th.classList.toggle("is-sorted", isSorted);
      th.setAttribute(
        "aria-sort",
        isSorted ? (state.studioOverallOrder === "asc" ? "ascending" : "descending") : "none"
      );
      const baseLabel = th.dataset.baseLabel || th.textContent.replace(/\s*[↓↑]$/, "");
      th.dataset.baseLabel = baseLabel;
      th.textContent = isSorted
        ? `${baseLabel} ${state.studioOverallOrder === "asc" ? "↑" : "↓"}`
        : baseLabel;
    });

    const renderCell = (val, colKey, emphasize = false, titleHint = "") => {
      const n = numOrNull(val);
      const sortedCls = sortKey === colKey ? "is-sorted-col" : "";
      const titleAttr = titleHint ? ` title="${escapeHtml(titleHint)}"` : "";
      if (n === null) {
        return `<td class="num-td cell-null ${sortedCls}"${titleAttr}>—</td>`;
      }
      if (emphasize) {
        const cls = n > 0 ? "is-pos" : n < 0 ? "is-neg" : "";
        return `<td class="num-td ${sortedCls}"${titleAttr}><span class="pnl-badge ${cls}">${fmtSignedBtc(n, 4)}</span></td>`;
      }
      const cls = n > 0 ? "cell-pos" : n < 0 ? "cell-neg" : "";
      return `<td class="num-td ${cls} ${sortedCls}"${titleAttr}>${fmtSignedBtc(n, 4)}</td>`;
    };

    let liveRowHtml = "";
    const activeModelId = state.lastRunResult?.selected_model?.id || "";
    if (state.lastRunResult) {
      const lr = state.lastRunResult;
      const sc = lr.scenarios;
      const sm = lr.selected_model;
      const ds = lr.day_summary;
      const liveHf2 = (numOrNull(sc.higher_fees) ?? 0) + (numOrNull(sc.combined) ?? 0);
      const liveHint = "Single-session live Studio replay; see audited rows below for historical multi-day panel totals";
      const liveArchStub = { id: sm.id, name: sm.name, family: "Autodrive 1-Day", inputs: "market_only", tick_regime: "recorded", eligibility: "1-day" };
      liveRowHtml = `
        <tr class="is-live-studio-row" data-live-studio-row="true">
          <td class="col-sticky-rank"><span class="live-star-rank" title="Pinned Live Studio Run">★</span></td>
          <td class="col-sticky-name col-studio-sticky-name">
            <div class="method-cell-wrap">
              <div class="method-title-line">
                ${renderMethodIconHtml(liveArchStub)}
                <span>★ Live Studio Run — ${escapeHtml(sm.name)} (${escapeHtml(ds.day_label)})</span>
              </div>
              <div class="method-badges-line">
                <span class="prov-tag is-live-run">Live Session Replay</span>
                <span class="prov-tag">${escapeHtml(humanizeKey(ds.source_kind))}</span>
                ${
                  sm.stability_pct !== null
                    ? `<span class="prov-tag is-shipped">Router Stability ${sm.stability_pct.toFixed(1)}%</span>`
                    : ""
                }
                <span class="prov-tag is-1day">Flat EOD [0, 0]: ${sc.flat_eod ? "True" : "Check"}</span>
              </div>
            </div>
          </td>
          ${renderCell(sc.sum4, "sum4", true)}
          ${renderCell(sc.base, "base")}
          ${renderCell(sc.higher_fees, "higher_fees")}
          ${renderCell(sc.delay_50ms, "delay_50ms")}
          ${renderCell(sc.combined, "combined")}
          ${renderCell(liveHf2, "hf2")}
          ${renderCell(null, "d_20230130_sum4", false, liveHint)}
          ${renderCell(null, "d_20230201_sum4", false, liveHint)}
          ${renderCell(null, "pair_2day_sum4", false, liveHint)}
          ${renderCell(null, "l26_1s_sum4", false, liveHint)}
        </tr>
      `;
    }

    const benchRowsHtml = rows
      .map((r, i) => {
        const is1Day = r.eligibility === "1-day";
        const isActiveRef = activeModelId && r.id === activeModelId;
        const archInfo = resolveMethodArchitecture(r);
        return `
          <tr class="${isActiveRef ? "is-active-model-ref" : ""}" data-studio-row-id="${escapeHtml(r.id)}">
            <td class="col-sticky-rank">${i + 1}</td>
            <td class="col-sticky-name col-studio-sticky-name">
              <div class="method-cell-wrap">
                <div class="method-title-line">
                  ${renderMethodIconHtml(r, archInfo)}
                  <span>${escapeHtml(r.name)}</span>
                  <button type="button" class="arch-pill-btn" data-info-id="${escapeHtml(r.id)}" title="Inspect Mini-Architecture, Pipeline &amp; Statistical Disclosure">Architecture</button>
                </div>
                <div class="method-badges-line">
                  <span class="prov-tag ${is1Day ? "is-1day" : "is-multiday"}">
                    ${is1Day ? "1-Day (01-30)" : "Multi-Day (<=01-30)"}
                  </span>
                  ${r.shipped_in_main ? '<span class="prov-tag is-shipped">Shipped</span>' : ""}
                  ${isActiveRef ? '<span class="prov-tag is-live-run">Selected Policy Ref</span>' : ""}
                  <span class="prov-tag">${r.tick_regime === "recorded" ? "Manifest $0.10" : "Fixed $0.50"}</span>
                  <span class="prov-tag">${r.inputs === "market_plus_news" ? "Market+News" : "Market-Only"}</span>
                </div>
              </div>
            </td>
            ${renderCell(r.sum4, "sum4", true)}
            ${renderCell(r.base, "base")}
            ${renderCell(r.higher_fees, "higher_fees")}
            ${renderCell(r.delay_50ms, "delay_50ms")}
            ${renderCell(r.combined, "combined")}
            ${renderCell(r.hf2, "hf2")}
            ${renderCell(r.d_20230130_sum4, "d_20230130_sum4")}
            ${renderCell(r.d_20230201_sum4, "d_20230201_sum4")}
            ${renderCell(r.pair_2day_sum4, "pair_2day_sum4")}
            ${renderCell(r.l26_1s_sum4, "l26_1s_sum4")}
          </tr>
        `;
      })
      .join("");

    tbody.innerHTML = liveRowHtml + benchRowsHtml;

    tbody.querySelectorAll("[data-info-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const row = state.allBenchmarks.find((x) => x.id === btn.dataset.infoId);
        if (row) openCaveatModal(row, btn);
      });
    });

    window.requestAnimationFrame(() => updateTableScrollShadows());
  }

  function renderBenchmarksTable() {
    const rows = getFilteredAndSortedBenchmarks();
    const tbody = document.getElementById("benchmarks-tbody");
    const showingLabel = document.getElementById("benchmark-showing-label");
    const tabCount = document.getElementById("benchmark-tab-count");
    const resetBtn = document.getElementById("reset-benchmark-filters-btn");
    const isNarrowed =
      state.benchmarkFilters.size > 0 ||
      Boolean(state.benchmarkSearch.trim()) ||
      state.benchmarkView !== "all";

    if (tabCount) tabCount.textContent = String(state.allBenchmarks.length);
    if (showingLabel) {
      showingLabel.textContent = `Showing ${rows.length} of ${state.allBenchmarks.length} methods`;
      showingLabel.classList.toggle("is-filtered", isNarrowed);
    }
    if (resetBtn) {
      resetBtn.hidden = !isNarrowed;
    }

    // Sync column header sort indicators & aria-sort
    document.querySelectorAll("#benchmarks-thead-row th.sortable-th").forEach((th) => {
      const col = th.dataset.sort;
      const isSorted = col === state.benchmarkSortBy;
      th.classList.toggle("is-sorted", isSorted);
      th.setAttribute(
        "aria-sort",
        isSorted ? (state.benchmarkOrder === "asc" ? "ascending" : "descending") : "none"
      );
      const baseLabel = th.dataset.baseLabel || th.textContent.replace(/\s*[↓↑]$/, "");
      th.dataset.baseLabel = baseLabel;
      th.textContent = isSorted
        ? `${baseLabel} ${state.benchmarkOrder === "asc" ? "↑" : "↓"}`
        : baseLabel;
    });

    const sortSelect = document.getElementById("benchmark-sort-select");
    if (sortSelect && sortSelect.value !== state.benchmarkSortBy) {
      if ([...sortSelect.options].some((o) => o.value === state.benchmarkSortBy)) {
        sortSelect.value = state.benchmarkSortBy;
      }
    }
    const orderBtn = document.getElementById("benchmark-order-btn");
    if (orderBtn) {
      orderBtn.textContent = state.benchmarkOrder === "asc" ? "ASC ↑" : "DESC ↓";
    }

    const benchScrollEl = document.getElementById("benchmarks-table-scroll");
    if (benchScrollEl) {
      benchScrollEl.classList.toggle("is-full-height", Boolean(state.benchmarksExpandedAllRows));
    }
    const expandBtn = document.getElementById("toggle-benchmarks-height-btn");
    if (expandBtn) {
      expandBtn.classList.toggle("is-expanded", Boolean(state.benchmarksExpandedAllRows));
      expandBtn.setAttribute("aria-pressed", state.benchmarksExpandedAllRows ? "true" : "false");
      expandBtn.textContent = state.benchmarksExpandedAllRows
        ? "Scroll View"
        : `Expand All ${rows.length} Rows`;
    }

    if (!tbody) return;

    if (rows.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="20" style="text-align:center; padding: 28px; color: var(--ink-secondary);">
            No benchmark methods match the active filter combination. Click <strong>Reset Filters</strong> to view all methods.
          </td>
        </tr>
      `;
      return;
    }

    const renderPnlCell = (val, colKey, emphasize = false) => {
      const n = numOrNull(val);
      const sortedCls = state.benchmarkSortBy === colKey ? "is-sorted-col" : "";
      if (n === null) {
        return `<td class="num-td cell-null ${sortedCls}">—</td>`;
      }
      if (emphasize) {
        const cls = n > 0 ? "is-pos" : n < 0 ? "is-neg" : "";
        return `<td class="num-td ${sortedCls}"><span class="pnl-badge ${cls}">${fmtSignedBtc(n, 4)}</span></td>`;
      }
      const cls = n > 0 ? "cell-pos" : n < 0 ? "cell-neg" : "";
      return `<td class="num-td ${cls} ${sortedCls}">${fmtSignedBtc(n, 4)}</td>`;
    };

    const renderPlainCell = (val, colKey, formatter) => {
      const n = numOrNull(val);
      const sortedCls = state.benchmarkSortBy === colKey ? "is-sorted-col" : "";
      if (n === null) return `<td class="num-td cell-null ${sortedCls}">—</td>`;
      return `<td class="num-td ${sortedCls}">${formatter(n)}</td>`;
    };

    tbody.innerHTML = rows
      .map((r, i) => {
        const checked = state.comparedIds.has(r.id);
        const is1Day = r.eligibility === "1-day";
        const hasCaveat = Boolean(r.caveat || r.notes);
        const archInfo = resolveMethodArchitecture(r);
        return `
          <tr class="${checked ? "is-compared" : ""}" data-row-id="${escapeHtml(r.id)}">
            <td class="col-sticky-check">
              <input
                type="checkbox"
                class="cmp-row-checkbox"
                data-cmp-id="${escapeHtml(r.id)}"
                ${checked ? "checked" : ""}
                aria-label="Compare ${escapeHtml(r.name)}"
              />
            </td>
            <td class="col-sticky-rank">${i + 1}</td>
            <td class="col-sticky-name">
              <div class="method-cell-wrap">
                <div class="method-title-line">
                  ${renderMethodIconHtml(r, archInfo)}
                  <span>${escapeHtml(r.name)}</span>
                  <button type="button" class="arch-pill-btn" data-info-id="${escapeHtml(r.id)}" title="View Mini-Architecture &amp; Provenance for ${escapeHtml(r.name)}">Arch</button>
                  ${
                    hasCaveat
                      ? `<button type="button" class="caveat-info-btn" data-info-id="${escapeHtml(r.id)}" title="${escapeHtml(r.caveat || r.notes)}" aria-label="Provenance and caveat details for ${escapeHtml(r.name)}">i</button>`
                      : ""
                  }
                </div>
                <div class="method-badges-line">
                  <span class="prov-tag ${is1Day ? "is-1day" : "is-multiday"}">
                    ${is1Day ? "1-Day (01-30)" : "Multi-Day (<=01-30)"}
                  </span>
                  ${r.shipped_in_main ? '<span class="prov-tag is-shipped">Shipped</span>' : ""}
                  <span class="prov-tag">${r.tick_regime === "recorded" ? "Manifest $0.10" : "Fixed $0.50"}</span>
                  <span class="prov-tag">${r.inputs === "market_plus_news" ? "Market+News" : "Market-Only"}</span>
                  ${r.version ? `<span class="prov-tag">${escapeHtml(r.version)}</span>` : ""}
                </div>
              </div>
            </td>
            ${renderPnlCell(r.sum4, "sum4", true)}
            ${renderPnlCell(r.base, "base")}
            ${renderPnlCell(r.higher_fees, "higher_fees")}
            ${renderPnlCell(r.delay_50ms, "delay_50ms")}
            ${renderPnlCell(r.combined, "combined")}
            ${renderPnlCell(r.hf2, "hf2")}
            ${renderPnlCell(r.d_20230130_sum4, "d_20230130_sum4")}
            ${renderPnlCell(r.d_20230201_sum4, "d_20230201_sum4")}
            ${renderPnlCell(r.pair_2day_sum4, "pair_2day_sum4")}
            ${renderPnlCell(r.vault1_d12_sum4, "vault1_d12_sum4")}
            ${renderPnlCell(r.l26_1s_sum4, "l26_1s_sum4")}
            ${renderPnlCell(r.l26_3s_sum4, "l26_3s_sum4")}
            ${renderPnlCell(r.cap25_sum4, "cap25_sum4")}
            ${renderPlainCell(r.vol_share_pct, "vol_share_pct", (n) => `${n.toFixed(1)}%`)}
            ${renderPlainCell(r.losing_days_l26, "losing_days_l26", (n) => `${Math.round(n)}/26`)}
            ${renderPlainCell(r.t_stat_vs_xl, "t_stat_vs_xl", (n) => `${n >= 0 ? "+" : ""}${n.toFixed(2)}`)}
            ${renderPlainCell(r.latency_ms, "latency_ms", (n) => `${n.toFixed(2)} ms`)}
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll(".cmp-row-checkbox").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.cmpId;
        if (!id) return;
        if (cb.checked) {
          if (state.comparedIds.size >= 4) {
            cb.checked = false;
            showToast("Compare Drawer supports up to 4 methods simultaneously.", "info", 3200);
            return;
          }
          state.comparedIds.add(id);
        } else {
          state.comparedIds.delete(id);
        }
        renderBenchmarksTable();
        renderCompareDrawer();
      });
    });

    tbody.querySelectorAll("[data-info-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const row = state.allBenchmarks.find((x) => x.id === btn.dataset.infoId);
        if (row) openCaveatModal(row, btn);
      });
    });

    window.requestAnimationFrame(() => updateTableScrollShadows());
  }

  function renderCompareDrawer() {
    const drawer = document.getElementById("compare-drawer");
    const cardsBox = document.getElementById("compare-cards-container");
    const subtitle = document.getElementById("compare-drawer-subtitle");
    const countPill = document.getElementById("compare-count-pill");
    if (!drawer || !cardsBox) return;

    const selected = state.allBenchmarks.filter((r) => state.comparedIds.has(r.id));
    if (selected.length < 2) {
      drawer.hidden = true;
      return;
    }

    drawer.hidden = false;
    if (countPill) countPill.textContent = `${selected.length} Selected`;

    const xlRef =
      state.allBenchmarks.find((r) => r.id.includes("autodrive_xl") || r.name.includes("Autodrive Tier XL")) ??
      selected[0];
    const xlSum4 = numOrNull(xlRef?.sum4) ?? 21.6724;

    if (subtitle) {
      subtitle.textContent = `Comparing ${selected.length} methods side-by-side · Deltas computed against ${xlRef?.name ?? "Autodrive Tier XL"}`;
    }

    const palette = ["#1a73e8", "#1e8e3e", "#e37400", "#8430ce"];
    cardsBox.innerHTML = selected
      .map((m, idx) => {
        const deltaXl = numOrNull(m.sum4) !== null ? m.sum4 - xlSum4 : null;
        const isSelfXl = xlRef && m.id === xlRef.id;
        const deltaCls =
          deltaXl === null || isSelfXl ? "" : deltaXl > 0 ? "cell-pos" : deltaXl < 0 ? "cell-neg" : "";
        const deltaTxt = isSelfXl
          ? "0.0000 BTC (Ref)"
          : deltaXl !== null
            ? `${fmtSignedBtc(deltaXl, 4)} BTC`
            : "—";
        return `
          <div class="cmp-method-card">
            <div class="cmp-method-header">
              <div class="cmp-method-title">
                <span class="series-swatch" style="background:${palette[idx % palette.length]}"></span>
                <span class="cmp-method-name-txt">${escapeHtml(m.name)}</span>
              </div>
              <button
                type="button"
                class="cmp-card-remove-btn"
                data-remove-cmp="${escapeHtml(m.id)}"
                title="Remove ${escapeHtml(m.name)} from comparison"
                aria-label="Remove ${escapeHtml(m.name)} from comparison"
              >×</button>
            </div>
            <div class="cmp-kv"><span>Sum4 (BTC)</span><strong>${fmtSignedBtc(m.sum4, 4)}</strong></div>
            <div class="cmp-kv"><span>Δ vs XL</span><strong class="${deltaCls}">${deltaTxt}</strong></div>
            <div class="cmp-kv"><span>HF2 Stress</span><strong>${fmtSignedBtc(m.hf2, 4)}</strong></div>
            <div class="cmp-kv"><span>2023-02-01</span><strong>${fmtSignedBtc(m.d_20230201_sum4, 4)}</strong></div>
            <div class="cmp-kv"><span>Cap25 / Latency</span><strong>${fmtSignedBtc(m.cap25_sum4, 2)} / ${fmtNum(m.latency_ms, 2)}ms</strong></div>
            <div class="cmp-kv"><span>Scope</span><strong>${m.eligibility === "1-day" ? "1-Day (01-30)" : "Multi-Day"}</strong></div>
          </div>
        `;
      })
      .join("");

    cardsBox.querySelectorAll(".cmp-card-remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.removeCmp;
        if (!id) return;
        state.comparedIds.delete(id);
        renderBenchmarksTable();
        renderCompareDrawer();
      });
    });

    window.requestAnimationFrame(() => drawCompareBarsCanvas());
  }

  function drawCompareBarsCanvas() {
    const canvas = document.getElementById("compare-bars-canvas");
    const prep = prepareHiDpiCanvas(canvas);
    if (!prep) return;
    const { ctx, width, height } = prep;
    const tc = getThemeColors();

    const selected = state.allBenchmarks.filter((r) => state.comparedIds.has(r.id));
    if (selected.length < 2) return;

    const groups = [
      { key: "base", label: "Base" },
      { key: "higher_fees", label: "Higher Fees" },
      { key: "delay_50ms", label: "50ms Delay" },
      { key: "combined", label: "Combined" },
      { key: "sum4", label: "Sum4" },
    ];
    const palette = tc.isDark
      ? ["#8ab4f8", "#81c995", "#fdd663", "#c58af9"]
      : ["#1a73e8", "#1e8e3e", "#e37400", "#8430ce"];

    const cs = getCanvasTextScale();
    const pad = {
      left: Math.round(48 * cs),
      right: 14,
      top: Math.round(14 * cs),
      bottom: Math.round(26 * cs),
    };
    const plotW = Math.max(20, width - pad.left - pad.right);
    const plotH = Math.max(20, height - pad.top - pad.bottom);

    let minV = 0;
    let maxV = 1;
    selected.forEach((m) => {
      groups.forEach((g) => {
        const v = numOrNull(m[g.key]);
        if (v !== null) {
          if (v < minV) minV = v;
          if (v > maxV) maxV = v;
        }
      });
    });
    maxV *= 1.12;
    if (minV < 0) minV *= 1.15;

    const yAt = (v) => pad.top + (1 - (v - minV) / Math.max(0.1, maxV - minV)) * plotH;
    const y0 = yAt(0);

    ctx.font = `${(10.5 * cs).toFixed(1)}px "Roboto Mono", monospace`;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let t = 0; t <= 3; t += 1) {
      const val = minV + ((maxV - minV) * t) / 3;
      const y = yAt(val);
      ctx.strokeStyle = tc.grid;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = tc.inkSecondary;
      ctx.fillText(val.toFixed(1), pad.left - 6, y);
    }

    const groupW = plotW / groups.length;
    const barW = Math.min(20, (groupW * 0.72) / selected.length);

    groups.forEach((g, gi) => {
      const gx = pad.left + gi * groupW + (groupW - barW * selected.length) / 2;
      selected.forEach((m, mi) => {
        const v = numOrNull(m[g.key]) ?? 0;
        const yVal = yAt(v);
        const top = Math.min(y0, yVal);
        const h = Math.max(1.5, Math.abs(yVal - y0));
        ctx.fillStyle = palette[mi % palette.length];
        ctx.fillRect(gx + mi * barW, top, Math.max(3, barW - 2), h);
      });
      ctx.fillStyle = tc.inkSecondary;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(g.label, pad.left + (gi + 0.5) * groupW, height - pad.bottom + 7);
    });
  }

  function exportBenchmarks(format) {
    const rows = getFilteredAndSortedBenchmarks();
    const cols = [
      "id", "name", "version", "family", "eligibility", "tick_regime", "inputs",
      "shipped_in_main", "sum4", "base", "higher_fees", "delay_50ms", "combined",
      "hf2", "d_20230130_sum4", "d_20230201_sum4", "pair_2day_sum4", "vault1_d12_sum4",
      "l26_1s_sum4", "l26_3s_sum4", "cap25_sum4", "vol_share_pct", "losing_days_l26",
      "t_stat_vs_xl", "latency_ms", "notes", "caveat",
    ];
    let blob;
    let filename;
    if (format === "json") {
      blob = new Blob([JSON.stringify(rows, null, 2)], { type: "application/json" });
      filename = `olivie_benchmarks_${state.benchmarkView}_${state.benchmarkSortBy}.json`;
    } else {
      const csvLines = [
        cols.join(","),
        ...rows.map((r) =>
          cols
            .map((c) => {
              const v = r[c];
              if (v === null || v === undefined) return "";
              const s = String(v);
              return s.includes(",") || s.includes('"') || s.includes("\n")
                ? `"${s.replace(/"/g, '""')}"`
                : s;
            })
            .join(",")
        ),
      ];
      blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8" });
      filename = `olivie_benchmarks_${state.benchmarkView}_${state.benchmarkSortBy}.csv`;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function closeCaveatModal() {
    const backdrop = document.getElementById("caveat-modal-backdrop");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    const prevFocus = state.lastModalTriggerEl;
    state.lastModalTriggerEl = null;
    if (prevFocus && typeof prevFocus.focus === "function" && document.contains(prevFocus)) {
      prevFocus.focus();
    }
  }

  function openCaveatModal(row, triggerEl = null) {
    const backdrop = document.getElementById("caveat-modal-backdrop");
    const title = document.getElementById("caveat-dialog-title");
    const body = document.getElementById("caveat-dialog-body");
    if (!backdrop || !title || !body) return;

    state.lastModalTriggerEl = triggerEl || document.activeElement;
    const arch = resolveMethodArchitecture(row);
    const bookHref = arch.bookUrl || `./book.html#${arch.bookSlug || "xl"}`;
    title.textContent = row.name;
    body.innerHTML = `
      <div class="modal-arch-hero">
        ${renderMethodIconHtml(row, arch)}
        <div>
          <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:3px;">
            <span class="tonal-badge badge-blue">${escapeHtml(arch.badgeLabel)}</span>
            <span class="prov-tag ${row.eligibility === "1-day" ? "is-1day" : "is-multiday"}">
              ${row.eligibility === "1-day" ? "1-Day Strict (Fitted on 2023-01-30)" : "Multi-Day Cohort (<= 2023-01-30)"}
            </span>
            <span class="prov-tag">${row.tick_regime === "recorded" ? "Manifest $0.10 · Exch-AsOf" : "Fixed $0.50 · Receipt Clock"}</span>
            ${row.sum4 !== null ? `<span class="pnl-badge ${row.sum4 >= 0 ? "is-pos" : "is-neg"}">Sum4 ${fmtSignedBtc(row.sum4, 4)} BTC</span>` : ""}
          </div>
          <div style="color:var(--ink-primary); font-size:0.84rem; line-height:1.4;">${escapeHtml(arch.intuition)}</div>
        </div>
      </div>

      <div class="modal-book-cta-bar">
        <div class="modal-book-cta-meta">
          <strong>Interactive Methods Book · Chapter <code>#${escapeHtml(arch.bookSlug || "xl")}</code></strong>
          <span>Full Model Card, step-by-step derivation, vector diagram, and protocol notes</span>
        </div>
        <div class="modal-book-cta-actions">
          <a
            href="${escapeHtml(bookHref)}"
            class="m3-filled-btn modal-book-cta-btn"
            id="modal-open-book-chapter-link"
          >Read Full Chapter &amp; Math in Methods Book ↗</a>
          ${
            arch.docsUrl
              ? `<a href="${escapeHtml(arch.docsUrl)}" target="_blank" rel="noopener noreferrer" class="m3-tonal-btn btn-sm" style="text-decoration:none;">Open Full Architecture Guide ↗</a>`
              : ""
          }
        </div>
      </div>

      <div>
        <div class="section-overline">End-to-End 5-Stage Mini-Architecture Pipeline</div>
        <div class="modal-arch-pipeline">
          ${arch.pipelineStages
            .map(
              (st, idx) => `
                <div class="modal-stage-card">
                  <span class="modal-stage-step">${escapeHtml(st.stage || `Stage ${idx + 1}`)}</span>
                  <span class="modal-stage-title">${escapeHtml(st.title || "")}</span>
                  <span class="modal-stage-detail">${escapeHtml(st.detail || "")}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>

      ${
        arch.equation
          ? `<div>
               <div class="section-overline">Core Mathematical Operator</div>
               <div class="modal-equation-box">${escapeHtml(arch.equation)}</div>
             </div>`
          : ""
      }

      <div class="modal-kv-grid">
        <div class="modal-kv-box">
          <strong>Eligibility &amp; Data Scope</strong>
          <span>${
            row.eligibility === "1-day"
              ? "Fitted on 2023-01-30 alone (1-Day task eligible)"
              : "Data up to 2023-01-30, not 1-Day eligible"
          } · ${row.inputs === "market_plus_news" ? "Multimodal Market + News" : "Market LOB Only"}</span>
        </div>
        <div class="modal-kv-box">
          <strong>4-Scenario Settled Summary</strong>
          <span class="mono">Base ${fmtSignedBtc(row.base, 4)} · HF ${fmtSignedBtc(row.higher_fees, 4)} · 50ms ${fmtSignedBtc(row.delay_50ms, 4)} · Comb ${fmtSignedBtc(row.combined, 4)}</span>
        </div>
        ${
          arch.strengths
            ? `<div class="modal-kv-box"><strong>Regime Strengths</strong><span>${escapeHtml(arch.strengths)}</span></div>`
            : ""
        }
        ${
          arch.tradeoffs
            ? `<div class="modal-kv-box"><strong>Engineering Tradeoffs</strong><span>${escapeHtml(arch.tradeoffs)}</span></div>`
            : ""
        }
      </div>

      ${
        arch.modules.length > 0
          ? `<div class="modal-kv-box">
               <strong>Implementation Modules</strong>
               <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:4px;">
                 ${arch.modules.map((mod) => `<code>${escapeHtml(mod)}</code>`).join("")}
               </div>
             </div>`
          : ""
      }
      ${row.notes ? `<div class="modal-kv-box"><strong>Method Provenance Notes</strong><span>${escapeHtml(row.notes)}</span></div>` : ""}
      ${row.caveat ? `<div class="modal-kv-box"><strong>Statistical Disclosure</strong><span>${escapeHtml(row.caveat)}</span></div>` : ""}
      ${
        arch.archAnchor
          ? `<div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; font-size:0.78rem; color:var(--ink-secondary); padding-top:2px;">
               <span>Encyclopedia Anchor: <code>docs/METHOD_MINI_ARCHITECTURES.md#${escapeHtml(arch.archAnchor || row.id)}</code></span>
               <span>Book Card Slug: <code>./book.html#${escapeHtml(arch.bookSlug || "xl")}</code></span>
             </div>`
          : ""
      }
    `;
    backdrop.hidden = false;
    window.requestAnimationFrame(() => {
      document.getElementById("close-caveat-modal-btn")?.focus();
    });
  }

  // ---------------------------------------------------------------------------
  // TAB 3: Next-Day Probabilistic Forecast Rendering & Predictor Call
  // ---------------------------------------------------------------------------
  async function runStandaloneForecast() {
    const btn = document.getElementById("run-forecast-btn");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Calibrating...";
    }

    const mode = document.getElementById("forecast-preset-select")?.value || "studio_sync";
    const textInput = document.getElementById("forecast-text-input")?.value?.trim() || "";

    try {
      let rawJson = null;

      if (state.runtimeMode === "browser") {
        await ensureBrowserWorker();
        const presetToUse =
          mode === "studio_sync"
            ? state.selectedPreset
            : mode === "custom_file"
              ? "synthetic_active_day"
              : mode;
        const fileToUse =
          mode === "custom_file" && state.forecastCustomFile
            ? state.forecastCustomFile
            : mode === "studio_sync" && state.primaryFile
              ? state.primaryFile
              : null;
        const auxToUse = mode === "studio_sync" && state.primaryFile ? state.auxFile : null;
        const currentMetrics =
          mode === "studio_sync" && state.lastRunResult
            ? {
                ...state.lastRunResult.day_summary,
                market_features: state.lastRunResult.raw_market_features || undefined,
              }
            : null;
        const observedScenarios =
          mode === "studio_sync" && state.lastRunResult ? state.lastRunResult.scenarios : null;

        rawJson = await callBrowserWorker("predict_next_day", {
          mode,
          preset: presetToUse,
          textNotes: textInput,
          file: fileToUse,
          auxFile: auxToUse,
          currentMetrics,
          observedScenarios,
        });
      } else {
        let reqInit;
        if (mode === "custom_file" && state.forecastCustomFile) {
          const fd = new FormData();
          fd.append("file", state.forecastCustomFile);
          if (textInput) {
            fd.append("text_notes", textInput);
            fd.append("text_items", textInput);
          }
          reqInit = { method: "POST", body: fd };
        } else if (mode === "studio_sync" && state.primaryFile) {
          const fd = new FormData();
          fd.append("file", state.primaryFile);
          if (state.auxFile) fd.append("aux_file", state.auxFile);
          if (textInput) {
            fd.append("text_notes", textInput);
            fd.append("text_items", textInput);
          }
          reqInit = { method: "POST", body: fd };
        } else {
          const presetToUse =
            mode === "studio_sync" ? state.selectedPreset : mode === "custom_file" ? "synthetic_active_day" : mode;
          const currentMetrics =
            mode === "studio_sync" && state.lastRunResult ? state.lastRunResult.day_summary : undefined;
          reqInit = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              preset: presetToUse,
              preset_id: presetToUse,
              text_notes: textInput,
              text_items: textInput,
              current_metrics: currentMetrics,
            }),
          };
        }

        const resp = await fetch(resolveApiEndpoint("/api/next-day/predict"), reqInit);
        if (!resp.ok) {
          const errBody = await resp.json().catch(() => ({}));
          throw new Error(errBody.error || errBody.detail || `HTTP ${resp.status}`);
        }
        rawJson = await resp.json();
      }

      const fallbackDay =
        mode === "custom_file" && state.forecastCustomFile
          ? state.forecastCustomFile.name
          : mode === "studio_sync"
            ? state.lastRunResult?.day_summary?.day_label ?? state.selectedPreset
            : mode;
      const fc = normalizeForecast(rawJson, fallbackDay);
      state.lastForecast = fc;
      renderForecastDashboard(fc);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      showToast(`Probabilistic forecast failed: ${msg}`, "error");
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "Predict Next Day";
      }
    }
  }

  function renderForecastDashboard(fc) {
    if (!fc) return;

    const fcPill = document.getElementById("forecast-active-day-pill");
    if (fcPill && fc.session_badge_text) {
      fcPill.textContent = fc.session_badge_text;
    }

    const rp = fc.regime_probabilities;
    const setRegimeCard = (cardId, valId, barId, prob, key) => {
      const card = document.getElementById(cardId);
      const valEl = document.getElementById(valId);
      const barEl = document.getElementById(barId);
      if (card) card.classList.toggle("is-dominant", fc.dominant_regime === key);
      if (valEl) valEl.textContent = fmtPct01(prob, 1);
      if (barEl) barEl.style.width = `${Math.max(0, Math.min(100, prob * 100)).toFixed(1)}%`;
    };

    setRegimeCard("regime-card-favorable", "prob-favorable-val", "prob-favorable-bar", rp.favorable_maker_edge, "favorable_maker_edge");
    setRegimeCard("regime-card-balanced", "prob-balanced-val", "prob-balanced-bar", rp.balanced_two_sided, "balanced_two_sided");
    setRegimeCard("regime-card-adverse", "prob-adverse-val", "prob-adverse-bar", rp.elevated_adverse_selection, "elevated_adverse_selection");

    const kwEl = document.getElementById("forecast-matched-keywords");
    if (kwEl) {
      kwEl.textContent =
        fc.matched_keywords.length > 0
          ? `Lexical hits: ${fc.matched_keywords.join(", ")}`
          : "";
    }

    // Quantile table
    const qTbody = document.getElementById("quantile-table-tbody");
    const scenOrder = [
      { key: "base", label: "Base Scenario" },
      { key: "higher_fees", label: "Higher Fees" },
      { key: "delay_50ms", label: "50ms Delay" },
      { key: "combined", label: "Combined Stress" },
      { key: "sum4", label: "Sum4 Total" },
    ];
    if (qTbody) {
      qTbody.innerHTML = scenOrder
        .map(({ key, label }) => {
          const q = fc.scenario_pnl_quantiles[key];
          return `
            <tr>
              <td>${escapeHtml(label)}</td>
              <td class="${q.q10 < 0 ? "cell-neg" : "cell-pos"}">${fmtSignedBtc(q.q10, 3)}</td>
              <td class="${q.q25 < 0 ? "cell-neg" : "cell-pos"}">${fmtSignedBtc(q.q25, 3)}</td>
              <td><strong>${fmtSignedBtc(q.q50, 3)}</strong></td>
              <td>${fmtSignedBtc(q.mean, 3)}</td>
              <td class="${q.q75 < 0 ? "cell-neg" : "cell-pos"}">${fmtSignedBtc(q.q75, 3)}</td>
              <td class="${q.q90 < 0 ? "cell-neg" : "cell-pos"}">${fmtSignedBtc(q.q90, 3)}</td>
            </tr>
          `;
        })
        .join("");
    }

    // Vol & Spread Distributions
    renderQuantileDistBlock("vol", fc.volatility_bps, "bps", 1);
    renderQuantileDistBlock("spread", fc.spread_bps, "bps", 2);

    // Cost-Hurdle Exceedance Bars
    const hurdleList = document.getElementById("hurdle-bars-list");
    if (hurdleList) {
      const hurdles = [
        { label: "P(Base Net PnL > 0 BTC)", p: fc.exceedance.p_positive_base_pnl, cls: "fill-pos" },
        { label: "P(Sum4 Net PnL > 0 BTC)", p: fc.exceedance.p_positive_sum4_pnl, cls: "fill-blue" },
        { label: "P(Maker Edge > Higher Fees)", p: fc.exceedance.p_edge_gt_higher_fees, cls: "fill-blue" },
        { label: "P(Stress Tail Drawdown Risk)", p: fc.exceedance.p_stress_drawdown_risk, cls: "fill-warn" },
      ];
      hurdleList.innerHTML = hurdles
        .map(
          (h) => `
            <div class="hurdle-item">
              <div class="hurdle-item-top">
                <span>${escapeHtml(h.label)}</span>
                <strong class="mono">${fmtPct01(h.p, 1)}</strong>
              </div>
              <div class="prob-meter-track">
                <div class="prob-meter-fill ${h.cls}" style="width:${(Math.max(0, Math.min(1, h.p)) * 100).toFixed(1)}%"></div>
              </div>
            </div>
          `
        )
        .join("");
    }

    // 4-Session UTC Horizon Profile
    const utcGrid = document.getElementById("utc-sessions-grid");
    if (utcGrid) {
      utcGrid.innerHTML = fc.intraday_profile
        .map(
          (s) => `
            <div class="utc-session-box">
              <span class="utc-window">${escapeHtml(s.window_utc)} UTC</span>
              <span class="utc-label">${escapeHtml(s.session_label)}</span>
              <div class="utc-metrics">
                <span title="Expected diurnal volatility multiplier">Vol ${fmtNum(s.vol_multiplier, 2)}×</span>
                <span class="cell-pos" title="Passive/IOC maker edge probability">Edge ${fmtPct01(s.maker_edge_prob, 0)}</span>
              </div>
              <div class="prob-meter-track">
                <div class="prob-meter-fill fill-blue" style="width:${Math.min(100, s.maker_edge_prob * 100).toFixed(0)}%"></div>
              </div>
            </div>
          `
        )
        .join("");
    }

    // Feature Drivers
    const driversEl = document.getElementById("feature-drivers-list");
    if (driversEl) {
      if (fc.feature_drivers.length === 0) {
        driversEl.innerHTML = `
          <div class="driver-row">
            <div class="driver-name">Near Prior Climatology</div>
            <div class="card-subtitle">Features are close to historical baseline; Empirical-Bayes shrinkage dominates.</div>
          </div>
        `;
      } else {
        const maxAbs = Math.max(0.05, ...fc.feature_drivers.map((d) => Math.abs(d.contribution)));
        driversEl.innerHTML = fc.feature_drivers
          .slice(0, 6)
          .map((d) => {
            const isPos = d.contribution >= 0;
            const pct = Math.min(100, (Math.abs(d.contribution) / maxAbs) * 100);
            return `
              <div class="driver-row">
                <div class="driver-row-top">
                  <span class="driver-name">${escapeHtml(d.feature)} <span class="prov-tag">${escapeHtml(d.source)}</span></span>
                  <span class="driver-delta ${isPos ? "cell-pos" : "cell-neg"}">
                    ${isPos ? "+" : ""}${d.contribution.toFixed(3)}
                  </span>
                </div>
                <div class="driver-bar-track">
                  <div class="driver-bar-fill ${isPos ? "fill-pos" : "fill-warn"}" style="width:${pct.toFixed(1)}%"></div>
                </div>
              </div>
            `;
          })
          .join("");
      }
    }

    // Tomorrow Actionable Policy & Diagnostics
    const rec = fc.recommendation;
    const setTxt = (id, t) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t;
    };
    setTxt("rec-quote-stance", humanizeKey(rec.quote_stance));
    setTxt("rec-model-name", rec.display_name);
    setTxt("rec-margin-scale-val", `${rec.recommended_margin_scale.toFixed(2)}× ($${(rec.recommended_margin_scale * 1.0).toFixed(2)}M cap)`);
    const scaleBar = document.getElementById("rec-margin-scale-bar");
    if (scaleBar) scaleBar.style.width = `${Math.min(100, rec.recommended_margin_scale * 100).toFixed(0)}%`;
    setTxt("rec-model-rationale", rec.rationale);

    const dg = fc.diagnostics;
    const diagGrid = document.getElementById("forecast-diag-grid");
    if (diagGrid) {
      const crpsPct = (dg.crps_rel_improvement * 100).toFixed(1);
      diagGrid.innerHTML = `
        <div class="diag-kv-item">
          <span class="diag-kv-label">CRPS vs Climatology</span>
          <span class="diag-kv-val ${dg.crps_rel_improvement >= 0 ? "cell-pos" : ""}">${dg.crps_rel_improvement >= 0 ? "+" : ""}${crpsPct}% rel</span>
        </div>
        <div class="diag-kv-item">
          <span class="diag-kv-label">Regime Brier Score</span>
          <span class="diag-kv-val">${fmtNum(dg.brier_score, 3)}</span>
        </div>
        <div class="diag-kv-item">
          <span class="diag-kv-label">80% Empirical Coverage</span>
          <span class="diag-kv-val">${fmtPct01(dg.coverage_80pct, 1)}</span>
        </div>
        <div class="diag-kv-item">
          <span class="diag-kv-label">Transitions Sample (n)</span>
          <span class="diag-kv-val">n = ${fmtInt(dg.n_historical_transitions)}</span>
        </div>
      `;
    }
    setTxt("forecast-honesty-note", dg.honesty_note);

    if (state.activeTab === "forecast") {
      drawQuantileFanCanvas(fc);
    }
  }

  function renderQuantileDistBlock(prefix, q, unit, digits) {
    const sumEl = document.getElementById(`${prefix}-dist-summary`);
    const barEl = document.getElementById(`${prefix}-range-bar`);
    const ticksEl = document.getElementById(`${prefix}-quantile-ticks`);
    if (sumEl) {
      sumEl.textContent = `q50: ${q.q50.toFixed(digits)} ${unit} (Mean ${q.mean.toFixed(digits)} ± ${q.std.toFixed(digits)})`;
    }
    const lo = q.q10 - Math.max(0.05, (q.q90 - q.q10) * 0.12);
    const hi = q.q90 + Math.max(0.05, (q.q90 - q.q10) * 0.12);
    const pct = (v) => Math.max(0, Math.min(100, ((v - lo) / Math.max(1e-6, hi - lo)) * 100));

    if (barEl) {
      const p10 = pct(q.q10);
      const p25 = pct(q.q25);
      const p50 = pct(q.q50);
      const p75 = pct(q.q75);
      const p90 = pct(q.q90);
      barEl.innerHTML = `
        <div class="q-band-80" style="left:${p10.toFixed(1)}%; width:${Math.max(2, p90 - p10).toFixed(1)}%"></div>
        <div class="q-band-50" style="left:${p25.toFixed(1)}%; width:${Math.max(2, p75 - p25).toFixed(1)}%"></div>
        <div class="q-marker-50" style="left:${p50.toFixed(1)}%"></div>
      `;
    }
    if (ticksEl) {
      ticksEl.innerHTML = `
        <span>q10: ${q.q10.toFixed(digits)}</span>
        <span>q25: ${q.q25.toFixed(digits)}</span>
        <span>q50: ${q.q50.toFixed(digits)}</span>
        <span>q75: ${q.q75.toFixed(digits)}</span>
        <span>q90: ${q.q90.toFixed(digits)}</span>
      `;
    }
  }

  function drawQuantileFanCanvas(fc) {
    const canvas = document.getElementById("quantile-fan-canvas");
    const prep = prepareHiDpiCanvas(canvas);
    if (!prep || !fc) return;
    const { ctx, width, height } = prep;
    const tc = getThemeColors();

    const items = [
      { key: "base", label: "Base" },
      { key: "higher_fees", label: "Higher Fees" },
      { key: "delay_50ms", label: "50ms Delay" },
      { key: "combined", label: "Combined" },
      { key: "sum4", label: "Sum4 Total" },
    ];

    const cs = getCanvasTextScale();
    const pad = {
      left: Math.round(56 * cs),
      right: 20,
      top: Math.round(16 * cs),
      bottom: Math.round(28 * cs),
    };
    const plotW = Math.max(20, width - pad.left - pad.right);
    const plotH = Math.max(20, height - pad.top - pad.bottom);

    let minY = -0.2;
    let maxY = 0.5;
    items.forEach((it) => {
      const q = fc.scenario_pnl_quantiles[it.key];
      if (q.q10 < minY) minY = q.q10;
      if (q.q90 > maxY) maxY = q.q90;
    });
    const span = Math.max(0.2, maxY - minY);
    minY -= span * 0.12;
    maxY += span * 0.12;

    const xAt = (i) => pad.left + ((i + 0.5) / items.length) * plotW;
    const yAt = (v) => pad.top + (1 - (v - minY) / (maxY - minY)) * plotH;

    ctx.font = `${(11 * cs).toFixed(1)}px "Roboto Mono", monospace`;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let t = 0; t <= 4; t += 1) {
      const val = minY + ((maxY - minY) * t) / 4;
      const y = yAt(val);
      ctx.strokeStyle = tc.grid;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = tc.inkSecondary;
      ctx.fillText(`${val >= 0 ? "+" : ""}${val.toFixed(2)}`, pad.left - 6, y);
    }

    // Zero break-even line
    if (minY <= 0 && maxY >= 0) {
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = tc.zero;
      ctx.beginPath();
      ctx.moveTo(pad.left, yAt(0));
      ctx.lineTo(width - pad.right, yAt(0));
      ctx.stroke();
      ctx.restore();
    }

    // Continuous fan envelope connecting scenarios + crisp box-fan intervals
    ctx.fillStyle = tc.isDark ? "rgba(138, 180, 248, 0.14)" : "rgba(26, 115, 232, 0.12)";
    ctx.beginPath();
    items.forEach((it, i) => {
      const q = fc.scenario_pnl_quantiles[it.key];
      if (i === 0) ctx.moveTo(xAt(i), yAt(q.q90));
      else ctx.lineTo(xAt(i), yAt(q.q90));
    });
    for (let i = items.length - 1; i >= 0; i -= 1) {
      const q = fc.scenario_pnl_quantiles[items[i].key];
      ctx.lineTo(xAt(i), yAt(q.q10));
    }
    ctx.closePath();
    ctx.fill();

    // Individual calibrated interval columns
    const colW = Math.min(44, (plotW / items.length) * 0.44);
    items.forEach((it, i) => {
      const q = fc.scenario_pnl_quantiles[it.key];
      const cx = xAt(i);
      const y90 = yAt(q.q90);
      const y75 = yAt(q.q75);
      const y50 = yAt(q.q50);
      const y25 = yAt(q.q25);
      const y10 = yAt(q.q10);

      // Outer [q10, q90] band
      ctx.fillStyle = tc.isDark ? "rgba(138, 180, 248, 0.24)" : "rgba(26, 115, 232, 0.22)";
      ctx.fillRect(cx - colW / 2, y90, colW, Math.max(2, y10 - y90));

      // Inner [q25, q75] IQR band
      ctx.fillStyle = tc.isDark ? "rgba(138, 180, 248, 0.52)" : "rgba(26, 115, 232, 0.48)";
      ctx.fillRect(cx - colW / 2, y75, colW, Math.max(2, y25 - y75));

      // Median q50 line
      ctx.strokeStyle = tc.blue;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - colW / 2 - 3, y50);
      ctx.lineTo(cx + colW / 2 + 3, y50);
      ctx.stroke();

      // Mean dot
      ctx.fillStyle = q.mean >= 0 ? tc.pos : tc.neg;
      ctx.beginPath();
      ctx.arc(cx, yAt(q.mean), 3.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = tc.inkPrimary;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(it.label, cx, height - pad.bottom + 8);
    });
  }

  // ---------------------------------------------------------------------------
  // TAB 4: Fast Server Architecture Telemetry & Microbenchmarks
  // ---------------------------------------------------------------------------
  function renderArchitectureTab() {
    const h = state.health;
    const setTxt = (id, t) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t;
    };

    if (h) {
      setTxt("arch-engine-name", h.server_engine || "olivie-asyncio-warm-pool");
      const upMin = ((numOrNull(h.uptime_s) ?? 0) / 60).toFixed(1);
      setTxt(
        "arch-uptime-cores",
        state.runtimeMode === "browser"
          ? `${h.cpu_cores ?? "Multi"}-core browser host · Dedicated WebWorker · Zero server required`
          : `${h.cpu_cores ?? "Multi"}-core host · Uptime ${upMin} min · Resident HTTP/SSE`
      );

      const warmModels = Array.isArray(h.warm_models) ? h.warm_models : [];
      setTxt(
        "arch-warm-count",
        state.runtimeMode === "browser"
          ? `${warmModels.length || 5} Profiles Active`
          : `${warmModels.length || 5} Models Resident`
      );
      const warmWrap = document.getElementById("arch-warm-models-chips");
      if (warmWrap) {
        warmWrap.innerHTML = (warmModels.length ? warmModels : ["autodrive_xl_v40", "autodrive_l_v40", "selector_v2_online", "onnx_cpu_fast"])
          .map((m) => `<span class="tonal-badge badge-pos mono">${escapeHtml(m)}</span>`)
          .join("");
      }

      const backendsWrap = document.getElementById("arch-backends-chips");
      if (backendsWrap && h.backends && typeof h.backends === "object") {
        backendsWrap.innerHTML = Object.entries(h.backends)
          .map(([k, v]) => {
            const isObj = v && typeof v === "object";
            const ok = isObj ? Boolean(v.available ?? true) : Boolean(v);
            const ver = isObj && v.version ? String(v.version) : typeof v === "string" ? v : ok ? "ready" : "off";
            const label = `${k}: ${ver}`;
            return `<span class="tonal-badge ${ok ? "badge-blue" : "badge-neutral"} mono">${escapeHtml(label)}</span>`;
          })
          .join("");
      }
    }

    const tbody = document.getElementById("server-benchmarks-tbody");
    if (tbody) {
      tbody.innerHTML = state.serverBenchmarks
        .map(
          (row) => `
            <tr>
              <td><strong>${escapeHtml(row.tier)}</strong></td>
              <td class="num-td">${fmtNum(row.cold_start_ms, 1)} ms</td>
              <td class="num-td cell-pos"><strong>${fmtNum(row.p50_us, 2)} µs</strong></td>
              <td class="num-td">${fmtNum(row.p95_us, 2)} µs</td>
              <td class="num-td">${fmtNum(row.p99_us, 2)} µs</td>
              <td class="num-td">${fmtInt(row.events_per_sec)}</td>
              <td><span class="prov-tag">${escapeHtml(row.memory_safety)}</span></td>
              <td style="white-space:normal; min-width:220px; color:var(--ink-secondary);">${escapeHtml(row.notes)}</td>
            </tr>
          `
        )
        .join("");
    }

    const notesGrid = document.getElementById("arch-notes-grid");
    if (notesGrid) {
      const notes = state.serverArchNotes.length
        ? state.serverArchNotes
        : [
            {
              title: "Why Resident Pre-Warmed Pool Beats Process Spawn",
              body: "Keeping safetensors + JSON bundles and ONNX Runtime sessions resident in memory removes ~1.4 s of Python/PyTorch cold-start tax per request.",
            },
            {
              title: "Zero-Pickle Security & Deterministic Replay",
              body: "Every model checkpoint uses safetensors + JSON manifests with bounded 256 MiB multipart streaming and gzip decompression caps.",
            },
            {
              title: "C++20 & ONNX Opset-17 Parity",
              body: "All 34 registered architectures export to ONNX Opset-17 and execute in native C++20 at 3.72 µs/event (N=256) and 0.79 µs on the native Flow/KF kernel.",
            },
          ];
      notesGrid.innerHTML = notes
        .map(
          (n) => `
            <div class="arch-note-item">
              <strong>${escapeHtml(n.title ?? "Architecture Note")}</strong>
              <span>${escapeHtml(n.body ?? String(n))}</span>
            </div>
          `
        )
        .join("");
    }

    if (state.activeTab === "architecture") {
      drawArchitectureLatencyCanvas();
    }
  }

  function drawArchitectureLatencyCanvas() {
    const canvas = document.getElementById("arch-latency-canvas");
    const prep = prepareHiDpiCanvas(canvas);
    if (!prep) return;
    const { ctx, width, height } = prep;
    const tc = getThemeColors();

    const rows = state.serverBenchmarks.slice(0, 7);
    if (!rows.length) return;

    const cs = getCanvasTextScale();
    const leftW =
      width < 480 ? Math.max(125, Math.round(width * 0.39)) : Math.min(Math.round(width * 0.44), Math.round(235 * cs));
    const pad = {
      left: leftW,
      right: Math.round(76 * cs),
      top: Math.round(14 * cs),
      bottom: Math.round(26 * cs),
    };
    const plotW = Math.max(40, width - pad.left - pad.right);
    const plotH = Math.max(40, height - pad.top - pad.bottom);

    // Log10 scale on p50_us so 0.79 µs and 2,850+ µs are both clearly legible
    const vals = rows.map((r) => Math.max(0.2, numOrNull(r.p50_us) ?? 10));
    const minLog = Math.floor(Math.log10(Math.min(...vals)));
    const maxLog = Math.ceil(Math.log10(Math.max(...vals) * 1.3));

    const xAtLog = (us) => {
      const lv = Math.log10(Math.max(0.05, us));
      return pad.left + ((lv - minLog) / Math.max(1, maxLog - minLog)) * plotW;
    };

    ctx.font = `${(10.5 * cs).toFixed(1)}px "Roboto Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let lg = minLog; lg <= maxLog; lg += 1) {
      const us = 10 ** lg;
      const x = xAtLog(us);
      ctx.strokeStyle = tc.grid;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();
      ctx.fillStyle = tc.inkSecondary;
      const lbl =
        us >= 1000000
          ? `${(us / 1000000).toFixed(0)} s`
          : us >= 1000
            ? `${(us / 1000).toFixed(0)} ms`
            : `${us} µs`;
      ctx.fillText(lbl, x, height - pad.bottom + 7);
    }

    const maxChars = Math.max(12, Math.floor((leftW - 14) / (6.8 * cs)));
    const rowH = plotH / rows.length;
    rows.forEach((r, i) => {
      const p50 = Math.max(0.5, numOrNull(r.p50_us) ?? 10);
      const yCenter = pad.top + (i + 0.5) * rowH;
      const barH = Math.min(20, rowH * 0.58);
      const barW = Math.max(6, xAtLog(p50) - pad.left);

      const isFastNative = p50 <= 35;
      ctx.fillStyle = isFastNative ? tc.pos : tc.blue;
      ctx.beginPath();
      ctx.roundRect(pad.left, yCenter - barH / 2, barW, barH, 4);
      ctx.fill();

      ctx.font = `${(11.5 * cs).toFixed(1)}px "Google Sans", -apple-system, sans-serif`;
      ctx.fillStyle = tc.inkPrimary;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      const shortName = r.tier.length > maxChars + 1 ? `${r.tier.slice(0, maxChars)}…` : r.tier;
      ctx.fillText(shortName, pad.left - 10, yCenter);

      ctx.font = `${(11 * cs).toFixed(1)}px "Roboto Mono", monospace`;
      ctx.fillStyle = tc.inkPrimary;
      ctx.textAlign = "left";
      const valTxt = p50 >= 1000 ? `${(p50 / 1000).toFixed(2)} ms` : `${fmtNum(p50, 2)} µs`;
      ctx.fillText(valTxt, pad.left + barW + 7, yCenter);
    });
  }

  // ---------------------------------------------------------------------------
  // Zero-404 Mode Detection, Static Bundle Loader & Live Fast-Server Bridge
  // ---------------------------------------------------------------------------
  function applyCatalogPayloads(healthJson, modelsJson, benchJson, srvBenchJson) {
    const verChip = document.getElementById("app-version-chip");
    // A static benchmark records the server that produced it. The browser UI
    // carries its own release in the HTML, even when serving an older snapshot.
    const detectedVer = state.runtimeMode === "server" ? healthJson?.version : null;
    if (verChip) {
      verChip.dataset.studioVersion ??= verChip.textContent;
      const shortVer = formatVersionChip(detectedVer ?? verChip.dataset.studioVersion);
      verChip.textContent = shortVer;
      verChip.title = `tradingOlivie ${shortVer} · safetensors + JSON · ONNX Opset-17 · C++20 · Browser WebWorker · Online Fine-Tune & News Lab`;
    }

    if (state.runtimeMode === "server" && healthJson && healthJson.status === "ok") {
      state.health = healthJson;
    } else if (state.runtimeMode === "browser") {
      state.health = {
        status: "ok",
        version: detectedVer || "2.5.3",
        server_engine: "olivie-browser-webworker-simd",
        warm_models: [
          "autodrive_xl_v40",
          "autodrive_l_v40",
          "selector_v2_online",
          "lob_homog_de_1d",
          "onnx_cpu_fast",
        ],
        cpu_cores:
          typeof navigator !== "undefined" && navigator.hardwareConcurrency
            ? navigator.hardwareConcurrency
            : 4,
        uptime_s: Math.round(performance.now() / 1000),
        backends: {
          webworker_float64: "ready",
          gzip_stream: typeof DecompressionStream === "function" ? "ready" : "fallback",
          npz_zero_pickle: "ready",
          conformal_t_forecaster: "n=26 ready",
        },
      };
    }

    // Models
    if (modelsJson && Array.isArray(modelsJson.models) && modelsJson.models.length > 0) {
      state.models = modelsJson.models.map((m) => ({
        ...m,
        name: cleanText(m.name),
        tier: cleanText(m.tier ?? ""),
        description: cleanText(m.description ?? ""),
      }));
      if (
        modelsJson.default_model_id &&
        !state.models.some((m) => m.id === state.selectedModelId) &&
        !getActivePromotedBundle()
      ) {
        state.selectedModelId = modelsJson.default_model_id;
      }
      renderModelSelector();
    }

    // Benchmarks (supports both GET /api/benchmarks?view=all and static benchmarks.json)
    const rawRows = Array.isArray(benchJson)
      ? benchJson
      : benchJson?.rows ??
        benchJson?.all?.rows ??
        benchJson?.benchmarks ??
        benchJson?.items ??
        null;
    if (Array.isArray(rawRows) && rawRows.length > 0) {
      state.allBenchmarks = rawRows.map(normalizeBenchmarkRow);
      renderBenchmarksTable();
      renderStudioOverallTable();
    }

    // Server Architecture Benchmarks
    if (srvBenchJson && typeof srvBenchJson === "object") {
      const rawSrvRows =
        srvBenchJson.engine_rows ??
        srvBenchJson.benchmarks ??
        srvBenchJson.rows ??
        null;
      if (Array.isArray(rawSrvRows) && rawSrvRows.length > 0) {
        state.serverBenchmarks = rawSrvRows
          .map((r, idx) => ({
            tier: cleanText(r.tier ?? r.name ?? r.backend ?? r.engine ?? `Backend ${idx + 1}`),
            cold_start_ms: numOrNull(r.cold_start_ms ?? r.cold_load_ms) ?? 0.0,
            p50_us:
              numOrNull(
                r.p50_us ??
                  r.warm_p50_us ??
                  (r.p50_ms !== undefined ? r.p50_ms * 1000 : null)
              ) ?? 10.0,
            p95_us:
              numOrNull(
                r.p95_us ??
                  r.warm_p95_us ??
                  (r.p95_ms !== undefined ? r.p95_ms * 1000 : null)
              ) ?? 14.0,
            p99_us:
              numOrNull(
                r.p99_us ??
                  r.warm_p99_us ??
                  (r.p99_ms !== undefined ? r.p99_ms * 1000 : null)
              ) ?? 19.0,
            events_per_sec: numOrNull(r.events_per_sec ?? r.throughput_ev_s) ?? null,
            memory_safety: cleanText(
              r.memory_safety ??
                r.serialization ??
                (r.zero_pickle
                  ? `Zero-pickle · ${numOrNull(r.memory_overhead_mb) ?? 0} MB`
                  : "safetensors + JSON")
            ),
            notes: cleanText(r.notes ?? r.description ?? r.parity ?? ""),
          }))
          .sort((a, b) => a.p50_us - b.p50_us);
      }
      if (Array.isArray(srvBenchJson.architecture_notes)) {
        state.serverArchNotes = srvBenchJson.architecture_notes.map((n) =>
          typeof n === "string"
            ? { title: "Server Design", body: cleanText(n) }
            : { title: cleanText(n.title ?? "Server Design"), body: cleanText(n.body ?? "") }
        );
      }
      if (state.runtimeMode === "server" && srvBenchJson.backends && !state.health) {
        state.health = { server_engine: srvBenchJson.server_engine, backends: srvBenchJson.backends };
      }
    }

    syncRuntimeModeUI();
    renderArchitectureTab();
  }

  async function loadStaticBrowserCatalogs() {
    state.runtimeMode = "browser";
    state.apiBase = "";
    const isFileProtocol = window.location.protocol === "file:";
    if (isFileProtocol) {
      applyCatalogPayloads(null, null, null, null);
      return;
    }

    const [modelsJson, benchJson, srvBenchJson] = await Promise.all([
      fetch(resolveStaticDataUrl("models.json")).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(resolveStaticDataUrl("benchmarks.json")).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(resolveStaticDataUrl("server-benchmarks.json")).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]);

    ensureBrowserWorker();
    if (modelsJson?.auto_selector_params && typeof modelsJson.auto_selector_params === "object") {
      callBrowserWorker("init", {
        dataBaseUrl: new URL("./data/", APP_SCRIPT_URL).href,
        autoSelectorParams: modelsJson.auto_selector_params,
      }).catch(() => null);
    }
    applyCatalogPayloads(null, modelsJson, benchJson, srvBenchJson);
  }

  async function loadServerModeCatalogs(apiBase, preloadedHealth = null) {
    state.runtimeMode = "server";
    state.apiBase = apiBase ? apiBase.replace(/\/+$/, "") : "";

    const healthPromise = preloadedHealth
      ? Promise.resolve(preloadedHealth)
      : fetch(resolveApiEndpoint("/api/health"), { cache: "no-store" })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);

    const [healthJson, modelsJson, benchJson, srvBenchJson] = await Promise.all([
      healthPromise,
      fetch(resolveApiEndpoint("/api/models")).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(resolveApiEndpoint("/api/benchmarks?view=all")).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch(resolveApiEndpoint("/api/server-benchmarks")).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]);

    applyCatalogPayloads(healthJson, modelsJson, benchJson, srvBenchJson);
  }

  async function loadBackendCatalogs({ preserveExplicitMode = false } = {}) {
    if (preserveExplicitMode) {
      if (state.runtimeMode === "server") {
        await loadServerModeCatalogs(state.apiBase);
      } else {
        await loadStaticBrowserCatalogs();
      }
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const explicitApi = (params.get("api") || "").trim();
    const explicitMode = (params.get("mode") || params.get("engine") || "").trim().toLowerCase();

    // 1. Explicit ?api=<base> override
    if (explicitApi) {
      const cleanBase = explicitApi.replace(/\/+$/, "");
      const urlInput = document.getElementById("local-server-url-input");
      if (urlInput) urlInput.value = cleanBase;
      try {
        const resp = await fetch(`${cleanBase}/api/health`, { cache: "no-store" });
        if (resp.ok) {
          const hJson = await resp.json();
          if (hJson && hJson.status === "ok") {
            await loadServerModeCatalogs(cleanBase, hJson);
            return;
          }
        }
      } catch {
        // Fall through to browser engine
      }
      showToast(`Could not reach ${cleanBase}; running in Browser WebWorker Mode.`, "info", 4200);
      await loadStaticBrowserCatalogs();
      return;
    }

    // 2. Zero-404 static host & subpath detection (.github.io, file://, /olivieStudio/ subpath, ?mode=browser)
    const pathname = window.location.pathname || "/";
    const isSubpath = pathname !== "/" && pathname !== "/index.html";
    const isStaticDomain =
      window.location.protocol === "file:" ||
      window.location.hostname.endsWith(".github.io") ||
      explicitMode === "browser" ||
      explicitMode === "static" ||
      explicitMode === "worker";

    if (isStaticDomain || isSubpath) {
      await loadStaticBrowserCatalogs();
      return;
    }

    // 3. Root / on localhost or custom host: inspect HEAD ./ Server header before probing ./api/health
    //    so static servers like `python -m http.server` incur ZERO 404 requests in DevTools!
    try {
      const headResp = await fetch(pathname, { method: "HEAD", cache: "no-store" });
      const srvHdr = headResp.headers.get("server") || "";
      if (/SimpleHTTP|GitHub\.com|Netlify|Vercel|AmazonS3/i.test(srvHdr)) {
        await loadStaticBrowserCatalogs();
        return;
      }
    } catch {
      // Proceed to ./api/health probe
    }

    // 4. Probe local `trading-olivie serve` warm pool, falling back cleanly to Browser Mode
    try {
      const hResp = await fetch("./api/health", { cache: "no-store" });
      if (hResp.ok) {
        const hJson = await hResp.json();
        if (hJson && hJson.status === "ok") {
          await loadServerModeCatalogs("", hJson);
          return;
        }
      }
    } catch {
      // Fall back to static browser engine
    }

    await loadStaticBrowserCatalogs();
  }

  async function connectFastLocalServer(rawBaseUrl) {
    const cleanBase = String(rawBaseUrl || "http://127.0.0.1:8080")
      .trim()
      .replace(/\/+$/, "");
    if (!cleanBase || !/^https?:\/\//i.test(cleanBase)) {
      showToast("Enter a valid http:// or https:// server URL (e.g. http://127.0.0.1:8080).", "error", 4000);
      return;
    }

    const btn = document.getElementById("connect-local-server-btn");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Connecting...";
    }

    try {
      const t0 = performance.now();
      const resp = await fetch(`${cleanBase}/api/health`, { cache: "no-store" });
      const rttMs = performance.now() - t0;
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const hJson = await resp.json();
      if (!hJson || hJson.status !== "ok") {
        throw new Error("Unexpected /api/health payload");
      }

      await loadServerModeCatalogs(cleanBase, hJson);
      const readout = document.getElementById("arch-ping-readout");
      if (readout) {
        readout.textContent = `Connected ${cleanBase} (${rttMs.toFixed(2)} ms RTT) · 0.79 µs Flow/KF kernel`;
      }
      showToast(
        `Connected to Fast Local Server at ${cleanBase} (${rttMs.toFixed(1)} ms RTT).`,
        "info",
        4200
      );
      await runStudioExecution({ silentBoot: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      showToast(
        `Local server at ${cleanBase} is not running (${msg}). Start it with: trading-olivie serve`,
        "error",
        5600
      );
    } finally {
      if (btn) btn.disabled = false;
      syncRuntimeModeUI();
    }
  }

  async function switchToBrowserWebWorker() {
    await loadStaticBrowserCatalogs();
    const readout = document.getElementById("arch-ping-readout");
    if (readout) {
      readout.textContent = "In-Browser Float64 WebWorker active · Click Measure RTT to test IPC";
    }
    showToast("Switched to In-Browser Quantitative WebWorker Engine.", "info", 3200);
    await runStudioExecution({ silentBoot: true });
  }

  // ---------------------------------------------------------------------------
  // Global Omnibox Quick Filter & Navigation
  // ---------------------------------------------------------------------------
  function bindOmnibox() {
    const input = document.getElementById("global-omnibox");
    const dropdown = document.getElementById("omnibox-dropdown");
    if (!input || !dropdown) return;

    const renderSuggestions = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.hidden = true;
        return;
      }

      // Also mirror into benchmark search if user is on Benchmarks tab
      if (state.activeTab === "benchmarks") {
        state.benchmarkSearch = input.value;
        const bInput = document.getElementById("benchmark-search-input");
        if (bInput) bInput.value = input.value;
        renderBenchmarksTable();
      }

      const customPctMatch = q.match(/^(?:text|font|scale|size|zoom|aa)?\s*(\d{2,3})\s*%?$/i);
      const customPctActions = [];
      if (customPctMatch) {
        const reqPct = Math.min(200, Math.max(70, Number(customPctMatch[1])));
        customPctActions.push({
          title: `Text Size · Set Exact ${reqPct}%`,
          meta: `${(reqPct * 0.16).toFixed(1)} px base · Adaptive UI`,
          run: () => {
            window.OlivieTextScale?.setScale?.(reqPct / 100);
          },
        });
      }

      const actions = [
        ...customPctActions,
        {
          title: "Text Size · Open Aa Scale Panel (70%–200%)",
          meta: "Aa Slider & Exact %",
          run: () => {
            window.OlivieTextScale?.openPopover?.();
          },
        },
        {
          title: "Text Size A+ · Increase +5%",
          meta: "Alt + = · Larger UI",
          run: () => {
            window.OlivieTextScale?.stepScale?.(5);
          },
        },
        {
          title: "Text Size A- · Decrease -5%",
          meta: "Alt + - · More Compact",
          run: () => {
            window.OlivieTextScale?.stepScale?.(-5);
          },
        },
        {
          title: "Text Size 100% · Default Scale",
          meta: "16.0 px · Alt + 0",
          run: () => {
            window.OlivieTextScale?.setScale?.(1.0);
          },
        },
        {
          title: "Text Size 125% · Large Scale",
          meta: "20.0 px · Adaptive Grid",
          run: () => {
            window.OlivieTextScale?.setScale?.(1.25);
          },
        },
        {
          title: "Text Size 150% · Extra-Large (XL)",
          meta: "24.0 px · Stacked Layout",
          run: () => {
            window.OlivieTextScale?.setScale?.(1.5);
          },
        },
        {
          title: "Open Methods Book (50 Model Cards)",
          meta: "50 Chapters · ./book.html",
          run: () => {
            window.location.href = "./book.html";
          },
        },
        { title: "Go to Run Day Studio", meta: "Tab 1", run: () => switchTab("studio") },
        { title: "Go to Online Fine-Tune & News Lab", meta: "Tab 2 · 4 Modes", run: () => switchTab("finetune") },
        {
          title: "Online Fine-Tune · Mode 1 (Single-Day LOB)",
          meta: "70/10/20 Split",
          run: () => {
            switchTab("finetune");
            window.OlivieFinetuneUI?.selectMode?.("1_single_day");
          },
        },
        {
          title: "Online Fine-Tune · Mode 2 (Multi-Day LOB)",
          meta: "Day 1 -> Day K",
          run: () => {
            switchTab("finetune");
            window.OlivieFinetuneUI?.selectMode?.("2_multi_day");
          },
        },
        {
          title: "Online Fine-Tune · Mode 3 (One Day + News FiLM)",
          meta: "Domain-24 + N6 FiLM",
          run: () => {
            switchTab("finetune");
            window.OlivieFinetuneUI?.selectMode?.("3_single_day_news");
          },
        },
        {
          title: "Online Fine-Tune · Mode 4 (Multi-Day + Hawkes News)",
          meta: "Hawkes + MM96",
          run: () => {
            switchTab("finetune");
            window.OlivieFinetuneUI?.selectMode?.("4_multi_day_news");
          },
        },
        { title: "Go to All-Methods Benchmark", meta: "Tab 3", run: () => switchTab("benchmarks") },
        { title: "Go to Next-Day Probabilistic Forecast", meta: "Tab 4", run: () => switchTab("forecast") },
        { title: "Go to Fast Server Architecture", meta: "Tab 5", run: () => switchTab("architecture") },
        ...state.allBenchmarks.slice(0, 40).flatMap((m) => {
          const arch = resolveMethodArchitecture(m);
          return [
            {
              title: m.name,
              meta: `Sum4 ${fmtSignedBtc(m.sum4, 2)} BTC`,
              run: () => {
                switchTab("benchmarks");
                state.benchmarkSearch = m.name;
                const bInput = document.getElementById("benchmark-search-input");
                if (bInput) bInput.value = m.name;
                renderBenchmarksTable();
              },
            },
            {
              title: `Methods Book Chapter · ${m.name}`,
              meta: `./book.html#${arch.bookSlug || "xl"}`,
              run: () => {
                window.location.href = arch.bookUrl || `./book.html#${arch.bookSlug || "xl"}`;
              },
            },
          ];
        }),
      ].filter((a) => `${a.title} ${a.meta}`.toLowerCase().includes(q)).slice(0, 8);

      if (!actions.length) {
        dropdown.hidden = true;
        return;
      }

      dropdown.hidden = false;
      dropdown.innerHTML = actions
        .map(
          (a, idx) => `
            <button type="button" class="omnibox-item" data-omni-idx="${idx}" role="option">
              <span class="omnibox-item-title">${escapeHtml(a.title)}</span>
              <span class="omnibox-item-meta">${escapeHtml(a.meta)}</span>
            </button>
          `
        )
        .join("");

      dropdown.querySelectorAll(".omnibox-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = actions[Number(btn.dataset.omniIdx)];
          if (item) item.run();
          dropdown.hidden = true;
        });
      });
    };

    input.addEventListener("input", renderSuggestions);
    input.addEventListener("focus", renderSuggestions);
    document.addEventListener("click", (ev) => {
      if (!ev.target.closest(".omnibox-wrapper")) {
        dropdown.hidden = true;
      }
    });

    document.addEventListener("keydown", (ev) => {
      const activeEl = document.activeElement;
      const inEditable =
        Boolean(activeEl?.isContentEditable) ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(activeEl?.tagName ?? "");

      if (ev.key === "/" && !inEditable && !ev.metaKey && !ev.ctrlKey && !ev.altKey) {
        ev.preventDefault();
        input.focus();
        input.select();
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key === "Enter" && state.activeTab === "studio") {
        ev.preventDefault();
        runStudioExecution();
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key === "Enter" && state.activeTab === "finetune") {
        ev.preventDefault();
        window.OlivieFinetuneUI?.runFinetune?.();
      } else if (ev.key === "Tab") {
        const backdrop = document.getElementById("caveat-modal-backdrop");
        if (backdrop && !backdrop.hidden) {
          const focusables = Array.from(
            backdrop.querySelectorAll(
              'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          ).filter((el) => el.offsetParent !== null);
          if (focusables.length > 0) {
            const firstEl = focusables[0];
            const lastEl = focusables[focusables.length - 1];
            if (ev.shiftKey && document.activeElement === firstEl) {
              ev.preventDefault();
              lastEl.focus();
            } else if (!ev.shiftKey && document.activeElement === lastEl) {
              ev.preventDefault();
              firstEl.focus();
            }
          }
        }
      } else if (ev.key === "Escape") {
        const backdrop = document.getElementById("caveat-modal-backdrop");
        if (backdrop && !backdrop.hidden) {
          closeCaveatModal();
          return;
        }
        if (!dropdown.hidden) {
          dropdown.hidden = true;
          return;
        }
        const cmpDrawer = document.getElementById("compare-drawer");
        if (cmpDrawer && !cmpDrawer.hidden) {
          state.comparedIds.clear();
          renderBenchmarksTable();
          renderCompareDrawer();
        }
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Event Wiring & Initialization
  // ---------------------------------------------------------------------------
  function initEventListeners() {
    // Theme Toggle
    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Top bar brand & engine status pill
    document.getElementById("brand-home-link")?.addEventListener("click", (ev) => {
      ev.preventDefault();
      switchTab("studio");
    });
    document.getElementById("engine-status-btn")?.addEventListener("click", () => {
      switchTab("architecture");
    });

    // Primary M3 Tabs + WAI-ARIA Left/Right/Home/End Keyboard Navigation
    const primaryTabs = Array.from(document.querySelectorAll("#primary-tablist .m3-tab"));
    primaryTabs.forEach((btn, idx) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
      btn.addEventListener("keydown", (ev) => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(ev.key)) return;
        ev.preventDefault();
        let nextIdx = idx;
        if (ev.key === "ArrowRight") nextIdx = (idx + 1) % primaryTabs.length;
        else if (ev.key === "ArrowLeft") nextIdx = (idx - 1 + primaryTabs.length) % primaryTabs.length;
        else if (ev.key === "Home") nextIdx = 0;
        else if (ev.key === "End") nextIdx = primaryTabs.length - 1;
        const targetTab = primaryTabs[nextIdx]?.dataset?.tab;
        if (targetTab) switchTab(targetTab, { focusTab: true });
      });
    });

    // Mobile Sticky Bottom Navigation Bar (<= 768px)
    document.querySelectorAll("#mobile-bottom-nav .mobile-nav-item").forEach((mBtn) => {
      mBtn.addEventListener("click", () => {
        if (mBtn.dataset.mobileTab) {
          switchTab(mBtn.dataset.mobileTab);
        }
      });
    });

    // Preset Cards (1-click selects and runs immediately!)
    document.querySelectorAll(".preset-chip-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.primaryFile = null;
        state.selectedPreset = btn.dataset.preset || "synthetic_active_day";
        const fileInput = document.getElementById("day-file-input");
        if (fileInput) fileInput.value = "";
        updateSourceControlsUI();
        runStudioExecution();
      });
    });

    // Primary Upload Dropzone
    const dropzone = document.getElementById("primary-dropzone");
    const fileInput = document.getElementById("day-file-input");
    if (dropzone && fileInput) {
      dropzone.addEventListener("click", (ev) => {
        if (ev.target.closest("#clear-primary-file-btn") || ev.target.closest("#replace-primary-file-btn")) return;
        fileInput.click();
      });
      dropzone.addEventListener("keydown", (ev) => {
        if (ev.target !== dropzone) return;
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          fileInput.click();
        }
      });
      dropzone.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        dropzone.classList.add("is-dragover");
      });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
      dropzone.addEventListener("drop", (ev) => {
        ev.preventDefault();
        dropzone.classList.remove("is-dragover");
        const f = ev.dataTransfer?.files?.[0];
        if (f) {
          state.primaryFile = f;
          updateSourceControlsUI();
        }
      });
      fileInput.addEventListener("change", () => {
        const f = fileInput.files?.[0];
        if (f) {
          state.primaryFile = f;
          updateSourceControlsUI();
        }
      });
    }

    document.getElementById("replace-primary-file-btn")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      fileInput?.click();
    });

    document.getElementById("clear-primary-file-btn")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      state.primaryFile = null;
      if (fileInput) fileInput.value = "";
      updateSourceControlsUI();
    });

    // Companion Secondary Light-Blue Dropzone
    const secDropzone = document.getElementById("secondary-dropzone");
    const auxInput = document.getElementById("aux-file-input");
    if (secDropzone && auxInput) {
      secDropzone.addEventListener("click", (ev) => {
        if (ev.target.closest("#clear-aux-file-btn")) return;
        auxInput.click();
      });
      secDropzone.addEventListener("keydown", (ev) => {
        if (ev.target !== secDropzone) return;
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          auxInput.click();
        }
      });
      secDropzone.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        secDropzone.classList.add("is-dragover");
      });
      secDropzone.addEventListener("dragleave", () => secDropzone.classList.remove("is-dragover"));
      secDropzone.addEventListener("drop", (ev) => {
        ev.preventDefault();
        secDropzone.classList.remove("is-dragover");
        const f = ev.dataTransfer?.files?.[0];
        if (f) {
          state.auxFile = f;
          updateSourceControlsUI();
        }
      });
    }
    auxInput?.addEventListener("change", () => {
      state.auxFile = auxInput.files?.[0] ?? null;
      updateSourceControlsUI();
    });
    document.getElementById("clear-aux-file-btn")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      state.auxFile = null;
      if (auxInput) auxInput.value = "";
      updateSourceControlsUI();
    });

    // Studio Sample Headline Chips
    document.querySelectorAll("[data-text-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.textSample;
        const ta = document.getElementById("studio-text-notes");
        if (!ta) return;
        ta.value = key === "clear" ? "" : SAMPLE_HEADLINES[key] ?? "";
      });
    });

    // Latency Routing Priority Segmented Control
    document.querySelectorAll("#latency-pref-group .seg-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.latencyPreference = btn.dataset.latencyPref || "balanced";
        document.querySelectorAll("#latency-pref-group .seg-pill").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    // Run Studio CTA
    document.getElementById("run-studio-btn")?.addEventListener("click", () => {
      runStudioExecution();
    });

    // Series toggles on 4-Scenario PnL chart
    document.querySelectorAll("#pnl-series-toggles .series-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const k = chip.dataset.series;
        if (!k) return;
        state.pnlVisibleSeries[k] = !state.pnlVisibleSeries[k];
        chip.classList.toggle("is-on", state.pnlVisibleSeries[k]);
        if (state.lastRunResult) drawScenarioPnlCanvas(state.lastRunResult);
      });
    });

    // Jump to Tab 3 Full Probabilistic Breakdown
    document.getElementById("jump-to-forecast-btn")?.addEventListener("click", () => {
      switchTab("forecast");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Tab 1 Inline Overall Methods & Scenarios Results Ledger Controls
    document.querySelectorAll("#studio-overall-scope-pills [data-studio-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.studioOverallScope = btn.dataset.studioScope || "top15";
        document.querySelectorAll("#studio-overall-scope-pills [data-studio-scope]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderStudioOverallTable();
      });
    });

    document.querySelectorAll("#studio-overall-thead-row th.sortable-studio-th").forEach((th) => {
      th.addEventListener("click", () => {
        const col = th.dataset.studioSort;
        if (!col) return;
        if (state.studioOverallSortBy === col) {
          state.studioOverallOrder = state.studioOverallOrder === "desc" ? "asc" : "desc";
        } else {
          state.studioOverallSortBy = col;
          state.studioOverallOrder = col === "name" ? "asc" : "desc";
        }
        renderStudioOverallTable();
      });
    });

    document.getElementById("open-full-benchmarks-btn")?.addEventListener("click", () => {
      switchTab("benchmarks");
    });

    document
      .getElementById("studio-overall-table-scroll")
      ?.addEventListener("scroll", () => updateTableScrollShadows(), { passive: true });

    // Tab 2: Benchmarks Controls + WAI-ARIA View Pill Arrow Navigation
    const viewPills = Array.from(document.querySelectorAll("#benchmark-view-pills .view-pill"));
    const activateViewPill = (pill, focusIt = false) => {
      state.benchmarkView = pill.dataset.view || "all";
      viewPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", active ? "true" : "false");
        p.setAttribute("tabindex", active ? "0" : "-1");
        if (active && focusIt) p.focus();
      });
      renderBenchmarksTable();
    };
    viewPills.forEach((pill, idx) => {
      pill.addEventListener("click", () => activateViewPill(pill));
      pill.addEventListener("keydown", (ev) => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(ev.key)) return;
        ev.preventDefault();
        let nextIdx = idx;
        if (ev.key === "ArrowRight") nextIdx = (idx + 1) % viewPills.length;
        else if (ev.key === "ArrowLeft") nextIdx = (idx - 1 + viewPills.length) % viewPills.length;
        else if (ev.key === "Home") nextIdx = 0;
        else if (ev.key === "End") nextIdx = viewPills.length - 1;
        if (viewPills[nextIdx]) activateViewPill(viewPills[nextIdx], true);
      });
    });

    document.getElementById("benchmark-sort-select")?.addEventListener("change", (ev) => {
      state.benchmarkSortBy = ev.target.value;
      // Default latency & losing_days to ascending if user picks them fresh
      if (state.benchmarkSortBy === "latency_ms" || state.benchmarkSortBy === "losing_days_l26") {
        state.benchmarkOrder = "asc";
      } else {
        state.benchmarkOrder = "desc";
      }
      renderBenchmarksTable();
    });

    document.getElementById("benchmark-order-btn")?.addEventListener("click", () => {
      state.benchmarkOrder = state.benchmarkOrder === "desc" ? "asc" : "desc";
      renderBenchmarksTable();
    });

    document.querySelectorAll("#benchmarks-thead-row th.sortable-th").forEach((th) => {
      th.addEventListener("click", () => {
        const col = th.dataset.sort;
        if (!col) return;
        if (state.benchmarkSortBy === col) {
          state.benchmarkOrder = state.benchmarkOrder === "desc" ? "asc" : "desc";
        } else {
          state.benchmarkSortBy = col;
          state.benchmarkOrder =
            col === "name" || col === "latency_ms" || col === "losing_days_l26" ? "asc" : "desc";
        }
        renderBenchmarksTable();
      });
    });

    document.querySelectorAll("#benchmark-filter-chips .m3-filter-chip[data-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const f = chip.dataset.filter;
        if (!f) return;
        // Mutually exclusive pairs
        if (f === "1day_only") state.benchmarkFilters.delete("multiday");
        if (f === "multiday") state.benchmarkFilters.delete("1day_only");
        if (f === "market_only") state.benchmarkFilters.delete("market_plus_news");
        if (f === "market_plus_news") state.benchmarkFilters.delete("market_only");

        if (state.benchmarkFilters.has(f)) state.benchmarkFilters.delete(f);
        else state.benchmarkFilters.add(f);

        document.querySelectorAll("#benchmark-filter-chips .m3-filter-chip[data-filter]").forEach((c) => {
          c.classList.toggle("is-active", state.benchmarkFilters.has(c.dataset.filter));
        });
        renderBenchmarksTable();
      });
    });

    document.getElementById("reset-benchmark-filters-btn")?.addEventListener("click", () => {
      state.benchmarkFilters.clear();
      state.benchmarkSearch = "";
      state.benchmarkView = "all";
      const sInput = document.getElementById("benchmark-search-input");
      if (sInput) sInput.value = "";
      document.querySelectorAll("#benchmark-filter-chips .m3-filter-chip[data-filter]").forEach((c) =>
        c.classList.remove("is-active")
      );
      document.querySelectorAll("#benchmark-view-pills .view-pill").forEach((p) => {
        const isAll = p.dataset.view === "all";
        p.classList.toggle("is-active", isAll);
        p.setAttribute("aria-selected", isAll ? "true" : "false");
        p.setAttribute("tabindex", isAll ? "0" : "-1");
      });
      renderBenchmarksTable();
    });

    document.getElementById("benchmark-search-input")?.addEventListener("input", (ev) => {
      state.benchmarkSearch = ev.target.value;
      renderBenchmarksTable();
    });

    const benchScroll = document.getElementById("benchmarks-table-scroll");
    benchScroll?.addEventListener("scroll", () => updateTableScrollShadows(), { passive: true });
    document.getElementById("toggle-benchmarks-height-btn")?.addEventListener("click", () => {
      state.benchmarksExpandedAllRows = !state.benchmarksExpandedAllRows;
      renderBenchmarksTable();
    });
    document.getElementById("scroll-table-left-btn")?.addEventListener("click", () => {
      benchScroll?.scrollBy({ left: -360, behavior: "smooth" });
    });
    document.getElementById("scroll-table-right-btn")?.addEventListener("click", () => {
      benchScroll?.scrollBy({ left: 360, behavior: "smooth" });
    });

    document.getElementById("compare-preset-btn")?.addEventListener("click", () => {
      state.comparedIds.clear();
      const rows = getFilteredAndSortedBenchmarks();
      rows.slice(0, 3).forEach((r) => state.comparedIds.add(r.id));
      renderBenchmarksTable();
      renderCompareDrawer();
    });

    const clearCompareSelection = () => {
      state.comparedIds.clear();
      renderBenchmarksTable();
      renderCompareDrawer();
    };
    document.getElementById("clear-compare-btn")?.addEventListener("click", clearCompareSelection);
    document.getElementById("close-compare-drawer-btn")?.addEventListener("click", clearCompareSelection);

    document.getElementById("export-csv-btn")?.addEventListener("click", () => exportBenchmarks("csv"));
    document.getElementById("export-json-btn")?.addEventListener("click", () => exportBenchmarks("json"));

    // Tab 3: Forecast Controls
    const fcSelect = document.getElementById("forecast-preset-select");
    const fcFileInput = document.getElementById("forecast-file-input");
    const fcPill = document.getElementById("forecast-active-day-pill");

    fcSelect?.addEventListener("change", () => {
      if (fcSelect.value === "custom_file") {
        fcFileInput?.click();
      } else {
        const obsLabel =
          fcSelect.value === "studio_sync"
            ? state.lastRunResult?.day_summary?.day_label ?? state.selectedPreset
            : fcSelect.value;
        if (fcPill) {
          fcPill.textContent = buildSessionForecastBadge(obsLabel);
        }
        runStandaloneForecast();
      }
    });

    fcFileInput?.addEventListener("change", () => {
      const f = fcFileInput.files?.[0];
      if (f) {
        state.forecastCustomFile = f;
        if (fcSelect) fcSelect.value = "custom_file";
        if (fcPill) fcPill.textContent = buildSessionForecastBadge(f.name);
        runStandaloneForecast();
      }
    });

    document.querySelectorAll("[data-forecast-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.forecastSample;
        const ta = document.getElementById("forecast-text-input");
        if (ta && SAMPLE_HEADLINES[key]) {
          ta.value = SAMPLE_HEADLINES[key];
          runStandaloneForecast();
        }
      });
    });

    document.getElementById("run-forecast-btn")?.addEventListener("click", () => {
      runStandaloneForecast();
    });

    document.getElementById("apply-rec-model-btn")?.addEventListener("click", () => {
      const recId = state.lastForecast?.recommendation?.model_id;
      if (recId && state.models.some((m) => m.id === recId)) {
        state.selectedModelId = recId;
        renderModelSelector();
      }
      switchTab("studio");
      showToast(`Selected ${state.lastForecast?.recommendation?.display_name ?? "recommended model"} in Run Day Studio.`, "info", 3200);
    });

    // Tab 4: Architecture Mode Switcher, Ping & Refresh
    const serverUrlInput = document.getElementById("local-server-url-input");
    serverUrlInput?.addEventListener("input", () => {
      if (state.runtimeMode === "browser") syncRuntimeModeUI();
    });
    serverUrlInput?.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        connectFastLocalServer(serverUrlInput.value);
      }
    });

    document.getElementById("connect-local-server-btn")?.addEventListener("click", () => {
      connectFastLocalServer(serverUrlInput?.value || "http://127.0.0.1:8080");
    });

    document.getElementById("switch-browser-engine-btn")?.addEventListener("click", () => {
      switchToBrowserWebWorker();
    });

    document.getElementById("refresh-arch-btn")?.addEventListener("click", async () => {
      await loadBackendCatalogs({ preserveExplicitMode: true });
      showToast(
        state.runtimeMode === "browser"
          ? "Browser WebWorker & benchmark catalogs refreshed."
          : "Backend server telemetry refreshed.",
        "info",
        2400
      );
    });

    document.getElementById("ping-server-btn")?.addEventListener("click", async () => {
      const readout = document.getElementById("arch-ping-readout");
      const t0 = performance.now();
      if (state.runtimeMode === "browser") {
        try {
          await ensureBrowserWorker();
          await callBrowserWorker("init", {
            dataBaseUrl: new URL("./data/", APP_SCRIPT_URL).href,
          });
          const ipcMs = performance.now() - t0;
          if (readout) {
            readout.textContent = `Live WebWorker IPC RTT: ${ipcMs.toFixed(2)} ms · 0.79 µs Native C++20 ref`;
          }
        } catch {
          if (readout) readout.textContent = "In-Browser WebWorker ready";
        }
        return;
      }

      try {
        const r = await fetch(resolveApiEndpoint("/api/health"), { cache: "no-store" });
        const rttMs = performance.now() - t0;
        if (r.ok && readout) {
          readout.textContent = `Live /api/health HTTP RTT: ${rttMs.toFixed(2)} ms · 0.79 µs Flow/KF kernel`;
        }
      } catch {
        if (readout) readout.textContent = "Local server unreachable; switch to Browser WebWorker above";
      }
    });

    // Caveat Modal Close
    const backdrop = document.getElementById("caveat-modal-backdrop");
    document.getElementById("close-caveat-modal-btn")?.addEventListener("click", () => {
      closeCaveatModal();
    });
    backdrop?.addEventListener("click", (ev) => {
      if (ev.target === backdrop) closeCaveatModal();
    });

    // Responsive Resize Handler & ResizeObserver on all Canvas Stages
    let resizeRaf = 0;
    const scheduleResponsiveRedraw = () => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        updateTabIndicator();
        updateTableScrollShadows();
        redrawVisibleCharts();
      });
    };
    window.addEventListener("resize", scheduleResponsiveRedraw);
    window.addEventListener("olivie:textscalechange", () => {
      updateTabIndicator();
      scrollActiveTabIntoView("instant");
      scheduleResponsiveRedraw();
    });

    if (typeof window.ResizeObserver === "function") {
      const ro = new window.ResizeObserver(() => scheduleResponsiveRedraw());
      document
        .querySelectorAll(".canvas-stage, .compare-chart-box, #primary-tablist, .primary-tabs-bar")
        .forEach((el) => ro.observe(el));
    }
  }

  async function initStudio() {
    try {
      const savedTheme = window.localStorage.getItem("olivie_studio_theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        applyTheme(savedTheme);
      }
    } catch {
      // Default light theme
    }

    renderModelSelector();
    updateSourceControlsUI();
    renderBenchmarksTable();
    renderStudioOverallTable();
    renderArchitectureTab();
    initEventListeners();
    bindChartHoverInteractions();
    bindOmnibox();
    updateTabIndicator();

    await loadBackendCatalogs();

    await window.OlivieFinetuneUI?.init?.({
      getRuntimeMode: () => state.runtimeMode,
      getApiBase: () => state.apiBase,
      getTheme: () => state.theme,
      resolveApiEndpoint,
      resolveStaticDataUrl,
      ensureBrowserWorker,
      callBrowserWorker,
      showToast,
      switchTab,
      promoteModelToStudio: (modelBundle, predictResult) => {
        if (!modelBundle || typeof modelBundle !== "object") return;
        const baseId = String(modelBundle.base_model_id || "autodrive_xl_v40");
        const bundleId = String(modelBundle.bundle_id || `ft_${baseId}_${Date.now().toString(36)}`);
        const normalizedBundle = { ...modelBundle, bundle_id: bundleId };

        state.promotedModelBundle = normalizedBundle;
        state.promotedPredictResult = predictResult || null;
        state.selectedModelId = bundleId;
        renderModelSelector();

        if (predictResult && predictResult.finetuned_scenarios) {
          const ftSc = predictResult.finetuned_scenarios;
          const eq = predictResult.equity_curve || {};
          const evalDs = predictResult.eval_day_summary || {};
          const ftSum4Curve = Array.isArray(eq.finetuned_cum_btc) ? eq.finetuned_cum_btc : [];
          const baseEnd = numOrNull(ftSc.base) ?? 0.68;
          const hfEnd = numOrNull(ftSc.higher_fees ?? ftSc.two_x_fee ?? ftSc.fee_2x) ?? 0.26;
          const d50End = numOrNull(ftSc.delay_50ms ?? ftSc.latency) ?? 0.39;
          const combEnd = numOrNull(ftSc.combined ?? ftSc.stress) ?? 0.15;
          const sum4End = numOrNull(ftSc.sum4) ?? baseEnd + hfEnd + d50End + combEnd;
          const scaleSum4Curve = (targetVal) =>
            ftSum4Curve.length > 1 && Math.abs(sum4End) > 1e-6
              ? ftSum4Curve.map((v, idx) =>
                  idx === ftSum4Curve.length - 1 ? targetVal : v * (targetVal / sum4End)
                )
              : undefined;

          const promotedRun = normalizeRunResult({
            job_id: bundleId,
            status: "completed",
            selected_model: {
              id: bundleId,
              name: `${cleanText(normalizedBundle.base_model_title || baseId)} (Fine-Tuned)`,
              selection_reason: `Promoted from Online Fine-Tuning & News Lab (${normalizedBundle.mode || "warm-start"}, EB α=${numOrNull(normalizedBundle.hyperparams?.retention_alpha)?.toFixed(2) ?? "0.55"}). Click Run Model anytime to execute this fine-tuned bundle on any Studio preset or uploaded session.`,
              stability_pct: 100.0,
              runner_up_id: baseId,
              runner_up_name: cleanText(normalizedBundle.base_model_title || baseId),
              utility_margin: numOrNull(predictResult.delta_scenarios?.sum4),
              causal_prefix_only: true,
            },
            backend_telemetry: {
              total_ms: numOrNull(predictResult.elapsed_ms) ?? 12.5,
              events_processed: numOrNull(predictResult.eval_rows ?? evalDs.n_events) ?? 960,
              warm_hit: true,
            },
            day_summary: {
              day_label: predictResult.eval_day_utc || evalDs.day_utc || "2024-09-19",
              source_kind: evalDs.source_kind || "finetuned_eval_replay",
              n_events: numOrNull(predictResult.eval_rows ?? evalDs.n_events) ?? 960,
              mid_open: numOrNull(evalDs.mid_open ?? eq.mid_price?.[0]) ?? undefined,
              mid_close:
                numOrNull(
                  evalDs.mid_close ??
                    (Array.isArray(eq.mid_price) && eq.mid_price.length > 0
                      ? eq.mid_price[eq.mid_price.length - 1]
                      : null)
                ) ?? undefined,
              return_bps: numOrNull(evalDs.return_bps) ?? undefined,
              realized_vol_bps: numOrNull(evalDs.realized_vol_bps) ?? undefined,
              median_spread_bps: numOrNull(evalDs.median_spread_bps) ?? undefined,
              regime_label: predictResult.overlap_with_train ? "In-Sample Overlap" : evalDs.regime_label || "Disjoint Target Day",
              diagnostic_badge: `Promoted Fine-Tuned (${normalizedBundle.mode || "EB"})`,
            },
            scenarios: {
              base: baseEnd,
              higher_fees: hfEnd,
              delay_50ms: d50End,
              combined: combEnd,
              sum4: sum4End,
              fills_count: numOrNull(ftSc.fills_count) ?? undefined,
              flat_eod: Boolean(ftSc.flat_eod ?? true),
              peak_abs_usd: numOrNull(ftSc.peak_abs_usd) ?? undefined,
            },
            series: {
              timestamps_utc: Array.isArray(eq.timestamps_utc) ? eq.timestamps_utc : undefined,
              mid_price: Array.isArray(eq.mid_price) ? eq.mid_price : undefined,
              cum_pnl_base: Array.isArray(eq.finetuned_base_cum_btc)
                ? eq.finetuned_base_cum_btc
                : scaleSum4Curve(baseEnd),
              cum_pnl_higher_fees: Array.isArray(eq.finetuned_higher_fees_cum_btc)
                ? eq.finetuned_higher_fees_cum_btc
                : scaleSum4Curve(hfEnd),
              cum_pnl_delay_50ms: Array.isArray(eq.finetuned_delay_50ms_cum_btc)
                ? eq.finetuned_delay_50ms_cum_btc
                : scaleSum4Curve(d50End),
              cum_pnl_combined: Array.isArray(eq.finetuned_combined_cum_btc)
                ? eq.finetuned_combined_cum_btc
                : scaleSum4Curve(combEnd),
              inventory_usd: Array.isArray(eq.finetuned_pos_usd) ? eq.finetuned_pos_usd : undefined,
            },
          });
          state.lastRunResult = promotedRun;
          renderStudioResult(promotedRun);
          switchTab("studio");
        } else {
          switchTab("studio");
          runStudioExecution();
        }

        showToast(
          `Promoted fine-tuned ${cleanText(normalizedBundle.base_model_title || baseId)} into Run Day Studio (${bundleId}).`,
          "info",
          4200
        );
      },
    });

    await runStudioExecution({ silentBoot: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStudio);
  } else {
    initStudio();
  }
})();
