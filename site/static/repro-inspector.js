/**
 * Olivie Quantitative Studio — Self-Mounting README 8-Table & All-Days Reproduction Inspector
 * plus Extended Flagship Model Selector Bridge (`repro-inspector.js`, v2.6.0).
 *
 * Mounts non-invasively into:
 * 1. Tab 1 (`#model-selector-list` parent): "+9 Flagship README Architecture Families" live selector
 *    bridging cleanly into `app.js` without modifying `app.js` or `index.html`.
 * 2. Tab 1 (`#studio-overall-results-card`): quick jump button to the Reproduction Explorer.
 * 3. Tab 2/3 (`#panel-benchmarks`): interactive Material Design 3 "README 8-Table & All-Days
 *    Exact Reproduction Explorer" with `rem`-scaled typography (`--olivie-text-scale` compatible),
 *    Light/Dark theme support, SVG cumulative multi-day curve, and 0px horizontal overflow.
 */
(() => {
  "use strict";

  const INSPECTOR_VERSION = "2.6.0";
  const SCRIPT_URL =
    (typeof document !== "undefined" && document.currentScript && document.currentScript.src) ||
    (typeof window !== "undefined" && window.location ? window.location.href : "http://127.0.0.1/static/repro-inspector.js");

  const EXTENDED_MODELS_FALLBACK = [
    {
      id: "autodrive_m_v40",
      name: "Adaptive Execution M (Zero-NN Trees + Linear + Causal MOC)",
      tier: "Tier M",
      eligibility: "1-day",
      latency_class: "0.67 ms/wake",
      reference_l26_sum4_btc: 17.9903,
      reference_2day_sum4_btc: 9.5979,
      description: "Sign-symmetric Z2BaggedTreeModel + Ridge-Langevin linear blend with causal monotone recalibration.",
    },
    {
      id: "autodrive_s_v40",
      name: "Adaptive Execution S (30 KB Distilled Linear + Rational HJB)",
      tier: "Tier S",
      eligibility: "1-day",
      latency_class: "0.02 ms/wake",
      reference_l26_sum4_btc: 7.343,
      reference_2day_sum4_btc: 8.7729,
      description: "Ultra-compact 30 KB scale-free linear operator with frozen line calibration and Rational HJB.",
    },
    {
      id: "n6_film_news_1d",
      name: "1-Day LOB + Homog DE + Zero-Gate FiLM News (N6)",
      tier: "1D News FiLM",
      eligibility: "1-day",
      latency_class: "5.66 ms/wake",
      reference_l26_sum4_btc: 17.1667,
      reference_2day_sum4_btc: 10.0785,
      description:
        "Parity-conserving Zero-Gate FiLM news modulation over 1-day homogeneous DE + Bellman QVI DP (+6.2522 BTC on nested 6x5 January isolation).",
    },
    {
      id: "mm96_homog_dp_md",
      name: "Multi-Day 10-Domain MM96 + Homog DE + Bellman QVI DP",
      tier: "MD MM96",
      eligibility: "multi-day",
      latency_class: "5.66 ms/wake",
      reference_l26_sum4_btc: 30.1176,
      reference_2day_sum4_btc: 7.1048,
      description: "10-domain DomainGroupedMultimodal (MM96) + homogeneous DE + Dual-Venue Bellman QVI DP.",
    },
    {
      id: "resattn_mm_dp",
      name: "ResAttnHomog Cross-Attention Multimodal + Bellman DP",
      tier: "Cross-Attn",
      eligibility: "multi-day",
      latency_class: "5.66 ms/wake",
      reference_l26_sum4_btc: 24.6555,
      reference_2day_sum4_btc: 5.342,
      description: "Degree-1 homogeneous cross-attention over LOB, cross-asset, and news tokens + Bellman DP.",
    },
    {
      id: "mood_traj_hjb_v22",
      name: "v2.2 MoodTrajectoryHJB Multi-Horizon Regime + HJB",
      tier: "Mood HJB",
      eligibility: "multi-day",
      latency_class: "1.45 ms/wake",
      reference_l26_sum4_btc: 30.5912,
      reference_2day_sum4_btc: 8.0062,
      description: "12-state multi-horizon market-mood regime forecaster driving continuous-time HJB aim trajectory.",
    },
    {
      id: "scpi_qr_rl_v22",
      name: "v2.2 SCPI-QR-V2 / Expectile-IQL 64-Quantile RL",
      tier: "Quantile RL",
      eligibility: "multi-day",
      latency_class: "1.45 ms/wake",
      reference_l26_sum4_btc: 29.7224,
      reference_2day_sum4_btc: 7.301,
      description: "64-quantile DistributionalQuantileRL critic with SupportedCounterfactualRL recourse.",
    },
    {
      id: "order_flow_v2",
      name: "Order-Flow v2 Multi-Scale Flow + MPC QueueSync",
      tier: "Flow MPC",
      eligibility: "1-day",
      latency_class: "0.016 ms/wake",
      reference_l26_sum4_btc: -2.2128,
      reference_2day_sum4_btc: 4.8525,
      description:
        "Multi-scale cross-venue taker + L2 OFI cascade (0.25s..15s) with 50 ms MPC-QueueSync (laconic_v14 rule-only flow: +2.8996 BTC L26).",
    },
    {
      id: "tree_lin_z2",
      name: "Z2BaggedTreeModel Sign-Symmetric Bagged Trees",
      tier: "Z2 Trees",
      eligibility: "1-day",
      latency_class: "0.28 ms/wake",
      reference_l26_sum4_btc: 14.0376,
      reference_2day_sum4_btc: 7.9462,
      description: "Purged block-bagged Z2-antisymmetric boosted linear-leaf trees + Rational HJB control.",
    },
  ];

  const state = {
    ledger: null,
    extendedModels: EXTENDED_MODELS_FALLBACK.slice(),
    activeExtModelId: null,
    mode: "tables", // "tables" | "method" | "date"
    selectedTableId: "all",
    tableSearch: "",
    selectedMethodId: "autodrive_xl_v40",
    selectedDate: "2023-02-01",
    collapsed: false,
  };

  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtBtc(val, digits = 4) {
    if (val === null || val === undefined || !Number.isFinite(Number(val))) return "—";
    const num = Number(val);
    const sign = num > 0 ? "+" : "";
    return `${sign}${num.toFixed(digits)}`;
  }

  function btcClass(val) {
    if (val === null || val === undefined || !Number.isFinite(Number(val))) return "";
    const num = Number(val);
    if (num > 1e-6) return "repro-pos";
    if (num < -1e-6) return "repro-neg";
    return "";
  }

  function injectStyles() {
    if (document.getElementById("olivie-repro-inspector-styles")) return;
    const style = document.createElement("style");
    style.id = "olivie-repro-inspector-styles";
    style.textContent = `
      .repro-ext-details {
        margin-top: 0.65rem;
        border: 1px solid var(--border-hairline);
        border-radius: var(--radius-md);
        background: var(--bg-tonal);
        overflow: hidden;
      }
      .repro-ext-summary {
        list-style: none;
        cursor: pointer;
        padding: 0.55rem 0.75rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--ink-primary);
        user-select: none;
      }
      .repro-ext-summary::-webkit-details-marker { display: none; }
      .repro-ext-summary:hover { background: var(--bg-tonal-hover); }
      .repro-ext-pill {
        font-family: var(--font-mono);
        font-size: 0.7rem;
        padding: 0.12rem 0.48rem;
        border-radius: var(--radius-pill);
        background: var(--bg-blue-tonal);
        color: var(--accent-blue-ink);
        white-space: nowrap;
      }
      .repro-ext-list {
        display: flex;
        flex-direction: column;
        gap: 0.42rem;
        padding: 0.5rem 0.6rem 0.65rem;
        background: var(--bg-surface);
        border-top: 1px solid var(--border-subtle);
      }
      .repro-ext-card {
        display: flex;
        flex-direction: column;
        gap: 0.22rem;
        padding: 0.52rem 0.65rem;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border-hairline);
        background: var(--bg-surface);
        text-align: left;
        cursor: pointer;
        transition: border-color 140ms ease, background-color 140ms ease;
        width: 100%;
        box-sizing: border-box;
      }
      .repro-ext-card:hover {
        border-color: var(--accent-blue);
        background: var(--bg-tonal);
      }
      .repro-ext-card.is-selected {
        border-color: var(--accent-blue);
        background: var(--bg-blue-tonal);
        box-shadow: inset 0 0 0 1px var(--accent-blue);
      }
      .repro-ext-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.4rem;
        flex-wrap: wrap;
      }
      .repro-ext-title {
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--ink-primary);
        line-height: 1.28;
      }
      .repro-ext-meta {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        flex-wrap: wrap;
        font-size: 0.7rem;
        color: var(--ink-secondary);
      }
      .repro-mini-chip {
        font-family: var(--font-mono);
        font-size: 0.68rem;
        padding: 0.08rem 0.4rem;
        border-radius: var(--radius-xs);
        background: var(--bg-tonal);
        color: var(--ink-secondary);
      }
      .repro-mini-chip.is-1d {
        background: var(--pos-bg);
        color: var(--pos-ink);
        border: 1px solid var(--pos-border);
      }
      .repro-mini-chip.is-md {
        background: var(--warn-bg);
        color: var(--warn-ink);
        border: 1px solid var(--warn-border);
      }
      .repro-explorer-card {
        padding: 1.1rem 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
        max-width: 100%;
        box-sizing: border-box;
        overflow: hidden;
      }
      .repro-header-row {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 0.85rem;
        flex-wrap: wrap;
      }
      .repro-title-wrap {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        min-width: 0;
        flex: 1 1 18rem;
      }
      .repro-title-badges {
        display: flex;
        align-items: center;
        gap: 0.45rem;
        flex-wrap: wrap;
      }
      .repro-pass-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.28rem;
        font-family: var(--font-mono);
        font-size: 0.74rem;
        font-weight: 600;
        padding: 0.18rem 0.58rem;
        border-radius: var(--radius-pill);
        background: var(--pos-bg);
        color: var(--pos-ink);
        border: 1px solid var(--pos-border);
      }
      .repro-pass-pill.is-warning {
        color: var(--warn-ink);
        background: var(--warn-bg);
        border-color: var(--warn-border);
      }
      .repro-info-pill {
        display: inline-flex;
        align-items: center;
        font-family: var(--font-mono);
        font-size: 0.73rem;
        padding: 0.18rem 0.56rem;
        border-radius: var(--radius-pill);
        background: var(--bg-blue-tonal);
        color: var(--accent-blue-ink);
      }
      .repro-mode-tabs {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        flex-wrap: wrap;
      }
      .repro-mode-btn {
        border: 1px solid var(--border-hairline);
        background: var(--bg-tonal);
        color: var(--ink-secondary);
        font-family: var(--font-sans);
        font-size: 0.81rem;
        font-weight: 600;
        padding: 0.42rem 0.82rem;
        border-radius: var(--radius-pill);
        cursor: pointer;
        transition: all 130ms ease;
      }
      .repro-mode-btn:hover {
        background: var(--bg-tonal-hover);
        color: var(--ink-primary);
      }
      .repro-mode-btn.is-active {
        background: var(--accent-blue);
        border-color: var(--accent-blue);
        color: var(--btn-filled-ink);
      }
      .repro-controls-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.65rem;
        flex-wrap: wrap;
        padding: 0.65rem 0.8rem;
        border-radius: var(--radius-md);
        background: var(--bg-tonal);
        border: 1px solid var(--border-subtle);
      }
      .repro-controls-left, .repro-controls-right {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-wrap: wrap;
        min-width: 0;
      }
      .repro-select, .repro-search {
        font-family: var(--font-sans);
        font-size: 0.81rem;
        padding: 0.38rem 0.65rem;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border-hairline);
        background: var(--bg-surface);
        color: var(--ink-primary);
        max-width: 100%;
        box-sizing: border-box;
      }
      .repro-select { min-width: 12rem; max-width: min(28rem, 84vw); }
      .repro-search { min-width: 11rem; max-width: min(18rem, 80vw); }
      .repro-table-wrap {
        width: 100%;
        max-width: 100%;
        overflow-x: auto;
        max-height: 27rem;
        overflow-y: auto;
        border: 1px solid var(--border-hairline);
        border-radius: var(--radius-md);
        background: var(--bg-surface);
      }
      .repro-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.8rem;
        font-variant-numeric: tabular-nums;
      }
      .repro-table th {
        position: sticky;
        top: 0;
        z-index: 2;
        background: var(--bg-tonal);
        color: var(--ink-secondary);
        font-weight: 600;
        font-size: 0.74rem;
        text-align: left;
        padding: 0.52rem 0.65rem;
        border-bottom: 1px solid var(--border-hairline);
        white-space: nowrap;
      }
      .repro-table th.num, .repro-table td.num {
        text-align: right;
        font-family: var(--font-mono);
      }
      .repro-table td {
        padding: 0.48rem 0.65rem;
        border-bottom: 1px solid var(--border-subtle);
        color: var(--ink-primary);
        vertical-align: middle;
      }
      .repro-table tbody tr:hover { background: var(--bg-tonal); }
      .repro-pos { color: var(--pos-ink); font-weight: 600; }
      .repro-neg { color: var(--neg-ink); font-weight: 600; }
      .repro-action-link {
        display: inline-flex;
        align-items: center;
        gap: 0.22rem;
        font-size: 0.73rem;
        font-weight: 600;
        padding: 0.2rem 0.52rem;
        border-radius: var(--radius-xs);
        border: 1px solid var(--border-hairline);
        background: var(--bg-surface);
        color: var(--accent-blue-ink);
        text-decoration: none;
        cursor: pointer;
        white-space: nowrap;
      }
      .repro-action-link:hover {
        background: var(--bg-blue-tonal);
        border-color: var(--accent-blue);
      }
      .repro-kpi-strip {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(11.5rem, 1fr));
        gap: 0.6rem;
      }
      .repro-kpi-box {
        padding: 0.6rem 0.78rem;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border-hairline);
        background: var(--bg-surface);
        display: flex;
        flex-direction: column;
        gap: 0.18rem;
      }
      .repro-kpi-lbl {
        font-size: 0.71rem;
        color: var(--ink-secondary);
        font-weight: 500;
      }
      .repro-kpi-val {
        font-family: var(--font-mono);
        font-size: 0.92rem;
        font-weight: 700;
        color: var(--ink-primary);
      }
      .repro-svg-box {
        padding: 0.65rem 0.8rem;
        border-radius: var(--radius-md);
        border: 1px solid var(--border-hairline);
        background: var(--bg-surface);
      }
      .repro-svg-box svg {
        display: block;
        width: 100%;
        height: auto;
      }
      @media (max-width: 640px) {
        .repro-explorer-card { padding: 0.85rem; }
        .repro-controls-bar { padding: 0.55rem; }
        .repro-select, .repro-search { width: 100%; min-width: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  async function loadReproductionData() {
    if (window.location.protocol === "file:") {
      return;
    }
    const urls = [
      new URL("./per-day-reproduction.json", SCRIPT_URL).href,
      new URL("./data/per-day-reproduction.json", SCRIPT_URL).href,
      "/api/benchmarks/reproduction",
    ];
    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: "no-cache" });
        if (res.ok) {
          const json = await res.json();
          if (json && json.readme_tables_audit && json.per_day_series_by_method) {
            state.ledger = json;
            break;
          }
        }
      } catch {
        // Try next candidate path
      }
    }

    const modelUrls = [
      new URL("./data/models.json", SCRIPT_URL).href,
      "/api/models",
    ];
    for (const mUrl of modelUrls) {
      try {
        const mRes = await fetch(mUrl, { cache: "no-cache" });
        if (mRes.ok) {
          const mJson = await mRes.json();
          if (Array.isArray(mJson?.extended_models) && mJson.extended_models.length > 0) {
            state.extendedModels = mJson.extended_models;
            break;
          }
        }
      } catch {
        // Keep embedded fallback list
      }
    }
  }

  function applyModelCardSelection(targetModelId) {
    const coreList = document.getElementById("model-selector-list");
    if (!coreList) return false;
    const directCard = coreList.querySelector(`.model-option-card[data-model-id="${CSS.escape(targetModelId)}"]`);
    if (directCard) {
      state.activeExtModelId = null;
      directCard.click();
      syncExtendedSelectionUI();
      return true;
    }
    const bridgeCard = coreList.querySelector(".model-option-card");
    if (bridgeCard) {
      const origId = bridgeCard.dataset.modelId;
      bridgeCard.dataset.modelId = targetModelId;
      state.activeExtModelId = targetModelId;
      bridgeCard.click();
      if (bridgeCard.isConnected && bridgeCard.dataset.modelId === targetModelId && origId) {
        bridgeCard.dataset.modelId = origId;
      }
      syncExtendedSelectionUI();
      return true;
    }
    return false;
  }

  function selectStudioModelById(targetModelId, autoRun = false) {
    const applied = applyModelCardSelection(targetModelId);
    if (autoRun) {
      const studioTab = document.getElementById("tab-btn-studio");
      if (studioTab && !studioTab.classList.contains("is-active")) {
        studioTab.click();
      }
      let attempts = 0;
      const tryTriggerRun = () => {
        attempts += 1;
        const runBtn = document.getElementById("run-studio-btn");
        if (runBtn && !runBtn.disabled && applyModelCardSelection(targetModelId)) {
          runBtn.click();
          return;
        }
        if (attempts < 60) {
          setTimeout(tryTriggerRun, 60);
        }
      };
      setTimeout(tryTriggerRun, applied ? 40 : 80);
    } else if (!applied) {
      let attempts = 0;
      const retrySelect = () => {
        attempts += 1;
        if (!applyModelCardSelection(targetModelId) && attempts < 40) {
          setTimeout(retrySelect, 60);
        }
      };
      setTimeout(retrySelect, 60);
    }
  }

  function syncExtendedSelectionUI() {
    const extWrap = document.getElementById("repro-ext-models-list");
    const coreList = document.getElementById("model-selector-list");
    if (!extWrap) return;
    const anyCoreChecked = coreList ? Boolean(coreList.querySelector(".model-option-card.is-selected")) : false;
    if (anyCoreChecked) {
      state.activeExtModelId = null;
    }
    extWrap.querySelectorAll(".repro-ext-card").forEach((btn) => {
      const isSel = btn.dataset.extModelId === state.activeExtModelId;
      btn.classList.toggle("is-selected", isSel);
      btn.setAttribute("aria-checked", isSel ? "true" : "false");
    });
    const pill = document.getElementById("repro-ext-active-pill");
    if (pill) {
      pill.textContent = state.activeExtModelId ? `Selected: ${state.activeExtModelId}` : "9 Extra Families";
    }
  }

  function mountExtendedModelSelector() {
    const coreList = document.getElementById("model-selector-list");
    if (!coreList || !coreList.parentElement || document.getElementById("repro-extended-models-details")) return;

    const details = document.createElement("details");
    details.className = "repro-ext-details";
    details.id = "repro-extended-models-details";
    details.innerHTML = `
      <summary class="repro-ext-summary">
        <span>+ Flagship README Families (Tier M/S, N6, MM96, Mood, RL, Flow, Trees)</span>
        <span class="repro-ext-pill" id="repro-ext-active-pill">9 Extra Families</span>
      </summary>
      <div class="repro-ext-list" id="repro-ext-models-list" role="radiogroup" aria-label="Extended flagship README models"></div>
    `;
    coreList.insertAdjacentElement("afterend", details);

    const listEl = details.querySelector("#repro-ext-models-list");
    listEl.innerHTML = state.extendedModels
      .map((m) => {
        const is1d = String(m.eligibility || "1-day") === "1-day";
        return `
          <button type="button" class="repro-ext-card" role="radio" aria-checked="false" data-ext-model-id="${esc(m.id)}">
            <div class="repro-ext-top">
              <span class="repro-ext-title">${esc(m.name)}</span>
              <span class="repro-mini-chip ${is1d ? "is-1d" : "is-md"}">${is1d ? "1-Day" : "Multi-Day"}</span>
            </div>
            <div class="repro-ext-meta">
              <span class="repro-mini-chip">${esc(m.latency_class || "fast")}</span>
              <span>L26 Sum4: <strong>${fmtBtc(m.reference_l26_sum4_btc, 2)}</strong> BTC</span>
              <span>· 2-Day: <strong>${fmtBtc(m.reference_2day_sum4_btc, 2)}</strong> BTC</span>
            </div>
          </button>
        `;
      })
      .join("");

    listEl.addEventListener("click", (ev) => {
      const card = ev.target.closest(".repro-ext-card");
      if (!card) return;
      const extId = card.dataset.extModelId;
      if (extId) {
        selectStudioModelById(extId, false);
      }
    });

    coreList.addEventListener("click", () => {
      setTimeout(syncExtendedSelectionUI, 10);
    });
  }

  function mountTab1QuickBadge() {
    const overallCard = document.getElementById("studio-overall-results-card");
    if (!overallCard || document.getElementById("open-repro-explorer-btn")) return;
    const ctrlWrap = overallCard.querySelector(".studio-overall-controls");
    if (!ctrlWrap) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "open-repro-explorer-btn";
    btn.className = "m3-tonal-btn";
    btn.innerHTML = `<span>README 8-Table &amp; All-Days Explorer (96 Rows · 38 Days) →</span>`;
    btn.addEventListener("click", () => {
      const benchTab = document.getElementById("tab-btn-benchmarks");
      if (benchTab) benchTab.click();
      setTimeout(() => {
        const card = document.getElementById("repro-explorer-card");
        if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    });
    ctrlWrap.appendChild(btn);
  }

  function buildCumulativeSvg(days) {
    const pts = days.filter((d) => d.sum4 !== null && d.sum4 !== undefined && Number.isFinite(Number(d.sum4)));
    if (pts.length < 2) {
      return `<div style="font-size:0.78rem;color:var(--ink-secondary);padding:0.35rem 0;">Single-session or cohort-aggregate record (${pts.length} dated point) — see panel totals &amp; per-day breakdown below.</div>`;
    }
    const w = 760;
    const h = 196;
    const padL = 56;
    const padR = 18;
    const padT = 18;
    const padB = 30;
    let cumS4 = 0;
    let cumBase = 0;
    let hasBase = true;
    const s4Series = [];
    const baseSeries = [];
    for (const p of pts) {
      cumS4 += Number(p.sum4);
      s4Series.push(cumS4);
      if (p.base !== null && p.base !== undefined && Number.isFinite(Number(p.base))) {
        cumBase += Number(p.base);
        baseSeries.push(cumBase);
      } else {
        hasBase = false;
      }
    }
    const allVals = [0, ...s4Series, ...(hasBase ? baseSeries : [])];
    let yMin = Math.min(...allVals);
    let yMax = Math.max(...allVals);
    if (yMax - yMin < 0.5) {
      yMax += 0.5;
      yMin -= 0.25;
    }
    const xAt = (i) => padL + ((w - padL - padR) * i) / Math.max(pts.length - 1, 1);
    const yAt = (v) => padT + ((yMax - v) / Math.max(yMax - yMin, 1e-6)) * (h - padT - padB);
    const yZero = yAt(0);
    const polyS4 = s4Series.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ");
    const polyBase = hasBase ? baseSeries.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ") : "";

    return `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Cumulative multi-day BTC PnL trajectory">
        <line x1="${padL}" y1="${yZero.toFixed(1)}" x2="${w - padR}" y2="${yZero.toFixed(1)}" stroke="var(--chart-zero)" stroke-dasharray="4 3" stroke-width="1" />
        <text x="${padL - 6}" y="${(padT + 8).toFixed(1)}" text-anchor="end" fill="var(--ink-secondary)" font-size="10.5" font-family="var(--font-mono)">${fmtBtc(yMax, 1)}</text>
        <text x="${padL - 6}" y="${(h - padB).toFixed(1)}" text-anchor="end" fill="var(--ink-secondary)" font-size="10.5" font-family="var(--font-mono)">${fmtBtc(yMin, 1)}</text>
        ${hasBase ? `<polyline fill="none" stroke="var(--pos-ink)" stroke-width="1.9" stroke-dasharray="5 3" points="${polyBase}" />` : ""}
        <polyline fill="none" stroke="var(--accent-blue)" stroke-width="2.5" points="${polyS4}" />
        ${s4Series.map((v, i) => `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(v).toFixed(1)}" r="2.7" fill="var(--accent-blue)" />`).join("")}
        <text x="${padL}" y="${h - 8}" fill="var(--ink-secondary)" font-size="10.5" font-family="var(--font-mono)">${esc(pts[0].day)}</text>
        <text x="${((padL + w - padR) / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" fill="var(--ink-secondary)" font-size="10.5" font-family="var(--font-sans)">Cumulative Sum4 BTC (solid blue)${hasBase ? " · Base BTC (dashed green)" : ""} across ${pts.length} dated sessions</text>
        <text x="${w - padR}" y="${h - 8}" text-anchor="end" fill="var(--ink-secondary)" font-size="10.5" font-family="var(--font-mono)">${esc(pts[pts.length - 1].day)} (${fmtBtc(s4Series[s4Series.length - 1], 2)} BTC)</text>
      </svg>
    `;
  }

  function renderTablesView(bodyEl) {
    const tables = state.ledger.readme_tables_audit || [];
    const activeTables =
      state.selectedTableId === "all" ? tables : tables.filter((t) => t.table_id === state.selectedTableId);

    const flatRows = activeTables.flatMap(tbl => (tbl.rows || []).map(r => ({ tbl, r })));

    bodyEl.innerHTML = `
      <div class="repro-controls-bar">
        <div class="repro-controls-left">
          <label for="repro-table-select" style="font-size:0.78rem;font-weight:600;color:var(--ink-secondary);">README Table:</label>
          <select id="repro-table-select" class="repro-select" aria-label="Filter by README comparison table">
            <option value="all" ${state.selectedTableId === "all" ? "selected" : ""}>All comparison tables</option>
            ${tables
              .map(
                (t) =>
                  `<option value="${esc(t.table_id)}" ${state.selectedTableId === t.table_id ? "selected" : ""}>${esc(t.title)} (${t.row_count} rows)</option>`
              )
              .join("")}
          </select>
        </div>
        <div class="repro-controls-right">
          <input type="search" id="repro-table-search" class="repro-search" value="${esc(state.tableSearch)}" placeholder="Search method, slug, or line..." aria-label="Search README reproduction rows" />
          <span id="repro-row-count" class="repro-info-pill" aria-live="polite">Showing ${flatRows.length} rows</span>
        </div>
      </div>
      <div class="repro-table-wrap">
        <table class="repro-table" aria-label="README values compared with archived benchmark records">
          <thead>
            <tr>
              <th>Table</th>
              <th>Line</th>
              <th>README Method</th>
              <th>Fit Scope</th>
              <th class="num">Cells Checked</th>
              <th class="num">Max |Δ| (BTC)</th>
              <th>Sample Audited Metric</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${flatRows
              .map(({ tbl, r }) => {
                const c0 = (r.cell_checks && r.cell_checks[0]) || null;
                const sampleTxt = c0
                  ? `${c0.metric}: ${fmtBtc(c0.readme_value, 4)} vs ${fmtBtc(c0.ledger_value, 4)}`
                  : "—";
                const is1d = !String(r.scope_label || "").toLowerCase().includes("multi") && !String(r.scope_label || "").toLowerCase().includes("30d") && !String(r.scope_label || "").toLowerCase().includes("5d");
                const searchText = [tbl.title, r.method_label, r.catalog_id, r.scope_label, r.book_slug, `L${r.readme_line}`]
                  .filter(Boolean).join(" ").toLowerCase();
                return `
                  <tr data-search="${esc(searchText)}">
                    <td><span class="repro-mini-chip">T${tbl.table_index}</span></td>
                    <td class="num">L${r.readme_line}</td>
                    <td>
                      <div style="font-weight:600;">${esc(r.method_label)}</div>
                      <div style="font-size:0.7rem;color:var(--ink-muted);font-family:var(--font-mono);">${esc(r.catalog_id)}</div>
                    </td>
                    <td><span class="repro-mini-chip ${is1d ? "is-1d" : "is-md"}">${esc(r.scope_label || "1-day")}</span></td>
                    <td class="num">${r.checks_count}</td>
                    <td class="num">${r.checks_count > 0 ? Number(r.max_abs_diff).toFixed(6) : "—"}</td>
                    <td style="font-family:var(--font-mono);font-size:0.73rem;">${esc(sampleTxt)}</td>
                    <td>${comparisonBadge(r)}</td>
                    <td>
                      <div style="display:flex;gap:0.3rem;flex-wrap:wrap;">
                        ${r.per_day_method_id ? `<button type="button" class="repro-action-link" data-jump-method="${esc(r.per_day_method_id)}">All Days</button>` : ""}
                        ${r.studio_model_id ? `<button type="button" class="repro-action-link" data-run-studio="${esc(r.studio_model_id)}">Run Live</button>` : ""}
                        ${r.book_slug ? `<a class="repro-action-link" href="./book.html#${esc(r.book_slug)}">Book</a>` : ""}
                      </div>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    const sel = bodyEl.querySelector("#repro-table-select");
    if (sel) {
      sel.addEventListener("change", () => {
        state.selectedTableId = sel.value;
        renderExplorerBody();
      });
    }
    const search = bodyEl.querySelector("#repro-table-search");
    const count = bodyEl.querySelector("#repro-row-count");
    const rows = bodyEl.querySelectorAll("tr[data-search]");
    function filterRows() {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      for (const row of rows) {
        row.hidden = !(row.dataset.search + " " + row.textContent.toLocaleLowerCase()).includes(query);
        if (!row.hidden) visible += 1;
      }
      state.tableSearch = search.value;
      count.textContent = `Showing ${visible} rows`;
    }
    // Keep the input mounted while typing so selection and mobile keyboards survive each filter.
    search.addEventListener("input", filterRows);
    filterRows();
  }

  function renderMethodView(bodyEl) {
    const map = state.ledger.per_day_series_by_method || {};
    const methodIds = Object.keys(map).sort((a, b) => {
      const na = map[a]?.n_dated_days || 0;
      const nb = map[b]?.n_dated_days || 0;
      if (nb !== na) return nb - na;
      return a.localeCompare(b);
    });
    if (!map[state.selectedMethodId] && methodIds.length > 0) {
      state.selectedMethodId = methodIds[0];
    }
    const rec = map[state.selectedMethodId];
    if (!rec) return;

    const panels = rec.panels || {};
    const days = rec.days || [];
    const checks = Object.entries(rec.panel_sum_checks || {});

    bodyEl.innerHTML = `
      <div class="repro-controls-bar">
        <div class="repro-controls-left">
          <label for="repro-method-select" style="font-size:0.78rem;font-weight:600;color:var(--ink-secondary);">Method (${methodIds.length}):</label>
          <select id="repro-method-select" class="repro-select" aria-label="Select method for per-day trajectory">
            ${methodIds
              .map((mid) => {
                const m = map[mid];
                return `<option value="${esc(mid)}" ${mid === state.selectedMethodId ? "selected" : ""}>${esc(m.name)} [${m.n_dated_days}d · ${m.eligibility}]</option>`;
              })
              .join("")}
          </select>
        </div>
        <div class="repro-controls-right">
          ${checks
            .map(
              ([k, chk]) =>
                `<span class="repro-pass-pill${chk.exact_match === true ? "" : " is-warning"}">${esc(k)} · ${chk.exact_match === true ? "Within tolerance" : "Check total"} · Δ=${Number(chk.abs_diff_btc).toFixed(4)} BTC</span>`
            )
            .join("")}
          ${rec.studio_model_id ? `<button type="button" class="repro-action-link" data-run-studio="${esc(rec.studio_model_id)}">▶ Run ${esc(rec.studio_model_id)} in Studio</button>` : ""}
        </div>
      </div>

      <div class="repro-kpi-strip">
        <div class="repro-kpi-box">
          <span class="repro-kpi-lbl">2023-01-30 Fit/Dev Sum4</span>
          <span class="repro-kpi-val ${btcClass(panels.d_20230130?.sum4)}">${fmtBtc(panels.d_20230130?.sum4, 4)} BTC</span>
        </div>
        <div class="repro-kpi-box">
          <span class="repro-kpi-lbl">2023-02-01 Design Sum4</span>
          <span class="repro-kpi-val ${btcClass(panels.d_20230201?.sum4)}">${fmtBtc(panels.d_20230201?.sum4, 4)} BTC</span>
        </div>
        <div class="repro-kpi-box">
          <span class="repro-kpi-lbl">2-Day Pair Sum4</span>
          <span class="repro-kpi-val ${btcClass(panels.pair_2day?.sum4)}">${fmtBtc(panels.pair_2day?.sum4, 4)} BTC</span>
        </div>
        <div class="repro-kpi-box">
          <span class="repro-kpi-lbl">Vault-1 D12 (1s) Sum4</span>
          <span class="repro-kpi-val ${btcClass(panels.vault1_d12_1s?.sum4)}">${fmtBtc(panels.vault1_d12_1s?.sum4, 4)} BTC</span>
        </div>
        <div class="repro-kpi-box">
          <span class="repro-kpi-lbl">L26 Panel (1s / 3s) Sum4</span>
          <span class="repro-kpi-val ${btcClass(panels.l26_1s?.sum4)}">${fmtBtc(panels.l26_1s?.sum4, 4)} / ${fmtBtc(panels.l26_3s?.sum4, 2)}</span>
        </div>
      </div>

      <div class="repro-svg-box">
        ${buildCumulativeSvg(days)}
      </div>

      <div class="repro-table-wrap">
        <table class="repro-table" aria-label="Day-by-day 4-scenario BTC PnL breakdown">
          <thead>
            <tr>
              <th>Date (UTC)</th>
              <th>Cohort Panel</th>
              <th class="num">Base (BTC)</th>
              <th class="num">Higher Fees</th>
              <th class="num">50ms Delay</th>
              <th class="num">Combined</th>
              <th class="num">Day Sum4 (BTC)</th>
              <th class="num">Cum L26 Sum4</th>
              <th>Cross-Section</th>
            </tr>
          </thead>
          <tbody>
            ${
              days.length > 0
                ? days
                    .map(
                      (d) => `
                  <tr>
                    <td style="font-family:var(--font-mono);font-weight:600;">${esc(d.day)}</td>
                    <td><span class="repro-mini-chip">${esc(d.panel)}</span></td>
                    <td class="num ${btcClass(d.base)}">${fmtBtc(d.base, 4)}</td>
                    <td class="num ${btcClass(d.higher_fees)}">${fmtBtc(d.higher_fees, 4)}</td>
                    <td class="num ${btcClass(d.delay_50ms)}">${fmtBtc(d.delay_50ms, 4)}</td>
                    <td class="num ${btcClass(d.combined)}">${fmtBtc(d.combined, 4)}</td>
                    <td class="num ${btcClass(d.sum4)}">${fmtBtc(d.sum4, 4)}</td>
                    <td class="num ${btcClass(d.cum_l26_sum4)}">${fmtBtc(d.cum_l26_sum4, 4)}</td>
                    <td><button type="button" class="repro-action-link" data-jump-date="${esc(d.day)}">Compare Day</button></td>
                  </tr>
                `
                    )
                    .join("")
                : `<tr><td colspan="9" style="color:var(--ink-secondary);">Cohort-level reconciled entry — inspect the 5 panel summary KPI cards above.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;

    const sel = bodyEl.querySelector("#repro-method-select");
    if (sel) {
      sel.addEventListener("change", () => {
        state.selectedMethodId = sel.value;
        renderExplorerBody();
      });
    }
  }

  function renderDateView(bodyEl) {
    const dates = state.ledger.distinct_dates || [];
    const map = state.ledger.per_day_series_by_method || {};
    const blind = state.ledger.blind_2025_9d_summary || null;

    const isBlind = state.selectedDate === "blind_2025_9d";
    const rows = [];
    if (!isBlind) {
      for (const [mid, mrec] of Object.entries(map)) {
        const hit = (mrec.days || []).find((d) => d.day === state.selectedDate);
        if (hit) {
          rows.push({ mid, mrec, hit });
        }
      }
      rows.sort((a, b) => (Number(b.hit.sum4 ?? -999) - Number(a.hit.sum4 ?? -999)));
    }

    bodyEl.innerHTML = `
      <div class="repro-controls-bar">
        <div class="repro-controls-left">
          <label for="repro-date-select" style="font-size:0.78rem;font-weight:600;color:var(--ink-secondary);">Select Evaluation Date (${dates.length} Dates + Blind 2025):</label>
          <select id="repro-date-select" class="repro-select" aria-label="Select date to compare all methods side by side">
            ${dates
              .map(
                (d) =>
                  `<option value="${esc(d.day)}" ${d.day === state.selectedDate ? "selected" : ""}>${esc(d.day)} · ${esc(d.panel)} (${d.method_count} methods)</option>`
              )
              .join("")}
            ${blind ? `<option value="blind_2025_9d" ${isBlind ? "selected" : ""}>2025-04 .. 2025-12 · Blind 9-Day Cohort Summary</option>` : ""}
          </select>
        </div>
        <div class="repro-controls-right">
          <span class="repro-info-pill">${isBlind ? "9-Day Blind Cohort Aggregate" : `${rows.length} Methods Evaluated on ${state.selectedDate}`}</span>
        </div>
      </div>

      ${
        isBlind && blind
          ? `
        <div class="repro-kpi-strip">
          <div class="repro-kpi-box"><span class="repro-kpi-lbl">Cohort Window</span><span class="repro-kpi-val">${esc(blind.window_label)}</span></div>
          <div class="repro-kpi-box"><span class="repro-kpi-lbl">Positive Days</span><span class="repro-kpi-val repro-pos">${blind.positive_days} / ${blind.n_days}</span></div>
          <div class="repro-kpi-box"><span class="repro-kpi-lbl">Base / Higher Fees</span><span class="repro-kpi-val repro-pos">${fmtBtc(blind.totals_btc?.base, 4)} / ${fmtBtc(blind.totals_btc?.higher_fees, 4)}</span></div>
          <div class="repro-kpi-box"><span class="repro-kpi-lbl">50ms / Combined</span><span class="repro-kpi-val repro-pos">${fmtBtc(blind.totals_btc?.delay_50ms, 4)} / ${fmtBtc(blind.totals_btc?.combined, 4)}</span></div>
          <div class="repro-kpi-box"><span class="repro-kpi-lbl">9-Day Sum4 Total</span><span class="repro-kpi-val repro-pos">${fmtBtc(blind.totals_btc?.sum4, 4)} BTC</span></div>
        </div>
      `
          : `
        <div class="repro-table-wrap">
          <table class="repro-table" aria-label="Cross-method side-by-side comparison on selected date">
            <thead>
              <tr>
                <th>#</th>
                <th>Method</th>
                <th>Scope</th>
                <th>Tick</th>
                <th class="num">Base (BTC)</th>
                <th class="num">Higher Fees</th>
                <th class="num">50ms Delay</th>
                <th class="num">Combined</th>
                <th class="num">Day Sum4 (BTC)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(({ mid, mrec, hit }, idx) => {
                  const is1d = mrec.eligibility === "1-day";
                  return `
                    <tr>
                      <td class="num">${idx + 1}</td>
                      <td>
                        <div style="font-weight:600;">${esc(mrec.name)}</div>
                        <div style="font-size:0.7rem;color:var(--ink-muted);font-family:var(--font-mono);">${esc(mid)}</div>
                      </td>
                      <td><span class="repro-mini-chip ${is1d ? "is-1d" : "is-md"}">${esc(mrec.eligibility)}</span></td>
                      <td><span class="repro-mini-chip">${esc(mrec.tick_regime)}</span></td>
                      <td class="num ${btcClass(hit.base)}">${fmtBtc(hit.base, 4)}</td>
                      <td class="num ${btcClass(hit.higher_fees)}">${fmtBtc(hit.higher_fees, 4)}</td>
                      <td class="num ${btcClass(hit.delay_50ms)}">${fmtBtc(hit.delay_50ms, 4)}</td>
                      <td class="num ${btcClass(hit.combined)}">${fmtBtc(hit.combined, 4)}</td>
                      <td class="num ${btcClass(hit.sum4)}">${fmtBtc(hit.sum4, 4)}</td>
                      <td>
                        <div style="display:flex;gap:0.3rem;flex-wrap:wrap;">
                          <button type="button" class="repro-action-link" data-jump-method="${esc(mid)}">Series</button>
                          ${mrec.studio_model_id ? `<button type="button" class="repro-action-link" data-run-studio="${esc(mrec.studio_model_id)}">Run</button>` : ""}
                        </div>
                      </td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      `
      }
    `;

    const sel = bodyEl.querySelector("#repro-date-select");
    if (sel) {
      sel.addEventListener("change", () => {
        state.selectedDate = sel.value;
        renderExplorerBody();
      });
    }
  }

  function renderExplorerBody() {
    const card = document.getElementById("repro-explorer-card");
    if (!card || !state.ledger) return;
    card.querySelectorAll(".repro-mode-btn").forEach((b) => {
      const active = b.dataset.reproMode === state.mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    const bodyEl = card.querySelector("#repro-explorer-body");
    if (!bodyEl) return;
    bodyEl.hidden = state.collapsed;
    if (state.collapsed) return;

    if (state.mode === "method") {
      renderMethodView(bodyEl);
    } else if (state.mode === "date") {
      renderDateView(bodyEl);
    } else {
      renderTablesView(bodyEl);
    }
  }

  function comparisonBadge(row) {
    if (!row.checks_count) return '<span class="repro-info-pill">No comparison</span>';
    if (row.missing_reference_metrics?.length) return '<span class="repro-pass-pill is-warning">Reference missing</span>';
    return row.verified_exact === true
      ? '<span class="repro-pass-pill">Within tolerance</span>'
      : '<span class="repro-pass-pill is-warning">Mismatch</span>';
  }

  function countBadge(label, matched, total) {
    if (!Number.isInteger(total) || total <= 0 || !Number.isInteger(matched)) {
      return `<span class="repro-info-pill">${label} · No comparison</span>`;
    }
    return `<span class="repro-pass-pill${matched === total ? "" : " is-warning"}">${label} · ${matched}/${total} within tolerance</span>`;
  }

  function mountBenchmarksExplorer() {
    const panel = document.getElementById("panel-benchmarks");
    if (!panel || document.getElementById("repro-explorer-card") || !state.ledger) return;
    const stack = panel.querySelector(".section-stack") || panel;
    const tableCard = document.getElementById("benchmarks-table-card");

    const sum = state.ledger.summary || {};
    const card = document.createElement("div");
    card.id = "repro-explorer-card";
    card.className = "m3-card repro-explorer-card";
    card.setAttribute("data-inspector-version", INSPECTOR_VERSION);
    card.innerHTML = `
      <div class="repro-header-row">
        <div class="repro-title-wrap">
          <div class="repro-title-badges">
            <h3 class="card-title" style="margin:0;">Benchmark records</h3>
            ${countBadge("README values", sum.cell_checks_passed, sum.cell_checks_total)}
            ${countBadge("Daily sums", sum.panel_sum_checks_passed, sum.panel_sum_checks_total)}
            ${sum.missing_reference_count > 0 ? `<span class="repro-pass-pill is-warning">${Number(sum.missing_reference_count)} missing references</span>` : ""}
          </div>
          <p class="card-subtitle" style="margin:0;">
            Compares published figures with stored records at their reporting precision. A fresh strategy replay requires the matching model, recordings, and execution settings.
          </p>
        </div>
        <div class="repro-mode-tabs" role="tablist" aria-label="Reproduction explorer views">
          <button type="button" role="tab" class="repro-mode-btn is-active" data-repro-mode="tables" aria-selected="true">README tables (${sum.readme_row_count ?? 0} rows)</button>
          <button type="button" role="tab" class="repro-mode-btn" data-repro-mode="method" aria-selected="false">Method Day-by-Day Curve</button>
          <button type="button" role="tab" class="repro-mode-btn" data-repro-mode="date" aria-selected="false">Compare by date (${sum.distinct_date_count ?? 0})</button>
          <button type="button" class="repro-action-link" id="repro-collapse-btn" aria-expanded="true">Collapse</button>
        </div>
      </div>
      <div id="repro-explorer-body"></div>
    `;

    if (tableCard && tableCard.parentElement === stack) {
      stack.insertBefore(card, tableCard);
    } else {
      stack.appendChild(card);
    }

    card.addEventListener("click", (ev) => {
      const modeBtn = ev.target.closest(".repro-mode-btn");
      if (modeBtn && modeBtn.dataset.reproMode) {
        state.mode = modeBtn.dataset.reproMode;
        state.collapsed = false;
        const colBtn = card.querySelector("#repro-collapse-btn");
        if (colBtn) {
          colBtn.textContent = "Collapse";
          colBtn.setAttribute("aria-expanded", "true");
        }
        renderExplorerBody();
        return;
      }
      const colBtn = ev.target.closest("#repro-collapse-btn");
      if (colBtn) {
        state.collapsed = !state.collapsed;
        colBtn.textContent = state.collapsed ? "Expand" : "Collapse";
        colBtn.setAttribute("aria-expanded", state.collapsed ? "false" : "true");
        renderExplorerBody();
        return;
      }
      const jumpM = ev.target.closest("[data-jump-method]");
      if (jumpM) {
        state.selectedMethodId = jumpM.dataset.jumpMethod;
        state.mode = "method";
        state.collapsed = false;
        renderExplorerBody();
        return;
      }
      const jumpD = ev.target.closest("[data-jump-date]");
      if (jumpD) {
        state.selectedDate = jumpD.dataset.jumpDate;
        state.mode = "date";
        state.collapsed = false;
        renderExplorerBody();
        return;
      }
      const runBtn = ev.target.closest("[data-run-studio]");
      if (runBtn && runBtn.dataset.runStudio) {
        selectStudioModelById(runBtn.dataset.runStudio, true);
      }
    });

    renderExplorerBody();
  }

  async function boot() {
    injectStyles();
    await loadReproductionData();
    mountExtendedModelSelector();
    mountTab1QuickBadge();
    mountBenchmarksExplorer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      void boot();
    });
  } else {
    void boot();
  }

  window.OlivieReproInspector = {
    version: INSPECTOR_VERSION,
    scriptUrl: SCRIPT_URL,
    extendedModelsFallback: EXTENDED_MODELS_FALLBACK,
    getState: () => state,
    selectStudioModelById,
    refresh: renderExplorerBody,
  };
})();
