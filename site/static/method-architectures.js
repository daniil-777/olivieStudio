/* Semantic Method Icons & Mini-Architecture Registry for Olivie Quantitative Studio.
 * Auto-checked against all 95 BenchmarkCatalog rows, 6 Studio execution profiles,
 * and docs/METHOD_MINI_ARCHITECTURES.md anchors. Zero external dependencies.
 */
(function (root) {
  "use strict";

  const RAW = {
  "version": "2.5.0",
  "iconBasePath": "./static/method_icons/",
  "bookBaseUrl": "./book.html",
  "docsBaseUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md",
  "icons": {
    "icon_lob_homog_de.svg": {
      "iconFile": "icon_lob_homog_de.svg",
      "iconPath": "./static/method_icons/icon_lob_homog_de.svg",
      "title": "1-Day LOB + Degree-1 Homogeneous PDE",
      "accent": "#0284c7",
      "visualCue": "Ask/bid L2 depth bars + cyan degree-1 homogeneous phase curve + QVI boundary ticks",
      "meaning": "Scale-equivariant PDE operator f(lambda x) = lambda f(x) with exact Z2 bid-ask odd symmetry and Bellman QVI inventory bands."
    },
    "icon_lob_de_sv.svg": {
      "iconFile": "icon_lob_de_sv.svg",
      "iconPath": "./static/method_icons/icon_lob_de_sv.svg",
      "title": "LOB + Kramers-Langevin Drift-Diffusion DE",
      "accent": "#2563eb",
      "visualCue": "L2 depth stack + continuous-time drift-diffusion volatility cone + damped trajectory arrow",
      "meaning": "Underdamped stochastic differential equation modeling order-book restoring force, velocity momentum, and volatility diffusion."
    },
    "icon_dual_venue_de.svg": {
      "iconFile": "icon_dual_venue_de.svg",
      "iconPath": "./static/method_icons/icon_dual_venue_de.svg",
      "title": "Dual-Venue Coupled LOB + DE (BitMEX + Deribit)",
      "accent": "#4f46e5",
      "visualCue": "Coupled BM & DR venue rings + bidirectional lead-lag waves + central spread equilibrium",
      "meaning": "Cross-venue price-discovery lead-lag propagation and coupled two-venue inventory control under separate \u00b1$1.0M caps."
    },
    "icon_order_flow_v2.svg": {
      "iconFile": "icon_order_flow_v2.svg",
      "iconPath": "./static/method_icons/icon_order_flow_v2.svg",
      "title": "Multi-Scale Order-Flow v2 & Queue Depletion",
      "accent": "#0d9488",
      "visualCue": "Multi-horizon (1s/5s/30s) trade impulse arrows + vertical queue-depletion gauge + MPC pointer",
      "meaning": "Signed trade-flow cascade, CausalOddRevIN normalization, queue-depletion hazard, and MPC-QueueSync execution."
    },
    "icon_multiday_lob_ts.svg": {
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "title": "Multi-Day Stacked LOB + 4-Pole Spectral / TS28",
      "accent": "#7c3aed",
      "visualCue": "3 stacked multi-day session cards + 4-pole spectral / TS28 state-space filter bars",
      "meaning": "Multi-session pre-cutoff training combining slow TS28 volatility/wake states with 4-pole homogeneous DE and tabular banks."
    },
    "icon_n6_film_news.svg": {
      "iconFile": "icon_n6_film_news.svg",
      "iconPath": "./static/method_icons/icon_n6_film_news.svg",
      "title": "1-Day N6 LOB + Zero-Gate FiLM News Modulation",
      "accent": "#d97706",
      "visualCue": "News pulse document + L2 depth bars entering a gamma * h + beta zero-gate FiLM modulator",
      "meaning": "Identity-initialized FiLM residual modulation fusing receipt-gated news embeddings into degree-1 homogeneous LOB states."
    },
    "icon_resattn_mm_dp.svg": {
      "iconFile": "icon_resattn_mm_dp.svg",
      "iconPath": "./static/method_icons/icon_resattn_mm_dp.svg",
      "title": "Cross-Attention ResAttnHomog Multimodal + DP",
      "accent": "#db2777",
      "visualCue": "3x3 LOB-to-news cross-attention heatmap matrix feeding a bifurcating Bellman DP decision tree",
      "meaning": "LOB-queried cross-attention over point-in-time news streams coupled with finite-horizon Bellman QVI dynamic programming."
    },
    "icon_mm96_mood_dp.svg": {
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "title": "10-Domain MM96 News Mosaic + Mood + Bellman DP",
      "accent": "#ea580c",
      "visualCue": "2x5 10-domain news mosaic + semicircular market-mood gauge + ascending Bellman DP value staircase",
      "meaning": "Dual-LLM 10-domain global news Hawkes kernels gated by slow market state, Sticky-DP mood, and 4-scenario Bellman DP."
    },
    "icon_rolling_router_5m.svg": {
      "iconFile": "icon_rolling_router_5m.svg",
      "iconPath": "./static/method_icons/icon_rolling_router_5m.svg",
      "title": "5-Minute Rolling Causal Router + RefillGuard",
      "accent": "#059669",
      "visualCue": "5-minute rolling causal clock arc + 3 expert perimeter nodes + RefillGuard emerald shield",
      "meaning": "Causal 5-minute Huber markout router re-weighting streaming N6 experts with prior shrinkage and RefillGuard protection."
    },
    "icon_mood_traj_hjb.svg": {
      "iconFile": "icon_mood_traj_hjb.svg",
      "iconPath": "./static/method_icons/icon_mood_traj_hjb.svg",
      "title": "v2.2 Multi-Horizon MoodTrajectoryHJB Bands",
      "accent": "#ca8a04",
      "visualCue": "Multi-horizon mood forecast fan cone inside curved upper/lower free-boundary HJB rails",
      "meaning": "Residual-persistence multi-horizon mood trajectory deforming continuous-time HJB entry/exit free boundaries."
    },
    "icon_distributional_rl.svg": {
      "iconFile": "icon_distributional_rl.svg",
      "iconPath": "./static/method_icons/icon_distributional_rl.svg",
      "title": "Distributional Quantile / Expectile RL & SCPI Gate",
      "accent": "#9333ea",
      "visualCue": "Asymmetric q10..q90 return density curve + conservative emerald IQL/SCPI recourse gate",
      "meaning": "24-DoF Joseph Kalman belief state + 64-quantile non-crossing density with expectile IQL or supported SCPI lower-bound gating."
    },
    "icon_autodrive_xl.svg": {
      "iconFile": "icon_autodrive_xl.svg",
      "iconPath": "./static/method_icons/icon_autodrive_xl.svg",
      "title": "Adaptive Execution XL (10-Fam + Causal MOC + 5-Copy FTL)",
      "accent": "#1d4ed8",
      "visualCue": "10-family perception fan -> monotone MOC S-curve -> 5-copy paper-FTL supervisor crown",
      "meaning": "Ten diverse 1-day families recalibrated causally via isotonic MOC and supervised by a 5-copy paper-account FTL arbiter."
    },
    "icon_selector_v2_boa.svg": {
      "iconFile": "icon_selector_v2_boa.svg",
      "iconPath": "./static/method_icons/icon_selector_v2_boa.svg",
      "title": "AdaptiveMethodSelector v2 (BOA Simplex + Causal Clock)",
      "accent": "#0284c7",
      "visualCue": "Causal 450s maturity clock + 3-expert Bernstein Online Aggregation (BOA) probability simplex",
      "meaning": "Model Confidence Set + Paired Empirical-Bayes selection with second-order BOA exponential weights on matured outcomes."
    },
    "icon_autodrive_tiers.svg": {
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "title": "Distilled Adaptive Execution Tiers (L / M / S) & Z2 Tree-Linear",
      "accent": "#0891b2",
      "visualCue": "Faceted crystal prism + sub-millisecond lightning bolt + Z2-antisymmetric tree split rays",
      "meaning": "Low-latency distilled linear/tree tiers (0.02-2.07 ms) and Z2-odd bagged trees preserving bid-ask parity without supervisor overhead."
    }
  },
  "cards": {
    "1-day-lob-homog-de-sv": {
      "id": "1-day-lob-homog-de-sv",
      "iconFile": "icon_lob_homog_de.svg",
      "iconPath": "./static/method_icons/icon_lob_homog_de.svg",
      "badgeLabel": "Degree-1 Homog PDE + QVI DP",
      "familyTitle": "Section 1 \u00b7 1-Day Market-Only",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "BitMEX Depth-10 Tape",
          "detail": "10-level L2 book snapshots and signed trade prints on 2023-01-30"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd State",
          "detail": "Queue imbalance, microprice pressure, and homogeneous spread ratios"
        },
        {
          "stage": "3. Core Model",
          "title": "Degree-1 Homog PDE",
          "detail": "ADI-Prony / Fokker-Planck / UDDO operators obeying f(lambda x) = lambda f(x)"
        },
        {
          "stage": "4. Calibration",
          "title": "Joint Leverage OOF",
          "detail": "Purged 6-block isotonic/linear leverage and passivity margin fit"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Bellman QVI DP (SV)",
          "detail": "Finite-horizon Quasi-Variational Inequality inventory grid on BitMEX"
        }
      ],
      "equation": "f(lambda * x) = lambda * f(x),  f(-x) = -f(x),  V_t(q) = max(V_hold, max_dq [e_t(dq) - c_scen*|dq| + V_{t+1}(q+dq)])",
      "intuition": "Enforces exact scale homogeneity of degree 1 alongside bid-ask odd symmetry so forecasts automatically adapt across BTC price and volatility regimes without recalibrating price-level units.",
      "strengths": "Strong single-venue 2023-02-01 transfer (+1.0269 BTC Base / +1.8617 Sum4) and +17.1997 BTC on the 26-session panel from one training day.",
      "tradeoffs": "Fixed-$0.50 historical replay overstates post-2024-08 BitMEX spreads compared with recorded $0.10 manifest ticks.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/controllers/dp_bellman.py",
        "src/trading_olivie/calibration/calibrator.py",
        "cpp/include/trading_olivie/calibrator_and_dp.hpp"
      ]
    },
    "1-day-lob-de-rung-1-sv": {
      "id": "1-day-lob-de-rung-1-sv",
      "iconFile": "icon_lob_de_sv.svg",
      "iconPath": "./static/method_icons/icon_lob_de_sv.svg",
      "badgeLabel": "Kramers-Langevin DE + HJB",
      "familyTitle": "Section 1 \u00b7 1-Day Market-Only",
      "archAnchor": "1-day-lob-de-rung-1-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-de-rung-1-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "BitMEX Depth-10 L2",
          "detail": "Single-day 2023-01-30 order-book and trade stream"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "139-Dim LOB + Velocity",
          "detail": "Multi-horizon midprice velocity, queue slope, and trade intensity"
        },
        {
          "stage": "3. Core Model",
          "title": "Kramers-Langevin DE",
          "detail": "Underdamped phase-space drift-diffusion and telegrapher PDE bank"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block Cal",
          "detail": "450 s embargoed fold leverage and fee-hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Rational HJB / QVI",
          "detail": "Latency-aware 5 ms / 50 ms edge routing with \u00b1$1.0M cap"
        }
      ],
      "equation": "dv_t = -gamma * v_t dt - grad U(x_t) dt + sigma(x_t) dW_t,   edge = P_{h,lat}(x_t, v_t)",
      "intuition": "Models order-book pressure like a damped physical oscillator with restoring potential and stochastic trade shocks, separating transient bounce from persistent drift across 5 ms and 50 ms delays.",
      "strengths": "Clean baseline rung (+3.7081 BTC 2-day Base, +16.8771 BTC 26-session 1s Sum4) and sub-millisecond ONNX/C++20 inference.",
      "tradeoffs": "Lacks degree-1 homogeneous normalization of Homog DE, trailing by -0.6177 BTC Sum4 on 2023-02-01 under 50 ms delay.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/controllers/rational_hjb.py",
        "src/trading_olivie/strategy.py"
      ]
    },
    "1-day-lob-de-dual-venue-track-a-dv": {
      "id": "1-day-lob-de-dual-venue-track-a-dv",
      "iconFile": "icon_dual_venue_de.svg",
      "iconPath": "./static/method_icons/icon_dual_venue_de.svg",
      "badgeLabel": "Coupled BM+Deribit DE + DP",
      "familyTitle": "Section 1 \u00b7 1-Day Market-Only",
      "archAnchor": "1-day-lob-de-dual-venue-track-a-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-de-dual-venue-track-a-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "BitMEX + Deribit L2",
          "detail": "Synchronized depth-10 books and trades across XBTUSD and BTC-PERPETUAL"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Cross-Venue Lead-Lag",
          "detail": "Basis spread, relative queue imbalance, and venue arrival clock"
        },
        {
          "stage": "3. Core Model",
          "title": "Coupled Dual-Venue DE",
          "detail": "Cointegrated cross-venue drift-diffusion propagation across 6 horizons"
        },
        {
          "stage": "4. Calibration",
          "title": "Venue-Specific Hurdle",
          "detail": "Accounts for 0.5 bp BitMEX vs 1.0 bp Deribit Base taker fees (5.0 bp in Fees1)"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Dual-Venue Bellman DP",
          "detail": "Joint (q_BM, q_DR) inventory grid with separate \u00b1$1.0M venue caps"
        }
      ],
      "equation": "dS_DR = kappa * (S_BM - S_DR - basis_t) dt + mu_DV(x_t) dt + Sigma^(1/2) dW_t",
      "intuition": "Exploits sub-second price-discovery lead-lag between BitMEX and Deribit while Penalizing Deribit's higher taker fee schedule during stress scenarios.",
      "strengths": "Expands 26-session 1s Sum4 from +16.8771 (SV) to +20.0101 BTC (+12.7098 BTC Base) via cross-venue capacity.",
      "tradeoffs": "On 2023-02-01 Base, single-day basis calibration experienced mild friction (-0.0259 BTC vs +1.0249 SV).",
      "modules": [
        "src/trading_olivie/controllers/dp_bellman.py",
        "src/trading_olivie/controllers/multimodal_dual_hjb.py",
        "src/trading_olivie/engine/session.py"
      ]
    },
    "order-flow-v2-olivie-flow-v2": {
      "id": "order-flow-v2-olivie-flow-v2",
      "iconFile": "icon_order_flow_v2.svg",
      "iconPath": "./static/method_icons/icon_order_flow_v2.svg",
      "badgeLabel": "Multi-Scale Flow + MPC QueueSync",
      "familyTitle": "Section 1 \u00b7 1-Day Market-Only",
      "archAnchor": "order-flow-v2-olivie-flow-v2",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#order-flow-v2-olivie-flow-v2",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Trades+L2",
          "detail": "Monotone ExchangeAsOfIndex with $0.10/$0.50 manifest tick sizes"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "CausalOddRevIN Flow",
          "detail": "Multi-horizon signed trade impulse, OFI, and queue depletion ratios"
        },
        {
          "stage": "3. Core Model",
          "title": "Flow Cascade Kernel",
          "detail": "0.79 us C++20 / Python multi-scale impulse and cross-venue flow table"
        },
        {
          "stage": "4. Calibration",
          "title": "MPC-QueueSync + Guard",
          "detail": "Queue-depletion hazard check and RefillGuard anti-churn cooldown"
        },
        {
          "stage": "5. Optimal Control",
          "title": "FlowCascadeMPC",
          "detail": "Receding-horizon inventory control over 4 fee/latency stress accounts"
        }
      ],
      "equation": "u_norm = asinh(u_t / s_t) / rms_<=t,   J_MPC = sum_{k=0..H-1} (f_{t+k}*dq_k - c_scen*|dq_k| - lambda*q_{k+1}^2)",
      "intuition": "Captures bursty order-flow cascades and top-of-book queue depletion directly in C++20 at sub-microsecond latency, strictly separating fixed-rule flow physics from trained neural hybrids.",
      "strengths": "Ultra-low latency (0.792 us C++20) and +4.8525 BTC 2-day Sum4 for olivie_flow_v2 (+2.8996 BTC 26-session Sum4 for sparser laconic_v14).",
      "tradeoffs": "High-turnover rule-only olivie_flow_v2 suffers fee drag in post-2024 compressed spreads (-2.2128 BTC 26-session Sum4).",
      "modules": [
        "src/trading_olivie/models/order_flow.py",
        "src/trading_olivie/controllers/flow_cascade.py",
        "cpp/include/trading_olivie/flow_and_kinematics.hpp",
        "cpp/src/flow_and_kinematics.cpp"
      ]
    },
    "multi-day-lob9-homog-de-4-sv": {
      "id": "multi-day-lob9-homog-de-4-sv",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "LOB9 + 4-Model Homog DE Bank",
      "familyTitle": "Section 2 \u00b7 Multi-Day Market-Only",
      "archAnchor": "multi-day-lob9-homog-de-4-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-lob9-homog-de-4-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "30d Pre-Cutoff L2",
          "detail": "Multi-session BitMEX depth-10 recordings up to 2023-01-30 (no news)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Homog DE143 + TS28",
          "detail": "Degree-1 homogeneous microstructure state plus 28 slow regime descriptors"
        },
        {
          "stage": "3. Core Model",
          "title": "LOB9 + Homog DE-4",
          "detail": "9-model tabular/SSM/SwiGLU bank fused with 4 homogeneous PDE solvers"
        },
        {
          "stage": "4. Calibration",
          "title": "Held-Day Fold Scaling",
          "detail": "Pre-cutoff cross-day ridge blend and scenario leverage calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Bellman QVI DP",
          "detail": "1s and 3s own-fill depletion-aware dynamic programming"
        }
      ],
      "equation": "e_t = w_LOB9^T f_LOB9(x_t) + w_HDE4^T f_HomogDE4(x_t),   f_HomogDE4(lambda * x) = lambda * f_HomogDE4(x)",
      "intuition": "Pairs multi-week cross-regime sample breadth (LOB9) with exact scale-equivariant PDE physics (Homog DE-4) so models trained at $17k-$23k BTC transport cleanly to $42k-$105k BTC.",
      "strengths": "On 26 monthly sessions with fixed $0.50 ticks, this order-book model earned +24.5156 BTC across four scenarios.",
      "tradeoffs": "Requires multi-day pre-cutoff training history (not eligible for strict single-day 2023-01-30 task scoring); -0.2529 Sum4 on 2023-02-01.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/ensembles.py",
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "multi-day-lob-de-ts28-rung-3-sv": {
      "id": "multi-day-lob-de-ts28-rung-3-sv",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "30-Day LOB+DE + TS28 Context",
      "familyTitle": "Section 2 \u00b7 Multi-Day Market-Only",
      "archAnchor": "multi-day-lob-de-ts28-rung-3-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-lob-de-ts28-rung-3-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Historical order-book data",
          "detail": "Multi-regime BitMEX order-book and trade tapes up to 2023-01-30"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "LOB143 + TS28 Slow",
          "detail": "28 multi-minute volatility, spread-percentile, and liquidity-wake states"
        },
        {
          "stage": "3. Core Model",
          "title": "DE + Liquid SSM + MLP",
          "detail": "Continuous-time state-space, KAN, and Kramers-Langevin ensemble"
        },
        {
          "stage": "4. Calibration",
          "title": "Leave-One-Day Scaling",
          "detail": "Cross-session variance normalization and hurdle shrinkage"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Bellman QVI DP (SV)",
          "detail": "Inventory-penalized QVI controller on BitMEX XBTUSD"
        }
      ],
      "equation": "s_TS28 = concat_{1m,5m,30m,2h}(RV, Spread, OFI),   e_t = g_theta(x_LOB, s_TS28)",
      "intuition": "Augments fast sub-second LOB features with 28 slow multi-hour regime summaries (TS28) so the controller widens entry hurdles automatically during macro volatility spikes.",
      "strengths": "Across 26 monthly sessions, the four-scenario total increased from +14.6587 BTC for five-day Rung 2 to +22.1855 BTC for Rung 3, with 1 s liquidity memory.",
      "tradeoffs": "Multi-day training scope; superseded by Multi-Day LOB9 + Homog DE-4 (+24.5156 BTC) once degree-1 homogeneity was added.",
      "modules": [
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/ssm_kan.py",
        "src/trading_olivie/processors/raw_financial.py"
      ]
    },
    "5-day-pure-lob-de-rung-2-sv": {
      "id": "5-day-pure-lob-de-rung-2-sv",
      "iconFile": "icon_lob_de_sv.svg",
      "iconPath": "./static/method_icons/icon_lob_de_sv.svg",
      "badgeLabel": "5-Day Few-Shot LOB + DE",
      "familyTitle": "Section 2 \u00b7 Multi-Day Market-Only",
      "archAnchor": "5-day-pure-lob-de-rung-2-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#5-day-pure-lob-de-rung-2-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "5 Pre-Cutoff Days",
          "detail": "Five single-venue BitMEX L2 sessions up to 2023-01-30"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "139-Dim LOB State",
          "detail": "Short-horizon depth imbalance, queue velocity, and trade flow"
        },
        {
          "stage": "3. Core Model",
          "title": "Pure LOB + DE Bank",
          "detail": "Same PDE/Langevin architecture as Rung 1 trained across 5 sessions"
        },
        {
          "stage": "4. Calibration",
          "title": "5-Day Fold Calibration",
          "detail": "Held-day cross-validation leverage and threshold fit"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Bellman QVI DP (SV)",
          "detail": "4-scenario BitMEX execution with 1s/3s depletion tracking"
        }
      ],
      "equation": "theta* = argmin_theta (1/5) sum_{d=1..5} L_Huber(y^(d), f_theta(x^(d))) + lambda * ||theta||_2^2",
      "intuition": "Isolates the sample-size effect of moving from 1 day to 5 contiguous days before introducing slow TS28 regime states or news features.",
      "strengths": "Strong 2023-01-30 held-out score (+8.3196 Sum4) and improved 2024-2025 transfer relative to 1-day Rung 1.",
      "tradeoffs": "Without TS28 regime conditioning, a narrow 5-day window overfits calm spreads and loses -1.5998 Sum4 on FOMC day 2023-02-01.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/data/splits.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "1-day-n6-zero-gate-film-news-sv": {
      "id": "1-day-n6-zero-gate-film-news-sv",
      "iconFile": "icon_n6_film_news.svg",
      "iconPath": "./static/method_icons/icon_n6_film_news.svg",
      "badgeLabel": "Homog DE + Zero-Gate FiLM News",
      "familyTitle": "Section 3 \u00b7 1-Day Multimodal News",
      "archAnchor": "1-day-n6-zero-gate-film-news-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-n6-zero-gate-film-news-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "L2 Tape + PIT News",
          "detail": "2023-01-30 BitMEX L2 book + nanosecond receipt-synced global news"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Homog DE x News Kernels",
          "detail": "Z2-odd degree-1 homogeneous book state + causal Hawkes text embeddings"
        },
        {
          "stage": "3. Core Model",
          "title": "Zero-Gate FiLM Residual",
          "detail": "LOBDENewsResidualFusionModel with alpha=0 identity initialization"
        },
        {
          "stage": "4. Calibration",
          "title": "6-Block Purged OOF",
          "detail": "Joint leverage calibration with Locked SV0 controller parameters"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Bellman QVI DP",
          "detail": "News-modulated uncertainty dampens churn in high-fee scenarios"
        }
      ],
      "equation": "h_fused = h_LOB + tanh(alpha) * (gamma(z_news) * h_LOB + beta(z_news)),   alpha_init = 0",
      "intuition": "Initializes the news FiLM residual gate at exact zero so the network starts identical to the pure-LOB Homog DE model and deviates only where receipt-causal news reduces forecast loss.",
      "strengths": "Highest 2-day Sum4 (+10.0785 BTC) and strong high-fee stress protection (+4.0923 Fees1 on 26-session panel).",
      "tradeoffs": "Pre-registered 2,750-account causal isolation showed news acts primarily via activity dampening (-0.5024 BTC vs N0 on 26-session Base).",
      "modules": [
        "src/trading_olivie/models/lob_de_news_fusion.py",
        "src/trading_olivie/processors/multimodal_sync.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "1-day-n6-zero-gate-film-news-manifest": {
      "id": "1-day-n6-zero-gate-film-news-manifest",
      "iconFile": "icon_n6_film_news.svg",
      "iconPath": "./static/method_icons/icon_n6_film_news.svg",
      "badgeLabel": "N6 FiLM on Recorded $0.10 Ticks",
      "familyTitle": "Section 3 \u00b7 1-Day Multimodal News",
      "archAnchor": "1-day-n6-zero-gate-film-news-manifest",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-n6-zero-gate-film-news-manifest",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Raw Tape + PIT News",
          "detail": "Full raw .txt.gz depth-10 replay with recorded post-2024 $0.10 ticks"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Exch-AsOf Monotone Book",
          "detail": "Zero timestamp-inversion violations via ExchangeAsOfIndex"
        },
        {
          "stage": "3. Core Model",
          "title": "Frozen N6 Zero-Gate FiLM",
          "detail": "Exact safetensors weights from 2023-01-30 without refitting"
        },
        {
          "stage": "4. Calibration",
          "title": "Frozen Leverage Map",
          "detail": "Unmodified 2023-01-30 calibrator applied across 2023-02..2025-03"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Bellman QVI DP",
          "detail": "1s (+17.1667) and 3s (+15.7167) own-fill depletion accounting"
        }
      ],
      "equation": "t_book(i) = max_{j<=i} t_exch(j),   tick_size in {$0.50 pre-2024-08, $0.10 post-2024-08}",
      "intuition": "Replaces historical $0.50 fixed-tick quantization with true exchange-manifest tick sizes and monotone exchange-clock book lookups, testing physical execution realism in modern $0.10-tick regimes.",
      "strengths": "Retains +17.1667 BTC (SV) and +21.2133 BTC (DV) 1s Sum4 with zero fill-price audit violations.",
      "tradeoffs": "Requires raw event-level .txt.gz tapes rather than pre-aggregated fixed-tick feature caches.",
      "modules": [
        "src/trading_olivie/models/lob_de_news_fusion.py",
        "src/trading_olivie/engine/book.py",
        "src/trading_olivie/engine/session.py"
      ]
    },
    "1-day-n6-strictly-nested-6x5-jan": {
      "id": "1-day-n6-strictly-nested-6x5-jan",
      "iconFile": "icon_n6_film_news.svg",
      "iconPath": "./static/method_icons/icon_n6_film_news.svg",
      "badgeLabel": "Nested 6x5 (0/30 Fold Overlap)",
      "familyTitle": "Section 3 \u00b7 1-Day Multimodal News",
      "archAnchor": "1-day-n6-strictly-nested-6x5-jan",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-n6-strictly-nested-6x5-jan",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 6 Outer Folds",
          "detail": "Partition 24h session into 6 contiguous outer blocks with 450 s purge"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Inner 5-Fold Base Fit",
          "detail": "Fit base N6 anchors strictly inside each outer fold's 5 training blocks"
        },
        {
          "stage": "3. Core Model",
          "title": "Isolated N6 FiLM Bank",
          "detail": "Zero shared base-model rows between outer validation and inner fit (0/30)"
        },
        {
          "stage": "4. Calibration",
          "title": "Inner-OOF Calibrator",
          "detail": "Calibrate leverage strictly on inner-loop purged predictions"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Locked SV0 / Stock DP",
          "detail": "Evaluate outer-fold stitched 2023-01-30 tape + frozen 2023-02-01 checkpoint"
        }
      ],
      "equation": "TrainSet(k, l) intersect Embargo_450s(OuterVal(k)) = empty  for all outer k=1..6, inner l=1..5",
      "intuition": "Quantifies how much of the standard 6-block 2023-01-30 OOF score (+7.7127) came from shared base-anchor overlap by enforcing full 6-outer by 5-inner nested isolation.",
      "strengths": "Eliminates outer-fold base-anchor overlap on 2023-01-30 (+3.8864 Jan Sum4) while keeping Feb 1 (+2.3658) unchanged.",
      "tradeoffs": "6x5 = 30 inner fits reduce per-fold sample size and increase training compute 5x.",
      "modules": [
        "src/trading_olivie/data/splits.py",
        "src/trading_olivie/models/lob_de_news_fusion.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "1-day-n6-forward-only-jan-0400-utc": {
      "id": "1-day-n6-forward-only-jan-0400-utc",
      "iconFile": "icon_n6_film_news.svg",
      "iconPath": "./static/method_icons/icon_n6_film_news.svg",
      "badgeLabel": "Expanding Past-Only 04:00..23:50",
      "familyTitle": "Section 3 \u00b7 1-Day Multimodal News",
      "archAnchor": "1-day-n6-forward-only-jan-0400-utc",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-n6-forward-only-jan-0400-utc",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "00:00..04:00 Warmup",
          "detail": "Initial 4-hour prefix held strictly for causal warmup fit"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "450s Matured Labels",
          "detail": "Only labels whose horizon completed before t_refit enter training"
        },
        {
          "stage": "3. Core Model",
          "title": "Expanding N6 FiLM",
          "detail": "Sequential refits forward from 04:00 UTC with zero future same-day rows"
        },
        {
          "stage": "4. Calibration",
          "title": "Past-Only Prefix Cal",
          "detail": "Leverage and thresholds estimated strictly on prior intraday blocks"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Stock Bellman QVI DP",
          "detail": "Unmodified stock DP controller settled flat at 23:50:00 UTC"
        }
      ],
      "equation": "T_fit(t_k) = {(x_i, y_{i,h}) : t_i + h <= t_k - 450s},   t_k >= 04:00 UTC",
      "intuition": "Removes even cross-block regime sharing from later hours of 2023-01-30, proving positive single-day profitability (+1.7700 Base / +3.3537 Sum4) using strictly past intraday data.",
      "strengths": "Cleanest chronological same-day validation protocol (zero post-t_k rows, positive across all 4 stress scenarios).",
      "tradeoffs": "Early morning folds (04:00-08:00 UTC) train on only 4-8 hours of data, lowering Jan Base vs full-day 6-block CV.",
      "modules": [
        "src/trading_olivie/data/splits.py",
        "src/trading_olivie/models/lob_de_news_fusion.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "1-day-resattnhomog-multimodal-dp-sv": {
      "id": "1-day-resattnhomog-multimodal-dp-sv",
      "iconFile": "icon_resattn_mm_dp.svg",
      "iconPath": "./static/method_icons/icon_resattn_mm_dp.svg",
      "badgeLabel": "LOB-Query Cross-Attention + DP",
      "familyTitle": "Section 3 \u00b7 1-Day Multimodal News",
      "archAnchor": "1-day-resattnhomog-multimodal-dp-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-resattnhomog-multimodal-dp-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "L2 Book + Token Stream",
          "detail": "BitMEX depth-10 tape paired with receipt-gated news embeddings"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Homog LOB Queries",
          "detail": "Z2-odd order-book state projected into cross-attention queries Q_LOB"
        },
        {
          "stage": "3. Core Model",
          "title": "ResAttnHomog Fusion",
          "detail": "Multi-head cross-attention attending over causal news keys/values"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "Out-of-fold variance and passivity scaling on 2023-01-30"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Bellman QVI DP",
          "detail": "4-scenario inventory planner with 50 ms delay compensation"
        }
      ],
      "equation": "Attn(Q_LOB, K_news, V_news) = softmax((Q_LOB * K_news^T) / sqrt(d_k)) * V_news",
      "intuition": "Uses the live order-book state as the query vector to selectively attend to relevant macro or crypto headlines, routing the fused edge into Bellman QVI dynamic programming.",
      "strengths": "On January 30, 2023, the account with 50 ms delay earned +2.7306 BTC.",
      "tradeoffs": "Cross-attention adds variance on FOMC day 2023-02-01 (+1.1804 Sum4 vs +2.3658 when cross-attn is turned off in Zero-Gate FiLM N6).",
      "modules": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/news_attention.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "1-day-intraday-mm96-dp-mood-sv": {
      "id": "1-day-intraday-mm96-dp-mood-sv",
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "badgeLabel": "10-Domain MM96 + Sticky Mood DP",
      "familyTitle": "Section 3 \u00b7 1-Day Multimodal News",
      "archAnchor": "1-day-intraday-mm96-dp-mood-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-intraday-mm96-dp-mood-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "BitMEX L2 + 10-Dom News",
          "detail": "Depth-10 book plus 10-domain global news stream (MM96)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Hawkes News x TS Sync",
          "detail": "96-dim domain-grouped Hawkes intensities and 36-dim Mood features"
        },
        {
          "stage": "3. Core Model",
          "title": "DomainGrouped Multimodal",
          "detail": "Grouped domain gates + Sticky-DP market mood forecaster"
        },
        {
          "stage": "4. Calibration",
          "title": "6-Block Purged Cal",
          "detail": "Scenario-aware risk aversion and entry-threshold scaling"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Mood-Modulated QVI DP",
          "detail": "Adjusts inventory limits and hold bands with intraday mood state"
        }
      ],
      "equation": "z_MM96 = sum_{d=1..10} g_d(x_TS) * E_d(News_<=t),   c_eff(t) = c_scen * (1 + eta * mood_toxic(t))",
      "intuition": "Splits global news into 10 structured macro, central-bank, regulatory, tech, and crypto domains, using Market Mood to widen execution bands when toxic flow spikes.",
      "strengths": "Transparent reconciliation between 2-day Base (+3.7043 BTC) and 4-account Sum4 (+7.8436 dom10_v1 / +7.5843 dom10_v2).",
      "tradeoffs": "96-dimensional news gates trained on a single day carry higher parameter variance than Zero-Gate FiLM N6 on 26-session stress.",
      "modules": [
        "src/trading_olivie/processors/news_domains.py",
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/dp/bellman_solvers.py"
      ]
    },
    "multi-day-mm96-homog-de-bellman-dp-dv": {
      "id": "multi-day-mm96-homog-de-bellman-dp-dv",
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "badgeLabel": "Multi-Day MM96 + Homog DE + DP",
      "familyTitle": "Section 4 \u00b7 Multi-Day Multimodal",
      "archAnchor": "multi-day-mm96-homog-de-bellman-dp-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-mm96-homog-de-bellman-dp-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Dual-Venue L2 + MM96",
          "detail": "BitMEX + Deribit depth-10 tapes and 10-domain global news archive"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Homog DE143 + MM96",
          "detail": "Scale-homogeneous book features + 10-domain Hawkes news tensors"
        },
        {
          "stage": "3. Core Model",
          "title": "Homog DE + Meso MM96",
          "detail": "Degree-1 homogeneous PDE bank fused with domain-gated multimodal head"
        },
        {
          "stage": "4. Calibration",
          "title": "Multi-day fit through Jan 30",
          "detail": "Cross-day leverage, venue basis, and depletion calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Dual-Venue Bellman QVI",
          "detail": "Joint two-venue Bellman QVI solver across all 4 stress scenarios"
        }
      ],
      "equation": "V_t(q_BM, q_DR) = max_a { R_Homog_MM96(a) - C_scen(a) + E[V_{t+1}(q'_BM, q'_DR)] }",
      "intuition": "Combines degree-1 homogeneous PDE price-scale invariance with 10-domain macro/crypto news gating and dual-venue Bellman inventory planning.",
      "strengths": "On 26 sessions with fixed $0.50 ticks, the four scenarios earned +27.3010 BTC at 1 s liquidity memory and +25.3462 BTC at 3 s.",
      "tradeoffs": "Requires synchronized quotes from two venues and timestamped news throughout the multi-day training period.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/processors/news_domains.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "multi-day-mm96-homog-de-bellman-dp-manifest": {
      "id": "multi-day-mm96-homog-de-bellman-dp-manifest",
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "badgeLabel": "MM96 + Homog DE (Recorded $0.10)",
      "familyTitle": "Section 4 \u00b7 Multi-Day Multimodal",
      "archAnchor": "multi-day-mm96-homog-de-bellman-dp-manifest",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-mm96-homog-de-bellman-dp-manifest",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick BM+DR",
          "detail": "26 monthly raw tapes with $0.10 post-2024 BitMEX ticks + MM96 news"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Exch-AsOf + Homog DE",
          "detail": "Monotone exchange-clock book lookup + homogeneous feature normalization"
        },
        {
          "stage": "3. Core Model",
          "title": "Stored Pre-Cutoff Forecast",
          "detail": "Pre-cutoff MultiDay_MM96_HomogDE_DP forecasts without re-tuning"
        },
        {
          "stage": "4. Calibration",
          "title": "Pre-Cutoff Locked Cal",
          "detail": "Fixed pre-2023-01-30 leverage and venue fee hurdles"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Dual-Venue Bellman QVI",
          "detail": "Exact 3-clock exchange execution with 1s and 3s liquidity depletion"
        }
      ],
      "equation": "Sum4_Manifest_1s = 18.2766 (Base) + 3.1248 (Fees1) + 6.0674 (50ms) + 2.6488 (Comb) = +30.1176 BTC",
      "intuition": "Evaluates the multi-day homogeneous PDE + 10-domain news architecture under recorded $0.10 post-2024 ticks and monotone exchange-time book matching.",
      "strengths": "+30.1176 BTC 1s Sum4 (+18.2766 BTC Base) and +27.9174 BTC under 3s own-fill depletion.",
      "tradeoffs": "Multi-day pre-cutoff fit; high uncapped market share requires capacity-capped inspection for institutional sizing.",
      "modules": [
        "src/trading_olivie/engine/book.py",
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "multi-day-10-dom-mm96-dp-mood-rung-5-dv": {
      "id": "multi-day-10-dom-mm96-dp-mood-rung-5-dv",
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "badgeLabel": "Rung 5 · multi-day fit",
      "familyTitle": "Section 4 \u00b7 Multi-Day Multimodal",
      "archAnchor": "multi-day-10-dom-mm96-dp-mood-rung-5-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-10-dom-mm96-dp-mood-rung-5-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "30d BM+DR + 10-Dom News",
          "detail": "Ten order-book levels from two venues and ten news topics through January 30, 2023"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "LOB + TS28 + MM96 + Mood",
          "detail": "Full 10-domain news x TS28 interaction plus v2 Sticky-DP Mood"
        },
        {
          "stage": "3. Core Model",
          "title": "HorizonDecoupledEnsemble",
          "detail": "Short-horizon LOB/DE + meso-horizon MM96 + Causal-TCN Mood forecaster"
        },
        {
          "stage": "4. Calibration",
          "title": "RolloutPolicySelector",
          "detail": "Earlier sessions select policies with more wins than losses"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Dual-Venue Mood QVI DP",
          "detail": "4-scenario Bellman aim + coupled BitMEX/Deribit QVI execution"
        }
      ],
      "equation": "mood_t = argmax_m [ log p(obs_t | m) + max_m' (V_{t-1}(m') - kappa * 1_{m != m'}) ]",
      "intuition": "Sticky-DP reduces rapid regime changes. A Bellman controller combines ten news topics and order books from two venues to manage inventory.",
      "strengths": "Across 26 monthly sessions with fixed $0.50 ticks, the four scenarios earned +24.2347 BTC at 1 s liquidity memory and +22.1069 BTC at 3 s.",
      "tradeoffs": "Multi-day scope; without Homog DE price-scale homogeneity, trails Homog DE-4 in late 2024-2025 high-price BTC sessions.",
      "modules": [
        "src/trading_olivie/processors/news_domains.py",
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "multi-day-resattnhomog-multimodal-dp-dv": {
      "id": "multi-day-resattnhomog-multimodal-dp-dv",
      "iconFile": "icon_resattn_mm_dp.svg",
      "iconPath": "./static/method_icons/icon_resattn_mm_dp.svg",
      "badgeLabel": "Multi-Day Cross-Attn + QVI DP",
      "familyTitle": "Section 4 \u00b7 Multi-Day Multimodal",
      "archAnchor": "multi-day-resattnhomog-multimodal-dp-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-resattnhomog-multimodal-dp-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Multi-Day BM+DR + News",
          "detail": "Pre-cutoff dual-venue L2 recordings and global news stream"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Homog DE + Cross-Attn",
          "detail": "Degree-1 homogeneous LOB queries attending over multi-horizon news keys"
        },
        {
          "stage": "3. Core Model",
          "title": "Multi-Day ResAttnHomog",
          "detail": "Residual cross-attention model fitted on earlier trading days"
        },
        {
          "stage": "4. Calibration",
          "title": "High-Fee Hurdle Scaling",
          "detail": "Conservative passivity margin calibrated on pre-cutoff folds"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Dual-Venue Bellman DP",
          "detail": "Selective high-conviction entry under 1.75 bp / 5.00 bp fee stress"
        }
      ],
      "equation": "HF2 = PnL_Fees1 (+3.4054) + PnL_Combined (+1.8157) = +5.2211 BTC (Fixed $0.50 U26 1s)",
      "intuition": "Multi-day training stabilizes cross-attention weights so news-conditioned uncertainty selectively filters marginal trades under 3.5x-5x elevated taker fees.",
      "strengths": "On 26 sessions with fixed $0.50 ticks, the two high-fee scenarios earned +5.2211 BTC at 1 s liquidity memory and +5.3533 BTC at 3 s.",
      "tradeoffs": "Multi-day historical-aggregate lineage; conservative gating sacrifices -0.4804 Sum4 on 2023-02-01.",
      "modules": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/ensembles.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ]
    },
    "rolling-n6-adaptive-5m-router": {
      "id": "rolling-n6-adaptive-5m-router",
      "iconFile": "icon_rolling_router_5m.svg",
      "iconPath": "./static/method_icons/icon_rolling_router_5m.svg",
      "badgeLabel": "5m Causal Huber Router + Guard",
      "familyTitle": "Section 4 \u00b7 Multi-Day Multimodal",
      "archAnchor": "rolling-n6-adaptive-5m-router",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rolling-n6-adaptive-5m-router",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Dual-Venue + Dated News",
          "detail": "BitMEX + Deribit depth-10 streams and receipt-gated news"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "6-Expert N6 Stream Bank",
          "detail": "Streaming LOB, DE, depth-vision, and news expert channels"
        },
        {
          "stage": "3. Core Model",
          "title": "5m Causal Huber Router",
          "detail": "Re-fits expert weights every 5 minutes on matured markouts with prior anchor"
        },
        {
          "stage": "4. Calibration",
          "title": "RefillGuard + Queue Cap",
          "detail": "Anti-churn cooldown and latest-input service queue protection"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Paired Venue Execution",
          "detail": "Dual-venue execution under canonical unrewritten exchange timestamps"
        }
      ],
      "equation": "w_t = argmin_w sum_{tau in Matured_5m(t)} Huber_delta(r_tau - w^T s_tau) + lambda * ||w - w_bank||_2^2",
      "intuition": "Updates expert mixture weights every 5 minutes using Huber-robust regression over strictly matured realized markouts while shrinking toward the frozen bank-parent prior.",
      "strengths": "Strongest high-fee combined resilience in Group 4 (+4.7474 Fees1 / +4.1445 Combined = +8.8919 HF2; +5.2571 2-day Base).",
      "tradeoffs": "Missed pre-registered monthly block-bootstrap simultaneous 95% lower bound vs bank-parent, so bank-parent remains the frozen study reference.",
      "modules": [
        "src/trading_olivie/adaptive/router.py",
        "src/trading_olivie/adaptive/streaming_router.py",
        "src/trading_olivie/adaptive/refill_guard.py",
        "src/trading_olivie/adaptive/expert_clock.py"
      ]
    },
    "rolling-n6-bank-parent-reference": {
      "id": "rolling-n6-bank-parent-reference",
      "iconFile": "icon_rolling_router_5m.svg",
      "iconPath": "./static/method_icons/icon_rolling_router_5m.svg",
      "badgeLabel": "Frozen N6 Bank Parent + Guard",
      "familyTitle": "Section 4 \u00b7 Multi-Day Multimodal",
      "archAnchor": "rolling-n6-bank-parent-reference",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rolling-n6-bank-parent-reference",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Dual-Venue + News Stream",
          "detail": "BitMEX + Deribit depth-10 recordings and receipt-timed news"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "6-Channel N6 Bank",
          "detail": "Pre-trained causal LOB, DE, and news expert score streams"
        },
        {
          "stage": "3. Core Model",
          "title": "Frozen Bank Mixture",
          "detail": "Fixed pre-cutoff expert weights w_bank without intraday weight drift"
        },
        {
          "stage": "4. Calibration",
          "title": "RefillGuard Cooldown",
          "detail": "Identical RefillGuard and venue-hurdle gating as adaptive-5m"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Dual-Venue Execution",
          "detail": "4-scenario flat-to-flat settlement across BitMEX and Deribit"
        }
      ],
      "equation": "s_hat_t = w_bank^T s_N6(t),   Guard(t) = 1{ t - t_last_fill >= tau_refill }",
      "intuition": "Serves as the non-adapting anchor baseline isolating the exact contribution of 5-minute online Huber re-weighting.",
      "strengths": "Zero intraday estimation variance (+9.7705 2-day Sum4, +23.1844 26-session Sum4, +2.9082 at 50 ms).",
      "tradeoffs": "Requires pre-trained multi-expert N6 bank bundle; 92.9 ms paired-wrapper latency without service queue batching.",
      "modules": [
        "src/trading_olivie/adaptive/bundle_scorer.py",
        "src/trading_olivie/adaptive/settled_experts.py",
        "src/trading_olivie/adaptive/refill_guard.py"
      ]
    },
    "v22-moodtrajectoryhjb-dv": {
      "id": "v22-moodtrajectoryhjb-dv",
      "iconFile": "icon_mood_traj_hjb.svg",
      "iconPath": "./static/method_icons/icon_mood_traj_hjb.svg",
      "badgeLabel": "Multi-Horizon Mood Fan + HJB",
      "familyTitle": "Section 4 \u00b7 v2.2 Mood & RL",
      "archAnchor": "v22-moodtrajectoryhjb-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v22-moodtrajectoryhjb-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Exch-AsOf + Upstream HDE",
          "detail": "Dual-venue recorded-tick books + multi-day Homog DE / MM96 forecasts"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "SparseJumpSkill Mood",
          "detail": "Decontaminated SJS mood detector + 36-dim volatility/toxicity state"
        },
        {
          "stage": "3. Core Model",
          "title": "ResidualPersistence TCN",
          "detail": "Forecasts multi-horizon mood trajectory m_{t+1..t+H} (IC 0.7393 / 0.8478)"
        },
        {
          "stage": "4. Calibration",
          "title": "Nested expanding windows",
          "detail": "Leak-free nested window calibration of HJB boundary elasticities"
        },
        {
          "stage": "5. Optimal Control",
          "title": "MoodTrajectoryHJB",
          "detail": "Deforms upper/lower no-trade HJB free boundaries along forecast mood path"
        }
      ],
      "equation": "b_+- (q, t) = b_0(q) +- sum_{h=1..H} w_h * mood_toxic(t+h|t) - psi(q) * surplus(t+h|t)",
      "intuition": "Instead of reacting only to current volatility, anticipates whether market toxicity is rising or subsiding over the next 30-300 seconds to widen entry bands ahead of bursts or hold winners longer.",
      "strengths": "The v1+T-2 variant earned +30.5912 BTC across four scenarios on 26 monthly sessions with 1 s liquidity memory.",
      "tradeoffs": "Cross-lineage PIT v2 and N6 sensitivity checks show modest gains over simpler patient_timeout_close=True defaults.",
      "modules": [
        "src/trading_olivie/controllers/mood_trajectory_hjb.py",
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/processors/market_mood.py"
      ]
    },
    "v22-expectile-iql-distributional-rl-dv": {
      "id": "v22-expectile-iql-distributional-rl-dv",
      "iconFile": "icon_distributional_rl.svg",
      "iconPath": "./static/method_icons/icon_distributional_rl.svg",
      "badgeLabel": "Joseph KF + 64-Quantile IQL",
      "familyTitle": "Section 4 \u00b7 v2.2 Mood & RL",
      "archAnchor": "v22-expectile-iql-distributional-rl-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v22-expectile-iql-distributional-rl-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Dual-Venue Exch-AsOf",
          "detail": "Recorded-tick BitMEX + Deribit tapes + upstream Homog DE signal"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "24-DoF Joseph Kalman",
          "detail": "PSD-preserving kinematic belief filter tracking price/flow/inventory"
        },
        {
          "stage": "3. Core Model",
          "title": "64-Quantile RL Network",
          "detail": "CausalRevINPatchEncoder + _MonotoneQuantileHead (64 non-crossing quantiles)"
        },
        {
          "stage": "4. Calibration",
          "title": "In-Sample Expectile V",
          "detail": "Implicit Q-Learning expectile value backup avoiding out-of-support action queries"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Advantage-Weighted Gate",
          "detail": "Overlays conservative RL sizing/timing on matched Teacher_Base DP"
        }
      ],
      "equation": "L_V^tau(s) = E[ |tau - 1{Q(s,a) - V(s) < 0}| * (Q(s,a) - V(s))^2 ]",
      "intuition": "Estimates the full 64-quantile return distribution over a Kalman-filtered belief state and uses expectile backups strictly within historical action support to avoid offline RL extrapolation.",
      "strengths": "On 26 monthly sessions, the 50 ms delay account earned +6.9656 BTC, the highest result in Group 4.",
      "tradeoffs": "Slightly trails its matched non-RL Teacher_Base on Base Net BTC (+17.4450 vs +18.2766), so retained as stress overlay.",
      "modules": [
        "src/trading_olivie/models/distributional_rl.py",
        "src/trading_olivie/controllers/scpi_rl.py",
        "cpp/include/trading_olivie/flow_and_kinematics.hpp"
      ]
    },
    "v22-scpi-qr-v2-recourse-rl-dv": {
      "id": "v22-scpi-qr-v2-recourse-rl-dv",
      "iconFile": "icon_distributional_rl.svg",
      "iconPath": "./static/method_icons/icon_distributional_rl.svg",
      "badgeLabel": "Supported Counterfactual QR-RL",
      "familyTitle": "Section 4 \u00b7 v2.2 Mood & RL",
      "archAnchor": "v22-scpi-qr-v2-recourse-rl-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v22-scpi-qr-v2-recourse-rl-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Dual-Venue Exch-AsOf",
          "detail": "Recorded-tick BitMEX + Deribit order books and upstream HDE state"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Multivariate Belief KF",
          "detail": "Z2-equivariant Joseph-form covariance update + inventory recourse features"
        },
        {
          "stage": "3. Core Model",
          "title": "Quantile Recourse Critic",
          "detail": "64-quantile pinball-loss critic modeling two-step entry + exit recourse"
        },
        {
          "stage": "4. Calibration",
          "title": "Behavior Support Mask",
          "detail": "Restricts candidate actions to empirical behavior-policy support A_supp(s)"
        },
        {
          "stage": "5. Optimal Control",
          "title": "SCPI Lower-Bound Gate",
          "detail": "Executes action only when lower quantile confidence bound beats hold recourse"
        }
      ],
      "equation": "pi_SCPI(s) = argmax_{a in A_supp(s)} { CVaR_alpha(Z(s, a)) - c_scen(a) }",
      "intuition": "Evaluates actions by their lower-tail conditional value-at-risk (CVaR) within empirically supported states, vetoing entries whose downside tail under 50 ms + high fees exceeds recourse value.",
      "strengths": "On 26 monthly sessions the combined-stress account earned +2.7345 BTC, the highest result in Group 4.",
      "tradeoffs": "Conservative lower-bound pruning trims upside on 2023-02-01 (+0.9030 Sum4) and Base U26 (+17.3969 vs +18.2766 Teacher).",
      "modules": [
        "src/trading_olivie/controllers/scpi_rl.py",
        "src/trading_olivie/models/distributional_rl.py",
        "cpp/src/flow_and_kinematics.cpp"
      ]
    },
    "published-1-day-champion": {
      "id": "published-1-day-champion",
      "iconFile": "icon_autodrive_xl.svg",
      "iconPath": "./static/method_icons/icon_autodrive_xl.svg",
      "badgeLabel": "9-Family Frozen Reference",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "published-1-day-champion",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#published-1-day-champion",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick BitMEX",
          "detail": "Raw 2023-01-30 .txt.gz depth-10 + trade tape on ExchangeAsOfIndex"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd LOB+DE",
          "detail": "Scale-homogeneous book depth, velocity, and queue imbalance"
        },
        {
          "stage": "3. Core Model",
          "title": "9-Family Neural/DE Bank",
          "detail": "Hand-set static blend of 9 PDE, SSM, KAN, and tabular families"
        },
        {
          "stage": "4. Calibration",
          "title": "Frozen Line Calibrator",
          "detail": "Static linear/isotonic calibration fitted once on 2023-01-30 OOF"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Controller",
          "detail": "Fixed single-controller thresholds across all 26 monthly sessions"
        }
      ],
      "equation": "e_ref(t) = a_0 + b_0 * sum_{k=1..9} w_k * f_k(x_t)   (fully frozen post 2023-01-30)",
      "intuition": "Replays the 9-family 1-day market-only champion on the exact recorded-tick ExchangeAsOf harness to serve as the zero-adaptation yardstick for every v37-v43 method.",
      "strengths": "Clean frozen reference (+8.6770 2-day Sum4, +17.4664 L26 1s) requiring zero intraday state updates.",
      "tradeoffs": "Frozen 2023-01-30 calibration decays to +0.0168 BTC in Combined Stress across 2024-2025 spread shifts.",
      "modules": [
        "src/trading_olivie/selection/catalog.py",
        "src/trading_olivie/models/family_ensemble.py",
        "src/trading_olivie/calibration/calibrator.py"
      ]
    },
    "autodrive-tier-xl": {
      "id": "autodrive-tier-xl",
      "iconFile": "icon_autodrive_xl.svg",
      "iconPath": "./static/method_icons/icon_autodrive_xl.svg",
      "badgeLabel": "10-Fam + Causal MOC + 5-Copy FTL",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "autodrive-tier-xl",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#autodrive-tier-xl",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Raw .txt.gz Exch-AsOf",
          "detail": "Single-pass recorded-tick BitMEX depth-10 + trade stream (0 violations)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd State",
          "detail": "24-cut truncation-audited causal microstructure and DE features"
        },
        {
          "stage": "3. Core Model",
          "title": "Equal10 Perception",
          "detail": "Equal-weight average of 9 neural/DE families + Z2BaggedTreeModel (+0.64 BTC)"
        },
        {
          "stage": "4. Calibration & Assurance",
          "title": "Causal MOC + 5-Copy FTL",
          "detail": "450s-matured isotonic MOC (+2.30) + 5-copy paper-PnL FTL supervisor (+1.26)"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Supervised QVI Execution",
          "detail": "Routes live capital to trailing regularized Follow-The-Leader controller copy"
        }
      ],
      "equation": "e_MOC(t) = PAVA_<=t-450s((1/10) sum_{k=1..10} f_k(x_t)),  c*(t) = argmax_{c in 1..5} [P_paper,c(t-) - charge_c]",
      "intuition": "Telescopes three disciplined layers fitted on 2023-01-30 alone: adding Z2 bagged trees (Equal10), adapting forecast slope causally intraday via monotone isotonic calibration (MOC), and supervising five staggered controller copies in shadow paper accounts (FTL).",
      "strengths": "Shipped incumbent on L26 1s (+21.6724) & 3s (+20.2434), lifting Combined Stress from +0.0168 to +2.2909 BTC; byte-identical live reproduction.",
      "tradeoffs": "56.3% uncapped BitMEX volume share compresses to +2.7112 BTC under 25% participation cap; 2025 9-day $0.10-tick blind read scored -1.140 BTC.",
      "modules": [
        "src/trading_olivie/autodrive/pipeline.py",
        "src/trading_olivie/selection/monotone.py",
        "src/trading_olivie/autonomy/shadow.py",
        "src/trading_olivie/autonomy/arbiters.py"
      ]
    },
    "adaptivemethodselector-v2-online": {
      "id": "adaptivemethodselector-v2-online",
      "iconFile": "icon_selector_v2_boa.svg",
      "iconPath": "./static/method_icons/icon_selector_v2_boa.svg",
      "badgeLabel": "MCS + Paired-EB + Online BOA",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "adaptivemethodselector-v2-online",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#adaptivemethodselector-v2-online",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "Raw depth-10 book and trade tape on monotone ExchangeAsOfIndex"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "DomainGate + Regime",
          "detail": "Causal covariate-novelty gate + spread/volatility regime descriptors"
        },
        {
          "stage": "3. Core Model",
          "title": "MCS + Paired-EB Pool",
          "detail": "Model Confidence Set pruning + Paired Empirical-Bayes shrunk 3-expert bank"
        },
        {
          "stage": "4. Online Router",
          "title": "Scenario-Online BOA",
          "detail": "Bernstein Online Aggregation exponential weights on matured outcomes + tail MOC"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Scenario-Specific QVI",
          "detail": "Adapts mixture per scenario (Base, Fees1, 50ms, Combined) with \u00b1$1.0M cap"
        }
      ],
      "equation": "w_{t+1,i} prop w_{t,i} * exp(-eta_{t,i} * r_{t,i} * (1 + eta_{t,i} * r_{t,i})),   r_{t,i} = loss_{t,i} - E_w[loss_t]",
      "intuition": "Prunes weak 1-day families via Model Confidence Set testing on 2023-01-30, shrinks weights via Paired Empirical Bayes, and routes live across three top experts using second-order Bernstein Online Aggregation.",
      "strengths": "Ahead of matched champion in all 4 scenarios (+10.6650 / +3.6733 / +5.0549 / +1.9444), 17/26 positive sessions, +7.9987 2-day Sum4.",
      "tradeoffs": "Uncapped BitMEX volume share was 55.2%. Base earned +2.5145 BTC under the 25% participation cap. Its four-scenario total was 0.33 BTC below Adaptive Execution XL over 26 sessions.",
      "modules": [
        "src/trading_olivie/selection/selector.py",
        "src/trading_olivie/selection/online.py",
        "src/trading_olivie/selection/statistics.py"
      ]
    },
    "adaptivemethodselector-v2-static": {
      "id": "adaptivemethodselector-v2-static",
      "iconFile": "icon_selector_v2_boa.svg",
      "iconPath": "./static/method_icons/icon_selector_v2_boa.svg",
      "badgeLabel": "MCS + Paired-EB (Frozen Static)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "adaptivemethodselector-v2-static",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#adaptivemethodselector-v2-static",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "2023-01-30 single-day L2 and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd State",
          "detail": "Identical 10-family candidate feature space as Selector v2 Online"
        },
        {
          "stage": "3. Core Model",
          "title": "MCS + Paired-EB Weights",
          "detail": "Block-bootstrap MCS survival set + shrunk Empirical-Bayes simplex weights"
        },
        {
          "stage": "4. Calibration",
          "title": "Frozen Static Calibrator",
          "detail": "Zero online BOA or MOC updates during test-day replay"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Controller",
          "detail": "Deterministic stationary policy across all 4 stress accounts"
        }
      ],
      "equation": "w_EB = (1 - tau) * w_QP + tau * w_uniform,   e_static(t) = C_0(w_EB^T f(x_t))",
      "intuition": "Isolates pure offline statistical model selection on 2023-01-30 from online intraday adaptation, proving how much of v41's multi-year gain (+16.96 -> +21.34) comes from causal online recalibration.",
      "strengths": "Positive across all 4 scenarios on 2023-02-01 (+1.2338 / +0.1632 / +0.1177 / +0.3994 = +1.9140 Sum4) with zero online state.",
      "tradeoffs": "Without causal MOC/BOA adaptation, multi-year 2024-2025 fee/spread drift lowers L26 Sum4 by -4.38 BTC vs Online.",
      "modules": [
        "src/trading_olivie/selection/selector.py",
        "src/trading_olivie/selection/weights.py",
        "src/trading_olivie/selection/robustness.py"
      ]
    },
    "autodrive-tier-l": {
      "id": "autodrive-tier-l",
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "badgeLabel": "Equal10 + Causal MOC (Fast L)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "autodrive-tier-l",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#autodrive-tier-l",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "Single-pass depth-10 book and trade stream"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd State",
          "detail": "Full 10-family microstructure and differential-equation features"
        },
        {
          "stage": "3. Core Model",
          "title": "Equal10 Ensemble",
          "detail": "9 neural/DE families + Z2BaggedTreeModel (42 MB safetensors)"
        },
        {
          "stage": "4. Online Calibration",
          "title": "Causal MOC (+0.5 bp)",
          "detail": "450s-matured isotonic monotone recalibrator with +0.5 bp safety offset"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Single QVI Controller",
          "detail": "Direct single-controller execution without 5-copy FTL shadow bank"
        }
      ],
      "equation": "e_L(t) = MOC_<=t-450s((1/10) sum_{k=1..10} f_k(x_t))  with +0.5 bp entry safety margin",
      "intuition": "Delivers the core Equal10 + Causal MOC engine of Tier XL without running five parallel shadow controller copies, isolating the +2.30 BTC contribution of causal monotone recalibration.",
      "strengths": "+20.4112 BTC L26 1s Sum4 (+10.5373 Base) and fast single-controller execution in Olivie Studio.",
      "tradeoffs": "Omitting the 5-copy FTL supervisor gives up +1.19 BTC on FOMC day 2023-02-01 (+1.1757 vs +2.3631 XL) and -2.37 BTC on L26 3s.",
      "modules": [
        "src/trading_olivie/autodrive/pipeline.py",
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/selection/monotone.py"
      ]
    },
    "autodrive-tier-m": {
      "id": "autodrive-tier-m",
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "badgeLabel": "Zero-NN Trees+Linear + MOC",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "autodrive-tier-m",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#autodrive-tier-m",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Scale-Free Odd State",
          "detail": "Compact Z2-odd tabular microstructure features (zero PyTorch runtime)"
        },
        {
          "stage": "3. Core Model",
          "title": "Distilled Linear + Trees",
          "detail": "Scale-free ridge + Z2BaggedTreeModel distilled from 2023-01-30 teacher"
        },
        {
          "stage": "4. Online Calibration",
          "title": "Causal MOC Recalibrator",
          "detail": "Online isotonic monotone calibration on 450 s matured markouts"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Controller",
          "detail": "Low-footprint inventory execution across all 4 stress scenarios"
        }
      ],
      "equation": "e_M(t) = MOC_<=t-450s( alpha * w_lin^T x_t + (1 - alpha) * Tree_Z2(x_t) )",
      "intuition": "Distills the 10-family perception bank into pure linear + Z2-antisymmetric bagged trees plus causal MOC, eliminating PyTorch neural weights entirely while outperforming XL under a 25% volume cap.",
      "strengths": "Strong 25%-capped Base PnL (+3.9148 BTC vs +2.7112 XL), +9.5979 2-day Sum4, 0.67 ms latency, and 2.2 MB footprint.",
      "tradeoffs": "Trails full 10-family neural+tree Tier L/XL by -2.42 to -3.68 BTC uncapped L26 1s Sum4.",
      "modules": [
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/models/tree_ensembles.py",
        "src/trading_olivie/selection/monotone.py"
      ]
    },
    "autodrive-tier-s": {
      "id": "autodrive-tier-s",
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "badgeLabel": "30 KB Distilled Linear / ONNX",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "autodrive-tier-s",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#autodrive-tier-s",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "Minimal top-of-book and multi-level depth stream"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Compact Z2-Odd Vector",
          "detail": "Normalized odd-symmetric spread, OBI, and trade impulse vector"
        },
        {
          "stage": "3. Core Model",
          "title": "Distilled Linear / ONNX",
          "detail": "Single 30 KB linear/ONNX projection fitted on 2023-01-30"
        },
        {
          "stage": "4. Calibration",
          "title": "Frozen Linear Scale",
          "detail": "Zero online recalibration or shadow copies (stateless inference)"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Threshold QVI Step",
          "detail": "20-microsecond decision step with 32.6% low volume footprint"
        }
      ],
      "equation": "e_S(t) = w_distill^T x_odd(t)   (30 KB stateless linear/ONNX kernel, 0.02 ms)",
      "intuition": "Establishes the ultra-lightweight floor of the v40 autonomy ladder: a single stateless linear projection with frozen calibration.",
      "strengths": "20-microsecond latency, 32.6% low market share (+2.6914 Cap25 Base, nearly matching XL's +2.7112 Cap25!), and +8.7729 2-day Sum4.",
      "tradeoffs": "Without nonlinear trees or online MOC recalibration, Combined Stress turns negative (-2.2725 BTC) over 26 months.",
      "modules": [
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/models/scale_free_ridge.py",
        "src/trading_olivie/export/onnx_exporter.py",
        "cpp/include/trading_olivie/onnx_model_runner.hpp"
      ]
    },
    "shadow-lowcharge-v40": {
      "id": "shadow-lowcharge-v40",
      "iconFile": "icon_autodrive_xl.svg",
      "iconPath": "./static/method_icons/icon_autodrive_xl.svg",
      "badgeLabel": "Lower-Charge 5-Copy FTL",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "shadow-lowcharge-v40",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#shadow-lowcharge-v40",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "Identical raw BitMEX depth-10 tape as Adaptive Execution XL"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd State",
          "detail": "Identical Equal10 feature pipeline"
        },
        {
          "stage": "3. Core Model",
          "title": "Equal10 + Causal MOC",
          "detail": "Identical 10-family ensemble and matured isotonic MOC"
        },
        {
          "stage": "4. Shadow Supervisor",
          "title": "Low-Charge 5-Copy FTL",
          "detail": "Reduced disagreement/switching penalty across the 5 paper copies"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Switched QVI Controller",
          "detail": "Faster intraday switching toward high-Base controller copy"
        }
      ],
      "equation": "c*_low(t) = argmax_{c in 1..5} [P_paper,c(t-) - lambda_low * ||q_c - q_live||_1],   lambda_low < lambda_XL",
      "intuition": "Tests sensitivity of XL's 5-copy Follow-The-Leader supervisor to a lighter disagreement charge ( alongside equal-split eq5 and distilled dmix ablations).",
      "strengths": "+22.2219 BTC L26 1s Sum4 (+11.2501 Base), 9/26 losing days, and +2.9686 BTC under 25% participation cap.",
      "tradeoffs": "Over 26 sessions, the four-scenario total was 0.55 BTC above XL. On February 1, 2023, it earned +1.7516 BTC against XL’s +2.3631 BTC.",
      "modules": [
        "src/trading_olivie/autonomy/shadow.py",
        "src/trading_olivie/autonomy/arbiters.py",
        "src/trading_olivie/autonomy/anatomy.py"
      ]
    },
    "tstus4-distilled-v41": {
      "id": "tstus4-distilled-v41",
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "badgeLabel": "4-Student Distilled + MOC",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "tstus4-distilled-v41",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#tstus4-distilled-v41",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "Raw BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Compact Z2-Odd State",
          "detail": "Fast odd-symmetric feature projection (0.22 ms inference)"
        },
        {
          "stage": "3. Core Model",
          "title": "4 Distilled Students",
          "detail": "Four lightweight neural students trained to match Equal10 teacher logits on 01-30"
        },
        {
          "stage": "4. Online Calibration",
          "title": "Teacher Causal MOC",
          "detail": "Applies online isotonic MOC recalibration to the 4-student mean"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Single QVI Controller",
          "detail": "4-scenario execution without 5-copy FTL supervisor"
        }
      ],
      "equation": "L_distill(theta_m) = Huber(student_m(x_t) - teacher_Equal10(x_t)),   e_t = MOC_t((1/4) sum_{m=1..4} student_m(x_t))",
      "intuition": "Compresses the 10-family 42 MB teacher into four 0.22 ms student networks on 2023-01-30; disclosed transparently as a non-promoted reporting row because seed sensitivity hurt 2023-02-01.",
      "strengths": "High L26 1s Sum4 (+23.2069 tstus4, +6.9564 HF2 for tstuXL) at 10x lower inference latency (0.22 ms).",
      "tradeoffs": "Scored -0.0730 Sum4 on FOMC day 2023-02-01 and failed the pre-registered multi-seed design stability gate; not promoted.",
      "modules": [
        "src/trading_olivie/probabilistic/network.py",
        "src/trading_olivie/probabilistic/fit.py",
        "src/trading_olivie/selection/monotone.py"
      ]
    },
    "champion-plus-tree-lin-v38": {
      "id": "champion-plus-tree-lin-v38",
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "badgeLabel": "9-Fam + Z2 Bagged Trees",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "champion-plus-tree-lin-v38",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#champion-plus-tree-lin-v38",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd State",
          "detail": "Continuous DE/LOB features + thresholded interaction splits"
        },
        {
          "stage": "3. Core Model",
          "title": "9-Fam + Z2BaggedTree",
          "detail": "Blends 9 smooth neural/DE families with block-bagged Z2-antisymmetric trees"
        },
        {
          "stage": "4. Calibration",
          "title": "Frozen Purged OOF Cal",
          "detail": "Static 2023-01-30 calibration (prior to v40 causal MOC)"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Controller",
          "detail": "Stationary single-controller execution across 4 stress accounts"
        }
      ],
      "equation": "T_Z2(x) = 0.5 * (Forest(x) - Forest(swap(x))),   e_t = (1 - beta) * e_9fam(x_t) + beta * T_Z2(x_t)",
      "intuition": "Enforces exact bid-ask odd symmetry on gradient-boosted/bagged decision trees via paired swap symmetrization, capturing sharp tick-binding and spread-cliff interactions missed by smooth networks.",
      "strengths": "Strongest 2023-02-01 score among frozen-calibrator 1-day market-only models (+2.4872 Sum4) and +3.4223 BTC Cap25 Base.",
      "tradeoffs": "Frozen calibration trails causal-MOC tiers L/XL by -1.76 to -3.02 BTC over the 26-month panel.",
      "modules": [
        "src/trading_olivie/models/tree_ensembles.py",
        "src/trading_olivie/models/family_ensemble.py",
        "src/trading_olivie/data/block_bagging.py"
      ]
    },
    "tree-lin-standalone-v38": {
      "id": "tree-lin-standalone-v38",
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "badgeLabel": "Standalone Z2 Bagged Trees",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "tree-lin-standalone-v38",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#tree-lin-standalone-v38",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "Raw BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Tabular Microstructure",
          "detail": "Queue ratios, spread ticks, trade imbalance, and realized volatility"
        },
        {
          "stage": "3. Core Model",
          "title": "Z2BaggedTreeModel",
          "detail": "Compiled tensor forest with exact Z2 bid-ask antisymmetrization (zero NN)"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged Block-Bagged OOF",
          "detail": "450 s purged block-bagging out-of-bag calibration on 2023-01-30"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Controller",
          "detail": "Selective high-margin entries excelling under 25% participation cap"
        }
      ],
      "equation": "T_Z2(swap(x)) = -T_Z2(x)   (#1 L26 1s Cap25 Base = +4.3560 BTC, 0.28 ms, zero NN)",
      "intuition": "Pure block-bagged Z2-antisymmetric decision trees + linear ridge with zero neural networks, trading only sharp axis-aligned microstructure dislocations.",
      "strengths": "#1 L26 Cap25 Base (+4.3560 BTC vs +2.7112 XL) and #1 2023-02-01 Sum4 (+3.6630 BTC) in Section 5 at 0.28 ms.",
      "tradeoffs": "Standalone trees underperform smooth DE/neural ensembles on uncapped 50 ms delay (+1.6737 vs +5.5005 XL).",
      "modules": [
        "src/trading_olivie/models/tree_ensembles.py",
        "src/trading_olivie/data/block_bagging.py"
      ]
    },
    "equal10-v39": {
      "id": "equal10-v39",
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "badgeLabel": "10-Family Equal Blend (Frozen)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "equal10-v39",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#equal10-v39",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd State",
          "detail": "Shared 1-day feature representation across all 10 families"
        },
        {
          "stage": "3. Core Model",
          "title": "Equal-Weight 10-Family",
          "detail": "Uniform 1/10 average of 9 neural/DE families + Z2BaggedTreeModel"
        },
        {
          "stage": "4. Calibration",
          "title": "Frozen Line Calibrator",
          "detail": "Static 2023-01-30 linear scale without online MOC or FTL"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Single QVI Controller",
          "detail": "Fixed 4-scenario controller across all 26 monthly dates"
        }
      ],
      "equation": "f_10(x_t) = (1/10) sum_{k=1..10} f_k(x_t),   Delta vs 9-Fam Champion = +0.6413 BTC",
      "intuition": "Cleanly isolates Step 1 of the XL attribution telescope: replacing hand-tuned 9-family weights with a 1/10 equal average including Z2 bagged trees.",
      "strengths": "Zero simplex-weight overfitting (+18.1077 L26 1s Sum4, +8.2300 2-day Sum4).",
      "tradeoffs": "Frozen calibration still suffers Combined Stress compression (+0.1163 BTC) until v40 Causal MOC is added.",
      "modules": [
        "src/trading_olivie/selection/catalog.py",
        "src/trading_olivie/selection/weights.py",
        "src/trading_olivie/models/tree_ensembles.py"
      ]
    },
    "v43-a-honest-exit": {
      "id": "v43-a-honest-exit",
      "iconFile": "icon_autodrive_xl.svg",
      "iconPath": "./static/method_icons/icon_autodrive_xl.svg",
      "badgeLabel": "IRLS Huber + MOC + FTL (v43)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "v43-a-honest-exit",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v43-a-honest-exit",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "220,452-fill audited BitMEX depth-10 replay"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "10-Family OOF Matrix",
          "detail": "Purged 2023-01-30 family predictions with tail-outlier robustness"
        },
        {
          "stage": "3. Core Model",
          "title": "3-Step IRLS Huber Blend",
          "detail": "Iteratively reweighted Huber regression replacing uniform 1/10 weights"
        },
        {
          "stage": "4. Calibration & Pacer",
          "title": "Causal MOC + FTL + H1a",
          "detail": "Isotonic MOC + 5-copy FTL supervisor + H1a cap-gated pacer"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Controller",
          "detail": "High-fee resilient execution (8/26 losing days, +20.5758 3s Sum4)"
        }
      ],
      "equation": "w^(r+1) = (F^T W(u^(r)) F + lambda*I)^(-1) F^T W(u^(r)) y,   W_ii = min(1, delta / |u_i|)",
      "intuition": "Tested 3-step IRLS Huber family weighting + cap-gated pacing inside a pre-registered v43 campaign; improved high-fee HF2 (+6.5923) and 3s Sum4 (+20.5758) while finishing statistically indistinguishable from XL (-0.05 BTC), demonstrating disciplined honest-exit governance.",
      "strengths": "Lowest losing-day count among 1-day presets (8/26), +20.5758 L26 3s Sum4, and +6.5923 HF2.",
      "tradeoffs": "Level with XL (-0.05 BTC on L26 1s, White RC p = 1.00) and lower Cap25 Base (+1.6740 vs +2.7112 XL); not promoted.",
      "modules": [
        "src/trading_olivie/autodrive/pipeline.py",
        "src/trading_olivie/controllers/participation.py",
        "src/trading_olivie/autonomy/shadow.py"
      ]
    },
    "v43-p-honest-exit": {
      "id": "v43-p-honest-exit",
      "iconFile": "icon_autodrive_xl.svg",
      "iconPath": "./static/method_icons/icon_autodrive_xl.svg",
      "badgeLabel": "XL + H1a Participation Pacer",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "v43-p-honest-exit",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v43-p-honest-exit",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "Raw BitMEX depth-10 book and rolling market volume tracker"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Equal10 + Volume Ratio",
          "detail": "Tracks trailing own-volume vs market-volume participation share"
        },
        {
          "stage": "3. Core Model",
          "title": "Exact Tier XL Signal",
          "detail": "Bit-for-bit identical Equal10 + Causal MOC + 5-Copy FTL when uncapped"
        },
        {
          "stage": "4. Participation Gate",
          "title": "H1a Cap-Gated Pacer",
          "detail": "Activates hurdle widening only when participation cap is enabled"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Paced QVI Execution",
          "detail": "Tests explicit participation throttling under 25% volume cap"
        }
      ],
      "equation": "c_paced(t) = c_scen + gamma_H1a * max(0, vol_share(t) - rho_target) * 1_{cap_active}",
      "intuition": "Added an explicit cap-activated participation pacer (H1a) onto frozen XL; left uncapped PnL identically unchanged (+21.6724) while over-throttling profitable bursts under Cap25.",
      "strengths": "Proves zero-side-effect modular activation (0.0 BTC max uncapped diff vs XL across all 26 dates).",
      "tradeoffs": "Reduced Cap25 Base from +2.7112 (XL) to +1.4933 BTC; honestly archived without promotion.",
      "modules": [
        "src/trading_olivie/controllers/participation.py",
        "src/trading_olivie/autodrive/pipeline.py"
      ]
    },
    "live-readout-fam03q-v41": {
      "id": "live-readout-fam03q-v41",
      "iconFile": "icon_distributional_rl.svg",
      "iconPath": "./static/method_icons/icon_distributional_rl.svg",
      "badgeLabel": "Online Ridge Readout (v41 Ctrl)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "live-readout-fam03q-v41",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#live-readout-fam03q-v41",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Latent fam03q Penultimate",
          "detail": "Extracts penultimate hidden features alongside Equal10 forecasts"
        },
        {
          "stage": "3. Core Model",
          "title": "Tier L + Online Ridge",
          "detail": "Updates a regularized linear readout head online on 450 s matured returns"
        },
        {
          "stage": "4. Calibration",
          "title": "Forgetting-Factor RLS",
          "detail": "Prior-anchored ridge recursion preventing weight blowup"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Single QVI Controller",
          "detail": "4-scenario execution without 5-copy FTL supervisor"
        }
      ],
      "equation": "theta_t = (lambda_0*I + sum gamma^(t-tau) phi*phi^T)^(-1) (lambda_0*theta_0 + sum gamma^(t-tau) phi*y)",
      "intuition": "Tests whether updating a multi-dimensional linear readout head intraday beats 1D monotone scalar calibration (Causal MOC).",
      "strengths": "Stable online RLS (+20.7623 L26 1s Sum4 vs +20.4112 Tier L) with strict 450 s maturity discipline.",
      "tradeoffs": "Extra degrees of freedom add estimation noise without beating 1D Causal MOC + 5-copy FTL (+21.6724 XL).",
      "modules": [
        "src/trading_olivie/probabilistic/live.py",
        "src/trading_olivie/calibration/online_gain.py"
      ]
    },
    "probnet-m-v41": {
      "id": "probnet-m-v41",
      "iconFile": "icon_distributional_rl.svg",
      "iconPath": "./static/method_icons/icon_distributional_rl.svg",
      "badgeLabel": "16-Quantile ProbNet (Neg Ctrl)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "probnet-m-v41",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#probnet-m-v41",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "2023-01-30 BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Microstructure",
          "detail": "Compact tabular + short-horizon LOB features"
        },
        {
          "stage": "3. Core Model",
          "title": "16-Quantile ProbNet M",
          "detail": "Multi-quantile pinball-loss student mixture outputting mu and q05..q95"
        },
        {
          "stage": "4. Calibration",
          "title": "Mean-Head Readout",
          "detail": "Evaluates expected edge mix:M@mu directly"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Controller",
          "detail": "Standard 4-scenario hurdles on BitMEX XBTUSD"
        }
      ],
      "equation": "L_QR = (1/16) sum_{k=1..16} pinball_{tau_k}(y_t - q_k(x_t)),   mu_t = mean_k q_k(x_t)",
      "intuition": "Disclosed negative control demonstrating that training a standalone 16-quantile network from scratch on a single day dilutes point-forecast sharpness compared with 10-family ensembles.",
      "strengths": "Fast 0.48 ms inference and well-calibrated uncertainty spread on calm sessions.",
      "tradeoffs": "Drops L26 1s Sum4 to +9.4452 BTC (vs +20.4112 Tier L); retained as negative control.",
      "modules": [
        "src/trading_olivie/probabilistic/network.py",
        "src/trading_olivie/probabilistic/scores.py"
      ]
    },
    "prob-gate-84-on-l-v41": {
      "id": "prob-gate-84-on-l-v41",
      "iconFile": "icon_distributional_rl.svg",
      "iconPath": "./static/method_icons/icon_distributional_rl.svg",
      "badgeLabel": "84% Conformal/Prob Gate (Ctrl)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "prob-gate-84-on-l-v41",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#prob-gate-84-on-l-v41",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "143-Dim Z2-Odd + Vol",
          "detail": "Tier L state plus predictive dispersion / conformal width"
        },
        {
          "stage": "3. Core Model",
          "title": "Tier L + ProbNet Guard",
          "detail": "Pairs Equal10 + Causal MOC edge with predictive win-probability score"
        },
        {
          "stage": "4. Confidence Gate",
          "title": "84% Probability Veto",
          "detail": "Vetoes entries when P(net_edge > 0) falls below calibrated 84% quantile"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Gated QVI Execution",
          "detail": "Trades half as often (26.7% share vs 53.8% Tier L)"
        }
      ],
      "equation": "action_t = action_TierL(t) * 1{ P(net_return > c_scen | x_t) >= 0.84 }",
      "intuition": "Tests hard probability-threshold abstention on top of Tier L; lifts Combined Stress (+2.2133 vs +1.5065 L) and Jan 30 Base (+3.0030) but vetoes too many positive-expectation Base trades.",
      "strengths": "Cuts market share in half (26.7%) and improves Combined Stress (+2.2133 BTC) over Tier L.",
      "tradeoffs": "Reduces total L26 1s Sum4 from +20.4112 (Tier L) to +13.8909 BTC; disclosed as negative control.",
      "modules": [
        "src/trading_olivie/probabilistic/guard.py",
        "src/trading_olivie/probabilistic/scores.py"
      ]
    },
    "t2-plus-xl-v42": {
      "id": "t2-plus-xl-v42",
      "iconFile": "icon_rolling_router_5m.svg",
      "iconPath": "./static/method_icons/icon_rolling_router_5m.svg",
      "badgeLabel": "Per-Decision High-Fee Map (Ctrl)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "t2-plus-xl-v42",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#t2-plus-xl-v42",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick + Text",
          "detail": "BitMEX depth-10 tape + intraday regime/text context"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "XL State + Fee Context",
          "detail": "Equal10 features plus per-decision high-fee regime features"
        },
        {
          "stage": "3. Core Model",
          "title": "Tier XL + T2 Fee Mapper",
          "detail": "Leaves Base & 50 ms identical to XL (+10.2863 / +5.5005) while remapping Fees1/Comb"
        },
        {
          "stage": "4. Calibration",
          "title": "Per-Decision Fee Scale",
          "detail": "2023-01-30 fitted high-fee multiplier (overfits Jan/Feb volatility)"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Scenario-Split QVI",
          "detail": "Modified hurdle map in Fees1 and Combined Stress"
        }
      ],
      "equation": "e_T2_hf(t) = g_T2(x_t) * e_XL(t)   (02-01 +2.9741 BTC, but L26 HF2 +1.3484 vs +5.8857 XL)",
      "intuition": "Classic cautionary negative control: a per-decision high-fee map that looked great on 2023-01-30 (+5.3933) and 2023-02-01 (+2.9741) degraded across 26 months (-4.54 BTC vs XL) due to single-day covariate shift.",
      "strengths": "Demonstrates why two-day gains (+8.3674 vs +7.3356 XL) are insufficient without multi-regime validation.",
      "tradeoffs": "Degrades L26 Fees1 (+0.9474 vs +3.5947 XL) and Combined (+0.4010 vs +2.2909 XL); rejected.",
      "modules": [
        "src/trading_olivie/autodrive/pipeline.py",
        "src/trading_olivie/selection/monotone.py"
      ]
    },
    "fusion-fork-f-v42": {
      "id": "fusion-fork-f-v42",
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "badgeLabel": "Multi-Day + 1-Day Blend (v42)",
      "familyTitle": "Section 5 \u00b7 Adaptive Execution & Selection (v37-v43)",
      "archAnchor": "fusion-fork-f-v42",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#fusion-fork-f-v42",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick + Multi-Day",
          "detail": "BitMEX depth-10 tape + pre-cutoff multi-day/news forecast fork"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "1-Day XL + Multi-Day",
          "detail": "Aligns 1-day Equal10 stream with pre-cutoff multi-day signal"
        },
        {
          "stage": "3. Core Model",
          "title": "Static Linear Fork Blend",
          "detail": "Convex combination fitted on 2023-01-30 without multi-day DP refit"
        },
        {
          "stage": "4. Calibration",
          "title": "Causal MOC on Blend",
          "detail": "Applies online monotone calibration to blended score"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Single-Venue QVI",
          "detail": "BitMEX execution under recorded $0.10/$0.50 ticks"
        }
      ],
      "equation": "e_F(t) = MOC_t( (1 - alpha) * e_1day(t) + alpha * e_multiday_<=0130(t) )",
      "intuition": "Tests naive linear blending of a multi-day signal into the one-day adaptive execution controller; lowers losing days (8/26) and lifts Base (+11.1885), but sacrifices 1-day eligibility while trailing XL overall.",
      "strengths": "+11.1885 BTC L26 Base and 18/26 positive sessions.",
      "tradeoffs": "This model requires multi-day training. Across 26 sessions it earned +19.3434 BTC across four scenarios, compared with +21.6724 BTC for single-day XL.",
      "modules": [
        "src/trading_olivie/models/forecast_fusion.py",
        "src/trading_olivie/selection/weights.py"
      ]
    },
    "auto-best-studio-router": {
      "id": "auto-best-studio-router",
      "iconFile": "icon_selector_v2_boa.svg",
      "iconPath": "./static/method_icons/icon_selector_v2_boa.svg",
      "badgeLabel": "Causal Prefix EB Studio Router",
      "familyTitle": "Olivie Web Studio \u00b7 Model Router",
      "archAnchor": "auto-best-studio-router",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#auto-best-studio-router",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Causal Opening Prefix",
          "detail": "Inspects only opening 15% warmup prefix of uploaded tape (zero EOD lookahead)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "6 Scale-Free Descriptors",
          "detail": "Median spread, tick-binding ratio, hourly bipower vol, jump share & OFI"
        },
        {
          "stage": "3. Core Model",
          "title": "DomainGate + EB Utility",
          "detail": "Smooth tanh-saturated features shrunk toward L26 prior under novelty"
        },
        {
          "stage": "4. Stability Check",
          "title": "32x Antithetic Jitter",
          "detail": "Computes perturbation stability % with conservative hysteresis tie-break"
        },
        {
          "stage": "5. Optimal Control",
          "title": "Dispatches Best 1-Day",
          "detail": "Executes selected 1-day strategy across all 4 flat-EOD stress scenarios"
        }
      ],
      "equation": "U(m | z, pref) = Prior_m - lambda_risk*Risk_m(z) - lambda_lat*log(1+Lat_m) + omega_nov(z)*w_m^T phi(z)",
      "intuition": "Extracts duration-invariant bipower volatility, jump share, and tick-binding ratio strictly from the session's opening warmup prefix to select the highest-utility 1-day model for Balanced, Low-Latency, or Max-Fidelity preferences.",
      "strengths": "Zero end-of-day lookahead, invariant to tape length, and outputs deterministic perturbation stability diagnostics.",
      "tradeoffs": "Selection uses opening-prefix microstructure; intraday adaptation is then handled by the chosen model's MOC/BOA/FTL layer.",
      "modules": [
        "src/trading_olivie/webapp/engine_runner.py",
        "src/trading_olivie/selection/selector.py"
      ]
    },
    "scale-free-ridge-v37": {
      "id": "scale-free-ridge-v37",
      "iconFile": "icon_lob_de_sv.svg",
      "iconPath": "./static/method_icons/icon_lob_de_sv.svg",
      "badgeLabel": "Scale-Free Ridge + Online Gain",
      "familyTitle": "Adaptive Execution Suite \u00b7 v37 Foundation",
      "archAnchor": "scale-free-ridge-v37",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#scale-free-ridge-v37",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "Recorded-Tick Exch-AsOf",
          "detail": "BitMEX depth-10 book and trade tape"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Scale-Free Odd Ratios",
          "detail": "Dimensionless queue and spread-normalized return predictors"
        },
        {
          "stage": "3. Core Model",
          "title": "ScaleFreeRidgeModel",
          "detail": "Closed-form Z2-odd ridge regression fitted on 2023-01-30"
        },
        {
          "stage": "4. Online Calibration",
          "title": "Scalar Online Gain",
          "detail": " tracks realized forecast-to-return scalar gain on matured horizons"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Controller",
          "detail": "0.14 ms linear execution baseline"
        }
      ],
      "equation": "e_t = g_t * (w_ridge^T x_odd(t)),   g_t = clip(cov_<=t(y_hat, y) / (var_<=t(y_hat) + lambda), g_min, g_max)",
      "intuition": "First rung of the v37-v43 adaptive execution tiers, testing dimensionless linear ridge features paired with a 1-parameter online scalar gain tracker.",
      "strengths": "Transparent closed-form fit, 0.14 ms latency, and positive across all 4 scenarios on L26 (+8.7140 Sum4).",
      "tradeoffs": "Linear features miss nonlinear spread/queue interactions captured by v38 Z2BaggedTreeModel and v40 Equal10.",
      "modules": [
        "src/trading_olivie/models/scale_free_ridge.py",
        "src/trading_olivie/calibration/online_gain.py"
      ]
    },
    "lb1d_domain_grouped_multimodal": {
      "id": "lb1d_domain_grouped_multimodal",
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "badgeLabel": "Pillar 5 \u00b7 Domain-Grouped Multimodal",
      "familyTitle": "Pillar5_Multimodal_News (core_de143+MM64)",
      "archAnchor": "1-day-intraday-mm96-dp-mood-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-intraday-mm96-dp-mood-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "domain_grouped_multimodal",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "h_MM = Fuse(h_LOB(t), E_news(<= t_recv))  with nanosecond receipt-time causality",
      "intuition": "Standalone AutoModel architecture (domain_grouped_multimodal) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_homog_swiglu_mlp": {
      "id": "lb1d_homog_swiglu_mlp",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 3 \u00b7 Tabular / Time-Series",
      "familyTitle": "Pillar3_TimeSeries_Tabular (core95)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "homog_swiglu_mlp",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "e_t = g_Pillar3(x_LOB(t))  with exact Z2 odd-symmetric bid/ask swap parity",
      "intuition": "Standalone AutoModel architecture (homog_swiglu_mlp) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_horizon_decoupled_ensemble": {
      "id": "lb1d_horizon_decoupled_ensemble",
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "badgeLabel": "Pillar 5 \u00b7 Domain-Grouped Multimodal",
      "familyTitle": "Pillar5_Multimodal_News (surg_ts191+MM40)",
      "archAnchor": "1-day-intraday-mm96-dp-mood-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-intraday-mm96-dp-mood-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "horizon_decoupled_ensemble",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "h_MM = Fuse(h_LOB(t), E_news(<= t_recv))  with nanosecond receipt-time causality",
      "intuition": "Standalone AutoModel architecture (horizon_decoupled_ensemble) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_fokker_planck_km": {
      "id": "lb1d_fokker_planck_km",
      "iconFile": "icon_lob_homog_de.svg",
      "iconPath": "./static/method_icons/icon_lob_homog_de.svg",
      "badgeLabel": "Pillar 1 \u00b7 Standalone DE/Physics",
      "familyTitle": "Pillar1_DE_Physics (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "fokker_planck_km",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "f(lambda * x) = lambda * f(x),  f(-x) = -f(x)  ->  74-output (side, latency, horizon) head",
      "intuition": "Standalone AutoModel architecture (fokker_planck_km) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_rough_hawkes_wavenet": {
      "id": "lb1d_rough_hawkes_wavenet",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 2 \u00b7 Continuous SSM / KAN",
      "familyTitle": "Pillar2_SSM_Rough_KAN (core95)",
      "archAnchor": "multi-day-lob-de-ts28-rung-3-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-lob-de-ts28-rung-3-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "rough_hawkes_wavenet",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "dx_t = A(Delta t) x_t + B(Delta t) u_t,   y_t = RationalChebyshevKAN(x_t)",
      "intuition": "Standalone AutoModel architecture (rough_hawkes_wavenet) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/ssm_kan.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_zerogate_film_multimodal": {
      "id": "lb1d_zerogate_film_multimodal",
      "iconFile": "icon_n6_film_news.svg",
      "iconPath": "./static/method_icons/icon_n6_film_news.svg",
      "badgeLabel": "Pillar 5 \u00b7 Zero-Gate FiLM News",
      "familyTitle": "Pillar5_Multimodal_News (surg_de139)",
      "archAnchor": "1-day-n6-zero-gate-film-news-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-n6-zero-gate-film-news-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "zerogate_film_multimodal",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "h_MM = Fuse(h_LOB(t), E_news(<= t_recv))  with nanosecond receipt-time causality",
      "intuition": "Standalone AutoModel architecture (zerogate_film_multimodal) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_tft_varsel": {
      "id": "lb1d_tft_varsel",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 3 \u00b7 Tabular / Time-Series",
      "familyTitle": "Pillar3_TimeSeries_Tabular (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "tft_varsel",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "e_t = g_Pillar3(x_LOB(t))  with exact Z2 odd-symmetric bid/ask swap parity",
      "intuition": "Standalone AutoModel architecture (tft_varsel) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_chebyshev_rational_kan": {
      "id": "lb1d_chebyshev_rational_kan",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 2 \u00b7 Continuous SSM / KAN",
      "familyTitle": "Pillar2_SSM_Rough_KAN (surg_de139)",
      "archAnchor": "multi-day-lob-de-ts28-rung-3-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-lob-de-ts28-rung-3-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "chebyshev_rational_kan",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "dx_t = A(Delta t) x_t + B(Delta t) u_t,   y_t = RationalChebyshevKAN(x_t)",
      "intuition": "Standalone AutoModel architecture (chebyshev_rational_kan) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/ssm_kan.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_uddo_physres": {
      "id": "lb1d_uddo_physres",
      "iconFile": "icon_lob_homog_de.svg",
      "iconPath": "./static/method_icons/icon_lob_homog_de.svg",
      "badgeLabel": "Pillar 1 \u00b7 Standalone DE/Physics",
      "familyTitle": "Pillar1_DE_Physics (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "uddo_physres",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "f(lambda * x) = lambda * f(x),  f(-x) = -f(x)  ->  74-output (side, latency, horizon) head",
      "intuition": "Standalone AutoModel architecture (uddo_physres) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_z2_antisym_gbdt": {
      "id": "lb1d_z2_antisym_gbdt",
      "iconFile": "icon_autodrive_tiers.svg",
      "iconPath": "./static/method_icons/icon_autodrive_tiers.svg",
      "badgeLabel": "Pillar 3 \u00b7 Z2 Antisymmetric GBDT",
      "familyTitle": "Pillar3_TimeSeries_Tabular (core95)",
      "archAnchor": "tree-lin-standalone-v38",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#tree-lin-standalone-v38",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "z2_antisym_gbdt",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "e_t = g_Pillar3(x_LOB(t))  with exact Z2 odd-symmetric bid/ask swap parity",
      "intuition": "Standalone AutoModel architecture (z2_antisym_gbdt) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_ridge_langevin": {
      "id": "lb1d_ridge_langevin",
      "iconFile": "icon_lob_de_sv.svg",
      "iconPath": "./static/method_icons/icon_lob_de_sv.svg",
      "badgeLabel": "Pillar 3 \u00b7 Ridge-Langevin Linear",
      "familyTitle": "Pillar3_TimeSeries_Tabular (surg_de139)",
      "archAnchor": "scale-free-ridge-v37",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#scale-free-ridge-v37",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "ridge_langevin",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "e_t = g_Pillar3(x_LOB(t))  with exact Z2 odd-symmetric bid/ask swap parity",
      "intuition": "Standalone AutoModel architecture (ridge_langevin) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_adi_prony": {
      "id": "lb1d_adi_prony",
      "iconFile": "icon_lob_homog_de.svg",
      "iconPath": "./static/method_icons/icon_lob_homog_de.svg",
      "badgeLabel": "Pillar 1 \u00b7 Standalone DE/Physics",
      "familyTitle": "Pillar1_DE_Physics (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "adi_prony",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "f(lambda * x) = lambda * f(x),  f(-x) = -f(x)  ->  74-output (side, latency, horizon) head",
      "intuition": "Standalone AutoModel architecture (adi_prony) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_homog_liquid_ssm": {
      "id": "lb1d_homog_liquid_ssm",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 2 \u00b7 Continuous SSM / KAN",
      "familyTitle": "Pillar2_SSM_Rough_KAN (surg_de139)",
      "archAnchor": "multi-day-lob-de-ts28-rung-3-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-lob-de-ts28-rung-3-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "homog_liquid_ssm",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "dx_t = A(Delta t) x_t + B(Delta t) u_t,   y_t = RationalChebyshevKAN(x_t)",
      "intuition": "Standalone AutoModel architecture (homog_liquid_ssm) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/ssm_kan.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_griffin_fdt": {
      "id": "lb1d_griffin_fdt",
      "iconFile": "icon_lob_homog_de.svg",
      "iconPath": "./static/method_icons/icon_lob_homog_de.svg",
      "badgeLabel": "Pillar 1 \u00b7 Standalone DE/Physics",
      "familyTitle": "Pillar1_DE_Physics (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "griffin_fdt",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "f(lambda * x) = lambda * f(x),  f(-x) = -f(x)  ->  74-output (side, latency, horizon) head",
      "intuition": "Standalone AutoModel architecture (griffin_fdt) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_bilinear_tucker_multimodal": {
      "id": "lb1d_bilinear_tucker_multimodal",
      "iconFile": "icon_resattn_mm_dp.svg",
      "iconPath": "./static/method_icons/icon_resattn_mm_dp.svg",
      "badgeLabel": "Pillar 5 \u00b7 Cross-Attn / Tucker News",
      "familyTitle": "Pillar5_Multimodal_News (surg_de139)",
      "archAnchor": "1-day-resattnhomog-multimodal-dp-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-resattnhomog-multimodal-dp-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "bilinear_tucker_multimodal",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "h_MM = Fuse(h_LOB(t), E_news(<= t_recv))  with nanosecond receipt-time causality",
      "intuition": "Standalone AutoModel architecture (bilinear_tucker_multimodal) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_lorentz_liquid_ssm": {
      "id": "lb1d_lorentz_liquid_ssm",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 2 \u00b7 Continuous SSM / KAN",
      "familyTitle": "Pillar2_SSM_Rough_KAN (surg_de139)",
      "archAnchor": "multi-day-lob-de-ts28-rung-3-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-lob-de-ts28-rung-3-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "lorentz_liquid_ssm",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "dx_t = A(Delta t) x_t + B(Delta t) u_t,   y_t = RationalChebyshevKAN(x_t)",
      "intuition": "Standalone AutoModel architecture (lorentz_liquid_ssm) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/ssm_kan.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_cross_attn_multimodal": {
      "id": "lb1d_cross_attn_multimodal",
      "iconFile": "icon_resattn_mm_dp.svg",
      "iconPath": "./static/method_icons/icon_resattn_mm_dp.svg",
      "badgeLabel": "Pillar 5 \u00b7 Cross-Attn / Tucker News",
      "familyTitle": "Pillar5_Multimodal_News (surg_de139)",
      "archAnchor": "1-day-resattnhomog-multimodal-dp-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-resattnhomog-multimodal-dp-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "cross_attn_multimodal",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "h_MM = Fuse(h_LOB(t), E_news(<= t_recv))  with nanosecond receipt-time causality",
      "intuition": "Standalone AutoModel architecture (cross_attn_multimodal) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_gauge_regime_moe": {
      "id": "lb1d_gauge_regime_moe",
      "iconFile": "icon_mm96_mood_dp.svg",
      "iconPath": "./static/method_icons/icon_mm96_mood_dp.svg",
      "badgeLabel": "Pillar 5 \u00b7 Domain-Grouped Multimodal",
      "familyTitle": "Pillar5_Multimodal_News (surg_de139)",
      "archAnchor": "1-day-intraday-mm96-dp-mood-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-intraday-mm96-dp-mood-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "gauge_regime_moe",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "h_MM = Fuse(h_LOB(t), E_news(<= t_recv))  with nanosecond receipt-time causality",
      "intuition": "Standalone AutoModel architecture (gauge_regime_moe) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_zoh_cde_leadlag_ssm": {
      "id": "lb1d_zoh_cde_leadlag_ssm",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 2 \u00b7 Continuous SSM / KAN",
      "familyTitle": "Pillar2_SSM_Rough_KAN (surg_de139)",
      "archAnchor": "multi-day-lob-de-ts28-rung-3-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#multi-day-lob-de-ts28-rung-3-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "zoh_cde_leadlag_ssm",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "dx_t = A(Delta t) x_t + B(Delta t) u_t,   y_t = RationalChebyshevKAN(x_t)",
      "intuition": "Standalone AutoModel architecture (zoh_cde_leadlag_ssm) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/ssm_kan.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_mori_zwanzig": {
      "id": "lb1d_mori_zwanzig",
      "iconFile": "icon_lob_homog_de.svg",
      "iconPath": "./static/method_icons/icon_lob_homog_de.svg",
      "badgeLabel": "Pillar 1 \u00b7 Standalone DE/Physics",
      "familyTitle": "Pillar1_DE_Physics (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "mori_zwanzig",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "f(lambda * x) = lambda * f(x),  f(-x) = -f(x)  ->  74-output (side, latency, horizon) head",
      "intuition": "Standalone AutoModel architecture (mori_zwanzig) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_patch_tsmixer": {
      "id": "lb1d_patch_tsmixer",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 3 \u00b7 Tabular / Time-Series",
      "familyTitle": "Pillar3_TimeSeries_Tabular (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "patch_tsmixer",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "e_t = g_Pillar3(x_LOB(t))  with exact Z2 odd-symmetric bid/ask swap parity",
      "intuition": "Standalone AutoModel architecture (patch_tsmixer) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_port_hamiltonian": {
      "id": "lb1d_port_hamiltonian",
      "iconFile": "icon_lob_homog_de.svg",
      "iconPath": "./static/method_icons/icon_lob_homog_de.svg",
      "badgeLabel": "Pillar 1 \u00b7 Standalone DE/Physics",
      "familyTitle": "Pillar1_DE_Physics (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "port_hamiltonian",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "f(lambda * x) = lambda * f(x),  f(-x) = -f(x)  ->  74-output (side, latency, horizon) head",
      "intuition": "Standalone AutoModel architecture (port_hamiltonian) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_google_tide": {
      "id": "lb1d_google_tide",
      "iconFile": "icon_multiday_lob_ts.svg",
      "iconPath": "./static/method_icons/icon_multiday_lob_ts.svg",
      "badgeLabel": "Pillar 3 \u00b7 Tabular / Time-Series",
      "familyTitle": "Pillar3_TimeSeries_Tabular (surg_de139)",
      "archAnchor": "1-day-lob-homog-de-sv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#1-day-lob-homog-de-sv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "google_tide",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "e_t = g_Pillar3(x_LOB(t))  with exact Z2 odd-symmetric bid/ask swap parity",
      "intuition": "Standalone AutoModel architecture (google_tide) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_bellman_aim_distiller": {
      "id": "lb1d_bellman_aim_distiller",
      "iconFile": "icon_mood_traj_hjb.svg",
      "iconPath": "./static/method_icons/icon_mood_traj_hjb.svg",
      "badgeLabel": "Pillar 4 \u00b7 Market Mood / Bellman Aim",
      "familyTitle": "Pillar4_AI_Market_Mood_Bellman (surg_de139+MOOD36)",
      "archAnchor": "v22-moodtrajectoryhjb-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v22-moodtrajectoryhjb-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "bellman_aim_distiller",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "m_{t+1..t+H} = MoodForecaster(MOOD36_t),   aim_t = BellmanAimDistiller(x_t, m_t)",
      "intuition": "Standalone AutoModel architecture (bellman_aim_distiller) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_multihorizon_mood_forecaster": {
      "id": "lb1d_multihorizon_mood_forecaster",
      "iconFile": "icon_mood_traj_hjb.svg",
      "iconPath": "./static/method_icons/icon_mood_traj_hjb.svg",
      "badgeLabel": "Pillar 4 \u00b7 Market Mood / Bellman Aim",
      "familyTitle": "Pillar4_AI_Market_Mood_Bellman (MOOD36)",
      "archAnchor": "v22-moodtrajectoryhjb-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v22-moodtrajectoryhjb-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "multihorizon_mood_forecaster",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "m_{t+1..t+H} = MoodForecaster(MOOD36_t),   aim_t = BellmanAimDistiller(x_t, m_t)",
      "intuition": "Standalone AutoModel architecture (multihorizon_mood_forecaster) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    },
    "lb1d_unsupervised_mood_consensus": {
      "id": "lb1d_unsupervised_mood_consensus",
      "iconFile": "icon_mood_traj_hjb.svg",
      "iconPath": "./static/method_icons/icon_mood_traj_hjb.svg",
      "badgeLabel": "Pillar 4 \u00b7 Market Mood / Bellman Aim",
      "familyTitle": "Pillar4_AI_Market_Mood_Bellman (MOOD36)",
      "archAnchor": "v22-moodtrajectoryhjb-dv",
      "docsUrl": "https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v22-moodtrajectoryhjb-dv",
      "pipelineStages": [
        {
          "stage": "1. Raw Inputs",
          "title": "2023-01-30 Arena Tape",
          "detail": "BitMEX depth-10 order book (+ receipt-synced news for Pillar 5)"
        },
        {
          "stage": "2. Symmetry & Features",
          "title": "Z2-Odd Feature Tensor",
          "detail": "core95 / surg_de139 / core_de143 odd-even feature representation"
        },
        {
          "stage": "3. Core Model",
          "title": "unsupervised_mood_consensus",
          "detail": "Standalone AutoModel architecture exported to ONNX Opset 17"
        },
        {
          "stage": "4. Calibration",
          "title": "Purged 6-Block OOF",
          "detail": "450 s embargoed 2023-01-30 leverage & hurdle calibration"
        },
        {
          "stage": "5. Optimal Control",
          "title": "4-Scenario QVI Replay",
          "detail": "Evaluated across Base, Fees1, 50ms & Combined on 2-day pair"
        }
      ],
      "equation": "m_{t+1..t+H} = MoodForecaster(MOOD36_t),   aim_t = BellmanAimDistiller(x_t, m_t)",
      "intuition": "Standalone AutoModel architecture (unsupervised_mood_consensus) benchmarked in the 25-model 1-day arena on 2023-01-30 and 2023-02-01 with zero-pickle safetensors weights and ONNX Opset-17 parity.",
      "strengths": "Exports cleanly to ONNX Opset 17 and C++20 with exact Z2 swap parity (< 1e-5 error) and flat EOD compliance.",
      "tradeoffs": "Single-family standalone predictor; multi-family ensembles (Equal10 / N6 / Selector v2) achieve stronger multi-month stability.",
      "modules": [
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/models/auto.py",
        "src/trading_olivie/export/onnx_exporter.py"
      ]
    }
  },
  "idMap": {
    "1-day-lob-homog-de-sv": "1-day-lob-homog-de-sv",
    "TrackA_1Day_LOB_HomogDE_SV": "1-day-lob-homog-de-sv",
    "OneDay_Pure_Improved_LOB_HomogDE_SV": "1-day-lob-homog-de-sv",
    "OneDay_Pure_Improved_LOB_HomogDE_SV__recorded_asof": "1-day-lob-homog-de-sv",
    "Pure_HomogDE8_1Day_SV": "1-day-lob-homog-de-sv",
    "lob_homog_de_1d": "1-day-lob-homog-de-sv",
    "1-day-lob-de-rung-1-sv": "1-day-lob-de-rung-1-sv",
    "Rung1_1Day_LOB_SingleVenue": "1-day-lob-de-rung-1-sv",
    "1-day-lob-de-dual-venue-track-a-dv": "1-day-lob-de-dual-venue-track-a-dv",
    "TrackA_1Day_LOB_DualVenue": "1-day-lob-de-dual-venue-track-a-dv",
    "TrackA_1Day_LOB_HomogDE_DV": "1-day-lob-de-dual-venue-track-a-dv",
    "order-flow-v2-olivie-flow-v2": "order-flow-v2-olivie-flow-v2",
    "v22_olivie_flow_v2": "order-flow-v2-olivie-flow-v2",
    "v22_nextgen_v4_dual_attn": "order-flow-v2-olivie-flow-v2",
    "v22_laconic_v14": "order-flow-v2-olivie-flow-v2",
    "multi-day-lob9-homog-de-4-sv": "multi-day-lob9-homog-de-4-sv",
    "MultiDay_LOB9_Plus_HomogDE4_SV": "multi-day-lob9-homog-de-4-sv",
    "multiday_lob9_m0_recorded_tick": "multi-day-lob9-homog-de-4-sv",
    "multiday_lob9_dv_m0d_recorded_tick": "multi-day-lob9-homog-de-4-sv",
    "Pure_HomogDE8_MultiDay_SV": "multi-day-lob9-homog-de-4-sv",
    "multi-day-lob-de-ts28-rung-3-sv": "multi-day-lob-de-ts28-rung-3-sv",
    "Rung3_MultiDay_LOB_TS28_SingleVenue": "multi-day-lob-de-ts28-rung-3-sv",
    "5-day-pure-lob-de-rung-2-sv": "5-day-pure-lob-de-rung-2-sv",
    "Rung2_5Day_FewDays_LOB_SingleVenue": "5-day-pure-lob-de-rung-2-sv",
    "1-day-n6-zero-gate-film-news-sv": "1-day-n6-zero-gate-film-news-sv",
    "OneDay_LOB_HomogDE_ResAttnNews_SV": "1-day-n6-zero-gate-film-news-sv",
    "OneDay_LOB_HomogDE_ResAttnNews_DV": "1-day-n6-zero-gate-film-news-sv",
    "1-day-n6-zero-gate-film-news-manifest": "1-day-n6-zero-gate-film-news-manifest",
    "OneDay_LOB_HomogDE_ResAttnNews_SV__recorded_asof": "1-day-n6-zero-gate-film-news-manifest",
    "OneDay_LOB_HomogDE_ResAttnNews_DV__recorded_asof": "1-day-n6-zero-gate-film-news-manifest",
    "1-day-n6-strictly-nested-6x5-jan": "1-day-n6-strictly-nested-6x5-jan",
    "v22_january_nested_6x5_locked_sv0": "1-day-n6-strictly-nested-6x5-jan",
    "v22_january_nested_6x5_stock_dp": "1-day-n6-strictly-nested-6x5-jan",
    "1-day-n6-forward-only-jan-0400-utc": "1-day-n6-forward-only-jan-0400-utc",
    "1-day-resattnhomog-multimodal-dp-sv": "1-day-resattnhomog-multimodal-dp-sv",
    "OneDay_ResAttnHomogMM_SV": "1-day-resattnhomog-multimodal-dp-sv",
    "OneDay_ResAttnHomogMM_DV": "1-day-resattnhomog-multimodal-dp-sv",
    "1-day-intraday-mm96-dp-mood-sv": "1-day-intraday-mm96-dp-mood-sv",
    "OneDay_Multimodal_DP_Mood_SV": "1-day-intraday-mm96-dp-mood-sv",
    "OneDay_Multimodal_DP_Mood_DV": "1-day-intraday-mm96-dp-mood-sv",
    "FewDays5_Multimodal_DP_Mood_SV": "1-day-intraday-mm96-dp-mood-sv",
    "FewDays5_Multimodal_DP_Mood_DV": "1-day-intraday-mm96-dp-mood-sv",
    "multi-day-mm96-homog-de-bellman-dp-dv": "multi-day-mm96-homog-de-bellman-dp-dv",
    "MultiDay_MM96_HomogDE_DP_DV": "multi-day-mm96-homog-de-bellman-dp-dv",
    "MultiDay_MM96_HomogDE_DP_SV": "multi-day-mm96-homog-de-bellman-dp-dv",
    "multi-day-mm96-homog-de-bellman-dp-manifest": "multi-day-mm96-homog-de-bellman-dp-manifest",
    "MultiDay_MM96_HomogDE_DP_DV__recorded_asof": "multi-day-mm96-homog-de-bellman-dp-manifest",
    "MultiDay_MM96_HomogDE_DP_SV__recorded_asof": "multi-day-mm96-homog-de-bellman-dp-manifest",
    "multi-day-10-dom-mm96-dp-mood-rung-5-dv": "multi-day-10-dom-mm96-dp-mood-rung-5-dv",
    "Rung5_MultiDay_Multimodal_MM96_DP_Mood_DualVenue": "multi-day-10-dom-mm96-dp-mood-rung-5-dv",
    "Rung4_MultiDay_Multimodal_MM96_DP_Mood_SingleVenue": "multi-day-10-dom-mm96-dp-mood-rung-5-dv",
    "Prior_v1_MultiDay_MM64_SV": "multi-day-10-dom-mm96-dp-mood-rung-5-dv",
    "Prior_v1_MultiDay_MM64_DV": "multi-day-10-dom-mm96-dp-mood-rung-5-dv",
    "multi-day-resattnhomog-multimodal-dp-dv": "multi-day-resattnhomog-multimodal-dp-dv",
    "MultiDay_ResAttnHomogMM_DV": "multi-day-resattnhomog-multimodal-dp-dv",
    "MultiDay_ResAttnHomogMM_SV": "multi-day-resattnhomog-multimodal-dp-dv",
    "rolling-n6-adaptive-5m-router": "rolling-n6-adaptive-5m-router",
    "v22_rolling_n6_adaptive_5m": "rolling-n6-adaptive-5m-router",
    "rolling-n6-bank-parent-reference": "rolling-n6-bank-parent-reference",
    "v22_rolling_n6_bank_parent": "rolling-n6-bank-parent-reference",
    "v22-moodtrajectoryhjb-dv": "v22-moodtrajectoryhjb-dv",
    "v22_homogde_mood_trajectory_hjb_v2_dv": "v22-moodtrajectoryhjb-dv",
    "v22-expectile-iql-distributional-rl-dv": "v22-expectile-iql-distributional-rl-dv",
    "v22_expectile_iql": "v22-expectile-iql-distributional-rl-dv",
    "v22_rl_matched_teacher_base": "v22-expectile-iql-distributional-rl-dv",
    "v22-scpi-qr-v2-recourse-rl-dv": "v22-scpi-qr-v2-recourse-rl-dv",
    "v22_scpi_qr_recourse_v2": "v22-scpi-qr-v2-recourse-rl-dv",
    "published-1-day-champion": "published-1-day-champion",
    "published_champion_recorded_tick": "published-1-day-champion",
    "autodrive-tier-xl": "autodrive-tier-xl",
    "autodrive_xl_v40": "autodrive-tier-xl",
    "adaptivemethodselector-v2-online": "adaptivemethodselector-v2-online",
    "selector_v2_scenario_online_v41": "adaptivemethodselector-v2-online",
    "selector_v2_online": "adaptivemethodselector-v2-online",
    "adaptivemethodselector-v2-static": "adaptivemethodselector-v2-static",
    "selector_v2_static_v41": "adaptivemethodselector-v2-static",
    "autodrive-tier-l": "autodrive-tier-l",
    "autodrive_l_v40": "autodrive-tier-l",
    "autodrive-tier-m": "autodrive-tier-m",
    "autodrive_m_v40": "autodrive-tier-m",
    "autodrive-tier-s": "autodrive-tier-s",
    "autodrive_s_v40": "autodrive-tier-s",
    "onnx_cpu_fast": "autodrive-tier-s",
    "shadow-lowcharge-v40": "shadow-lowcharge-v40",
    "shadow_lowcharge_v40": "shadow-lowcharge-v40",
    "shadow_ftl_dmix_v40": "shadow-lowcharge-v40",
    "shadow_ftl_eq5_v40": "shadow-lowcharge-v40",
    "shadow_ftl_fasthf_v40_posthoc": "shadow-lowcharge-v40",
    "tstus4-distilled-v41": "tstus4-distilled-v41",
    "tstus4_distilled_v41": "tstus4-distilled-v41",
    "tstu_xl_distilled_v41": "tstus4-distilled-v41",
    "remix0_retrained_l_v41": "tstus4-distilled-v41",
    "champion-plus-tree-lin-v38": "champion-plus-tree-lin-v38",
    "champion_plus_tree_lin_v38": "champion-plus-tree-lin-v38",
    "tree-lin-standalone-v38": "tree-lin-standalone-v38",
    "tree_lin_v38": "tree-lin-standalone-v38",
    "equal10-v39": "equal10-v39",
    "equal10_v39": "equal10-v39",
    "v43-a-honest-exit": "v43-a-honest-exit",
    "v43_a_honest_exit": "v43-a-honest-exit",
    "v43-p-honest-exit": "v43-p-honest-exit",
    "v43_p_honest_exit": "v43-p-honest-exit",
    "live-readout-fam03q-v41": "live-readout-fam03q-v41",
    "live_readout_fam03q_v41": "live-readout-fam03q-v41",
    "probnet-m-v41": "probnet-m-v41",
    "probnet_m_v41": "probnet-m-v41",
    "prob-gate-84-on-l-v41": "prob-gate-84-on-l-v41",
    "prob_gate84_on_l_v41": "prob-gate-84-on-l-v41",
    "t2-plus-xl-v42": "t2-plus-xl-v42",
    "t2_plus_xl_v42": "t2-plus-xl-v42",
    "fusion-fork-f-v42": "fusion-fork-f-v42",
    "fusion_fork_f_v42": "fusion-fork-f-v42",
    "auto-best-studio-router": "auto-best-studio-router",
    "auto_best": "auto-best-studio-router",
    "scale-free-ridge-v37": "scale-free-ridge-v37",
    "scale_free_ridge_gain_v37": "scale-free-ridge-v37",
    "lb1d_domain_grouped_multimodal": "lb1d_domain_grouped_multimodal",
    "lb1d_homog_swiglu_mlp": "lb1d_homog_swiglu_mlp",
    "lb1d_horizon_decoupled_ensemble": "lb1d_horizon_decoupled_ensemble",
    "lb1d_fokker_planck_km": "lb1d_fokker_planck_km",
    "lb1d_rough_hawkes_wavenet": "lb1d_rough_hawkes_wavenet",
    "lb1d_zerogate_film_multimodal": "lb1d_zerogate_film_multimodal",
    "lb1d_tft_varsel": "lb1d_tft_varsel",
    "lb1d_chebyshev_rational_kan": "lb1d_chebyshev_rational_kan",
    "lb1d_uddo_physres": "lb1d_uddo_physres",
    "lb1d_z2_antisym_gbdt": "lb1d_z2_antisym_gbdt",
    "lb1d_ridge_langevin": "lb1d_ridge_langevin",
    "lb1d_adi_prony": "lb1d_adi_prony",
    "lb1d_homog_liquid_ssm": "lb1d_homog_liquid_ssm",
    "lb1d_griffin_fdt": "lb1d_griffin_fdt",
    "lb1d_bilinear_tucker_multimodal": "lb1d_bilinear_tucker_multimodal",
    "lb1d_lorentz_liquid_ssm": "lb1d_lorentz_liquid_ssm",
    "lb1d_cross_attn_multimodal": "lb1d_cross_attn_multimodal",
    "lb1d_gauge_regime_moe": "lb1d_gauge_regime_moe",
    "lb1d_zoh_cde_leadlag_ssm": "lb1d_zoh_cde_leadlag_ssm",
    "lb1d_mori_zwanzig": "lb1d_mori_zwanzig",
    "lb1d_patch_tsmixer": "lb1d_patch_tsmixer",
    "lb1d_port_hamiltonian": "lb1d_port_hamiltonian",
    "lb1d_google_tide": "lb1d_google_tide",
    "lb1d_bellman_aim_distiller": "lb1d_bellman_aim_distiller",
    "lb1d_multihorizon_mood_forecaster": "lb1d_multihorizon_mood_forecaster",
    "lb1d_unsupervised_mood_consensus": "lb1d_unsupervised_mood_consensus"
  },
  "familyMap": {
    "autodrive_ftl": "autodrive-tier-xl",
    "autodrive_v39_ref": "published-1-day-champion",
    "autodrive_v37": "scale-free-ridge-v37",
    "autodrive_v42": "t2-plus-xl-v42",
    "adaptive_selector": "adaptivemethodselector-v2-online",
    "autonomy_shadow": "shadow-lowcharge-v40",
    "distilled_student": "tstus4-distilled-v41",
    "tree_ensemble": "champion-plus-tree-lin-v38",
    "probabilistic_gate": "probnet-m-v41",
    "v43_honest_exit": "v43-a-honest-exit",
    "multiday_recorded_tick": "multi-day-lob9-homog-de-4-sv",
    "v22_rule_only": "order-flow-v2-olivie-flow-v2",
    "v22_v22_pillar": "v22-expectile-iql-distributional-rl-dv",
    "postfix_reconciled": "multi-day-mm96-homog-de-bellman-dp-manifest",
    "default": "autodrive-tier-xl"
  },
  "bookSlugs": [
    "book-homog",
    "rung1",
    "rung1-dv",
    "flow-rule",
    "flow-pillar",
    "ridge",
    "kramers",
    "telegraph",
    "lob9-de4",
    "lob-ts28",
    "five-day",
    "n6-sv",
    "n6-dv",
    "n6-nested",
    "n6-forward",
    "resattn-sv",
    "intraday-mood",
    "mm96-de-dv",
    "mm96-de-sv",
    "rung5",
    "rung4",
    "resattn-multi-dv",
    "router",
    "router-bank",
    "mood-hjb",
    "market-mood",
    "iql",
    "scpi",
    "rl-pillar",
    "runtime",
    "ref9",
    "tree",
    "ref-tree",
    "equal10",
    "xl",
    "l",
    "m",
    "s",
    "lowcharge",
    "stu1",
    "stu4",
    "selector-online",
    "selector-static",
    "v43a",
    "v43p",
    "fam03q",
    "probnet",
    "probgate",
    "t2",
    "fusion"
  ],
  "cardBookSlug": {
    "1-day-lob-homog-de-sv": "book-homog",
    "1-day-lob-de-rung-1-sv": "rung1",
    "1-day-lob-de-dual-venue-track-a-dv": "rung1-dv",
    "order-flow-v2-olivie-flow-v2": "flow-rule",
    "multi-day-lob9-homog-de-4-sv": "lob9-de4",
    "multi-day-lob-de-ts28-rung-3-sv": "lob-ts28",
    "5-day-pure-lob-de-rung-2-sv": "five-day",
    "1-day-n6-zero-gate-film-news-sv": "n6-sv",
    "1-day-n6-zero-gate-film-news-manifest": "n6-sv",
    "1-day-n6-strictly-nested-6x5-jan": "n6-nested",
    "1-day-n6-forward-only-jan-0400-utc": "n6-forward",
    "1-day-resattnhomog-multimodal-dp-sv": "resattn-sv",
    "1-day-intraday-mm96-dp-mood-sv": "intraday-mood",
    "multi-day-mm96-homog-de-bellman-dp-dv": "mm96-de-dv",
    "multi-day-mm96-homog-de-bellman-dp-manifest": "mm96-de-dv",
    "multi-day-10-dom-mm96-dp-mood-rung-5-dv": "rung5",
    "multi-day-resattnhomog-multimodal-dp-dv": "resattn-multi-dv",
    "rolling-n6-adaptive-5m-router": "router",
    "rolling-n6-bank-parent-reference": "router-bank",
    "v22-moodtrajectoryhjb-dv": "mood-hjb",
    "v22-expectile-iql-distributional-rl-dv": "iql",
    "v22-scpi-qr-v2-recourse-rl-dv": "scpi",
    "published-1-day-champion": "ref9",
    "autodrive-tier-xl": "xl",
    "adaptivemethodselector-v2-online": "selector-online",
    "adaptivemethodselector-v2-static": "selector-static",
    "autodrive-tier-l": "l",
    "autodrive-tier-m": "m",
    "autodrive-tier-s": "s",
    "shadow-lowcharge-v40": "lowcharge",
    "tstus4-distilled-v41": "stu4",
    "champion-plus-tree-lin-v38": "ref-tree",
    "tree-lin-standalone-v38": "tree",
    "equal10-v39": "equal10",
    "v43-a-honest-exit": "v43a",
    "v43-p-honest-exit": "v43p",
    "live-readout-fam03q-v41": "fam03q",
    "probnet-m-v41": "probnet",
    "prob-gate-84-on-l-v41": "probgate",
    "t2-plus-xl-v42": "t2",
    "fusion-fork-f-v42": "fusion",
    "auto-best-studio-router": "selector-online",
    "scale-free-ridge-v37": "ridge",
    "lb1d_domain_grouped_multimodal": "intraday-mood",
    "lb1d_homog_swiglu_mlp": "rung1",
    "lb1d_horizon_decoupled_ensemble": "rung1",
    "lb1d_fokker_planck_km": "kramers",
    "lb1d_rough_hawkes_wavenet": "flow-pillar",
    "lb1d_zerogate_film_multimodal": "n6-sv",
    "lb1d_tft_varsel": "rung1",
    "lb1d_chebyshev_rational_kan": "rung1",
    "lb1d_uddo_physres": "kramers",
    "lb1d_z2_antisym_gbdt": "tree",
    "lb1d_ridge_langevin": "ridge",
    "lb1d_adi_prony": "rung1",
    "lb1d_homog_liquid_ssm": "rung1",
    "lb1d_griffin_fdt": "rung1",
    "lb1d_bilinear_tucker_multimodal": "resattn-sv",
    "lb1d_lorentz_liquid_ssm": "rung1",
    "lb1d_cross_attn_multimodal": "resattn-sv",
    "lb1d_gauge_regime_moe": "market-mood",
    "lb1d_zoh_cde_leadlag_ssm": "rung1",
    "lb1d_mori_zwanzig": "kramers",
    "lb1d_patch_tsmixer": "rung1",
    "lb1d_port_hamiltonian": "kramers",
    "lb1d_google_tide": "rung1",
    "lb1d_bellman_aim_distiller": "rl-pillar",
    "lb1d_multihorizon_mood_forecaster": "mood-hjb",
    "lb1d_unsupervised_mood_consensus": "market-mood"
  },
  "bookSlugMap": {
    "OneDay_LOB_HomogDE_ResAttnNews_DV": "n6-dv",
    "OneDay_LOB_HomogDE_ResAttnNews_DV__recorded_asof": "n6-dv",
    "MultiDay_MM96_HomogDE_DP_SV": "mm96-de-sv",
    "MultiDay_MM96_HomogDE_DP_SV__recorded_asof": "mm96-de-sv",
    "multiday_mm96_homog_de_dv": "mm96-de-dv",
    "Rung4_MultiDay_Multimodal_MM96_DP_Mood_SingleVenue": "rung4",
    "Prior_v1_MultiDay_MM64_SV": "rung4",
    "v22_nextgen_v4_dual_attn": "flow-pillar",
    "v22_rl_matched_teacher_base": "rl-pillar",
    "tstu_xl_distilled_v41": "stu1",
    "remix0_retrained_l_v41": "l",
    "onnx_cpu_fast": "runtime",
    "published_1day_ref": "ref9",
    "n6_film_news_de": "n6-sv",
    "mm96_mood_dp_de": "mm96-de-dv",
    "resattn_mm_dp_de": "resattn-sv",
    "lob_homog_de_dv": "rung1-dv",
    "multiday_lob_ts28": "lob-ts28"
  }
};
  const byId = Object.create(null);
  const bookBaseUrl = RAW.bookBaseUrl || "./book.html";
  const validBookSlugs = Object.create(null);
  (RAW.bookSlugs || []).forEach(function (slug) {
    validBookSlugs[slug] = true;
  });
  Object.keys(RAW.cards).forEach(function (cardKey) {
    const card = RAW.cards[cardKey];
    const slug = (RAW.cardBookSlug && RAW.cardBookSlug[cardKey]) || "xl";
    card.bookSlug = slug;
    card.bookUrl = bookBaseUrl + "#" + slug;
  });
  Object.keys(RAW.idMap).forEach(function (id) {
    const card = RAW.cards[RAW.idMap[id]];
    if (card) {
      const slug = (RAW.bookSlugMap && RAW.bookSlugMap[id]) || card.bookSlug || "xl";
      const url = bookBaseUrl + "#" + slug;
      if (card.id === id && card.bookSlug === slug) {
        byId[id] = card;
      } else {
        byId[id] = Object.assign({}, card, { id: id, bookSlug: slug, bookUrl: url });
      }
    }
  });
  Object.keys(RAW.bookSlugMap || {}).forEach(function (id) {
    if (!byId[id]) {
      const slug = RAW.bookSlugMap[id];
      let targetCard = RAW.cards["autodrive-tier-xl"];
      Object.keys(RAW.cards).some(function (ck) {
        if (RAW.cards[ck].bookSlug === slug) {
          targetCard = RAW.cards[ck];
          return true;
        }
        return false;
      });
      if (targetCard) {
        byId[id] = Object.assign({}, targetCard, {
          id: id,
          bookSlug: slug,
          bookUrl: bookBaseUrl + "#" + slug,
        });
      }
    }
  });
  (RAW.bookSlugs || []).forEach(function (slug) {
    if (!byId[slug]) {
      let targetCard = RAW.cards["autodrive-tier-xl"];
      Object.keys(RAW.cards).some(function (ck) {
        if (RAW.cards[ck].bookSlug === slug) {
          targetCard = RAW.cards[ck];
          return true;
        }
        return false;
      });
      if (targetCard) {
        byId[slug] = Object.assign({}, targetCard, {
          id: slug,
          bookSlug: slug,
          bookUrl: bookBaseUrl + "#" + slug,
        });
      }
    }
  });
  const byFamily = Object.create(null);
  Object.keys(RAW.familyMap).forEach(function (fam) {
    const card = RAW.cards[RAW.familyMap[fam]];
    if (card) {
      byFamily[fam] = Object.assign({}, card, { id: fam });
    }
  });
  const DATA = {
    version: RAW.version,
    iconBasePath: RAW.iconBasePath,
    bookBaseUrl: bookBaseUrl,
    bookSlugs: RAW.bookSlugs,
    docsBaseUrl: RAW.docsBaseUrl,
    icons: RAW.icons,
    cards: RAW.cards,
    byId: byId,
    byFamily: byFamily,
  };

  function inferFallbackKey(rowOrId) {
    if (!rowOrId) return "default";
    if (typeof rowOrId === "string") {
      const s = rowOrId.toLowerCase();
      if (s.includes("selector") || s.includes("auto_best")) return "adaptive_selector";
      if (s.includes("flow")) return "v22_rule_only";
      if (s.includes("tree") || s.includes("tier_l") || s.includes("tier_m") || s.includes("onnx")) return "tree_ensemble";
      if (s.includes("homog") || s.includes("lob")) return "multiday_recorded_tick";
      return "autodrive_ftl";
    }
    const fam = String(rowOrId.family || "");
    if (DATA.byFamily[fam]) return fam;
    const fl = fam.toLowerCase();
    const nm = String(rowOrId.name || "").toLowerCase();
    if (fl.includes("resattn") || nm.includes("resattn")) return "postfix_reconciled";
    if (fl.includes("zerogate") || nm.includes("film") || nm.includes("n6")) return "postfix_reconciled";
    if (fl.includes("mm96") || fl.includes("mm64") || fl.includes("multimodal")) return "postfix_reconciled";
    if (fl.includes("homogde") || fl.includes("lob+de") || fl.includes("pillar1")) return "multiday_recorded_tick";
    if (fl.includes("flow")) return "v22_rule_only";
    if (fl.includes("mood") || fl.includes("rl")) return "v22_v22_pillar";
    if (fl.includes("tree")) return "tree_ensemble";
    if (fl.includes("selector")) return "adaptive_selector";
    return "default";
  }

  function resolve(rowOrId) {
    if (typeof rowOrId === "string") {
      if (DATA.byId[rowOrId]) return DATA.byId[rowOrId];
      const baseKey = rowOrId.split(":")[0];
      if (DATA.byId[baseKey]) return DATA.byId[baseKey];
      return DATA.byFamily[inferFallbackKey(rowOrId)] || DATA.byFamily.default;
    }
    if (rowOrId && typeof rowOrId === "object") {
      const rawId = String(rowOrId.id || rowOrId.model_id || "");
      if (rawId && DATA.byId[rawId]) return DATA.byId[rawId];
      const baseId = rawId.split(":")[0];
      if (baseId && DATA.byId[baseId]) return DATA.byId[baseId];
      if (rowOrId.base_model_id && DATA.byId[String(rowOrId.base_model_id)]) {
        return DATA.byId[String(rowOrId.base_model_id)];
      }
      return DATA.byFamily[inferFallbackKey(rowOrId)] || DATA.byFamily.default;
    }
    return DATA.byFamily.default;
  }

  function getBookSlug(rowOrId) {
    const spec = resolve(rowOrId);
    const slug = spec && spec.bookSlug ? String(spec.bookSlug) : "xl";
    return validBookSlugs[slug] ? slug : "xl";
  }

  function getBookUrl(rowOrId, baseHref) {
    const slug = getBookSlug(rowOrId);
    const prefix = typeof baseHref === "string" && baseHref.length > 0 ? baseHref : DATA.bookBaseUrl;
    return prefix.split("#")[0] + "#" + slug;
  }

  function getIconUrl(rowOrId, basePrefix) {
    const spec = resolve(rowOrId);
    const prefix = typeof basePrefix === "string" && basePrefix.length > 0
      ? (basePrefix.endsWith("/") ? basePrefix : basePrefix + "/")
      : DATA.iconBasePath;
    return prefix + spec.iconFile;
  }

  const API = Object.assign({}, DATA, {
    resolve: resolve,
    getIconUrl: getIconUrl,
    getBookSlug: getBookSlug,
    getBookUrl: getBookUrl,
  });

  root.OLIVIE_METHOD_ARCHITECTURES = API;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
