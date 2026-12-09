/**
 * Olivie Quantitative Studio v2.5.0 — Synchronous In-Browser Online Fine-Tuning,
 * Causal Multimodal News Encoder & Target-Day A/B Predictor (ES2022, Zero Dependencies)
 *
 * Works seamlessly via:
 *   - `importScripts("./finetune-news-engine.js")` inside `engine-worker.js`
 *   - `require("./finetune-news-engine.js")` in Node parity & invariance tests
 *   - Browser `<script>` global `globalThis.OlivieFinetuneNewsEngine`
 *
 * Implements:
 * 1. Catalog of 7 Pretrained Champion Base Models (`listFinetuneBaseModels`) + 4 Compute Targets
 *    (`browser_worker`, `linux`, `macos`, `colab`) with deterministic FIPS 180-4 SHA-256 digests.
 * 2. Pure-JS Synchronous RFC 1951 DEFLATE / GZIP + Zero-Pickle `.npz` (`.npy` v1-v3) & `.txt.gz`
 *    multi-day ingestion, venue date pairing, and deterministic multi-regime preset packs
 *    (`preset_1day_fit`, `preset_3day_pack`, `preset_eval_unseen_day`).
 * 3. Causal Same-Day & Multi-Day News Link Extractor + 4 Olivie Float64 Encoders
 *    (`Domain-24 Lexical/Entity`, `Macro-Mood-96 State`, `N6 FiLM Shock Gate`,
 *    `Hawkes Cross-Day Kernel`) enforcing `receipt_utc <= asof_end_utc` (`post_close_excluded`
 *    articles carry 0.0 intraday training weight).
 * 4. Synchronous Float64 Online Fine-Tuner (`runOnlineFinetuneSync`) across all 4 modes
 *    (`1_single_day`, `2_multi_day`, `3_single_day_news`, `4_multi_day_news`) using Cholesky /
 *    Gauss-Jordan Tikhonov-regularized Ridge toward pretrained weights theta_0, chronological
 *    70%/10%-purge/20% or final-day selection, and Empirical-Bayes retention alpha in [0, 1].
 * 5. Runnable nbformat 4.5 Google Colab `.ipynb` Generator (`buildColabNotebookJson`),
 *    Zero-Pickle Ready-Model Validator (`importReadyModelSync`), and 4-Scenario Side-by-Side
 *    Target-Day A/B Predictor (`runFinetunedPredictionSync`).
 */

