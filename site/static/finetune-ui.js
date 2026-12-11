/**
 * Olivie Quantitative Studio v3.2.0 — Online Fine-Tuning & Multimodal News Lab Controller
 *
 * Coordinates all 4 synchronous online adaptation modes (`#panel-finetune`):
 *   1. `1_single_day`:      Single-day warm-started LOB fine-tuning (70/10/20 chronological split + EB shrinkage)
 *   2. `2_multi_day`:       Multi-day chronological LOB adaptation (earlier days for fitting, final day for selection)
 *   3. `3_single_day_news`: Same-day LOB + news link harvesting + Domain-24 & N6 FiLM shock-gate encoding
 *   4. `4_multi_day_news`:  Multi-day LOB + multi-day news gathering, Hawkes narrative carry & Macro-Mood-96
 *
 * Transports:
 *   - Connected Local Server (`tradingOlivie serve`): `/api/finetune/{base-models,news-extract,run-sync,predict-sync,colab-notebook}`
 *   - Zero-Install Browser Engine (`engine-worker.js`): `{list_finetune_bases,extract_news_sync,finetune_sync,predict_finetuned_sync,export_colab_notebook,import_ready_model}`
 */

(() => {
  "use strict";

  const DOMAIN24_DIMS = [
    "newspapers_press",
    "central_banks",
    "banks_credit",
    "politics_regulation",
    "geopolitics",
    "financial_crisis",
    "nature_energy_crisis",
    "technology_updates",
    "top_companies",
    "crypto_ecosystem",
    "cat_sec_etf",
    "cat_fed_macro",
    "cat_exchange_microstructure",
    "cat_onchain_miner",
    "cat_geopolitical",
    "cred_tier1_official_wire",
    "cred_tier2_specialist_desk",
    "cred_tier3_intl_press",
    "cred_tier4_syndicated_web",
    "signed_macro_polarity",
    "rate_surprise_norm",
    "volatility_shock_energy",
    "etf_liquidity_impulse",
    "regulatory_stress_impulse",
  ];

  // ---------------------------------------------------------------------------
  // 7 Pretrained Olivie Champion Base Models Catalog (Hydrated from API/Worker)
  // ---------------------------------------------------------------------------
  const DEFAULT_BASE_MODELS = [
    {
      model_id: "n6_film_news_de",
      title: "1-Day LOB + Homog DE + N6 FiLM News",
      family: "lob_de_news_fusion",
      supports_news: true,
      supports_multiday: true,
      default_lambda: 5.0,
      studio_model_id: "autodrive_xl_v40",
      theta0: [0.30, 0.26, 0.19, 0.17, 0.27, 0.15, 0.29, 0.24, 0.16, 0.13],
    },
    {
      model_id: "autodrive_xl_v40",
      title: "Adaptive Execution XL (v40)",
      family: "autodrive_ftl",
      supports_news: true,
      supports_multiday: true,
      default_lambda: 6.0,
      studio_model_id: "autodrive_xl_v40",
      theta0: [0.34, 0.28, 0.21, 0.19, 0.31, 0.16, 0.12, 0.10, 0.18, 0.14],
    },
    {
      model_id: "mm96_mood_dp_de",
      title: "Multi-Day MM96 + Mood + Bellman DP",
      family: "multimodal_dp",
      supports_news: true,
      supports_multiday: true,
      default_lambda: 4.5,
      studio_model_id: "autodrive_xl_v40",
      theta0: [0.28, 0.24, 0.22, 0.18, 0.33, 0.17, 0.26, 0.22, 0.15, 0.18],
    },
    {
      model_id: "resattn_mm_dp_de",
      title: "ResAttnHomog Multimodal + Bellman DP",
      family: "res_attn_multimodal",
      supports_news: true,
      supports_multiday: true,
      default_lambda: 5.5,
      studio_model_id: "autodrive_xl_v40",
      theta0: [0.31, 0.25, 0.20, 0.16, 0.29, 0.14, 0.27, 0.20, 0.17, 0.15],
    },
    {
      model_id: "lob_homog_de_dv",
      title: "Deep LOB + Homogeneous DE (Dual-Venue)",
      family: "differential_equations",
      supports_news: false,
      supports_multiday: true,
      default_lambda: 7.0,
      studio_model_id: "lob_homog_de_1d",
      theta0: [0.36, 0.30, 0.24, 0.20, 0.34, 0.18, 0.0, 0.0, 0.21, 0.16],
    },
    {
      model_id: "multiday_lob_ts28",
      title: "Multi-Day LOB + DE + TS28",
      family: "multiday_lob",
      supports_news: false,
      supports_multiday: true,
      default_lambda: 5.0,
      studio_model_id: "selector_v2_online",
      theta0: [0.32, 0.27, 0.23, 0.22, 0.35, 0.21, 0.0, 0.0, 0.19, 0.17],
    },
    {
      model_id: "autodrive_l_v40",
      title: "Adaptive Execution L (v40 Fast)",
      family: "autodrive_ftl",
      supports_news: true,
      supports_multiday: true,
      default_lambda: 6.5,
      studio_model_id: "autodrive_l_v40",
      theta0: [0.33, 0.27, 0.20, 0.18, 0.29, 0.15, 0.10, 0.08, 0.17, 0.13],
    },
  ];

  const MODE_SPECS = {
    "1_single_day": {
      shortBadge: "Mode 1 · 1-Day LOB",
      isMultiDay: false,
      usesNews: false,
      splitRule: "70% Fit · 10% Purge · 20% Val",
      dropHeadline: 'Drop single market day file here, or <span class="link-accent">browse local disk</span>',
      dropSub: "Mode 1 active: warm-started 1-day LOB adaptation with 70/10/20 chronological split & Empirical-Bayes L2 shrinkage",
      countHint: "1 Day (.txt.gz / .npz)",
    },
    "2_multi_day": {
      shortBadge: "Mode 2 · Multi-Day LOB",
      isMultiDay: true,
      usesNews: false,
      splitRule: "Earlier days fit · Final day selection",
      dropHeadline: 'Drop 2+ market day files here, or <span class="link-accent">browse local disk</span>',
      dropSub: "Mode 2 active: chronological multi-day LOB adaptation sorted strictly by UTC date (final-day selection)",
      countHint: "2+ Chronological Days",
    },
    "3_single_day_news": {
      shortBadge: "Mode 3 · 1-Day + News",
      isMultiDay: false,
      usesNews: true,
      splitRule: "70% Fit · 10% Purge · 20% Val + Causal News",
      dropHeadline: 'Drop single market day file here, or <span class="link-accent">browse local disk</span>',
      dropSub: "Mode 3 active: same-day LOB + causal news link extraction (receipt <= as_of) + Domain-24 & N6 FiLM γ/β encoding",
      countHint: "1 Day + Same-Day News",
    },
    "4_multi_day_news": {
      shortBadge: "Mode 4 · Multi-Day + Hawkes",
      isMultiDay: true,
      usesNews: true,
      splitRule: "Day 1 → Day K + Hawkes Carry",
      dropHeadline: 'Drop multiple market day files here, or <span class="link-accent">browse local disk</span>',
      dropSub: "Mode 4 active: multi-day LOB + cross-day news harvesting, exponential Hawkes narrative carry & Macro-Mood-96 fusion",
      countHint: "2+ Days + Cross-Day News",
    },
  };

  const PRESET_DAYS_META = {
    preset_1day_fit: [
      {
        day_utc: "2024-09-17",
        filename: "bitmex_XBTUSD_20240917_fomc_eve.npz",
        regime: "Macro Event Trend",
      },
    ],
    preset_3day_pack: [
      {
        day_utc: "2024-09-16",
        filename: "bitmex_XBTUSD_20240916_calm_tight.npz",
        regime: "Calm Tight-Tick",
      },
      {
        day_utc: "2024-09-17",
        filename: "bitmex_XBTUSD_20240917_fomc_macro.npz",
        regime: "FOMC Macro Catalyst",
      },
      {
        day_utc: "2024-09-18",
        filename: "bitmex_XBTUSD_20240918_post_fomc_vol.npz",
        regime: "Post-FOMC High-Vol Reversion",
      },
    ],
  };

  const CUSTOM_NEWS_SAMPLES = {
    sec_etf:
      '{"url": "https://www.sec.gov/edgar/searchedgar/companysearch", "published_utc": "2024-09-17T13:15:00Z", "receipt_utc": "2024-09-17T13:15:04Z", "publisher": "U.S. SEC EDGAR", "category": "SEC / ETF", "title": "Form 19b-4 spot Bitcoin ETF options listing liquidity & surveillance update filed on EDGAR"}',
    fed_fomc:
      '{"url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20240918a.htm", "published_utc": "2024-09-18T18:00:00Z", "receipt_utc": "2024-09-18T18:00:02Z", "publisher": "Federal Reserve Board", "category": "Fed / Macro", "title": "Federal Reserve issues FOMC statement lowering target federal funds rate range by 50 basis points"}',
    post_close_test:
      '{"url": "https://www.reuters.com/markets/currencies/", "published_utc": "2024-09-17T23:58:40Z", "receipt_utc": "2024-09-18T00:04:12Z", "day_utc": "2024-09-17", "publisher": "Reuters Markets", "category": "Late Settlement", "title": "After-hours Asian derivatives funding wrap arriving after 23:59:59 UTC session close (quarantined by causal gate)"}',
  };

  // ---------------------------------------------------------------------------
  // Module State
  // ---------------------------------------------------------------------------
  const ftState = {
    bridge: null,
    initialized: false,
    hasBootstrappedRun: false,
    runtimeMode: null,
    apiBase: null,
    mode: "3_single_day_news",
    baseModels: [...DEFAULT_BASE_MODELS],
    baseModelId: "auto",
    comparisonModelId: "autodrive_xl_v40",
    initialization: "prior",
    trainingBudgetMs: 120_000,
    scratchRun: null,
    shrinkageLambda: 5.0,
    userTouchedLambda: false,
    computeTarget: "browser_worker",
    trainPreset: "preset_1day_fit",
    trainFiles: [], // Array<{ file: File, filename: string, size: number, day_utc: string }>
    evalPreset: "preset_eval_unseen_day",
    evalFile: null,
    fetchLiveNews: false,
    isRunningFinetune: false,
    fitRevision: 0,
    predictionRevision: 0,
    rerunRequested: false,
    isExtractingNews: false,
    lastNewsResult: null,
    lastFinetuneResult: null,
    trainingLoss: null,
    activeModelBundle: null,
    lastPredictResult: null,
  };

  // ---------------------------------------------------------------------------
  // Formatting & Sanitization Utilities
  // ---------------------------------------------------------------------------
  function num(v, fallback = 0) {
    if (v === null || v === undefined || v === "") return fallback;
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  function fmtSigned(v, digits = 4) {
    const n = Number(v);
    if (!Number.isFinite(n)) return "—";
    return `${n > 0 ? "+" : ""}${n.toFixed(digits)}`;
  }

  function fmtBytes(bytes) {
    const n = num(bytes, 0);
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  function esc(raw) {
    return String(raw ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeHttpUrl(rawUrl, fallbackDomain = "www.sec.gov") {
    const s = String(rawUrl ?? "").trim();
    try {
      const parsed = new URL(s);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch {
      // Fall back to safe HTTPS origin below
    }
    const cleanDom = String(fallbackDomain || "www.sec.gov").replace(/[^a-z0-9.-]/gi, "") || "www.sec.gov";
    return `https://${cleanDom}/`;
  }

  function extractDomain(urlStr, fallback = "archive.org") {
    try {
      const u = new URL(urlStr);
      return u.hostname.replace(/^www\./i, "");
    } catch {
      return fallback;
    }
  }

  function inferDayUtcFromFilename(filename) {
    const s = String(filename || "");
    const mIso = s.match(/((?:19|20)\d{2})-(\d{2})-(\d{2})/);
    if (mIso) return `${mIso[1]}-${mIso[2]}-${mIso[3]}`;
    const m8 = s.match(/((?:19|20)\d{2})(\d{2})(\d{2})/);
    if (m8) return `${m8[1]}-${m8[2]}-${m8[3]}`;
    return ""; // An embedded UTC date can be resolved after opening the tape.
  }

  function sortTrainFilesChronologically(items) {
    return [...items].sort((a, b) => {
      if (a.day_utc !== b.day_utc) return a.day_utc.localeCompare(b.day_utc);
      return a.filename.localeCompare(b.filename);
    });
  }

  function getActiveBaseModel() {
    return (
      ftState.baseModels.find((m) => m.model_id === (ftState.baseModelId === "auto" ? ftState.activeModelBundle?.base_model_id : ftState.baseModelId)) ||
      ftState.baseModels[0] ||
      DEFAULT_BASE_MODELS[0]
    );
  }

  function getActiveDaysMeta() {
    if (ftState.trainFiles.length > 0) {
      return ftState.trainFiles.map((item) => ({
        day_utc: item.day_utc,
        filename: item.filename,
        size_bytes: item.size,
        regime: "Uploaded Tape",
      }));
    }
    const presetKey = MODE_SPECS[ftState.mode]?.isMultiDay ? "preset_3day_pack" : ftState.trainPreset;
    return PRESET_DAYS_META[presetKey] || PRESET_DAYS_META.preset_1day_fit;
  }

  async function buildFilesPayload(fileItems) {
    const out = [];
    for (const item of fileItems) {
      const buf = await item.file.arrayBuffer();
      out.push({
        filename: item.filename,
        name: item.filename,
        size: item.size,
        day_utc: item.day_utc,
        buffer: buf,
      });
    }
    return out;
  }

  // ---------------------------------------------------------------------------
  // Only a real worker or server response can supply a fit, prediction or validated bundle.
  async function callLabWorker(command, payload, onProgress) {
    const bridge = ftState.bridge;
    if (!bridge) throw new Error("The Lab engine is unavailable. Reload Studio or connect the local server.");
    await bridge.ensureBrowserWorker();
    return bridge.callBrowserWorker(command, payload, onProgress);
  }

  function applyPresetsMetadata(rawPresets) {
    if (!Array.isArray(rawPresets) || rawPresets.length === 0) return;
    rawPresets.forEach((p) => {
      const pid = String(p?.id || p?.preset_id || "");
      const daysUtc = Array.isArray(p?.days_utc) ? p.days_utc.map(String).filter(Boolean) : [];
      if (!pid || !daysUtc.length) return;
      if (pid === "preset_1day_fit" || pid === "preset_3day_pack") {
        const prev = PRESET_DAYS_META[pid] || [];
        PRESET_DAYS_META[pid] = daysUtc.map((dUtc) => {
          const matchPrev = prev.find((x) => x.day_utc === dUtc);
          if (matchPrev) return matchPrev;
          return {
            day_utc: dUtc,
            filename: `bitmex_XBTUSD_${dUtc.replace(/-/g, "")}_session.npz`,
            regime: String(p.title || "Preset Session"),
          };
        });
      }
      if (pid === "preset_1day_fit" && daysUtc[0]) {
        const btn1d = document.getElementById("ft-preset-1day-btn");
        if (btn1d) btn1d.textContent = `Load 1-Day Sample (${daysUtc[0]})`;
        const ovBtn = document.getElementById("ft-test-overlap-btn");
        if (ovBtn) ovBtn.textContent = `Test Overlap Guard (${daysUtc[0]})`;
      }
      if (pid === "preset_eval_unseen_day" && daysUtc[0]) {
        const holdBtn = document.getElementById("ft-load-holdout-btn");
        if (holdBtn) holdBtn.textContent = `Load Disjoint Holdout Day (${daysUtc[0]})`;
      }
    });
    renderModesAndDropzoneUI();
  }

  async function loadBaseModelsCatalog() {
    const b = ftState.bridge;
    if (!b) return;

    if (b.getRuntimeMode() === "server") {
      try {
        const resp = await fetch(b.resolveApiEndpoint("/api/finetune/base-models"), { cache: "no-store" });
        if (resp.ok) {
          const data = await resp.json();
          if (Array.isArray(data?.presets)) applyPresetsMetadata(data.presets);
          const list = data?.base_models || data?.models;
          if (Array.isArray(list) && list.length > 0) {
            applyBaseModelsList(list);
            return;
          }
        }
      } catch {
        // Fall through to worker
      }
    }

    try {
      await b.ensureBrowserWorker();
      const res = await b.callBrowserWorker("list_finetune_bases", {});
      if (Array.isArray(res?.presets)) applyPresetsMetadata(res.presets);
      const list = res?.base_models || res?.models || (Array.isArray(res) ? res : null);
      if (Array.isArray(list) && list.length > 0) {
        applyBaseModelsList(list);
      }
    } catch {
      // Keep DEFAULT_BASE_MODELS with zero 404 network probes
    }
  }

  function syncLambdaUI(rawVal, { markTouched = false } = {}) {
    const clamped = Math.max(0.5, Math.min(250, num(rawVal, 5.0)));
    if (clamped !== ftState.shrinkageLambda && markTouched) invalidateFit();
    ftState.shrinkageLambda = clamped;
    if (markTouched) {
      ftState.userTouchedLambda = true;
    }
    const lamSlider = document.getElementById("finetune-lambda-slider");
    const lamInput = document.getElementById("finetune-lambda-input");
    const disp = document.getElementById("finetune-lambda-display");
    if (lamSlider) lamSlider.value = String(Math.min(200, Math.max(0.5, clamped)));
    if (lamInput) lamInput.value = clamped.toFixed(1);
    if (disp) disp.textContent = `λ = ${clamped.toFixed(1)}`;
  }

  function applyBaseModelsList(rawList) {
    ftState.baseModels = rawList.map((m, idx) => {
      const def = DEFAULT_BASE_MODELS.find((d) => d.model_id === (m.model_id || m.id)) || DEFAULT_BASE_MODELS[idx % DEFAULT_BASE_MODELS.length];
      const rawTheta = Array.isArray(m.theta0)
        ? m.theta0
        : Array.isArray(m.theta_0)
          ? m.theta_0
          : def.theta0;
      return {
        ...def,
        ...m,
        model_id: String(m.model_id || m.id || def.model_id),
        title: String(m.title || m.name || def.title),
        family: String(m.family || def.family),
        pretrained_sha256: String(m.pretrained_sha256 || m.sha256 || ""),
        supports_news: Boolean(m.supports_news ?? def.supports_news),
        supports_multiday: Boolean(m.supports_multiday ?? def.supports_multiday),
        default_lambda: num(m.default_lambda, def.default_lambda),
        theta0: Array.isArray(rawTheta) && rawTheta.length === 10 ? rawTheta.map((x) => num(x, 0)) : def.theta0.slice(),
      };
    });
    if (ftState.baseModelId !== "auto" && !ftState.baseModels.some((m) => m.model_id === ftState.baseModelId)) {
      ftState.baseModelId = ftState.baseModels[0].model_id;
      ftState.userTouchedLambda = false;
    }
    if (!ftState.userTouchedLambda) {
      const active = getActiveBaseModel();
      if (active?.default_lambda) {
        syncLambdaUI(active.default_lambda, { markTouched: false });
      }
    }
    renderBaseModelSelector();
  }

  async function dispatchNewsExtraction() {
    const b = ftState.bridge;
    const customNewsText = document.getElementById("finetune-custom-news-input")?.value?.trim() || "";
    const daysMeta = getActiveDaysMeta();
    const activePreset = MODE_SPECS[ftState.mode]?.isMultiDay ? "preset_3day_pack" : ftState.trainPreset;

    if (b && b.getRuntimeMode() === "server") {
      try {
        let reqInit;
        if (ftState.trainFiles.length > 0) {
          const fd = new FormData();
          ftState.trainFiles.forEach((it) => fd.append("files", it.file, it.filename));
          fd.append("mode", ftState.mode);
          fd.append("custom_news_text", customNewsText);
          fd.append("fetch_live", String(ftState.fetchLiveNews));
          reqInit = { method: "POST", body: fd };
        } else {
          reqInit = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              mode: ftState.mode,
              preset: activePreset,
              days_meta: daysMeta,
              custom_news_text: customNewsText,
              fetch_live: ftState.fetchLiveNews,
            }),
          };
        }
        const resp = await fetch(b.resolveApiEndpoint("/api/finetune/news-extract"), reqInit);
        if (resp.ok) {
          return await resp.json();
        }
        if (resp.status !== 404) {
          const errJson = await resp.json().catch(() => ({}));
          throw new Error(errJson.error || errJson.detail || `HTTP ${resp.status}`);
        }
      } catch (err) {
        if (!/Failed to fetch|NetworkError|404/i.test(String(err))) throw err;
      }
    }

    const filesPayload = ftState.trainFiles.length > 0 ? await buildFilesPayload(ftState.trainFiles) : [];
    return await callLabWorker("extract_news_sync", {
      mode: ftState.mode,
      preset: ftState.trainFiles.length > 0 ? null : activePreset,
      files_payload: filesPayload,
      days_meta: daysMeta,
      custom_news_text: customNewsText,
      fetch_live: ftState.fetchLiveNews,
    });
  }

  async function dispatchFinetuneRun(onProgress, scratchRun) {
    const b = ftState.bridge;
    const lambda = ftState.baseModelId === "auto" && !ftState.userTouchedLambda ? null : ftState.shrinkageLambda;
    const customNewsText = document.getElementById("finetune-custom-news-input")?.value?.trim() || "";
    const activePreset = MODE_SPECS[ftState.mode]?.isMultiDay ? "preset_3day_pack" : ftState.trainPreset;

    if (!scratchRun && b && b.getRuntimeMode() === "server") {
      try {
        onProgress?.({ pct: 24, stage: "server_dispatch", detail: "Running warm-started fine-tuning on local Python server..." });
        let reqInit;
        if (ftState.trainFiles.length > 0) {
          const fd = new FormData();
          ftState.trainFiles.forEach((it) => fd.append("files", it.file, it.filename));
          fd.append("mode", ftState.mode);
          fd.append("base_model_id", ftState.baseModelId);
          fd.append("compute_target", ftState.computeTarget);
          if (lambda !== null) fd.append("shrinkage_lambda", String(lambda));
          fd.append("custom_news_text", customNewsText);
          fd.append("fetch_live", String(ftState.fetchLiveNews));
          reqInit = { method: "POST", body: fd };
        } else {
          reqInit = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              mode: ftState.mode,
              base_model_id: ftState.baseModelId,
              compute_target: ftState.computeTarget,
              shrinkage_lambda: lambda,
              preset: activePreset,
              days_meta: getActiveDaysMeta(),
              custom_news_text: customNewsText,
              fetch_live: ftState.fetchLiveNews,
            }),
          };
        }
        const resp = await fetch(b.resolveApiEndpoint("/api/finetune/run-sync"), reqInit);
        if (resp.ok) {
          return await resp.json();
        }
        if (resp.status !== 404) {
          const errJson = await resp.json().catch(() => ({}));
          throw new Error(errJson.error || errJson.detail || `HTTP ${resp.status}`);
        }
      } catch (err) {
        if (!/Failed to fetch|NetworkError|404/i.test(String(err))) throw err;
      }
    }

    const filesPayload = ftState.trainFiles.length > 0 ? await buildFilesPayload(ftState.trainFiles) : [];
    const payload = {
      mode: ftState.mode,
      base_model_id: ftState.baseModelId,
      compute_target: ftState.computeTarget,
      shrinkage_lambda: lambda,
      preset: ftState.trainFiles.length > 0 ? null : activePreset,
      files_payload: filesPayload,
      days_meta: getActiveDaysMeta(),
      custom_news_text: customNewsText,
      fetch_live: ftState.fetchLiveNews,
    };
    const progress = (stageMsg) => onProgress?.({
      pct: num(stageMsg.pct, num(stageMsg.step_index, 2) * 20),
      stage: stageMsg.stage || "finetune",
      detail: stageMsg.detail || stageMsg.message || "Adapting parameters on purged chronological split...",
      elapsedMs: stageMsg.training_elapsed_ms ?? null,
      lossCheckpoint: stageMsg.loss_checkpoint,
    });
    if (!scratchRun) return await callLabWorker("finetune_sync", payload, progress);

    await b.ensureBrowserWorker();
    if (scratchRun.stopped) return null;
    scratchRun.dispatched = true;
    return await b.callBrowserWorker("finetune_scratch", {
      ...payload,
      compute_target: "browser_worker",
      scratch_run_id: scratchRun.id,
      training_budget_ms: scratchRun.budgetMs,
    }, progress);
  }

  async function dispatchTargetPrediction() {
    const b = ftState.bridge;
    const bundle = ftState.activeModelBundle;
    if (!bundle) {
      throw new Error("Run synchronous fine-tuning or import a ready .olivie.json model first.");
    }
    const customNewsText = document.getElementById("finetune-custom-news-input")?.value?.trim() || "";

    if (b && b.getRuntimeMode() === "server" && bundle.fit_work?.initialization !== "zero") {
      try {
        let reqInit;
        if (ftState.evalFile) {
          const fd = new FormData();
          fd.append("eval_file", ftState.evalFile, ftState.evalFile.name);
          fd.append("file", ftState.evalFile, ftState.evalFile.name);
          fd.append("model_bundle", JSON.stringify(bundle));
          fd.append("custom_news_text", customNewsText);
          reqInit = { method: "POST", body: fd };
        } else {
          reqInit = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              model_bundle: bundle,
              eval_preset: ftState.evalPreset,
              custom_news_text: customNewsText,
            }),
          };
        }
        const resp = await fetch(b.resolveApiEndpoint("/api/finetune/predict-sync"), reqInit);
        if (resp.ok) {
          return await resp.json();
        }
        if (resp.status !== 404) {
          const errJson = await resp.json().catch(() => ({}));
          throw new Error(errJson.error || errJson.detail || `HTTP ${resp.status}`);
        }
      } catch (err) {
        if (!/Failed to fetch|NetworkError|404/i.test(String(err))) throw err;
      }
    }

    let evalPayload = null;
    if (ftState.evalFile) {
      const buf = await ftState.evalFile.arrayBuffer();
      evalPayload = {
        filename: ftState.evalFile.name,
        name: ftState.evalFile.name,
        size: ftState.evalFile.size,
        day_utc: inferDayUtcFromFilename(ftState.evalFile.name, 4),
        buffer: buf,
      };
    }

    return await callLabWorker("predict_finetuned_sync", {
      model_bundle: bundle,
      eval_preset: evalPayload ? null : ftState.evalPreset,
      eval_file_payload: evalPayload,
      custom_news_text: customNewsText,
    });
  }

  // ---------------------------------------------------------------------------
  // UI Renderers: Modes, Dropzones, Base Models, News, Convergence, & A/B Eval
  // ---------------------------------------------------------------------------
  function labText(en, ru) {
    return window.OlivieI18n?.locale === "ru" ? ru : en;
  }

  function renderModesAndDropzoneUI() {
    const spec = MODE_SPECS[ftState.mode] || MODE_SPECS["3_single_day_news"];
    const scratch = ftState.initialization === "zero";

    const select = document.getElementById("finetune-mode-select");
    if (select) {
      select.value = ftState.mode;
      for (const option of select.options) option.disabled = scratch && MODE_SPECS[option.value].usesNews;
    }
    const description = document.getElementById("ft-mode-description");
    if (description) description.textContent = spec.isMultiDay
      ? labText("Fit on earlier dates. The final training date is used for selection.", "Обучение идёт на ранних датах. Последняя дата набора отводится для отбора.")
      : labText("Fit on the opening part of the recording. A gap separates training from the final selection window.", "Обучение идёт на начальном участке записи. От заключительного отрезка для отбора его отделяет временной разрыв.");
    const pill = document.getElementById("finetune-active-mode-pill");
    if (pill) pill.textContent = spec.shortBadge;

    const splitLbl = document.getElementById("finetune-split-rule-label");
    if (splitLbl) splitLbl.textContent = spec.splitRule;

    const dropHeadline = document.getElementById("finetune-dropzone-headline");
    if (dropHeadline) dropHeadline.innerHTML = spec.dropHeadline;

    const dropSub = document.getElementById("finetune-dropzone-subtitle");
    if (dropSub) dropSub.textContent = scratch ? "Train on market features. A later window selects the checkpoint." : spec.dropSub;

    const countHint = document.getElementById("finetune-dropzone-count-hint");
    if (countHint) countHint.textContent = spec.countHint;

    // Highlight News Lab Card in Modes 3 & 4
    const newsCard = document.getElementById("finetune-news-lab-card");
    const newsBadge = document.getElementById("ft-news-mode-status-badge");
    if (newsCard) {
      newsCard.hidden = !spec.usesNews;
      newsCard.classList.toggle("is-news-active", spec.usesNews);
    }
    if (newsBadge) {
      newsBadge.textContent = spec.usesNews
        ? `Active in ${spec.shortBadge} · Feeding FiLM / Hawkes`
        : "Optional in LOB Mode · 1-Click Inspect Ready";
      newsBadge.className = `tonal-badge ${spec.usesNews ? "badge-blue" : "badge-neutral"}`;
    }

    // Train Dropzone filled vs empty state
    const dz = document.getElementById("finetune-train-dropzone");
    const emptyEl = document.getElementById("finetune-train-dropzone-empty");
    const selEl = document.getElementById("finetune-train-dropzone-selected");
    const srcBadge = document.getElementById("finetune-train-source-badge");
    const btn1d = document.getElementById("ft-preset-1day-btn");
    const btn3d = document.getElementById("ft-preset-3day-btn");

    if (ftState.trainFiles.length > 0) {
      if (dz) dz.classList.add("is-filled");
      if (emptyEl) emptyEl.hidden = true;
      if (selEl) selEl.hidden = false;
      const totalBytes = ftState.trainFiles.reduce((acc, f) => acc + f.size, 0);
      const sumEl = document.getElementById("finetune-train-selected-summary");
      const bytesEl = document.getElementById("finetune-train-selected-bytes");
      if (sumEl) {
        sumEl.translate = ftState.trainFiles.length !== 1;
        sumEl.textContent =
          ftState.trainFiles.length === 1
            ? ftState.trainFiles[0].filename
            : `${ftState.trainFiles.length} chronological day files (${ftState.trainFiles[0].day_utc} → ${ftState.trainFiles[ftState.trainFiles.length - 1].day_utc})`;
      }
      if (bytesEl) bytesEl.textContent = `${fmtBytes(totalBytes)} total`;
      if (srcBadge) {
        srcBadge.textContent = `${ftState.trainFiles.length} Uploaded Day${ftState.trainFiles.length > 1 ? "s" : ""}`;
        srcBadge.classList.add("is-file");
      }
      btn1d?.classList.remove("is-selected-preset");
      btn3d?.classList.remove("is-selected-preset");
    } else {
      if (dz) dz.classList.remove("is-filled");
      if (emptyEl) emptyEl.hidden = false;
      if (selEl) selEl.hidden = true;
      const effPreset = spec.isMultiDay ? "preset_3day_pack" : ftState.trainPreset;
      if (srcBadge) {
        srcBadge.textContent = effPreset === "preset_3day_pack" ? "Synthetic 3-Day Pack" : "Synthetic 1-Day Preset";
        srcBadge.classList.remove("is-file");
      }
      btn1d?.classList.toggle("is-selected-preset", effPreset === "preset_1day_fit");
      btn3d?.classList.toggle("is-selected-preset", effPreset === "preset_3day_pack");
    }

    renderDaySequenceChips();
  }

  function renderDaySequenceChips() {
    const rail = document.getElementById("finetune-day-chips-rail");
    if (!rail) return;
    const days = getActiveDaysMeta();
    const isUploaded = ftState.trainFiles.length > 0;

    rail.innerHTML = days
      .map((d, idx) => {
        const arrow = idx < days.length - 1 ? '<span class="ft-day-chip-arrow" aria-hidden="true">→</span>' : "";
        const removeBtn = isUploaded
          ? `<button type="button" class="ft-day-chip-remove" data-remove-idx="${idx}" aria-label="Remove ${esc(d.filename)}" title="Remove day file">×</button>`
          : "";
        return `
          <div class="ft-day-chip">
            <span class="ft-day-chip-idx">Day ${idx + 1}</span>
            <div class="ft-day-chip-meta">
              <span class="ft-day-chip-date">${esc(d.day_utc || "Date from tape")}</span>
              <span class="ft-day-chip-name" translate="${isUploaded ? "no" : "yes"}" title="${esc(d.filename)}">${esc(isUploaded ? d.filename : "Generated sample")}${isUploaded ? " · " + fmtBytes(d.size_bytes) : ""}</span>
            </div>
            ${removeBtn}
          </div>
          ${arrow}
        `;
      })
      .join("");

    rail.querySelectorAll("[data-remove-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.removeIdx);
        invalidateFit();
        ftState.trainFiles.splice(idx, 1);
        renderModesAndDropzoneUI();
      });
    });
  }

  function renderBaseModelSelector() {
    const sel = document.getElementById("finetune-base-model-select");
    if (sel) {
      const auto = ftState.initialization === "prior" ? '<option value="auto">Automatic · compare eligible priors</option>' : "";
      sel.innerHTML = auto + ftState.baseModels
        .map(
          (m) =>
            `<option value="${esc(m.model_id)}" ${m.model_id === ftState.baseModelId ? "selected" : ""}>${esc(m.title)} (${esc(m.model_id)})</option>`
        )
        .join("");
      sel.value = ftState.baseModelId;
    }
    updateBaseModelMetadataUI();
  }

  function updateBaseModelMetadataUI() {
    const auto = ftState.baseModelId === "auto";
    const ready = auto && ftState.activeModelBundle;
    const meta = document.getElementById("finetune-base-meta-strip");
    if (meta) meta.hidden = auto && !ready;
    renderPriorReceipt();
    const m = getActiveBaseModel();
    const shaEl = document.getElementById("ft-base-sha256");
    const parEl = document.getElementById("ft-base-params");
    const famEl = document.getElementById("ft-base-family");
    const modEl = document.getElementById("ft-base-modalities");

    const shaShort = String(m.pretrained_sha256 || "").slice(0, 14);
    if (shaEl) {
      shaEl.textContent = shaShort ? `Catalog ID: ${shaShort}…` : "Catalog loading";
      shaEl.title = `Family catalog reference: ${m.pretrained_sha256}`;
    }
    if (parEl) parEl.textContent = "10 adapter coefficients in prior";
    if (famEl) famEl.textContent = m.family || "Olivie Pretrained";
    if (modEl) {
      modEl.textContent = m.supports_news ? "LOB + News FiLM/Mood" : "Market LOB Only";
    }
  }

  function currentPriorReceipt() {
    // Older bundles omit this optional receipt. Imported metadata is separate from the weight checksum.
    const bundle = ftState.activeModelBundle, receipt = bundle?.prior_selection;
    if (!receipt || receipt.winner !== bundle.base_model_id || receipt.criterion !== "net_sum4_btc" ||
        !Array.isArray(receipt.ranked) || !receipt.ranked.length || receipt.ranked[0]?.id !== receipt.winner ||
        !receipt.ranked.every(r => r && typeof r.id === "string" && Number.isFinite(r.score) && Number.isInteger(r.rank)) ||
        !Array.isArray(receipt.excluded) || !receipt.excluded.every(r => r && typeof r.id === "string") ||
        !Number.isInteger(receipt.start_row) || !Number.isInteger(receipt.end_row) || receipt.end_row <= receipt.start_row ||
        !bundle.train_days_utc?.includes(receipt.day_utc)) return null;
    return receipt;
  }

  function renderPriorReceipt() {
    const receipt = currentPriorReceipt();
    const rule = document.getElementById("ft-prior-rule");
    if (rule) rule.textContent = ftState.initialization === "zero"
      ? labText("The chosen family is a comparison only. Training starts with six zero weights.", "Выбранная модель служит для сравнения. В начале обучения все шесть весов равны нулю.")
      : ftState.baseModelId === "auto" || receipt
        ? labText("Replay each compatible adapter prior on the selection window. The highest combined net BTC across four independent accounts wins. Equal scores use model ID order.", "На отрезке отбора сравниваются все совместимые начальные адаптеры. Выигрывает модель с наибольшей суммарной чистой прибылью в BTC по четырём независимым счетам. При равенстве выбирается первая модель по идентификатору.")
        : labText("This family supplies the adapter’s initial coefficients.", "Коэффициенты выбранного семейства задают начальные веса адаптера.");
    const details = document.getElementById("ft-prior-receipt");
    if (!details) return;
    details.hidden = !receipt;
    const box = document.getElementById("ft-prior-ranked");
    if (!receipt) { box.replaceChildren(); return; }
    const summary = details.querySelector("summary");
    summary.textContent = labText("Selected prior", "Выбранная начальная модель") + " · " + receipt.winner;
    const title = id => ftState.baseModels.find(m => m.model_id === id)?.title || id;
    const excluded = (receipt.excluded || []).map(row => esc(title(row.id))).join(", ");
    const ranked = Array.isArray(receipt.ranked) ? receipt.ranked : [];
    const line = (a, b) => labText(a,b);
    box.innerHTML = `<p><strong>${esc(title(receipt.winner))}</strong> · ${esc(receipt.day_utc)} · ${Number(receipt.end_row) - Number(receipt.start_row)} ${line("selection snapshots", "снимков стакана на отрезке отбора")}</p>
      <table class="m3-data-table ft-selection-table"><thead><tr><th>${line("Rank","Место")}</th><th>${line("Starting prior","Начальная модель")}</th><th class="num-th">${line("4-scenario total (BTC)","Итог по 4 сценариям (BTC)")}</th></tr></thead>
      <tbody>${ranked.map(row => `<tr><td>${esc(row.rank)}</td><td>${esc(title(row.id))}</td><td class="num-td mono">${fmtSigned(row.score,6)}</td></tr>`).join("")}</tbody></table>
      ${excluded ? `<p>${line("Outside the mode’s input requirements","Несовместимы с входными данными режима")}: ${excluded}.</p>` : ""}`;
  }

  function renderComputeTargetsUI() {
    document.querySelectorAll("#finetune-compute-targets .ft-compute-pill").forEach((btn) => {
      const active = btn.dataset.computeTarget === ftState.computeTarget;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });
    const rtPill = document.getElementById("ft-runtime-pill");
    if (rtPill) {
      const srvOnline = ftState.initialization === "prior" && ftState.bridge?.getRuntimeMode?.() === "server";
      rtPill.textContent = ftState.lastFinetuneResult?.runtime_label ||
        (srvOnline ? "Local server" : "Browser worker · CPU");
    }
  }

  function renderTrainingSetupUI() {
    const scratch = ftState.initialization === "zero";
    const fields = {
      "ft-family-label": scratch ? "Comparison family" : "Starting family prior",
      "ft-model-setup-description": scratch
        ? "The browser learns order-book signal weights from zero. The selected family provides a comparison replay."
        : "Ridge regression starts from the selected family’s signal coefficients.",
      "finetune-safety-pill": scratch ? "Zero Initialization · Chronological Split" : "Zero-Pickle · Empirical-Bayes Shrinkage",
      "run-finetune-btn-label": scratch
        ? ftState.isRunningFinetune ? "Training from scratch…" : "Train from scratch"
        : ftState.isRunningFinetune ? "Fine-Tuning Synchronously..." : "Run Synchronous Fine-Tuning",
    };
    for (const [id, value] of Object.entries(fields)) {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    }
    const scratchOptions = document.getElementById("ft-scratch-options");
    if (scratchOptions) scratchOptions.hidden = !scratch;
    document.querySelectorAll("[data-ft-initialization]").forEach((button) => {
      const active = button.dataset.ftInitialization === ftState.initialization;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-ft-prior-only]").forEach((element) => { element.hidden = scratch; });
    if (scratch) document.getElementById("finetune-cli-panel").hidden = true;
    const runButton = document.getElementById("run-finetune-btn");
    if (runButton) runButton.disabled = ftState.isRunningFinetune;
    const run = ftState.scratchRun;
    const stopButton = document.getElementById("stop-finetune-btn");
    if (stopButton) stopButton.hidden = !run || run.stopped || run.finished;
    renderComputeTargetsUI();
  }

  function elapsedLabel(ms) {
    if (ms < 1000) return `${ms.toFixed(1)} ms`;
    const seconds = Math.floor(ms / 1000);
    return seconds < 60 ? `${seconds} s` : `${Math.floor(seconds / 60)} min ${seconds % 60} s`;
  }

  function setFinetuneProgress(pct, kind, message, elapsedMs = null) {
    const badge = document.getElementById("ft-exec-badge");
    const msgEl = document.getElementById("ft-exec-message");
    const fill = document.getElementById("ft-progress-fill");
    const elPill = document.getElementById("ft-elapsed-pill");

    if (badge && badge.dataset.status !== kind) {
      badge.dataset.status = kind;
      badge.className = `exec-state-badge is-${kind === "running" ? "running" : kind === "error" ? "error" : "complete"}`;
      badge.textContent = kind === "running" ? "Training" : kind === "error" ? "Error" :
        kind === "idle" ? "Ready" : kind === "stopped" ? "Stopped" : "Complete";
    }
    if (msgEl && message) msgEl.textContent = message;
    const percent = Math.max(0, Math.min(100, Math.round(num(pct, 0))));
    if (fill) fill.style.width = `${percent}%`;
    document.getElementById("ft-fit-progress").setAttribute("aria-valuenow", String(percent));
    if (elPill) elPill.textContent = elapsedMs === null ? "—" : elapsedLabel(elapsedMs);
  }

  function normalizeMoodValue(v) {
    const n = num(v, 0);
    if (Math.abs(n) > 2.0) {
      return Math.max(-1.0, Math.min(1.0, (n - 50.0) / 50.0));
    }
    return Math.max(-1.0, Math.min(1.0, n));
  }

  // ---------------------------------------------------------------------------
  // Render Section 4: News Extraction & Olivie Multimodal Encoders
  // ---------------------------------------------------------------------------
  function renderNewsResult(rawNews) {
    if (!rawNews || typeof rawNews !== "object") return;
    ftState.lastNewsResult = rawNews;

    const days = Array.isArray(rawNews.days_analyzed) ? rawNews.days_analyzed : [];
    const articles = Array.isArray(rawNews.articles) ? rawNews.articles : [];

    // 1. Per-Day Encoder Summary Strip
    const strip = document.getElementById("finetune-news-days-strip");
    if (strip) {
      strip.innerHTML = days
        .map((d) => {
          const sent = num(d.mean_sentiment, 0);
          const moodVal = normalizeMoodValue(d.mood_index);
          const sentCls = sent > 0.03 ? "cell-pos" : sent < -0.03 ? "cell-neg" : "";
          const topDims = Array.isArray(d.domain24_top_dims) ? d.domain24_top_dims.slice(0, 3) : [];
          return `
            <article class="ft-day-news-card">
              <div class="ft-day-news-top">
                <strong class="mono">${esc(d.day_utc || "Date from tape")}</strong>
                <span class="tonal-badge badge-pos mono">${num(d.causal_count, 0)} / ${num(d.article_count, 0)} Causal</span>
              </div>
              <div class="ft-day-news-grid">
                <div class="ft-day-news-kv">
                  <span>Mean Sentiment</span>
                  <strong class="${sentCls}">${fmtSigned(sent, 3)}</strong>
                </div>
                <div class="ft-day-news-kv">
                  <span>Max Shock σ</span>
                  <strong>${num(d.max_shock_sigma, 0).toFixed(2)}σ</strong>
                </div>
                <div class="ft-day-news-kv">
                  <span>Macro-Mood-96</span>
                  <strong>${fmtSigned(moodVal, 3)}</strong>
                </div>
                <div class="ft-day-news-kv">
                  <span>N6 FiLM γ</span>
                  <strong>${num(d.film_gamma, 1).toFixed(3)}×</strong>
                </div>
                <div class="ft-day-news-kv">
                  <span>N6 FiLM β</span>
                  <strong>${fmtSigned(num(d.film_beta, 0), 3)}</strong>
                </div>
                <div class="ft-day-news-kv">
                  <span>Hawkes Carry</span>
                  <strong>${num(d.hawkes_carry, 0).toFixed(3)}</strong>
                </div>
              </div>
              <div class="ft-domain-tags">
                <span class="prov-tag is-shipped">${esc(d.dominant_narrative || "Microstructure Aligned")}</span>
                ${topDims.map((dim) => `<span class="prov-tag mono">${esc(dim)}</span>`).join("")}
              </div>
            </article>
          `;
        })
        .join("");
    }

    // 3. Live Gathered & Processed News Links Ledger
    const countBadge = document.getElementById("finetune-news-count-badge");
    const causalTotal = articles.filter((a) => a.causal_status !== "post_close_excluded").length;
    if (countBadge) {
      countBadge.textContent = `${articles.length} gathered (${causalTotal} causal)`;
    }

    const tbody = document.getElementById("finetune-news-links-tbody");
    if (tbody) {
      tbody.innerHTML = articles
        .map((a) => {
          const safeHref = sanitizeHttpUrl(a.url, a.source_domain);
          const domain = a.source_domain || extractDomain(safeHref, "sec.gov");
          const isExcluded = a.causal_status === "post_close_excluded";
          const isPreOpen = a.causal_status === "pre_open_carry";
          const sent = num(a.sentiment_score, 0);
          const shock = num(a.shock_sigma, 0);
          const shockPct = Math.min(100, Math.max(8, (shock / 3.2) * 100));
          const shockColor = shock >= 2.1 ? "var(--warn-ink)" : "var(--accent-blue)";
          const source = {
            curated_historical_archive: ["Curated example", "Пример из подборки"],
            custom_user_input: ["User input", "Пользовательские данные"],
            live_feed: ["Live source", "Оперативный источник"],
            live_rss_feed: ["Live RSS", "Новостная RSS-лента"],
          }[a.source_origin] || ["Source type unavailable", "Тип источника неизвестен"];
          const timing = {
            illustrative: ["Illustrative times", "Иллюстративное время"],
            supplied: ["Supplied times", "Время из записи"],
            adjusted: ["Receipt corrected to publication", "Получение приведено ко времени публикации"],
            estimated: ["Times partly estimated", "Время частично оценено"],
            probe: ["Probe time", "Время запроса"],
          }[a.timing_basis] || ["Timing basis unavailable", "Происхождение времени неизвестно"];
          const utc = (iso) => typeof iso === "string" && Number.isFinite(Date.parse(iso))
            ? `<time datetime="${esc(iso)}" translate="no">${esc(new Date(iso).toISOString().replace("T"," ").replace(/\.000Z$/, "").replace(/Z$/, ""))}</time>` : "—";

          return `
            <tr>
              <td>
                <div class="news-headline-cell">
                  <a
                    href="${esc(safeHref)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="news-article-link"
                  >
                    <span data-news-headline>${esc(a.title || "Market News Item")}</span>
                    <span class="news-ext-icon" aria-hidden="true">↗</span>
                  </a>
                  <div class="news-meta-line">
                    <span class="news-domain-pill" translate="no">${esc(domain)}</span>
                    <span class="news-cat-pill">${labText(...source)}</span>
                    <span class="ft-small-muted" translate="no">${esc(a.publisher || "")}</span>
                  </div>
                </div>
              </td>
              <td class="mono"><span class="prov-tag mono">${esc(a.day_utc || "—")}</span></td>
              <td class="mono">
                <div class="ft-news-time"><span>${labText("Published","Опубликовано")}</span>${utc(a.published_utc)}</div>
                <div class="ft-news-time"><span>${labText("Available","Доступно")}</span>${utc(a.receipt_utc)}</div>
                <div class="ft-small-muted">${labText(...timing)}${Number.isFinite(a.latency_sec) ? " · +" + a.latency_sec + labText(" s"," с") : ""}</div>
              </td>
              <td>
                ${
                  isExcluded
                    ? '<span class="causal-status-pill is-excluded" title="receipt_utc > exchange session close: excluded from intraday features">Post-Close Excluded</span>'
                    : `<span class="causal-status-pill is-causal" title="receipt_utc <= exchange as_of clock">${isPreOpen ? labText("Before open", "До открытия") : labText("In session", "Во время сессии")}</span>`
                }
              </td>
              <td class="num-td">
                <div class="shock-meter-cell">
                  <span class="${sent >= 0 ? "cell-pos" : "cell-neg"}">${fmtSigned(sent, 2)} · ${shock.toFixed(2)}σ</span>
                  <div class="shock-bar-track">
                    <div class="shock-bar-fill" style="width:${shockPct.toFixed(0)}%; background:${shockColor};"></div>
                  </div>
                </div>
              </td>
              <td class="num-td mono">
                <div>‖z‖ ${num(a.encoder_norm, 1.0).toFixed(2)}</div>
                <div class="ft-small-muted">γ=${num(a.film_gamma, 1.0).toFixed(2)} · β=${fmtSigned(num(a.film_beta, 0), 2)}</div>
              </td>
            </tr>
          `;
        })
        .join("") || `<tr><td colspan="6">${labText("No articles for the selected dates.", "На выбранные даты сообщений нет.")}</td></tr>`;
    }
  }

  function renderFinetuneResult(res) {
    if (!res || typeof res !== "object") return;
    ftState.lastFinetuneResult = res;
    if (res.model_bundle && typeof res.model_bundle === "object") {
      ftState.activeModelBundle = res.model_bundle;
      setModelActions(true);
      if (ftState.baseModelId === "auto" && !ftState.userTouchedLambda) syncLambdaUI(res.training_metrics.shrinkage_lambda);
      updateBaseModelMetadataUI();
    }

    if (res.news_result && typeof res.news_result === "object") {
      renderNewsResult(res.news_result);
    }

    const bundle = ftState.activeModelBundle || {};
    const work = res.fit_work;
    const setTxt = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    document.getElementById("ft-run-receipt").hidden = !work && !bundle.weights_sha256;
    setTxt("ft-bundle-sha-badge", bundle.weights_sha256 ? `Weights SHA: ${bundle.weights_sha256.slice(0, 12)}…` : "");
    setTxt("ft-active-bundle-badge", work?.outcome || "Fit completed");
    setTxt("ft-runtime-pill", res.runtime_label || "Engine reported no runtime");
    if (work) {
      setTxt("ft-fit-work", `${work.data_source} · ${work.input_snapshots.toLocaleString()} primary snapshots, ${work.retained_snapshots.toLocaleString()} retained · ${work.fit_rows.toLocaleString()} fit rows, ${work.selection_rows.toLocaleString()} selection rows · ${work.active_coefficients} coefficients · ${work.solver}, ${work.fit_passes} fit pass${work.fit_passes === 1 ? "" : "es"} · ${res.elapsed_ms} ms in engine`);
    }

    // CLI commands update
    if (res.native_cli_commands) {
      if (res.native_cli_commands.linux) setTxt("ft-cli-linux-code", res.native_cli_commands.linux);
      if (res.native_cli_commands.macos) setTxt("ft-cli-macos-code", res.native_cli_commands.macos);
    }

    ftState.trainingLoss = res.training_metrics?.training_loss || null;
    renderTrainingLoss();
  }

  function renderTrainingLoss() {
    const panel = document.getElementById("ft-training-loss");
    const report = ftState.trainingLoss;
    const points = report?.points;
    // Legacy/imported models can lack the original fit history.
    panel.hidden = !Array.isArray(points) || !points.length ||
      !["closed_form_ridge", "scratch_huber_l2", "warm_huber_irls"].includes(report.kind) ||
      !points.every((p, i) => p && Number.isFinite(p.loss) && Number.isSafeInteger(p.step) &&
        (i === 0 ? p.step === 0 : p.step > points[i - 1].step));
    if (panel.hidden) return;
    const closedForm = report.kind === "closed_form_ridge";
    const scratch = report.kind === "scratch_huber_l2";
    const locale = labText("en-US", "ru-RU");
    const lossNumber = new Intl.NumberFormat(locale, {maximumSignificantDigits: 5});
    const steps = new Intl.NumberFormat(locale);
    const first = points[0], last = points[points.length - 1];
    const axis = scratch ? labText("Optimizer update", "Шаг оптимизатора") : labText("Solver iteration", "Итерация решателя");
    const title = labText("Training loss", "Потери при обучении");
    document.getElementById("ft-loss-title").textContent = title;
    document.getElementById("ft-loss-description").textContent = closedForm
      ? labText("Ridge regression solves for the coefficients once. The loss is half the mean squared prediction error plus a penalty for moving away from the prior. Both values are measured before blend selection.",
          "Гребневая регрессия находит коэффициенты за одно решение системы. Потери равны половине средней квадратичной ошибки прогноза плюс штраф за отклонение от исходных коэффициентов. Оба значения измерены до подбора смеси с исходной моделью.")
      : scratch
        ? labText("The target is the 90-second mid-price move in basis points. Each checkpoint measures mean Huber loss on the training rows (6 bp cutoff), plus a penalty on the six signal weights. Lower is better.",
            "Модель прогнозирует изменение средней цены между лучшими заявками за 90 секунд в базисных пунктах. В каждой контрольной точке измеряются средние потери Хьюбера на обучающих строках (порог 6 б. п.) плюс штраф за величину шести весов. Чем меньше значение, тем лучше.")
        : labText("Each iteration measures Huber loss on the scaled training targets, plus the penalty for moving away from the starting coefficients.",
            "На каждой итерации измеряются потери Хьюбера по масштабированным целевым значениям и штраф за отклонение от исходных коэффициентов.");
    const values = document.getElementById("ft-loss-values");
    values.replaceChildren();
    const metric = (label, formatted) => {
      const group = document.createElement("div");
      const term = document.createElement("dt");
      const value = document.createElement("dd");
      term.textContent = label;
      value.textContent = formatted;
      group.append(term, value);
      values.append(group);
    };
    metric(closedForm ? labText("Starting prior", "Исходная модель") : labText("Initial loss", "Начальные потери"), lossNumber.format(first.loss));
    if (last.step > 0) {
      metric(closedForm ? labText("Fitted coefficients", "После подгонки") : labText("Latest loss", "Последние потери"), lossNumber.format(last.loss));
    }
    if (!closedForm) metric(axis, steps.format(last.step));
    const selected = document.getElementById("ft-loss-selected");
    selected.hidden = !scratch || !Number.isSafeInteger(report.selected_step);
    if (!selected.hidden) {
      const step = steps.format(report.selected_step);
      selected.textContent = labText(
        `Update ${step} had the lowest prediction loss on the later selection window. Its weights were kept.`,
        `На последующем отрезке отбора наименьшая ошибка прогноза получена на шаге ${step}. Сохранены веса этого шага.`);
    }
    const chart = document.getElementById("ft-loss-chart");
    chart.hidden = closedForm || points.length < 2;
    if (chart.hidden) return;
    const losses = points.map(p => p.loss);
    const low = Math.min(...losses), high = Math.max(...losses);
    const y = loss => high === low ? 50 : 96 - 92 * (loss - low) / (high - low);
    const path = points.map((p, i) => `${i ? "L" : "M"}${(1000 * p.step / last.step).toFixed(2)} ${y(p.loss).toFixed(2)}`).join(" ");
    document.getElementById("ft-loss-line").setAttribute("d", path);
    document.getElementById("ft-loss-high").textContent = lossNumber.format(high);
    document.getElementById("ft-loss-low").textContent = low === high ? "" : lossNumber.format(low);
    chart.classList.toggle("is-constant", low === high);
    document.getElementById("ft-loss-axis").textContent = axis;
    document.getElementById("ft-loss-last-step").textContent = steps.format(last.step);
    const description = labText(
      `Training loss from ${lossNumber.format(first.loss)} to ${lossNumber.format(last.loss)} across ${steps.format(last.step)} ${scratch ? "optimizer updates" : "solver iterations"}.`,
      `Потери при обучении изменились с ${lossNumber.format(first.loss)} до ${lossNumber.format(last.loss)}. ${scratch ? "Шагов оптимизатора" : "Итераций решателя"} — ${steps.format(last.step)}.`);
    document.getElementById("ft-loss-plot").setAttribute("aria-label", description);
  }

  // ---------------------------------------------------------------------------
  // Render Section 6: Target Evaluation Day Upload & Side-by-Side Prediction
  // ---------------------------------------------------------------------------
  function updateEvalDropzoneUI() {
    const dz = document.getElementById("finetune-eval-dropzone");
    const emptyEl = document.getElementById("finetune-eval-dropzone-empty");
    const selEl = document.getElementById("finetune-eval-dropzone-selected");
    const holdBtn = document.getElementById("ft-load-holdout-btn");
    const ovBtn = document.getElementById("ft-test-overlap-btn");

    if (ftState.evalFile) {
      if (dz) dz.classList.add("is-filled");
      if (emptyEl) emptyEl.hidden = true;
      if (selEl) selEl.hidden = false;
      const nameEl = document.getElementById("finetune-eval-file-name");
      const sizeEl = document.getElementById("finetune-eval-file-size");
      if (nameEl) nameEl.textContent = ftState.evalFile.name;
      if (sizeEl) sizeEl.textContent = fmtBytes(ftState.evalFile.size);
      holdBtn?.classList.remove("is-selected-preset");
      ovBtn?.classList.remove("is-selected-preset");
    } else {
      if (dz) dz.classList.remove("is-filled");
      if (emptyEl) emptyEl.hidden = false;
      if (selEl) selEl.hidden = true;
      holdBtn?.classList.toggle("is-selected-preset", ftState.evalPreset === "preset_eval_unseen_day");
      ovBtn?.classList.toggle("is-selected-preset", ftState.evalPreset === "preset_1day_fit");
    }
  }

  function normalizeScenarioDict(raw) {
    const r = raw && typeof raw === "object" ? raw : {};
    const base = num(r.base ?? r.Base, 0);
    const fee2x = num(r.higher_fees ?? r.two_x_fee ?? r.fee_2x ?? r["2x_fee"], 0);
    const latency = num(r.delay_50ms ?? r.latency ?? r.longer_delay, 0);
    const stress = num(r.combined ?? r.stress ?? r.combined_stress, 0);
    const sum4 = num(r.sum4 ?? r.Sum4, base + fee2x + latency + stress);
    return { base, stress, fee2x, latency, sum4 };
  }

  function renderPredictResult(res) {
    if (!res || typeof res !== "object") return;
    ftState.lastPredictResult = res;

    const overlap = Boolean(res.overlap_with_train);
    const earlier = res.evaluation_relation === "earlier";
    const later = res.evaluation_relation === "later";
    const badge = document.getElementById("finetune-disjoint-badge");
    const banner = document.getElementById("finetune-overlap-banner");
    const metaEl = document.getElementById("finetune-eval-session-meta");

    if (badge) {
      badge.textContent = overlap ? "Training or selection date" : earlier ? "Target predates fit completion" : later ? "Later target date" : "Date relation unavailable";
      badge.className = `tonal-badge ${later ? "badge-pos" : "badge-warn"}`;
    }
    if (banner) {
      if (earlier) {
        banner.hidden = false;
        banner.textContent = "The adapter used observations later than this target. This is a retrospective comparison.";
      } else if (overlap) {
        banner.hidden = false;
        banner.textContent =
          res.overlap_warning ||
          `⚠ Overlap Warning: Target evaluation day ${res.eval_day_utc} overlaps with training cohort — treat scores as in-sample diagnostic only.`;
      } else {
        banner.hidden = true;
        banner.textContent = "";
      }
    }
    if (metaEl) {
      metaEl.textContent = `Target Day: ${res.eval_day_utc || "unknown"} (${res.eval_filename || "holdout"}) · ${Math.round(num(res.eval_rows, 0)).toLocaleString("en-US")} events · ${num(res.elapsed_ms, 0).toFixed(1)} ms`;
    }

    const pre = normalizeScenarioDict(res.pretrained_scenarios);
    const ft = normalizeScenarioDict(res.finetuned_scenarios);
    const dlt = res.delta_scenarios
      ? normalizeScenarioDict(res.delta_scenarios)
      : {
          base: ft.base - pre.base,
          stress: ft.stress - pre.stress,
          fee2x: ft.fee2x - pre.fee2x,
          latency: ft.latency - pre.latency,
          sum4: ft.sum4 - pre.sum4,
        };

    const tbody = document.getElementById("finetune-predict-tbody");
    if (tbody) {
      const cellDelta = (v) => `<td class="num-td mono ${v > 0 ? "cell-pos" : v < 0 ? "cell-neg" : ""}">${fmtSigned(v, 4)}</td>`;
      tbody.innerHTML = `
        <tr>
          <td><strong>Pretrained Base</strong> <span class="prov-tag mono">${esc(ftState.activeModelBundle?.base_model_id || ftState.baseModelId)}</span></td>
          <td class="num-td mono">${fmtSigned(pre.base, 4)}</td>
          <td class="num-td mono">${fmtSigned(pre.stress, 4)}</td>
          <td class="num-td mono">${fmtSigned(pre.fee2x, 4)}</td>
          <td class="num-td mono">${fmtSigned(pre.latency, 4)}</td>
          <td class="num-td mono"><strong>${fmtSigned(pre.sum4, 4)}</strong></td>
        </tr>
        <tr class="${ft.sum4 >= pre.sum4 ? "is-finetuned-winner" : ""}">
          <td><strong>Selected adapter</strong> <span class="prov-tag is-1day">Fitted blend</span></td>
          <td class="num-td mono">${fmtSigned(ft.base, 4)}</td>
          <td class="num-td mono">${fmtSigned(ft.stress, 4)}</td>
          <td class="num-td mono">${fmtSigned(ft.fee2x, 4)}</td>
          <td class="num-td mono">${fmtSigned(ft.latency, 4)}</td>
          <td class="num-td mono"><span class="pnl-badge ${ft.sum4 >= 0 ? "is-pos" : "is-neg"}">${fmtSigned(ft.sum4, 4)}</span></td>
        </tr>
        <tr>
          <td><strong>Δ Improvement</strong> <span class="ft-small-muted">(Fine-Tuned − Base)</span></td>
          ${cellDelta(dlt.base)}
          ${cellDelta(dlt.stress)}
          ${cellDelta(dlt.fee2x)}
          ${cellDelta(dlt.latency)}
          ${cellDelta(dlt.sum4)}
        </tr>
      `;
    }

    renderEquityCurveSvg(res.equity_curve || {});
  }

  function renderEquityCurveSvg(curve) {
    const svg = document.getElementById("finetune-equity-curve-svg");
    const values = document.getElementById("ft-chart-values");
    if (!svg || !values) return;
    const scenario = document.getElementById("ft-chart-scenario").value;
    const suffix = scenario === "sum4" ? "cum_btc" : scenario + "_cum_btc";
    const prior = curve["pretrained_" + suffix], fitted = curve["finetuned_" + suffix];
    const title = labText("Cumulative target-day profit and loss in BTC", "Накопленная прибыль или убыток за целевой день, BTC");
    values.replaceChildren();
    if (!Array.isArray(prior) || !Array.isArray(fitted) || prior.length < 2 || prior.length !== fitted.length ||
        !prior.every(Number.isFinite) || !fitted.every(Number.isFinite)) {
      const empty = labText("Run a target replay to see the recorded PnL path.", "Запустите воспроизведение целевого дня, чтобы увидеть динамику прибыли и убытка.");
      svg.innerHTML = `<title id="ft-pnl-title">${title}</title><desc id="ft-pnl-desc">${empty}</desc>`;
      values.textContent = empty;
      return;
    }
    const last = fitted.length - 1;
    const ts = curve.timestamps_utc || [];
    // Engine clocks report UTC time-of-day. Only draw on elapsed time if the complete axis is usable.
    const seconds = ts.map(raw => {
      const match = /(?:^|T)(\d{2}):(\d{2}):(\d{2}(?:\.\d+)?)(?:Z|$)/.exec(String(raw));
      return match ? +match[1] * 3600 + +match[2] * 60 + +match[3] : NaN;
    });
    const timed = seconds.length === fitted.length && seconds[last] > seconds[0] &&
      seconds.every((sec, i) => Number.isFinite(sec) && (!i || sec >= seconds[i - 1]));
    const scale = i => timed ? (seconds[i] - seconds[0]) / (seconds[last] - seconds[0]) : i / last;
    const tick = i => timed ? ts[i].replace(/^.*T/, "").replace(/Z$/, "") : String(i + 1);
    const left = 86, right = 736, top = 17, bottom = 186;
    const min = Math.min(0,...prior,...fitted), max = Math.max(0,...prior,...fitted);
    const pad = (max - min || 0.000001) * 0.10;
    const low = min - pad, high = max + pad;
    const x = i => left + scale(i) * (right - left);
    const y = v => bottom - (v - low) * (bottom - top) / (high - low);
    const points = series => series.map((v,i) => `${x(i).toFixed(2)},${y(v).toFixed(2)}`).join(" ");
    const precision = Math.min(6,Math.max(2,1 - Math.floor(Math.log10(high - low))));
    const f = value => new Intl.NumberFormat(window.OlivieI18n?.locale === "ru" ? "ru" : "en", {
      minimumFractionDigits: precision, maximumFractionDigits: precision, signDisplay: "exceptZero"
    }).format(value);
    const names = [
      labText("Starting prior","Начальная модель"),
      labText("Fitted model","Модель после обучения"),
      labText("Difference","Разница"),
    ];
    values.innerHTML = [prior[last],fitted[last],fitted[last] - prior[last]].map((v,i) =>
      `<span class="ft-pnl-value ft-pnl-${i}"><span>${names[i]}</span><strong>${f(v)} BTC</strong></span>`).join("");
    const axis = timed ? "UTC" : labText("Sample","Отсчёт");
    const description = `${names[0]} ${f(prior[last])} BTC · ${names[1]} ${f(fitted[last])} BTC · ${axis} ${tick(0)} – ${tick(last)}`;
    const grid = [low, (low + high) / 2, high].map(val =>
      `<line class="ft-pnl-grid" x1="${left}" x2="${right}" y1="${y(val)}" y2="${y(val)}"/><text class="ft-pnl-tick" x="${left-10}" y="${y(val)+4}" text-anchor="end">${f(val)}</text>`).join("");
    const ticks = [0,Math.floor(last / 2),last].filter((i,j) => !j || scale(i) > .12 && (i === last || scale(i) < .88));
    svg.innerHTML = `<title id="ft-pnl-title">${title}</title><desc id="ft-pnl-desc">${esc(description)}</desc>
      ${grid}<line class="ft-pnl-zero" x1="${left}" x2="${right}" y1="${y(0)}" y2="${y(0)}"/>
      <polyline class="ft-pnl-fitted" points="${points(fitted)}"/><polyline class="ft-pnl-prior" points="${points(prior)}"/>
      <circle cx="${right}" cy="${y(fitted[last])}" r="3.7" fill="var(--accent-blue)"/>
      ${ticks.map(i => `<text class="ft-pnl-tick" x="${x(i)}" y="211" text-anchor="${i===0?"start":i===last?"end":"middle"}">${esc(tick(i))}${i===last?" "+axis:""}</text>`).join("")}`;
  }

  // ---------------------------------------------------------------------------
  // User Actions: Run Fine-Tune, News Extract, Colab, CLI, Export/Import, Eval
  // ---------------------------------------------------------------------------
  function setModelActions(ready) {
    for (const id of ["export-ready-model-btn", "promote-finetuned-studio-btn", "run-finetune-predict-btn"]) {
      const button = document.getElementById(id);
      if (button) button.disabled = !ready;
    }
  }

  function clearPrediction() {
    ftState.predictionRevision++;
    ftState.lastPredictResult = null;
    for (const id of ["finetune-predict-tbody", "finetune-eval-session-meta", "finetune-equity-curve-svg"]) {
      document.getElementById(id)?.replaceChildren();
    }
    renderEquityCurveSvg({});
    const badge = document.getElementById("finetune-disjoint-badge");
    if (badge) {
      badge.className = "tonal-badge badge-neutral";
      badge.textContent = "Awaiting target evaluation";
    }
    const banner = document.getElementById("finetune-overlap-banner");
    if (banner) banner.hidden = true;
  }

  function invalidateFit({keepLoss = false} = {}) {
    const run = ftState.scratchRun;
    if (run && !run.stopped && !run.finished) {
      run.stopped = true;
      if (run.dispatched) {
        ftState.bridge.callBrowserWorker("cancel_finetune_scratch", { scratch_run_id: run.id }).catch(() => {});
      }
      const stop = document.getElementById("stop-finetune-btn");
      if (stop) stop.hidden = true;
    }
    ftState.fitRevision++;
    ftState.activeModelBundle = null;
    ftState.lastFinetuneResult = null;
    ftState.lastNewsResult = null;
    window.OlivieOptimizerUI?.setLabComparison?.(null);
    for (const id of ["finetune-news-days-strip", "finetune-news-count-badge", "finetune-news-links-tbody"]) document.getElementById(id)?.replaceChildren();
    updateBaseModelMetadataUI();
    setModelActions(false);
    clearPrediction();
    document.getElementById("ft-active-bundle-badge").textContent = "—";
    document.getElementById("ft-fit-work").textContent = "";
    document.getElementById("ft-bundle-sha-badge").textContent = "";
    document.getElementById("ft-run-receipt").hidden = true;
    if (!keepLoss) ftState.trainingLoss = null;
    renderTrainingLoss();
    if (!keepLoss) setFinetuneProgress(0, "idle", "Ready to fit the selected inputs.");
  }

  async function runFinetune({ silent = false, explicit = false } = {}) {
    invalidateFit();
    const scratch = ftState.initialization === "zero";
    if (scratch && !explicit) return;
    if (ftState.isRunningFinetune) {
      ftState.rerunRequested = true;
      return;
    }
    const revision = ftState.fitRevision;
    const started = performance.now();
    const scratchRun = scratch ? { id: `scratch_${revision}`, budgetMs: ftState.trainingBudgetMs } : null;
    ftState.scratchRun = scratchRun;
    ftState.isRunningFinetune = true;

    const operation = scratch ? "Scratch training" : "Fine-tuning";
    renderTrainingSetupUI();
    setFinetuneProgress(scratch ? 0 : 3, "running", scratch ? "Preparing chronological windows for scratch training…" :
      `Starting ${MODE_SPECS[ftState.mode]?.shortBadge || ftState.mode} warm-start optimization...`);

    try {
      const res = await dispatchFinetuneRun((p) => {
        if (revision !== ftState.fitRevision) return;
        if (scratch && p.lossCheckpoint) {
          if (!ftState.trainingLoss) ftState.trainingLoss = {kind: "scratch_huber_l2", points: []};
          ftState.trainingLoss.points.push(p.lossCheckpoint);
          renderTrainingLoss();
        }
        if (scratchRun && p.elapsedMs !== null) scratchRun.elapsedMs = p.elapsedMs;
        const progress = scratchRun ? 100 * (scratchRun.elapsedMs || 0) / scratchRun.budgetMs : p.pct;
        setFinetuneProgress(progress, "running", p.detail, scratchRun?.elapsedMs ?? p.elapsedMs);
      }, scratchRun);
      if (revision !== ftState.fitRevision) return;
      if (!res?.model_bundle?.weights_sha256 || !res?.fit_work) throw new Error("The engine did not return a fit receipt. Reload Studio and update the connected server.");
      renderFinetuneResult(res);
      if (scratchRun) {
        scratchRun.finished = true;
        renderTrainingSetupUI();
      }
      setFinetuneProgress(
        100,
        "complete",
        scratch ? "Scratch training finished." :
          `${res.fit_work.outcome} · ${res.base_model_title || ftState.baseModelId} · Selection Δ ${fmtSigned(res.training_metrics?.val_improvement_btc, 4)} BTC`,
        performance.now() - started
      );
      await runTargetPrediction({ silent: true });
      if (!silent) {
        ftState.bridge?.showToast?.(
          scratch ? "Scratch training finished." :
            `${operation} complete · Selection Δ ${fmtSigned(res.training_metrics?.val_improvement_btc, 4)} BTC.`,
          "info",
          4200
        );
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (revision !== ftState.fitRevision) return;
      const current = document.getElementById("ft-fit-progress").getAttribute("aria-valuenow");
      setFinetuneProgress(Number(current), "error", `${operation} failed · ${msg}`, scratchRun?.elapsedMs ?? null);
      if (!silent) ftState.bridge?.showToast?.(`${operation} error · ${msg}`, "error", 5600);
    } finally {
      ftState.isRunningFinetune = false;
      ftState.scratchRun = null;
      renderTrainingSetupUI();
      if (ftState.rerunRequested) {
        ftState.rerunRequested = false;
        await runFinetune({ silent });
      }
    }
  }

  async function extractNewsNow({ silent = false } = {}) {
    if (ftState.isExtractingNews || !MODE_SPECS[ftState.mode].usesNews) return;
    const revision = ftState.fitRevision;
    ftState.isExtractingNews = true;
    const btn = document.getElementById("extract-news-now-btn");
    const lbl = document.getElementById("extract-news-btn-label");
    if (btn) btn.disabled = true;
    if (lbl) lbl.textContent = "Extracting & Encoding...";

    try {
      const res = await dispatchNewsExtraction();
      if (revision !== ftState.fitRevision) return;
      renderNewsResult(res);
      if (!silent) {
        const count = Array.isArray(res?.articles) ? res.articles.length : 0;
        ftState.bridge?.showToast?.(`Extracted & encoded ${count} news items with strict causal receipt gate.`, "info", 3800);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!silent) ftState.bridge?.showToast?.(`News extraction error: ${msg}`, "error", 5200);
    } finally {
      ftState.isExtractingNews = false;
      if (btn) btn.disabled = false;
      if (lbl) lbl.textContent = "Extract & Encode News Links Now";
    }
  }

  async function runTargetPrediction({ silent = false } = {}) {
    clearPrediction();
    if (!ftState.activeModelBundle) return;
    const revision = ftState.predictionRevision;
    const btn = document.getElementById("run-finetune-predict-btn");
    const lbl = document.getElementById("run-finetune-predict-label");
    if (btn) btn.disabled = true;
    if (lbl) lbl.textContent = "Running A/B Target Replay...";

    try {
      const res = await dispatchTargetPrediction();
      if (revision !== ftState.predictionRevision) return;
      renderPredictResult(res);
      if (!silent) {
        const dSum4 = num(res?.delta_scenarios?.sum4, 0);
        ftState.bridge?.showToast?.(
          `Target day ${res.eval_day_utc} A/B replay complete: change in 4-scenario total ${fmtSigned(dSum4, 4)} BTC.`,
          res.overlap_with_train ? "info" : "info",
          4200
        );
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (revision !== ftState.predictionRevision) return;
      const meta = document.getElementById("finetune-eval-session-meta");
      if (meta) meta.textContent = `Target evaluation failed: ${msg}`;
      if (!silent) ftState.bridge?.showToast?.(`Target prediction error: ${msg}`, "error", 5400);
    } finally {
      if (revision === ftState.predictionRevision && btn) btn.disabled = !ftState.activeModelBundle;
      if (lbl) lbl.textContent = "Run Fine-Tuned Model on Target Day";
    }
  }

  function triggerBlobDownload(filename, textContent, mimeType = "application/json;charset=utf-8") {
    const blob = new Blob([textContent], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function downloadColabNotebook() {
    const b = ftState.bridge;
    const config = {
      mode: ftState.mode,
      base_model_id: ftState.activeModelBundle?.base_model_id || ftState.baseModelId,
      shrinkage_lambda: ftState.shrinkageLambda,
      compute_target: "colab",
      train_days_utc: getActiveDaysMeta().map((d) => d.day_utc),
    };

    try {
      if (config.base_model_id === "auto") throw new Error(labText("Run the prior comparison before exporting a notebook.", "Сначала запустите сравнение начальных моделей, затем экспортируйте блокнот."));
      let nbText = null;
      let filename = `olivie_finetune_${config.base_model_id}_${ftState.mode}.ipynb`;

      if (b && b.getRuntimeMode() === "server") {
        const resp = await fetch(b.resolveApiEndpoint("/api/finetune/colab-notebook"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ config, model_bundle: ftState.activeModelBundle }),
        }).catch(() => null);
        if (resp && resp.ok) {
          const data = await resp.json();
          if (data?.notebook) {
            nbText = typeof data.notebook === "string" ? data.notebook : JSON.stringify(data.notebook, null, 2);
            if (data.filename) filename = data.filename;
          } else if (data?.nbformat) {
            nbText = JSON.stringify(data, null, 2);
          }
        }
      }

      if (!nbText) {
        const wRes = await callLabWorker("export_colab_notebook", {
          config,
          model_bundle: ftState.activeModelBundle,
        });
        if (typeof wRes === "string") {
          nbText = wRes;
        } else if (wRes?.notebook_json) {
          nbText = typeof wRes.notebook_json === "string" ? wRes.notebook_json : JSON.stringify(wRes.notebook_json, null, 2);
          if (wRes.filename) filename = wRes.filename;
        } else if (wRes?.notebook) {
          nbText = typeof wRes.notebook === "string" ? wRes.notebook : JSON.stringify(wRes.notebook, null, 2);
          if (wRes.filename) filename = wRes.filename;
        } else if (wRes?.nbformat) {
          nbText = JSON.stringify(wRes, null, 2);
        }
      }
      if (!nbText) throw new Error("The engine returned no notebook.");

      triggerBlobDownload(filename, nbText, "application/x-ipynb+json;charset=utf-8");
      b?.showToast?.(`Downloaded Google Colab notebook: ${filename}`, "info", 3800);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      b?.showToast?.(`Colab notebook export failed: ${msg}`, "error", 5200);
    }
  }

  function exportReadyModelJson() {
    if (!ftState.activeModelBundle) {
      ftState.bridge?.showToast?.("Run synchronous fine-tuning first to export a ready model.", "error", 4000);
      return;
    }
    const bundle = ftState.activeModelBundle;
    const filename = `${bundle.base_model_id || ftState.baseModelId}_${bundle.mode || ftState.mode}.olivie.json`;
    triggerBlobDownload(filename, JSON.stringify(bundle, null, 2));
    ftState.bridge?.showToast?.(`Exported model with weights checksum: ${filename}`, "info", 3800);
  }

  async function importReadyModelFile(file) {
    if (!file) return;
    invalidateFit();
    const revision = ftState.fitRevision;
    const b = ftState.bridge;
    try {
      const rawText = await file.text();
      let validatedBundle = null;
      let scratch = false;
      try {
        const parsed = JSON.parse(rawText);
        scratch = (parsed?.model_bundle ?? parsed)?.fit_work?.initialization === "zero";
      } catch {
        // The model importer reports malformed payloads.
      }

      if (!scratch && b && b.getRuntimeMode() === "server") {
        try {
          const resp = await fetch(b.resolveApiEndpoint("/api/finetune/import-model"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ raw_json_text: rawText }),
          });
          if (resp.ok) {
            const sData = await resp.json();
            if (sData?.valid === false) {
              throw new Error(sData.error || "Invalid .olivie.json bundle");
            }
            validatedBundle = sData?.model_bundle || sData;
          } else if (resp.status !== 404) {
            const errJson = await resp.json().catch(() => ({}));
            throw new Error(errJson.error || errJson.detail || `Server rejected bundle (HTTP ${resp.status})`);
          }
        } catch (err) {
          if (!/Failed to fetch|NetworkError|404/i.test(String(err))) throw err;
        }
      }

      if (!validatedBundle) {
        const wRes = await callLabWorker("import_ready_model", { raw_json_text: rawText });
        if (wRes?.valid === false) {
          throw new Error(wRes.error || "Invalid .olivie.json bundle");
        }
        if (wRes?.model_bundle) validatedBundle = wRes.model_bundle;
      }
      if (!validatedBundle) throw new Error("The engine returned no validated model.");
      if (revision !== ftState.fitRevision) return;
      ftState.activeModelBundle = validatedBundle;
      ftState.initialization = validatedBundle.fit_work?.initialization === "zero" ? "zero" : "prior";
      setModelActions(true);
      if (validatedBundle.base_model_id && ftState.baseModels.some((m) => m.model_id === validatedBundle.base_model_id)) {
        ftState.baseModelId = validatedBundle.base_model_id;
        renderBaseModelSelector();
      }
      if (validatedBundle.mode && MODE_SPECS[validatedBundle.mode]) {
        ftState.mode = validatedBundle.mode;
      }
      renderModesAndDropzoneUI();
      renderTrainingSetupUI();

      const badge = document.getElementById("ft-active-bundle-badge");
      if (badge) badge.textContent = `Imported (${validatedBundle.compute_target || "external"})`;

      const shaEl = document.getElementById("ft-bundle-sha-badge");
      if (shaEl && validatedBundle.weights_sha256) {
        shaEl.textContent = `Weights SHA: ${String(validatedBundle.weights_sha256).slice(0, 12)}…`;
      }
      document.getElementById("ft-run-receipt").hidden = !validatedBundle.weights_sha256;
      setFinetuneProgress(100, "complete", `Imported ready model ${file.name} (${validatedBundle.base_model_id})`);
      b?.showToast?.(`Imported ready model ${file.name} — running target evaluation preview.`, "info", 4200);
      await runTargetPrediction({ silent: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (revision !== ftState.fitRevision) return;
      setFinetuneProgress(0, "error", `Model import rejected: ${msg}`);
      b?.showToast?.(`Model import rejected: ${msg}`, "error", 5500);
    }
  }

  async function copyCliCommand() {
    const panel = document.getElementById("finetune-cli-panel");
    if (panel) panel.hidden = false;
    const isLinux = ftState.computeTarget === "linux";
    const codeEl = document.getElementById(isLinux ? "ft-cli-linux-code" : "ft-cli-macos-code");
    const cmd = codeEl?.textContent?.trim() || "";
    if (!cmd) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(cmd);
        ftState.bridge?.showToast?.(`Copied ${isLinux ? "Linux" : "macOS"} CLI fine-tune command to clipboard.`, "info", 3400);
        return;
      }
    } catch {
      // Clipboard API unavailable in non-secure context; drawer is already visible
    }
    ftState.bridge?.showToast?.("Revealed Linux & macOS CLI commands below.", "info", 3000);
  }

  // ---------------------------------------------------------------------------
  // Event Binding & Lifecycle
  // ---------------------------------------------------------------------------
  function selectMode(nextMode) {
    if (!MODE_SPECS[nextMode] || (ftState.initialization === "zero" && MODE_SPECS[nextMode].usesNews)) return;
    if (ftState.mode !== nextMode) invalidateFit();
    ftState.mode = nextMode;
    if (MODE_SPECS[nextMode].isMultiDay && ftState.trainFiles.length === 0) {
      ftState.trainPreset = "preset_3day_pack";
    } else if (!MODE_SPECS[nextMode].isMultiDay && ftState.trainFiles.length === 0 && ftState.trainPreset === "preset_3day_pack") {
      ftState.trainPreset = "preset_1day_fit";
    }
    renderModesAndDropzoneUI();

  }

  async function inspectZipArchiveDaysClient(file) {
    try {
      const ab = await file.arrayBuffer();
      const bytes = new Uint8Array(ab);
      const dv = new DataView(ab);
      if (bytes.byteLength < 22 || dv.getUint32(0, true) !== 0x04034b50) return [];
      const minSearch = Math.max(0, bytes.byteLength - 65558);
      let eocdPos = -1;
      for (let pos = bytes.byteLength - 22; pos >= minSearch; pos -= 1) {
        if (dv.getUint32(pos, true) === 0x06054b50) {
          eocdPos = pos;
          break;
        }
      }
      if (eocdPos < 0) return [];
      const cdCount = dv.getUint16(eocdPos + 10, true);
      const cdOffset = dv.getUint32(eocdPos + 16, true);
      const decoder = new TextDecoder("utf-8");
      const foundDays = new Set();
      let ptr = cdOffset;
      for (let i = 0; i < cdCount && ptr + 46 <= bytes.byteLength; i += 1) {
        if (dv.getUint32(ptr, true) !== 0x02014b50) break;
        const nameLen = dv.getUint16(ptr + 28, true);
        const extraLen = dv.getUint16(ptr + 30, true);
        const commentLen = dv.getUint16(ptr + 32, true);
        const entryName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
        ptr += 46 + nameLen + extraLen + commentLen;
        if (entryName.endsWith("/") || entryName.startsWith("__MACOSX/")) continue;
        const leaf = entryName.split("/").pop() || "";
        if (!leaf || leaf.startsWith(".") || leaf.startsWith("._")) continue;
        const lower = leaf.toLowerCase();
        if (lower.includes("news") || lower.includes("headline")) continue;
        const d = inferDayUtcFromFilename(entryName, -1);
        if (d) foundDays.add(d);
      }
      return Array.from(foundDays).sort();
    } catch {
      return [];
    }
  }

  function handleTrainFilesAdded(fileList, { append = false } = {}) {
    const incoming = Array.from(fileList || []).filter(Boolean);
    if (!incoming.length) return;

    const fileIdentity = (f) => `${String(f.name || "").toLowerCase()}::${Number(f.size) || 0}::${Number(f.lastModified) || 0}`;
    const baseItems = append ? [...ftState.trainFiles] : [];
    const seenKeys = new Set(baseItems.map((it) => fileIdentity(it.file || { name: it.filename, size: it.size, lastModified: 0 })));
    let skippedDuplicates = 0;
    const newlyAddedZips = [];

    for (let idx = 0; idx < incoming.length; idx += 1) {
      const f = incoming[idx];
      const key = fileIdentity(f);
      if (seenKeys.has(key)) {
        skippedDuplicates += 1;
        continue;
      }
      seenKeys.add(key);
      const itemObj = {
        file: f,
        filename: f.name,
        size: f.size,
        day_utc: inferDayUtcFromFilename(f.name, baseItems.length),
        zip_days_utc: null,
      };
      baseItems.push(itemObj);
      if (String(f.name || "").toLowerCase().endsWith(".zip")) {
        newlyAddedZips.push(itemObj);
      }
    }

    if (skippedDuplicates > 0 && baseItems.length === ftState.trainFiles.length && append) {
      ftState.bridge?.showToast?.(
        `Skipped ${skippedDuplicates} duplicate file${skippedDuplicates > 1 ? "s" : ""} already in training cohort.`,
        "info",
        3000
      );
      return;
    }

    invalidateFit();
    ftState.trainFiles = sortTrainFilesChronologically(baseItems);

    const collectDistinctDays = () => {
      const ds = new Set();
      for (const it of ftState.trainFiles) {
        if (Array.isArray(it.zip_days_utc) && it.zip_days_utc.length) {
          it.zip_days_utc.forEach((d) => ds.add(d));
        } else if (it.day_utc) {
          ds.add(it.day_utc);
        }
      }
      return ds;
    };

    if (collectDistinctDays().size >= 2 && !MODE_SPECS[ftState.mode].isMultiDay) {
      ftState.mode = ftState.mode === "3_single_day_news" ? "4_multi_day_news" : "2_multi_day";
      ftState.bridge?.showToast?.(
        `Sorted ${collectDistinctDays().size} uploaded days chronologically and switched to ${MODE_SPECS[ftState.mode].shortBadge}.`,
        "info",
        3800
      );
    } else if (skippedDuplicates > 0) {
      ftState.bridge?.showToast?.(
        `Added new session(s); skipped ${skippedDuplicates} duplicate file${skippedDuplicates > 1 ? "s" : ""}.`,
        "info",
        3000
      );
    }
    renderModesAndDropzoneUI();

    // Inspect any uploaded .zip archives asynchronously to discover multi-day packs inside a single .zip
    if (newlyAddedZips.length > 0) {
      Promise.all(
        newlyAddedZips.map(async (itemObj) => {
          const daysInside = await inspectZipArchiveDaysClient(itemObj.file);
          if (daysInside.length > 0) {
            itemObj.zip_days_utc = daysInside;
            itemObj.day_utc = daysInside[0];
          }
        })
      ).then(() => {
        ftState.trainFiles = sortTrainFilesChronologically(ftState.trainFiles);
        const totalDistinct = collectDistinctDays().size;
        if (totalDistinct >= 2 && !MODE_SPECS[ftState.mode].isMultiDay) {
          ftState.mode = ftState.mode === "3_single_day_news" ? "4_multi_day_news" : "2_multi_day";
          ftState.bridge?.showToast?.(
            `Detected ${totalDistinct} chronological days inside uploaded .zip folder(s) and switched to ${MODE_SPECS[ftState.mode].shortBadge}.`,
            "info",
            4200
          );
        }
        renderModesAndDropzoneUI();
      });
    }
  }

  function bindEvents() {
    document.querySelectorAll("[data-ft-initialization]").forEach((button) => {
      button.addEventListener("click", () => {
        const initialization = button.dataset.ftInitialization;
        if (ftState.initialization === initialization) return;
        if (initialization === "zero") {
          ftState.priorModelId = ftState.baseModelId;
          ftState.baseModelId = ftState.baseModelId === "auto" ? ftState.activeModelBundle?.base_model_id || ftState.comparisonModelId : ftState.baseModelId;
        } else {
          ftState.comparisonModelId = ftState.baseModelId;
          ftState.baseModelId = ftState.priorModelId || "auto";
        }
        ftState.initialization = initialization;
        renderBaseModelSelector();
        if (initialization === "zero" && MODE_SPECS[ftState.mode].usesNews) {
          selectMode(MODE_SPECS[ftState.mode].isMultiDay ? "2_multi_day" : "1_single_day");
        } else {
          invalidateFit();
          renderModesAndDropzoneUI();
        }
        renderTrainingSetupUI();
      });
    });
    const budget = document.getElementById("finetune-training-budget");
    budget?.addEventListener("change", () => {
      ftState.trainingBudgetMs = Number(budget.value);
      invalidateFit();
    });
    document.getElementById("stop-finetune-btn")?.addEventListener("click", () => {
      if (!ftState.scratchRun || ftState.scratchRun.finished || ftState.scratchRun.stopped) return;
      const {elapsedMs = 0, budgetMs} = ftState.scratchRun;
      invalidateFit({keepLoss: true});
      setFinetuneProgress(100 * elapsedMs / budgetMs, "stopped", "Scratch training stopped.", elapsedMs);
    });

    const modeSelect = document.getElementById("finetune-mode-select");
    modeSelect.addEventListener("change", () => {
      selectMode(modeSelect.value);
      if (ftState.hasBootstrappedRun) runFinetune({silent: true});
    });
    document.getElementById("ft-chart-scenario").addEventListener("change", () => {
      renderEquityCurveSvg(ftState.lastPredictResult?.equity_curve || {});
    });
    document.getElementById("ft-open-optimizer").addEventListener("click", () => {
      window.OlivieOptimizerUI?.setLabComparison?.(currentPriorReceipt());
    });

    // 2. Training Light-Blue Dropzone & Presets
    const trainDz = document.getElementById("finetune-train-dropzone");
    const trainInput = document.getElementById("finetune-train-files");
    let appendMode = false;

    if (trainDz && trainInput) {
      trainDz.addEventListener("click", (ev) => {
        if (ev.target.closest("#finetune-add-more-files-btn") || ev.target.closest("#finetune-clear-files-btn")) return;
        appendMode = false;
        trainInput.click();
      });
      trainDz.addEventListener("keydown", (ev) => {
        if (ev.target !== trainDz) return;
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          appendMode = false;
          trainInput.click();
        }
      });
      trainDz.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        trainDz.classList.add("is-dragover");
      });
      trainDz.addEventListener("dragleave", () => trainDz.classList.remove("is-dragover"));
      trainDz.addEventListener("drop", (ev) => {
        ev.preventDefault();
        trainDz.classList.remove("is-dragover");
        handleTrainFilesAdded(ev.dataTransfer?.files, { append: ftState.trainFiles.length > 0 });
      });
      trainInput.addEventListener("change", () => {
        handleTrainFilesAdded(trainInput.files, { append: appendMode });
        trainInput.value = "";
      });
    }

    document.getElementById("finetune-add-more-files-btn")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      appendMode = true;
      trainInput?.click();
    });

    document.getElementById("finetune-clear-files-btn")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      invalidateFit();
      ftState.trainFiles = [];
      renderModesAndDropzoneUI();
    });

    document.getElementById("ft-preset-1day-btn")?.addEventListener("click", () => {
      invalidateFit();
      ftState.trainFiles = [];
      ftState.trainPreset = "preset_1day_fit";
      if (MODE_SPECS[ftState.mode].isMultiDay) {
        ftState.mode = ftState.mode === "4_multi_day_news" ? "3_single_day_news" : "1_single_day";
      }
      renderModesAndDropzoneUI();
      runFinetune();
    });

    document.getElementById("ft-preset-3day-btn")?.addEventListener("click", () => {
      invalidateFit();
      ftState.trainFiles = [];
      ftState.trainPreset = "preset_3day_pack";
      if (!MODE_SPECS[ftState.mode].isMultiDay) {
        ftState.mode = ftState.mode === "3_single_day_news" ? "4_multi_day_news" : "2_multi_day";
      }
      renderModesAndDropzoneUI();
      runFinetune();
    });

    // 3. Base Model, Shrinkage Lambda, Compute Targets & Toolbar
    const baseSel = document.getElementById("finetune-base-model-select");
    baseSel?.addEventListener("change", () => {
      invalidateFit();
      ftState.baseModelId = baseSel.value;
      ftState.userTouchedLambda = false;
      const m = getActiveBaseModel();
      if (m?.default_lambda) syncLambdaUI(m.default_lambda, { markTouched: false });
      updateBaseModelMetadataUI();
    });

    const lamSlider = document.getElementById("finetune-lambda-slider");
    const lamInput = document.getElementById("finetune-lambda-input");
    lamSlider?.addEventListener("input", () => syncLambdaUI(lamSlider.value, { markTouched: true }));
    lamInput?.addEventListener("change", () => syncLambdaUI(lamInput.value, { markTouched: true }));

    document.querySelectorAll("#finetune-compute-targets .ft-compute-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        ftState.computeTarget = pill.dataset.computeTarget || "browser_worker";
        renderComputeTargetsUI();
      });
    });

    document.getElementById("run-finetune-btn")?.addEventListener("click", () => runFinetune({ explicit: true }));
    document.getElementById("download-colab-ipynb-btn")?.addEventListener("click", () => downloadColabNotebook());
    document.getElementById("copy-cli-cmd-btn")?.addEventListener("click", () => copyCliCommand());
    document.getElementById("close-cli-panel-btn")?.addEventListener("click", () => {
      const p = document.getElementById("finetune-cli-panel");
      if (p) p.hidden = true;
    });
    document.getElementById("export-ready-model-btn")?.addEventListener("click", () => exportReadyModelJson());

    const importInput = document.getElementById("import-ready-model-input");
    document.getElementById("import-ready-model-btn")?.addEventListener("click", () => importInput?.click());
    importInput?.addEventListener("change", () => {
      const f = importInput.files?.[0];
      if (f) importReadyModelFile(f);
      importInput.value = "";
    });

    document.getElementById("finetune-custom-news-input")?.addEventListener("input", () => {
      if (MODE_SPECS[ftState.mode].usesNews) invalidateFit();
    });
    // 4. News Lab Controls
    document.getElementById("finetune-fetch-live-toggle")?.addEventListener("change", (ev) => {
      if (MODE_SPECS[ftState.mode].usesNews) invalidateFit();
      ftState.fetchLiveNews = Boolean(ev.target.checked);
    });
    document.getElementById("extract-news-now-btn")?.addEventListener("click", () => extractNewsNow());

    document.querySelectorAll("[data-ft-news-sample]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.dataset.ftNewsSample;
        const ta = document.getElementById("finetune-custom-news-input");
        const ind = document.getElementById("ft-custom-news-indicator");
        if (!ta) return;
        if (MODE_SPECS[ftState.mode].usesNews) invalidateFit();
        if (key === "clear") {
          ta.value = "";
          if (ind) ind.textContent = "Archive + Auto";
        } else if (CUSTOM_NEWS_SAMPLES[key]) {
          ta.value = ta.value.trim() ? `${ta.value.trim()}\n${CUSTOM_NEWS_SAMPLES[key]}` : CUSTOM_NEWS_SAMPLES[key];
          if (ind) ind.textContent = "Custom + Archive";
          extractNewsNow();
        }
      });
    });

    // 6. Target Evaluation Dropzone & Side-by-Side Prediction
    const evalDz = document.getElementById("finetune-eval-dropzone");
    const evalInput = document.getElementById("finetune-eval-file");
    if (evalDz && evalInput) {
      evalDz.addEventListener("click", (ev) => {
        if (ev.target.closest("#finetune-replace-eval-btn") || ev.target.closest("#finetune-clear-eval-btn")) return;
        evalInput.click();
      });
      evalDz.addEventListener("keydown", (ev) => {
        if (ev.target !== evalDz) return;
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          evalInput.click();
        }
      });
      evalDz.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        evalDz.classList.add("is-dragover");
      });
      evalDz.addEventListener("dragleave", () => evalDz.classList.remove("is-dragover"));
      evalDz.addEventListener("drop", (ev) => {
        ev.preventDefault();
        evalDz.classList.remove("is-dragover");
        const f = ev.dataTransfer?.files?.[0];
        if (f) {
          ftState.evalFile = f;
          updateEvalDropzoneUI();
          runTargetPrediction();
        }
      });
      evalInput.addEventListener("change", () => {
        const f = evalInput.files?.[0];
        if (f) {
          ftState.evalFile = f;
          updateEvalDropzoneUI();
          runTargetPrediction();
        }
        evalInput.value = "";
      });
    }

    document.getElementById("finetune-replace-eval-btn")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      evalInput?.click();
    });
    document.getElementById("finetune-clear-eval-btn")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      ftState.evalFile = null;
      clearPrediction();
      updateEvalDropzoneUI();
    });

    document.getElementById("ft-load-holdout-btn")?.addEventListener("click", () => {
      ftState.evalFile = null;
      ftState.evalPreset = "preset_eval_unseen_day";
      updateEvalDropzoneUI();
      runTargetPrediction();
    });

    document.getElementById("ft-test-overlap-btn")?.addEventListener("click", () => {
      ftState.evalFile = null;
      ftState.evalPreset = "preset_1day_fit";
      updateEvalDropzoneUI();
      runTargetPrediction();
    });

    document.getElementById("run-finetune-predict-btn")?.addEventListener("click", () => runTargetPrediction());

    document.getElementById("promote-finetuned-studio-btn")?.addEventListener("click", () => {
      if (!ftState.activeModelBundle) {
        ftState.bridge?.showToast?.("Run synchronous fine-tuning first to promote a model.", "error", 3800);
        return;
      }
      ftState.bridge?.promoteModelToStudio?.(ftState.activeModelBundle, ftState.lastPredictResult);
    });
  }

  async function init(bridge) {
    ftState.bridge = bridge;
    if (!ftState.initialized) {
      ftState.initialized = true;
      const initialModel = getActiveBaseModel();
      if (initialModel?.default_lambda) {
        syncLambdaUI(initialModel.default_lambda, { markTouched: false });
      }
      renderBaseModelSelector();
      renderModesAndDropzoneUI();
      renderTrainingSetupUI();
      updateEvalDropzoneUI();
      setModelActions(false);
      bindEvents();
      document.addEventListener("olivie:localechange", () => {
        renderModesAndDropzoneUI();
        renderPriorReceipt();
        onThemeChanged();
      });
      window.addEventListener("olivie:themechange", () => onThemeChanged());
      window.addEventListener("olivie:textscalechange", () => onThemeChanged());
    }
    await onRuntimeModeChanged(bridge.getRuntimeMode(), bridge.getApiBase?.() || "");
  }

  async function onTabActivated() {
    // A tab can be opened while Studio is still discovering the initial backend.
    if (!ftState.bridge) return;
    renderComputeTargetsUI();
    if (!ftState.hasBootstrappedRun) {
      ftState.hasBootstrappedRun = true;
      await runFinetune({ silent: true });
    }
  }

  function onThemeChanged() {
    if (ftState.lastNewsResult) renderNewsResult(ftState.lastNewsResult);
    if (ftState.lastFinetuneResult) renderFinetuneResult(ftState.lastFinetuneResult);
    else renderTrainingLoss();
    if (ftState.lastPredictResult) renderPredictResult(ftState.lastPredictResult);
  }

  async function onRuntimeModeChanged(mode, apiBase = "") {
    if (!ftState.bridge || (ftState.runtimeMode === mode && ftState.apiBase === apiBase)) return;
    ftState.runtimeMode = mode;
    ftState.apiBase = apiBase;
    ftState.hasBootstrappedRun = false;
    invalidateFit();
    renderComputeTargetsUI();
    await loadBaseModelsCatalog();
    if (ftState.runtimeMode === mode && ftState.apiBase === apiBase &&
        document.getElementById("panel-finetune")?.classList?.contains("is-active")) {
      await onTabActivated();
    }
  }

  window.OlivieFinetuneUI = {
    DEFAULT_BASE_MODELS,
    DOMAIN24_DIMS,
    init,
    onTabActivated,
    onThemeChanged,
    onRuntimeModeChanged,
    runFinetune,
    extractNewsNow,
    runTargetPrediction,
    selectMode,
    syncLambdaUI,
    getState: () => ftState,
  };
})();