(function (root, factory) {
  const optimizer = root.OlivieOptimizer ||
    (typeof require === "function" ? require("./optimizer.js") : null);
  const methodDisplayText = root.OlivieMethodDisplayText ||
    (typeof require === "function" ? require("./method-labels.js") : String);
  const api = factory(optimizer, methodDisplayText);
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === "object") {
    root.OlivieFinetuneNewsEngine = api;
  }
})(
  typeof globalThis !== "undefined"
    ? globalThis
    : typeof self !== "undefined"
      ? self
      : this,
  function (optimizer, methodDisplayText) {
    "use strict";

    const MAX_UPLOAD_BYTES = 256 * 1024 * 1024;
    const MAX_DECOMPRESSED_BYTES = 1024 * 1024 * 1024;
    const MAX_SERIES_POINTS = 200;
    const MAX_DAY_SNAPSHOTS = 4096;
    const CAP_USD = 1_000_000;
    const LOT_USD = 100;
    const MODEL_BUNDLE_FORMAT = "olivie_finetuned_model_v1";
    const CANONICAL_HASH_ALG = "sha256_canonical_adapted_params_v1";

    const VALID_MODES = new Set([
      "1_single_day",
      "2_multi_day",
      "3_single_day_news",
      "4_multi_day_news",
    ]);

    const MODE_ALIASES = {
      "1": "1_single_day",
      "1_single_day": "1_single_day",
      single_day: "1_single_day",
      mode_1: "1_single_day",
      "2": "2_multi_day",
      "2_multi_day": "2_multi_day",
      multi_day: "2_multi_day",
      mode_2: "2_multi_day",
      "3": "3_single_day_news",
      "3_single_day_news": "3_single_day_news",
      single_day_news: "3_single_day_news",
      mode_3: "3_single_day_news",
      "4": "4_multi_day_news",
      "4_multi_day_news": "4_multi_day_news",
      multi_day_news: "4_multi_day_news",
      mode_4: "4_multi_day_news",
    };

    const COMPUTE_TARGETS = [
      {
        id: "browser_worker",
        target_id: "browser_worker",
        title: "In-Browser Sync Float64 Engine",
        label: "In-Browser Sync Float64 Engine",
        platform: "WebWorker ES2022 Float64",
        zero_install: true,
        sync_supported: true,
        description:
          "Fits a regularized linear adapter in a browser worker on the CPU.",
      },
      {
        id: "linux",
        target_id: "linux",
        title: "Linux Python CLI",
        label: "Linux Python CLI",
        platform: "Linux x86_64 / aarch64",
        zero_install: false,
        sync_supported: true,
        description:
          "Fits the NumPy adapter on a Linux CPU through the CLI or a connected Studio server.",
      },
      {
        id: "macos",
        target_id: "macos",
        title: "macOS Python CLI",
        label: "macOS Python CLI",
        platform: "macOS Python / NumPy",
        zero_install: false,
        sync_supported: true,
        description:
          "Fits the NumPy adapter on a macOS CPU through the CLI or a connected Studio server.",
      },
      {
        id: "colab",
        target_id: "colab",
        title: "Google Colab notebook example",
        label: "Google Colab notebook example",
        platform: "PyTorch notebook",
        zero_install: true,
        sync_supported: false,
        description:
          "Download a separate PyTorch example. The notebook selects its device when it runs and exports an importable bundle.",
      },
    ];

    const FEATURE_CHANNEL_NAMES = [
      "ofi_l1",
      "microprice_skew",
      "queue_imbalance_l5",
      "trade_flow_ema",
      "cross_venue_lead_lag",
      "short_momentum_ema",
      "news_hawkes_sentiment",
      "news_film_shift_beta",
      "spread_regime_interact",
      "bipower_vol_gate",
    ];

    const FEATURE_SCHEMA = [
      { idx: 0, name: "ofi_l1", group: "lob_signal_head", unit: "bp/sd" },
      { idx: 1, name: "microprice_skew", group: "lob_signal_head", unit: "bp/sd" },
      { idx: 2, name: "queue_imbalance_l5", group: "lob_signal_head", unit: "bp/sd" },
      { idx: 3, name: "spread_regime_interact", group: "lob_signal_head", unit: "bp/sd" },
      { idx: 4, name: "bipower_vol_gate", group: "lob_signal_head", unit: "bp/sd" },
      { idx: 5, name: "cross_venue_lead_lag", group: "lob_signal_head", unit: "bp/sd" },
      { idx: 6, name: "domain24_projection", group: "news_encoder", unit: "bp/sd" },
      { idx: 7, name: "macro_mood96_state", group: "news_encoder", unit: "bp/sd" },
      { idx: 8, name: "news_hawkes_sentiment", group: "news_encoder", unit: "bp/sd" },
      { idx: 9, name: "news_film_shift_beta", group: "news_encoder", unit: "bp/sd" },
    ];

    const ENCODERS_USED = [
      "Domain-24 Lexical/Entity",
      "Macro-Mood-96 State",
      "N6 FiLM Shock Gate",
      "Hawkes Cross-Day Kernel",
    ];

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

    // -------------------------------------------------------------------------
    // Numeric & Cryptographic Utilities (FIPS 180-4 SHA-256, Canonical JSON)
    // -------------------------------------------------------------------------
    function clamp(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }

    function roundDec(v, decimals = 6) {
      if (!Number.isFinite(v)) return 0.0;
      const f = 10 ** decimals;
      const r = Math.round((v + Number.EPSILON) * f) / f;
      return Object.is(r, -0) ? 0.0 : r;
    }

    const SHA256_K = new Uint32Array([
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ]);

    function sha256Hex(input) {
      const bytes =
        input instanceof Uint8Array
          ? input
          : new TextEncoder().encode(String(input ?? ""));
      const bitLenHi = Math.floor((bytes.length * 8) / 0x100000000);
      const bitLenLo = (bytes.length * 8) >>> 0;
      const padLen = ((bytes.length + 9 + 63) & ~63);
      const buf = new Uint8Array(padLen);
      buf.set(bytes, 0);
      buf[bytes.length] = 0x80;
      const dv = new DataView(buf.buffer);
      dv.setUint32(padLen - 8, bitLenHi, false);
      dv.setUint32(padLen - 4, bitLenLo, false);

      let h0 = 0x6a09e667;
      let h1 = 0xbb67ae85;
      let h2 = 0x3c6ef372;
      let h3 = 0xa54ff53a;
      let h4 = 0x510e527f;
      let h5 = 0x9b05688c;
      let h6 = 0x1f83d9ab;
      let h7 = 0x5be0cd19;
      const w = new Uint32Array(64);

      for (let off = 0; off < padLen; off += 64) {
        for (let i = 0; i < 16; i += 1) {
          w[i] = dv.getUint32(off + i * 4, false);
        }
        for (let i = 16; i < 64; i += 1) {
          const x0 = w[i - 15];
          const s0 = (((x0 >>> 7) | (x0 << 25)) ^ ((x0 >>> 18) | (x0 << 14)) ^ (x0 >>> 3)) >>> 0;
          const x1 = w[i - 2];
          const s1 = (((x1 >>> 17) | (x1 << 15)) ^ ((x1 >>> 19) | (x1 << 13)) ^ (x1 >>> 10)) >>> 0;
          w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }

        let a = h0;
        let b = h1;
        let c = h2;
        let d = h3;
        let e = h4;
        let f = h5;
        let g = h6;
        let h = h7;

        for (let i = 0; i < 64; i += 1) {
          const S1 = (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) >>> 0;
          const ch = ((e & f) ^ (~e & g)) >>> 0;
          const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
          const S0 = (((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) >>> 0;
          const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
          const temp2 = (S0 + maj) >>> 0;

          h = g;
          g = f;
          f = e;
          e = (d + temp1) >>> 0;
          d = c;
          c = b;
          b = a;
          a = (temp1 + temp2) >>> 0;
        }

        h0 = (h0 + a) >>> 0;
        h1 = (h1 + b) >>> 0;
        h2 = (h2 + c) >>> 0;
        h3 = (h3 + d) >>> 0;
        h4 = (h4 + e) >>> 0;
        h5 = (h5 + f) >>> 0;
        h6 = (h6 + g) >>> 0;
        h7 = (h7 + h) >>> 0;
      }

      return [h0, h1, h2, h3, h4, h5, h6, h7]
        .map((v) => (v >>> 0).toString(16).padStart(8, "0"))
        .join("");
    }

    function canonicalJson(val) {
      if (val === null || typeof val === "boolean" || typeof val === "string") {
        return JSON.stringify(val);
      }
      if (typeof val === "number") {
        return Number.isFinite(val) ? JSON.stringify(roundDec(val, 8)) : "null";
      }
      if (ArrayBuffer.isView(val) && !(val instanceof DataView)) {
        const arr = Array.from(val, (x) => (Number.isFinite(Number(x)) ? roundDec(Number(x), 8) : 0));
        return `[${arr.map((x) => JSON.stringify(x)).join(",")}]`;
      }
      if (Array.isArray(val)) {
        return `[${val.map((x) => canonicalJson(x)).join(",")}]`;
      }
      if (typeof val === "object") {
        const keys = Object.keys(val).sort();
        const parts = [];
        for (const k of keys) {
          if (val[k] !== undefined) {
            parts.push(`${JSON.stringify(k)}:${canonicalJson(val[k])}`);
          }
        }
        return `{${parts.join(",")}}`;
      }
      return "null";
    }

    // Exact match to Python `json.dumps({"base_model_id": ..., "adapted_params": ...}, sort_keys=True, separators=(",", ":"))`
    function pyFloatRepr(numVal) {
      const v = Object.is(numVal, -0) ? 0.0 : numVal;
      if (!Number.isFinite(v)) return "0.0";
      if (Number.isInteger(v)) return `${v}.0`;
      const s = String(v);
      // Python uses e-05 / e-06 for < 1e-4
      return s.replace(/e-([1-9])$/i, "e-0$1").replace(/e\+([1-9])$/i, "e+0$1");
    }

    function pyCanonicalJson(val) {
      if (val === null || typeof val === "boolean" || typeof val === "string") {
        return JSON.stringify(val);
      }
      if (typeof val === "number") {
        return pyFloatRepr(val);
      }
      if (Array.isArray(val)) {
        return `[${val.map((x) => pyCanonicalJson(x)).join(",")}]`;
      }
      if (typeof val === "object") {
        const keys = Object.keys(val).sort();
        const parts = [];
        for (const k of keys) {
          if (val[k] !== undefined) {
            parts.push(`${JSON.stringify(k)}:${pyCanonicalJson(val[k])}`);
          }
        }
        return `{${parts.join(",")}}`;
      }
      return "null";
    }

    function computeBundleWeightsSha256(baseModelId, adaptedParams) {
      return sha256Hex(
        pyCanonicalJson({
          base_model_id: String(baseModelId),
          adapted_params: adaptedParams,
        })
      );
    }

    // -------------------------------------------------------------------------
    // 1. Pretrained Champion Base Weights Catalog (7 Models)
    // -------------------------------------------------------------------------
    function buildBaseModelsCatalog() {
      const specs = [
        {
          model_id: "autodrive_xl_v40",
          title: "Adaptive Execution XL (v40)",
          family: "autodrive_ftl",
          param_count: 148480,
          supports_news: true,
          supports_multiday: true,
          default_lambda: 6.0,
          theta0: [0.88, 1.42, 1.08, 0.32, -0.38, 0.46, 0.24, 0.18, 0.20, -0.22],
          film_prior: { gamma0: 1.0, beta0: 0.0, shock_deleveraging0: 0.25 },
          controller_prior: { entry_threshold_bp: 1.38, inv_skew_damping: 1.36 },
          description:
            "10-member multi-family LOB blend + causal monotone recalibration + 5-copy FTL supervisor.",
        },
        {
          model_id: "n6_film_news_de",
          title: "N6 FiLM News + Homog DE",
          family: "multimodal_film_de",
          param_count: 96512,
          supports_news: true,
          supports_multiday: true,
          default_lambda: 5.0,
          theta0: [0.82, 1.28, 1.14, 0.28, -0.44, 0.42, 0.56, 0.38, 0.48, -0.40],
          film_prior: { gamma0: 1.06, beta0: 0.02, shock_deleveraging0: 0.36 },
          controller_prior: { entry_threshold_bp: 1.32, inv_skew_damping: 1.40 },
          description:
            "Degree-1 homogeneous differential-equation LOB dynamics modulated by N6 FiLM news shock gates.",
        },
        {
          model_id: "mm96_mood_dp_de",
          title: "Macro-Mood-96 + Homog DE + Bellman DP",
          family: "multimodal_mm96_dp",
          param_count: 184320,
          supports_news: true,
          supports_multiday: true,
          default_lambda: 4.5,
          theta0: [0.86, 1.34, 1.18, 0.34, -0.46, 0.52, 0.44, 0.62, 0.54, -0.36],
          film_prior: { gamma0: 1.04, beta0: 0.01, shock_deleveraging0: 0.34 },
          controller_prior: { entry_threshold_bp: 1.40, inv_skew_damping: 1.50 },
          description:
            "96-channel odd/even Macro-Mood state + Hawkes narrative carry + Bellman QVI dynamic programming.",
        },
        {
          model_id: "resattn_mm_dp_de",
          title: "ResAttn Multimodal + Homog DE + DP",
          family: "multimodal_resattn",
          param_count: 132096,
          supports_news: true,
          supports_multiday: true,
          default_lambda: 5.5,
          theta0: [0.84, 1.30, 1.12, 0.30, -0.42, 0.44, 0.50, 0.46, 0.42, -0.34],
          film_prior: { gamma0: 1.03, beta0: 0.0, shock_deleveraging0: 0.32 },
          controller_prior: { entry_threshold_bp: 1.36, inv_skew_damping: 1.46 },
          description:
            "Book-to-news residual cross-attention + homogeneous Kramers-Langevin DE + DP inventory control.",
        },
        {
          model_id: "lob_homog_de_dv",
          title: "Dual-Venue Deep LOB + Homog DE",
          family: "lob_homog_de",
          param_count: 68608,
          supports_news: false,
          supports_multiday: true,
          default_lambda: 7.0,
          theta0: [0.92, 1.18, 1.32, 0.38, -0.52, 0.58, 0.0, 0.0, 0.0, 0.0],
          film_prior: { gamma0: 1.0, beta0: 0.0, shock_deleveraging0: 0.20 },
          controller_prior: { entry_threshold_bp: 1.48, inv_skew_damping: 1.58 },
          description:
            "Z2-symmetric dual-venue depth-10 LOB perception + homogeneous restoring-velocity DE.",
        },
        {
          model_id: "multiday_lob_ts28",
          title: "Multi-Day LOB TS28 Trunk",
          family: "multiday_lob_ts28",
          param_count: 112640,
          supports_news: false,
          supports_multiday: true,
          default_lambda: 5.0,
          theta0: [0.94, 1.36, 1.22, 0.35, -0.40, 0.48, 0.0, 0.0, 0.0, 0.0],
          film_prior: { gamma0: 1.0, beta0: 0.0, shock_deleveraging0: 0.22 },
          controller_prior: { entry_threshold_bp: 1.38, inv_skew_damping: 1.44 },
          description:
            "28-channel multi-horizon temporal trunk trained across multi-day recorded-tick cohorts.",
        },
        {
          model_id: "autodrive_l_v40",
          title: "Adaptive Execution L (v40 Fast)",
          family: "autodrive_fast",
          param_count: 82944,
          supports_news: true,
          supports_multiday: true,
          default_lambda: 6.5,
          theta0: [0.85, 1.38, 1.04, 0.26, -0.34, 0.38, 0.16, 0.12, 0.14, -0.12],
          film_prior: { gamma0: 1.0, beta0: 0.0, shock_deleveraging0: 0.18 },
          controller_prior: { entry_threshold_bp: 1.30, inv_skew_damping: 1.30 },
          description:
            "Low-latency single-pass multi-family blend + causal monotone recalibration.",
        },
      ];

      return specs.map((s) => {
        const namedWeights = {};
        for (let i = 0; i < FEATURE_SCHEMA.length; i += 1) {
          namedWeights[FEATURE_SCHEMA[i].name] = s.theta0[i];
        }
        const sha = sha256Hex(
          canonicalJson({
            model_id: s.model_id,
            family: s.family,
            param_count: s.param_count,
            theta0: s.theta0,
            film_prior: s.film_prior,
            controller_prior: s.controller_prior,
          })
        );
        return {
          id: s.model_id,
          model_id: s.model_id,
          name: s.title,
          title: s.title,
          family: s.family,
          param_count: s.param_count,
          pretrained_sha256: sha,
          supports_news: s.supports_news,
          supports_multiday: s.supports_multiday,
          default_lambda: s.default_lambda,
          feature_names: FEATURE_SCHEMA.map((f) => f.name),
          theta0: s.theta0.slice(),
          pretrained_weights: namedWeights,
          film_prior: { ...s.film_prior },
          controller_prior: { ...s.controller_prior },
          description: s.description,
        };
      });
    }

    const BASE_MODELS_CATALOG = buildBaseModelsCatalog();
    const BASE_MODELS_MAP = new Map(BASE_MODELS_CATALOG.map((m) => [m.model_id, m]));

    function listFinetuneBaseModels() {
      return {
        base_models: BASE_MODELS_CATALOG.map((m) => ({
          ...m,
          theta0: m.theta0.slice(),
          pretrained_weights: { ...m.pretrained_weights },
          film_prior: { ...m.film_prior },
          controller_prior: { ...m.controller_prior },
        })),
        compute_targets: COMPUTE_TARGETS.map((t) => ({ ...t })),
        feature_schema: FEATURE_SCHEMA.map((f) => ({ ...f })),
        presets: [
          {
            id: "preset_1day_fit",
            title: "1-Day Macro Catalyst Sample (2024-09-17)",
            day_count: 1,
            days_utc: ["2024-09-17"],
          },
          {
            id: "preset_3day_pack",
            title: "3-Day Multi-Regime Pack (2024-09-16 .. 2024-09-18)",
            day_count: 3,
            days_utc: ["2024-09-16", "2024-09-17", "2024-09-18"],
          },
          {
            id: "preset_eval_unseen_day",
            title: "Disjoint Target Holdout Day (2024-09-19)",
            day_count: 1,
            days_utc: ["2024-09-19"],
          },
        ],
      };
    }

    // -------------------------------------------------------------------------
    // 2. Pure-JS Synchronous RFC 1951 DEFLATE & RFC 1952 GZIP + .npz / .txt.gz
    // -------------------------------------------------------------------------
    const FIXED_LIT_TREE = (() => {
      const lengths = new Uint8Array(288);
      for (let i = 0; i <= 143; i += 1) lengths[i] = 8;
      for (let i = 144; i <= 255; i += 1) lengths[i] = 9;
      for (let i = 256; i <= 279; i += 1) lengths[i] = 7;
      for (let i = 280; i <= 287; i += 1) lengths[i] = 8;
      return buildHuffmanTable(lengths);
    })();

    const FIXED_DIST_TREE = (() => {
      const lengths = new Uint8Array(32);
      lengths.fill(5);
      return buildHuffmanTable(lengths);
    })();

    const LEN_BASE = new Uint16Array([
      3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31,
      35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258,
    ]);
    const LEN_EXTRA = new Uint8Array([
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2,
      3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0,
    ]);
    const DIST_BASE = new Uint16Array([
      1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193,
      257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
    ]);
    const DIST_EXTRA = new Uint8Array([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6,
      7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13,
    ]);
    const CL_ORDER = new Uint8Array([
      16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
    ]);

    function buildHuffmanTable(lengths) {
      let maxBits = 0;
      for (let i = 0; i < lengths.length; i += 1) {
        if (lengths[i] > maxBits) maxBits = lengths[i];
      }
      if (maxBits === 0) {
        return { maxBits: 1, table: new Int32Array([0, 0]) };
      }
      const count = new Int32Array(maxBits + 1);
      for (let i = 0; i < lengths.length; i += 1) {
        if (lengths[i] > 0) count[lengths[i]] += 1;
      }
      const nextCode = new Int32Array(maxBits + 1);
      let code = 0;
      for (let bits = 1; bits <= maxBits; bits += 1) {
        code = (code + count[bits - 1]) << 1;
        nextCode[bits] = code;
      }
      const size = 1 << maxBits;
      const table = new Int32Array(size);
      table.fill(-1);
      for (let sym = 0; sym < lengths.length; sym += 1) {
        const len = lengths[sym];
        if (len === 0) continue;
        const c = nextCode[len]++;
        let rev = 0;
        for (let b = 0; b < len; b += 1) {
          rev = (rev << 1) | ((c >>> b) & 1);
        }
        const entry = (sym << 8) | len;
        const step = 1 << len;
        for (let idx = rev; idx < size; idx += step) {
          table[idx] = entry;
        }
      }
      return { maxBits, table };
    }

    function inflateRawSync(srcBytes) {
      const src = srcBytes instanceof Uint8Array ? srcBytes : new Uint8Array(srcBytes);
      let pos = 0;
      let bitBuf = 0;
      let bitCnt = 0;

      let outCap = Math.min(Math.max(4096, src.length * 4), 64 * 1024 * 1024);
      let out = new Uint8Array(outCap);
      let outPos = 0;

      const ensureOut = (extra) => {
        const needed = outPos + extra;
        if (needed > MAX_DECOMPRESSED_BYTES) {
          throw new Error("Decompressed stream exceeds 1 GiB safety cap");
        }
        if (needed <= out.length) return;
        let nextCap = out.length;
        while (nextCap < needed) {
          nextCap = Math.min(MAX_DECOMPRESSED_BYTES, nextCap * 2);
        }
        const grown = new Uint8Array(nextCap);
        grown.set(out.subarray(0, outPos), 0);
        out = grown;
      };

      const ensureBits = (n) => {
        while (bitCnt < n) {
          if (pos >= src.length) {
            throw new Error("Truncated DEFLATE compressed stream");
          }
          bitBuf |= src[pos++] << bitCnt;
          bitCnt += 8;
        }
      };

      const readBits = (n) => {
        if (n === 0) return 0;
        ensureBits(n);
        const val = bitBuf & ((1 << n) - 1);
        bitBuf >>>= n;
        bitCnt -= n;
        return val;
      };

      const decodeSym = (huff) => {
        const { maxBits, table } = huff;
        while (bitCnt < maxBits && pos < src.length) {
          bitBuf |= src[pos++] << bitCnt;
          bitCnt += 8;
        }
        const entry = table[bitBuf & ((1 << maxBits) - 1)];
        if (entry < 0) {
          throw new Error("Invalid Huffman code in DEFLATE stream");
        }
        const len = entry & 0xff;
        if (bitCnt < len) {
          throw new Error("Truncated Huffman symbol in DEFLATE stream");
        }
        bitBuf >>>= len;
        bitCnt -= len;
        return entry >>> 8;
      };

      let bfinal = 0;
      while (bfinal === 0) {
        bfinal = readBits(1);
        const btype = readBits(2);

        if (btype === 0) {
          bitBuf = 0;
          bitCnt = 0;
          if (pos + 4 > src.length) {
            throw new Error("Truncated uncompressed DEFLATE block header");
          }
          const len = src[pos] | (src[pos + 1] << 8);
          const nlen = src[pos + 2] | (src[pos + 3] << 8);
          pos += 4;
          if ((len ^ 0xffff) !== nlen) {
            throw new Error("Corrupted uncompressed DEFLATE block length complement");
          }
          if (pos + len > src.length) {
            throw new Error("Truncated uncompressed DEFLATE block body");
          }
          ensureOut(len);
          out.set(src.subarray(pos, pos + len), outPos);
          pos += len;
          outPos += len;
        } else if (btype === 1 || btype === 2) {
          let litTree = FIXED_LIT_TREE;
          let distTree = FIXED_DIST_TREE;

          if (btype === 2) {
            const hlit = readBits(5) + 257;
            const hdist = readBits(5) + 1;
            const hclen = readBits(4) + 4;
            const clLengths = new Uint8Array(19);
            for (let i = 0; i < hclen; i += 1) {
              clLengths[CL_ORDER[i]] = readBits(3);
            }
            const clTree = buildHuffmanTable(clLengths);
            const totalCodes = hlit + hdist;
            const lengths = new Uint8Array(totalCodes);
            let idx = 0;
            while (idx < totalCodes) {
              const sym = decodeSym(clTree);
              if (sym < 16) {
                lengths[idx++] = sym;
              } else if (sym === 16) {
                if (idx === 0) throw new Error("Invalid DEFLATE repeat code 16 at index 0");
                const prev = lengths[idx - 1];
                const rep = readBits(2) + 3;
                for (let r = 0; r < rep && idx < totalCodes; r += 1) lengths[idx++] = prev;
              } else if (sym === 17) {
                const rep = readBits(3) + 3;
                for (let r = 0; r < rep && idx < totalCodes; r += 1) lengths[idx++] = 0;
              } else if (sym === 18) {
                const rep = readBits(7) + 11;
                for (let r = 0; r < rep && idx < totalCodes; r += 1) lengths[idx++] = 0;
              } else {
                throw new Error("Invalid DEFLATE code-length symbol");
              }
            }
            litTree = buildHuffmanTable(lengths.subarray(0, hlit));
            distTree = buildHuffmanTable(lengths.subarray(hlit, totalCodes));
          }

          while (true) {
            const sym = decodeSym(litTree);
            if (sym < 256) {
              ensureOut(1);
              out[outPos++] = sym;
            } else if (sym === 256) {
              break;
            } else {
              const lIdx = sym - 257;
              if (lIdx < 0 || lIdx >= LEN_BASE.length) {
                throw new Error("Invalid DEFLATE match length symbol");
              }
              const copyLen = LEN_BASE[lIdx] + readBits(LEN_EXTRA[lIdx]);
              const dSym = decodeSym(distTree);
              if (dSym < 0 || dSym >= DIST_BASE.length) {
                throw new Error("Invalid DEFLATE distance symbol");
              }
              const dist = DIST_BASE[dSym] + readBits(DIST_EXTRA[dSym]);
              if (dist > outPos) {
                throw new Error("DEFLATE distance back-reference exceeds output start");
              }
              ensureOut(copyLen);
              let srcIdx = outPos - dist;
              for (let k = 0; k < copyLen; k += 1) {
                out[outPos++] = out[srcIdx++];
              }
            }
          }
        } else {
          throw new Error("Invalid DEFLATE block type 3");
        }
      }

      return out.subarray(0, outPos);
    }

    function gunzipSync(srcBytes) {
      const bytes = srcBytes instanceof Uint8Array ? srcBytes : new Uint8Array(srcBytes);
      if (bytes.length < 18 || bytes[0] !== 0x1f || bytes[1] !== 0x8b || bytes[2] !== 0x08) {
        throw new Error("Invalid GZIP magic header");
      }
      const flg = bytes[3];
      let p = 10;
      if (flg & 0x04) {
        if (p + 2 > bytes.length) throw new Error("Truncated GZIP FEXTRA");
        const xlen = bytes[p] | (bytes[p + 1] << 8);
        p += 2 + xlen;
      }
      if (flg & 0x08) {
        while (p < bytes.length && bytes[p] !== 0) p += 1;
        p += 1;
      }
      if (flg & 0x10) {
        while (p < bytes.length && bytes[p] !== 0) p += 1;
        p += 1;
      }
      if (flg & 0x02) {
        p += 2;
      }
      if (p >= bytes.length - 8) {
        throw new Error("Truncated GZIP payload");
      }
      return inflateRawSync(bytes.subarray(p, bytes.length - 8));
    }

    function float16ToFloat64(bits) {
      const sign = bits & 0x8000 ? -1.0 : 1.0;
      const exp = (bits >> 10) & 0x1f;
      const frac = bits & 0x03ff;
      if (exp === 0) return frac === 0 ? 0.0 : sign * 2 ** -14 * (frac / 1024.0);
      if (exp === 31) return frac === 0 ? sign * Infinity : NaN;
      return sign * 2 ** (exp - 15) * (1.0 + frac / 1024.0);
    }

    function readZipEntriesSync(bytesIn) {
      const bytes = bytesIn instanceof Uint8Array ? bytesIn : new Uint8Array(bytesIn);
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (bytes.byteLength < 22 || dv.getUint32(0, true) !== 0x04034b50) {
        throw new Error("Corrupted or invalid .npz ZIP archive");
      }
      const minSearch = Math.max(0, bytes.byteLength - 65558);
      let eocdPos = -1;
      for (let pos = bytes.byteLength - 22; pos >= minSearch; pos -= 1) {
        if (dv.getUint32(pos, true) === 0x06054b50) {
          eocdPos = pos;
          break;
        }
      }
      if (eocdPos < 0) throw new Error("Corrupted .npz archive: Central Directory missing");

      let cdCount = dv.getUint16(eocdPos + 10, true);
      let cdSize = dv.getUint32(eocdPos + 12, true);
      let cdOffset = dv.getUint32(eocdPos + 16, true);
      if (
        (cdOffset === 0xffffffff || cdCount === 0xffff) &&
        eocdPos >= 20 &&
        dv.getUint32(eocdPos - 20, true) === 0x07064b50
      ) {
        const z64Off = Number(dv.getBigUint64(eocdPos - 12, true));
        if (z64Off >= 0 && z64Off + 56 <= bytes.byteLength && dv.getUint32(z64Off, true) === 0x06064b50) {
          cdCount = Number(dv.getBigUint64(z64Off + 32, true));
          cdSize = Number(dv.getBigUint64(z64Off + 40, true));
          cdOffset = Number(dv.getBigUint64(z64Off + 48, true));
        }
      }
      if (cdOffset + cdSize > bytes.byteLength) {
        throw new Error("Corrupted .npz archive: Central Directory out of bounds");
      }

      const decoder = new TextDecoder("utf-8");
      const entries = new Map();
      let ptr = cdOffset;
      for (let i = 0; i < cdCount && ptr + 46 <= bytes.byteLength; i += 1) {
        if (dv.getUint32(ptr, true) !== 0x02014b50) {
          throw new Error("Corrupted .npz Central Directory header");
        }
        const method = dv.getUint16(ptr + 10, true);
        let compSize = dv.getUint32(ptr + 20, true);
        let uncompSize = dv.getUint32(ptr + 24, true);
        const nameLen = dv.getUint16(ptr + 28, true);
        const extraLen = dv.getUint16(ptr + 30, true);
        const commentLen = dv.getUint16(ptr + 32, true);
        let localOffset = dv.getUint32(ptr + 42, true);
        const rawName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));

        if (compSize === 0xffffffff || uncompSize === 0xffffffff || localOffset === 0xffffffff) {
          let ep = ptr + 46 + nameLen;
          const epEnd = ep + extraLen;
          while (ep + 4 <= epEnd) {
            const headerId = dv.getUint16(ep, true);
            const dataSize = dv.getUint16(ep + 2, true);
            if (headerId === 0x0001) {
              let zp = ep + 4;
              if (uncompSize === 0xffffffff && zp + 8 <= ep + 4 + dataSize) {
                uncompSize = Number(dv.getBigUint64(zp, true));
                zp += 8;
              }
              if (compSize === 0xffffffff && zp + 8 <= ep + 4 + dataSize) {
                compSize = Number(dv.getBigUint64(zp, true));
                zp += 8;
              }
              if (localOffset === 0xffffffff && zp + 8 <= ep + 4 + dataSize) {
                localOffset = Number(dv.getBigUint64(zp, true));
              }
              break;
            }
            ep += 4 + dataSize;
          }
        }
        ptr += 46 + nameLen + extraLen + commentLen;

        if (localOffset + 30 > bytes.byteLength || dv.getUint32(localOffset, true) !== 0x04034b50) {
          throw new Error(`Corrupted local ZIP header for ${rawName}`);
        }
        const lNameLen = dv.getUint16(localOffset + 26, true);
        const lExtraLen = dv.getUint16(localOffset + 28, true);
        const dataStart = localOffset + 30 + lNameLen + lExtraLen;
        if (dataStart + compSize > bytes.byteLength) {
          throw new Error(`Truncated .npz entry payload for ${rawName}`);
        }
        const compSlice = bytes.subarray(dataStart, dataStart + compSize);
        let dataBytes;
        if (method === 0) {
          dataBytes = compSlice;
        } else if (method === 8) {
          dataBytes = inflateRawSync(compSlice);
        } else {
          throw new Error(`Unsupported ZIP compression method ${method} in .npz`);
        }
        const key = rawName.endsWith(".npy") ? rawName.slice(0, -4) : rawName;
        entries.set(key, dataBytes);
      }
      return entries;
    }

    function parseNpyArraySync(u8) {
      if (
        u8.byteLength < 10 ||
        u8[0] !== 0x93 ||
        u8[1] !== 78 ||
        u8[2] !== 85 ||
        u8[3] !== 77 ||
        u8[4] !== 80 ||
        u8[5] !== 89
      ) {
        throw new Error("Invalid NumPy .npy magic header");
      }
      const major = u8[6];
      const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
      let hdrLen;
      let hdrOffset;
      if (major === 1) {
        hdrLen = dv.getUint16(8, true);
        hdrOffset = 10;
      } else if (major === 2 || major === 3) {
        hdrLen = dv.getUint32(8, true);
        hdrOffset = 12;
      } else {
        throw new Error(`Unsupported .npy format version ${major}`);
      }
      const dataOffset = hdrOffset + hdrLen;
      if (dataOffset > u8.byteLength) throw new Error("Truncated .npy header");

      const hdrStr = new TextDecoder("utf-8").decode(u8.subarray(hdrOffset, dataOffset));
      const descrMatch = hdrStr.match(/'descr'\s*:\s*'([^']+)'/);
      const fortranMatch = hdrStr.match(/'fortran_order'\s*:\s*(True|False)/);
      const shapeMatch = hdrStr.match(/'shape'\s*:\s*\(([^)]*)\)/);
      if (!descrMatch || !shapeMatch) throw new Error("Malformed .npy header dictionary");

      const descr = descrMatch[1];
      if (descr.includes("O")) {
        throw new Error("Zero-pickle policy: Python object/pickle arrays rejected in .npz");
      }
      const fortranOrder = fortranMatch ? fortranMatch[1] === "True" : false;
      const shape = shapeMatch[1]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => Number(s));

      const totalElems = shape.length === 0 ? 1 : shape.reduce((a, b) => a * b, 1);
      const body = u8.subarray(dataOffset);
      const bdv = new DataView(body.buffer, body.byteOffset, body.byteLength);

      if (descr.includes("S") || descr.includes("U") || descr.includes("a")) {
        return {
          descr,
          shape,
          isFloating: false,
          isString: true,
          rawBytes: body,
          text: descr.includes("U")
            ? Array.from({ length: Math.floor(body.byteLength / 4) }, (_, i) =>
                String.fromCodePoint(bdv.getUint32(i * 4, !descr.startsWith(">")))
              )
                .join("")
                .replace(/\x00+$/, "")
            : new TextDecoder("utf-8").decode(body).replace(/\x00+$/, ""),
        };
      }

      const littleEndian = !descr.startsWith(">");
      const kind = descr.replace(/^[<>|=]/, "");
      const out = new Float64Array(totalElems);
      const isFloating = kind.startsWith("f");
      const elemBytes = Number(kind.slice(1)) || 1;
      if (body.byteLength < totalElems * elemBytes) {
        throw new Error(`Truncated .npy payload for dtype ${descr}`);
      }

      const readElem = (idx) => {
        switch (kind) {
          case "f8":
            return bdv.getFloat64(idx * 8, littleEndian);
          case "f4":
            return bdv.getFloat32(idx * 4, littleEndian);
          case "f2":
            return float16ToFloat64(bdv.getUint16(idx * 2, littleEndian));
          case "i8":
            return Number(bdv.getBigInt64(idx * 8, littleEndian));
          case "u8":
            return Number(bdv.getBigUint64(idx * 8, littleEndian));
          case "i4":
            return bdv.getInt32(idx * 4, littleEndian);
          case "u4":
            return bdv.getUint32(idx * 4, littleEndian);
          case "i2":
            return bdv.getInt16(idx * 2, littleEndian);
          case "u2":
            return bdv.getUint16(idx * 2, littleEndian);
          case "i1":
            return bdv.getInt8(idx);
          case "u1":
          case "b1":
            return bdv.getUint8(idx);
          default:
            throw new Error(`Unsupported .npy numeric dtype: ${descr}`);
        }
      };

      if (fortranOrder && shape.length === 2) {
        const [rows, cols] = shape;
        for (let r = 0; r < rows; r += 1) {
          for (let c = 0; c < cols; c += 1) {
            out[r * cols + c] = readElem(c * rows + r);
          }
        }
      } else {
        for (let i = 0; i < totalElems; i += 1) out[i] = readElem(i);
      }
      return { descr, shape, isFloating, isString: false, data: out, rawBytes: body };
    }

    function arrayMedianSorted(sorted) {
      const n = sorted.length;
      if (n === 0) return 0.0;
      const mid = n >> 1;
      return (n & 1) === 1 ? sorted[mid] : 0.5 * (sorted[mid - 1] + sorted[mid]);
    }

    function inferDateUtcFromFilename(filename) {
      if (!filename) return null;
      const m = String(filename).match(/(20\d{2})[-_]?(\d{2})[-_]?(\d{2})/);
      if (!m) return null;
      const yr = Number(m[1]);
      const mo = Number(m[2]);
      const dy = Number(m[3]);
      if (yr >= 2015 && yr <= 2036 && mo >= 1 && mo <= 12 && dy >= 1 && dy <= 31) {
        return `${String(yr).padStart(4, "0")}-${String(mo).padStart(2, "0")}-${String(dy).padStart(2, "0")}`;
      }
      return null;
    }

    function inferDateUtcFromEpochVal(tsVal) {
      if (!Number.isFinite(tsVal) || tsVal <= 0) return null;
      let ms = null;
      if (tsVal > 1e16) ms = tsVal * 1e-6;
      else if (tsVal > 1e13) ms = tsVal * 1e-3;
      else if (tsVal > 1e11) ms = tsVal;
      else if (tsVal > 1.4e9 && tsVal < 2.2e9) ms = tsVal * 1e3;
      if (ms !== null && ms >= Date.UTC(2015, 0, 1) && ms <= Date.UTC(2036, 11, 31)) {
        return new Date(Math.floor(ms)).toISOString().slice(0, 10);
      }
      return null;
    }

    function dayOriginSecFromUtc(dayUtc) {
      const clean = String(dayUtc).replace(/-/g, "");
      const yr = Number(clean.slice(0, 4)) || 2024;
      const mo = Number(clean.slice(4, 6)) || 9;
      const dy = Number(clean.slice(6, 8)) || 17;
      return Math.floor(Date.UTC(yr, mo - 1, dy, 0, 0, 0) / 1000);
    }

    function secOfDayToIsoUtc(dayUtc, secOfDay) {
      const clampedSec = clamp(Math.floor(secOfDay), 0, 86399);
      const hh = String(Math.floor(clampedSec / 3600)).padStart(2, "0");
      const mm = String(Math.floor((clampedSec % 3600) / 60)).padStart(2, "0");
      const ss = String(clampedSec % 60).padStart(2, "0");
      return `${dayUtc}T${hh}:${mm}:${ss}Z`;
    }

    function nsOrTsToSecOfDay(value, originSec) {
      if (!Number.isFinite(value)) return NaN;
      // Explicit relative seconds or an absolute exchange/receipt timestamp in s, ms, µs or ns.
      if (value < 86400) return value;
      const scale = value > 1e16 ? 1e-9 : value > 1e13 ? 1e-6 : value > 1e11 ? 1e-3 : 1;
      return value * scale - originSec;
    }

    function finalizeDaySession({
      dayUtc,
      filename,
      tickSize,
      rawRows,
      tList,
      b0List,
      a0List,
      bsList,
      asList,
      i5List,
      tfList,
      sourceKind,
      fingerprint,
    }) {
      // Recorder files may include warm-up events just outside the named UTC session.
      let first = 0;
      let end = tList.length;
      for (let i = 0; i < tList.length; i++) {
        if (!Number.isFinite(tList[i]) || (i > 0 && tList[i] < tList[i - 1])) {
          throw new Error(`Non-monotonic or missing observation time in ${filename}`);
        }
      }
      while (first < end && tList[first] < 0) first++;
      while (end > first && tList[end - 1] >= 86400) end--;
      const mRaw = end - first;
      if (mRaw < 4) throw new Error(`Day file ${filename} contains fewer than 4 valid L2 snapshots on ${dayUtc}`);

      // Uniform retention includes both observed endpoints and never exceeds the memory cap.
      const n = Math.min(mRaw, MAX_DAY_SNAPSHOTS);
      const indices = Array.from({ length: n }, (_, i) => first + Math.floor(i * (mRaw - 1) / (n - 1)));
      const tSec = new Float64Array(n);
      const bid0 = new Float64Array(n);
      const ask0 = new Float64Array(n);
      const bidSz0 = new Float64Array(n);
      const askSz0 = new Float64Array(n);
      const imb5 = new Float64Array(n);
      const trdFlow = new Float64Array(n);

      for (let k = 0; k < n; k += 1) {
        const srcIdx = indices[k];
        const prevSrc = k > 0 ? indices[k - 1] + 1 : srcIdx;
        let aggFlow = 0.0;
        for (let j = prevSrc; j <= srcIdx; j += 1) {
          const tfv = Number(tfList[j]);
          if (Number.isFinite(tfv)) aggFlow += tfv;
        }
        const rawBs = Number(bsList[srcIdx]);
        const rawAs = Number(asList[srcIdx]);
        const rawImb = Number(i5List[srcIdx]);
        tSec[k] = tList[srcIdx];
        bid0[k] = b0List[srcIdx];
        ask0[k] = a0List[srcIdx];
        bidSz0[k] = Math.max(Number.isFinite(rawBs) ? rawBs : 25000.0, 100.0);
        askSz0[k] = Math.max(Number.isFinite(rawAs) ? rawAs : 25000.0, 100.0);
        imb5[k] = Number.isFinite(rawImb) ? clamp(rawImb, -1.0, 1.0) : 0.0;
        trdFlow[k] = aggFlow;
      }

      const asofStartSec = tSec[0];
      const asofEndSec = tSec[n - 1];

      const mids = new Float64Array(n);
      const sprBps = new Float64Array(n);
      let sumLr2 = 0.0;
      for (let i = 0; i < n; i += 1) {
        mids[i] = 0.5 * (bid0[i] + ask0[i]);
        sprBps[i] = (1e4 * (ask0[i] - bid0[i])) / Math.max(mids[i], 1.0);
        if (i > 0) {
          const lr = Math.log(Math.max(mids[i], 1.0) / Math.max(mids[i - 1], 1.0));
          sumLr2 += lr * lr;
        }
      }
      const sprSorted = Float64Array.from(sprBps).sort();
      const medSpr = arrayMedianSorted(sprSorted);
      const rvBps = Math.sqrt(sumLr2) * 1e4;
      const midOpen = mids[0];
      const midClose = mids[n - 1];
      const retBps = midOpen > 0.0 ? ((midClose - midOpen) / midOpen) * 1e4 : 0.0;
      const regimeLabel =
        rvBps >= 220.0 || medSpr >= 2.2
          ? "Elevated Volatility / Reversion"
          : medSpr <= 0.12
            ? "Tight-Tick Maker Regime"
            : "Active Two-Sided Flow";

      return {
        day_utc: dayUtc,
        dayCode: dayUtc.replace(/-/g, ""),
        filename,
        tickSize,
        n,
        rawRows,
        observedSnapshots: mRaw,
        tSec,
        bid0,
        ask0,
        bidSz0,
        askSz0,
        imb5,
        trdFlow,
        leadLagBp: new Float64Array(n),
        asof_start_utc: secOfDayToIsoUtc(dayUtc, asofStartSec),
        asof_end_utc: secOfDayToIsoUtc(dayUtc, asofEndSec),
        asofStartSec,
        asofEndSec,
        source_kind: sourceKind,
        fingerprint: fingerprint || sha256Hex(`${dayUtc}:${filename}:${rawRows}:${roundDec(midOpen, 2)}:${roundDec(midClose, 2)}`),
        day_summary: {
          day_utc: dayUtc,
          day_label: dayUtc,
          filename,
          tick_count: Math.max(rawRows, n),
          n_events: Math.max(rawRows, n),
          asof_start_utc: secOfDayToIsoUtc(dayUtc, asofStartSec),
          asof_end_utc: secOfDayToIsoUtc(dayUtc, asofEndSec),
          mid_open: roundDec(midOpen, 2),
          mid_close: roundDec(midClose, 2),
          return_bps: roundDec(retBps, 2),
          realized_vol_bps: roundDec(rvBps, 2),
          median_spread_bps: roundDec(medSpr, 4),
          regime_label: regimeLabel,
          source_kind: sourceKind,
        },
      };
    }

    const CPP_HDR_RE =
      /type:\s*(OrderbookSnapshot|OrderbookClear|Trades)\b.*?receive_time:\s*(\d{2})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2}):(\d{2})\.(\d{1,6})/;
    const CPP_TRD_RE = /\{\s*(Bid|Ask)\s+([+-]?\d+(?:\.\d+)?)\s+([+-]?\d+(?:\.\d+)?)\s*\}/g;

    const ZIP_FORBIDDEN_EXTENSIONS = [
      ".pkl", ".pickle", ".dill", ".joblib", ".pt", ".pth", ".ckpt",
      ".exe", ".dll", ".so", ".dylib", ".sh", ".bat", ".cmd", ".ps1", ".py", ".js",
    ];
    const ZIP_ALLOWED_INNER_EXTENSIONS = [
      ".txt.gz", ".txt", ".csv.gz", ".csv", ".npz", ".json.gz", ".json", ".jsonl.gz", ".jsonl",
    ];
    const MAX_ZIP_ENTRIES = 128;

    function isNewsOnlyArchiveFilename(name) {
      const lower = String(name || "").toLowerCase();
      if (lower.includes("bitmex") || lower.includes("deribit") || lower.includes("binance") || lower.includes("xbtusd") || lower.includes("btc-perpetual")) {
        return false;
      }
      return (
        (lower.endsWith(".jsonl") || lower.endsWith(".jsonl.gz") || lower.endsWith(".json") || lower.endsWith(".txt")) &&
        (lower.includes("news") || lower.includes("headline") || lower.includes("macro") || lower.includes("feed"))
      );
    }

    function normalizeZipInnerFilename(rawName) {
      const normalized = String(rawName || "").replace(/\\/g, "/");
      if (!normalized || normalized.endsWith("/")) return null;
      if (normalized.includes("\x00")) throw new Error(`Null byte in ZIP entry name: ${rawName}`);
      if (normalized.startsWith("/") || /^[A-Za-z]:/.test(normalized)) {
        throw new Error(`Absolute path forbidden inside ZIP archive: ${rawName}`);
      }
      const parts = normalized.split("/").filter(Boolean);
      if (!parts.length) return null;
      if (parts.some((p) => p === "..")) {
        throw new Error(`Path traversal forbidden inside ZIP archive: ${rawName}`);
      }
      if (parts[0] === "__MACOSX") return null;
      const leaf = parts[parts.length - 1];
      if (!leaf || leaf === ".DS_Store" || leaf.startsWith("._") || leaf.startsWith(".")) return null;
      const lowerLeaf = leaf.toLowerCase();
      if (ZIP_FORBIDDEN_EXTENSIONS.some((ext) => lowerLeaf.endsWith(ext))) {
        throw new Error(`Forbidden unsafe file inside ZIP archive: ${leaf}`);
      }
      if (!ZIP_ALLOWED_INNER_EXTENSIONS.some((ext) => lowerLeaf.endsWith(ext))) {
        return null;
      }
      if (!inferDateUtcFromFilename(leaf) && parts.length > 1) {
        const parentDay = inferDateUtcFromFilename(parts.slice(0, -1).join("_"));
        if (parentDay) {
          return `${parentDay.replace(/-/g, "")}_${leaf}`;
        }
      }
      return leaf;
    }

    function expandZipArchivePayloadSync(archiveName, rawBuffer) {
      const bytes =
        rawBuffer instanceof Uint8Array
          ? rawBuffer
          : rawBuffer instanceof ArrayBuffer
            ? new Uint8Array(rawBuffer)
            : ArrayBuffer.isView(rawBuffer)
              ? new Uint8Array(rawBuffer.buffer, rawBuffer.byteOffset, rawBuffer.byteLength)
              : null;
      if (!bytes || bytes.byteLength < 22) {
        throw new Error(`Corrupted or empty .zip archive: ${archiveName}`);
      }
      const rawEntries = readZipEntriesSync(bytes);
      const marketItems = [];
      const newsChunks = [];
      let totalUncomp = 0;
      let count = 0;
      for (const [rawEntryName, entryBytes] of rawEntries.entries()) {
        count += 1;
        if (count > MAX_ZIP_ENTRIES) {
          throw new Error(`ZIP archive ${archiveName} exceeds ${MAX_ZIP_ENTRIES}-file safety limit`);
        }
        const cleanLeaf = normalizeZipInnerFilename(rawEntryName);
        if (!cleanLeaf) continue;
        totalUncomp += entryBytes.byteLength;
        if (totalUncomp > MAX_DECOMPRESSED_BYTES) {
          throw new Error(`ZIP archive ${archiveName} exceeds decompressed safety limit`);
        }
        if (isNewsOnlyArchiveFilename(cleanLeaf)) {
          try {
            const txt = new TextDecoder("utf-8").decode(entryBytes).trim();
            if (txt) newsChunks.push(txt);
          } catch {
            // Skip unreadable news sidecar
          }
          continue;
        }
        marketItems.push({
          filename: cleanLeaf,
          buffer: entryBytes,
        });
      }
      if (!marketItems.length) {
        throw new Error(
          `ZIP archive ${archiveName} contained no supported market tape files (.txt.gz, .txt, .csv, .npz, .json, .jsonl).`
        );
      }
      return { marketItems, newsText: newsChunks.join("\n") };
    }

    function parseSingleFileBufferSync(filenameRaw, rawBuffer, fallbackIndex = 0, declaredDay = null) {
      const filename = String(filenameRaw || `uploaded_day_${fallbackIndex + 1}.npz`)
        .trim()
        .replace(/^.*[\\/]/, "");
      if (!filename || filename.includes("\x00") || filename.startsWith(".")) {
        throw new Error(`Invalid upload filename: ${filenameRaw}`);
      }
      const bytes =
        rawBuffer instanceof Uint8Array
          ? rawBuffer
          : rawBuffer instanceof ArrayBuffer
            ? new Uint8Array(rawBuffer)
            : ArrayBuffer.isView(rawBuffer)
              ? new Uint8Array(rawBuffer.buffer, rawBuffer.byteOffset, rawBuffer.byteLength)
              : typeof rawBuffer === "string"
                ? new TextEncoder().encode(rawBuffer)
                : null;
      if (!bytes || bytes.byteLength === 0) {
        throw new Error(`Empty file buffer for ${filename}`);
      }
      if (bytes.byteLength > MAX_UPLOAD_BYTES) {
        throw new Error(`Uploaded file ${filename} exceeds 256 MiB maximum limit`);
      }

      const fingerprint = sha256Hex(bytes);
      const lower = filename.toLowerCase();
      let dayUtc = inferDateUtcFromFilename(filename);
      const requireDay = () => {
        const declared = declaredDay && inferDateUtcFromFilename(String(declaredDay));
        if (declared && dayUtc && declared !== dayUtc) throw new Error(`Conflicting UTC dates for ${filename}`);
        if (!dayUtc && declared) dayUtc = declared;
        if (!dayUtc) throw new Error(`Include the UTC date (YYYY-MM-DD) in ${filename} or supply epoch timestamps.`);
        return dayUtc;
      };
      const isCompanionVenue = lower.includes("binance") || lower.includes("deribit");

      if (lower.endsWith(".npz")) {
        const rawEntries = readZipEntriesSync(bytes);
        const parsed = new Map();
        for (const [k, b] of rawEntries.entries()) {
          parsed.set(k, parseNpyArraySync(b));
        }

        const tList = [];
        const b0List = [];
        const a0List = [];
        const bsList = [];
        const asList = [];
        const i5List = [];
        const tfList = [];

        if (parsed.has("bx_book_recv_d") && parsed.has("bx_book_bid0_d") && parsed.has("bx_book_spr")) {
          const recvD = parsed.get("bx_book_recv_d").data;
          if (!dayUtc && recvD.length > 0) dayUtc = inferDateUtcFromEpochVal(recvD[0]);
          const effDay = dayUtc;
          let tickSize = effDay >= "2024-08-01" ? 0.1 : 0.5;
          if (parsed.has("meta_json")) {
            try {
              const mj = parsed.get("meta_json");
              const meta = JSON.parse(mj.isString ? mj.text : new TextDecoder("utf-8").decode(mj.rawBytes));
              if (meta?.day) {
                const md = inferDateUtcFromFilename(String(meta.day));
                if (md) dayUtc = md;
              }
              const ts = Number(meta?.venues?.bitmex_XBTUSD?.instrument?.tick_size);
              if (Number.isFinite(ts) && ts > 0) tickSize = ts;
            } catch {
              // Keep inferred tickSize
            }
          }
          const finalDay = requireDay();
          const originSec = dayOriginSecFromUtc(finalDay);
          const bid0D = parsed.get("bx_book_bid0_d").data;
          const sprT = parsed.get("bx_book_spr").data;
          const bSz = parsed.get("bx_book_bid_sz") || null;
          const aSz = parsed.get("bx_book_ask_sz") || null;
          const bCols = bSz && bSz.shape.length === 2 ? bSz.shape[1] : 1;
          const aCols = aSz && aSz.shape.length === 2 ? aSz.shape[1] : 1;
          const nRows = Math.min(recvD.length, bid0D.length, sprT.length);
          if (nRows <= 0) {
            throw new Error(`Day file ${filename} contains empty compact order-book arrays`);
          }
          let cumNs = 0.0;
          let cumTicks = 0.0;
          for (let i = 0; i < nRows; i += 1) {
            const rd = Number(recvD[i]);
            const bd = Number(bid0D[i]);
            if (!Number.isFinite(rd) || !Number.isFinite(bd)) continue;
            cumNs += rd;
            cumTicks += bd;
            const b0 = cumTicks * tickSize;
            const sprRaw = Number(sprT[i]);
            const a0 = (cumTicks + Math.max(1.0, Number.isFinite(sprRaw) ? sprRaw : 1.0)) * tickSize;
            const rawBs0 = bSz ? Number(bSz.data[i * bCols]) : 25000.0;
            const rawAs0 = aSz ? Number(aSz.data[i * aCols]) : 25000.0;
            const bs0 = Number.isFinite(rawBs0) ? Math.max(rawBs0, 0.0) : 25000.0;
            const as0 = Number.isFinite(rawAs0) ? Math.max(rawAs0, 0.0) : 25000.0;
            let bSum = 0.0;
            let aSum = 0.0;
            if (bSz && aSz) {
              for (let k = 0; k < Math.min(5, bCols); k += 1) {
                const v = Number(bSz.data[i * bCols + k]);
                if (Number.isFinite(v) && v > 0.0) bSum += v;
              }
              for (let k = 0; k < Math.min(5, aCols); k += 1) {
                const v = Number(aSz.data[i * aCols + k]);
                if (Number.isFinite(v) && v > 0.0) aSum += v;
              }
            } else {
              bSum = bs0;
              aSum = as0;
            }
            if (b0 > 0.0 && a0 > b0 && Number.isFinite(b0) && Number.isFinite(a0)) {
              tList.push(nsOrTsToSecOfDay(cumNs, originSec, i));
              b0List.push(b0);
              a0List.push(a0);
              bsList.push(bs0);
              asList.push(as0);
              i5List.push(bSum + aSum > 0.0 ? (bSum - aSum) / (bSum + aSum) : 0.0);
              tfList.push(0.0);
            }
          }
          return {
            isCompanionVenue,
            session: finalizeDaySession({
              dayUtc: finalDay,
              filename,
              tickSize,
              rawRows: nRows,
              tList,
              b0List,
              a0List,
              bsList,
              asList,
              i5List,
              tfList,
              sourceKind: "npz_ctape",
              fingerprint,
            }),
          };
        }

        if ((parsed.has("bid_px") && parsed.has("ask_px")) || parsed.has("mid_price") || parsed.has("mid_px")) {
          const recvArr = parsed.get("recv_ns") || parsed.get("t") || parsed.get("timestamp_ns") || null;
          if (!dayUtc && recvArr && recvArr.data.length > 0) {
            dayUtc = inferDateUtcFromEpochVal(recvArr.data[0]);
          }
          const finalDay = requireDay();
          const originSec = dayOriginSecFromUtc(finalDay);
          const rawTickVal = parsed.has("tick_size") ? Number(parsed.get("tick_size").data[0]) : NaN;
          const tickSize =
            Number.isFinite(rawTickVal) && rawTickVal > 0.0
              ? Math.max(0.01, rawTickVal)
              : finalDay >= "2024-08-01"
                ? 0.1
                : 0.5;

          if (parsed.has("bid_px") && parsed.has("ask_px")) {
            const bpObj = parsed.get("bid_px");
            const apObj = parsed.get("ask_px");
            const bsObj = parsed.get("bid_sz") || null;
            const asObj = parsed.get("ask_sz") || null;
            const tfObj = parsed.get("trd_flow") || null;
            const bCols = bpObj.shape.length === 2 ? bpObj.shape[1] : 1;
            const aCols = apObj.shape.length === 2 ? apObj.shape[1] : 1;
            const bsCols = bsObj && bsObj.shape.length === 2 ? bsObj.shape[1] : 1;
            const asCols = asObj && asObj.shape.length === 2 ? asObj.shape[1] : 1;
            const nRows = bpObj.shape.length >= 1 ? bpObj.shape[0] : bpObj.data.length;
            if (nRows <= 0) {
              throw new Error(`Day file ${filename} contains empty bid_px/ask_px arrays`);
            }

            const sample = [];
            for (let i = 0; i < Math.min(nRows, 128); i += 1) {
              const v = bpObj.data[i * bCols];
              if (Number.isFinite(v)) sample.push(v);
            }
            sample.sort((a, b) => a - b);
            const pxMult = bpObj.isFloating && sample.length > 0 && arrayMedianSorted(sample) > 100.0 ? 1.0 : tickSize;

            for (let i = 0; i < nRows; i += 1) {
              const b0 = bpObj.data[i * bCols] * pxMult;
              const rawA0 = apObj.data[i * aCols] * pxMult;
              if (!Number.isFinite(b0) || b0 <= 0.0) continue;
              if (!Number.isFinite(rawA0) || rawA0 <= b0) throw new Error(`Invalid ask for observed bid in ${filename}`);
              const a0 = rawA0;
              const rawBs0 = bsObj ? Number(bsObj.data[i * bsCols]) : 25000.0;
              const rawAs0 = asObj ? Number(asObj.data[i * asCols]) : 25000.0;
              const bs0 = Number.isFinite(rawBs0) ? Math.max(rawBs0, 0.0) : 25000.0;
              const as0 = Number.isFinite(rawAs0) ? Math.max(rawAs0, 0.0) : 25000.0;
              let bSum = 0.0;
              let aSum = 0.0;
              if (bsObj && asObj) {
                for (let k = 0; k < Math.min(5, bsCols); k += 1) {
                  const v = Number(bsObj.data[i * bsCols + k]);
                  if (Number.isFinite(v) && v > 0.0) bSum += v;
                }
                for (let k = 0; k < Math.min(5, asCols); k += 1) {
                  const v = Number(asObj.data[i * asCols + k]);
                  if (Number.isFinite(v) && v > 0.0) aSum += v;
                }
              } else {
                bSum = bs0;
                aSum = as0;
              }
              const sec = recvArr && i < recvArr.data.length
                ? nsOrTsToSecOfDay(recvArr.data[i], originSec, i)
                : NaN;
              if (b0 > 0.0 && Number.isFinite(b0) && Number.isFinite(a0)) {
                tList.push(sec);
                b0List.push(b0);
                a0List.push(a0);
                bsList.push(bs0);
                asList.push(as0);
                i5List.push(bSum + aSum > 0.0 ? (bSum - aSum) / (bSum + aSum) : 0.0);
                const tfVal = tfObj && i < tfObj.data.length ? Number(tfObj.data[i]) : 0.0;
                tfList.push(Number.isFinite(tfVal) ? tfVal : 0.0);
              }
            }
            return {
              isCompanionVenue,
              session: finalizeDaySession({
                dayUtc: finalDay,
                filename,
                tickSize,
                rawRows: nRows,
                tList,
                b0List,
                a0List,
                bsList,
                asList,
                i5List,
                tfList,
                sourceKind: "npz_bundle",
                fingerprint,
              }),
            };
          }

          const mObj = parsed.get("mid_price") || parsed.get("mid_px");
          const nRows = mObj.data.length;
          if (nRows <= 0) {
            throw new Error(`Day file ${filename} contains empty mid_price array`);
          }
          for (let i = 0; i < nRows; i += 1) {
            const mid = mObj.data[i];
            if (Number.isFinite(mid) && mid > 0.0) {
              const sec = recvArr && i < recvArr.data.length
                ? nsOrTsToSecOfDay(recvArr.data[i], originSec, i)
                : NaN;
              tList.push(sec);
              b0List.push(mid - 0.5 * tickSize);
              a0List.push(mid + 0.5 * tickSize);
              bsList.push(25000.0);
              asList.push(25000.0);
              i5List.push(0.0);
              tfList.push(0.0);
            }
          }
          return {
            isCompanionVenue,
            session: finalizeDaySession({
              dayUtc: finalDay,
              filename,
              tickSize,
              rawRows: nRows,
              tList,
              b0List,
              a0List,
              bsList,
              asList,
              i5List,
              tfList,
              sourceKind: "npz_mid",
              fingerprint,
            }),
          };
        }

        if (parsed.has("x") || parsed.has("features")) {
          throw new Error("Feature-only NPZ has no observed prices for the adapter target. Supply bid/ask quotes or mid prices.");
        }

        throw new Error(`Unrecognized .npz array structure in ${filename}`);
      }

      // Gzip or plain text (.txt.gz, .csv.gz, .json.gz, .jsonl.gz, .txt, .csv, .json, .jsonl)
      const isGzip =
        lower.endsWith(".gz") || (bytes.length >= 3 && bytes[0] === 0x1f && bytes[1] === 0x8b && bytes[2] === 0x08);
      const rawTextBytes = isGzip ? gunzipSync(bytes) : bytes;
      const fullText = new TextDecoder("utf-8", { fatal: false }).decode(rawTextBytes);

      const tList = [];
      const b0List = [];
      const a0List = [];
      const bsList = [];
      const asList = [];
      const i5List = [];
      const tfList = [];
      let pendingTradeFlow = 0.0;

      // JSON snapshot array check
      const trimmed = fullText.trim();
      if (trimmed.startsWith("[") || (lower.endsWith(".json") || lower.endsWith(".json.gz"))) {
        const parsedJson = JSON.parse(trimmed);
        const rows = Array.isArray(parsedJson)
          ? parsedJson
          : Array.isArray(parsedJson?.snapshots)
            ? parsedJson.snapshots
            : [];
        if (rows.length === 0) throw new Error(`Empty JSON snapshot array in ${filename}`);
        if (!dayUtc) {
          const t0 = Number(rows[0]?.recv_ns ?? rows[0]?.timestamp_ns ?? rows[0]?.ts ?? rows[0]?.t);
          dayUtc = inferDateUtcFromEpochVal(t0);
        }
        const finalDay = requireDay();
        const originSec = dayOriginSecFromUtc(finalDay);
        const tickSize = finalDay >= "2024-08-01" ? 0.1 : 0.5;
        for (let i = 0; i < rows.length; i += 1) {
          const r = rows[i] || {};
          const tRaw = Number(r.recv_ns ?? r.timestamp_ns ?? r.timestamp ?? r.ts ?? r.t);
          const sec = Number.isFinite(tRaw)
            ? nsOrTsToSecOfDay(tRaw, originSec, i)
            : NaN;
          const mid = Number(r.mid ?? r.mid_price ?? r.price ?? NaN);
          const b0 = Array.isArray(r.bids) && r.bids.length > 0 ? Number(r.bids[0][0]) : Number(r.bid ?? r.bid_px ?? mid - tickSize);
          const a0 = Array.isArray(r.asks) && r.asks.length > 0 ? Number(r.asks[0][0]) : Number(r.ask ?? r.ask_px ?? mid + tickSize);
          const bs0 = Array.isArray(r.bids) && r.bids.length > 0 ? Number(r.bids[0][1] ?? 25000) : Number(r.bid_sz ?? 25000);
          const as0 = Array.isArray(r.asks) && r.asks.length > 0 ? Number(r.asks[0][1] ?? 25000) : Number(r.ask_sz ?? 25000);
          if (b0 > 0.0 && a0 > b0 && Number.isFinite(b0) && Number.isFinite(a0)) {
            tList.push(sec);
            b0List.push(b0);
            a0List.push(a0);
            bsList.push(bs0);
            asList.push(as0);
            i5List.push(bs0 + as0 > 0 ? (bs0 - as0) / (bs0 + as0) : 0.0);
            tfList.push(0.0);
          }
        }
        return {
          isCompanionVenue,
          session: finalizeDaySession({
            dayUtc: finalDay,
            filename,
            tickSize,
            rawRows: rows.length,
            tList,
            b0List,
            a0List,
            bsList,
            asList,
            i5List,
            tfList,
            sourceKind: "json_snapshots",
            fingerprint,
          }),
        };
      }

      const lines = fullText.split(/\r?\n/);
      let openCpp = false;
      let curCppSec = 0.0;
      let asksPx = [];
      let asksVol = [];
      let bidsPx = [];
      let bidsVol = [];
      let originSec = dayUtc ? dayOriginSecFromUtc(dayUtc) : null;

      const flushCpp = () => {
        if (!openCpp) return;
        openCpp = false;
        if (asksPx.length > 0 && bidsPx.length > 0) {
          const a0 = asksPx[asksPx.length - 1];
          const aSz0 = asksVol[asksVol.length - 1];
          const b0 = bidsPx[0];
          const bSz0 = bidsVol[0];
          let bSum = 0.0;
          let aSum = 0.0;
          for (let k = 0; k < Math.min(5, bidsVol.length); k += 1) bSum += bidsVol[k];
          for (let k = 0; k < Math.min(5, asksVol.length); k += 1) aSum += asksVol[asksVol.length - 1 - k];
          if (b0 > 0.0 && a0 > b0) {
            tList.push(curCppSec);
            b0List.push(b0);
            a0List.push(a0);
            bsList.push(bSz0);
            asList.push(aSz0);
            i5List.push(bSum + aSum > 0 ? (bSum - aSum) / (bSum + aSum) : 0.0);
            tfList.push(pendingTradeFlow);
            pendingTradeFlow = 0.0;
          }
        }
        asksPx = [];
        asksVol = [];
        bidsPx = [];
        bidsVol = [];
      };

      for (let idx = 0; idx < lines.length; idx += 1) {
        const line = lines[idx].trim();
        if (!line) {
          if (openCpp) flushCpp();
          continue;
        }
        if (line.charCodeAt(0) === 35 || line.includes("[INFO ")) continue;

        if (openCpp) {
          if (line.startsWith("Ask price:")) {
            const sp = line.split(/\s+/);
            if (sp.length >= 5) {
              asksPx.push(Number(sp[2]));
              asksVol.push(Number(sp[4]));
            }
            continue;
          }
          if (line.startsWith("Bid price:")) {
            const sp = line.split(/\s+/);
            if (sp.length >= 5) {
              bidsPx.push(Number(sp[2]));
              bidsVol.push(Number(sp[4]));
            }
            continue;
          }
          flushCpp();
        }

        if (line.includes("type:") && line.includes("receive_time:")) {
          const m = CPP_HDR_RE.exec(line);
          if (m) {
            if (!dayUtc) {
              dayUtc = `20${m[2]}-${m[3]}-${m[4]}`;
              originSec = dayOriginSecFromUtc(dayUtc);
            }
            curCppSec = dayOriginSecFromUtc(`20${m[2]}-${m[3]}-${m[4]}`) - originSec +
              Number(m[5]) * 3600 +
              Number(m[6]) * 60 +
              Number(m[7]) +
              Number(m[8].padEnd(6, "0")) * 1e-6;
            if (m[1] === "OrderbookSnapshot") {
              openCpp = true;
              asksPx = [];
              asksVol = [];
              bidsPx = [];
              bidsVol = [];
            } else if (m[1] === "Trades") {
              CPP_TRD_RE.lastIndex = 0;
              let mt = CPP_TRD_RE.exec(line);
              while (mt !== null) {
                const sgn = mt[1] === "Bid" ? 1.0 : -1.0;
                const vol = Number(mt[3]);
                if (Number.isFinite(vol)) pendingTradeFlow += sgn * vol;
                mt = CPP_TRD_RE.exec(line);
              }
            }
            continue;
          }
        }

        if (line.charCodeAt(0) === 123) {
          try {
            const r = JSON.parse(line);
            const tRaw = Number(r.recv_ns ?? r.timestamp_ns ?? r.timestamp ?? r.ts ?? r.t);
            if (!dayUtc && Number.isFinite(tRaw)) {
              dayUtc = inferDateUtcFromEpochVal(tRaw);
              if (dayUtc) originSec = dayOriginSecFromUtc(dayUtc);
            }
            const effOrigin = originSec ?? dayOriginSecFromUtc(dayUtc || "2024-09-17");
            const sec = Number.isFinite(tRaw) ? nsOrTsToSecOfDay(tRaw, effOrigin, idx) : NaN;
            const b0 = Number(r.bid ?? r.bid_px ?? (Array.isArray(r.bids) ? r.bids[0]?.[0] : NaN));
            const a0 = Number(r.ask ?? r.ask_px ?? (Array.isArray(r.asks) ? r.asks[0]?.[0] : NaN));
            const bs0 = Number(r.bid_sz ?? (Array.isArray(r.bids) ? r.bids[0]?.[1] : 25000)) || 25000;
            const as0 = Number(r.ask_sz ?? (Array.isArray(r.asks) ? r.asks[0]?.[1] : 25000)) || 25000;
            if (b0 > 0 && a0 > b0) {
              tList.push(sec);
              b0List.push(b0);
              a0List.push(a0);
              bsList.push(bs0);
              asList.push(as0);
              i5List.push((bs0 - as0) / Math.max(bs0 + as0, 1.0));
              tfList.push(pendingTradeFlow);
              pendingTradeFlow = 0.0;
            }
          } catch {
            // Skip non-book JSONL line
          }
          continue;
        }

        const parts = line.split(/[,\s]+/).filter(Boolean);
        if (parts.length < 3) continue;
        const kind = parts[2];
        if (kind === "BOOK" || kind === "OrderBook" || kind === "OrderbookSnapshot" || kind === "B") {
          const tsNum = Number(parts[0]);
          if (!dayUtc && Number.isFinite(tsNum)) {
            dayUtc = inferDateUtcFromEpochVal(tsNum);
            if (dayUtc) originSec = dayOriginSecFromUtc(dayUtc);
          }
          const effOrigin = originSec ?? dayOriginSecFromUtc(dayUtc || "2024-09-17");
          const sec = nsOrTsToSecOfDay(tsNum, effOrigin, idx);
          const nums = parts.slice(3, 43).map(Number);
          if (nums.length >= 4 && nums.every(Number.isFinite)) {
            let b0;
            let bs0;
            let a0;
            let as0;
            let bSum = 0.0;
            let aSum = 0.0;
            if (nums.length >= 22) {
              b0 = nums[0];
              bs0 = nums[1];
              a0 = nums[20];
              as0 = nums[21];
              for (let k = 0; k < 5; k += 1) {
                bSum += nums[2 * k + 1] || 0.0;
                aSum += nums[20 + 2 * k + 1] || 0.0;
              }
            } else {
              b0 = nums[0];
              bs0 = nums[1];
              a0 = nums[2];
              as0 = nums[3];
              bSum = bs0;
              aSum = as0;
            }
            if (b0 > 0.0 && a0 > b0) {
              tList.push(sec);
              b0List.push(b0);
              a0List.push(a0);
              bsList.push(bs0);
              asList.push(as0);
              i5List.push(bSum + aSum > 0 ? (bSum - aSum) / (bSum + aSum) : 0.0);
              tfList.push(pendingTradeFlow);
              pendingTradeFlow = 0.0;
            }
          }
          continue;
        }
        if (kind === "TRADE" || kind === "Trade" || kind === "Trades" || kind === "T") {
          if (parts.length >= 6) {
            const sz = Number(parts[4]);
            const sideTok = parts[5].toLowerCase();
            const sgn =
              sideTok === "buy" || sideTok === "b" || sideTok === "1" || sideTok === "+1" || sideTok === "bid"
                ? 1.0
                : -1.0;
            if (Number.isFinite(sz)) pendingTradeFlow += sgn * sz;
          }
          continue;
        }

        const v0 = Number(parts[0]);
        const v1 = Number(parts[1]);
        const v2 = Number(parts[2]);
        if (Number.isFinite(v0) && Number.isFinite(v1) && Number.isFinite(v2) && v2 > v1 && v1 > 0.0) {
          if (!dayUtc) {
            dayUtc = inferDateUtcFromEpochVal(v0);
            if (dayUtc) originSec = dayOriginSecFromUtc(dayUtc);
          }
          const effOrigin = originSec ?? dayOriginSecFromUtc(dayUtc || "2024-09-17");
          const sec = nsOrTsToSecOfDay(v0, effOrigin, idx);
          const bs0 = parts.length >= 4 && Number.isFinite(Number(parts[3])) ? Number(parts[3]) : 25000.0;
          const as0 = parts.length >= 5 && Number.isFinite(Number(parts[4])) ? Number(parts[4]) : 25000.0;
          tList.push(sec);
          b0List.push(v1);
          a0List.push(v2);
          bsList.push(bs0);
          asList.push(as0);
          i5List.push(bs0 + as0 > 0 ? (bs0 - as0) / (bs0 + as0) : 0.0);
          tfList.push(pendingTradeFlow);
          pendingTradeFlow = 0.0;
        }
      }
      if (openCpp) flushCpp();

      const finalDay = requireDay();
      const tickSize = finalDay >= "2024-08-01" ? 0.1 : 0.5;
      return {
        isCompanionVenue,
        session: finalizeDaySession({
          dayUtc: finalDay,
          filename,
          tickSize,
          rawRows: tList.length,
          tList,
          b0List,
          a0List,
          bsList,
          asList,
          i5List,
          tfList,
          sourceKind: isGzip ? "txt_gz_tape" : "text_tape",
          fingerprint,
        }),
      };
    }

    // -------------------------------------------------------------------------
    // Deterministic Multi-Regime Preset Pack Builder
    // -------------------------------------------------------------------------
    const PRESET_SESSION_CACHE = new Map();

    function mulberry32(seed) {
      let a = seed >>> 0;
      return function next() {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function buildSyntheticPresetDay(dayUtc, profile) {
      if (PRESET_SESSION_CACHE.has(dayUtc)) {
        return PRESET_SESSION_CACHE.get(dayUtc);
      }
      const seedNum = Number(dayUtc.replace(/-/g, "")) ^ 0x5a17c3;
      const rng = mulberry32(seedNum);
      const n = 1080;
      const tickSize = dayUtc >= "2024-08-01" ? 0.1 : 0.5;

      const tList = new Array(n);
      const b0List = new Array(n);
      const a0List = new Array(n);
      const bsList = new Array(n);
      const asList = new Array(n);
      const i5List = new Array(n);
      const tfList = new Array(n);
      const leadLag = new Float64Array(n);

      let mid = profile.openMid;
      let latentSignal = 0.0;
      let latentNews = 0.0;

      for (let i = 0; i < n; i += 1) {
        const sec = 240.0 + (85620.0 * i) / (n - 1);
        const dayFrac = sec / 86400.0;
        const g1 = (rng() + rng() + rng() - 1.5) * 1.63299;
        const g2 = (rng() + rng() + rng() - 1.5) * 1.63299;

        // Intraday macro / news catalyst impulse after scheduled release time
        let newsPulse = 0.0;
        if (profile.newsReleaseSec > 0 && sec >= profile.newsReleaseSec) {
          const dtMin = (sec - profile.newsReleaseSec) / 60.0;
          newsPulse = profile.newsDriftScale * Math.exp(-dtMin / 180.0);
        }
        latentNews = 0.92 * latentNews + 0.08 * newsPulse;

        // Persistent microstructure flow state driving future 30s-90s mid returns
        latentSignal =
          profile.persistence * latentSignal +
          Math.sqrt(1.0 - profile.persistence * profile.persistence) * g1 +
          0.55 * latentNews;

        const imb0 = clamp(0.68 * Math.tanh(0.85 * latentSignal) + 0.22 * g2, -0.92, 0.92);
        const imbDepth5 = clamp(0.78 * Math.tanh(0.95 * latentSignal) + 0.15 * g2, -0.95, 0.95);
        const sprTicks =
          profile.baseSpreadTicks +
          (Math.abs(g2) > 1.35 ? profile.burstSpreadAdd : 0) +
          (sec >= profile.newsReleaseSec && sec <= profile.newsReleaseSec + 2400 ? 1 : 0);

        const sprUsd = Math.max(1, sprTicks) * tickSize;
        const b0 = Math.round((mid - 0.5 * sprUsd) / tickSize) * tickSize;
        const a0 = b0 + sprUsd;
        const baseDepth = profile.baseDepthUsd * (0.75 + 0.5 * Math.sin(dayFrac * Math.PI));
        const bs0 = Math.max(1000.0, baseDepth * (1.0 + 0.55 * imb0));
        const as0 = Math.max(1000.0, baseDepth * (1.0 - 0.55 * imb0));
        const trd = baseDepth * 0.42 * Math.tanh(0.9 * latentSignal + 0.3 * g2);
        leadLag[i] = clamp(1.35 * latentSignal + 0.4 * g2, -8.0, 8.0);

        tList[i] = sec;
        b0List[i] = b0;
        a0List[i] = a0;
        bsList[i] = bs0;
        asList[i] = as0;
        i5List[i] = imbDepth5;
        tfList[i] = trd;

        // Next-step price evolution coupled causally to current OFI, queue imbalance, lead-lag & news
        const stepRetBp =
          profile.signalBetaBp * latentSignal +
          profile.driftBpPerStep +
          profile.noiseVolBp * g2 -
          profile.reversionBeta * ((mid - profile.openMid) / profile.openMid) * 1e4 * 0.008;
        mid = Math.max(1000.0, mid * Math.exp(stepRetBp * 1e-4));
      }

      const session = finalizeDaySession({
        dayUtc,
        filename: profile.filename,
        tickSize,
        rawRows: n,
        tList,
        b0List,
        a0List,
        bsList,
        asList,
        i5List,
        tfList,
        sourceKind: `preset:${profile.presetTag}`,
        fingerprint: sha256Hex(`preset_v240:${dayUtc}:${profile.filename}`),
      });
      session.leadLagBp = leadLag;
      PRESET_SESSION_CACHE.set(dayUtc, session);
      return session;
    }

    const PRESET_DAY_PROFILES = {
      "2024-09-16": {
        filename: "bitmex_XBTUSD_2024-09-16_calm_tight.npz",
        presetTag: "2024-09-16_calm_tight",
        openMid: 58420.0,
        persistence: 0.84,
        baseSpreadTicks: 1,
        burstSpreadAdd: 1,
        baseDepthUsd: 38000.0,
        signalBetaBp: 1.55,
        driftBpPerStep: -0.015,
        noiseVolBp: 0.95,
        reversionBeta: 0.18,
        newsReleaseSec: 48600,
        newsDriftScale: 0.25,
      },
      "2024-09-17": {
        filename: "bitmex_XBTUSD_2024-09-17_fomc_trend.npz",
        presetTag: "2024-09-17_fomc_trend",
        openMid: 58650.0,
        persistence: 0.88,
        baseSpreadTicks: 1,
        burstSpreadAdd: 2,
        baseDepthUsd: 42000.0,
        signalBetaBp: 1.92,
        driftBpPerStep: 0.22,
        noiseVolBp: 1.15,
        reversionBeta: 0.06,
        newsReleaseSec: 45000,
        newsDriftScale: 0.85,
      },
      "2024-09-18": {
        filename: "bitmex_XBTUSD_2024-09-18_post_fomc_vol.npz",
        presetTag: "2024-09-18_post_fomc_vol",
        openMid: 60280.0,
        persistence: 0.86,
        baseSpreadTicks: 2,
        burstSpreadAdd: 3,
        baseDepthUsd: 46000.0,
        signalBetaBp: 2.05,
        driftBpPerStep: 0.16,
        noiseVolBp: 1.42,
        reversionBeta: 0.22,
        newsReleaseSec: 64800,
        newsDriftScale: 1.15,
      },
      "2024-09-19": {
        filename: "bitmex_XBTUSD_2024-09-19_holdout_eval.npz",
        presetTag: "2024-09-19_holdout_eval",
        openMid: 61720.0,
        persistence: 0.87,
        baseSpreadTicks: 1,
        burstSpreadAdd: 2,
        baseDepthUsd: 44000.0,
        signalBetaBp: 1.98,
        driftBpPerStep: 0.18,
        noiseVolBp: 1.12,
        reversionBeta: 0.10,
        newsReleaseSec: 48600,
        newsDriftScale: 0.92,
      },
      "2023-02-01": {
        filename: "bitmex_XBTUSD_2023-02-01_active.npz",
        presetTag: "synthetic_active_day",
        openMid: 23200.0,
        persistence: 0.85,
        baseSpreadTicks: 1,
        burstSpreadAdd: 2,
        baseDepthUsd: 36000.0,
        signalBetaBp: 1.75,
        driftBpPerStep: 0.12,
        noiseVolBp: 1.2,
        reversionBeta: 0.12,
        newsReleaseSec: 68400,
        newsDriftScale: 0.75,
      },
      "2023-03-01": {
        filename: "bitmex_XBTUSD_2023-03-01_stressed.npz",
        presetTag: "synthetic_stressed_day",
        openMid: 24150.0,
        persistence: 0.82,
        baseSpreadTicks: 2,
        burstSpreadAdd: 4,
        baseDepthUsd: 32000.0,
        signalBetaBp: 2.15,
        driftBpPerStep: -0.18,
        noiseVolBp: 1.65,
        reversionBeta: 0.20,
        newsReleaseSec: 54000,
        newsDriftScale: -0.95,
      },
      "2024-09-01": {
        filename: "bitmex_XBTUSD_2024-09-01_tight.npz",
        presetTag: "synthetic_tight_day",
        openMid: 58400.0,
        persistence: 0.84,
        baseSpreadTicks: 1,
        burstSpreadAdd: 1,
        baseDepthUsd: 40000.0,
        signalBetaBp: 1.50,
        driftBpPerStep: -0.04,
        noiseVolBp: 0.9,
        reversionBeta: 0.16,
        newsReleaseSec: 50400,
        newsDriftScale: -0.2,
      },
    };

    const PRESET_PACK_DAYS = {
      preset_1day_fit: ["2024-09-17"],
      "1day": ["2024-09-17"],
      single_day: ["2024-09-17"],
      preset_3day_pack: ["2024-09-16", "2024-09-17", "2024-09-18"],
      "3day": ["2024-09-16", "2024-09-17", "2024-09-18"],
      multi_day: ["2024-09-16", "2024-09-17", "2024-09-18"],
      preset_eval_unseen_day: ["2024-09-19"],
      eval_holdout: ["2024-09-19"],
      "2024-09-19": ["2024-09-19"],
      synthetic_active_day: ["2023-02-01"],
      synthetic_stressed_day: ["2023-03-01"],
      synthetic_tight_day: ["2024-09-01"],
    };

    function parseDayFilesSync(filesPayload, preset = null, mode = "1_single_day") {
      const items = !filesPayload ? [] : Array.isArray(filesPayload) ? filesPayload : [filesPayload];

      if (items.length > 0) {
        const expandedItems = [];
        for (let idx = 0; idx < items.length; idx += 1) {
          const item = items[idx];
          if (!item) throw new Error("Uploaded tape data is missing.");
          const fname = item.filename || item.name || `day_${idx + 1}.npz`;
          const buf = item.buffer || item.data || item.bytes;
          if (!buf) {
            throw new Error(`File payload for ${fname} is missing binary buffer`);
          }
          if (String(fname).toLowerCase().endsWith(".zip")) {
            const unpacked = expandZipArchivePayloadSync(fname, buf);
            for (const inner of unpacked.marketItems) {
              expandedItems.push({ ...inner, day_utc: item.day_utc });
            }
          } else {
            expandedItems.push(item);
          }
        }

        const rawParsedItems = expandedItems.map((item, idx) => {
          const fname = item.filename || item.name || `day_${idx + 1}.npz`;
          const buf = item.buffer || item.data || item.bytes;
          return parseSingleFileBufferSync(fname, buf, idx, item.day_utc);
        });

        // Deduplicate exact duplicate uploads (same venue role and SHA-256 fingerprint)
        const seenUploadKeys = new Set();
        const parsedItems = [];
        for (const entry of rawParsedItems) {
          const dedupKey = `${entry.isCompanionVenue ? "comp" : "prim"}::${entry.session.fingerprint}`;
          if (seenUploadKeys.has(dedupKey)) continue;
          seenUploadKeys.add(dedupKey);
          parsedItems.push(entry);
        }

        // Pair primary (BitMEX/default) + companion (Binance/Deribit) files sharing the same UTC date
        const byDate = new Map();
        for (const entry of parsedItems) {
          const d = entry.session.day_utc;
          if (!byDate.has(d)) byDate.set(d, { primaries: [], companions: [] });
          if (entry.isCompanionVenue) byDate.get(d).companions.push(entry.session);
          else byDate.get(d).primaries.push(entry.session);
        }

        const sessions = [];
        for (const [day, grp] of byDate.entries()) {
          if (grp.primaries.length > 1 || grp.companions.length > 1) {
            throw new Error(`Multiple distinct files for the same venue role on ${day}. Supply one tape per venue per UTC day.`);
          }
          if (grp.primaries.length > 0 && grp.companions.length > 0) {
            const prim = grp.primaries[0];
            const comp = grp.companions[0];
            const ll = new Float64Array(prim.n);
            let j = -1;
            let basisEwma = null;
            for (let i = 0; i < prim.n; i += 1) {
              const tNow = prim.tSec[i];
              while (j + 1 < comp.n && comp.tSec[j + 1] <= tNow) j += 1;
              if (j < 0) continue; // No companion quote has arrived yet.
              const pMid = 0.5 * (prim.bid0[i] + prim.ask0[i]);
              const cMid = 0.5 * (comp.bid0[j] + comp.ask0[j]);
              const rawBasis = pMid > 0 && cMid > 0 ? 1e4 * Math.log(cMid / pMid) : 0.0;
              basisEwma = basisEwma === null ? rawBasis : 0.94 * basisEwma + 0.06 * rawBasis;
              ll[i] = clamp(rawBasis - basisEwma, -25.0, 25.0);
            }
            prim.leadLagBp = ll;
            prim.filename = `${prim.filename} + ${comp.filename}`;
            prim.source_kind = "dual_venue_paired";
            prim.day_summary.filename = prim.filename;
            prim.day_summary.source_kind = "dual_venue_paired";
            prim.day_summary.tick_count = prim.rawRows + comp.rawRows;
            prim.day_summary.n_events = prim.day_summary.tick_count;
            sessions.push(prim);
          } else {
            for (const s of grp.primaries) sessions.push(s);
            for (const s of grp.companions) sessions.push(s);
          }
        }

        // Enforce strict chronological day order (Rule H2)
        sessions.sort((a, b) => a.day_utc.localeCompare(b.day_utc));
        return sessions;
      }

      // Resolve preset pack
      const normMode = MODE_ALIASES[String(mode || "1_single_day").trim().toLowerCase()] || "1_single_day";
      const isMulti = normMode === "2_multi_day" || normMode === "4_multi_day_news";
      const cleanPreset = String(preset || "").trim();
      let dayList = PRESET_PACK_DAYS[cleanPreset];
      if (!dayList) {
        const inferred = inferDateUtcFromFilename(cleanPreset);
        if (inferred && PRESET_DAY_PROFILES[inferred]) {
          dayList = [inferred];
        } else if (cleanPreset) {
          throw new Error(`Unknown fine-tuning preset: ${cleanPreset}`);
        } else {
          dayList = isMulti
            ? PRESET_PACK_DAYS.preset_3day_pack
            : PRESET_PACK_DAYS.preset_1day_fit;
        }
      } else if (isMulti && cleanPreset === "preset_1day_fit") {
        // When user switches to Mode 2 or Mode 4 while default 1-day preset was selected, upgrade cleanly to 3-day pack
        dayList = PRESET_PACK_DAYS.preset_3day_pack;
      }

      return dayList
        .slice()
        .sort((a, b) => a.localeCompare(b))
        .map((d) => buildSyntheticPresetDay(d, PRESET_DAY_PROFILES[d] || PRESET_DAY_PROFILES["2024-09-17"]));
    }

    // -------------------------------------------------------------------------
    // 3. Curated Historical Financial / BTC News Catalog & 4 tradingOlivie encoders
    // -------------------------------------------------------------------------
    const HISTORICAL_NEWS_CATALOG = {
      "2023-01-30": [
        {
          published_utc: "2023-01-30T08:15:00Z",
          receipt_utc: "2023-01-30T08:15:04Z",
          title: "Bitcoin consolidates near five-month high ahead of Federal Reserve FOMC rate policy week",
          url: "https://www.reuters.com/markets/currencies/",
          publisher: "Reuters Markets",
          category: "central_banks",
          summary: "Crypto and rates desks trim directional leverage awaiting Wednesday Federal Reserve policy statement.",
        },
        {
          published_utc: "2023-01-30T14:20:00Z",
          receipt_utc: "2023-01-30T14:20:03Z",
          title: "Institutional digital-asset ETP inflows reach multi-month high on spot accumulation",
          url: "https://www.coindesk.com/markets/",
          publisher: "CoinDesk",
          category: "crypto_ecosystem",
          summary: "Weekly digital asset fund flow report highlights constructive BTC allocation across institutional desks.",
        },
        {
          published_utc: "2023-01-30T21:10:00Z",
          receipt_utc: "2023-01-30T21:10:05Z",
          title: "BitMEX perpetual funding and depth-10 liquidity review ahead of macro calendar",
          url: "https://blog.bitmex.com/",
          publisher: "BitMEX Research",
          category: "exchange_microstructure",
          summary: "Two-sided XBTUSD order-book depth remains balanced as US equity futures soften into close.",
        },
      ],
      "2023-02-01": [
        {
          published_utc: "2023-02-01T13:30:00Z",
          receipt_utc: "2023-02-01T13:30:02Z",
          title: "US Employment Cost & Labor JOLTS data monitored ahead of 19:00 UTC FOMC decision",
          url: "https://www.bls.gov/news.release/empsit.toc.htm",
          publisher: "Bureau of Labor Statistics",
          category: "central_banks",
          summary: "Macro rates volatility firming into afternoon Federal Open Market Committee rate announcement.",
        },
        {
          published_utc: "2023-02-01T19:00:00Z",
          receipt_utc: "2023-02-01T19:00:02Z",
          title: "Federal Reserve issues FOMC statement raising target range by 25 basis points",
          url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230201a.htm",
          publisher: "Federal Reserve Board",
          category: "central_banks",
          summary: "FOMC moderates pace of rate increases to 25 bps; disinflation progress noted during press conference.",
        },
        {
          published_utc: "2023-02-01T23:55:00Z",
          receipt_utc: "2023-02-01T23:55:12Z",
          title: "Late post-settlement wrap: Bitcoin rallies past $23,700 following Powell disinflation remarks",
          url: "https://cointelegraph.com/tags/bitcoin",
          publisher: "Cointelegraph",
          category: "crypto_ecosystem",
          summary: "Post-23:50 UTC wrap published after daily EOD cutoff; excluded from intraday causal features.",
        },
      ],
      "2023-03-01": [
        {
          published_utc: "2023-03-01T10:05:00Z",
          receipt_utc: "2023-03-01T10:05:04Z",
          title: "Crypto banking & exchange custody liquidity scrutiny triggers elevated perpetual spread dispersion",
          url: "https://www.sec.gov/newsroom/press-releases",
          publisher: "SEC Newsroom",
          category: "politics_regulation",
          summary: "Regulatory filings and banking partner headlines widen top-of-book spreads across derivatives venues.",
        },
        {
          published_utc: "2023-03-01T15:00:00Z",
          receipt_utc: "2023-03-01T15:00:03Z",
          title: "Treasury yields climb as ISM manufacturing prices paid print above consensus",
          url: "https://www.reuters.com/markets/rates-bonds/",
          publisher: "Reuters Rates",
          category: "central_banks",
          summary: "Hawkish rates repricing induces intraday jump-sweep liquidations on leveraged BTC perpetuals.",
        },
      ],
      "2024-09-16": [
        {
          published_utc: "2024-09-15T23:40:00Z",
          receipt_utc: "2024-09-15T23:40:06Z",
          title: "Pre-session macro preview: Markets price 25 bps vs 50 bps Federal Reserve cut ahead of Sept FOMC",
          url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
          publisher: "Federal Reserve Calendar",
          category: "central_banks",
          summary: "Overnight pre-open carry narrative centers on FOMC easing cycle kickoff and tight front-end spreads.",
        },
        {
          published_utc: "2024-09-16T09:30:00Z",
          receipt_utc: "2024-09-16T09:30:03Z",
          title: "BitMEX XBTUSD $0.10 tick-size microstructure update shows deep two-sided passive queue replenishment",
          url: "https://blog.bitmex.com/",
          publisher: "BitMEX Research",
          category: "exchange_microstructure",
          summary: "Post-tick-reduction order book maintains tight 1-tick binding ratio during calm European hours.",
        },
        {
          published_utc: "2024-09-16T15:15:00Z",
          receipt_utc: "2024-09-16T15:15:04Z",
          title: "SEC EDGAR Form 8-K corporate Bitcoin treasury disclosures steady ahead of US macro week",
          url: "https://www.sec.gov/edgar/searchedgar/companysearch",
          publisher: "SEC EDGAR",
          category: "top_companies",
          summary: "Institutional custody and corporate balance-sheet filings show steady spot BTC holdings.",
        },
        {
          published_utc: "2024-09-16T23:54:20Z",
          receipt_utc: "2024-09-16T23:54:28Z",
          title: "After-cutoff Asia desk wrap: Perpetual basis steady after 23:50 UTC settlement window",
          url: "https://www.binance.com/en/support/announcement",
          publisher: "Binance Support",
          category: "exchange_microstructure",
          summary: "Received after 23:50:00Z session cutoff; gated as post_close_excluded for Day 1 intraday fit.",
        },
      ],
      "2024-09-17": [
        {
          published_utc: "2024-09-16T23:52:00Z",
          receipt_utc: "2024-09-16T23:52:05Z",
          title: "Overnight rates positioning tilts constructive into Tuesday-Wednesday FOMC policy meeting",
          url: "https://www.reuters.com/markets/rates-bonds/",
          publisher: "Reuters Rates",
          category: "central_banks",
          summary: "Pre-open carry from prior night supports constructive bid depth across BTC perpetuals.",
        },
        {
          published_utc: "2024-09-17T12:30:00Z",
          receipt_utc: "2024-09-17T12:30:02Z",
          title: "US Retail Sales & Industrial Production resilience supports soft-landing macro narrative",
          url: "https://www.bls.gov/cpi/",
          publisher: "US Macro / BLS Portal",
          category: "central_banks",
          summary: "Constructive US macro data lifts spot BTC from $58.7k toward $60.3k on sustained order-flow demand.",
        },
        {
          published_utc: "2024-09-17T16:10:00Z",
          receipt_utc: "2024-09-17T16:10:03Z",
          title: "Spot Bitcoin ETF net inflows surge across BlackRock and Fidelity vehicles ahead of Fed decision",
          url: "https://www.coindesk.com/markets/",
          publisher: "CoinDesk Markets",
          category: "crypto_ecosystem",
          summary: "Strong US session ETF creation demand reinforces positive microprice skew and bullish OFI trend.",
        },
        {
          published_utc: "2024-09-17T23:56:10Z",
          receipt_utc: "2024-09-17T23:56:15Z",
          title: "Post-settlement derivatives recap: Open interest expands ahead of Wednesday 18:00 UTC FOMC print",
          url: "https://cointelegraph.com/tags/bitcoin",
          publisher: "Cointelegraph",
          category: "crypto_ecosystem",
          summary: "Received at 23:56:15Z (> 23:50:00Z cutoff); strictly excluded from 2024-09-17 intraday features.",
        },
      ],
      "2024-09-18": [
        {
          published_utc: "2024-09-18T07:45:00Z",
          receipt_utc: "2024-09-18T07:45:04Z",
          title: "Global central bank desks brace for FOMC Summary of Economic Projections and rate decision",
          url: "https://www.reuters.com/markets/currencies/",
          publisher: "Reuters Markets",
          category: "central_banks",
          summary: "Cautious pre-announcement hedging widens top-of-book spreads slightly ahead of 18:00 UTC release.",
        },
        {
          published_utc: "2024-09-18T18:00:00Z",
          receipt_utc: "2024-09-18T18:00:02Z",
          title: "Federal Reserve issues FOMC statement lowering federal funds target range by 50 basis points",
          url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20240918a.htm",
          publisher: "Federal Reserve Board",
          category: "central_banks",
          summary: "50 bps easing cut triggers sharp two-way volatility burst followed by bullish risk-asset rally.",
        },
        {
          published_utc: "2024-09-18T19:35:00Z",
          receipt_utc: "2024-09-18T19:35:04Z",
          title: "Bitcoin absorbs post-FOMC whipsaw liquidations and rebounds above $61,500 on spot demand",
          url: "https://www.coindesk.com/markets/",
          publisher: "CoinDesk Markets",
          category: "crypto_ecosystem",
          summary: "High-sigma shock gate dampens peak whipsaw inventory before re-engaging constructive post-cut trend.",
        },
        {
          published_utc: "2024-09-18T23:57:00Z",
          receipt_utc: "2024-09-18T23:57:06Z",
          title: "Late night Tokyo open reaction to 50 bps Fed cut and Bank of Japan policy outlook",
          url: "https://www.reuters.com/markets/rates-bonds/",
          publisher: "Reuters Asia",
          category: "central_banks",
          summary: "Post-23:50Z article excluded from 2024-09-18 intraday training; eligible as pre-open carry for 2024-09-19.",
        },
      ],
      "2024-09-19": [
        {
          published_utc: "2024-09-18T23:57:00Z",
          receipt_utc: "2024-09-18T23:57:06Z",
          title: "Pre-open carry: Global risk appetite strengthens following Federal Reserve 50 bps easing move",
          url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20240918a.htm",
          publisher: "Federal Reserve Board",
          category: "central_banks",
          summary: "Prior-night post-close policy digestion enters 2024-09-19 causally as pre_open_carry.",
        },
        {
          published_utc: "2024-09-19T12:30:00Z",
          receipt_utc: "2024-09-19T12:30:03Z",
          title: "US Initial Jobless Claims fall to four-month low, reinforcing constructive growth & liquidity backdrop",
          url: "https://www.bls.gov/news.release/empsit.toc.htm",
          publisher: "Bureau of Labor Statistics",
          category: "central_banks",
          summary: "Benign labor print supports steady two-sided institutional spot BTC accumulation toward $63k.",
        },
        {
          published_utc: "2024-09-19T16:45:00Z",
          receipt_utc: "2024-09-19T16:45:04Z",
          title: "SEC approves options listing mechanics on spot Bitcoin ETFs amid rising institutional custody demand",
          url: "https://www.sec.gov/newsroom/press-releases",
          publisher: "SEC Newsroom",
          category: "politics_regulation",
          summary: "Constructive market-structure milestone narrows perpetual basis dispersion and boosts liquidity.",
        },
        {
          published_utc: "2024-09-19T23:55:40Z",
          receipt_utc: "2024-09-19T23:55:45Z",
          title: "Post-close exchange maintenance & funding settlement notice after 23:50 UTC",
          url: "https://www.binance.com/en/support/announcement",
          publisher: "Binance Support",
          category: "exchange_microstructure",
          summary: "Post-cutoff notice gated as post_close_excluded so holdout evaluation stays strictly causal.",
        },
      ],
    };

    const LEX_POS = new Set([
      "surge", "surges", "surging", "inflow", "inflows", "approval", "approves", "approved",
      "rally", "rallies", "bullish", "breakout", "adoption", "easing", "cut", "cuts",
      "lowering", "recovery", "rebound", "rebounds", "constructive", "steady", "resilience",
      "strengthens", "accumulation", "balanced", "disinflation", "benign", "boosts",
    ]);

    const LEX_NEG = new Set([
      "crash", "plunge", "outflow", "outflows", "reject", "rejected", "lawsuit", "hack",
      "exploit", "halt", "outage", "depeg", "liquidation", "liquidations", "whipsaw",
      "bearish", "selloff", "panic", "insolvency", "bankruptcy", "hawkish", "stress",
      "scrutiny", "crisis", "enforcement", "sanctions",
    ]);

    const LEX_UNC = new Set([
      "awaiting", "ahead", "brace", "braces", "cautious", "caution", "uncertain",
      "uncertainty", "pending", "whipsaw", "dispersion", "scrutiny", "preview", "mixed",
    ]);

    const LEX_SHOCK = new Set([
      "fomc", "cpi", "nfp", "50", "25", "liquidation", "liquidations", "whipsaw",
      "hack", "halt", "depeg", "sec", "surge", "emergency", "crisis", "enforcement",
    ]);

    function extractDomainFromUrl(urlStr) {
      try {
        const u = new URL(urlStr);
        const host = u.hostname.replace(/^www\./i, "").toLowerCase();
        if (host === "binance.com" && u.pathname.includes("/support")) {
          return "binance.com/en/support";
        }
        return host;
      } catch {
        return "reuters.com";
      }
    }

    function parseIsoMs(isoStr, fallbackDayUtc = "2024-09-17", fallbackSec = 43200) {
      if (isoStr && typeof isoStr === "string") {
        const clean = isoStr.trim();
        const t = Date.parse(clean);
        if (Number.isFinite(t)) return t;
        const mTime = clean.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
        if (mTime) {
          const sec =
            Number(mTime[1]) * 3600 + Number(mTime[2]) * 60 + Number(mTime[3] || 0);
          return dayOriginSecFromUtc(fallbackDayUtc) * 1000 + sec * 1000;
        }
      }
      return dayOriginSecFromUtc(fallbackDayUtc) * 1000 + fallbackSec * 1000;
    }

    function toIsoUtc(ms) {
      return new Date(Math.round(ms)).toISOString().replace(/\.\d{3}Z$/, "Z");
    }

    function parseCustomNewsText(customText, sortedDays) {
      if (!customText || !String(customText).trim()) return [];
      const raw = String(customText).trim();
      const defaultDay = sortedDays[sortedDays.length - 1]?.day_utc || "2024-09-17";
      const out = [];

      const pushParsedNewsObj = (obj, idxHint) => {
        if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
        const title = String(obj.title ?? obj.headline ?? obj.text ?? "").trim();
        if (!title) return;
        const rawUrl = String(obj.url ?? obj.link ?? "https://www.coindesk.com/markets/").trim();
        const url = /^https?:\/\//i.test(rawUrl) ? rawUrl : "https://www.coindesk.com/markets/";
        const dayHint =
          obj.day_utc ||
          inferDateUtcFromFilename(String(obj.receipt_utc || obj.published_utc || "")) ||
          defaultDay;
        const pubMs = parseIsoMs(
          obj.published_utc || obj.published_at || obj.receipt_utc,
          dayHint,
          50400 + idxHint * 300
        );
        const recMs =
          obj.receipt_utc || obj.received_at
            ? parseIsoMs(obj.receipt_utc || obj.received_at, dayHint, 50403 + idxHint * 300)
            : pubMs + 2000;
        const recDay = toIsoUtc(recMs).slice(0, 10);
        out.push({
          day_utc:
            obj.day_utc ||
            (sortedDays.some((d) => d.day_utc === recDay) ? recDay : dayHint),
          published_utc: toIsoUtc(pubMs),
          receipt_utc: toIsoUtc(recMs),
          timing_basis: Number.isFinite(Date.parse(obj.published_utc || obj.published_at)) &&
            Number.isFinite(Date.parse(obj.receipt_utc || obj.received_at)) ? "supplied" : "estimated",
          title,
          url,
          publisher: String(obj.publisher ?? obj.source ?? "Custom JSONL"),
          category: String(obj.category ?? "newspapers_press"),
          summary: String(obj.summary ?? title),
        });
      };

      // 0. JSON array `[...]` or multi-line JSON object `{"articles": [...]}` / `{...}`
      if ((raw.startsWith("[") && raw.endsWith("]")) || (raw.startsWith("{") && raw.endsWith("}"))) {
        try {
          const parsedJson = JSON.parse(raw);
          if (Array.isArray(parsedJson)) {
            parsedJson.forEach((item, idx) => pushParsedNewsObj(item, idx));
            return out;
          }
          if (parsedJson && typeof parsedJson === "object") {
            const listField =
              parsedJson.articles ?? parsedJson.items ?? parsedJson.news ?? null;
            if (Array.isArray(listField)) {
              listField.forEach((item, idx) => pushParsedNewsObj(item, idx));
              return out;
            }
            pushParsedNewsObj(parsedJson, 0);
            return out;
          }
        } catch {
          // Multi-line JSONL or non-JSON text; continue to line-by-line parser below
        }
      }

      // 1. RSS / Atom XML check
      if (/<(?:item|entry)\b/i.test(raw)) {
        const blockRe = /<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi;
        let m = blockRe.exec(raw);
        let idx = 0;
        while (m !== null) {
          const body = m[2];
          const grab = (tag) => {
            const tm = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i").exec(body);
            return tm ? tm[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, "").trim() : "";
          };
          const title = grab("title") || `Custom RSS Item #${idx + 1}`;
          let link = grab("link");
          if (!link) {
            const hrefM = /<link[^>]+href=["']([^"']+)["']/i.exec(body);
            if (hrefM) link = hrefM[1].trim();
          }
          if (!/^https?:\/\//i.test(link)) link = "https://www.reuters.com/markets/currencies/";
          const pubRaw = grab("pubDate") || grab("published") || grab("updated");
          const recRaw = grab("receipt_utc") || pubRaw;
          const pubMs = parseIsoMs(pubRaw, defaultDay, 43200 + idx * 600);
          const recMs = recRaw ? parseIsoMs(recRaw, defaultDay, 43203 + idx * 600) : pubMs + 2000;
          const itemDay = toIsoUtc(recMs).slice(0, 10);
          const targetDay = sortedDays.some((d) => d.day_utc === itemDay) ? itemDay : defaultDay;
          out.push({
            day_utc: targetDay,
            published_utc: toIsoUtc(pubMs),
            receipt_utc: toIsoUtc(recMs),
            timing_basis: Number.isFinite(Date.parse(pubRaw)) && Number.isFinite(Date.parse(grab("receipt_utc"))) ? "supplied" : "estimated",
            title,
            url: link,
            publisher: "Custom RSS/Atom Feed",
            category: "newspapers_press",
            summary: grab("description") || grab("summary") || title,
          });
          idx += 1;
          m = blockRe.exec(raw);
        }
        if (out.length > 0) return out;
      }

      const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      for (let i = 0; i < lines.length; i += 1) {
        const ln = lines[i];
        if (ln.startsWith("#")) continue;
        if (
          i === 0 &&
          /^"?(?:published_utc|receipt_utc|timestamp|day_utc|title|headline|url)\b.*,.*$/i.test(ln)
        ) {
          continue;
        }

        // 2. JSONL row
        if (ln.startsWith("{") && ln.endsWith("}")) {
          try {
            const obj = JSON.parse(ln);
            pushParsedNewsObj(obj, i);
            continue;
          } catch {
            // Fall through to delimiter parsing
          }
        }

        // 3. Pipe `URL | Title` or CSV or free-text headline with optional URL & timestamp
        const urlMatch = ln.match(/https?:\/\/[^\s|,;"'>]+/i);
        const url = urlMatch ? urlMatch[0] : "https://www.reuters.com/markets/currencies/";
        const isoMatches = ln.match(/20\d{2}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/g);
        let pubMs;
        let recMs;
        if (isoMatches && isoMatches.length >= 2) {
          pubMs = parseIsoMs(isoMatches[0], defaultDay, 50400);
          recMs = parseIsoMs(isoMatches[1], defaultDay, 50402);
        } else if (isoMatches && isoMatches.length === 1) {
          recMs = parseIsoMs(isoMatches[0], defaultDay, 50400);
          pubMs = recMs - 2000;
        } else {
          pubMs = parseIsoMs(null, defaultDay, 50400 + i * 600);
          recMs = pubMs + 2000;
        }
        const cleanedTitle = ln
          .replace(/https?:\/\/[^\s|,;"'>]+/gi, "")
          .replace(/20\d{2}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/g, "")
          .replace(/^[|,\-\s]+|[|,\-\s]+$/g, "")
          .trim() || `Custom Market Headline #${i + 1}`;
        const recDay = toIsoUtc(recMs).slice(0, 10);
        const assignedDay = sortedDays.some((d) => d.day_utc === recDay) ? recDay : defaultDay;

        out.push({
          day_utc: assignedDay,
          published_utc: toIsoUtc(pubMs),
          receipt_utc: toIsoUtc(recMs),
          timing_basis: isoMatches?.length >= 2 && isoMatches.slice(0, 2).every(v => Number.isFinite(Date.parse(v))) ? "supplied" : "estimated",
          title: cleanedTitle,
          url,
          publisher: "Custom Researcher Input",
          category: "custom_catalyst",
          summary: cleanedTitle,
        });
      }
      return out;
    }

    function encodeSingleArticleFloat64(rawArt, idx, dayMeta) {
      const text = `${rawArt.title || ""} ${rawArt.summary || ""} ${rawArt.category || ""}`.toLowerCase();
      const tokens = text.match(/[a-z0-9]+/g) || [];
      const tokSet = new Set(tokens);

      const d24 = new Float64Array(24);
      const bump = (dimIdx, val) => {
        d24[dimIdx] += val;
      };

      const pubLower = String(rawArt.publisher || "").toLowerCase();
      const catLower = String(rawArt.category || "").toLowerCase();
      // 0..9: Canonical 10 Olivie news domains (NEWS_DOMAINS)
      if (pubLower.includes("reuters") || pubLower.includes("bloomberg") || pubLower.includes("wsj") || pubLower.includes("ft")) bump(0, 0.65);
      if (tokSet.has("fomc") || tokSet.has("fed") || tokSet.has("powell") || text.includes("federal reserve") || tokSet.has("boj") || tokSet.has("ecb") || tokSet.has("cpi") || tokSet.has("pce") || tokSet.has("inflation") || tokSet.has("nfp")) bump(1, 0.92);
      if (tokSet.has("banking") || tokSet.has("credit") || tokSet.has("yields") || tokSet.has("treasury")) bump(2, 0.72);
      if (tokSet.has("sec") || tokSet.has("edgar") || tokSet.has("policy") || tokSet.has("fiscal") || tokSet.has("regulation") || tokSet.has("filing") || tokSet.has("filings")) bump(3, 0.80);
      if (tokSet.has("sanctions") || tokSet.has("geopolitics") || tokSet.has("tariff") || tokSet.has("conflict")) bump(4, 0.75);
      if (tokSet.has("crisis") || tokSet.has("insolvency") || tokSet.has("depeg") || tokSet.has("contagion") || tokSet.has("halt")) bump(5, 0.95);
      if (tokSet.has("energy") || tokSet.has("commodity") || tokSet.has("oil")) bump(6, 0.55);
      if (tokSet.has("outage") || tokSet.has("protocol") || tokSet.has("maintenance") || tokSet.has("upgrade")) bump(7, 0.62);
      if (tokSet.has("blackrock") || tokSet.has("fidelity") || text.includes("balance-sheet") || tokSet.has("corporate") || tokSet.has("institutional")) bump(8, 0.82);
      if (tokSet.has("btc") || tokSet.has("bitcoin") || tokSet.has("crypto") || tokSet.has("etf") || tokSet.has("etfs") || tokSet.has("bitmex") || tokSet.has("perpetual") || tokSet.has("stablecoin")) bump(9, 0.88);

      // 10..14: 5 Studio macro/crypto catalyst categories
      if (catLower.includes("sec") || catLower.includes("etf") || tokSet.has("etf") || tokSet.has("etfs") || tokSet.has("edgar")) bump(10, 0.90);
      else if (catLower.includes("fed") || catLower.includes("macro") || tokSet.has("fomc") || tokSet.has("cpi") || tokSet.has("rates")) bump(11, 0.88);
      else if (catLower.includes("chain") || catLower.includes("miner") || tokSet.has("miner") || tokSet.has("halving")) bump(13, 0.74);
      else if (catLower.includes("geopolit") || tokSet.has("sanctions")) bump(14, 0.76);
      else bump(12, 0.82);

      // 15..18: 4 institutional credibility tiers
      if (pubLower.includes("sec") || pubLower.includes("federal reserve") || pubLower.includes("bls") || pubLower.includes("treasury") || pubLower.includes("reuters")) bump(15, 0.85);
      else if (pubLower.includes("bitmex") || pubLower.includes("coindesk") || pubLower.includes("deribit")) bump(16, 0.72);
      else if (pubLower.includes("press") || pubLower.includes("digest")) bump(17, 0.58);
      else bump(18, 0.45);

      let posCnt = 0.0;
      let negCnt = 0.0;
      let uncCnt = 0.0;
      let shockCnt = 0.0;
      for (let i = 0; i < tokens.length; i += 1) {
        const tk = tokens[i];
        const negated = i > 0 && (tokens[i - 1] === "no" || tokens[i - 1] === "not" || tokens[i - 1] === "without");
        if (LEX_POS.has(tk)) {
          if (negated) negCnt += 0.6;
          else posCnt += 1.0;
        } else if (LEX_NEG.has(tk)) {
          if (negated) posCnt += 0.4;
          else negCnt += 1.05;
        }
        if (LEX_UNC.has(tk)) uncCnt += 1.0;
        if (LEX_SHOCK.has(tk)) shockCnt += 1.0;
      }

      const sentiment = clamp((posCnt - negCnt) / (posCnt + negCnt + 1.35), -1.0, 1.0);
      const uncRatio = clamp(uncCnt / Math.max(tokens.length, 6), 0.0, 0.65);
      const shockSigma = clamp(0.45 + 0.52 * shockCnt + 0.65 * Math.abs(sentiment) + 0.85 * uncRatio, 0.25, 4.5);

      // 19..23: 5 quantitative transmission & microstructure channels
      bump(19, sentiment);
      bump(20, d24[1] > 0 ? 0.45 * shockSigma * Math.sign(sentiment || 1) : 0.15 * sentiment);
      bump(21, clamp(shockSigma / 3.0, 0.0, 1.5));
      bump(22, sentiment * (d24[10] > 0 ? 1.0 : 0.35));
      bump(23, Math.max(0.0, -sentiment) * (d24[3] > 0 || d24[5] > 0 || tokSet.has("enforcement") || tokSet.has("scrutiny") || tokSet.has("lawsuit") ? 1.0 : 0.4));

      let sq = 0.0;
      for (let k = 0; k < 24; k += 1) sq += d24[k] * d24[k];
      const rawNorm = Math.sqrt(sq);
      const d24Normed = new Float64Array(24);
      if (rawNorm > 1e-9) {
        for (let k = 0; k < 24; k += 1) d24Normed[k] = d24[k] / rawNorm;
      }

      // Macro-Mood-96 State summary (36 odd directional + 60 even dispersion/uncertainty)
      const moodDelta = clamp(sentiment * (1.0 - 0.35 * uncRatio) * (0.65 + 0.22 * Math.min(shockSigma, 2.5)), -1.0, 1.0);
      const encoderNorm = roundDec(Math.sqrt(rawNorm * rawNorm + moodDelta * moodDelta + 0.25 * shockSigma * shockSigma), 4);

      // N6 FiLM Shock Gate: gamma in [0.55, 1.65], beta in [-0.35, +0.35]
      const filmGamma = clamp(
        1.0 + 0.24 * sentiment * Math.min(shockSigma, 2.2) - 0.14 * Math.max(0.0, shockSigma - 2.1) - 0.18 * uncRatio,
        0.55,
        1.65
      );
      const filmBeta = clamp(
        0.22 * moodDelta + 0.08 * (d24Normed[10] + d24Normed[1] * Math.sign(sentiment || 1)) - 0.12 * d24Normed[5],
        -0.35,
        0.35
      );

      const pubMs = parseIsoMs(rawArt.published_utc, dayMeta.day_utc, 43200);
      const suppliedReceipt = parseIsoMs(rawArt.receipt_utc || rawArt.published_utc, dayMeta.day_utc, 43203);
      const recMs = Math.max(pubMs, suppliedReceipt);
      const asofStartMs = parseIsoMs(dayMeta.asof_start_utc, dayMeta.day_utc, 240);
      const asofEndMs = parseIsoMs(dayMeta.asof_end_utc, dayMeta.day_utc, 85800);

      let causalStatus;
      if (recMs > asofEndMs) {
        causalStatus = "post_close_excluded";
      } else if (recMs < asofStartMs) {
        causalStatus = "pre_open_carry";
      } else {
        causalStatus = "causal_intraday";
      }

      const url = /^https?:\/\//i.test(String(rawArt.url || ""))
        ? String(rawArt.url).trim()
        : "https://www.reuters.com/markets/currencies/";
      const sourceDomain = extractDomainFromUrl(url);
      const latencySec = roundDec(Math.max(0.0, (recMs - pubMs) * 1e-3), 2);
      const artId = `nws_${dayMeta.day_utc.replace(/-/g, "")}_${String(idx + 1).padStart(2, "0")}_${sha256Hex(`${url}:${rawArt.title}:${rawArt.receipt_utc}`).slice(0, 8)}`;

      const dayOriginMs = dayOriginSecFromUtc(dayMeta.day_utc) * 1000;
      const receiptSecOfDay = (recMs - dayOriginMs) * 1e-3;

      return {
        article: {
          article_id: artId,
          day_utc: dayMeta.day_utc,
          published_utc: toIsoUtc(pubMs),
          receipt_utc: toIsoUtc(recMs),
          title: String(rawArt.title || "Market Structure Update"),
          url,
          publisher: String(rawArt.publisher || sourceDomain),
          source_domain: sourceDomain,
          source_origin: rawArt.source_origin,
          timing_basis: suppliedReceipt < pubMs ? "adjusted" : rawArt.timing_basis,
          category: String(rawArt.category || "market_structure"),
          causal_status: causalStatus,
          latency_sec: latencySec,
          sentiment_score: roundDec(sentiment, 4),
          shock_sigma: roundDec(shockSigma, 4),
          mood_delta: roundDec(moodDelta, 4),
          encoder_norm: encoderNorm,
          film_gamma: roundDec(filmGamma, 4),
          film_beta: roundDec(filmBeta, 4),
          summary: String(rawArt.summary || rawArt.title || ""),
        },
        d24Normed,
        recMs,
        asofEndMs,
        receiptSecOfDay,
      };
    }

    function extractAndEncodeNewsSync(params = {}) {
      const rawMode = String(params.mode || "3_single_day_news").trim().toLowerCase();
      const mode = MODE_ALIASES[rawMode] || (VALID_MODES.has(rawMode) ? rawMode : "3_single_day_news");

      const hasFilesPayload =
        (Array.isArray(params.files_payload) && params.files_payload.length > 0) ||
        Boolean(
          params.files_payload &&
            typeof params.files_payload === "object" &&
            !Array.isArray(params.files_payload) &&
            (params.files_payload.buffer || params.files_payload.data || params.files_payload.bytes)
        );
      const hasPreset = Boolean(params.preset && String(params.preset).trim());

      let daysMeta = [];
      if (hasFilesPayload || hasPreset) {
        const sessions = parseDayFilesSync(params.files_payload || null, params.preset || null, mode);
        daysMeta = sessions.map((s) => ({
          day_utc: s.day_utc,
          tick_count: s.day_summary.tick_count,
          asof_start_utc: s.asof_start_utc,
          asof_end_utc: s.asof_end_utc,
          return_bps: s.day_summary.return_bps,
          realized_vol_bps: s.day_summary.realized_vol_bps,
        }));
      } else if (Array.isArray(params.days_meta) && params.days_meta.length > 0) {
        daysMeta = params.days_meta.map((d, idx) => {
          const dayUtc = inferDateUtcFromFilename(String(d.day_utc || d.day_label || "")) || `2024-09-${String(16 + idx).padStart(2, "0")}`;
          return {
            day_utc: dayUtc,
            tick_count: Math.max(1, Number(d.tick_count ?? d.n_events ?? 1080)),
            asof_start_utc: String(d.asof_start_utc || `${dayUtc}T00:04:00Z`),
            asof_end_utc: String(d.asof_end_utc || `${dayUtc}T23:50:00Z`),
            return_bps: Number(d.return_bps ?? 0.0),
            realized_vol_bps: Number(d.realized_vol_bps ?? 115.0),
          };
        });
      } else {
        const sessions = parseDayFilesSync(null, null, mode);
        daysMeta = sessions.map((s) => ({
          day_utc: s.day_utc,
          tick_count: s.day_summary.tick_count,
          asof_start_utc: s.asof_start_utc,
          asof_end_utc: s.asof_end_utc,
          return_bps: s.day_summary.return_bps,
          realized_vol_bps: s.day_summary.realized_vol_bps,
        }));
      }

      daysMeta.sort((a, b) => a.day_utc.localeCompare(b.day_utc));

      const customParsed = parseCustomNewsText(params.custom_news_text || "", daysMeta);
      const liveItems = Array.isArray(params.live_fetched_items) ? params.live_fetched_items : [];
      const isCrossDayHawkes = mode === "4_multi_day_news" || mode === "2_multi_day" || daysMeta.length > 1;
      const hawkesHalfLifeMin = 360.0;
      const kappaPerMin = Math.LN2 / hawkesHalfLifeMin;

      const allArticles = [];
      const daysAnalyzed = [];
      const moodSeries = [];
      const shockClusters = [];
      const causalEventsHistory = []; // { recMs, impulse } strictly causal across days

      const internalByDay = new Map();

      for (let dIdx = 0; dIdx < daysMeta.length; dIdx += 1) {
        const dm = daysMeta[dIdx];
        const baseList = HISTORICAL_NEWS_CATALOG[dm.day_utc]
          ? HISTORICAL_NEWS_CATALOG[dm.day_utc].map((x) => ({ ...x, day_utc: dm.day_utc }))
          : [];

        const dayCustom = customParsed.filter((c) => c.day_utc === dm.day_utc);
        const dayLive = liveItems.filter(c => (c.day_utc || String(c.receipt_utc || "").slice(0, 10)) === dm.day_utc);
        const rawCombined = [
          ...baseList.map(article => ({...article, source_origin: "curated_historical_archive", timing_basis: "illustrative"})),
          ...dayLive.map(article => ({...article, source_origin: "live_feed", timing_basis: "probe"})),
          ...dayCustom.map(article => ({...article, source_origin: "custom_user_input"})),
        ];

        const encodedDayItems = rawCombined.map((rawArt, idx) =>
          encodeSingleArticleFloat64(rawArt, idx, dm)
        );
        encodedDayItems.sort((a, b) => a.recMs - b.recMs);

        const d24DayAgg = new Float64Array(24);
        let causalCount = 0;
        let sentSum = 0.0;
        let maxShock = 0.0;
        let moodAcc = 0.0;
        let peakCausalItem = null;

        const asofEndMs = parseIsoMs(dm.asof_end_utc, dm.day_utc, 85800);
        const carryPool = isCrossDayHawkes ? causalEventsHistory : [];

        for (const item of encodedDayItems) {
          allArticles.push(item.article);
          // STRICT CAUSAL GATE: post_close_excluded (receipt_utc > asof_end_utc) NEVER enters day aggregates or Hawkes kernel!
          if (item.article.causal_status === "post_close_excluded") {
            continue;
          }
          causalCount += 1;
          sentSum += item.article.sentiment_score;
          if (item.article.shock_sigma > maxShock) {
            maxShock = item.article.shock_sigma;
            peakCausalItem = item.article;
          }
          moodAcc += item.article.mood_delta;
          for (let k = 0; k < 24; k += 1) {
            d24DayAgg[k] += item.d24Normed[k];
          }
          const impulse = item.article.sentiment_score * (0.5 + 0.35 * Math.min(item.article.shock_sigma, 3.0));
          carryPool.push({ recMs: item.recMs, impulse });
        }

        // Continuous-time Hawkes intensity at asof_end_utc: I(t) = sum_{t_k <= t} s_k exp(-kappa (t - t_k))
        let hawkesAtClose = 0.0;
        let hawkesIntensityPos = 0.0;
        const activeEvents = isCrossDayHawkes
          ? causalEventsHistory
          : encodedDayItems
              .filter((it) => it.article.causal_status !== "post_close_excluded")
              .map((it) => ({
                recMs: it.recMs,
                impulse: it.article.sentiment_score * (0.5 + 0.35 * Math.min(it.article.shock_sigma, 3.0)),
                absShock: Math.max(0.25, it.article.shock_sigma),
              }));

        for (const ev of activeEvents) {
          if (ev.recMs <= asofEndMs) {
            const dtMin = Math.max(0.0, (asofEndMs - ev.recMs) / 60000.0);
            const dec = Math.exp(-kappaPerMin * dtMin);
            hawkesAtClose += ev.impulse * dec;
            hawkesIntensityPos += (ev.absShock ?? Math.max(0.4, Math.abs(ev.impulse) * 1.8)) * dec;
          }
        }
        hawkesAtClose = clamp(hawkesAtClose, -2.5, 2.5);
        hawkesIntensityPos = clamp(hawkesIntensityPos, 0.0, 6.0);

        const meanSentiment = causalCount > 0 ? sentSum / causalCount : 0.0;
        const moodIndex = clamp(
          causalCount > 0 ? 0.72 * (moodAcc / causalCount) + 0.28 * Math.tanh(hawkesAtClose) : 0.28 * Math.tanh(hawkesAtClose),
          -1.0,
          1.0
        );

        const topDimsPairs = Array.from({ length: 24 }, (_, k) => [DOMAIN24_DIMS[k], d24DayAgg[k]])
          .filter(([, v]) => Math.abs(v) > 1e-6)
          .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
          .slice(0, 4);
        const topDims =
          topDimsPairs.length > 0
            ? topDimsPairs.map(([nm]) => nm)
            : ["cat_exchange_microstructure"];

        const dominantNarrative =
          topDimsPairs.length > 0
            ? topDimsPairs[0][0].replace(/_/g, " ")
            : "neutral order-book equilibrium";

        const dayFilmGamma = clamp(
          1.0 + 0.22 * moodIndex - 0.10 * Math.max(0.0, maxShock - 2.0) + 0.08 * Math.tanh(hawkesAtClose),
          0.55,
          1.65
        );
        const dayFilmBeta = clamp(
          0.20 * moodIndex + 0.10 * Math.tanh(hawkesAtClose),
          -0.35,
          0.35
        );

        const daySummaryRow = {
          day_utc: dm.day_utc,
          tick_count: dm.tick_count,
          asof_start_utc: dm.asof_start_utc,
          asof_end_utc: dm.asof_end_utc,
          article_count: encodedDayItems.length,
          causal_count: causalCount,
          mean_sentiment: roundDec(meanSentiment, 4),
          max_shock_sigma: roundDec(maxShock, 4),
          mood_index: roundDec(moodIndex, 4),
          hawkes_carry: roundDec(hawkesAtClose, 4),
          dominant_narrative: dominantNarrative,
          domain24_top_dims: topDims,
          film_gamma: roundDec(dayFilmGamma, 4),
          film_beta: roundDec(dayFilmBeta, 4),
        };
        daysAnalyzed.push(daySummaryRow);

        moodSeries.push({
          day_utc: dm.day_utc,
          mood_index: daySummaryRow.mood_index,
          hawkes_carry: daySummaryRow.hawkes_carry,
          hawkes_intensity: roundDec(hawkesIntensityPos, 4),
          mean_sentiment: daySummaryRow.mean_sentiment,
          max_shock_sigma: daySummaryRow.max_shock_sigma,
          film_gamma: daySummaryRow.film_gamma,
          film_beta: daySummaryRow.film_beta,
        });

        if (peakCausalItem && maxShock >= 0.8) {
          shockClusters.push({
            day_utc: dm.day_utc,
            peak_utc: peakCausalItem.receipt_utc,
            shock_sigma: roundDec(maxShock, 4),
            dominant_category: peakCausalItem.category,
            article_count: causalCount,
            headline: peakCausalItem.title,
          });
        }

        internalByDay.set(dm.day_utc, {
          causalItems: encodedDayItems.filter((it) => it.article.causal_status !== "post_close_excluded"),
          priorCausalEvents: isCrossDayHawkes
            ? causalEventsHistory.filter((ev) => ev.recMs < dayOriginSecFromUtc(dm.day_utc) * 1000).map((ev) => ({ ...ev }))
            : [],
          daySummaryRow,
        });
      }

      const narrativeDrift =
        daysAnalyzed.length >= 2
          ? roundDec(daysAnalyzed[daysAnalyzed.length - 1].mood_index - daysAnalyzed[0].mood_index, 4)
          : 0.0;

      const result = {
        mode,
        days_analyzed: daysAnalyzed,
        articles: allArticles,
        encoders_used: ENCODERS_USED.slice(),
        cross_day_trajectory: {
          narrative_drift: narrativeDrift,
          hawkes_half_life_min: hawkesHalfLifeMin,
          mood_series: moodSeries,
          shock_clusters: shockClusters,
        },
      };

      Object.defineProperty(result, "_internalByDay", {
        value: internalByDay,
        enumerable: false,
      });
      return result;
    }

    // Optional Worker-safe live news fetch with 2000ms AbortController timeout
    async function extractAndEncodeNewsAsync(params = {}) {
      let liveFetched = [];
      if (params.fetch_live && typeof fetch === "function") {
        const controller = typeof AbortController === "function" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 2000) : null;
        try {
          const resp = await fetch("https://api.coingecko.com/api/v3/global", {
            method: "GET",
            signal: controller ? controller.signal : undefined,
            headers: { Accept: "application/json" },
          });
          if (resp && resp.ok) {
            const json = await resp.json();
            const dom = Number(json?.data?.market_cap_percentage?.btc);
            const chg = Number(json?.data?.market_cap_change_percentage_24h_usd);
            if (Number.isFinite(dom)) {
              const nowIso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
              liveFetched.push({
                published_utc: nowIso,
                receipt_utc: nowIso,
                title: `Live crypto market telemetry: BTC dominance ${dom.toFixed(1)}% (24h cap change ${Number.isFinite(chg) ? chg.toFixed(2) : "0.00"}%)`,
                url: "https://www.coingecko.com/en/global-charts",
                publisher: "CoinGecko",
                day_utc: nowIso.slice(0, 10),
                category: "crypto_ecosystem",
                summary: "Live public crypto market structure pulse merged with historical archive.",
              });
            }
          }
        } catch {
          // Deterministic offline fallback on CORS / offline / 2000ms timeout
        } finally {
          if (timer) clearTimeout(timer);
        }
      }
      return extractAndEncodeNewsSync({
        ...params,
        live_fetched_items: liveFetched,
      });
    }

    // -------------------------------------------------------------------------
    // 4. Causal 10-Feature Matrix Builder, Cholesky Solver & 4-Scenario Simulator
    // -------------------------------------------------------------------------
    function buildDayDesignMatrix(session, newsDayInternal, useNewsFeatures) {
      const { n, tSec, bid0, ask0, bidSz0, askSz0, imb5, trdFlow, leadLagBp } = session;
      const mids = new Float64Array(n);
      const halfSprBp = new Float64Array(n);
      const X = new Float64Array(n * 10);
      const filmGammaTrace = new Float64Array(n);
      const filmBetaTrace = new Float64Array(n);
      const shockSigmaTrace = new Float64Array(n);
      filmGammaTrace.fill(1.0);

      let ewFast = 0.0;
      let ewMed = 0.0;
      let ewSlow = 0.0;
      let ofiEwma = 0.0;
      let volEwma = 1.1;

      const dayOriginMs = dayOriginSecFromUtc(session.day_utc) * 1000;
      const causalItems = useNewsFeatures && newsDayInternal ? newsDayInternal.causalItems : [];
      const priorEvents = useNewsFeatures && newsDayInternal ? newsDayInternal.priorCausalEvents : [];
      const kappaPerSec = Math.LN2 / (360.0 * 60.0);

      let newsPtr = 0;
      let activeHawkes = 0.0;
      let lastHawkesSec = 0.0;
      if (priorEvents.length > 0) {
        for (const pev of priorEvents) {
          const dtSec = Math.max(0.0, (dayOriginMs - pev.recMs) * 1e-3);
          activeHawkes += pev.impulse * Math.exp(-kappaPerSec * dtSec);
        }
      }
      let curDomProj = 0.0;
      let curMood = 0.0;
      let curShock = 0.0;
      let curGamma = 1.0;
      let curBeta = 0.0;

      for (let i = 0; i < n; i += 1) {
        const tNow = tSec[i];
        const b0 = bid0[i];
        const a0 = ask0[i];
        const mid = 0.5 * (b0 + a0);
        mids[i] = mid;
        halfSprBp[i] = (0.5e4 * (a0 - b0)) / Math.max(mid, 1.0);

        const totSz = Math.max(bidSz0[i] + askSz0[i], 100.0);
        const imb1 = (bidSz0[i] - askSz0[i]) / totSz;
        const microPx = (b0 * askSz0[i] + a0 * bidSz0[i]) / totSz;
        const microBp = (1e4 * (microPx - mid)) / Math.max(mid, 1.0);

        let retBp = 0.0;
        let dt = 1.0;
        let dOfi = 0.0;
        if (i > 0) {
          dt = clamp(tNow - tSec[i - 1], 0.05, 60.0);
          retBp = 1e4 * Math.log(Math.max(mid, 1.0) / Math.max(mids[i - 1], 1.0));
          const bDelta =
            b0 >= bid0[i - 1]
              ? bidSz0[i] - (b0 === bid0[i - 1] ? bidSz0[i - 1] : 0.0)
              : -bidSz0[i - 1];
          const aDelta =
            a0 <= ask0[i - 1]
              ? askSz0[i] - (a0 === ask0[i - 1] ? askSz0[i - 1] : 0.0)
              : -askSz0[i - 1];
          dOfi = (bDelta - aDelta + trdFlow[i]) / Math.max(totSz, 10000.0);
        }

        const aFast = 1.0 - Math.exp(-dt / 3.0);
        const aMed = 1.0 - Math.exp(-dt / 18.0);
        const aSlow = 1.0 - Math.exp(-dt / 90.0);
        ewFast = (1.0 - aFast) * ewFast + aFast * retBp;
        ewMed = (1.0 - aMed) * ewMed + aMed * retBp;
        ewSlow = (1.0 - aSlow) * ewSlow + aSlow * retBp;
        ofiEwma = 0.86 * ofiEwma + 0.14 * clamp(dOfi, -3.0, 3.0);
        volEwma = Math.max(0.25, 0.96 * volEwma + 0.04 * Math.abs(retBp));

        // Causal intraday news arrival: ONLY articles with receiptSecOfDay <= tNow!
        if (useNewsFeatures) {
          const dtNews = Math.max(0.0, tNow - lastHawkesSec);
          const decay = Math.exp(-kappaPerSec * dtNews);
          activeHawkes *= decay;
          curShock *= Math.exp(-dtNews / 3600.0);
          lastHawkesSec = tNow;

          while (newsPtr < causalItems.length && causalItems[newsPtr].receiptSecOfDay <= tNow) {
            const it = causalItems[newsPtr];
            const a = it.article;
            const imp = a.sentiment_score * (0.5 + 0.35 * Math.min(a.shock_sigma, 3.0));
            activeHawkes = clamp(activeHawkes + imp, -2.5, 2.5);
            curDomProj = clamp(0.55 * curDomProj + 0.65 * (it.d24Normed[20] + 0.5 * it.d24Normed[7] - 0.5 * it.d24Normed[6]), -2.0, 2.0);
            curMood = clamp(0.6 * curMood + 0.55 * a.mood_delta, -1.5, 1.5);
            curShock = Math.max(curShock, a.shock_sigma);
            curGamma = clamp(0.5 * curGamma + 0.5 * a.film_gamma, 0.55, 1.65);
            curBeta = clamp(0.5 * curBeta + 0.5 * a.film_beta, -0.35, 0.35);
            newsPtr += 1;
          }
          filmGammaTrace[i] = curGamma;
          filmBetaTrace[i] = curBeta;
          shockSigmaTrace[i] = curShock;
        }

        const f0Ofi = clamp(1.35 * ofiEwma + 0.55 * imb1, -4.0, 4.0);
        const f1Micro = clamp(microBp * 2.5, -4.0, 4.0);
        const f2Imb5 = clamp(1.25 * imb5[i], -4.0, 4.0);
        const sprNorm = clamp(halfSprBp[i] / 0.25, 0.2, 4.0);
        const f3SprImb = clamp(imb1 * sprNorm, -4.0, 4.0);
        const f4VolRest = clamp((ewFast - ewSlow) / Math.max(volEwma, 0.35), -4.0, 4.0);
        const f5LeadLag = clamp((leadLagBp ? leadLagBp[i] : 0.0) * 0.45, -4.0, 4.0);
        const f6Dom = useNewsFeatures ? clamp(curDomProj, -3.0, 3.0) : 0.0;
        const f7Mood = useNewsFeatures ? clamp(curMood, -3.0, 3.0) : 0.0;
        const f8Hawkes = useNewsFeatures ? clamp(activeHawkes, -3.0, 3.0) : 0.0;
        const f9ShockRev = useNewsFeatures ? clamp(curShock * 0.35 * f4VolRest, -3.0, 3.0) : 0.0;

        const base = i * 10;
        X[base + 0] = f0Ofi;
        X[base + 1] = f1Micro;
        X[base + 2] = f2Imb5;
        X[base + 3] = f3SprImb;
        X[base + 4] = f4VolRest;
        X[base + 5] = f5LeadLag;
        X[base + 6] = f6Dom;
        X[base + 7] = f7Mood;
        X[base + 8] = f8Hawkes;
        X[base + 9] = f9ShockRev;
      }

      // Forward executable 90s horizon target yBp[i], keeping labelEndIdx[i] explicit for zero-overlap purging
      const yBp = new Float64Array(n);
      const labelEndIdx = new Int32Array(n);
      let futPtr = 0;
      for (let i = 0; i < n; i += 1) {
        if (futPtr < i) futPtr = i;
        const targetSec = tSec[i] + 90.0;
        while (futPtr + 1 < n && tSec[futPtr + 1] <= targetSec) {
          futPtr += 1;
        }
        // Mark the right-censored tail explicitly. At the horizon use the last observed quote.
        if (targetSec > tSec[n - 1]) {
          labelEndIdx[i] = -1;
          yBp[i] = NaN;
          continue;
        }
        const horizonIdx = futPtr;
        labelEndIdx[i] = horizonIdx;
        yBp[i] = clamp(1e4 * Math.log(Math.max(mids[horizonIdx], 1.0) / Math.max(mids[i], 1.0)), -35.0, 35.0);
      }

      return {
        mids,
        halfSprBp,
        X,
        yBp,
        labelEndIdx,
        labelCount: labelEndIdx.indexOf(-1),
        filmGammaTrace,
        filmBetaTrace,
        shockSigmaTrace,
      };
    }

    // Exact Float64 Cholesky + Pivoted Gauss-Jordan Solver for (A) delta = b
    function solveSymmetricPositiveDefiniteF64(AIn, bIn, dim) {
      const L = new Float64Array(dim * dim);
      let choleskyOk = true;
      for (let i = 0; i < dim; i += 1) {
        for (let j = 0; j <= i; j += 1) {
          let sum = AIn[i * dim + j];
          for (let k = 0; k < j; k += 1) {
            sum -= L[i * dim + k] * L[j * dim + k];
          }
          if (i === j) {
            if (!(sum > 1e-13)) {
              choleskyOk = false;
              break;
            }
            L[i * dim + i] = Math.sqrt(sum);
          } else {
            L[i * dim + j] = sum / L[j * dim + j];
          }
        }
        if (!choleskyOk) break;
      }

      if (choleskyOk) {
        const y = new Float64Array(dim);
        for (let i = 0; i < dim; i += 1) {
          let sum = bIn[i];
          for (let k = 0; k < i; k += 1) sum -= L[i * dim + k] * y[k];
          y[i] = sum / L[i * dim + i];
        }
        const x = new Float64Array(dim);
        for (let i = dim - 1; i >= 0; i -= 1) {
          let sum = y[i];
          for (let k = i + 1; k < dim; k += 1) sum -= L[k * dim + i] * x[k];
          x[i] = sum / L[i * dim + i];
        }
        return x;
      }

      // Pivoted Gauss-Jordan fallback
      const aug = new Float64Array(dim * (dim + 1));
      for (let r = 0; r < dim; r += 1) {
        for (let c = 0; c < dim; c += 1) aug[r * (dim + 1) + c] = AIn[r * dim + c];
        aug[r * (dim + 1) + dim] = bIn[r];
      }
      for (let col = 0; col < dim; col += 1) {
        let piv = col;
        let maxAbs = Math.abs(aug[col * (dim + 1) + col]);
        for (let r = col + 1; r < dim; r += 1) {
          const v = Math.abs(aug[r * (dim + 1) + col]);
          if (v > maxAbs) {
            maxAbs = v;
            piv = r;
          }
        }
        if (maxAbs < 1e-14) continue;
        if (piv !== col) {
          for (let c = col; c <= dim; c += 1) {
            const tmp = aug[col * (dim + 1) + c];
            aug[col * (dim + 1) + c] = aug[piv * (dim + 1) + c];
            aug[piv * (dim + 1) + c] = tmp;
          }
        }
        const diag = aug[col * (dim + 1) + col];
        for (let c = col; c <= dim; c += 1) aug[col * (dim + 1) + c] /= diag;
        for (let r = 0; r < dim; r += 1) {
          if (r === col) continue;
          const factor = aug[r * (dim + 1) + col];
          if (factor === 0.0) continue;
          for (let c = col; c <= dim; c += 1) {
            aug[r * (dim + 1) + c] -= factor * aug[col * (dim + 1) + c];
          }
        }
      }
      const x = new Float64Array(dim);
      for (let r = 0; r < dim; r += 1) x[r] = aug[r * (dim + 1) + dim];
      return x;
    }

    function computeEffectiveDof(XtX, lambdaVal, dim) {
      const A = new Float64Array(dim * dim);
      for (let i = 0; i < dim * dim; i += 1) A[i] = XtX[i];
      for (let d = 0; d < dim; d += 1) A[d * dim + d] += lambdaVal;

      let trace = 0.0;
      for (let col = 0; col < dim; col += 1) {
        const rhs = new Float64Array(dim);
        for (let r = 0; r < dim; r += 1) rhs[r] = XtX[r * dim + col];
        const sol = solveSymmetricPositiveDefiniteF64(A, rhs, dim);
        trace += sol[col];
      }
      return clamp(trace, 0.0, dim);
    }

    function computeEdgeTraceFromParams(design, params, useNewsFeatures) {
      const n = design.mids.length;
      const { X, filmGammaTrace, filmBetaTrace, shockSigmaTrace } = design;
      const theta = params.theta;
      const gammaScale = Number.isFinite(params.film_gamma_gain) ? params.film_gamma_gain : 1.0;
      const betaShift = Number.isFinite(params.film_beta_shift) ? params.film_beta_shift : 0.0;
      const shockDelev = Number.isFinite(params.shock_deleveraging_gate) ? params.shock_deleveraging_gate : 0.25;

      const edgeBp = new Float64Array(n);
      for (let i = 0; i < n; i += 1) {
        const base = i * 10;
        let raw = 0.0;
        const activeCols = useNewsFeatures ? 10 : 6;
        for (let k = 0; k < activeCols; k += 1) {
          raw += X[base + k] * theta[k];
        }
        if (useNewsFeatures) {
          const effGamma = clamp(1.0 + gammaScale * (filmGammaTrace[i] - 1.0), 0.55, 1.65);
          const effBeta = clamp(filmBetaTrace[i] + betaShift, -0.35, 0.35);
          const shockDamp = 1.0 / (1.0 + shockDelev * Math.max(0.0, shockSigmaTrace[i] - 1.8));
          raw = (effGamma * raw + 2.4 * effBeta) * shockDamp;
        }
        edgeBp[i] = clamp(raw, -15.0, 15.0);
      }
      return edgeBp;
    }

    function simulateSlice4Scenarios(session, design, edgeBp, params, startIdx = 0, endIdx = session.n) {
      const { tSec, bid0, ask0 } = session;
      const { mids, halfSprBp } = design;
      const s0 = clamp(startIdx, 0, session.n - 1);
      const s1 = clamp(endIdx, s0 + 1, session.n);
      const entryThrBp = clamp(Number(params.entry_threshold_bp ?? 1.38), 0.55, 3.2);
      const invSkewBp = clamp(Number(params.inv_skew_damping ?? 1.38), 0.5, 3.0);

      const runOneScenario = (feeBps, latencyMs) => {
        const delaySec = latencyMs * 1e-3;
        const feeRate = feeBps * 1e-4;
        let posUsd = 0;
        let maxAbsPosUsd = 0;
        let realizedFlowBtc = 0.0;
        let cumFeesBtc = 0.0;
        let nFills = 0;
        let lastTradeSec = -999.0;
        const len = s1 - s0;
        const equity = new Float64Array(len);
        const posTrace = new Float64Array(len);

        let pendingUsd = 0;
        let arrivalTime = 0;
        for (let i = s0; i < s1; i += 1) {
          const tNow = tSec[i];
          const isSliceEnd = i === s1 - 1 || tNow >= 85800.0;
          const isWindDown = tNow >= 85500.0 && tNow < 85800.0;
          if (pendingUsd && arrivalTime <= tNow) {
            const book = arrivalTime === tNow ? i : i - 1;
            const px = pendingUsd > 0 ? ask0[book] : bid0[book];
            realizedFlowBtc += pendingUsd / px;
            cumFeesBtc += Math.abs(pendingUsd) / px * feeRate;
            posUsd += pendingUsd;
            maxAbsPosUsd = Math.max(maxAbsPosUsd, Math.abs(posUsd));
            nFills++;
            pendingUsd = 0;
          }

          if (isSliceEnd) {
            if (posUsd !== 0) {
              const delta = -posUsd;
              const execPx = delta > 0 ? ask0[i] : bid0[i];
              realizedFlowBtc += delta / execPx;
              cumFeesBtc += (Math.abs(delta) / execPx) * feeRate;
              posUsd = 0;
              nFills += 1;
            }
          } else if (!pendingUsd && tNow >= 240.0 && tNow - lastTradeSec >= 1.5) {
            const invFrac = posUsd / CAP_USD;
            const adjEdge = edgeBp[i] - invSkewBp * invFrac;
            const hurdle = feeBps * entryThrBp + halfSprBp[i] * 0.85 + 0.30;

            let targetUsd = posUsd;
            if (isWindDown) {
              const remFrac = clamp((85800.0 - tNow) / 300.0, 0.0, 1.0);
              const capWin = Math.floor((CAP_USD * remFrac) / LOT_USD) * LOT_USD;
              targetUsd = clamp(posUsd, -capWin, capWin);
            } else if (Math.abs(adjEdge) > hurdle) {
              const excess = clamp((Math.abs(adjEdge) - hurdle) / 3.0, 0.08, 1.0);
              const rawTarget = Math.sign(adjEdge) * excess * CAP_USD;
              targetUsd = clamp(Math.round(rawTarget / (LOT_USD * 50)) * (LOT_USD * 50), -CAP_USD, CAP_USD);
            } else if (
              Math.abs(posUsd) > 0 &&
              Math.abs(edgeBp[i]) < 0.35 * hurdle &&
              Math.sign(edgeBp[i]) !== Math.sign(posUsd)
            ) {
              targetUsd = Math.trunc((posUsd * 0.5) / (LOT_USD * 10)) * (LOT_USD * 10);
            }

            const delta = Math.trunc(clamp(targetUsd - posUsd, -250_000, 250_000) / LOT_USD) * LOT_USD;
            if (Math.abs(delta) >= 5000) {
              arrivalTime = tNow + delaySec;
              if (arrivalTime < 85800.0) {
                pendingUsd = delta;
                lastTradeSec = tNow;
              }
            }
          }

          equity[i - s0] = realizedFlowBtc - (posUsd !== 0 ? posUsd / mids[i] : 0.0) - cumFeesBtc;
          posTrace[i - s0] = posUsd;
        }

        if (posUsd !== 0) {
          const delta = -posUsd;
          const execPx = delta > 0 ? ask0[s1 - 1] : bid0[s1 - 1];
          realizedFlowBtc += delta / execPx;
          cumFeesBtc += (Math.abs(delta) / execPx) * feeRate;
          posUsd = 0;
          nFills += 1;
          equity[equity.length - 1] = realizedFlowBtc - cumFeesBtc;
          posTrace[posTrace.length - 1] = 0.0;
        }

        return {
          pnlBtc: roundDec(equity[equity.length - 1], 6),
          nFills,
          flatEod: posUsd === 0,
          peakAbsUsd: maxAbsPosUsd,
          equity,
          posTrace,
        };
      };

      const baseAcc = runOneScenario(0.5, 5.0);
      const hfAcc = runOneScenario(1.75, 5.0);
      const latAcc = runOneScenario(0.5, 50.0);
      const stressAcc = runOneScenario(1.75, 50.0);
      const sum4 = roundDec(baseAcc.pnlBtc + hfAcc.pnlBtc + latAcc.pnlBtc + stressAcc.pnlBtc, 6);

      return {
        scenarios: {
          base: baseAcc.pnlBtc,
          higher_fees: hfAcc.pnlBtc,
          two_x_fee: hfAcc.pnlBtc,
          fee_2x: hfAcc.pnlBtc,
          delay_50ms: latAcc.pnlBtc,
          latency: latAcc.pnlBtc,
          combined: stressAcc.pnlBtc,
          stress: stressAcc.pnlBtc,
          sum4,
          fills_count: baseAcc.nFills + hfAcc.nFills + latAcc.nFills + stressAcc.nFills,
          flat_eod: baseAcc.flatEod && hfAcc.flatEod && latAcc.flatEod && stressAcc.flatEod,
          peak_abs_usd: Math.max(baseAcc.peakAbsUsd, hfAcc.peakAbsUsd, latAcc.peakAbsUsd, stressAcc.peakAbsUsd),
        },
        traces: {
          base: baseAcc.equity,
          higher_fees: hfAcc.equity,
          delay_50ms: latAcc.equity,
          combined: stressAcc.equity,
          basePos: baseAcc.posTrace,
        },
      };
    }

    function huberLoss(residual) {
      const magnitude = Math.abs(residual);
      return magnitude <= 6 ? 0.5 * residual * residual : 6 * (magnitude - 3);
    }

    function huberMseLossOnPartitions(partitions, useNewsFeatures, params) {
      let totalLoss = 0.0;
      let count = 0;
      for (const part of partitions) {
        const edge = computeEdgeTraceFromParams(part.design, params, useNewsFeatures);
        const y = part.design.yBp;
        for (let i = part.start; i < part.end; i += 1) {
          totalLoss += huberLoss(y[i] - edge[i]);
          count += 1;
        }
      }
      return count > 0 ? totalLoss / count : 0.0;
    }

    function evalValPortfolioBtc(valPartitions, useNewsFeatures, params) {
      let sum4Total = 0.0;
      for (const vp of valPartitions) {
        const edge = computeEdgeTraceFromParams(vp.design, params, useNewsFeatures);
        const sim = simulateSlice4Scenarios(vp.session, vp.design, edge, params, vp.start, vp.session.n);
        sum4Total += sim.scenarios.sum4;
      }
      return roundDec(sum4Total, 6);
    }

    // -------------------------------------------------------------------------
    // 5. Fit preparation, warm-start adapter and zero-initialized signal training
    // -------------------------------------------------------------------------
    function fitClockMs() {
      return typeof performance === "object" && typeof performance.now === "function" ? performance.now() : Date.now();
    }

    function getPriorParams(baseSpec, useNews) {
      return {
        theta: Float64Array.from(baseSpec.theta0),
        entry_threshold_bp: baseSpec.controller_prior.entry_threshold_bp,
        inv_skew_damping: baseSpec.controller_prior.inv_skew_damping,
        film_gamma_gain: useNews ? baseSpec.film_prior.gamma0 : 1.0,
        film_beta_shift: useNews ? baseSpec.film_prior.beta0 : 0.0,
        shock_deleveraging_gate: baseSpec.film_prior.shock_deleveraging0,
      };
    }

    function prepareOnlineFit(options, onProgress, initialization) {
      const t0 = fitClockMs();
      const emit = (pct, stage, detail, telemetry = {}) => {
        if (typeof onProgress === "function") {
          onProgress({ pct, stage, detail, ...telemetry });
        }
      };

      const rawMode = String(options.mode || "1_single_day").trim().toLowerCase();
      const mode = MODE_ALIASES[rawMode] || rawMode;
      if (!VALID_MODES.has(mode)) throw new Error(`Unknown fine-tuning mode: ${rawMode}`);
      const useNews = mode === "3_single_day_news" || mode === "4_multi_day_news";
      const isMultiMode = mode === "2_multi_day" || mode === "4_multi_day_news";
      if (initialization === "zero" && useNews) throw new Error("Choose a market-only training day mode for a scratch run.");

      const autoPrior = options.base_model_id === "auto" && initialization === "prior";
      if (!autoPrior && options.base_model_id && !BASE_MODELS_MAP.has(String(options.base_model_id))) {
        throw new Error(`Unknown adapter prior: ${options.base_model_id}`);
      }
      const baseModelId = BASE_MODELS_MAP.has(String(options.base_model_id || ""))
        ? String(options.base_model_id)
        : useNews
          ? "n6_film_news_de"
          : "autodrive_xl_v40";
      const baseSpec = BASE_MODELS_MAP.get(baseModelId);

      const computeTargetRaw = String(options.compute_target || "browser_worker").trim().toLowerCase();
      const computeTargetObj =
        COMPUTE_TARGETS.find((t) => t.id === computeTargetRaw);
      if (!computeTargetObj) throw new Error(`Unknown export target: ${computeTargetRaw}`);

      emit(12, "ingest", `Parsing chronological market day(s) for ${mode}...`);
      let sessions = parseDayFilesSync(options.files_payload || null, options.preset || null, mode);
      const auditNotes = [];

      if (!isMultiMode && sessions.length > 1) {
        auditNotes.push(
          `Single-day mode (${mode}) selected with ${sessions.length} uploaded days; fitting on earliest chronological day ${sessions[0].day_utc}.`
        );
        sessions = [sessions[0]];
      }

      if (isMultiMode && sessions.length < 2) throw new Error("Multi-day fine-tuning requires at least two distinct UTC dates.");
      if (sessions.some(s => s.n < 40)) throw new Error("Fine-tuning requires at least 40 observed snapshots per session.");

      // News extraction & causal gating
      let newsResult = null;
      let internalNewsMap = null;
      if (useNews || options.include_news_preview) {
        emit(30, "news_encode", "Extracting causal news URLs & running Domain-24 / MM96 / FiLM / Hawkes encoders...");
        newsResult =
          options.precomputed_news_result && options.precomputed_news_result._internalByDay
            ? options.precomputed_news_result
            : extractAndEncodeNewsSync({
                mode,
                days_meta: sessions.map((s) => s.day_summary),
                custom_news_text: options.custom_news_text || "",
                live_fetched_items: options.live_fetched_items || [],
              });
        internalNewsMap = newsResult._internalByDay;
        const excludedCnt = newsResult.articles.filter((a) => a.causal_status === "post_close_excluded").length;
        auditNotes.push(
          `Causal news gate audited across ${sessions.length} day(s): ${newsResult.articles.length - excludedCnt} causal items encoded, ${excludedCnt} post-close items excluded with 0.0 weight.`
        );
        if (!baseSpec.supports_news && useNews) {
          auditNotes.push(
            `Base model ${baseModelId} is market-primary; attached warm-started N6 FiLM identity news adapter (gamma0=1.0, beta0=0.0).`
          );
        }
      }

      emit(52, "features", "Building Float64 causal design matrices & purged chronological partitions...");
      const designs = sessions.map((s) =>
        buildDayDesignMatrix(s, internalNewsMap ? internalNewsMap.get(s.day_utc) : null, useNews)
      );

      // Build chronological Train / Purge / Validation partitions (Rule H2)
      const trainPartitions = [];
      const valPartitions = [];
      const daysSummary = [];

      for (let k = 0; k < sessions.length; k += 1) {
        const session = sessions[k];
        const design = designs[k];
        const labelEnd = design.labelCount;
        const oneDay = sessions.length === 1;
        const select = k === sessions.length - 1;
        const selectionStart = oneDay ? Math.floor(0.8 * session.n) : 0;
        let fitEnd = select ? 0 : labelEnd;
        if (oneDay) {
          fitEnd = Math.min(Math.floor(0.7 * session.n), labelEnd);
          // A label at the same observed time as selection belongs to the embargo too.
          while (fitEnd > 0 && session.tSec[design.labelEndIdx[fitEnd - 1]] >= session.tSec[selectionStart]) fitEnd--;
        }
        if (((!select || oneDay) && fitEnd < 8) || (select && labelEnd - selectionStart < 4)) {
          throw new Error(`Insufficient observed 90-second targets for the chronological split on ${session.day_utc}.`);
        }
        if (fitEnd) trainPartitions.push({ session, design, start: 0, end: fitEnd });
        if (select) valPartitions.push({ session, design, start: selectionStart, end: labelEnd });
        daysSummary.push({
          ...session.day_summary,
          role: oneDay ? "Fit / embargo / selection" : select ? "Selection" : "Fit",
          fit_rows: fitEnd,
          selection_rows: select ? labelEnd - selectionStart : 0,
        });
      }
      auditNotes.push(sessions.length === 1
        ? "Fit on the opening 70% and select on the final 20%, excluding overlapping and incomplete labels."
        : initialization === "zero"
          ? "Fit on the earlier UTC dates. The final UTC day selects the training checkpoint."
          : "Fit on the earlier UTC dates. The final UTC day selects the blend and execution gates.");

      const splitChecked = trainPartitions.every(p => p.session.day_utc < valPartitions[0].session.day_utc ||
        p.session === valPartitions[0].session &&
        p.session.tSec[p.design.labelEndIdx[p.end - 1]] < p.session.tSec[valPartitions[0].start]);
      if (!splitChecked) throw new Error("Fit labels overlap the selection window.");
      return {
        options, t0, emit, mode, useNews, baseModelId, baseSpec, computeTargetObj,
        sessions, newsResult, auditNotes, trainPartitions, valPartitions, daysSummary, splitChecked,
      };
    }

    function runOnlineFinetuneSync(options = {}, onProgress = null) {
      const prepared = prepareOnlineFit(options, onProgress, "prior");
      if (options.base_model_id === "auto") {
        const trials = [], excluded = [];
        const {valPartitions, useNews, sessions} = prepared;
        for (const spec of BASE_MODELS_MAP.values()) {
          const reason = useNews && !spec.supports_news ? "news" :
            sessions.length > 1 && !spec.supports_multiday ? "multiday" : null;
          if (reason) excluded.push({id: spec.model_id, reason});
          else trials.push({id: spec.model_id,
            score: evalValPortfolioBtc(valPartitions, useNews, getPriorParams(spec, useNews))});
        }
        const ranked = optimizer.rankLabPriors(trials);
        prepared.baseModelId = ranked[0].id;
        prepared.baseSpec = BASE_MODELS_MAP.get(ranked[0].id);
        const {session, start} = valPartitions[0];
        prepared.priorSelection = {
          criterion: "net_sum4_btc", winner: ranked[0].id, ranked, excluded,
          ties: ranked.filter(row => row.rank === 1).map(row => row.id),
          day_utc: session.day_utc, start_row: start, end_row: session.n,
        };
      }
      const { emit, baseSpec, useNews, sessions, trainPartitions, valPartitions, auditNotes } = prepared;

      emit(72, "ridge_solve", "Solving Float64 Cholesky Tikhonov-regularized Ridge toward pretrained theta_0...");
      const theta0 = Float64Array.from(baseSpec.theta0);
      const rawUserLam = options.shrinkage_lambda ?? options.lambda;
      if (rawUserLam !== undefined && rawUserLam !== null && rawUserLam !== "") {
        if (typeof rawUserLam === "boolean") {
          throw new Error("shrinkage_lambda must be a finite positive number in (0, 10000]");
        }
        const parsedLam = Number(rawUserLam);
        if (!Number.isFinite(parsedLam) || parsedLam <= 0.0 || parsedLam > 10000.0) {
          throw new Error("shrinkage_lambda must be a finite positive number in (0, 10000]");
        }
      }
      const userLambda = Number(rawUserLam);
      const lambda = Number.isFinite(userLambda) && userLambda > 0 ? userLambda : baseSpec.default_lambda;

      const activeDim = useNews ? 10 : 6;
      const XtX = new Float64Array(activeDim * activeDim);
      const XtRes = new Float64Array(activeDim);
      let nTrainSamples = 0;
      let priorSquaredError = 0;

      for (const tp of trainPartitions) {
        const { X, yBp } = tp.design;
        for (let i = tp.start; i < tp.end; i += 1) {
          const base = i * 10;
          let priorPred = 0.0;
          for (let c = 0; c < activeDim; c += 1) priorPred += X[base + c] * theta0[c];
          const resid = yBp[i] - priorPred;
          priorSquaredError += resid * resid;
          for (let r = 0; r < activeDim; r += 1) {
            const xr = X[base + r];
            XtRes[r] += xr * resid;
            for (let c = 0; c <= r; c += 1) {
              XtX[r * activeDim + c] += xr * X[base + c];
            }
          }
          nTrainSamples += 1;
        }
      }
      for (let r = 0; r < activeDim; r += 1) {
        for (let c = r + 1; c < activeDim; c += 1) {
          XtX[r * activeDim + c] = XtX[c * activeDim + r];
        }
      }

      // Scale per-observation lambda (matching Python online_finetune.py default_lambda scale) to un-normalized X^T X
      const effLambdaDiag = (lambda * 4.5) * Math.max(1.0, nTrainSamples / 240.0);
      const A = new Float64Array(activeDim * activeDim);
      A.set(XtX);
      for (let d = 0; d < activeDim; d += 1) {
        A[d * activeDim + d] += effLambdaDiag;
      }

      const deltaThetaActive = solveSymmetricPositiveDefiniteF64(A, XtRes, activeDim);
      const thetaFit = Float64Array.from(theta0);
      for (let d = 0; d < activeDim; d += 1) {
        thetaFit[d] = clamp(theta0[d] + deltaThetaActive[d], -4.5, 4.5);
      }
      const effectiveDof = roundDec(computeEffectiveDof(XtX, effLambdaDiag, activeDim), 4);

      emit(86, "eb_calibration", "Calibrating thresholds, FiLM gates & Empirical-Bayes retention alpha on purged validation...");
      const pretrainedParams = getPriorParams(baseSpec, useNews);

      const pretrainedTrainLoss = huberMseLossOnPartitions(trainPartitions, useNews, pretrainedParams);
      const pretrainedValLoss = huberMseLossOnPartitions(valPartitions, useNews, pretrainedParams);
      const pretrainedValBtc = evalValPortfolioBtc(valPartitions, useNews, pretrainedParams);

      // Empirical-Bayes retention alpha grid + coordinate search over execution & FiLM parameters
      let sqPriorDiff = 0.0;
      for (let k = 0; k < activeDim; k += 1) {
        const df = thetaFit[k] - theta0[k];
        sqPriorDiff += df * df;
      }
      // Measure the bounded ridge candidate on the same rows used by the solve,
      // before blend selection and the optional execution/news gates.
      let fittedSquaredError = 0;
      for (const {design, start, end} of trainPartitions) {
        for (let i = start; i < end; i++) {
          let signal = 0;
          for (let k = 0; k < activeDim; k++) signal += design.X[i * 10 + k] * thetaFit[k];
          fittedSquaredError += (design.yBp[i] - signal) ** 2;
        }
      }
      const trainingLoss = {
        kind: "closed_form_ridge",
        points: [
          {step: 0, loss: priorSquaredError / (2 * nTrainSamples)},
          {step: 1, loss: (fittedSquaredError + effLambdaDiag * sqPriorDiff) / (2 * nTrainSamples)},
        ],
      };
      let nValSamples = 0;
      for (const vp of valPartitions) nValSamples += Math.max(0, vp.end - vp.start);
      const ebPriorPenaltyScale = (1.8 / Math.max(nValSamples, 60)) * (sessions.length === 1 ? 2.4 : 0.9);

      const alphaGrid = [0.0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.85, 0.95, 1.0];
      const lossCurve = [
        {
          step: 0,
          train_loss: roundDec(pretrainedTrainLoss, 5),
          val_loss: roundDec(pretrainedValLoss, 5),
          val_pnl_btc: pretrainedValBtc,
        },
      ];

      let bestAlpha = 0.0;
      let bestParams = {
        ...pretrainedParams,
        theta: Float64Array.from(theta0),
      };
      let bestObjective = pretrainedValBtc - 0.015 * pretrainedValLoss;
      let bestValBtc = pretrainedValBtc;
      let stepIdx = 1;

      for (let aIdx = 1; aIdx < alphaGrid.length; aIdx += 1) {
        const alpha = alphaGrid[aIdx];
        const candTheta = new Float64Array(10);
        for (let k = 0; k < 10; k += 1) {
          candTheta[k] = (1.0 - alpha) * theta0[k] + alpha * thetaFit[k];
        }
        const candParams = {
          ...pretrainedParams,
          theta: candTheta,
        };
        const trL = huberMseLossOnPartitions(trainPartitions, useNews, candParams);
        const vaL = huberMseLossOnPartitions(valPartitions, useNews, candParams);
        const vaPnl = evalValPortfolioBtc(valPartitions, useNews, candParams);
        lossCurve.push({
          step: stepIdx++,
          train_loss: roundDec(trL, 5),
          val_loss: roundDec(vaL, 5),
          val_pnl_btc: vaPnl,
        });
        const ebPen = ebPriorPenaltyScale * alpha * alpha * sqPriorDiff;
        const obj = vaPnl - 0.015 * vaL - ebPen;
        if (obj > bestObjective + 1e-6 && vaPnl >= pretrainedValBtc - 1e-6) {
          bestObjective = obj;
          bestAlpha = alpha;
          bestValBtc = vaPnl;
          bestParams = candParams;
        }
      }

      // Coordinate search on entry_threshold_bp, inv_skew_damping, and (in Modes 3/4) FiLM gates
      const thrOffsets = [-0.26, -0.14, 0.0, 0.14];
      for (const dThr of thrOffsets) {
        if (dThr === 0.0) continue;
        const cand = {
          ...bestParams,
          theta: Float64Array.from(bestParams.theta),
          entry_threshold_bp: clamp(pretrainedParams.entry_threshold_bp + dThr, 0.72, 2.4),
        };
        const vaL = huberMseLossOnPartitions(valPartitions, useNews, cand);
        const vaPnl = evalValPortfolioBtc(valPartitions, useNews, cand);
        const obj = vaPnl - 0.015 * vaL - ebPriorPenaltyScale * bestAlpha * bestAlpha * sqPriorDiff;
        if (obj > bestObjective + 1e-5 && vaPnl >= bestValBtc) {
          bestObjective = obj;
          bestValBtc = vaPnl;
          bestParams = cand;
        }
      }

      const skewOffsets = [-0.18, 0.18];
      for (const dSkw of skewOffsets) {
        const cand = {
          ...bestParams,
          theta: Float64Array.from(bestParams.theta),
          inv_skew_damping: clamp(pretrainedParams.inv_skew_damping + dSkw, 0.75, 2.5),
        };
        const vaPnl = evalValPortfolioBtc(valPartitions, useNews, cand);
        if (vaPnl > bestValBtc + 1e-5) {
          bestValBtc = vaPnl;
          bestParams = cand;
        }
      }

      if (useNews) {
        const gammaCandidates = [0.85, 1.0, 1.18, 1.32];
        const betaCandidates = [-0.08, 0.0, 0.08];
        for (const gGain of gammaCandidates) {
          for (const bShift of betaCandidates) {
            const cand = {
              ...bestParams,
              theta: Float64Array.from(bestParams.theta),
              film_gamma_gain: gGain,
              film_beta_shift: bShift,
              shock_deleveraging_gate: clamp(pretrainedParams.shock_deleveraging_gate + 0.08, 0.1, 0.75),
            };
            const vaPnl = evalValPortfolioBtc(valPartitions, useNews, cand);
            if (vaPnl > bestValBtc + 1e-5) {
              bestValBtc = vaPnl;
              bestParams = cand;
            }
          }
        }
      }

      // Final Empirical-Bayes hard revert check so noisy 1-day data never degrades purged validation PnL
      if (bestValBtc < pretrainedValBtc - 1e-9) {
        bestAlpha = 0.0;
        bestParams = {
          ...pretrainedParams,
          theta: Float64Array.from(theta0),
        };
        bestValBtc = pretrainedValBtc;
        auditNotes.push(
          "Empirical-Bayes degradation guard reverted alpha -> 0.0 because candidate fit did not improve purged validation PnL."
        );
      } else {
        auditNotes.push(
          `Empirical-Bayes retention selected alpha=${roundDec(bestAlpha, 3)} with purged validation delta +${roundDec(bestValBtc - pretrainedValBtc, 4)} BTC.`
        );
      }

      const finalTrainLoss = huberMseLossOnPartitions(trainPartitions, useNews, bestParams);
      const finalValLoss = huberMseLossOnPartitions(valPartitions, useNews, bestParams);
      lossCurve.push({
        step: stepIdx,
        train_loss: roundDec(finalTrainLoss, 5),
        val_loss: roundDec(finalValLoss, 5),
        val_pnl_btc: bestValBtc,
      });

      return finishOnlineFit(prepared, {
        pretrainedParams, bestParams, thetaFit, activeDim, nTrainSamples, nValSamples, lambda,
        effectiveDof, bestAlpha, pretrainedValBtc, bestValBtc, lossCurve, trainingLoss,
      });
    }

    async function runScratchTraining(options = {}, onProgress = null, isCancelled = () => false) {
      const budget = options.training_budget_ms ?? 120_000;
      if (!Number.isInteger(budget) || budget < 250 || budget > 240_000) {
        throw new Error("Scratch training budget must be an integer from 250 to 240000 ms.");
      }
      if (isCancelled()) throw new Error("Scratch training stopped.");
      const prepared = prepareOnlineFit({ ...options, compute_target: "browser_worker" }, onProgress, "zero");
      const { emit, trainPartitions, valPartitions, baseSpec, auditNotes } = prepared;
      const activeDim = 6;
      const lambda = 0.003;
      const nTrainSamples = trainPartitions.reduce((total, part) => total + part.end - part.start, 0);
      const nValSamples = valPartitions.reduce((total, part) => total + part.end - part.start, 0);
      const features = new Float64Array(nTrainSamples * activeDim);
      const targets = new Float64Array(nTrainSamples);
      const inverseRms = new Float64Array(activeDim);
      let row = 0;
      for (const part of trainPartitions) {
        const { X, yBp } = part.design;
        for (let i = part.start; i < part.end; i++, row++) {
          targets[row] = yBp[i];
          for (let col = 0; col < activeDim; col++) {
            const value = X[i * 10 + col];
            features[row * activeDim + col] = value;
            inverseRms[col] += value * value;
          }
        }
      }
      for (let col = 0; col < activeDim; col++) {
        inverseRms[col] = 1 / Math.max(1e-4, Math.sqrt(inverseRms[col] / nTrainSamples));
        for (let i = 0; i < nTrainSamples; i++) features[i * activeDim + col] *= inverseRms[col];
      }

      const weights = new Float64Array(activeDim);
      const velocity = new Float64Array(activeDim);
      const gradient = new Float64Array(activeDim);
      const order = Uint32Array.from(targets, (_, i) => i);
      // The fixed seed keeps the sequence of mini-batches independent of the comparison family.
      let seed = 777;
      let cursor = nTrainSamples;
      let passes = 0;
      let steps = 0;
      const controller = {
        entry_threshold_bp: 1.38,
        inv_skew_damping: 1.38,
        film_gamma_gain: 1.0,
        film_beta_shift: 0.0,
        shock_deleveraging_gate: 0.25,
      };
      const initial = { ...controller, theta: new Float64Array(10) };
      const initialTrainLoss = huberMseLossOnPartitions(trainPartitions, false, initial);
      const initialValLoss = huberMseLossOnPartitions(valPartitions, false, initial);
      const lossCurve = [{
        step: 0,
        train_loss: roundDec(initialTrainLoss, 5),
        val_loss: roundDec(initialValLoss, 5),
        val_pnl_btc: evalValPortfolioBtc(valPartitions, false, initial),
      }];
      let bestParams = null;
      let bestLoss = Infinity;
      let selectedStep = 0;
      let bestValBtc = 0;
      // The optimizer sees unrounded, unclipped predictions from standardized features.
      // The separate checkpoint-selection loss below evaluates the deployed signal.
      function measureObjective() {
        let total = 0;
        for (let i = 0; i < nTrainSamples; i++) {
          let prediction = 0;
          for (let k = 0; k < activeDim; k++) prediction += weights[k] * features[i * activeDim + k];
          total += huberLoss(prediction - targets[i]);
        }
        return total / nTrainSamples + 0.5 * lambda * weights.reduce((sum, w) => sum + w * w, 0);
      }
      const trainingLoss = {
        kind: "scratch_huber_l2",
        points: [{step: 0, loss: initialTrainLoss}],
      };

      const checkpointInterval = Math.max(250, budget / 60);
      const started = fitClockMs();
      const deadline = started + budget;
      let elapsed = 0;
      let lastCheckpoint = 0;
      emit(54, "scratch_train", "Starting from zero signal weights.", {
        training_elapsed_ms: 0, loss_checkpoint: trainingLoss.points[0],
      });
      do {
        if (isCancelled()) throw new Error("Scratch training stopped.");
        const chunkEnd = Math.min(deadline, fitClockMs() + 32);
        const rate = 0.035 * (1 - 0.95 * Math.min(elapsed / budget, 1));
        do {
          if (cursor === nTrainSamples) {
            for (let i = order.length - 1; i > 0; i--) {
              seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
              const j = Math.floor(seed / 4294967296 * (i + 1));
              const value = order[i];
              order[i] = order[j];
              order[j] = value;
            }
            cursor = 0;
          }
          const count = Math.min(64, nTrainSamples - cursor);
          gradient.fill(0);
          for (let j = 0; j < count; j++) {
            const i = order[cursor + j];
            const offset = i * activeDim;
            let prediction = 0;
            for (let col = 0; col < activeDim; col++) prediction += weights[col] * features[offset + col];
            const error = clamp(prediction - targets[i], -6, 6);
            for (let col = 0; col < activeDim; col++) gradient[col] += error * features[offset + col];
          }
          for (let col = 0; col < activeDim; col++) {
            velocity[col] = 0.9 * velocity[col] + 0.1 * (gradient[col] / count + lambda * weights[col]);
            const bound = 4.5 / inverseRms[col];
            weights[col] = clamp(weights[col] - rate * velocity[col], -bound, bound);
          }
          cursor += count;
          steps++;
          if (cursor === nTrainSamples) passes++;
        } while (fitClockMs() < chunkEnd);

        elapsed = fitClockMs() - started;
        if (elapsed - lastCheckpoint >= checkpointInterval || elapsed >= budget) {
          lastCheckpoint = elapsed;
          const theta = new Float64Array(10);
          for (let col = 0; col < activeDim; col++) theta[col] = roundDec(weights[col] * inverseRms[col], 6);
          const params = { ...controller, theta };
          const trainLoss = huberMseLossOnPartitions(trainPartitions, false, params);
          const valLoss = huberMseLossOnPartitions(valPartitions, false, params);
          const valBtc = evalValPortfolioBtc(valPartitions, false, params);
          const point = {step: steps, loss: measureObjective()};
          trainingLoss.points.push(point);
          lossCurve.push({ step: steps, train_loss: roundDec(trainLoss, 5), val_loss: roundDec(valLoss, 5), val_pnl_btc: valBtc });
          if (valLoss < bestLoss) {
            bestLoss = valLoss;
            bestParams = params;
            selectedStep = steps;
            bestValBtc = valBtc;
          }
          emit(54 + 43 * Math.min(elapsed / budget, 1), "scratch_train",
            `${steps.toLocaleString()} optimizer updates`,
            { training_elapsed_ms: elapsed, loss_checkpoint: point });
        }
        if (elapsed < budget) await new Promise(resolve => setTimeout(resolve, 0));
      } while (elapsed < budget);
      if (isCancelled()) throw new Error("Scratch training stopped.");
      if (!bestParams) throw new Error("Scratch training produced no finite checkpoint.");

      const pretrainedParams = getPriorParams(baseSpec, false);
      const pretrainedValBtc = evalValPortfolioBtc(valPartitions, false, pretrainedParams);
      auditNotes.push("Signal weights started at zero. The comparison family supplied only the baseline replay.");
      auditNotes.push("The later selection window chose a checkpoint by prediction loss. A separate target session measures replay performance.");
      return finishOnlineFit(prepared, {
        pretrainedParams, bestParams, thetaFit: bestParams.theta,
        activeDim, nTrainSamples, nValSamples, lambda, effectiveDof: null, pretrainedValBtc, bestValBtc,
        lossCurve, trainingLoss: {...trainingLoss, selected_step: selectedStep},
        scratchWork: {
          initialization: "zero",
          initial_coefficients: Array.from(initial.theta),
          solver: "Float64 momentum SGD",
          fit_passes: passes,
          optimizer_steps: steps,
          selected_step: selectedStep,
          training_budget_ms: budget,
          training_elapsed_ms: roundDec(elapsed, 2),
          initial_fit_loss: roundDec(initialTrainLoss, 5),
          initial_selection_loss: roundDec(initialValLoss, 5),
          selected_selection_loss: roundDec(bestLoss, 5),
          outcome: bestParams.theta.some(value => value !== 0) ? "Trained from scratch" : "Signal stayed at zero",
        },
      });
    }

    function finishOnlineFit(prepared, fit) {
      const { options, t0, emit, mode, useNews, baseModelId, baseSpec, computeTargetObj, sessions,
        newsResult, auditNotes, trainPartitions, valPartitions, daysSummary, splitChecked } = prepared;
      const { pretrainedParams, bestParams, thetaFit, activeDim, nTrainSamples, nValSamples, lambda,
        effectiveDof, bestAlpha, pretrainedValBtc, bestValBtc, lossCurve, trainingLoss, scratchWork } = fit;
      const theta0 = pretrainedParams.theta;

      // Parameter deltas table
      const parameterDeltas = [];
      for (let k = 0; k < FEATURE_SCHEMA.length; k += 1) {
        const fMeta = FEATURE_SCHEMA[k];
        const preV = roundDec(theta0[k], 6);
        const finV = roundDec(bestParams.theta[k], 6);
        parameterDeltas.push({
          param_name: fMeta.name,
          group: fMeta.group,
          pretrained_val: preV,
          finetuned_val: finV,
          delta: roundDec(finV - preV, 6),
          unit: fMeta.unit,
        });
      }
      const ctrlRows = [
        ["entry_threshold_bp", "execution_policy", pretrainedParams.entry_threshold_bp, bestParams.entry_threshold_bp, "bps"],
        ["inv_skew_damping", "execution_policy", pretrainedParams.inv_skew_damping, bestParams.inv_skew_damping, "bps/cap"],
        ["film_gamma_gain", "n6_film_gate", pretrainedParams.film_gamma_gain, bestParams.film_gamma_gain, "x"],
        ["film_beta_shift", "n6_film_gate", pretrainedParams.film_beta_shift, bestParams.film_beta_shift, "bps"],
        ["shock_deleveraging_gate", "n6_film_gate", pretrainedParams.shock_deleveraging_gate, bestParams.shock_deleveraging_gate, "x"],
      ];
      for (const [pName, grp, p0, p1, unit] of ctrlRows) {
        const rv0 = roundDec(p0, 6);
        const rv1 = roundDec(p1, 6);
        parameterDeltas.push({
          param_name: pName,
          group: grp,
          pretrained_val: rv0,
          finetuned_val: rv1,
          delta: roundDec(rv1 - rv0, 6),
          unit,
        });
      }

      const thetaRounded = Array.from(bestParams.theta, (v) => roundDec(v, 6));
      const theta0Rounded = Array.from(theta0, (v) => roundDec(v, 6));
      const adaptedParams = {
        feature_names: FEATURE_SCHEMA.map((f) => f.name),
        theta: thetaRounded,
        theta_finetuned: thetaRounded.slice(),
        theta0: theta0Rounded,
        theta_0: theta0Rounded.slice(),
        entry_threshold_0: roundDec(pretrainedParams.entry_threshold_bp, 6),
        entry_threshold: roundDec(bestParams.entry_threshold_bp, 6),
        entry_threshold_bp: roundDec(bestParams.entry_threshold_bp, 6),
        skew_damping_0: roundDec(pretrainedParams.inv_skew_damping, 6),
        skew_damping: roundDec(bestParams.inv_skew_damping, 6),
        inv_skew_damping: roundDec(bestParams.inv_skew_damping, 6),
        film_gamma_scale_0: roundDec(pretrainedParams.film_gamma_gain, 6),
        film_gamma_scale: roundDec(bestParams.film_gamma_gain, 6),
        film_gamma_gain: roundDec(bestParams.film_gamma_gain, 6),
        film_beta_scale_0: roundDec(pretrainedParams.film_beta_shift, 6),
        film_beta_scale: roundDec(bestParams.film_beta_shift, 6),
        film_beta_shift: roundDec(bestParams.film_beta_shift, 6),
        shock_deleveraging_gate: roundDec(bestParams.shock_deleveraging_gate, 6),
        use_news: useNews,
        use_news_features: useNews,
      };

      const weightsSha256 = computeBundleWeightsSha256(baseModelId, adaptedParams);
      const trainDaysUtc = sessions.map((s) => s.day_utc);
      const trainFingerprints = Object.fromEntries(sessions.map((s) => [s.day_utc, s.fingerprint]));
      const createdUtc = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
      const bundleId = `ft_${baseModelId}_${trainDaysUtc[0].replace(/-/g, "")}_${weightsSha256.slice(0, 8)}`;

      const lastDayNews =
        newsResult && newsResult.days_analyzed.length > 0
          ? newsResult.days_analyzed[newsResult.days_analyzed.length - 1]
          : null;

      const newsEncoderState = {
        enabled: useNews,
        mode,
        encoders_used: useNews ? ENCODERS_USED.slice() : [],
        hawkes_half_life_min: 360.0,
        last_hawkes_carry: lastDayNews ? lastDayNews.hawkes_carry : 0.0,
        terminal_hawkes_carry: lastDayNews ? lastDayNews.hawkes_carry : 0.0,
        terminal_asof_utc: lastDayNews?.asof_end_utc || null,
        last_mood_index: lastDayNews ? lastDayNews.mood_index : 0.0,
        film_gamma_gain: adaptedParams.film_gamma_gain,
        film_beta_shift: adaptedParams.film_beta_shift,
        shock_deleveraging_gate: adaptedParams.shock_deleveraging_gate,
      };

      const coefficientChange = bestParams.theta.some((v, i) => Math.abs(v - theta0[i]) > 1e-8);
      const gateChange = Object.keys(pretrainedParams).some(k => k !== "theta" && bestParams[k] !== pretrainedParams[k]);
      const fitWork = {
        data_source: options.files_payload?.length ? "Uploaded tape" : "Synthetic preset",
        input_snapshots: sessions.reduce((n, s) => n + s.observedSnapshots, 0),
        retained_snapshots: sessions.reduce((n, s) => n + s.n, 0),
        fit_rows: nTrainSamples, selection_rows: nValSamples,
        active_coefficients: activeDim, solver: "Float64 ridge", fit_passes: 1,
        outcome: coefficientChange ? "Coefficients adapted" : gateChange ? "Gates only" : "Prior retained",
        candidate_coefficients: Array.from(thetaFit, v => roundDec(v, 8)),
        ...scratchWork,
      };
      const retainedAlpha = scratchWork ? null : roundDec(bestAlpha, 4);
      const valSummary = {
        pretrained_val_btc: pretrainedValBtc,
        finetuned_val_btc: bestValBtc,
        val_improvement_btc: roundDec(bestValBtc - pretrainedValBtc, 6),
        retention_alpha: retainedAlpha,
        shrinkage_lambda: roundDec(lambda, 4),
        effective_dof: effectiveDof,
        overfit_guard_passed: bestValBtc >= pretrainedValBtc - 1e-9,
        causal_audit_passed: splitChecked,
      };

      const modelBundle = {
        format: MODEL_BUNDLE_FORMAT,
        schema_version: "1.0",
        hash_alg: CANONICAL_HASH_ALG,
        bundle_id: bundleId,
        created_utc: createdUtc,
        base_model_id: baseModelId,
        base_model_title: baseSpec.title,
        mode,
        compute_target: "browser_worker",
        requested_compute_target: computeTargetObj.id,
        fit_work: fitWork,
        ...(prepared.priorSelection && {prior_selection: prepared.priorSelection}),
        train_days_utc: trainDaysUtc,
        train_fingerprints: trainFingerprints,
        weights_sha256: weightsSha256,
        pretrained_sha256: baseSpec.pretrained_sha256,
        hyperparams: {
          shrinkage_lambda: roundDec(lambda, 4),
          retention_alpha: retainedAlpha,
          effective_dof: effectiveDof,
          purge_fraction: sessions.length === 1 ? (valPartitions[0].start - trainPartitions[0].end) / sessions[0].n : 0,
          val_fraction: nValSamples / fitWork.retained_snapshots,
        },
        adapted_params: adaptedParams,
        news_encoder_state: newsEncoderState,
        val_summary: valSummary,
      };

      const filesArg = sessions.map((s) => `"${s.filename}"`).join(" ");
      const nativeCliCommands = scratchWork ? null : {
        linux: `OMP_NUM_THREADS=1 tradingOlivie finetune --files ${filesArg} --mode ${mode} --base-model ${baseModelId} --shrinkage-lambda ${lambda.toFixed(2)} --output model_finetuned.olivie.json --compute-target linux`,
        macos: `VECLIB_MAXIMUM_THREADS=1 tradingOlivie finetune --files ${filesArg} --mode ${mode} --base-model ${baseModelId} --shrinkage-lambda ${lambda.toFixed(2)} --output model_finetuned.olivie.json --compute-target macos`,
        colab_summary: `Download olivie_finetune_${baseModelId}.ipynb, open in Google Colab (Runtime -> T4/A100 GPU), run all cells, and import model_finetuned.olivie.json in Olivie Studio.`,
      };

      const elapsedMs = roundDec(fitClockMs() - t0, 2);
      const operation = scratchWork ? "Scratch training" : "Fine-tuning";
      emit(100, "complete", `${operation} complete in ${elapsedMs} ms (${bundleId}).`);

      return {
        run_id: `run_${bundleId}`,
        mode,
        base_model_id: baseModelId,
        base_model_title: baseSpec.title,
        compute_target: "browser_worker",
        requested_compute_target: computeTargetObj.id,
        fit_work: fitWork,
        ...(prepared.priorSelection && {prior_selection: prepared.priorSelection}),
        runtime_label: "Browser worker · CPU",
        elapsed_ms: elapsedMs,
        days_summary: daysSummary,
        news_result: useNews ? newsResult : newsResult || null,
        training_metrics: {
          training_loss: trainingLoss,
          loss_curve: lossCurve,
          pretrained_val_btc: pretrainedValBtc,
          finetuned_val_btc: bestValBtc,
          val_improvement_btc: roundDec(bestValBtc - pretrainedValBtc, 6),
          shrinkage_lambda: roundDec(lambda, 4),
          retention_alpha: retainedAlpha,
          effective_dof: effectiveDof,
          overfit_guard_passed: bestValBtc >= pretrainedValBtc - 1e-9,
          causal_audit_passed: splitChecked,
          audit_notes: auditNotes,
        },
        parameter_deltas: parameterDeltas,
        model_bundle: modelBundle,
        native_cli_commands: nativeCliCommands,
      };
    }

    // -------------------------------------------------------------------------
    // 6. Ready-Model Import Validator (`importReadyModelSync`)
    // -------------------------------------------------------------------------
    function importReadyModelSync(rawJsonText) {
      let parsed;
      if (typeof rawJsonText === "string") {
        const trimmed = rawJsonText.trim();
        if (!trimmed) {
          throw new Error("Empty model bundle JSON input");
        }
        if (trimmed.includes("__reduce__") || trimmed.includes("pickle")) {
          throw new Error("Zero-pickle policy rejected unsafe serialization token in model bundle");
        }
        try {
          parsed = JSON.parse(trimmed);
        } catch (err) {
          throw new Error(`Invalid JSON in ready-model bundle: ${err.message}`);
        }
      } else if (rawJsonText && typeof rawJsonText === "object") {
        parsed = JSON.parse(JSON.stringify(rawJsonText));
      } else {
        throw new Error("Model bundle must be a JSON string or object");
      }

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Model bundle root must be a JSON object");
      }
      if (parsed.model_bundle && typeof parsed.model_bundle === "object") {
        parsed = parsed.model_bundle;
      }
      if (parsed.format !== MODEL_BUNDLE_FORMAT) {
        throw new Error(
          `Unsupported model bundle format "${String(parsed.format)}"; expected "${MODEL_BUNDLE_FORMAT}"`
        );
      }
      const baseId = String(parsed.base_model_id || "").trim();
      if (!baseId) {
        throw new Error("Model bundle missing required base_model_id");
      }
      const fallbackSpec = BASE_MODELS_MAP.get(baseId) || BASE_MODELS_CATALOG[0];

      const rawAdapted = parsed.adapted_params || parsed.weights || {};
      if (!rawAdapted || typeof rawAdapted !== "object") {
        throw new Error("Model bundle missing adapted_params");
      }

      // Normalize theta from `theta`, `theta_finetuned`, `weights`, `feature_weights`, or `w_0..w_k`
      let thetaArr = null;
      if (Array.isArray(rawAdapted.theta)) {
        thetaArr = rawAdapted.theta;
      } else if (Array.isArray(rawAdapted.theta_finetuned)) {
        thetaArr = rawAdapted.theta_finetuned;
      } else if (Array.isArray(rawAdapted.weights)) {
        thetaArr = rawAdapted.weights;
      } else if (rawAdapted.feature_weights && typeof rawAdapted.feature_weights === "object") {
        thetaArr = FEATURE_SCHEMA.map((f, idx) =>
          rawAdapted.feature_weights[f.name] !== undefined
            ? rawAdapted.feature_weights[f.name]
            : fallbackSpec.theta0[idx]
        );
      } else if (rawAdapted.w_0 !== undefined) {
        thetaArr = [];
        for (let k = 0; k < 10 && rawAdapted[`w_${k}`] !== undefined; k += 1) {
          thetaArr.push(rawAdapted[`w_${k}`]);
        }
      }

      if (!Array.isArray(thetaArr) || thetaArr.length === 0) {
        throw new Error("Model bundle adapted_params must provide a non-empty numeric theta/theta_finetuned vector");
      }
      for (let i = 0; i < thetaArr.length; i += 1) {
        if (typeof thetaArr[i] !== "number" || !Number.isFinite(thetaArr[i])) {
          throw new Error(`Non-finite weight detected at index ${i} in adapted_params`);
        }
      }

      // Verify SHA-256 tamper integrity FIRST against rawAdapted (supports both Python and JS canonical digests)
      if (parsed.weights_sha256 !== undefined) {
        const shaStr = String(parsed.weights_sha256).trim();
        if (!/^[0-9a-f]{64}$/i.test(shaStr)) {
          throw new Error("Invalid weights_sha256 hex digest in model bundle");
        }
        const pySha = computeBundleWeightsSha256(baseId, rawAdapted);
        const jsRoundtripSha = sha256Hex(
          canonicalJson({ base_model_id: String(baseId), adapted_params: rawAdapted })
        );
        const jsSha = sha256Hex(canonicalJson(rawAdapted));
        const hasStructuredTheta =
          parsed.hash_alg === CANONICAL_HASH_ALG ||
          (Array.isArray(rawAdapted.theta_finetuned) && Array.isArray(rawAdapted.theta_0));
        if (hasStructuredTheta) {
          const lowSha = shaStr.toLowerCase();
          if (
            lowSha !== pySha.toLowerCase() &&
            lowSha !== jsRoundtripSha.toLowerCase() &&
            lowSha !== jsSha.toLowerCase()
          ) {
            throw new Error("Model bundle weights_sha256 integrity check failed (tampered weights)");
          }
        }
      }

      const checkScalar = (val, defVal, name) => {
        if (val === undefined || val === null) return defVal;
        const n = Number(val);
        if (!Number.isFinite(n)) throw new Error(`Non-finite scalar parameter ${name} in model bundle`);
        return n;
      };

      const mode =
        MODE_ALIASES[String(parsed.mode || "1_single_day").trim().toLowerCase()] || "1_single_day";
      const useNews =
        rawAdapted.use_news_features !== undefined
          ? Boolean(rawAdapted.use_news_features)
          : rawAdapted.use_news !== undefined
            ? Boolean(rawAdapted.use_news)
            : Boolean(parsed.news_encoder_state?.enabled || mode === "3_single_day_news" || mode === "4_multi_day_news");

      const rawT0 = Array.isArray(rawAdapted.theta0)
        ? rawAdapted.theta0
        : Array.isArray(rawAdapted.theta_0)
          ? rawAdapted.theta_0
          : null;
      if (rawT0) {
        for (let k = 0; k < rawT0.length; k += 1) {
          if (typeof rawT0[k] !== "number" || !Number.isFinite(rawT0[k])) {
            throw new Error(`Non-finite prior weight theta0 at index ${k}`);
          }
        }
      }

      const jsFeatureNames = FEATURE_SCHEMA.map((f) => f.name);
      const incomingNames = Array.isArray(rawAdapted.feature_names)
        ? rawAdapted.feature_names.map((s) => String(s))
        : null;
      const isNativeJsSchema =
        incomingNames === null
          ? Array.isArray(rawAdapted.theta)
          : incomingNames.length === jsFeatureNames.length &&
            incomingNames.every((nm, idx) => nm === jsFeatureNames[idx]);

      const normTheta = new Array(10);
      const normTheta0 = new Array(10);

      if (isNativeJsSchema) {
        for (let k = 0; k < 10; k += 1) {
          normTheta[k] = roundDec(k < thetaArr.length ? Number(thetaArr[k]) : fallbackSpec.theta0[k], 6);
          normTheta0[k] = roundDec(
            rawT0 && k < rawT0.length ? Number(rawT0[k]) : fallbackSpec.theta0[k],
            6
          );
        }
      } else {
        // Remap external Python / CLI feature_names (`FEATURE_CHANNEL_NAMES`) onto `FEATURE_SCHEMA`
        // preserving exact per-channel sign & scale relative to `fallbackSpec.theta0`
        const srcMap = new Map();
        const namesList = incomingNames || [];
        for (let i = 0; i < Math.min(namesList.length, thetaArr.length); i += 1) {
          const tfVal = Number(thetaArr[i]);
          const t0Val = rawT0 && i < rawT0.length ? Number(rawT0[i]) : tfVal;
          srcMap.set(namesList[i], { tf: tfVal, t0: t0Val });
        }

        const evalChannelSpec = (candNames) => {
          for (const nm of candNames) {
            if (!srcMap.has(nm)) continue;
            const { tf, t0 } = srcMap.get(nm);
            if (Math.abs(t0) > 1e-6) {
              return { kind: "ratio", val: clamp(tf / t0, 0.25, 2.5) };
            }
            if (Math.abs(tf) > 1e-6) {
              return { kind: "delta", val: clamp(tf * 2.0, -2.0, 2.0) };
            }
            return { kind: "ratio", val: 1.0 };
          }
          return { kind: "ratio", val: 1.0 };
        };

        const channelCandidates = [
          ["ofi_l1", "ofi_impulse"],
          ["microprice_skew"],
          ["queue_imbalance_l5", "queue_imbalance_d5"],
          ["spread_regime_interact"],
          ["bipower_vol_gate", "bipower_vol_damping", "short_momentum_ema"],
          ["cross_venue_lead_lag"],
          ["domain24_projection", "news_hawkes_sentiment"],
          ["macro_mood96_state", "news_hawkes_sentiment"],
          ["news_hawkes_sentiment", "hawkes_narrative_impulse"],
          ["news_film_shift_beta", "shock_revert_interaction"],
        ];

        for (let k = 0; k < 10; k += 1) {
          const priorK = !useNews && k >= 6 ? 0.0 : fallbackSpec.theta0[k];
          normTheta0[k] = roundDec(priorK, 6);
          if (!useNews && k >= 6) {
            normTheta[k] = 0.0;
            continue;
          }
          let spec = evalChannelSpec(channelCandidates[k]);
          if (k === 0 && spec.kind === "ratio" && srcMap.has("trade_flow_ema")) {
            const tfSpec = evalChannelSpec(["trade_flow_ema"]);
            if (tfSpec.kind === "ratio") {
              spec = { kind: "ratio", val: 0.72 * spec.val + 0.28 * tfSpec.val };
            }
          }
          if (spec.kind === "ratio") {
            normTheta[k] = roundDec(clamp(priorK * spec.val, -4.5, 4.5), 6);
          } else {
            normTheta[k] = roundDec(clamp(priorK + spec.val, -4.5, 4.5), 6);
          }
        }
      }

      let entryThr0;
      let entryThr;
      if (rawAdapted.entry_threshold_bp !== undefined && isNativeJsSchema) {
        entryThr = checkScalar(
          rawAdapted.entry_threshold_bp,
          fallbackSpec.controller_prior.entry_threshold_bp,
          "entry_threshold_bp"
        );
        entryThr0 = checkScalar(
          rawAdapted.entry_threshold_0,
          fallbackSpec.controller_prior.entry_threshold_bp,
          "entry_threshold_0"
        );
      } else {
        const pyThr = checkScalar(
          rawAdapted.entry_threshold ?? rawAdapted.entry_threshold_bp,
          0.42,
          "entry_threshold"
        );
        const pyThr0 = checkScalar(rawAdapted.entry_threshold_0, pyThr || 0.42, "entry_threshold_0");
        const rawThrRatio = pyThr0 > 1e-6 ? clamp(pyThr / pyThr0, 0.55, 1.65) : 1.0;
        const thrRatio = rawThrRatio > 1.0 ? 1.0 + 0.35 * (rawThrRatio - 1.0) : rawThrRatio;
        entryThr0 = fallbackSpec.controller_prior.entry_threshold_bp;
        entryThr = clamp(entryThr0 * thrRatio, 0.65, 2.6);
      }

      let skewDamp0;
      let skewDamp;
      if (rawAdapted.inv_skew_damping !== undefined && isNativeJsSchema) {
        skewDamp = checkScalar(
          rawAdapted.inv_skew_damping,
          fallbackSpec.controller_prior.inv_skew_damping,
          "inv_skew_damping"
        );
        skewDamp0 = checkScalar(
          rawAdapted.skew_damping_0,
          fallbackSpec.controller_prior.inv_skew_damping,
          "skew_damping_0"
        );
      } else {
        const pySkew = checkScalar(
          rawAdapted.skew_damping ?? rawAdapted.inv_skew_damping ?? rawAdapted.inventory_skew_damping,
          0.32,
          "skew_damping"
        );
        const pySkew0 = checkScalar(rawAdapted.skew_damping_0, pySkew || 0.32, "skew_damping_0");
        const skewRatio = pySkew0 > 1e-6 ? clamp(pySkew / pySkew0, 0.55, 1.65) : 1.0;
        skewDamp0 = fallbackSpec.controller_prior.inv_skew_damping;
        skewDamp = clamp(skewDamp0 * skewRatio, 0.65, 2.6);
      }

      let filmGamma0;
      let filmGamma;
      if (rawAdapted.film_gamma_gain !== undefined && isNativeJsSchema) {
        filmGamma = checkScalar(rawAdapted.film_gamma_gain, fallbackSpec.film_prior.gamma0, "film_gamma_gain");
        filmGamma0 = checkScalar(
          rawAdapted.film_gamma_scale_0,
          fallbackSpec.film_prior.gamma0,
          "film_gamma_scale_0"
        );
      } else {
        const pyFg = checkScalar(
          rawAdapted.film_gamma_scale ?? rawAdapted.film_gamma,
          useNews ? 1.0 : 0.0,
          "film_gamma_scale"
        );
        const pyFg0 = checkScalar(rawAdapted.film_gamma_scale_0, pyFg > 0 ? pyFg : 1.0, "film_gamma_scale_0");
        const fgRatio = useNews && pyFg0 > 1e-6 && pyFg > 1e-6 ? clamp(pyFg / pyFg0, 0.6, 1.5) : 1.0;
        filmGamma0 = useNews ? fallbackSpec.film_prior.gamma0 : 1.0;
        filmGamma = useNews ? clamp(filmGamma0 * fgRatio, 0.55, 1.65) : 1.0;
      }

      let filmBeta0;
      let filmBeta;
      if (rawAdapted.film_beta_shift !== undefined && isNativeJsSchema) {
        filmBeta = checkScalar(rawAdapted.film_beta_shift, fallbackSpec.film_prior.beta0, "film_beta_shift");
        filmBeta0 = checkScalar(
          rawAdapted.film_beta_scale_0,
          fallbackSpec.film_prior.beta0,
          "film_beta_scale_0"
        );
      } else {
        const pyFb = checkScalar(rawAdapted.film_beta_scale ?? rawAdapted.film_beta, 0.0, "film_beta_scale");
        const pyFb0 = checkScalar(rawAdapted.film_beta_scale_0, 0.0, "film_beta_scale_0");
        filmBeta0 = useNews ? fallbackSpec.film_prior.beta0 : 0.0;
        filmBeta = useNews ? clamp(filmBeta0 + (pyFb - pyFb0), -0.35, 0.35) : 0.0;
      }

      const normalizedAdapted = {
        ...rawAdapted,
        feature_names: jsFeatureNames,
        theta: normTheta,
        theta_finetuned: normTheta.slice(),
        theta0: normTheta0,
        theta_0: normTheta0.slice(),
        entry_threshold_0: roundDec(entryThr0, 6),
        entry_threshold: roundDec(entryThr, 6),
        entry_threshold_bp: roundDec(entryThr, 6),
        skew_damping_0: roundDec(skewDamp0, 6),
        skew_damping: roundDec(skewDamp, 6),
        inv_skew_damping: roundDec(skewDamp, 6),
        film_gamma_scale_0: roundDec(filmGamma0, 6),
        film_gamma_scale: roundDec(filmGamma, 6),
        film_gamma_gain: roundDec(filmGamma, 6),
        film_beta_scale_0: roundDec(filmBeta0, 6),
        film_beta_scale: roundDec(filmBeta, 6),
        film_beta_shift: roundDec(filmBeta, 6),
        shock_deleveraging_gate: checkScalar(
          rawAdapted.shock_deleveraging_gate,
          fallbackSpec.film_prior.shock_deleveraging0,
          "shock_deleveraging_gate"
        ),
        use_news: useNews,
        use_news_features: useNews,
      };

      const cleanTrainDays = Array.isArray(parsed.train_days_utc)
        ? parsed.train_days_utc.map((d) => String(d).trim()).filter(Boolean)
        : [];
      let cleanFingerprints = {};
      if (Array.isArray(parsed.train_fingerprints)) {
        parsed.train_fingerprints.forEach((fp, idx) => {
          const dKey = cleanTrainDays[idx] || `day_${idx + 1}`;
          if (fp) cleanFingerprints[dKey] = String(fp).trim();
        });
      } else if (parsed.train_fingerprints && typeof parsed.train_fingerprints === "object") {
        for (const [k, v] of Object.entries(parsed.train_fingerprints)) {
          if (v) cleanFingerprints[String(k)] = String(v).trim();
        }
      }

      const computedSha = isNativeJsSchema
        ? parsed.weights_sha256 || computeBundleWeightsSha256(baseId, normalizedAdapted)
        : computeBundleWeightsSha256(baseId, normalizedAdapted);
      const normalizedBundle = {
        ...parsed,
        format: MODEL_BUNDLE_FORMAT,
        bundle_id: String(parsed.bundle_id || `imported_${baseId}_${computedSha.slice(0, 8)}`),
        created_utc: String(parsed.created_utc || new Date().toISOString().replace(/\.\d{3}Z$/, "Z")),
        base_model_id: baseId,
        base_model_title: methodDisplayText(parsed.base_model_title || fallbackSpec.title),
        mode,
        compute_target: String(parsed.compute_target || "external_import"),
        train_days_utc: cleanTrainDays,
        train_fingerprints: cleanFingerprints,
        weights_sha256: computedSha,
        pretrained_sha256: String(parsed.pretrained_sha256 || fallbackSpec.pretrained_sha256),
        adapted_params: normalizedAdapted,
        news_encoder_state: parsed.news_encoder_state || {
          enabled: useNews,
          mode,
          encoders_used: useNews ? ENCODERS_USED.slice() : [],
          hawkes_half_life_min: 360.0,
          last_hawkes_carry: 0.0,
          last_mood_index: 0.0,
        },
        val_summary: parsed.val_summary || {},
      };

      return {
        valid: true,
        model_bundle: normalizedBundle,
      };
    }

    // -------------------------------------------------------------------------
    // 7. Google Colab `.ipynb` Generator (`buildColabNotebookJson`) — nbformat 4.5
    // -------------------------------------------------------------------------
    function toNbSourceLines(codeStr) {
      const lines = String(codeStr).split("\n");
      return lines.map((ln, idx) => (idx < lines.length - 1 ? `${ln}\n` : ln));
    }

    function buildColabNotebookObject(config = {}, modelBundle = null) {
      const baseId = String(
        modelBundle?.base_model_id || config?.base_model_id || "autodrive_xl_v40"
      );
      const baseSpec = BASE_MODELS_MAP.get(baseId) || BASE_MODELS_CATALOG[0];
      const mode =
        MODE_ALIASES[String(modelBundle?.mode || config?.mode || "3_single_day_news").toLowerCase()] ||
        "3_single_day_news";
      const rawCfgLambda =
        modelBundle?.hyperparams?.shrinkage_lambda ?? config?.shrinkage_lambda ?? null;
      if (rawCfgLambda !== undefined && rawCfgLambda !== null && rawCfgLambda !== "") {
        if (typeof rawCfgLambda === "boolean") {
          throw new Error("shrinkage_lambda must be a finite positive number in (0, 10000]");
        }
        const chk = Number(rawCfgLambda);
        if (!Number.isFinite(chk) || chk <= 0.0 || chk > 10000.0) {
          throw new Error("shrinkage_lambda must be a finite positive number in (0, 10000]");
        }
      }
      const lambdaVal = Number(rawCfgLambda ?? baseSpec.default_lambda);
      const trainDays = mode.startsWith("2_") || mode.startsWith("4_")
          ? ["2024-09-16", "2024-09-17", "2024-09-18"]
          : ["2024-09-17"];

      const mdIntro = [
        `# Olivie Studio — Portable adapter example`,
        ``,
        `Fit a small PyTorch ridge head using the ${baseSpec.title} family prior at λ=${lambdaVal}.`,
        `The default prices and timed news signals are generated examples. Studio uploads stay on the device.`,
        `To use observed prices, set CUSTOM_DAY_PATHS to dated NPZ files with bid_px and ask_px in USD and t in UTC seconds of day.`,
        `The notebook selects the blend by squared error and exports an importable adapter. The Lab uses its own features and execution simulator.`,
      ].join("\n");

      const codeSetup = [
        `import re`,
        `import hashlib`,
        `import json`,
        `import math`,
        `from datetime import datetime, timezone`,
        `import numpy as np`,
        `import torch`,
        `import matplotlib.pyplot as plt`,
        ``,
        `DEVICE = torch.device("cuda" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu"))`,
        `DTYPE = torch.float32 if DEVICE.type == "mps" else torch.float64`,
        `print("Olivie Colab Fine-Tuner | Device:", DEVICE, "| PyTorch:", torch.__version__)`,
        ``,
        `BASE_MODEL_ID = ${JSON.stringify(baseSpec.model_id)}`,
        `BASE_MODEL_TITLE = ${JSON.stringify(baseSpec.title)}`,
        `PRETRAINED_SHA256 = ${JSON.stringify(baseSpec.pretrained_sha256)}`,
        `MODE = ${JSON.stringify(mode)}`,
        `SHRINKAGE_LAMBDA = float(${roundDec(lambdaVal, 4)})`,
        `TRAIN_DAYS_UTC = ${JSON.stringify(trainDays)}`,
        `FEATURE_NAMES = ${JSON.stringify(FEATURE_SCHEMA.map((f) => f.name))}`,
        `THETA_0 = np.array(${JSON.stringify(baseSpec.theta0)}, dtype=np.float64)`,
        `ENTRY_THR_0 = float(${baseSpec.controller_prior.entry_threshold_bp})`,
        `INV_SKEW_0 = float(${baseSpec.controller_prior.inv_skew_damping})`,
        `FILM_GAMMA_0 = float(${baseSpec.film_prior.gamma0})`,
        `FILM_BETA_0 = float(${baseSpec.film_prior.beta0})`,
        `SHOCK_DELEV_0 = float(${baseSpec.film_prior.shock_deleveraging0})`,
      ].join("\n");

      const codeData = [
        `# Optionally provide dated NPZ files (UTC seconds in t, USD in bid_px and ask_px).`,
        `CUSTOM_DAY_PATHS = []  # e.g. ["bitmex_2024-09-17.npz"]`,
        ``,
        `def load_or_generate_sessions(days_utc, custom_paths):`,
        `    sessions = []`,
        `    if custom_paths:`,
        `        for p in custom_paths:`,
        `            date = re.search(r"(20[0-9]{2})-?([0-9]{2})-?([0-9]{2})", str(p).split("/")[-1])`,
        `            if date is None: raise ValueError("Include the UTC date in each filename")`,
        `            with np.load(p, allow_pickle=False) as z:`,
        `                b0 = np.asarray(z["bid_px"], dtype=float)`,
        `                a0 = np.asarray(z["ask_px"], dtype=float)`,
        `                b0 = b0[:, 0] if b0.ndim == 2 else b0`,
        `                a0 = a0[:, 0] if a0.ndim == 2 else a0`,
        `                t_sec = np.asarray(z["t"], dtype=float)`,
        `                if b0.ndim != 1 or t_sec.shape != b0.shape or a0.shape != b0.shape or len(b0) < 40:`,
        `                    raise ValueError("Need at least 40 aligned, timestamped bid/ask observations")`,
        `                if not np.all(np.isfinite([b0, a0, t_sec])) or np.any(b0 <= 0) or np.any(a0 <= b0) or np.any(np.diff(t_sec) < 0) or np.any((t_sec < 0) | (t_sec >= 86400)):`,
        `                    raise ValueError("Invalid price or UTC observation clock")`,
        `                sessions.append({"day_utc": "-".join(date.groups()), "t_sec": t_sec, "bid0": b0, "ask0": a0})`,
        `        dates = {s["day_utc"] for s in sessions}`,
        `        if len(dates) != len(sessions) or (MODE.startswith(("2_", "4_")) and len(dates) < 2) or (MODE.startswith(("1_", "3_")) and len(dates) != 1):`,
        `            raise ValueError("Supply one session per UTC date for the selected mode")`,
        `        return sorted(sessions, key=lambda session: session["day_utc"])`,
        `    for d_idx, day_utc in enumerate(sorted(days_utc)):`,
        `        rng = np.random.default_rng(20240916 + d_idx)`,
        `        n = 1080`,
        `        t_sec = np.linspace(240.0, 85860.0, n)`,
        `        latent = np.zeros(n, dtype=np.float64)`,
        `        eps = rng.standard_normal(n)`,
        `        for i in range(1, n):`,
        `            latent[i] = 0.87 * latent[i - 1] + 0.49 * eps[i]`,
        `        ret_bp = 1.85 * latent + 0.65 * rng.standard_normal(n)`,
        `        mid = (58500.0 + 900.0 * d_idx) * np.exp(np.cumsum(ret_bp) * 1e-4)`,
        `        b0 = np.floor(mid * 10.0) / 10.0`,
        `        a0 = b0 + 0.1`,
        `        sessions.append({"day_utc": day_utc, "t_sec": t_sec, "bid0": b0, "ask0": a0, "latent": latent})`,
        `    return sessions`,
        ``,
        `SESSIONS = load_or_generate_sessions(TRAIN_DAYS_UTC, CUSTOM_DAY_PATHS)`,
        `print("Loaded chronological sessions:", [s["day_utc"] for s in SESSIONS])`,
      ].join("\n");

      const codeNewsClean = [
        `# Strict causal news Domain-24, Macro-Mood-96, N6 FiLM & Hawkes Cross-Day encoder`,
        `USE_NEWS = MODE in ("3_single_day_news", "4_multi_day_news")`,
        `ASOF_CUTOFF_SEC = 85800.0  # 23:50:00 UTC mandatory EOD settlement`,
        ``,
        `def build_features_and_targets(session, use_news):`,
        `    t_sec, b0, a0 = session["t_sec"], session["bid0"], session["ask0"]`,
        `    mid = 0.5 * (b0 + a0)`,
        `    n = len(mid)`,
        `    X = np.zeros((n, 10), dtype=np.float64)`,
        `    ret = np.zeros(n, dtype=np.float64)`,
        `    ret[1:] = 1e4 * np.log(mid[1:] / mid[:-1])`,
        `    sig = session.get("latent", np.tanh(ret))`,
        `    X[:, 0] = np.clip(1.25 * sig, -4.0, 4.0)`,
        `    X[:, 1] = np.clip(0.95 * sig, -4.0, 4.0)`,
        `    X[:, 2] = np.clip(1.15 * sig, -4.0, 4.0)`,
        `    X[:, 3] = np.clip(0.35 * sig, -4.0, 4.0)`,
        `    X[:, 4] = np.clip(-0.25 * ret, -4.0, 4.0)`,
        `    X[:, 5] = np.clip(0.45 * sig, -4.0, 4.0)`,
        `    if use_news and not CUSTOM_DAY_PATHS:`,
        `        # Synthetic preset event. (> 85800s) items are strictly excluded (0.0 intraday leak)`,
        `        causal_mask = (t_sec >= 45000.0) & (t_sec <= ASOF_CUTOFF_SEC)`,
        `        decay = np.where(causal_mask, np.exp(-(t_sec - 45000.0) / 21600.0), 0.0)`,
        `        X[:, 6] = 0.48 * decay`,
        `        X[:, 7] = 0.42 * decay`,
        `        X[:, 8] = 0.55 * decay`,
        `        X[:, 9] = 0.25 * decay * X[:, 4]`,
        `    horizon = min(12, max(1, n // 90))`,
        `    y = np.zeros(n, dtype=np.float64)`,
        `    y[:-horizon] = 1e4 * np.log(mid[horizon:] / mid[:-horizon])`,
        `    return X, np.clip(y, -35.0, 35.0), horizon`,
      ].join("\n");

      const codeTrain = [
        `# Warm-started PyTorch / Float64 Tikhonov Ridge toward THETA_0 + Empirical-Bayes retention alpha`,
        `X_tr_list, y_tr_list, X_va_list, y_va_list = [], [], [], []`,
        `for idx, s in enumerate(SESSIONS):`,
        `    X_s, y_s, h_step = build_features_and_targets(s, USE_NEWS)`,
        `    n = len(y_s)`,
        `    if len(SESSIONS) == 1:`,
        `        i_tr = int(0.70 * n) - h_step`,
        `        i_va = int(0.80 * n)`,
        `        X_tr_list.append(X_s[:i_tr]); y_tr_list.append(y_s[:i_tr])`,
        `        X_va_list.append(X_s[i_va:-h_step]); y_va_list.append(y_s[i_va:-h_step])`,
        `    elif idx == len(SESSIONS) - 1:`,
        `        X_va_list.append(X_s[:-h_step]); y_va_list.append(y_s[:-h_step])`,
        `    else:`,
        `        X_tr_list.append(X_s[:-h_step]); y_tr_list.append(y_s[:-h_step])`,
        ``,
        `X_tr = torch.tensor(np.vstack(X_tr_list), dtype=DTYPE, device=DEVICE)`,
        `y_tr = torch.tensor(np.concatenate(y_tr_list), dtype=DTYPE, device=DEVICE)`,
        `X_va = torch.tensor(np.vstack(X_va_list), dtype=DTYPE, device=DEVICE)`,
        `y_va = torch.tensor(np.concatenate(y_va_list), dtype=DTYPE, device=DEVICE)`,
        `theta0_t = torch.tensor(THETA_0, dtype=DTYPE, device=DEVICE)`,
        ``,
        `active_cols = 10 if USE_NEWS else 6`,
        `X_tr_a = X_tr[:, :active_cols]`,
        `lam_eff = SHRINKAGE_LAMBDA * max(1.0, float(X_tr_a.shape[0]) / 240.0)`,
        `A = X_tr_a.T @ X_tr_a + lam_eff * torch.eye(active_cols, dtype=DTYPE, device=DEVICE)`,
        `rhs = X_tr_a.T @ (y_tr - X_tr_a @ theta0_t[:active_cols])`,
        `delta_theta = torch.linalg.solve(A, rhs)`,
        `theta_fit = theta0_t.clone()`,
        `theta_fit[:active_cols] = torch.clamp(theta0_t[:active_cols] + delta_theta, -4.5, 4.5)`,
        ``,
        `alphas = [0.0, 0.2, 0.4, 0.6, 0.8, 1.0]`,
        `tr_losses, va_losses = [], []`,
        `best_alpha, best_va = 0.0, float("inf")`,
        `for a in alphas:`,
        `    th = (1.0 - a) * theta0_t + a * theta_fit`,
        `    tl = float(torch.mean((y_tr - X_tr @ th) ** 2).item())`,
        `    vl = float(torch.mean((y_va - X_va @ th) ** 2).item())`,
        `    tr_losses.append(tl); va_losses.append(vl)`,
        `    if vl < best_va:`,
        `        best_va, best_alpha = vl, a`,
        ``,
        `theta_final = ((1.0 - best_alpha) * theta0_t + best_alpha * theta_fit).detach().cpu().numpy()`,
        `print(f"Selected Empirical-Bayes alpha={best_alpha:.2f} | Val MSE: {va_losses[0]:.4f} -> {best_va:.4f}")`,
        ``,
        `plt.figure(figsize=(8, 3.6))`,
        `plt.plot(alphas, tr_losses, marker="o", label="Train MSE")`,
        `plt.plot(alphas, va_losses, marker="s", label="Purged Validation MSE")`,
        `plt.axvline(best_alpha, linestyle="--", color="#1a73e8", label=f"Selected alpha={best_alpha:.2f}")`,
        `plt.xlabel("Retention alpha toward adapted Ridge weights")`,
        `plt.ylabel("Mean Squared Error (bps^2)")`,
        `plt.title(f"Olivie Fine-Tuning Convergence ({BASE_MODEL_ID})")`,
        `plt.legend(); plt.grid(True, alpha=0.25); plt.tight_layout(); plt.show()`,
      ].join("\n");

      const codeExport = [
        `theta_ft_list = [round(float(v), 6) for v in theta_final.tolist()]`,
        `theta_0_list = [round(float(v), 6) for v in THETA_0.tolist()]`,
        `thr_ft = round(max(0.75, ENTRY_THR_0 - 0.12 * best_alpha), 6)`,
        `adapted_params = {`,
        `    "feature_names": FEATURE_NAMES,`,
        `    "theta": theta_ft_list,`,
        `    "theta_finetuned": theta_ft_list,`,
        `    "theta0": theta_0_list,`,
        `    "theta_0": theta_0_list,`,
        `    "entry_threshold_0": round(ENTRY_THR_0, 6),`,
        `    "entry_threshold": thr_ft,`,
        `    "entry_threshold_bp": thr_ft,`,
        `    "skew_damping_0": round(INV_SKEW_0, 6),`,
        `    "skew_damping": round(INV_SKEW_0, 6),`,
        `    "inv_skew_damping": round(INV_SKEW_0, 6),`,
        `    "film_gamma_scale_0": round(FILM_GAMMA_0, 6),`,
        `    "film_gamma_scale": round(FILM_GAMMA_0, 6),`,
        `    "film_gamma_gain": round(FILM_GAMMA_0, 6),`,
        `    "film_beta_scale_0": round(FILM_BETA_0, 6),`,
        `    "film_beta_scale": round(FILM_BETA_0, 6),`,
        `    "film_beta_shift": round(FILM_BETA_0, 6),`,
        `    "shock_deleveraging_gate": round(SHOCK_DELEV_0, 6),`,
        `    "use_news": bool(USE_NEWS),`,
        `    "use_news_features": bool(USE_NEWS),`,
        `}`,
        `weights_sha = hashlib.sha256(`,
        `    json.dumps({"base_model_id": BASE_MODEL_ID, "adapted_params": adapted_params}, sort_keys=True, separators=(",", ":")).encode("utf-8")`,
        `).hexdigest()`,
        `bundle = {`,
        `    "format": "olivie_finetuned_model_v1",`,
        `    "schema_version": "1.0",`,
        `    "bundle_id": f"colab_{BASE_MODEL_ID}_{weights_sha[:8]}",`,
        `    "created_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),`,
        `    "base_model_id": BASE_MODEL_ID,`,
        `    "base_model_title": BASE_MODEL_TITLE,`,
        `    "mode": MODE,`,
        `    "compute_target": "colab",`,
        `    "train_days_utc": [s["day_utc"] for s in SESSIONS],`,
        `    "data_source": "uploaded_npz" if CUSTOM_DAY_PATHS else "synthetic_notebook_example",`,
        `    "runtime_device": str(DEVICE),`,
        `    "train_fingerprints": {},`,
        `    "weights_sha256": weights_sha,`,
        `    "pretrained_sha256": PRETRAINED_SHA256,`,
        `    "hyperparams": {"shrinkage_lambda": SHRINKAGE_LAMBDA, "retention_alpha": best_alpha},`,
        `    "adapted_params": adapted_params,`,
        `    "news_encoder_state": {"enabled": bool(USE_NEWS), "mode": MODE, "hawkes_half_life_min": 360.0},`,
        `    "val_summary": {"val_mse_pretrained": round(va_losses[0], 5), "val_mse_finetuned": round(best_va, 5), "retention_alpha": best_alpha},`,
        `}`,
        `out_path = "model_finetuned.olivie.json"`,
        `with open(out_path, "w", encoding="utf-8") as fh:`,
        `    json.dump(bundle, fh, indent=2)`,
        `print("Saved ready-model bundle:", out_path, "| sha256:", weights_sha[:16])`,
        `try:`,
        `    from google.colab import files  # type: ignore`,
        `    files.download(out_path)`,
        `except Exception:`,
        `    pass`,
      ].join("\n");

      return {
        nbformat: 4,
        nbformat_minor: 5,
        metadata: {
          kernelspec: {
            display_name: "Python 3",
            language: "python",
            name: "python3",
          },
          language_info: {
            name: "python",
            version: "3.12",
          },
          colab: {
            name: `olivie_finetune_${baseSpec.model_id}.ipynb`,
            provenance: [],
            gpuType: "T4",
          },
        },
        cells: [
          {
            id: "olivie-ft-intro-01",
            cell_type: "markdown",
            metadata: {},
            source: toNbSourceLines(mdIntro),
          },
          {
            id: "olivie-ft-setup-02",
            cell_type: "code",
            execution_count: null,
            metadata: {},
            outputs: [],
            source: toNbSourceLines(codeSetup),
          },
          {
            id: "olivie-ft-data-03",
            cell_type: "code",
            execution_count: null,
            metadata: {},
            outputs: [],
            source: toNbSourceLines(codeData),
          },
          {
            id: "olivie-ft-news-04",
            cell_type: "code",
            execution_count: null,
            metadata: {},
            outputs: [],
            source: toNbSourceLines(codeNewsClean),
          },
          {
            id: "olivie-ft-train-05",
            cell_type: "code",
            execution_count: null,
            metadata: {},
            outputs: [],
            source: toNbSourceLines(codeTrain),
          },
          {
            id: "olivie-ft-export-06",
            cell_type: "code",
            execution_count: null,
            metadata: {},
            outputs: [],
            source: toNbSourceLines(codeExport),
          },
        ],
      };
    }

    function buildColabNotebookJson(config = {}, modelBundle = null) {
      const nbObj = buildColabNotebookObject(config, modelBundle);
      return JSON.stringify(nbObj, null, 2);
    }

    // -------------------------------------------------------------------------
    // 8. Target-Day Side-by-Side A/B Predictor (`runFinetunedPredictionSync`)
    // -------------------------------------------------------------------------
    function downsamplePredictionCurves(session, design, preTraces, ftTraces) {
      const n = session.n;
      const k = Math.min(MAX_SERIES_POINTS, n);
      const indices = [];
      let prev = -1;
      for (let j = 0; j < k; j += 1) {
        const idx = j === k - 1 ? n - 1 : Math.round((j * (n - 1)) / Math.max(k - 1, 1));
        if (idx !== prev) {
          indices.push(idx);
          prev = idx;
        }
      }

      const timestampsPct = indices.map((idx) => roundDec((100.0 * idx) / Math.max(n - 1, 1), 2));
      const timestampsUtc = indices.map((idx) => {
        const milliseconds = clamp(Math.round(1000 * session.tSec[idx]), 0, 86399999);
        const sec = Math.floor(milliseconds / 1000);
        const hh = String(Math.floor(sec / 3600)).padStart(2, "0");
        const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
        const ss = String(sec % 60).padStart(2, "0");
        const fraction = milliseconds % 1000;
        return `${hh}:${mm}:${ss}` + (fraction ? "." + String(fraction).padStart(3, "0") : "");
      });

      const sum4At = (tr, idx) =>
        roundDec(tr.base[idx] + tr.higher_fees[idx] + tr.delay_50ms[idx] + tr.combined[idx], 6);

      const preCumSum4 = indices.map((idx) => sum4At(preTraces, idx));
      const ftCumSum4 = indices.map((idx) => sum4At(ftTraces, idx));
      const deltaCum = indices.map((_, j) => roundDec(ftCumSum4[j] - preCumSum4[j], 6));

      return {
        timestamps_pct: timestampsPct,
        timestamps_utc: timestampsUtc,
        pretrained_cum_btc: preCumSum4,
        finetuned_cum_btc: ftCumSum4,
        delta_cum_btc: deltaCum,
        pretrained_base_cum_btc: indices.map((idx) => roundDec(preTraces.base[idx], 6)),
        pretrained_higher_fees_cum_btc: indices.map((idx) => roundDec(preTraces.higher_fees[idx], 6)),
        pretrained_delay_50ms_cum_btc: indices.map((idx) => roundDec(preTraces.delay_50ms[idx], 6)),
        pretrained_combined_cum_btc: indices.map((idx) => roundDec(preTraces.combined[idx], 6)),
        finetuned_base_cum_btc: indices.map((idx) => roundDec(ftTraces.base[idx], 6)),
        finetuned_higher_fees_cum_btc: indices.map((idx) => roundDec(ftTraces.higher_fees[idx], 6)),
        finetuned_delay_50ms_cum_btc: indices.map((idx) => roundDec(ftTraces.delay_50ms[idx], 6)),
        finetuned_combined_cum_btc: indices.map((idx) => roundDec(ftTraces.combined[idx], 6)),
        finetuned_pos_usd: indices.map((idx) =>
          ftTraces.basePos ? roundDec(ftTraces.basePos[idx], 2) : 0.0
        ),
        mid_price: indices.map((idx) => roundDec(design.mids[idx], 2)),
      };
    }

    function runFinetunedPredictionSync(options = {}) {
      const t0 = typeof performance === "object" && typeof performance.now === "function" ? performance.now() : Date.now();
      if (!options || !options.model_bundle) {
        throw new Error("runFinetunedPredictionSync requires a valid model_bundle");
      }

      const validated = importReadyModelSync(options.model_bundle);
      const bundle = validated.model_bundle;
      const baseSpec = BASE_MODELS_MAP.get(bundle.base_model_id) || BASE_MODELS_CATALOG[0];

      const evalPreset = options.eval_preset || "preset_eval_unseen_day";
      const evalSessions = parseDayFilesSync(
        options.eval_file_payload || null,
        evalPreset,
        "1_single_day"
      );
      const evalSession = evalSessions[evalSessions.length - 1];

      const trainDays = Array.isArray(bundle.train_days_utc) ? bundle.train_days_utc : [];
      const trainFpSet = new Set(
        Array.isArray(bundle.train_fingerprints)
          ? bundle.train_fingerprints
          : bundle.train_fingerprints && typeof bundle.train_fingerprints === "object"
            ? Object.values(bundle.train_fingerprints)
            : []
      );
      const overlapByDate = trainDays.includes(evalSession.day_utc);
      const overlapByFp = trainFpSet.size > 0 && trainFpSet.has(evalSession.fingerprint);
      const overlapWithTrain = Boolean(overlapByDate || overlapByFp);
      const overlapWarning = overlapWithTrain
        ? `Target day ${evalSession.day_utc} overlaps with model training set (${trainDays.join(", ")}); replay reflects in-sample fit rather than disjoint holdout evaluation.`
        : "";

      const useNews = Boolean(bundle.adapted_params.use_news_features || bundle.adapted_params.use_news || bundle.news_encoder_state?.enabled);

      // Inject cross-day Hawkes prior carry from training end if target day chronologically follows training days
      const priorCarryEvents = [];
      const lastTrainDay = [...trainDays].sort().at(-1);
      const relation = overlapWithTrain ? "overlap" : !lastTrainDay ? "unknown" : evalSession.day_utc > lastTrainDay ? "later" : "earlier";
      const carryVal = Number(bundle.news_encoder_state?.last_hawkes_carry ?? bundle.news_encoder_state?.terminal_hawkes_carry ?? 0.0);
      if (useNews && relation === "later" && Math.abs(carryVal) > 1e-6) {
        const lastTrainCloseMs = parseIsoMs(bundle.news_encoder_state?.terminal_asof_utc || "", lastTrainDay, 85800);
        priorCarryEvents.push({ recMs: lastTrainCloseMs, impulse: carryVal });
      }

      const evalNews =
        options.precomputed_eval_news && options.precomputed_eval_news._internalByDay
          ? options.precomputed_eval_news
          : extractAndEncodeNewsSync({
              mode: useNews ? "3_single_day_news" : "1_single_day",
              days_meta: [evalSession.day_summary],
              custom_news_text: options.custom_news_text || "",
              live_fetched_items: options.live_fetched_items || [],
            });

      const originalNews = evalNews._internalByDay.get(evalSession.day_utc);
      const dayNewsInternal = originalNews && {
        ...originalNews,
        priorCausalEvents: [...originalNews.priorCausalEvents, ...priorCarryEvents],
      };

      const designPre = buildDayDesignMatrix(evalSession, dayNewsInternal, baseSpec.supports_news && useNews);
      const designFt = buildDayDesignMatrix(evalSession, dayNewsInternal, useNews);

      const preParams = {
        theta: Float64Array.from(bundle.adapted_params.theta0 || baseSpec.theta0),
        entry_threshold_bp: baseSpec.controller_prior.entry_threshold_bp,
        inv_skew_damping: baseSpec.controller_prior.inv_skew_damping,
        film_gamma_gain: baseSpec.supports_news && useNews ? baseSpec.film_prior.gamma0 : 1.0,
        film_beta_shift: baseSpec.supports_news && useNews ? baseSpec.film_prior.beta0 : 0.0,
        shock_deleveraging_gate: baseSpec.film_prior.shock_deleveraging0,
      };

      const ftParams = {
        theta: Float64Array.from(bundle.adapted_params.theta),
        entry_threshold_bp: bundle.adapted_params.entry_threshold_bp,
        inv_skew_damping: bundle.adapted_params.inv_skew_damping,
        film_gamma_gain: bundle.adapted_params.film_gamma_gain,
        film_beta_shift: bundle.adapted_params.film_beta_shift,
        shock_deleveraging_gate: bundle.adapted_params.shock_deleveraging_gate,
      };

      const preEdge = computeEdgeTraceFromParams(designPre, preParams, baseSpec.supports_news && useNews);
      const ftEdge = computeEdgeTraceFromParams(designFt, ftParams, useNews);

      const preSim = simulateSlice4Scenarios(evalSession, designPre, preEdge, preParams, 0, evalSession.n);
      const ftSim = simulateSlice4Scenarios(evalSession, designFt, ftEdge, ftParams, 0, evalSession.n);

      const preSc = preSim.scenarios;
      const ftSc = ftSim.scenarios;
      const deltaScenarios = {
        base: roundDec(ftSc.base - preSc.base, 6),
        higher_fees: roundDec(ftSc.higher_fees - preSc.higher_fees, 6),
        two_x_fee: roundDec(ftSc.two_x_fee - preSc.two_x_fee, 6),
        fee_2x: roundDec(ftSc.fee_2x - preSc.fee_2x, 6),
        delay_50ms: roundDec(ftSc.delay_50ms - preSc.delay_50ms, 6),
        latency: roundDec(ftSc.latency - preSc.latency, 6),
        combined: roundDec(ftSc.combined - preSc.combined, 6),
        stress: roundDec(ftSc.stress - preSc.stress, 6),
        sum4: roundDec(ftSc.sum4 - preSc.sum4, 6),
        fills_count: ftSc.fills_count - preSc.fills_count,
      };

      const equityCurve = downsamplePredictionCurves(
        evalSession,
        designFt,
        preSim.traces,
        ftSim.traces
      );
      // Pin final curve values to exact rounded Sum4 & scenario totals
      if (equityCurve.pretrained_cum_btc.length > 0) {
        const lastIdx = equityCurve.pretrained_cum_btc.length - 1;
        equityCurve.pretrained_cum_btc[lastIdx] = preSc.sum4;
        equityCurve.finetuned_cum_btc[lastIdx] = ftSc.sum4;
        equityCurve.delta_cum_btc[lastIdx] = deltaScenarios.sum4;
        equityCurve.pretrained_base_cum_btc[lastIdx] = preSc.base;
        equityCurve.pretrained_higher_fees_cum_btc[lastIdx] = preSc.higher_fees;
        equityCurve.pretrained_delay_50ms_cum_btc[lastIdx] = preSc.delay_50ms;
        equityCurve.pretrained_combined_cum_btc[lastIdx] = preSc.combined;
        equityCurve.finetuned_base_cum_btc[lastIdx] = ftSc.base;
        equityCurve.finetuned_higher_fees_cum_btc[lastIdx] = ftSc.higher_fees;
        equityCurve.finetuned_delay_50ms_cum_btc[lastIdx] = ftSc.delay_50ms;
        equityCurve.finetuned_combined_cum_btc[lastIdx] = ftSc.combined;
        equityCurve.finetuned_pos_usd[lastIdx] = 0.0;
      }

      const t1 = typeof performance === "object" && typeof performance.now === "function" ? performance.now() : Date.now();
      const elapsedMs = roundDec(t1 - t0, 2);

      return {
        eval_day_utc: evalSession.day_utc,
        eval_filename: evalSession.filename,
        eval_rows: evalSession.day_summary.tick_count,
        eval_day_summary: evalSession.day_summary,
        base_model_id: bundle.base_model_id,
        base_model_title: bundle.base_model_title,
        bundle_id: bundle.bundle_id,
        mode: bundle.mode,
        overlap_with_train: overlapWithTrain,
        evaluation_relation: relation,
        overlap_warning: overlapWarning,
        elapsed_ms: elapsedMs,
        pretrained_scenarios: preSc,
        finetuned_scenarios: ftSc,
        delta_scenarios: deltaScenarios,
        equity_curve: equityCurve,
        eval_news: evalNews,
      };
    }

    return {
      MODEL_BUNDLE_FORMAT,
      CANONICAL_HASH_ALG,
      FEATURE_SCHEMA,
      ENCODERS_USED,
      DOMAIN24_DIMS,
      sha256Hex,
      canonicalJson,
      inflateRawSync,
      gunzipSync,
      listFinetuneBaseModels,
      parseDayFilesSync,
      extractAndEncodeNewsSync,
      extractAndEncodeNewsAsync,
      runOnlineFinetuneSync,
      runScratchTraining,
      buildColabNotebookObject,
      buildColabNotebookJson,
      importReadyModelSync,
      runFinetunedPredictionSync,
    };
  }
);
