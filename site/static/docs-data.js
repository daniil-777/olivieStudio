/**
 * Deterministically compiled from README.md by scripts/compile_studio_docs.py.
 * Do not hand-edit; run `python scripts/compile_studio_docs.py` to regenerate.
 */
globalThis.OLIVIE_DOCS_DATA = {
  "schema_version": "3.2.0",
  "version": "3.2.0",
  "title": "tradingOlivie Documentation",
  "subtitle": "Plain-English guides, how all trading methods work, and the complete live-audited API reference with every argument explained simply and runnable Python examples.",
  "github_url": "https://github.com/daniil-777/tradingOlivie",
  "taxonomy_figure": {
    "title": "Methods Taxonomy Map — All 6 Families & 101 Audited Methods",
    "caption": "300 DPI PNG (3600 × 2250 px) & Print-Quality Vector PDF · Click image to zoom fullscreen",
    "png_src": "./static/docs-figures/methods_taxonomy_hires.png",
    "pdf_href": "./static/docs-figures/methods_taxonomy_hires.pdf",
    "alt": "tradingOlivie High-Resolution Methods Taxonomy Map covering all 6 families and shared causal execution spine"
  },
  "stats": {
    "chapter_count": 6,
    "subsection_count": 37,
    "code_block_count": 36,
    "table_count": 19,
    "figure_count": 9,
    "total_words": 13709,
    "est_read_minutes": 63,
    "method_family_count": 6,
    "notebook_count": 5,
    "api_count": 51,
    "api_group_count": 7,
    "api_param_count": 304,
    "api_runnable_count": 45
  },
  "kpis": [
    {
      "value": "+1.466350 BTC",
      "label": "Feb 1 XL Base Net",
      "sub": "fitted on 2023-01-30 alone"
    },
    {
      "value": "101",
      "label": "Audited Methods",
      "sub": "to.methods_table() · literal None"
    },
    {
      "value": "51 APIs",
      "label": "304 Explained Args",
      "sub": "live-audited signatures"
    },
    {
      "value": "5 Notebooks",
      "label": "Public v3.2.0 Colab",
      "sub": "0 errors · zero-auth launch"
    }
  ],
  "quick_cards": [
    {
      "title": "Predict & Decisions",
      "desc": "Run the published checkpoint, decode BUY/SELL/HOLD signals, and inspect CompactEdgeSurface.",
      "badge": "Guides · Ch 2",
      "view": "guides",
      "target_id": "predict-directly-from-the-published-checkpoint"
    },
    {
      "title": "How All Methods Work",
      "desc": "Hi-res taxonomy map + everyday-English guide to 1-day models, Adaptive XL, multi-day/news, mood/RL, and V6 agents.",
      "badge": "6 Families + Map",
      "view": "methods",
      "target_id": "methods-taxonomy-showcase"
    },
    {
      "title": "Complete API Reference",
      "desc": "All 51 main functions & classes with every single argument explained simply + runnable code.",
      "badge": "304 Args",
      "view": "api",
      "target_id": "api-methods_table"
    },
    {
      "title": "Next-Day Forecast",
      "desc": "Estimate tomorrow's market regime, positive-PnL probabilities, and p10/p50/p90 BTC ranges.",
      "badge": "API · v3.2.0",
      "view": "api",
      "target_id": "api-forecast_next_day"
    }
  ],
  "api_symbols": [
    {
      "symbol": "to_decisions",
      "description": "SignalDecisionStream & ExecutedDecisionStream",
      "target_id": "api-ModelPrediction.to_decisions",
      "view": "api"
    },
    {
      "symbol": "to_compact_surface",
      "description": "CompactEdgeSurface (N, 2, 4)",
      "target_id": "api-ModelPrediction.to_compact_surface",
      "view": "api"
    },
    {
      "symbol": "methods_table",
      "description": "101 audited methods DataFrame",
      "target_id": "api-methods_table",
      "view": "api"
    },
    {
      "symbol": "get_method",
      "description": "Single-method audited lookup",
      "target_id": "api-get_method",
      "view": "api"
    },
    {
      "symbol": "extract_news",
      "description": "Point-in-time news & valuable links",
      "target_id": "api-extract_news",
      "view": "api"
    },
    {
      "symbol": "forecast_next_day",
      "description": "NextDayForecast probabilistic quantiles",
      "target_id": "api-forecast_next_day",
      "view": "api"
    },
    {
      "symbol": "AgentTeam",
      "description": "Fluent multi-agent trading SDK",
      "target_id": "api-AgentTeam",
      "view": "api"
    },
    {
      "symbol": "AutodrivePipeline",
      "description": "Frozen XL / L / M / S pipeline",
      "target_id": "api-AutodrivePipeline.from_bundle",
      "view": "api"
    },
    {
      "symbol": "plot_one_day_pnl",
      "description": "One-day PnL comparison chart",
      "target_id": "api-plot_one_day_pnl",
      "view": "api"
    },
    {
      "symbol": "plot_multiday_pnl",
      "description": "26-session L26 equity chart",
      "target_id": "api-plot_multiday_pnl",
      "view": "api"
    },
    {
      "symbol": "TradingStrategy",
      "description": "High-level fit / predict / backtest",
      "target_id": "api-TradingStrategy.from_pretrained",
      "view": "api"
    },
    {
      "symbol": "select_finetune_predict",
      "description": "Select, fine-tune & predict helper",
      "target_id": "api-select_finetune_predict",
      "view": "api"
    },
    {
      "symbol": "export_model_to_onnx",
      "description": "ONNX Opset-17 & C++20 export",
      "target_id": "api-export_model_to_onnx",
      "view": "api"
    },
    {
      "symbol": "build_submission_zip",
      "description": "Self-contained reviewer ZIP bundle",
      "target_id": "api-build_submission_zip",
      "view": "api"
    }
  ],
  "colab_notebooks": [
    {
      "number": "01",
      "filename": "01_Quickstart_HuggingFace_Style_Trading.ipynb",
      "title": "Quickstart: Predict, Simple Decisions, 101-Method Table & Next-Day Forecast",
      "short_title": "Quickstart: Predict, Decisions & Next-Day Forecast",
      "cells_meta": "11 cells · ~37s",
      "description": "Run the published checkpoint, decode BUY/SELL/HOLD decisions, query methods_table(), and forecast tomorrow.",
      "badges": [
        "v3.2.0",
        "11 cells",
        "~37s",
        "Zero tapes needed"
      ],
      "apis": [
        "ModelPrediction.to_decisions",
        "methods_table",
        "forecast_next_day",
        "plot_one_day_pnl"
      ],
      "github_url": "https://github.com/daniil-777/olivieStudio/blob/main/notebooks/01_Quickstart_HuggingFace_Style_Trading.ipynb",
      "download_url": "https://raw.githubusercontent.com/daniil-777/olivieStudio/main/notebooks/01_Quickstart_HuggingFace_Style_Trading.ipynb",
      "colab_url": "https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/01_Quickstart_HuggingFace_Style_Trading.ipynb"
    },
    {
      "number": "02",
      "filename": "02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb",
      "title": "Top-20 Methods Arena, 4-Quadrant Comparison & V6 Multi-Agent MCP Desk",
      "short_title": "Top-20 Arena, 4 Quadrants & V6 Multi-Agent MCP",
      "cells_meta": "10 cells · ~22s",
      "description": "Compare all 4 experimental tracks via methods_table() and run a live V6 AgentTeam with MCP tools.",
      "badges": [
        "v3.2.0",
        "10 cells",
        "~22s",
        "V6 Agents + MCP"
      ],
      "apis": [
        "methods_table",
        "AgentTeam",
        "LocalMCPToolBridge"
      ],
      "github_url": "https://github.com/daniil-777/olivieStudio/blob/main/notebooks/02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb",
      "download_url": "https://raw.githubusercontent.com/daniil-777/olivieStudio/main/notebooks/02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb",
      "colab_url": "https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb"
    },
    {
      "number": "03",
      "filename": "03_Custom_Architecture_Processor_and_Trainer.ipynb",
      "title": "Build & Train a Custom Order-Book Model with Buy/Sell Symmetry",
      "short_title": "Custom Z2 Order-Book Architecture & Trainer",
      "cells_meta": "10 cells · ~5s",
      "description": "Subclass OliviePreTrainedModel, verify exact Z2 buy/sell symmetry, fit, and decode .to_decisions().",
      "badges": [
        "v3.2.0",
        "10 cells",
        "~5s",
        "Custom Model"
      ],
      "apis": [
        "AutoConfig.for_model",
        "OliviePreTrainedModel.fit",
        "ModelPrediction.to_decisions"
      ],
      "github_url": "https://github.com/daniil-777/olivieStudio/blob/main/notebooks/03_Custom_Architecture_Processor_and_Trainer.ipynb",
      "download_url": "https://raw.githubusercontent.com/daniil-777/olivieStudio/main/notebooks/03_Custom_Architecture_Processor_and_Trainer.ipynb",
      "colab_url": "https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/03_Custom_Architecture_Processor_and_Trainer.ipynb"
    },
    {
      "number": "04",
      "filename": "04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb",
      "title": "Dual-Venue Execution Audit, Decision Logs, Next-Day Outlook & Submission ZIP",
      "short_title": "Dual-Venue Audit, Decisions & Submission ZIP",
      "cells_meta": "12 cells · ~8s",
      "description": "Inspect BitMEX + Deribit fills, reconcile executed BUY/SELL logs to 0.0 BTC error, plot PnL, and package a submission ZIP.",
      "badges": [
        "v3.2.0",
        "12 cells",
        "~8s",
        "Dual-Venue + ZIP"
      ],
      "apis": [
        "BacktestReport.to_decisions",
        "forecast_next_day",
        "plot_session_pnl",
        "build_submission_zip"
      ],
      "github_url": "https://github.com/daniil-777/olivieStudio/blob/main/notebooks/04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb",
      "download_url": "https://raw.githubusercontent.com/daniil-777/olivieStudio/main/notebooks/04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb",
      "colab_url": "https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb"
    },
    {
      "number": "05",
      "filename": "05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb",
      "title": "Point-in-Time News Curation, Market Mood & Headline-Conditioned Forecasts",
      "short_title": "PIT News Curation, Bellman DP & Market Mood Lab",
      "cells_meta": "14 cells · ~12s",
      "description": "Attach V6 regime-only news gating, inspect DP mood regimes, and run headline-conditioned forecasts.",
      "badges": [
        "v3.2.0",
        "14 cells",
        "~12s",
        "PIT News + Mood"
      ],
      "apis": [
        "AgentTeam",
        "forecast_next_day"
      ],
      "github_url": "https://github.com/daniil-777/olivieStudio/blob/main/notebooks/05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb",
      "download_url": "https://raw.githubusercontent.com/daniil-777/olivieStudio/main/notebooks/05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb",
      "colab_url": "https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb"
    }
  ],
  "methods_guide": {
    "glossary": [
      {
        "term": "Basis point (bp)",
        "meaning": "One hundredth of a percent (1 bp = 0.01% = 0.0001). At $23,000 BTC, 1 bp is $2.30."
      },
      {
        "term": "Order book & tick ($0.50 / $0.10)",
        "meaning": "The live queue of buyers (bids) and sellers (asks) at each price level. A tick is the smallest price step ($0.50 on BitMEX perpetuals before August 2024; $0.10 from 2024-08-01 onward); k=0 means the best quote, k=4 means 4 ticks deeper into the book."
      },
      {
        "term": "IOC limit order",
        "meaning": "Immediate-Or-Cancel: an order that fills immediately against resting quotes at or better than your limit price, and cancels any leftover part right away instead of sitting in the queue."
      },
      {
        "term": "Buy/Sell symmetry (Z2)",
        "meaning": "If you flip bids and asks (turn the order book upside down), a Z2-symmetric model flips its BUY edge into the exact matching SELL edge — cutting estimation noise in half."
      },
      {
        "term": "Base vs Stress scenarios",
        "meaning": "Every strategy is replayed across four official fee and one-way network-delay regimes: base (0.50 bp BitMEX / 1.00 bp Deribit fee, 5 ms delay), higher_fees (1.75 bp / 5.00 bp, 5 ms), longer_delay (0.50 bp / 1.00 bp, 50 ms), and combined_stress (1.75 bp / 5.00 bp, 50 ms)."
      },
      {
        "term": "Point-in-time (PIT) & Exchange clock",
        "meaning": "Strict no-peek discipline: features, news headlines, and fills are timestamped on the exchange's own clock so a model can never react to information that has not arrived yet."
      }
    ],
    "families": [
      {
        "id": "method-1day-orderbook",
        "number": "01",
        "badge": "1-Day Pure Order Book",
        "title": "1-Day Order-Book Models",
        "subtitle": "Physics-inspired equations, mirror-symmetric trees, and a 9-family neural/linear ensemble trained on a single day (2023-01-30).",
        "plain_english": "Imagine watching a busy checkout line: when many buyers rush in while sellers thin out, the price tends to nudge upward over the next few seconds. These models translate order-book depth, trade imbalance, and short-term price momentum into a predicted profit (in basis points, where 1 bp = 0.01%) for buying or selling at six price offsets — using only one prior day of data.",
        "how_it_works": [
          "Read 10-level order-book snapshots and recent trades on the exchange clock, building normalized buy/sell pressure features.",
          "Enforce buy/sell mirror symmetry (Z2): flipping bids and asks produces the exact opposite forecast, doubling effective training data.",
          "Run diverse physics and ML estimators: closed-form Ridge Langevin (fast linear model with built-in noise damping), Kramers-Langevin (a continuous-time stochastic differential equation, or SDE, for position and velocity damping), Telegrapher Wave (a partial differential equation, or PDE, for finite-speed price waves), ADI-Prony (fits smooth exponential decay rates to order-book shocks), Linear-Leaf Bagged Trees (averaged decision trees with small linear rules in each leaf), and compact neural networks.",
          "Average the 9 distinct families into a single stable edge grid so no single model's mistake dominates."
        ],
        "inputs": "BitMEX (and optional Deribit) 10-level order-book snapshots and trade prints from a single fit day (2023-01-30).",
        "when_to_use": "Use when you want strict single-day training eligibility, fast CPU inference, and zero reliance on external news feeds or multi-week training clusters.",
        "tradeoffs": "Fast and transparent, with strong single-day discipline. Because it only trains on one calm day, pairing it with adaptive online execution (Family 02) helps it survive volatile regime shifts.",
        "headline_result": "Adaptive Execution XL (Equal10 + online monotone recalibration + 5-copy selector): +1.466350 BTC on Feb 1 base (+2.363117 BTC sum4) and +10.286298 BTC base / +21.672447 BTC sum4 across the 26-day panel (fitted on 2023-01-30 alone).",
        "key_models": [
          {
            "label": "Ridge Langevin",
            "book_href": "./book.html#ridge"
          },
          {
            "label": "Kramers-Langevin SDE (Physics)",
            "book_href": "./book.html#kramers"
          },
          {
            "label": "Telegrapher Wave PDE (Physics)",
            "book_href": "./book.html#telegraph"
          },
          {
            "label": "Linear-Leaf Trees (Z2)",
            "book_href": "./book.html#tree"
          },
          {
            "label": "9-Family Reference",
            "book_href": "./book.html#ref9"
          }
        ],
        "studio_link": "./index.html#studio",
        "api_link": "#api-AutoModel.from_pretrained"
      },
      {
        "id": "method-adaptive-xl",
        "number": "02",
        "badge": "Shipped Flagship Execution",
        "title": "Adaptive Execution Tiers (S → M → L → XL) & Online Selector",
        "subtitle": "How raw price forecasts turn into real immediate-or-cancel (IOC) trades — from a 30 KB linear model up to XL's 5-account live selector.",
        "plain_english": "Even a great weather forecast does not tell you whether to carry an umbrella or stay indoors. The execution layer decides when an expected profit edge is large enough to pay trading fees and beat network latency. Our shipped flagship, Adaptive Execution XL, keeps five paper trading accounts running live side by side at different caution levels (from bold to ultra-picky) and dynamically follows the one actually making money today, aided by monotone step calibration (MOC / PAVA) updated every 10 seconds from settled trades.",
        "how_it_works": [
          "Tier S (30 KB linear floor) and Tier M (zero-neural distilled stack) trade ultra-fast with tiny memory footprints for constrained hardware.",
          "Tier L uses the full 9-family perception stack plus monotone step calibration (MOC, updated every 10 s from settled trades), keeping one fixed execution margin.",
          "Tier XL (shipped incumbent) runs 5 virtual paper accounts spanning cautious-to-active fee hurdles and selects the strongest live margin causally using only already-settled fills.",
          "AdaptiveMethodSelector v2 automates model screening using Model Confidence Sets (MCS — a statistical test dropping models clearly weaker than the leaders), empirical-Bayes shrinkage (pulling noisy single-fold scores gently toward the group average), and purged cross-validation so overfitted models are dropped automatically."
        ],
        "inputs": "Predicted (N, 2, 2, 6) edge grids (N timestamps × 2 sides [BUY, SELL] × 2 one-way latencies [5 ms, 50 ms] × 6 IOC limit-price tiers [0, 1, 2, 4, 8, 16] ticks past the opposite best quote), live exchange fees, and current BTC inventory.",
        "when_to_use": "Choose XL as your default production baseline for single-day-fitted strategies; choose L when you want a simpler fixed margin, or S/M when sub-millisecond CPU budget matters most.",
        "tradeoffs": "XL adapts cleanly to fee hikes and slow days without peeking at future prices, at the cost of running the 9-family perception stack plus 5 lightweight shadow trackers.",
        "headline_result": "Adaptive Execution XL: +1.466350 BTC Feb 1 base (+2.363117 BTC sum4) and +10.286298 BTC base / +21.672447 BTC sum4 across the 26-day panel at 1s liquidity memory (fitted on 2023-01-30 alone).",
        "key_models": [
          {
            "label": "Tier XL (Incumbent)",
            "book_href": "./book.html#xl"
          },
          {
            "label": "Tier L (Fixed Margin)",
            "book_href": "./book.html#l"
          },
          {
            "label": "Tier M (Zero-Neural)",
            "book_href": "./book.html#m"
          },
          {
            "label": "Tier S (30 KB Linear)",
            "book_href": "./book.html#s"
          },
          {
            "label": "Online Selector v2",
            "book_href": "./book.html#selector-online"
          }
        ],
        "studio_link": "./index.html#studio",
        "api_link": "#api-AdaptiveMethodSelector"
      },
      {
        "id": "method-multiday-news",
        "number": "03",
        "badge": "Multi-Day & News Research",
        "title": "Multi-Day & News Models (Plus Honest Experimental Verdict)",
        "subtitle": "Multi-day order-book banks (LOB9 + DE-4), FiLM headline gating (N6), Bellman dynamic programming (MM96), and the 5-minute rolling router.",
        "plain_english": "Does reading crypto news headlines or training on weeks of history beat a sharp 1-day order-book model? We tested both honestly. Training pure order-book models on more historical days (LOB9 + DE-4) boosts performance when multi-day data is allowed. Adding news via Zero-Gate FiLM (N6) or 10-topic MM96 + Bellman dynamic programming works best as a cautious regime brake — never as a blind directional bet.",
        "how_it_works": [
          "LOB9 + DE-4 trains a 9-model limit order book (LOB) bank plus 4 scale-consistent differential-equation models across multiple historical days prior to the scored day.",
          "N6 Zero-Gate FiLM uses a learned scaling-and-shifting gate (FiLM) initialized to exactly zero so news headlines can only nudge the order-book signal if they genuinely improve fit.",
          "MM96 + Bellman DP tracks 10 domain news channels (macro, ETF, exchange outages, regulation) and feeds them into a step-by-step inventory planner (Bellman dynamic programming) that weighs waiting vs trading across two venues.",
          "The 5-Minute Rolling Router compares settled 5-minute outcomes of pure order-book vs news-augmented predictions using an outlier-resistant score (Huber loss) and turns news down automatically when headlines get noisy."
        ],
        "inputs": "Multi-day historical order-book tapes (strictly before the scored day) plus point-in-time (strictly timestamped, zero-lookahead) news headlines.",
        "when_to_use": "Use multi-day pure limit order book (LOB) models when your workflow allows historical multi-day training (labeled 'data up to 2023-01-30, not eligible' for the strict 1-day task). Use news only with regime-only gating (adjusting caution without guessing direction).",
        "tradeoffs": "Honest experimental verdict: across the 26-day panel, pure order-book models beat unconstrained directional news alpha, while regime-only news gating (dampening position size during noisy headlines) avoids blowups during quiet or headline-shock sessions.",
        "headline_result": "MultiDay_LOB9_Plus_HomogDE4_SV (data up to 2023-01-30, not 1-day task-eligible): +0.984818 BTC Feb 1 base (+13.401186 BTC L26 base / +24.515637 BTC L26 Sum4); MultiDay_MM96_HomogDE_DP_DV__recorded_asof: +18.276611 BTC L26 base / +30.117580 BTC L26 Sum4. News verdict: regime-only gating with 0.0 bp directional alpha cap prevents headline over-trading.",
        "key_models": [
          {
            "label": "LOB9 + DE-4",
            "book_href": "./book.html#lob9-de4"
          },
          {
            "label": "N6 Zero-Gate FiLM",
            "book_href": "./book.html#n6-sv"
          },
          {
            "label": "MM96 + Bellman DP",
            "book_href": "./book.html#mm96-de-dv"
          },
          {
            "label": "ResAttn Multimodal",
            "book_href": "./book.html#resattn-multi-dv"
          },
          {
            "label": "5-Min Rolling Router",
            "book_href": "./book.html#router"
          }
        ],
        "studio_link": "./index.html#studio",
        "api_link": "#api-TradingStrategy.from_regime"
      },
      {
        "id": "method-mood-rl",
        "number": "04",
        "badge": "Regime, Flow & RL Pillars",
        "title": "Market Mood, Order-Flow & Reinforcement Learning (v2.2)",
        "subtitle": "Four specialist pillars: MoodTrajectoryHJB, Order-Flow v2, Expectile-IQL distributional RL, and SCPI-QR-V2.",
        "plain_english": "Markets switch personality between calm range-bound hours and sudden panic bursts. These four v2.2 pillars specialize in reading the market's hidden mood and micro-flow: Order-Flow v2 tracks bursty trade waves where one trade triggers more trades (Hawkes intensity), MoodTrajectoryHJB uses an optimal threshold controller (HJB) to tighten caution when volatility jumps, and Expectile-IQL / SCPI-QR-V2 predict 64 profit percentiles from worst-case to best-case instead of a single average guess.",
        "how_it_works": [
          "Order-Flow v2 combines multi-scale trade-arrival bursts (Hawkes intensity), buy/sell-symmetric volatility normalization (OddRevIN), and RefillGuard (a short pause so you do not chase already-emptied quotes).",
          "MoodTrajectoryHJB runs a jump-penalized mood filter and solves an optimal threshold controller (Hamilton-Jacobi-Bellman, or HJB) that widens trading margins during sudden volatility spikes.",
          "Expectile-IQL updates a 24-variable running estimate of hidden market state (Kalman belief filter) and trains a 64-percentile critic so downside tail risk is visible on every tick.",
          "SCPI-QR-V2 re-checks whether to hold, trim, or reverse after a fill lands (two-stage recourse) and falls back to safe actions whenever live states lie outside training coverage."
        ],
        "inputs": "High-frequency order-book microstructure features, rolling trade arrival counts, and optional multimodal mood embeddings.",
        "when_to_use": "Use as standalone research models via AutoModel.from_config(...) or combine them as specialist analysts inside an AgentTeam to add regime and tail-risk awareness.",
        "tradeoffs": "Rich probabilistic risk diagnostics and graceful behavior under jump regimes, with slightly more configuration knobs than a closed-form linear ridge model.",
        "headline_result": "All four v2.2 pillars ship with exact ONNX opset-17 export parity, deterministic seeds, and full C++20 runtime compatibility.",
        "key_models": [
          {
            "label": "MoodTrajectoryHJB",
            "book_href": "./book.html#mood-hjb"
          },
          {
            "label": "Order-Flow v2 Pillar",
            "book_href": "./book.html#flow-pillar"
          },
          {
            "label": "Expectile-IQL RL",
            "book_href": "./book.html#iql"
          },
          {
            "label": "SCPI-QR-V2 RL",
            "book_href": "./book.html#scpi"
          }
        ],
        "studio_link": "./index.html#studio",
        "api_link": "#api-list_registered_models"
      },
      {
        "id": "method-multi-agent",
        "number": "05",
        "badge": "V3-V6 Multi-Agent Desk + MCP",
        "title": "Multi-Agent Trading Team (V3-V6 & MCP 2025-06-18)",
        "subtitle": "Specialist analysts, outlier-proof Catoni voting, causal drift/uncertainty gates, PIT news curator, hard safety shield, and sandboxed MCP tools.",
        "plain_english": "Think of a real trading desk with clear roles instead of one black box. Specialist agents read the order book, vote using an outlier-resistant average (Catoni M-estimator) that ignores rogue predictions, pass through causal uncertainty and drift checks, optionally consult a point-in-time news filter (timestamped so no future headlines leak), and ALWAYS finish at a hard safety shield that enforces the +/-$1M position cap and flattens everything before 23:50 UTC.",
        "how_it_works": [
          "Compose named TradingAgent specialists (each wrapping one or more registered models) and hand them to AgentTeam.",
          "Aggregate specialist forecasts over a shared workspace and message log (Blackboard / MessageBus) using outlier-resistant Catoni voting across 9 selectable workflows (minimal_flat through adaptive_state_machine_v6).",
          "In V6 adaptive mode, causal drift and distribution-free error bands (split-conformal uncertainty) gently shrink trade size when live volatility diverges from training, while the News Curator stays strictly regime-only (0.0 bp directional alpha cap).",
          "Attach LocalMCPToolBridge (Model Context Protocol 2025-06-18 JSON-RPC standard) to expose 8 read-only benchmark and safety inspection tools inside a strict allowlist sandbox.",
          "Every proposed order passes through the non-bypassable Safety Shield (+/-$1M inventory cap, participation limit, and 23:50 UTC end-of-day flatten)."
        ],
        "inputs": "Real or synthetic DayTapes / MarketDataset, specialist models, optional point-in-time headlines, and an ExecutionHarness risk budget.",
        "when_to_use": "Use when you want modular risk separation, transparent per-agent audit logs, optional MCP tool interoperability, or pluggable topologies benchmarked under identical execution rules.",
        "tradeoffs": "Maximum transparency, safety, and auditability across all 4 stress scenarios, with slightly higher orchestration overhead than calling a single linear model directly.",
        "headline_result": "V6 Adaptive Team preserves exact XL incumbent config parity while adding conformal uncertainty attenuation, PIT regime-only news curation, and 8 sandboxed MCP 2025-06-18 tools.",
        "key_models": [
          {
            "label": "Adaptive XL Core",
            "book_href": "./book.html#xl"
          },
          {
            "label": "Online Selector v2",
            "book_href": "./book.html#selector-online"
          },
          {
            "label": "ONNX & C++20 Runtime",
            "book_href": "./book.html#runtime"
          }
        ],
        "studio_link": "./index.html#agents",
        "api_link": "#api-AgentTeam"
      },
      {
        "id": "method-decisions-forecast",
        "number": "06",
        "badge": "Human-Friendly Outputs (v3.2.0)",
        "title": "Output Simplification & Next-Day Probabilistic Forecast",
        "subtitle": "Turning raw (N, 2, 2, 6) edge tensors into plain BUY/SELL/HOLD decisions and turning daily metrics into tomorrow's profit probabilities.",
        "plain_english": "Under the hood, order-book models output a 4-dimensional array of shape (N, 2, 2, 6): for every timestamp N, two sides (0=BUY and 1=SELL), two one-way network latencies (5 ms and 50 ms), and six immediate-or-cancel (IOC) limit-price tiers (0, 1, 2, 4, 8, and 16 ticks = $0 to $8 past the opposite best quote). Most users just want two practical answers: 'Should I BUY, SELL, or HOLD right now?' and 'What does tomorrow look like?' Calling .to_decisions() answers the first question cleanly, and forecast_next_day() answers the second with calibrated probabilities.",
        "how_it_works": [
          "ModelPrediction.to_decisions(scenario='base') scores every snapshot against live fees and latency, picking the single best BUY, SELL, or HOLD action, limit offset, and net expected profit in bp.",
          "ModelPrediction.to_compact_surface(max_k=2) trims the 6-tick grid to the touch-to-2-tick zone where 99%+ of fills occur, keeping touch accuracy exact (0.0 bp difference) with a smaller footprint.",
          "SessionResult.to_decisions(), BacktestReport.to_decisions(), AutodriveDayResult.to_decisions(), and AgentTeamRunReport.to_decisions() turn executed simulation logs into a unified trade-by-trade table reconciling to 0.0 BTC error.",
          "forecast_next_day('2023-02-01', headlines=...) outputs tomorrow's regime probabilities (calm / active / stress), probability of positive net BTC profit, and conservative (p10), median (p50), and optimistic (p90) ranges across all 4 scenarios."
        ],
        "inputs": "Any ModelPrediction, backtest/team result, or a date string / daily metrics dict (plus optional news headlines).",
        "when_to_use": "Always! Use .to_decisions() whenever displaying signals to humans or downstream order routers, and use forecast_next_day() for daily risk planning and regime-aware dashboards.",
        "tradeoffs": "Zero loss in execution fidelity — the underlying exact-replay simulator still uses the full surface whenever needed, while humans and apps get clean DataFrames, dictionaries, and summaries.",
        "headline_result": "Exact deterministic reconciliation: ExecutedDecisionStream sums match 50-digit exact decimal arithmetic (Decimal(50)) session net BTC to 0.0e+00 BTC, and forecast_next_day() covers all 27 audited panel days.",
        "key_models": [
          {
            "label": "Adaptive XL",
            "book_href": "./book.html#xl"
          },
          {
            "label": "Reference 9-Family",
            "book_href": "./book.html#ref9"
          }
        ],
        "studio_link": "./index.html#studio",
        "api_link": "#api-forecast_next_day"
      }
    ]
  },
  "api_reference": {
    "groups": [
      {
        "id": "data",
        "label": "Data & Splits",
        "short_label": "Data",
        "description": "Load exchange recordings, build training datasets, generate synthetic tapes, and split time series without peeking into the future.",
        "count": 7
      },
      {
        "id": "models",
        "label": "Models, Training & Tuning",
        "short_label": "Models",
        "description": "Discover all 34 registered models, instantiate or load checkpoints, fit/predict/evaluate/backtest, and run automated model selection.",
        "count": 11
      },
      {
        "id": "strategies",
        "label": "Strategies & Adaptive XL",
        "short_label": "Strategies",
        "description": "High-level ready-to-trade wrappers for published checkpoints, regime presets, Adaptive Execution XL bundles, and HuggingFace-style pipelines.",
        "count": 5
      },
      {
        "id": "decisions",
        "label": "Simple Decisions & Compact Outputs",
        "short_label": "Decisions",
        "description": "Convert raw (N, 2, 2, 6) edge tensors or simulation reports into clean BUY / SELL / HOLD action streams and compact edge surfaces.",
        "count": 7
      },
      {
        "id": "tables_plots",
        "label": "Next-Day Forecast, Methods Table & Charts",
        "short_label": "Tables & Plots",
        "description": "Forecast tomorrow's regime and BTC quantiles, query all 101 audited methods as a pandas DataFrame, and render publication-ready PnL charts.",
        "count": 8
      },
      {
        "id": "agents_mcp",
        "label": "Multi-Agent Teams & MCP",
        "short_label": "Agents & MCP",
        "description": "Build V3-V6 specialist trading teams with outlier-proof consensus, hard safety shields, and sandboxed MCP 2025-06-18 tool bridges.",
        "count": 7
      },
      {
        "id": "onnx_studio",
        "label": "ONNX, C++20, Studio & Packaging",
        "short_label": "ONNX & Studio",
        "description": "Export PyTorch models to ONNX opset-17, build the C++20 runtime, launch or export Olivie Studio, and package self-contained reviewer submission ZIPs.",
        "count": 6
      }
    ],
    "entries": [
      {
        "id": "api-read_task_day",
        "aliases": [],
        "group": "data",
        "name": "read_task_day",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "read_task_day(raw_dir, day, work_dir) -> DayTapes",
        "return_type": "DayTapes",
        "what_it_does": "Reads one day of raw BitMEX (and optional Deribit) compressed .txt.gz order-book and trade recordings from disk and packages them into a fast DayTapes object ready for modeling or backtesting.",
        "returns": "DayTapes object containing BitMEX/Deribit book snapshots, trades, timestamps (nanoseconds), and day metadata.",
        "params": [
          {
            "name": "raw_dir",
            "raw_name": "raw_dir",
            "default": "(required)",
            "type": "str | os.PathLike[str]",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Folder on disk containing the compressed .txt.gz exchange recording files for that date."
          },
          {
            "name": "day",
            "raw_name": "day",
            "default": "(required)",
            "type": "str",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Trading date string formatted as 'YYYYMMDD' (for example '20230201')."
          },
          {
            "name": "work_dir",
            "raw_name": "work_dir",
            "default": "(required)",
            "type": "str | os.PathLike[str]",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Scratch/cache directory where parsed binary arrays can be stored so repeat reads load in milliseconds."
          }
        ],
        "param_count": 3,
        "runnable": false,
        "requires_external_data": true,
        "example_code": "import tradingOlivie as to\n\ntapes = to.read_task_day(\n    raw_dir='./recordings',\n    day='20230201',\n    work_dir='./olivie_cache',\n)\nprint(tapes.day, len(tapes.venues[0].book_recv_ns))",
        "example_output": "20230201 86399  # (example shape with local BitMEX recording files)"
      },
      {
        "id": "api-fetch_task_recordings",
        "aliases": [],
        "group": "data",
        "name": "fetch_task_recordings",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "fetch_task_recordings(day, directory, base_url=None) -> Path",
        "return_type": "Path",
        "what_it_does": "Downloads the official compressed order-book and trade archive for a given trading day into a local folder so you can pass it directly to read_task_day().",
        "returns": "Path pointing to the local directory holding the downloaded day's .txt.gz files.",
        "params": [
          {
            "name": "day",
            "raw_name": "day",
            "default": "(required)",
            "type": "str",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Trading date string formatted as 'YYYYMMDD' (for example '20230130')."
          },
          {
            "name": "directory",
            "raw_name": "directory",
            "default": "(required)",
            "type": "str | Path",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Local destination folder where the downloaded files should be saved."
          },
          {
            "name": "base_url",
            "raw_name": "base_url",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom mirror URL (leave as None to use the configured default repository/mirror)."
          }
        ],
        "param_count": 3,
        "runnable": false,
        "requires_external_data": true,
        "example_code": "import tradingOlivie as to\n\nraw_dir = to.fetch_task_recordings('20230130', directory='./recordings')\nprint('Saved recordings to:', raw_dir)",
        "example_output": "Saved recordings to: ./recordings  # (requires network + archive URL)"
      },
      {
        "id": "api-MarketDataset.from_tapes",
        "aliases": [
          "api-marketdataset-from_tapes"
        ],
        "group": "data",
        "name": "MarketDataset.from_tapes",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "MarketDataset.from_tapes(tapes_list, include_labels=True, include_multimodal=True, mm_dim=40, news_domains=None, news_group=None, source_tiers=None, include_sec_filings=True, intraday_only_mm=False, sync_news_timeseries=True, headlines_by_day=None) -> MarketDataset",
        "return_type": "MarketDataset",
        "what_it_does": "Turns a list of DayTapes into a structured MarketDataset containing aligned order-book features, optional forward profit labels (for training), and optional point-in-time news/multimodal embeddings.",
        "returns": "MarketDataset with per-day DayFeatureBundles (ds[0].features), .days, .total_rows, and .subset_days().",
        "params": [
          {
            "name": "tapes_list",
            "raw_name": "tapes_list",
            "default": "(required)",
            "type": "Sequence[DayTapes] | DayTapes",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "List or sequence of one or more DayTapes objects (for example from read_task_day or generate_synthetic_market_dataset)."
          },
          {
            "name": "include_labels",
            "raw_name": "include_labels",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, computes ground-truth forward profit targets needed for training and evaluation. Set False for live inference."
          },
          {
            "name": "include_multimodal",
            "raw_name": "include_multimodal",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, builds the news/regime feature vector alongside order-book features."
          },
          {
            "name": "mm_dim",
            "raw_name": "mm_dim",
            "default": "40",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Size (number of columns) of the news/multimodal feature vector (default 40)."
          },
          {
            "name": "news_domains",
            "raw_name": "news_domains",
            "default": "None",
            "type": "Sequence[str] | str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional list of specific news categories to include (None uses all allowed categories)."
          },
          {
            "name": "news_group",
            "raw_name": "news_group",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional named preset of news categories (for example 'all_domains' or 'crypto_only')."
          },
          {
            "name": "source_tiers",
            "raw_name": "source_tiers",
            "default": "None",
            "type": "Sequence[int] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional allowlist of news publisher reliability tiers."
          },
          {
            "name": "include_sec_filings",
            "raw_name": "include_sec_filings",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, includes timestamped SEC (U.S. regulatory) filing events in the news channel."
          },
          {
            "name": "intraday_only_mm",
            "raw_name": "intraday_only_mm",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, resets news memory at midnight UTC each day so only same-day headlines contribute."
          },
          {
            "name": "sync_news_timeseries",
            "raw_name": "sync_news_timeseries",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, aligns news features strictly onto each order-book snapshot timestamp so no future headlines leak."
          },
          {
            "name": "headlines_by_day",
            "raw_name": "headlines_by_day",
            "default": "None",
            "type": "Mapping[str, Sequence[dict[str, Any]]] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional dictionary mapping day strings ('YYYYMMDD') to custom timestamped headline lists."
          }
        ],
        "param_count": 11,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\n_, tapes_map = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=180, seed=7)\nds = to.MarketDataset.from_tapes([tapes_map['20230130']], include_labels=True, include_multimodal=True)\nprint('days:', ds.days, 'total_rows:', ds.total_rows, 'features:', ds[0].features.shape)",
        "example_output": "days: ('20230130',) total_rows: 176 features: (176, 96)"
      },
      {
        "id": "api-extract_news",
        "aliases": [],
        "group": "data",
        "name": "extract_news",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "extract_news(days='2023-02-01', sources=None, fetch_live=False, include_archive=True, domains=None, max_tier=4, causal_only=False, top=None) -> NewsExtractionReport",
        "return_type": "NewsExtractionReport",
        "what_it_does": "Extracts point-in-time financial, macro, regulatory, and crypto news for one or more trading days, enforces strict causal receipt clocks (excluding post-23:50 UTC articles), ranks the most valuable institutional links on a transparent 0-100 score, and exports headlines ready for multimodal LOB+News datasets and next-day forecasting.",
        "returns": "NewsExtractionReport with ranked .links (ValuableNewsLink with clickable https:// URLs), .top_links(), .to_dataframe(), .to_headlines_by_day(), .to_records(), .encode_for_tape(), and .summary().",
        "params": [
          {
            "name": "days",
            "raw_name": "days",
            "default": "'2023-02-01'",
            "type": "str | DayTapes | Mapping[str, Any] | Sequence[str | DayTapes | Mapping[str, Any]]",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Single date string ('2023-02-01' or '20230201'), DayTapes object, clock-window dict, or a sequence of days to analyze chronologically."
          },
          {
            "name": "sources",
            "raw_name": "sources",
            "default": "None",
            "type": "str | Path | Mapping[str, Any] | Sequence[Mapping[str, Any] | str] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom news input: a local file path (.jsonl, .json, .csv, .xml RSS/Atom, or 'URL | Title' text), a raw text string, a single headline dict, or a Python list of headline dicts/strings."
          },
          {
            "name": "fetch_live",
            "raw_name": "fetch_live",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, polls official Federal Reserve, SEC, and CoinDesk RSS feeds with a short timeout and falls back cleanly offline. Keep False (default) for deterministic offline runs."
          },
          {
            "name": "include_archive",
            "raw_name": "include_archive",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, includes Olivie's bundled curated historical institutional news archive for matching sessions. Set False to score strictly on custom sources."
          },
          {
            "name": "domains",
            "raw_name": "domains",
            "default": "None",
            "type": "Sequence[str] | str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional domain or category filter (for example 'central_banks' or ['central_banks', 'sec/etf']) to keep only matching catalysts."
          },
          {
            "name": "max_tier",
            "raw_name": "max_tier",
            "default": "4",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Highest publisher credibility tier to keep (1 = official/wire only, 2 = specialist desk, up to 4 = all sources)."
          },
          {
            "name": "causal_only",
            "raw_name": "causal_only",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, removes post-close excluded articles (arriving after the 23:50 UTC cutoff) from report.links."
          },
          {
            "name": "top",
            "raw_name": "top",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional cap on how many top-ranked links to retain in report.links (None keeps all matching links)."
          }
        ],
        "param_count": 8,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nnews = to.extract_news('2023-02-01', max_tier=2)\ntop3 = news.top_links(3)\ndf = news.to_dataframe(top=3)\nprint(f'days={news.days} causal={news.n_causal} excluded={news.n_excluded_post_close}')\nprint(f'top1={top3[0].value_score:.1f}/100 T{top3[0].credibility_tier} {top3[0].publisher} | {top3[0].url}')\nprint('df_cols:', list(df.columns[:6]))",
        "example_output": "days=('2023-02-01',) causal=4 excluded=1\ntop1=94.9/100 T1 Federal Reserve Board | https://www.federalreserve.gov/newsevents/pressreleases/monetary20230201a.htm\ndf_cols: ['rank', 'value_score', 'tier', 'day', 'causal_status', 'category']"
      },
      {
        "id": "api-generate_synthetic_market_dataset",
        "aliases": [],
        "group": "data",
        "name": "generate_synthetic_market_dataset",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "generate_synthetic_market_dataset(days=('20230130',), n_snapshots=800, seed=42, include_multimodal=True, mm_dim=40, news_domains=None, news_group=None, intraday_only_mm=False, sync_news_timeseries=True) -> tuple[MarketDataset, dict[str, DayTapes]]",
        "return_type": "tuple[MarketDataset, dict[str, DayTapes]]",
        "what_it_does": "Generates realistic synthetic BitMEX + Deribit order books, trades, and optional news embeddings in memory — ideal for instant tutorials, unit tests, and prototyping with zero external data files.",
        "returns": "Tuple (MarketDataset, dict[day_str, DayTapes]) ready for fit(), predict(), backtest(), and AgentTeam.run().",
        "params": [
          {
            "name": "days",
            "raw_name": "days",
            "default": "('20230130',)",
            "type": "Sequence[str]",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Tuple of synthetic date strings to generate (default ('20230130',))."
          },
          {
            "name": "n_snapshots",
            "raw_name": "n_snapshots",
            "default": "800",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Number of order-book snapshots per synthetic day (default 800; use 180-360 for rapid tests)."
          },
          {
            "name": "seed",
            "raw_name": "seed",
            "default": "42",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Random seed so the generated synthetic market is identical on every run."
          },
          {
            "name": "include_multimodal",
            "raw_name": "include_multimodal",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, attaches synthetic multimodal news features alongside order-book features."
          },
          {
            "name": "mm_dim",
            "raw_name": "mm_dim",
            "default": "40",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Size (number of columns) of the synthetic news/multimodal feature vector (default 40)."
          },
          {
            "name": "news_domains",
            "raw_name": "news_domains",
            "default": "None",
            "type": "Sequence[str] | str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional subset of news domains to simulate."
          },
          {
            "name": "news_group",
            "raw_name": "news_group",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional named group of simulated news domains."
          },
          {
            "name": "intraday_only_mm",
            "raw_name": "intraday_only_mm",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, keeps simulated news features strictly intraday."
          },
          {
            "name": "sync_news_timeseries",
            "raw_name": "sync_news_timeseries",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, synchronizes simulated news features to each snapshot's timestamp."
          }
        ],
        "param_count": 9,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, tapes = to.generate_synthetic_market_dataset(days=('20230130', '20230201'), n_snapshots=160, seed=42)\nprint('days:', sorted(tapes.keys()), 'total_rows:', ds.total_rows)",
        "example_output": "days: ['20230130', '20230201'] total_rows: 312"
      },
      {
        "id": "api-PurgedHoldoutSplit",
        "aliases": [
          "api-purgedholdoutsplit"
        ],
        "group": "data",
        "name": "PurgedHoldoutSplit",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "PurgedHoldoutSplit(val_fraction=0.25, embargo_s=450.0, max_train_window_s=None, allow_sub450_embargo=False) -> None",
        "return_type": "None",
        "what_it_does": "Splits a time-ordered dataset into an earlier training block and a later validation block, automatically carving out a 450-second safety gap (embargo) between them so 5-minute profit labels cannot overlap.",
        "returns": "Splitter object whose .split(dataset) yields (train_indices, val_indices).",
        "params": [
          {
            "name": "val_fraction",
            "raw_name": "val_fraction",
            "default": "0.25",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Share of the timeline reserved at the end for validation (default 0.25 = final 25%)."
          },
          {
            "name": "embargo_s",
            "raw_name": "embargo_s",
            "default": "450.0",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Safety gap in seconds removed between train and validation slices (default 450.0 s = 7.5 min) so nearby order-book events and 5-minute labels cannot leak."
          },
          {
            "name": "max_train_window_s",
            "raw_name": "max_train_window_s",
            "default": "None",
            "type": "float | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional cap in seconds on how far back the training window looks (None uses all earlier data)."
          },
          {
            "name": "allow_sub450_embargo",
            "raw_name": "allow_sub450_embargo",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Safety guard preventing tiny embargoes below 450s; set True only on ultra-short synthetic test snippets."
          }
        ],
        "param_count": 4,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=240, seed=7)\nsplitter = to.PurgedHoldoutSplit(val_fraction=0.25, embargo_s=450.0)\ntrain_idx, val_idx = next(splitter.split(ds[0]))\nprint('train:', len(train_idx), 'val:', len(val_idx), 'overlap:', len(set(train_idx) & set(val_idx)))",
        "example_output": "train: 158 val: 59 overlap: 0"
      },
      {
        "id": "api-PurgedWalkForwardSplit",
        "aliases": [
          "api-purgedwalkforwardsplit"
        ],
        "group": "data",
        "name": "PurgedWalkForwardSplit",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "PurgedWalkForwardSplit(n_splits=4, min_train_fraction=0.34, embargo_s=450.0, max_train_window_s=None, allow_sub450_embargo=False) -> None",
        "return_type": "None",
        "what_it_does": "Creates multiple expanding chronological train/validation folds, each separated by a purged embargo gap so you can measure stability across the whole session without peeking forward.",
        "returns": "Splitter object whose .split(dataset) yields n_splits sequential (train_indices, val_indices) folds.",
        "params": [
          {
            "name": "n_splits",
            "raw_name": "n_splits",
            "default": "4",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Number of expanding chronological folds to produce (default 4)."
          },
          {
            "name": "min_train_fraction",
            "raw_name": "min_train_fraction",
            "default": "0.34",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Minimum fraction of the timeline required in the first training fold (default 0.34)."
          },
          {
            "name": "embargo_s",
            "raw_name": "embargo_s",
            "default": "450.0",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Safety gap in seconds dropped between each fold's train and validation slice (default 450.0 s = 7.5 min) so nearby order-book events cannot leak."
          },
          {
            "name": "max_train_window_s",
            "raw_name": "max_train_window_s",
            "default": "None",
            "type": "float | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional rolling maximum width in seconds for training windows (None = expanding from start)."
          },
          {
            "name": "allow_sub450_embargo",
            "raw_name": "allow_sub450_embargo",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Safety override flag; keep False in research runs so 300s labels cannot overlap."
          }
        ],
        "param_count": 5,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=320, seed=7)\nwf = to.PurgedWalkForwardSplit(n_splits=3, embargo_s=450.0)\nfolds = [(len(tr), len(va)) for tr, va in wf.split(ds[0])]\nprint('fold sizes (train, val):', folds)",
        "example_output": "fold sizes (train, val): [(104, 69), (161, 69), (211, 70)]"
      },
      {
        "id": "api-list_registered_models",
        "aliases": [],
        "group": "models",
        "name": "list_registered_models",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "list_registered_models() -> list[dict[str, str]]",
        "return_type": "list[dict[str, str]]",
        "what_it_does": "Lists all 34 built-in model architectures registered in tradingOlivie (linear, differential-equation, tree, neural, multimodal, order-flow, mood, and RL families) with their names and descriptions.",
        "returns": "List of dictionaries, each containing 'model_type' and metadata for one registered architecture.",
        "params": [],
        "param_count": 0,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nmodels = to.list_registered_models()\nprint('registered >= 34:', len(models) >= 34)\nprint('first 5:', [m['model_type'] for m in models[:5]])",
        "example_output": "registered >= 34: True\nfirst 5: ['adi_prony', 'uddo_physres', 'fokker_planck_km', 'mori_zwanzig', 'griffin_fdt']"
      },
      {
        "id": "api-AutoConfig.for_model",
        "aliases": [
          "api-autoconfig-for_model"
        ],
        "group": "models",
        "name": "AutoConfig.for_model",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "AutoConfig.for_model(model_type, **kwargs) -> OliviePreTrainedConfig",
        "return_type": "OliviePreTrainedConfig",
        "what_it_does": "Creates the configuration object for any of the 34 registered model types by name, letting you override hyperparameters cleanly (just like HuggingFace Transformers).",
        "returns": "OliviePreTrainedConfig subclass ready to pass into AutoModel.from_config(cfg).",
        "params": [
          {
            "name": "model_type",
            "raw_name": "model_type",
            "default": "(required)",
            "type": "str",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Registered model identifier string (for example 'ridge_langevin', 'kramers_langevin_de', or 'z2_bagged_tree')."
          },
          {
            "name": "**kwargs",
            "raw_name": "kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional model-specific hyperparameter overrides (such as alpha, hidden_dim, or seed)."
          }
        ],
        "param_count": 2,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\ncfg = to.AutoConfig.for_model('ridge_langevin')\nprint('model_type:', cfg.model_type, 'class:', type(cfg).__name__)",
        "example_output": "model_type: ridge_langevin class: RidgeLangevinConfig"
      },
      {
        "id": "api-AutoModel.from_config",
        "aliases": [
          "api-automodel-from_config"
        ],
        "group": "models",
        "name": "AutoModel.from_config",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "AutoModel.from_config(config, **kwargs) -> OliviePreTrainedModel",
        "return_type": "OliviePreTrainedModel",
        "what_it_does": "Instantiates a fresh, untrained trading model from an OliviePreTrainedConfig object so you can train it on your own dataset with .fit().",
        "returns": "OliviePreTrainedModel instance ready for .fit(), .predict(), .evaluate(), and .backtest().",
        "params": [
          {
            "name": "config",
            "raw_name": "config",
            "default": "(required)",
            "type": "OliviePreTrainedConfig",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Configuration object created by AutoConfig.for_model(...) or a specific *Config class."
          },
          {
            "name": "**kwargs",
            "raw_name": "kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional extra constructor arguments forwarded to the model class (for example device='cpu')."
          }
        ],
        "param_count": 2,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\ncfg = to.AutoConfig.for_model('ridge_langevin')\nmodel = to.AutoModel.from_config(cfg)\nprint('built:', type(model).__name__)",
        "example_output": "built: RidgeLangevinModel"
      },
      {
        "id": "api-AutoModel.from_pretrained",
        "aliases": [
          "api-automodel-from_pretrained"
        ],
        "group": "models",
        "name": "AutoModel.from_pretrained",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "AutoModel.from_pretrained(pretrained_model_name_or_path, config=None, device='cpu', **kwargs) -> OliviePreTrainedModel",
        "return_type": "OliviePreTrainedModel",
        "what_it_does": "Loads a saved model checkpoint from a local folder (safetensors + JSON config, zero pickle) or a named built-in preset so you can predict immediately.",
        "returns": "Loaded OliviePreTrainedModel instance with weights restored.",
        "params": [
          {
            "name": "pretrained_model_name_or_path",
            "raw_name": "pretrained_model_name_or_path",
            "default": "(required)",
            "type": "str | Path",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Local checkpoint directory created by .save_pretrained(...) or a built-in preset name."
          },
          {
            "name": "config",
            "raw_name": "config",
            "default": "None",
            "type": "OliviePreTrainedConfig | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional explicit config override (leave None to read config.json from the checkpoint)."
          },
          {
            "name": "device",
            "raw_name": "device",
            "default": "'cpu'",
            "type": "str | int | torch.device",
            "required": false,
            "kind": "keyword_only",
            "description": "Device to load weights onto ('cpu', 'cuda', or 'mps')."
          },
          {
            "name": "**kwargs",
            "raw_name": "kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional extra loader arguments forwarded to the model class."
          }
        ],
        "param_count": 4,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tempfile, tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=180, seed=7)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\nwith tempfile.TemporaryDirectory() as tmp:\n    model.save_pretrained(tmp)\n    reloaded = to.AutoModel.from_pretrained(tmp, device='cpu')\n    print('reloaded:', type(reloaded).__name__, 'edge shape:', reloaded.predict(ds).edge_bp.shape)",
        "example_output": "reloaded: RidgeLangevinModel edge shape: (176, 2, 2, 6)"
      },
      {
        "id": "api-OliviePreTrainedModel.fit",
        "aliases": [
          "api-oliviepretrainedmodel-fit"
        ],
        "group": "models",
        "name": "OliviePreTrainedModel.fit",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "OliviePreTrainedModel.fit(data, eval_data=None, regime='oneday', epochs=None, batch_size=None, learning_rate=None, report_to='none', project_name='trading-olivie', run_name=None, calibrate=True, **kwargs) -> Self",
        "return_type": "Self",
        "what_it_does": "Trains a model on labeled market snapshots and (by default) fits its causal probability/scale calibrator so predicted basis-point edges are properly scaled before trading.",
        "returns": "The fitted model itself (self), enabling clean one-line chaining like model.fit(ds).predict(test_ds).",
        "params": [
          {
            "name": "data",
            "raw_name": "data",
            "default": "(required)",
            "type": "Any",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Training MarketDataset (with labels included) or sequence of DayTapes."
          },
          {
            "name": "eval_data",
            "raw_name": "eval_data",
            "default": "None",
            "type": "Any",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional separate validation MarketDataset used to monitor validation loss during training."
          },
          {
            "name": "regime",
            "raw_name": "regime",
            "default": "'oneday'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Training regime tag ('oneday' or 'multiday') controlling default calibration and feature settings."
          },
          {
            "name": "epochs",
            "raw_name": "epochs",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional number of training passes for neural models (None uses the model's recommended default)."
          },
          {
            "name": "batch_size",
            "raw_name": "batch_size",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional mini-batch size for neural training (None uses the model's default)."
          },
          {
            "name": "learning_rate",
            "raw_name": "learning_rate",
            "default": "None",
            "type": "float | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional optimizer learning rate override for gradient-trained models."
          },
          {
            "name": "report_to",
            "raw_name": "report_to",
            "default": "'none'",
            "type": "str | Sequence[str]",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional experiment tracker ('none' disables external logging)."
          },
          {
            "name": "project_name",
            "raw_name": "project_name",
            "default": "'trading-olivie'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Experiment project label used only when report_to is enabled."
          },
          {
            "name": "run_name",
            "raw_name": "run_name",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional human-readable run name for logging."
          },
          {
            "name": "calibrate",
            "raw_name": "calibrate",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (recommended), fits the post-prediction calibrator on the training data."
          },
          {
            "name": "**kwargs",
            "raw_name": "kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional model-specific training overrides."
          }
        ],
        "param_count": 11,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=200, seed=11)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin'))\nmodel.fit(ds, regime='oneday', calibrate=True)\nprint('fitted:', type(model).__name__, 'edge shape:', model.predict(ds).edge_bp.shape)",
        "example_output": "fitted: RidgeLangevinModel edge shape: (196, 2, 2, 6)"
      },
      {
        "id": "api-OliviePreTrainedModel.predict",
        "aliases": [
          "api-oliviepretrainedmodel-predict"
        ],
        "group": "models",
        "name": "OliviePreTrainedModel.predict",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "OliviePreTrainedModel.predict(inputs=None, calibrate=True, fee_bp=0.5, batch_size=8192, return_dict=True, **kwargs) -> ModelPrediction | np.ndarray",
        "return_type": "ModelPrediction | np.ndarray",
        "what_it_does": "Runs inference on a MarketDataset or DayTapes and returns predicted profit edges (in bp) across buy/sell sides, 5 ms / 50 ms one-way latencies, and six limit-price tick offsets — ready for .to_decisions().",
        "returns": "ModelPrediction object (when return_dict=True) containing .edge_bp of shape (N, 2, 2, 6), or raw NumPy array if return_dict=False.",
        "params": [
          {
            "name": "inputs",
            "raw_name": "inputs",
            "default": "None",
            "type": "Any",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "MarketDataset, DayTapes, or raw feature array to score."
          },
          {
            "name": "calibrate",
            "raw_name": "calibrate",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, applies the model's fitted calibrator so edge numbers are properly scaled in basis points."
          },
          {
            "name": "fee_bp",
            "raw_name": "fee_bp",
            "default": "0.5",
            "type": "float",
            "required": false,
            "kind": "keyword_only",
            "description": "Reference trading fee in basis points used to compute quick diagnostic tradeability flags."
          },
          {
            "name": "batch_size",
            "raw_name": "batch_size",
            "default": "8192",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Number of snapshots processed per inference chunk (default 8192 keeps memory low)."
          },
          {
            "name": "return_dict",
            "raw_name": "return_dict",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), returns a rich ModelPrediction with .to_decisions(); if False, returns a plain NumPy ndarray."
          },
          {
            "name": "**kwargs",
            "raw_name": "kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional model-specific inference options."
          }
        ],
        "param_count": 6,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=180, seed=11)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\npred = model.predict(ds)\nprint('edge_bp shape:', pred.edge_bp.shape, 'first action:', pred.to_decisions(scenario='base').label[0])",
        "example_output": "edge_bp shape: (176, 2, 2, 6) first action: HOLD"
      },
      {
        "id": "api-OliviePreTrainedModel.evaluate",
        "aliases": [
          "api-oliviepretrainedmodel-evaluate"
        ],
        "group": "models",
        "name": "OliviePreTrainedModel.evaluate",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "OliviePreTrainedModel.evaluate(data, regime='oneday', batch_size=8192, processor=None) -> dict[str, float]",
        "return_type": "dict[str, float]",
        "what_it_does": "Computes predictive accuracy metrics (such as mean squared error, rank correlation / IC, and directional accuracy) comparing a fitted model's forecasts against labeled ground-truth edges.",
        "returns": "Dictionary mapping metric names (e.g. mse, ic, directional_accuracy) to float values.",
        "params": [
          {
            "name": "data",
            "raw_name": "data",
            "default": "(required)",
            "type": "Any",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Labeled MarketDataset to evaluate on."
          },
          {
            "name": "regime",
            "raw_name": "regime",
            "default": "'oneday'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Evaluation regime label ('oneday' or 'multiday')."
          },
          {
            "name": "batch_size",
            "raw_name": "batch_size",
            "default": "8192",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Batch size for batched scoring (default 8192)."
          },
          {
            "name": "processor",
            "raw_name": "processor",
            "default": "None",
            "type": "Any | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom feature processor (None uses the model's own fitted processor)."
          }
        ],
        "param_count": 4,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=200, seed=11)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\nmetrics = model.evaluate(ds)\nprint('metrics:', len(metrics), 'mse:', round(float(metrics['mse']), 4), 'n_samples:', int(metrics['n_samples']))",
        "example_output": "metrics: 7 mse: 0.1941 n_samples: 196"
      },
      {
        "id": "api-OliviePreTrainedModel.backtest",
        "aliases": [
          "api-oliviepretrainedmodel-backtest"
        ],
        "group": "models",
        "name": "OliviePreTrainedModel.backtest",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "OliviePreTrainedModel.backtest(tapes_or_days=None, controller='auto', scenarios=('base', 'higher_fees', 'longer_delay', 'combined_stress'), clock_mode='exchange', enable_deribit=None, **kwargs) -> BacktestReport",
        "return_type": "BacktestReport",
        "what_it_does": "Replays a fitted model through the exact-replay exchange simulator across fee and latency scenarios (enforcing +/-$1M inventory cap, liquidity memory, and end-of-day flattening).",
        "returns": "BacktestReport containing per-scenario SessionResults, net BTC PnL, fill counts, and .to_decisions().",
        "params": [
          {
            "name": "tapes_or_days",
            "raw_name": "tapes_or_days",
            "default": "None",
            "type": "Any",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "DayTapes object, list of DayTapes, or dict mapping day strings to DayTapes."
          },
          {
            "name": "controller",
            "raw_name": "controller",
            "default": "'auto'",
            "type": "Any",
            "required": false,
            "kind": "keyword_only",
            "description": "Execution controller preset ('auto' picks the matching default controller for the model)."
          },
          {
            "name": "scenarios",
            "raw_name": "scenarios",
            "default": "('base', 'higher_fees', 'longer_delay', 'combined_stress')",
            "type": "Sequence[str]",
            "required": false,
            "kind": "keyword_only",
            "description": "Tuple of fee/latency stress scenarios to replay (default: base, higher_fees, longer_delay, combined_stress)."
          },
          {
            "name": "clock_mode",
            "raw_name": "clock_mode",
            "default": "'exchange'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Timestamp clock used for order arrivals ('exchange' is the official strict audit clock)."
          },
          {
            "name": "enable_deribit",
            "raw_name": "enable_deribit",
            "default": "None",
            "type": "bool | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Whether to allow Deribit secondary-venue fills (None auto-detects from tapes)."
          },
          {
            "name": "**kwargs",
            "raw_name": "kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional simulator overrides (such as memory_s or initial_cash)."
          }
        ],
        "param_count": 6,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, tapes = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=200, seed=11)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\nreport = model.backtest(tapes, scenarios=('base',))\nprint('scenarios:', sorted(report.scenarios.keys()), 'orders:', report.to_decisions('base').summary()['n_orders'])",
        "example_output": "scenarios: ['base'] orders: 237"
      },
      {
        "id": "api-select_finetune_predict",
        "aliases": [],
        "group": "models",
        "name": "select_finetune_predict",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "select_finetune_predict(train, adapt, test, candidates=None, criterion='worst_fold', folds=4, epochs=1, learning_rate=0.0002, device='cpu', seed=7) -> ModelPrediction",
        "return_type": "ModelPrediction",
        "what_it_does": "One-call helper that screens candidate models on purged folds, lightly fine-tunes the winner on an adaptation split, and returns calibrated predictions on your test set.",
        "returns": "ModelPrediction produced by the selected and fine-tuned winner.",
        "params": [
          {
            "name": "train",
            "raw_name": "train",
            "default": "(required)",
            "type": "MarketDataset | DayFeatureBundle",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Initial historical training MarketDataset."
          },
          {
            "name": "adapt",
            "raw_name": "adapt",
            "default": "(required)",
            "type": "MarketDataset | DayFeatureBundle",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Recent labeled MarketDataset used to pick the best candidate and lightly fine-tune it."
          },
          {
            "name": "test",
            "raw_name": "test",
            "default": "(required)",
            "type": "MarketDataset | DayFeatureBundle",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Target MarketDataset to generate predictions for (labels not used)."
          },
          {
            "name": "candidates",
            "raw_name": "candidates",
            "default": "None",
            "type": "Mapping[str, OliviePreTrainedConfig] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional dict mapping candidate names to OliviePreTrainedConfig objects (None uses the default fast pool)."
          },
          {
            "name": "criterion",
            "raw_name": "criterion",
            "default": "'worst_fold'",
            "type": "Literal['worst_fold', 'mean']",
            "required": false,
            "kind": "keyword_only",
            "description": "Ranking rule for picking the winner ('worst_fold' favors consistent stability across folds)."
          },
          {
            "name": "folds",
            "raw_name": "folds",
            "default": "4",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Number of purged validation folds used to compare candidates (default 4)."
          },
          {
            "name": "epochs",
            "raw_name": "epochs",
            "default": "1",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Number of gentle fine-tuning epochs on the adaptation set (default 1 prevents overfitting)."
          },
          {
            "name": "learning_rate",
            "raw_name": "learning_rate",
            "default": "0.0002",
            "type": "float",
            "required": false,
            "kind": "keyword_only",
            "description": "Small learning rate used during fine-tuning (default 0.0002)."
          },
          {
            "name": "device",
            "raw_name": "device",
            "default": "'cpu'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Compute device ('cpu', 'cuda', or 'mps')."
          },
          {
            "name": "seed",
            "raw_name": "seed",
            "default": "7",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Random seed for deterministic selection and fine-tuning."
          }
        ],
        "param_count": 10,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(\n    days=('20230128', '20230129', '20230130'), n_snapshots=160, seed=7\n)\ncommon = dict(in_dim=ds.in_dim, preset=ds[0].preset)\npred = to.select_finetune_predict(\n    ds.subset_days(['20230128']),\n    ds.subset_days(['20230129']),\n    ds.subset_days(['20230130']),\n    candidates={\n        'ridge': to.AutoConfig.for_model('ridge_langevin', **common),\n        'kramers': to.AutoConfig.for_model('kramers_langevin_de', **common),\n    },\n    folds=2, epochs=1, seed=7,\n)\nprint('selected edge shape:', pred.edge_bp.shape)",
        "example_output": "selected edge shape: (156, 2, 2, 6)"
      },
      {
        "id": "api-AdaptiveMethodSelector",
        "aliases": [
          "api-adaptivemethodselector"
        ],
        "group": "models",
        "name": "AdaptiveMethodSelector",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "AdaptiveMethodSelector(config=None, calibrator_kwargs=None, base_controller=None, processor=None, **overrides) -> None",
        "return_type": "None",
        "what_it_does": "Full automated model-selection and ensemble-weighting engine: runs purged cross-validation, Model Confidence Sets (MCS), correlation clustering, and empirical-Bayes shrinkage to build a robust weighted blend without peeking at test days.",
        "returns": "AdaptiveMethodSelector instance; call .fit(train_dataset) to produce a fitted ensemble selector.",
        "params": [
          {
            "name": "config",
            "raw_name": "config",
            "default": "None",
            "type": "SelectorConfig | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional SelectorConfig controlling the candidate pool, CV folds, MCS alpha, and shrinkage."
          },
          {
            "name": "calibrator_kwargs",
            "raw_name": "calibrator_kwargs",
            "default": "None",
            "type": "Mapping[str, Any] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional dictionary of settings forwarded to the internal edge calibrator."
          },
          {
            "name": "base_controller",
            "raw_name": "base_controller",
            "default": "None",
            "type": "PreTrainedController | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional execution controller instance used when tuning controller margins."
          },
          {
            "name": "processor",
            "raw_name": "processor",
            "default": "None",
            "type": "Any | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional shared feature processor applied across all candidate models."
          },
          {
            "name": "**overrides",
            "raw_name": "overrides",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional keyword overrides applied directly on top of SelectorConfig fields (for example seed=7)."
          }
        ],
        "param_count": 5,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\ncfg = to.SelectorConfig(catalog='fast_3', n_splits=2, allow_sub450_embargo=True, embargo_s=60.0, seed=7)\nselector = to.AdaptiveMethodSelector(config=cfg)\nprint('selector catalog:', selector.config.catalog, 'mode:', selector.config.selection_mode)",
        "example_output": "selector catalog: fast_3 mode: scenario_mcs_cluster"
      },
      {
        "id": "api-SelectorConfig",
        "aliases": [
          "api-selectorconfig"
        ],
        "group": "models",
        "name": "SelectorConfig",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "SelectorConfig(catalog='champion_10', include_param_grid=True, max_configs_per_method=3, cv='purged_kfold', n_splits=6, embargo_s=450.0, allow_sub450_embargo=False, search_strategy='halving', halving_factor=3, rung0_splits=2, rung0_step_fraction=0.35, min_survivors=6, preserve_pillar_diversity=True, selection_mode='scenario_mcs_cluster', mcs_alpha=0.2, mcs_subblocks=12, mcs_n_boot=1000, cluster_threshold=0.95, cluster_max_factor=1.25, eb_shrink=0.45, paired_eb=True, max_weight_multiple=2.0, hurdle_loss_weight=0.5, ic_loss_weight=0.3, hurdle_offset_lowfee_bp=0.5, hurdle_offset_highfee_bp=0.35, recency_halflife_hours=None, adaptive_recency=True, enable_output_clip=True, output_clip_tail_q=0.001, enable_domain_gate=False, recalibration_mode='none', recal_prior_share=0.5, recal_highfee_prior_share=0.15, recal_tail_slope=0.75, recal_linear_blend=0.25, recal_margin_shift_bp=None, tune_controller_margins=False, controller_margin_shifts_bp=(-0.25, 0.0, 0.25, 0.5), n_inner_bags=1, device='cpu', seed=42) -> None",
        "return_type": "None",
        "what_it_does": "Complete configuration dataclass for AdaptiveMethodSelector — controls the candidate pool, purged cross-validation embargo, successive halving, Model Confidence Set screening, clustering, and causal online recalibration.",
        "returns": "SelectorConfig dataclass instance ready for AdaptiveMethodSelector(config=...).",
        "params": [
          {
            "name": "catalog",
            "raw_name": "catalog",
            "default": "'champion_10'",
            "type": "str | tuple[str, ...]",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Named preset pool of candidate models to test (for example 'champion_10' for the core 10-family benchmark pool)."
          },
          {
            "name": "include_param_grid",
            "raw_name": "include_param_grid",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, also tests small hyperparameter variations for each model instead of only its default settings."
          },
          {
            "name": "max_configs_per_method",
            "raw_name": "max_configs_per_method",
            "default": "3",
            "type": "int | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Maximum number of hyperparameter configurations kept per model family so search stays fast and balanced."
          },
          {
            "name": "cv",
            "raw_name": "cv",
            "default": "'purged_kfold'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Time-ordered cross-validation rule used during selection ('purged_kfold' inserts a safety gap between train and validation slices)."
          },
          {
            "name": "n_splits",
            "raw_name": "n_splits",
            "default": "6",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Number of time-ordered held-out validation folds used to measure stability across the session."
          },
          {
            "name": "embargo_s",
            "raw_name": "embargo_s",
            "default": "450.0",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Safety gap in seconds dropped between train and validation slices (450 s = 7.5 min) so nearby order-book events and 5-minute profit labels cannot leak."
          },
          {
            "name": "allow_sub450_embargo",
            "raw_name": "allow_sub450_embargo",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Safety override flag. Keep False in real studies; set True only in tiny unit tests with very short synthetic tapes."
          },
          {
            "name": "search_strategy",
            "raw_name": "search_strategy",
            "default": "'halving'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "How weak candidates are eliminated early ('halving' drops lower-scoring models on smaller subsets first to save compute)."
          },
          {
            "name": "halving_factor",
            "raw_name": "halving_factor",
            "default": "3",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Keep ratio at each screening round (3 keeps the top one-third of candidates each round)."
          },
          {
            "name": "rung0_splits",
            "raw_name": "rung0_splits",
            "default": "2",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Number of quick initial folds scored in the first screening round."
          },
          {
            "name": "rung0_step_fraction",
            "raw_name": "rung0_step_fraction",
            "default": "0.35",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Fraction of training steps used in the first screening round to quickly eliminate weak models."
          },
          {
            "name": "min_survivors",
            "raw_name": "min_survivors",
            "default": "6",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Minimum number of models kept alive after screening so the final blend stays diverse."
          },
          {
            "name": "preserve_pillar_diversity",
            "raw_name": "preserve_pillar_diversity",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, keeps at least one representative from each model family (linear, tree, neural, physics equations) when pruning."
          },
          {
            "name": "selection_mode",
            "raw_name": "selection_mode",
            "default": "'scenario_mcs_cluster'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Rule for weighting surviving models ('scenario_mcs_cluster' uses statistical Model Confidence Sets plus correlation clustering)."
          },
          {
            "name": "mcs_alpha",
            "raw_name": "mcs_alpha",
            "default": "0.2",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Statistical cutoff for the Model Confidence Set test (0.20 drops models that lag the leaders at 80% confidence)."
          },
          {
            "name": "mcs_subblocks",
            "raw_name": "mcs_subblocks",
            "default": "12",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Number of contiguous time chunks used when resampling blocks to test whether two models truly differ."
          },
          {
            "name": "mcs_n_boot",
            "raw_name": "mcs_n_boot",
            "default": "1000",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Number of bootstrap resamples used to compute Model Confidence Set p-values (higher gives steadier p-values)."
          },
          {
            "name": "cluster_threshold",
            "raw_name": "cluster_threshold",
            "default": "0.95",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Correlation cutoff above which two very similar models are grouped together so near-duplicates do not get double weight."
          },
          {
            "name": "cluster_max_factor",
            "raw_name": "cluster_max_factor",
            "default": "1.25",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Upper cap on how much weight any single correlated cluster can receive compared to an equal share."
          },
          {
            "name": "eb_shrink",
            "raw_name": "eb_shrink",
            "default": "0.45",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Shrinkage strength (0..1) pulling noisy single-fold scores gently toward the group average (empirical-Bayes smoothing)."
          },
          {
            "name": "paired_eb",
            "raw_name": "paired_eb",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, smooths head-to-head differences between models on the exact same validation folds rather than raw scores."
          },
          {
            "name": "max_weight_multiple",
            "raw_name": "max_weight_multiple",
            "default": "2.0",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Caps any single model's blend weight at this multiple of equal weighting so one lucky fold cannot dominate."
          },
          {
            "name": "hurdle_loss_weight",
            "raw_name": "hurdle_loss_weight",
            "default": "0.5",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Weight placed on accurately scoring high-edge tradeable moments above the fee hurdle."
          },
          {
            "name": "ic_loss_weight",
            "raw_name": "ic_loss_weight",
            "default": "0.3",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Weight placed on rank correlation (Information Coefficient — how well predicted rankings match actual realized profits)."
          },
          {
            "name": "hurdle_offset_lowfee_bp",
            "raw_name": "hurdle_offset_lowfee_bp",
            "default": "0.5",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Minimum profit threshold (bp) used to score tradeable signals under low-fee conditions (0.50 bp BitMEX base fee)."
          },
          {
            "name": "hurdle_offset_highfee_bp",
            "raw_name": "hurdle_offset_highfee_bp",
            "default": "0.35",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Higher profit threshold (bp) used to score tradeable signals under higher-fee stress (1.75 bp BitMEX higher_fees scenario)."
          },
          {
            "name": "recency_halflife_hours",
            "raw_name": "recency_halflife_hours",
            "default": "None",
            "type": "float | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional decay half-life in hours to weight newer training samples more heavily (None weights all samples equally)."
          },
          {
            "name": "adaptive_recency",
            "raw_name": "adaptive_recency",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, automatically increases recency weighting when intraday market drift is detected."
          },
          {
            "name": "enable_output_clip",
            "raw_name": "enable_output_clip",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, caps extreme tail edge predictions so rare outlier ticks cannot trigger oversized orders."
          },
          {
            "name": "output_clip_tail_q",
            "raw_name": "output_clip_tail_q",
            "default": "0.001",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Tail percentile cutoff (0.001 = top/bottom 0.1%) used when output clipping is enabled."
          },
          {
            "name": "enable_domain_gate",
            "raw_name": "enable_domain_gate",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, turns on an optional news/multimodal gating layer inside the selector pipeline."
          },
          {
            "name": "recalibration_mode",
            "raw_name": "recalibration_mode",
            "default": "'none'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional causal post-fit score calibration mode ('none', linear scaling, or tail-slope adjustment)."
          },
          {
            "name": "recal_prior_share",
            "raw_name": "recal_prior_share",
            "default": "0.5",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Weight kept on the fit-day baseline curve when updating calibration online (0.5 = 50% prior, 50% live updates)."
          },
          {
            "name": "recal_highfee_prior_share",
            "raw_name": "recal_highfee_prior_share",
            "default": "0.15",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Fit-day baseline retention weight specifically for higher-fee calibration regimes."
          },
          {
            "name": "recal_tail_slope",
            "raw_name": "recal_tail_slope",
            "default": "0.75",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Slope multiplier applied to extreme tail edges during recalibration to curb overconfidence."
          },
          {
            "name": "recal_linear_blend",
            "raw_name": "recal_linear_blend",
            "default": "0.25",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Blend factor (0..1) mixing raw predictions with recalibrated predictions."
          },
          {
            "name": "recal_margin_shift_bp",
            "raw_name": "recal_margin_shift_bp",
            "default": "None",
            "type": "float | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional manual basis-point hurdle shift added after recalibration (None chooses automatically)."
          },
          {
            "name": "tune_controller_margins",
            "raw_name": "tune_controller_margins",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, also tests small execution fee-hurdle shifts on validation folds."
          },
          {
            "name": "controller_margin_shifts_bp",
            "raw_name": "controller_margin_shifts_bp",
            "default": "(-0.25, 0.0, 0.25, 0.5)",
            "type": "tuple[float, ...]",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Candidate fee-hurdle shifts in basis points tested when tune_controller_margins=True."
          },
          {
            "name": "n_inner_bags",
            "raw_name": "n_inner_bags",
            "default": "1",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Number of inner resampled models averaged per candidate to lower variance (1 = single fit)."
          },
          {
            "name": "device",
            "raw_name": "device",
            "default": "'cpu'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Compute device for PyTorch models ('cpu', 'cuda', or 'mps')."
          },
          {
            "name": "seed",
            "raw_name": "seed",
            "default": "42",
            "type": "int",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Random seed ensuring repeatable splits, weight initialization, and resampling."
          }
        ],
        "param_count": 42,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\ncfg = to.SelectorConfig(catalog='champion_10', n_splits=6, embargo_s=450.0, mcs_alpha=0.2)\nprint('catalog:', cfg.catalog, 'embargo_s:', cfg.embargo_s, 'mcs_alpha:', cfg.mcs_alpha)",
        "example_output": "catalog: champion_10 embargo_s: 450.0 mcs_alpha: 0.2"
      },
      {
        "id": "api-TradingStrategy.from_pretrained",
        "aliases": [
          "api-tradingstrategy-from_pretrained"
        ],
        "group": "strategies",
        "name": "TradingStrategy.from_pretrained",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "TradingStrategy.from_pretrained(name_or_path='olivie/multimodal-dp-champion', device='auto', prefer_local_champion=True, require_champion_weights=False, **kwargs) -> Self",
        "return_type": "Self",
        "what_it_does": "Loads a complete ready-to-trade strategy (model + calibrator + execution controller) from a published checkpoint name or local directory in one line.",
        "returns": "TradingStrategy ready for .predict(dataset) and .backtest(tapes).",
        "params": [
          {
            "name": "name_or_path",
            "raw_name": "name_or_path",
            "default": "'olivie/multimodal-dp-champion'",
            "type": "str | Path",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Published preset ID (default 'olivie/multimodal-dp-champion') or local checkpoint directory."
          },
          {
            "name": "device",
            "raw_name": "device",
            "default": "'auto'",
            "type": "str | int | torch.device",
            "required": false,
            "kind": "keyword_only",
            "description": "Compute device ('auto' picks CPU/GPU cleanly, or pass 'cpu' explicitly)."
          },
          {
            "name": "prefer_local_champion",
            "raw_name": "prefer_local_champion",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, checks bundled local champion weights before attempting any remote download."
          },
          {
            "name": "require_champion_weights",
            "raw_name": "require_champion_weights",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, raises an error instead of falling back if champion weights are not present locally."
          },
          {
            "name": "**kwargs",
            "raw_name": "kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional overrides forwarded to the underlying model and controller."
          }
        ],
        "param_count": 5,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nstrategy = to.TradingStrategy.from_pretrained('olivie/multimodal-dp-champion', device='cpu')\nds, _ = to.generate_synthetic_market_dataset(days=('20230201',), n_snapshots=120, seed=7)\npred = strategy.predict(ds)\nprint('strategy:', type(strategy.model).__name__, 'edge shape:', pred.edge_bp.shape)",
        "example_output": "strategy: DomainGroupedMultimodalModel edge shape: (116, 2, 2, 6)"
      },
      {
        "id": "api-TradingStrategy.from_regime",
        "aliases": [
          "api-tradingstrategy-from_regime"
        ],
        "group": "strategies",
        "name": "TradingStrategy.from_regime",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "TradingStrategy.from_regime(regime='oneday', news_group='all_domains', enable_dual_venue=True, model_type=None, compact=False, device='auto', **kwargs) -> Self",
        "return_type": "Self",
        "what_it_does": "Builds a fresh TradingStrategy pre-configured for a chosen trading regime ('oneday' or 'multiday'), optional dual-venue execution, and optional news domain group.",
        "returns": "TradingStrategy configured for the requested regime, ready for .fit() and .backtest().",
        "params": [
          {
            "name": "regime",
            "raw_name": "regime",
            "default": "'oneday'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Operating regime preset ('oneday' for strict 1-day training or 'multiday' for multi-day stacks)."
          },
          {
            "name": "news_group",
            "raw_name": "news_group",
            "default": "'all_domains'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "News category group attached to the feature pipeline (default 'all_domains')."
          },
          {
            "name": "enable_dual_venue",
            "raw_name": "enable_dual_venue",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, configures the controller to trade across both BitMEX and Deribit."
          },
          {
            "name": "model_type",
            "raw_name": "model_type",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional explicit registered model_type string (None selects the regime's recommended model)."
          },
          {
            "name": "compact",
            "raw_name": "compact",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, selects a lightweight fast-CPU architecture variant."
          },
          {
            "name": "device",
            "raw_name": "device",
            "default": "'auto'",
            "type": "str | int | torch.device",
            "required": false,
            "kind": "keyword_only",
            "description": "Compute device ('auto', 'cpu', 'cuda', or 'mps')."
          },
          {
            "name": "**kwargs",
            "raw_name": "kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional extra model or controller overrides."
          }
        ],
        "param_count": 7,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nstrategy = to.TradingStrategy.from_regime('oneday', compact=True, device='cpu')\nprint('regime model:', type(strategy.model).__name__)",
        "example_output": "regime model: ADIPronyModel"
      },
      {
        "id": "api-AutodrivePipeline.from_bundle",
        "aliases": [
          "api-autodrivepipeline-from_bundle"
        ],
        "group": "strategies",
        "name": "AutodrivePipeline.from_bundle",
        "module": "tradingOlivie.autodrive",
        "import_stmt": "from tradingOlivie.autodrive import AutodrivePipeline",
        "signature": "AutodrivePipeline.from_bundle(path, tier='XL') -> AutodrivePipeline",
        "return_type": "AutodrivePipeline",
        "what_it_does": "Loads a frozen Adaptive Execution bundle (Tiers S, M, L, or flagship XL) from disk so you can replay any trading day with the exact shipped 5-account adaptive selector.",
        "returns": "AutodrivePipeline configured at the requested tier, ready for .run_day(...).",
        "params": [
          {
            "name": "path",
            "raw_name": "path",
            "default": "(required)",
            "type": "str | os.PathLike[str]",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Folder path to the frozen safetensors + JSON autodrive bundle directory on disk."
          },
          {
            "name": "tier",
            "raw_name": "tier",
            "default": "'XL'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Execution tier to run: 'XL' (5-account adaptive incumbent), 'L' (fixed recalibrated), 'M' (zero-neural), or 'S' (30 KB linear)."
          }
        ],
        "param_count": 2,
        "runnable": false,
        "requires_external_data": true,
        "example_code": "from tradingOlivie.autodrive import AutodrivePipeline\n\npipe = AutodrivePipeline.from_bundle('./olivie_autodrive_v40_bundle', tier='XL')\nprint('Loaded tier:', pipe.tier)",
        "example_output": "Loaded tier: XL  # (requires local autodrive bundle directory)"
      },
      {
        "id": "api-AutodrivePipeline.run_day",
        "aliases": [
          "api-autodrivepipeline-run_day"
        ],
        "group": "strategies",
        "name": "AutodrivePipeline.run_day",
        "module": "tradingOlivie.autodrive",
        "import_stmt": "from tradingOlivie.autodrive import AutodrivePipeline",
        "signature": "AutodrivePipeline.run_day(raw_dir, day=None, mode='new_day', work_dir=None) -> AutodriveDayResult",
        "return_type": "AutodriveDayResult",
        "what_it_does": "Runs a loaded AutodrivePipeline (such as Adaptive Execution XL) on one day of raw order-book recordings across all four fee/latency scenarios and returns exact-replay results.",
        "returns": "AutodriveDayResult containing per-scenario net BTC PnL, session logs, scores, and .to_decisions().",
        "params": [
          {
            "name": "raw_dir",
            "raw_name": "raw_dir",
            "default": "(required)",
            "type": "str | os.PathLike[str]",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Folder containing the day's compressed .txt.gz exchange recording files."
          },
          {
            "name": "day",
            "raw_name": "day",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional trading date 'YYYYMMDD' (None auto-detects the date from filenames in raw_dir)."
          },
          {
            "name": "mode",
            "raw_name": "mode",
            "default": "'new_day'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Execution labeling mode ('new_day' for standard causal replay)."
          },
          {
            "name": "work_dir",
            "raw_name": "work_dir",
            "default": "None",
            "type": "str | os.PathLike[str] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional temporary cache directory for parsed tape arrays."
          }
        ],
        "param_count": 4,
        "runnable": false,
        "requires_external_data": true,
        "example_code": "from tradingOlivie.autodrive import AutodrivePipeline\n\npipe = AutodrivePipeline.from_bundle('./olivie_autodrive_v40_bundle', tier='XL')\nday_res = pipe.run_day('./recordings', day='20230201')\nprint(day_res.pnl_btc, day_res.to_decisions('base').summary())",
        "example_output": "{'base': 1.46635, ...}  # (requires local bundle + Feb 1 recording files)"
      },
      {
        "id": "api-pipeline",
        "aliases": [],
        "group": "strategies",
        "name": "pipeline",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "pipeline(task='orderbook-alpha', model=None, processor=None, calibrator=None, controller=None, device='auto', **model_kwargs) -> BaseTradingPipeline",
        "return_type": "BaseTradingPipeline",
        "what_it_does": "HuggingFace-style factory function that assembles a ready-to-call trading pipeline (processor + model + calibrator + controller) for tasks such as 'orderbook-alpha'.",
        "returns": "Callable BaseTradingPipeline that scores datasets or DayTapes directly.",
        "params": [
          {
            "name": "task",
            "raw_name": "task",
            "default": "'orderbook-alpha'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Named pipeline task (default 'orderbook-alpha')."
          },
          {
            "name": "model",
            "raw_name": "model",
            "default": "None",
            "type": "OliviePreTrainedModel | TradingStrategy | str | Path | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional registered model_type string, pretrained model instance, or None for the task default."
          },
          {
            "name": "processor",
            "raw_name": "processor",
            "default": "None",
            "type": "CausalFeatureExtractorMixin | ProcessorMixin | str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom feature processor."
          },
          {
            "name": "calibrator",
            "raw_name": "calibrator",
            "default": "None",
            "type": "JointLeverageCalibrator | str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom edge calibrator."
          },
          {
            "name": "controller",
            "raw_name": "controller",
            "default": "None",
            "type": "PreTrainedController | str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom execution controller."
          },
          {
            "name": "device",
            "raw_name": "device",
            "default": "'auto'",
            "type": "str | int | torch.device",
            "required": false,
            "kind": "keyword_only",
            "description": "Compute device ('auto', 'cpu', 'cuda', or 'mps')."
          },
          {
            "name": "**model_kwargs",
            "raw_name": "model_kwargs",
            "default": "{}",
            "type": "Any",
            "required": false,
            "kind": "var_keyword",
            "description": "Optional keyword overrides passed when constructing the model."
          }
        ],
        "param_count": 7,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\npipe = to.pipeline('orderbook-alpha', model='ridge_langevin', device='cpu')\nprint('pipeline:', type(pipe).__name__, 'model:', type(pipe.model).__name__)",
        "example_output": "pipeline: OrderBookAlphaPipeline model: RidgeLangevinModel"
      },
      {
        "id": "api-ModelPrediction.to_decisions",
        "aliases": [
          "api-modelprediction-to_decisions"
        ],
        "group": "decisions",
        "name": "ModelPrediction.to_decisions",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "ModelPrediction.to_decisions(latency_ms=None, fee_bp=None, scenario=None, max_k=None, ambiguity_kappa=0.0, ticks=(0, 1, 2, 4, 8, 16)) -> SignalDecisionStream",
        "return_type": "SignalDecisionStream",
        "what_it_does": "Converts a model's 4D edge prediction grid into a simple, human-readable stream of BUY, SELL, or HOLD actions with recommended tick offset, expected net profit (bp), and confidence.",
        "returns": "SignalDecisionStream with .label ('BUY'/'SELL'/'HOLD'), .action (+1/-1/0), .limit_ticks, .net_edge_bp, .summary(), and .to_dataframe().",
        "params": [
          {
            "name": "latency_ms",
            "raw_name": "latency_ms",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Assumed one-way network delay in milliseconds (official values: 5 ms for base/higher_fees, 50 ms for longer_delay/combined_stress). Leave None to use the preset chosen by scenario."
          },
          {
            "name": "fee_bp",
            "raw_name": "fee_bp",
            "default": "None",
            "type": "float | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Taker trading fee in basis points per trade (1 bp = 0.01%; official BitMEX fees are 0.50 bp base and 1.75 bp higher_fees). Leave None to use the preset chosen by scenario."
          },
          {
            "name": "scenario",
            "raw_name": "scenario",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional shorthand preset ('base', 'higher_fees', 'longer_delay', or 'combined_stress') that fills in matching fee_bp and latency_ms automatically."
          },
          {
            "name": "max_k",
            "raw_name": "max_k",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Highest order-book depth tier index (0..5) to consider. Setting max_k=2 focuses on the top 3 price tiers (0, 1, and 2 ticks past the opposite best quote)."
          },
          {
            "name": "ambiguity_kappa",
            "raw_name": "ambiguity_kappa",
            "default": "0.0",
            "type": "float",
            "required": false,
            "kind": "keyword_only",
            "description": "Extra caution multiplier on model disagreement/uncertainty (0.0 disables the penalty; larger values demand a stronger expected profit before trading)."
          },
          {
            "name": "ticks",
            "raw_name": "ticks",
            "default": "(0, 1, 2, 4, 8, 16)",
            "type": "Sequence[int]",
            "required": false,
            "kind": "keyword_only",
            "description": "Tuple of integer price-tick steps past the opposite best quote for the last axis of edge_bp (default: 0, 1, 2, 4, 8, 16 ticks)."
          }
        ],
        "param_count": 6,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=160, seed=7)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\ndecisions = model.predict(ds).to_decisions(scenario='base')\nprint('summary:', decisions.summary())",
        "example_output": "summary: {'n_steps': 156, 'n_buy': 51, 'n_sell': 51, 'n_hold': 54, 'active_pct': 65.38461538461539, 'mean_active_net_edge_bp': 1.652474067959131, 'tick_counts': {0: 102}, 'latency_ms': 5, 'fee_bp': 0.5, 'scenario': 'base', 'is_open_loop': True}"
      },
      {
        "id": "api-ModelPrediction.to_compact_surface",
        "aliases": [
          "api-modelprediction-to_compact_surface"
        ],
        "group": "decisions",
        "name": "ModelPrediction.to_compact_surface",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "ModelPrediction.to_compact_surface(max_k=2, ticks=(0, 1, 2, 4, 8, 16)) -> CompactEdgeSurface",
        "return_type": "CompactEdgeSurface",
        "what_it_does": "Compresses a full (N, 2, 2, 6) edge tensor into a 3x-smaller physical 4-channel surface (buy touch, sell touch, book-walk slope, and uncertainty per latency) fitted on the near-touch zone (0..max_k ticks) where fills actually occur.",
        "returns": "CompactEdgeSurface with .surface of shape (N, 2, 4) (N snapshots x 2 latencies x 4 channels), .channel_names, .max_k_fit, .reconstruct_edge_bp(), and .to_decisions(...).",
        "params": [
          {
            "name": "max_k",
            "raw_name": "max_k",
            "default": "2",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Highest tick-offset index to keep (default 2 keeps 0, 1, and 2 ticks = $0.00, $0.50, $1.00)."
          },
          {
            "name": "ticks",
            "raw_name": "ticks",
            "default": "(0, 1, 2, 4, 8, 16)",
            "type": "Sequence[int]",
            "required": false,
            "kind": "keyword_only",
            "description": "Tuple of tick offsets corresponding to the full 6-slot surface (default (0, 1, 2, 4, 8, 16))."
          }
        ],
        "param_count": 2,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=160, seed=7)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\ncompact = model.predict(ds).to_compact_surface(max_k=2)\nprint('compact shape:', compact.surface.shape, 'channels:', compact.channel_names)",
        "example_output": "compact shape: (156, 2, 4) channels: ('buy_touch_bp', 'sell_touch_bp', 'walk_slope_bp', 'edge_std_bp')"
      },
      {
        "id": "api-decisions_from_edge_surface",
        "aliases": [],
        "group": "decisions",
        "name": "decisions_from_edge_surface",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "decisions_from_edge_surface(edge_bp, timestamps_ns=None, edge_std_bp=None, latency_ms=None, fee_bp=None, scenario=None, max_k=None, ambiguity_kappa=0.0, ticks=(0, 1, 2, 4, 8, 16)) -> SignalDecisionStream",
        "return_type": "SignalDecisionStream",
        "what_it_does": "Standalone decoder that turns ANY raw NumPy edge array of shape (N, 2, 2, 6) into a clean BUY / SELL / HOLD SignalDecisionStream — useful for custom models, ONNX outputs, or C++20 predictions.",
        "returns": "SignalDecisionStream with .label, .action, .net_edge_bp, .limit_ticks, .summary(), and .to_dataframe().",
        "params": [
          {
            "name": "edge_bp",
            "raw_name": "edge_bp",
            "default": "(required)",
            "type": "Any",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "NumPy float array of predicted profit edges in basis points with shape (N, 2, 2, 6) or (N, 2, 2, K)."
          },
          {
            "name": "timestamps_ns",
            "raw_name": "timestamps_ns",
            "default": "None",
            "type": "Any | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional 1D array of UTC timestamps in nanoseconds matching the N rows."
          },
          {
            "name": "edge_std_bp",
            "raw_name": "edge_std_bp",
            "default": "None",
            "type": "Any | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional uncertainty/disagreement standard deviation array (same shape as edge_bp) used when ambiguity_kappa > 0."
          },
          {
            "name": "latency_ms",
            "raw_name": "latency_ms",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Assumed one-way network delay in milliseconds (official values: 5 ms for base/higher_fees, 50 ms for longer_delay/combined_stress). Leave None to use the preset chosen by scenario."
          },
          {
            "name": "fee_bp",
            "raw_name": "fee_bp",
            "default": "None",
            "type": "float | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Taker trading fee in basis points per trade (1 bp = 0.01%; official BitMEX fees are 0.50 bp base and 1.75 bp higher_fees). Leave None to use the preset chosen by scenario."
          },
          {
            "name": "scenario",
            "raw_name": "scenario",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional shorthand preset ('base', 'higher_fees', 'longer_delay', or 'combined_stress') that fills in matching fee_bp and latency_ms automatically."
          },
          {
            "name": "max_k",
            "raw_name": "max_k",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Highest order-book depth tier index (0..5) to consider. Setting max_k=2 focuses on the top 3 price tiers (0, 1, and 2 ticks past the opposite best quote)."
          },
          {
            "name": "ambiguity_kappa",
            "raw_name": "ambiguity_kappa",
            "default": "0.0",
            "type": "float",
            "required": false,
            "kind": "keyword_only",
            "description": "Extra caution multiplier on model disagreement/uncertainty (0.0 disables the penalty; larger values demand a stronger expected profit before trading)."
          },
          {
            "name": "ticks",
            "raw_name": "ticks",
            "default": "(0, 1, 2, 4, 8, 16)",
            "type": "Sequence[int]",
            "required": false,
            "kind": "keyword_only",
            "description": "Tuple of integer price-tick steps past the opposite best quote for the last axis of edge_bp (default: 0, 1, 2, 4, 8, 16 ticks)."
          }
        ],
        "param_count": 9,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import numpy as np, tradingOlivie as to\n\nedge = np.zeros((4, 2, 2, 6), dtype=np.float32)\nedge[0, 0, 0, 0] = 3.2   # Strong BUY edge at touch (k=0)\nedge[1, 1, 0, 0] = 3.0   # Strong SELL edge at touch (k=0)\nstream = to.decisions_from_edge_surface(edge, scenario='base')\nprint('labels:', [str(x) for x in stream.label], 'net_bp:', [round(float(x), 2) for x in stream.net_edge_bp])",
        "example_output": "labels: ['BUY', 'SELL', 'HOLD', 'HOLD'] net_bp: [2.7, 2.5, -0.5, -0.5]"
      },
      {
        "id": "api-compact_surface_from_edge",
        "aliases": [],
        "group": "decisions",
        "name": "compact_surface_from_edge",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "compact_surface_from_edge(edge_bp, timestamps_ns=None, edge_std_bp=None, max_k=2, ticks=(0, 1, 2, 4, 8, 16)) -> CompactEdgeSurface",
        "return_type": "CompactEdgeSurface",
        "what_it_does": "Standalone helper that compresses any raw NumPy (N, 2, 2, 6) edge array into a 3x-smaller 4-channel CompactEdgeSurface (buy touch, sell touch, book-walk slope, uncertainty) fitted up to max_k.",
        "returns": "CompactEdgeSurface with .surface of shape (N, 2, 4) (N snapshots x 2 latencies x 4 channels) and exact touch-level edge preservation.",
        "params": [
          {
            "name": "edge_bp",
            "raw_name": "edge_bp",
            "default": "(required)",
            "type": "Any",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Raw NumPy edge array of shape (N, 2, 2, 6) in basis points."
          },
          {
            "name": "timestamps_ns",
            "raw_name": "timestamps_ns",
            "default": "None",
            "type": "Any | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional 1D array of UTC timestamps in nanoseconds for the N snapshots."
          },
          {
            "name": "edge_std_bp",
            "raw_name": "edge_std_bp",
            "default": "None",
            "type": "Any | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional per-cell uncertainty standard deviation array matching edge_bp."
          },
          {
            "name": "max_k",
            "raw_name": "max_k",
            "default": "2",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Maximum tick offset index to keep (default 2 keeps ticks 0, 1, and 2)."
          },
          {
            "name": "ticks",
            "raw_name": "ticks",
            "default": "(0, 1, 2, 4, 8, 16)",
            "type": "Sequence[int]",
            "required": false,
            "kind": "keyword_only",
            "description": "Tick offset tuple corresponding to the 6 original slots (default (0, 1, 2, 4, 8, 16))."
          }
        ],
        "param_count": 5,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import numpy as np, tradingOlivie as to\n\nedge = np.ones((5, 2, 2, 6), dtype=np.float32) * 1.5\nsurf = to.compact_surface_from_edge(edge, max_k=2)\nprint('compact shape:', surf.surface.shape, 'channels:', surf.channel_names)",
        "example_output": "compact shape: (5, 2, 4) channels: ('buy_touch_bp', 'sell_touch_bp', 'walk_slope_bp', 'edge_std_bp')"
      },
      {
        "id": "api-SessionResult.to_decisions",
        "aliases": [
          "api-sessionresult-to_decisions"
        ],
        "group": "decisions",
        "name": "SessionResult.to_decisions",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "SessionResult.to_decisions(include_holds=False, timestamps_ns=None) -> ExecutedDecisionStream",
        "return_type": "ExecutedDecisionStream",
        "what_it_does": "Extracts an audited trade-by-trade ExecutedDecisionStream from a single-scenario simulation SessionResult, including fill prices, sizes, inventory after each trade, and exact net BTC PnL.",
        "returns": "ExecutedDecisionStream with .summary(), .to_dataframe(), and exact PnL reconciliation.",
        "params": [
          {
            "name": "include_holds",
            "raw_name": "include_holds",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If False (default), returns only timestamps where a BUY or SELL fill occurred; if True, includes HOLD rows too."
          },
          {
            "name": "timestamps_ns",
            "raw_name": "timestamps_ns",
            "default": "None",
            "type": "np.ndarray | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional full session timestamp grid used when include_holds=True to align HOLD rows."
          }
        ],
        "param_count": 2,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, tapes = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=200, seed=11)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\nsession = model.backtest(tapes, scenarios=('base',)).scenarios['base']\ndec = session.to_decisions(include_holds=False)\ns = dec.summary()\nprint('orders:', s['n_orders'], 'net_btc:', round(s['net_btc'], 6), 'flat:', s['flat_at_cutoff'])",
        "example_output": "orders: 237 net_btc: 0.020664 flat: True"
      },
      {
        "id": "api-BacktestReport.to_decisions",
        "aliases": [
          "api-backtestreport-to_decisions"
        ],
        "group": "decisions",
        "name": "BacktestReport.to_decisions",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "BacktestReport.to_decisions(scenario='base', day=None, include_holds=False) -> ExecutedDecisionStream",
        "return_type": "ExecutedDecisionStream",
        "what_it_does": "Pulls a clean ExecutedDecisionStream out of a multi-scenario or multi-day BacktestReport for any chosen fee/latency scenario (and optional single day).",
        "returns": "ExecutedDecisionStream reconciling fill-level cashflows directly to the report's net BTC PnL.",
        "params": [
          {
            "name": "scenario",
            "raw_name": "scenario",
            "default": "'base'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Scenario name to inspect ('base', 'higher_fees', 'longer_delay', or 'combined_stress')."
          },
          {
            "name": "day",
            "raw_name": "day",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional specific date string ('YYYYMMDD') when the report covers multiple days (None merges all days)."
          },
          {
            "name": "include_holds",
            "raw_name": "include_holds",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, keeps non-trading HOLD snapshots alongside executed BUY/SELL fills."
          }
        ],
        "param_count": 3,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nds, tapes = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=200, seed=11)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\nreport = model.backtest(tapes, scenarios=('base',))\ns = report.to_decisions('base').summary()\nprint('orders:', s['n_orders'], 'flat:', s['flat_at_cutoff'])",
        "example_output": "orders: 237 flat: True"
      },
      {
        "id": "api-AutodriveDayResult.to_decisions",
        "aliases": [
          "api-autodrivedayresult-to_decisions"
        ],
        "group": "decisions",
        "name": "AutodriveDayResult.to_decisions",
        "module": "tradingOlivie.autodrive",
        "import_stmt": "from tradingOlivie.autodrive import AutodriveDayResult",
        "signature": "AutodriveDayResult.to_decisions(scenario='base', include_holds=False) -> ExecutedDecisionStream",
        "return_type": "ExecutedDecisionStream",
        "what_it_does": "Converts the result of an Adaptive Execution (S/M/L/XL) day replay into the exact same ExecutedDecisionStream table used by models and agent teams.",
        "returns": "ExecutedDecisionStream containing executed BUY/SELL fills, sizes, and exact net BTC summary.",
        "params": [
          {
            "name": "scenario",
            "raw_name": "scenario",
            "default": "'base'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Which replayed scenario to extract ('base', 'higher_fees', 'longer_delay', or 'combined_stress')."
          },
          {
            "name": "include_holds",
            "raw_name": "include_holds",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, includes HOLD rows in addition to executed BUY/SELL trades."
          }
        ],
        "param_count": 2,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\nfrom tradingOlivie.autodrive import AutodriveDayResult\n\nds, tapes = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=200, seed=11)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\nsess = model.backtest(tapes, scenarios=('base',)).scenarios['base']\nday_res = AutodriveDayResult(\n    day='20230130', tier='XL', mode='new_day', label='demo',\n    sessions={'base': sess}, pnl_btc={'base': float(sess.pnl_btc)},\n    scores=None, tick_sizes_usd=0.5,\n)\nprint('tier XL orders:', day_res.to_decisions('base').summary()['n_orders'])",
        "example_output": "tier XL orders: 237"
      },
      {
        "id": "api-forecast_next_day",
        "aliases": [],
        "group": "tables_plots",
        "name": "forecast_next_day",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "forecast_next_day(day_input=None, headlines=None, day=None, current_metrics=None, causal_cutoff=False) -> NextDayForecast",
        "return_type": "NextDayForecast",
        "what_it_does": "Produces a plain-English probabilistic forecast for the NEXT trading day: expected market regime (calm / active / stress), chance of positive net BTC profit, and conservative (p10), median (p50), and optimistic (p90) profit ranges across all 4 fee/latency scenarios.",
        "returns": "NextDayForecast object with .target_day, .regime, .regime_probs, .p_positive_base, .base_btc_p10/.p50/.p90, .recommended_model, .summary(), and .to_dataframe().",
        "params": [
          {
            "name": "day_input",
            "raw_name": "day_input",
            "default": "None",
            "type": "Any | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Date string ('2023-02-01' or '20230201'), BacktestReport, SessionResult, or None (defaults to latest audited panel day)."
          },
          {
            "name": "headlines",
            "raw_name": "headlines",
            "default": "None",
            "type": "Sequence[Mapping[str, Any] | str] | Mapping[str, Any] | str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional list of timestamped news headline strings used for a cautious regime-only mood adjustment (never leaks future headlines)."
          },
          {
            "name": "day",
            "raw_name": "day",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional explicit date string if day_input is a report or metrics dict without a date label."
          },
          {
            "name": "current_metrics",
            "raw_name": "current_metrics",
            "default": "None",
            "type": "Mapping[str, Any] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom dict of today's realized session metrics (net_pnl_btc, trades, volatility) if forecasting a custom day."
          },
          {
            "name": "causal_cutoff",
            "raw_name": "causal_cutoff",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, fits the forecaster strictly on historical days on or before the requested date (prevents any future-day lookahead on historical replays)."
          }
        ],
        "param_count": 5,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nfc = to.forecast_next_day('2023-02-01', causal_cutoff=True)\nprint('target_day:', fc.target_day, 'regime:', fc.regime, 'model:', fc.recommended_model)\nprint('p_pos_base:', round(fc.p_positive_base, 3), 'p50_btc:', round(fc.base_btc_p50, 4))",
        "example_output": "target_day: 2023-02-02 regime: favorable_maker_edge model: autodrive_xl_v40\np_pos_base: 0.846 p50_btc: 1.2346"
      },
      {
        "id": "api-methods_table",
        "aliases": [],
        "group": "tables_plots",
        "name": "methods_table",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "methods_table(training=None, news=None, venues=None, tick_clock=None, method=None, sort_by='l26_1s_sum4', ascending=False, top=None, full=False) -> pd.DataFrame",
        "return_type": "pd.DataFrame",
        "what_it_does": "Returns a clean pandas DataFrame comparing ALL 101 audited methods in tradingOlivie across single-day and multi-day training, with or without news, keeping unmeasured metrics honestly as literal None.",
        "returns": "pandas.DataFrame with one row per audited method and sortable performance/metadata columns.",
        "params": [
          {
            "name": "training",
            "raw_name": "training",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Filter by training scope: 'one_day' (strict 2023-01-30 fit; alias '1d'), 'multi_day' (alias 'multiday'), or None (both)."
          },
          {
            "name": "news",
            "raw_name": "news",
            "default": "None",
            "type": "bool | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Filter by news usage: True (uses news), False (pure order book), or None (all)."
          },
          {
            "name": "venues",
            "raw_name": "venues",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Filter by trading venue: 'bitmex' (single venue; alias 'sv'), 'dual' (BitMEX + Deribit; alias 'dv'), or None (all)."
          },
          {
            "name": "tick_clock",
            "raw_name": "tick_clock",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Filter by tick/clock mode: 'recorded_exch' (recorded exchange-clock ticks), 'fixed_recv' (historical fixed $0.50 receipt-clock ticks), or None (all)."
          },
          {
            "name": "method",
            "raw_name": "method",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional substring or exact method ID filter (for example 'autodrive_xl')."
          },
          {
            "name": "sort_by",
            "raw_name": "sort_by",
            "default": "'l26_1s_sum4'",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Column name to sort results by (default 'l26_1s_sum4' = 26-day 4-scenario BTC sum)."
          },
          {
            "name": "ascending",
            "raw_name": "ascending",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If False (default), highest values appear first; set True for lowest first."
          },
          {
            "name": "top",
            "raw_name": "top",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional integer cap returning only the top N rows (None returns all matching rows)."
          },
          {
            "name": "full",
            "raw_name": "full",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If False (default), shows the clean core comparison columns; if True, includes all detailed metadata columns."
          }
        ],
        "param_count": 9,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\ndf = to.methods_table(training='one_day', news=False, top=5)\nprint('total methods:', len(to.methods_table()), 'top 5:', list(df['method']))",
        "example_output": "total methods: 101 top 5: ['v4_anchor_l26', 'tstus4_distilled_v41', 'v6_track1_primary', 'shadow_ftl_fasthf_v40_posthoc', 'tstu_xl_distilled_v41']"
      },
      {
        "id": "api-get_method",
        "aliases": [],
        "group": "tables_plots",
        "name": "get_method",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "get_method(query, full=True) -> dict[str, Any]",
        "return_type": "dict[str, Any]",
        "what_it_does": "Looks up one specific audited method by ID or fuzzy name query and returns its full dictionary of audited metrics, training eligibility label, and notes.",
        "returns": "Dictionary of fields for the matched method (unmeasured fields are literal None).",
        "params": [
          {
            "name": "query",
            "raw_name": "query",
            "default": "(required)",
            "type": "str",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Exact method ID (such as 'autodrive_xl_v40') or unique case-insensitive name substring."
          },
          {
            "name": "full",
            "raw_name": "full",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), returns every detailed metric and metadata field; if False, returns core summary columns."
          }
        ],
        "param_count": 2,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nrow = to.get_method('autodrive_xl_v40')\nprint(row['method'], 'feb01_base:', row['feb01_base'], 'l26_1s_sum4:', row['l26_1s_sum4'])",
        "example_output": "autodrive_xl_v40 feb01_base: 1.46635 l26_1s_sum4: 21.672447"
      },
      {
        "id": "api-plot_one_day_pnl",
        "aliases": [],
        "group": "tables_plots",
        "name": "plot_one_day_pnl",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "plot_one_day_pnl(output_path='olivie-output/one_day_pnl.png', day='20230201', v6_root=None) -> dict[str, Any]",
        "return_type": "dict[str, Any]",
        "what_it_does": "Renders and saves a crisp high-resolution PNG comparing audited single-day PnL trajectories (default: February 1, 2023) across flagship methods and scenarios.",
        "returns": "Summary dictionary including the saved PNG path and plotted method figures.",
        "params": [
          {
            "name": "output_path",
            "raw_name": "output_path",
            "default": "'olivie-output/one_day_pnl.png'",
            "type": "str | Path",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Destination file path where the PNG image will be written."
          },
          {
            "name": "day",
            "raw_name": "day",
            "default": "'20230201'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Audited day string to plot (default '20230201')."
          },
          {
            "name": "v6_root",
            "raw_name": "v6_root",
            "default": "None",
            "type": "str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom path to V6 benchmark artifacts (None uses bundled audited data)."
          }
        ],
        "param_count": 3,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import pathlib, tempfile, tradingOlivie as to\n\nwith tempfile.TemporaryDirectory() as tmp:\n    out = pathlib.Path(tmp) / 'one_day.png'\n    res = to.plot_one_day_pnl(output_path=str(out), day='20230201')\n    print('saved_exists:', out.is_file(), 'non_empty:', out.stat().st_size > 10_000, 'keys:', sorted(res.keys())[:4])",
        "example_output": "saved_exists: True non_empty: True keys: ['day', 'day_iso', 'methods', 'output_path']"
      },
      {
        "id": "api-plot_multiday_pnl",
        "aliases": [],
        "group": "tables_plots",
        "name": "plot_multiday_pnl",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "plot_multiday_pnl(output_path='olivie-output/multiday_l26_pnl.png', v6_root=None) -> dict[str, Any]",
        "return_type": "dict[str, Any]",
        "what_it_does": "Renders and saves a high-resolution PNG of cumulative 26-day panel PnL (L26) comparing the flagship strategies across fee and latency regimes.",
        "returns": "Summary dictionary containing the saved PNG path and cumulative panel metrics.",
        "params": [
          {
            "name": "output_path",
            "raw_name": "output_path",
            "default": "'olivie-output/multiday_l26_pnl.png'",
            "type": "str | Path",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Destination file path where the PNG chart will be saved."
          },
          {
            "name": "v6_root",
            "raw_name": "v6_root",
            "default": "None",
            "type": "str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom path to V6 artifact directory (None uses bundled audited panel data)."
          }
        ],
        "param_count": 2,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import pathlib, tempfile, tradingOlivie as to\n\nwith tempfile.TemporaryDirectory() as tmp:\n    out = pathlib.Path(tmp) / 'multiday.png'\n    res = to.plot_multiday_pnl(output_path=str(out))\n    print('saved_exists:', out.is_file(), 'non_empty:', out.stat().st_size > 10_000, 'n_days:', res['n_days'])",
        "example_output": "saved_exists: True non_empty: True n_days: 26"
      },
      {
        "id": "api-plot_evaluation_pnl",
        "aliases": [],
        "group": "tables_plots",
        "name": "plot_evaluation_pnl",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "plot_evaluation_pnl(methods='autodrive_xl_v40', scenario='base', save_path=None) -> Figure",
        "return_type": "Figure",
        "what_it_does": "Draws a Matplotlib Figure showing per-day and cumulative BTC profit for one or more audited methods from the 27-day evaluation panel.",
        "returns": "Matplotlib Figure object (display inline in notebooks or save via save_path).",
        "params": [
          {
            "name": "methods",
            "raw_name": "methods",
            "default": "'autodrive_xl_v40'",
            "type": "str | Sequence[str] | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Single method ID string (default 'autodrive_xl_v40') or list of method IDs to compare on one chart."
          },
          {
            "name": "scenario",
            "raw_name": "scenario",
            "default": "'base'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Scenario to plot ('base', 'higher_fees', 'longer_delay', or 'combined_stress')."
          },
          {
            "name": "save_path",
            "raw_name": "save_path",
            "default": "None",
            "type": "str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional file path to save the figure as PNG/SVG (None returns the Figure without writing)."
          }
        ],
        "param_count": 3,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import matplotlib.pyplot as plt, tradingOlivie as to\n\nfig = to.plot_evaluation_pnl(methods=['autodrive_xl_v40', 'autodrive_l_v40'], scenario='base')\nprint('axes count:', len(fig.axes))\nplt.close(fig)",
        "example_output": "axes count: 1"
      },
      {
        "id": "api-plot_session_pnl",
        "aliases": [],
        "group": "tables_plots",
        "name": "plot_session_pnl",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "plot_session_pnl(scenario_results, title=None, save_path=None) -> Figure",
        "return_type": "Figure",
        "what_it_does": "Plots intraday mark-to-market BTC profit and inventory curves from live backtest SessionResult objects across one or more scenarios.",
        "returns": "Matplotlib Figure showing equity curve and inventory trajectory.",
        "params": [
          {
            "name": "scenario_results",
            "raw_name": "scenario_results",
            "default": "(required)",
            "type": "Mapping[str, SessionResult]",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Dictionary mapping scenario names (e.g. 'base') to SessionResult objects (such as report.scenarios)."
          },
          {
            "name": "title",
            "raw_name": "title",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom chart title string."
          },
          {
            "name": "save_path",
            "raw_name": "save_path",
            "default": "None",
            "type": "str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional destination path to save the figure as PNG/SVG."
          }
        ],
        "param_count": 3,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import matplotlib.pyplot as plt, tradingOlivie as to\n\nds, tapes = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=180, seed=7)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\nreport = model.backtest(tapes, scenarios=('base',))\nfig = to.plot_session_pnl(report.scenarios, title='Synthetic Base Replay')\nprint('axes count:', len(fig.axes))\nplt.close(fig)",
        "example_output": "axes count: 1"
      },
      {
        "id": "api-write_pnl_explorer",
        "aliases": [],
        "group": "tables_plots",
        "name": "write_pnl_explorer",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "write_pnl_explorer(path, methods=None, scenario='base', day=None) -> Path",
        "return_type": "Path",
        "what_it_does": "Generates a standalone interactive HTML PnL Explorer report that opens in any browser with zero internet connection so you can zoom and compare audited methods.",
        "returns": "Path pointing to the generated self-contained HTML file.",
        "params": [
          {
            "name": "path",
            "raw_name": "path",
            "default": "(required)",
            "type": "str | Path",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Destination HTML file path (for example 'pnl_explorer.html')."
          },
          {
            "name": "methods",
            "raw_name": "methods",
            "default": "None",
            "type": "str | Sequence[str] | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional list of method IDs to highlight (None includes the core benchmark suite)."
          },
          {
            "name": "scenario",
            "raw_name": "scenario",
            "default": "'base'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Default fee/latency scenario opened initially ('base', 'higher_fees', 'longer_delay', or 'combined_stress')."
          },
          {
            "name": "day",
            "raw_name": "day",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional focus date string ('YYYYMMDD') to highlight on load."
          }
        ],
        "param_count": 4,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import pathlib, tempfile, tradingOlivie as to\n\nwith tempfile.TemporaryDirectory() as tmp:\n    out = to.write_pnl_explorer(pathlib.Path(tmp) / 'explorer.html', scenario='base')\n    print('html_exists:', out.is_file(), 'non_empty:', out.stat().st_size > 100_000)",
        "example_output": "html_exists: True non_empty: True"
      },
      {
        "id": "api-TradingAgent",
        "aliases": [
          "api-tradingagent"
        ],
        "group": "agents_mcp",
        "name": "TradingAgent",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "TradingAgent(name, role=AgentRole.SPECIALIST, model=None, models=(), instructions='', tools=(), memory=None, metadata=None) -> None",
        "return_type": "None",
        "what_it_does": "Defines a single named member of an AgentTeam — wrapping a trading model (or ensemble of models), its desk role, optional instructions, and optional tools.",
        "returns": "TradingAgent instance ready to pass into AgentTeam(agents=[...]).",
        "params": [
          {
            "name": "name",
            "raw_name": "name",
            "default": "(required)",
            "type": "str",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Unique human-readable identifier for this agent on the team (for example 'orderbook_analyst')."
          },
          {
            "name": "role",
            "raw_name": "role",
            "default": "AgentRole.SPECIALIST",
            "type": "AgentRole | str",
            "required": false,
            "kind": "keyword_only",
            "description": "Desk role enum (default AgentRole.SPECIALIST; other roles include CONSENSUS, CALIBRATION, REGIME, ARBITER, EXECUTION, SAFETY, and ADVISOR)."
          },
          {
            "name": "model",
            "raw_name": "model",
            "default": "None",
            "type": "Any",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional fitted model object or shorthand string ('olivie/<model-id>', 'ollama:<tag>', or 'deterministic')."
          },
          {
            "name": "models",
            "raw_name": "models",
            "default": "()",
            "type": "Sequence[Any]",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional tuple of multiple models when one specialist runs an internal sub-ensemble."
          },
          {
            "name": "instructions",
            "raw_name": "instructions",
            "default": "''",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional plain-English role description recorded in audit logs and governance traces."
          },
          {
            "name": "tools",
            "raw_name": "tools",
            "default": "()",
            "type": "Sequence[AgentTool | Callable[..., Any]]",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional tuple of AgentTool objects the agent is permitted to call."
          },
          {
            "name": "memory",
            "raw_name": "memory",
            "default": "None",
            "type": "DistilledEpisodicMemory | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional dedicated memory object (None uses the team's shared 3-tier memory store)."
          },
          {
            "name": "metadata",
            "raw_name": "metadata",
            "default": "None",
            "type": "Mapping[str, Any] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional dictionary of custom tags stored in execution audit traces."
          }
        ],
        "param_count": 8,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nagent = to.TradingAgent(\n    'lob_ridge',\n    model='olivie/ridge-langevin',\n    instructions='Score near-touch order-book pressure with Z2 symmetry.',\n)\nprint('agent:', agent.name, 'role:', agent.role.value)",
        "example_output": "agent: lob_ridge role: specialist"
      },
      {
        "id": "api-AgentTool",
        "aliases": [
          "api-agenttool"
        ],
        "group": "agents_mcp",
        "name": "AgentTool",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "AgentTool(name, func, description='') -> None",
        "return_type": "None",
        "what_it_does": "Wraps a plain Python function as a named, self-describing tool that a TradingAgent or LocalMCPToolBridge can invoke safely inside audit logs.",
        "returns": "AgentTool wrapper storing the tool's name, callable, and plain-English description.",
        "params": [
          {
            "name": "name",
            "raw_name": "name",
            "default": "(required)",
            "type": "str",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Short tool name (lowercase with underscores, e.g. 'spread_check')."
          },
          {
            "name": "func",
            "raw_name": "func",
            "default": "(required)",
            "type": "Callable[..., Any]",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Callable Python function executed when the tool is invoked."
          },
          {
            "name": "description",
            "raw_name": "description",
            "default": "''",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Short plain-English explanation of what the tool computes and returns."
          }
        ],
        "param_count": 3,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\ntool = to.AgentTool(\n    name='spread_bp',\n    func=lambda bid, ask: round(10_000.0 * (ask - bid) / ((ask + bid) / 2.0), 3),\n    description='Compute bid-ask spread in basis points.',\n)\nprint(tool.name, '->', tool.func(23000.0, 23001.0), 'bp')",
        "example_output": "spread_bp -> 0.435 bp"
      },
      {
        "id": "api-ExecutionHarness",
        "aliases": [
          "api-executionharness"
        ],
        "group": "agents_mcp",
        "name": "ExecutionHarness",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "ExecutionHarness(topology='deliberative_v3', scenarios=('base', 'higher_fees', 'longer_delay', 'combined_stress'), memory_s=1.0, max_participation_rate=0.25, participation_window_s=60.0, safety_shield=True, audit_fills=True, strict_causality=True, latency_jitter_ms=0.0, controller=None, use_refill_guard=False, realized_feedback_mode='off') -> None",
        "return_type": "None",
        "what_it_does": "Configures the shared simulation, consensus topology, and non-bypassable risk rules (+/-$1M inventory cap, participation limit, liquidity memory, and end-of-day flatten) for an AgentTeam.",
        "returns": "ExecutionHarness configuration object passed into AgentTeam(harness=...).",
        "params": [
          {
            "name": "topology",
            "raw_name": "topology",
            "default": "'deliberative_v3'",
            "type": "TopologyName",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Multi-agent workflow topology (e.g. 'minimal_flat', 'deliberative_v3', or 'adaptive_state_machine_v6')."
          },
          {
            "name": "scenarios",
            "raw_name": "scenarios",
            "default": "('base', 'higher_fees', 'longer_delay', 'combined_stress')",
            "type": "tuple[str, ...]",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Tuple of fee/latency stress scenarios evaluated during team replay."
          },
          {
            "name": "memory_s",
            "raw_name": "memory_s",
            "default": "1.0",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Exchange liquidity memory window in seconds (default 1.0s; 3.0s is the stricter depletion check)."
          },
          {
            "name": "max_participation_rate",
            "raw_name": "max_participation_rate",
            "default": "0.25",
            "type": "float | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Maximum fraction of observed market volume the team may consume in one window (default 0.25 = 25%)."
          },
          {
            "name": "participation_window_s",
            "raw_name": "participation_window_s",
            "default": "60.0",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Rolling time window in seconds over which max_participation_rate is enforced (default 60.0s)."
          },
          {
            "name": "safety_shield",
            "raw_name": "safety_shield",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True (strongly recommended), enforces hard +/-$1M inventory cap and 23:50 UTC flattening."
          },
          {
            "name": "audit_fills",
            "raw_name": "audit_fills",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, checks every simulated fill against causal book depth and exchange timestamps."
          },
          {
            "name": "strict_causality",
            "raw_name": "strict_causality",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, raises an error if any agent timestamp attempts to move backwards or peek ahead."
          },
          {
            "name": "latency_jitter_ms",
            "raw_name": "latency_jitter_ms",
            "default": "0.0",
            "type": "float",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional extra random network latency jitter in milliseconds (0.0 = deterministic replay)."
          },
          {
            "name": "controller",
            "raw_name": "controller",
            "default": "None",
            "type": "PreTrainedController | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional custom execution controller override (None uses the harness default)."
          },
          {
            "name": "use_refill_guard",
            "raw_name": "use_refill_guard",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "If True, pauses re-entry briefly after depleted book levels until liquidity refills."
          },
          {
            "name": "realized_feedback_mode",
            "raw_name": "realized_feedback_mode",
            "default": "'off'",
            "type": "Literal['off', 'directional', 'pooled']",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Whether completed fills adjust live trade sizing ('off' keeps sizing based purely on pre-trade forecasts)."
          }
        ],
        "param_count": 12,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nharness = to.ExecutionHarness(\n    topology='adaptive_state_machine_v6',\n    scenarios=('base',),\n    safety_shield=True,\n)\nprint('topology:', harness.topology, 'shield:', harness.safety_shield, 'memory_s:', harness.memory_s)",
        "example_output": "topology: adaptive_state_machine_v6 shield: True memory_s: 1.0"
      },
      {
        "id": "api-AgentTeam",
        "aliases": [
          "api-agentteam"
        ],
        "group": "agents_mcp",
        "name": "AgentTeam",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "AgentTeam(name='olivie_agent_team', harness=None, agents=(), instructions='', consensus=None, memory_store=None, max_rules=32, bm25_top_k=3) -> None",
        "return_type": "None",
        "what_it_does": "Top-level multi-agent desk orchestrator. Combine specialist agents with fluent builders (.with_adaptive_orchestration(), .with_news_curator(), .with_mcp_tools()) and execute via .run().",
        "returns": "AgentTeam instance ready to configure and execute with .run(...).",
        "params": [
          {
            "name": "name",
            "raw_name": "name",
            "default": "'olivie_agent_team'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Human-readable name for the desk recorded in reports and JSONL traces."
          },
          {
            "name": "harness",
            "raw_name": "harness",
            "default": "None",
            "type": "ExecutionHarness | None",
            "required": false,
            "kind": "keyword_only",
            "description": "ExecutionHarness specifying topology, scenarios, and safety shield rules (None uses default harness)."
          },
          {
            "name": "agents",
            "raw_name": "agents",
            "default": "()",
            "type": "Sequence[TradingAgent]",
            "required": false,
            "kind": "keyword_only",
            "description": "Sequence of TradingAgent specialists participating in consensus."
          },
          {
            "name": "instructions",
            "raw_name": "instructions",
            "default": "''",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional top-level desk mandate stored in governance logs."
          },
          {
            "name": "consensus",
            "raw_name": "consensus",
            "default": "None",
            "type": "ConsensusConfig | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional custom voting rule (None uses outlier-resistant Catoni averaging that ignores rogue predictions)."
          },
          {
            "name": "memory_store",
            "raw_name": "memory_store",
            "default": "None",
            "type": "DistilledEpisodicMemory | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional 3-tier agent memory store (short-term working memory, past dead-end lessons, and distilled rules)."
          },
          {
            "name": "max_rules",
            "raw_name": "max_rules",
            "default": "32",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Maximum distilled lessons kept in memory (default 32 keeps prompts compact)."
          },
          {
            "name": "bm25_top_k",
            "raw_name": "bm25_top_k",
            "default": "3",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Number of relevant past dead-end lessons retrieved per round via lightweight text search (default 3)."
          }
        ],
        "param_count": 8,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nteam = to.AgentTeam(\n    name='v6_quickstart_desk',\n    harness=to.ExecutionHarness(topology='adaptive_state_machine_v6', scenarios=('base',)),\n    agents=[to.TradingAgent('ridge_analyst', model='olivie/ridge-langevin')],\n)\nprint('team:', team.name, 'agents:', len(team.agents))",
        "example_output": "team: v6_quickstart_desk agents: 1"
      },
      {
        "id": "api-AgentTeam.run",
        "aliases": [
          "api-agentteam-run"
        ],
        "group": "agents_mcp",
        "name": "AgentTeam.run",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "AgentTeam.run(tapes=None, dataset=None, scores_by_agent=None, scenarios=None, n_snapshots=360, seed=7, run_governance=False, parallel=True, max_workers=None, specialist_priors=None, row_attenuation=None) -> AgentTeamRunReport",
        "return_type": "AgentTeamRunReport",
        "what_it_does": "Executes the entire multi-agent pipeline (specialists -> consensus -> causal drift/uncertainty gates -> safety shield -> exact-replay fills) on real or synthetic market data.",
        "returns": "AgentTeamRunReport containing scenario PnL, agent telemetry, consensus traces, and .to_decisions().",
        "params": [
          {
            "name": "tapes",
            "raw_name": "tapes",
            "default": "None",
            "type": "DayTapes | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional DayTapes or dict of DayTapes to replay (None auto-generates a fast synthetic day)."
          },
          {
            "name": "dataset",
            "raw_name": "dataset",
            "default": "None",
            "type": "Any",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional pre-built MarketDataset matching tapes."
          },
          {
            "name": "scores_by_agent",
            "raw_name": "scores_by_agent",
            "default": "None",
            "type": "Mapping[str, Mapping[str, Any]] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional dict of precomputed edge arrays per agent name (useful for fast ablation replays)."
          },
          {
            "name": "scenarios",
            "raw_name": "scenarios",
            "default": "None",
            "type": "Sequence[str] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional tuple overriding the harness scenarios (for example ('base',))."
          },
          {
            "name": "n_snapshots",
            "raw_name": "n_snapshots",
            "default": "360",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Snapshot count used when auto-generating synthetic tapes (default 360)."
          },
          {
            "name": "seed",
            "raw_name": "seed",
            "default": "7",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Random seed for reproducible synthetic tapes and specialist draws."
          },
          {
            "name": "run_governance",
            "raw_name": "run_governance",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, runs the optional local-LLM governance claim check after replay."
          },
          {
            "name": "parallel",
            "raw_name": "parallel",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, evaluates independent specialist agents concurrently across worker threads."
          },
          {
            "name": "max_workers",
            "raw_name": "max_workers",
            "default": "None",
            "type": "int | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional cap on concurrent specialist threads (None picks a safe CPU default)."
          },
          {
            "name": "specialist_priors",
            "raw_name": "specialist_priors",
            "default": "None",
            "type": "NDArray[np.floating[Any]] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional dict of initial reliability weights per specialist name."
          },
          {
            "name": "row_attenuation",
            "raw_name": "row_attenuation",
            "default": "None",
            "type": "NDArray[np.floating[Any]] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional per-timestamp confidence multiplier array (0..1) from an external gate."
          }
        ],
        "param_count": 11,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nteam = to.AgentTeam(\n    name='demo_desk',\n    harness=to.ExecutionHarness(topology='minimal_flat', scenarios=('base',)),\n    agents=[to.TradingAgent('ridge_analyst', model='olivie/ridge-langevin')],\n)\nreport = team.run(n_snapshots=160, seed=7, parallel=False)\nprint('topology:', report.topology, 'scenarios:', list(report.scenarios))",
        "example_output": "topology: minimal_flat scenarios: ['base']"
      },
      {
        "id": "api-AgentTeamRunReport.to_decisions",
        "aliases": [
          "api-agentteamrunreport-to_decisions"
        ],
        "group": "agents_mcp",
        "name": "AgentTeamRunReport.to_decisions",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "AgentTeamRunReport.to_decisions(scenario='base', include_holds=False) -> ExecutedDecisionStream",
        "return_type": "ExecutedDecisionStream",
        "what_it_does": "Extracts a clean executed BUY / SELL / HOLD trade table from an AgentTeamRunReport so you can audit exactly what the multi-agent desk traded and reconcile net BTC profit.",
        "returns": "ExecutedDecisionStream with .summary(), .to_dataframe(), and exact net BTC reconciliation.",
        "params": [
          {
            "name": "scenario",
            "raw_name": "scenario",
            "default": "'base'",
            "type": "str",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Scenario name to inspect (default 'base')."
          },
          {
            "name": "include_holds",
            "raw_name": "include_holds",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, keeps HOLD rows alongside executed BUY/SELL fills."
          }
        ],
        "param_count": 2,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nteam = to.AgentTeam(\n    name='demo_desk',\n    harness=to.ExecutionHarness(topology='minimal_flat', scenarios=('base',)),\n    agents=[to.TradingAgent('ridge_analyst', model='olivie/ridge-langevin')],\n)\nreport = team.run(n_snapshots=160, seed=7, parallel=False)\ndec = report.to_decisions('base')\ns = dec.summary()\nprint('team orders:', s['n_orders'], 'flat:', s['flat_at_cutoff'])",
        "example_output": "team orders: 0 flat: True"
      },
      {
        "id": "api-LocalMCPToolBridge",
        "aliases": [
          "api-localmcptoolbridge"
        ],
        "group": "agents_mcp",
        "name": "LocalMCPToolBridge",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "LocalMCPToolBridge(registry=None, policy=None, bus=None, sender='local_mcp_bridge') -> None",
        "return_type": "None",
        "what_it_does": "In-process Model Context Protocol (MCP 2025-06-18 JSON-RPC 2.0) server bridge exposing tradingOlivie's read-only benchmark, topology, and safety tools behind a strict allowlist sandbox.",
        "returns": "LocalMCPToolBridge object supporting .call(name, arguments), .as_agent_tools(), .read_resource(uri), and .registry.list_tools().",
        "params": [
          {
            "name": "registry",
            "raw_name": "registry",
            "default": "None",
            "type": "MCPToolRegistry | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional MCPToolRegistry of allowed tools (None loads the built-in 8 read-only Olivie tools)."
          },
          {
            "name": "policy",
            "raw_name": "policy",
            "default": "None",
            "type": "CausalSandboxPolicy | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional MCPSandboxPolicy controlling read-only enforcement, argument size limits, and tool allowlists."
          },
          {
            "name": "bus",
            "raw_name": "bus",
            "default": "None",
            "type": "MessageBus | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional swarm MessageBus where tool-call audit envelopes are published."
          },
          {
            "name": "sender",
            "raw_name": "sender",
            "default": "'local_mcp_bridge'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Agent/component identifier stamped onto emitted audit messages (default 'local_mcp_bridge')."
          }
        ],
        "param_count": 4,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import tradingOlivie as to\n\nbridge = to.LocalMCPToolBridge()\ntools = [t['name'] for t in bridge.registry.list_tools()]\ninfo = bridge.call('olivie_agents_info', {})\nprint('mcp tools:', len(tools), 'version:', info['version'])",
        "example_output": "mcp tools: 8 version: 3.2.0"
      },
      {
        "id": "api-export_model_to_onnx",
        "aliases": [],
        "group": "onnx_studio",
        "name": "export_model_to_onnx",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "export_model_to_onnx(model, output_path, seq_len=16, opset_version=17, verify=True, atol=0.0001) -> OnnxExportReport",
        "return_type": "OnnxExportReport",
        "what_it_does": "Exports any fitted tradingOlivie model to a portable ONNX opset-17 graph (zero pickle) and optionally checks numerical parity against PyTorch / NumPy on the spot.",
        "returns": "OnnxExportReport containing the saved ONNX path, max absolute numerical diff, and parity status.",
        "params": [
          {
            "name": "model",
            "raw_name": "model",
            "default": "(required)",
            "type": "Any",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Fitted OliviePreTrainedModel instance to export."
          },
          {
            "name": "output_path",
            "raw_name": "output_path",
            "default": "(required)",
            "type": "str | Path",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Destination .onnx file path on disk."
          },
          {
            "name": "seq_len",
            "raw_name": "seq_len",
            "default": "16",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Temporal sequence window length baked into dynamic/sample export tracing (default 16)."
          },
          {
            "name": "opset_version",
            "raw_name": "opset_version",
            "default": "17",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "ONNX file format version (17 is the standard version supported across runtimes)."
          },
          {
            "name": "verify",
            "raw_name": "verify",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), runs ONNX Runtime on a probe batch and checks max numeric difference against atol."
          },
          {
            "name": "atol",
            "raw_name": "atol",
            "default": "0.0001",
            "type": "float",
            "required": false,
            "kind": "keyword_only",
            "description": "Maximum allowed numeric difference (in bp) between Python and ONNX outputs during the parity check (default 0.0001 bp)."
          }
        ],
        "param_count": 6,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import pathlib, tempfile, tradingOlivie as to\n\nds, _ = to.generate_synthetic_market_dataset(days=('20230130',), n_snapshots=160, seed=7)\nmodel = to.AutoModel.from_config(to.AutoConfig.for_model('ridge_langevin')).fit(ds)\nwith tempfile.TemporaryDirectory() as tmp:\n    rep = to.export_model_to_onnx(model, pathlib.Path(tmp) / 'ridge.onnx', verify=True)\n    print('onnx_exists:', pathlib.Path(rep.onnx_path).is_file(), 'parity_ok:', float(rep.max_abs_diff) < 1e-4)",
        "example_output": "onnx_exists: True parity_ok: True"
      },
      {
        "id": "api-compile_cpp_engine",
        "aliases": [],
        "group": "onnx_studio",
        "name": "compile_cpp_engine",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "compile_cpp_engine(build_dir=None, source_dir=None, build_type='Release', link_ort=False, force_rebuild=False) -> Path",
        "return_type": "Path",
        "what_it_does": "Compiles the native C++20 inference shared library via CMake so exported ONNX models can run with sub-millisecond latency outside Python's Global Interpreter Lock (GIL).",
        "returns": "Path to the CMake build directory containing the compiled native shared library (libtrading_olivie_cpp.dylib on macOS, libtrading_olivie_cpp.so on Linux, or .dll on Windows).",
        "params": [
          {
            "name": "build_dir",
            "raw_name": "build_dir",
            "default": "None",
            "type": "str | Path | None",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Optional CMake build folder (None uses a clean cache folder under the user cache directory)."
          },
          {
            "name": "source_dir",
            "raw_name": "source_dir",
            "default": "None",
            "type": "str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional path to the C++ source directory (None locates the package's bundled cpp/ folder)."
          },
          {
            "name": "build_type",
            "raw_name": "build_type",
            "default": "'Release'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "CMake optimization profile (default 'Release' for maximum speed)."
          },
          {
            "name": "link_ort",
            "raw_name": "link_ort",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, links directly against the local ONNX Runtime C API dynamic library."
          },
          {
            "name": "force_rebuild",
            "raw_name": "force_rebuild",
            "default": "False",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, recompiles even if a built shared library already exists."
          }
        ],
        "param_count": 5,
        "runnable": false,
        "requires_external_data": true,
        "example_code": "import tradingOlivie as to\n\nbuild_dir = to.compile_cpp_engine(build_type='Release')\nprint('Compiled C++20 build directory:', build_dir)",
        "example_output": "Compiled C++20 build directory: .../cpp_build  # contains libtrading_olivie_cpp.{dylib,so}"
      },
      {
        "id": "api-CppOnnxPredictor",
        "aliases": [
          "api-cpponnxpredictor"
        ],
        "group": "onnx_studio",
        "name": "CppOnnxPredictor",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "CppOnnxPredictor(bundle_or_onnx_path, lib_path=None, intra_op_threads=1, inter_op_threads=1, auto_compile=True) -> None",
        "return_type": "None",
        "what_it_does": "High-speed C++20 + ONNX Runtime inference wrapper that scores order-book feature batches using a compiled native library and an exported .onnx model.",
        "returns": "CppOnnxPredictor instance supporting .predict(features_array) -> NumPy edge array.",
        "params": [
          {
            "name": "bundle_or_onnx_path",
            "raw_name": "bundle_or_onnx_path",
            "default": "(required)",
            "type": "str | Path",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Path to an exported .onnx file or directory containing an ONNX model bundle."
          },
          {
            "name": "lib_path",
            "raw_name": "lib_path",
            "default": "None",
            "type": "str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional explicit path to the compiled C++20 shared library (None auto-locates it)."
          },
          {
            "name": "intra_op_threads",
            "raw_name": "intra_op_threads",
            "default": "1",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "CPU threads used inside a single ONNX math operation (default 1 keeps microsecond latency steady)."
          },
          {
            "name": "inter_op_threads",
            "raw_name": "inter_op_threads",
            "default": "1",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "CPU threads used across parallel graph branches (default 1 keeps latency jitter minimal)."
          },
          {
            "name": "auto_compile",
            "raw_name": "auto_compile",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True, compiles the C++20 library automatically if it has not been built yet."
          }
        ],
        "param_count": 5,
        "runnable": false,
        "requires_external_data": true,
        "example_code": "import tradingOlivie as to\n\npredictor = to.CppOnnxPredictor('./ridge.onnx', intra_op_threads=1, auto_compile=True)\nprint('Ready C++20 predictor:', type(predictor).__name__)",
        "example_output": "Ready C++20 predictor: CppOnnxPredictor  # (requires compiled C++20 library + .onnx file)"
      },
      {
        "id": "api-export_static_webapp",
        "aliases": [],
        "group": "onnx_studio",
        "name": "export_static_webapp",
        "module": "tradingOlivie.webapp",
        "import_stmt": "from tradingOlivie.webapp import export_static_webapp",
        "signature": "export_static_webapp(out_dir, repo_root=None, static_dir=None, suite=None) -> dict[str, Any]",
        "return_type": "dict[str, Any]",
        "what_it_does": "Exports the entire self-contained Olivie Quantitative Studio site (Live Studio index.html, Documentation Portal docs.html, and 50-Card Methods Book book.html) ready for GitHub Pages or offline viewing with zero external CDNs.",
        "returns": "Manifest dictionary listing exported version, file inventory, docs_exported flag, and hygiene status.",
        "params": [
          {
            "name": "out_dir",
            "raw_name": "out_dir",
            "default": "(required)",
            "type": "Path | str",
            "required": true,
            "kind": "positional_or_keyword",
            "description": "Destination directory where the static website bundle (index.html, docs.html, book.html, static/) is written."
          },
          {
            "name": "repo_root",
            "raw_name": "repo_root",
            "default": "None",
            "type": "Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional repository root used to locate audited benchmark artifacts (None auto-detects)."
          },
          {
            "name": "static_dir",
            "raw_name": "static_dir",
            "default": "None",
            "type": "Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional override directory for static HTML/CSS/JS assets (None uses the package's bundled static/)."
          },
          {
            "name": "suite",
            "raw_name": "suite",
            "default": "None",
            "type": "ResidentModelSuite | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional pre-warmed ResidentModelSuite instance to reuse during export."
          }
        ],
        "param_count": 4,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import pathlib, tempfile\nfrom tradingOlivie.webapp import export_static_webapp\n\nwith tempfile.TemporaryDirectory() as tmp:\n    manifest = export_static_webapp(pathlib.Path(tmp) / 'site')\n    print('version:', manifest['version'], 'docs_exported:', manifest['docs_exported'], 'files>=500:', len(manifest['files']) >= 500)",
        "example_output": "version: 3.2.0 docs_exported: True files>=500: True"
      },
      {
        "id": "api-OlivieWebServer",
        "aliases": [
          "api-oliviewebserver"
        ],
        "group": "onnx_studio",
        "name": "OlivieWebServer",
        "module": "tradingOlivie.webapp",
        "import_stmt": "from tradingOlivie.webapp import OlivieWebServer",
        "signature": "OlivieWebServer(host='127.0.0.1', port=8080, workers=2, warmup_on_init=True, state=None) -> None",
        "return_type": "None",
        "what_it_does": "Starts the local Olivie Quantitative Studio HTTP server hosting Live Studio (/), Documentation Portal (/docs), Methods Book (/book), and live benchmark/simulation APIs.",
        "returns": "Async OlivieWebServer instance with await server.start(), server.bound_port, and await server.close().",
        "params": [
          {
            "name": "host",
            "raw_name": "host",
            "default": "'127.0.0.1'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Network interface to bind to (default '127.0.0.1' keeps the server private on your machine)."
          },
          {
            "name": "port",
            "raw_name": "port",
            "default": "8080",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "TCP port number (default 8080; pass 0 to let the operating system pick any free port)."
          },
          {
            "name": "workers",
            "raw_name": "workers",
            "default": "2",
            "type": "int",
            "required": false,
            "kind": "keyword_only",
            "description": "Number of background worker threads handling live simulation requests (default 2)."
          },
          {
            "name": "warmup_on_init",
            "raw_name": "warmup_on_init",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), pre-loads default studio models at startup for instant first-click responses."
          },
          {
            "name": "state",
            "raw_name": "state",
            "default": "None",
            "type": "OlivieWebAppState | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional pre-initialized OlivieWebAppState object to share across HTTP and ASGI apps."
          }
        ],
        "param_count": 5,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import asyncio, urllib.request\nfrom tradingOlivie.webapp import OlivieWebServer\n\nasync def demo():\n    srv = OlivieWebServer(host='127.0.0.1', port=0, workers=1, warmup_on_init=False)\n    await srv.start()\n    try:\n        def _fetch():\n            with urllib.request.urlopen(f'http://127.0.0.1:{srv.bound_port}/docs', timeout=5) as r:\n                return r.status\n        print('GET /docs status:', await asyncio.to_thread(_fetch))\n    finally:\n        await srv.close()\n\nasyncio.run(demo())",
        "example_output": "GET /docs status: 200"
      },
      {
        "id": "api-build_submission_zip",
        "aliases": [],
        "group": "onnx_studio",
        "name": "build_submission_zip",
        "module": "tradingOlivie",
        "import_stmt": "import tradingOlivie as to",
        "signature": "build_submission_zip(output_path='olivie-output/tradingOlivie_solution.zip', include_source=True, include_notebooks=True, include_charts=True, include_taxonomy=True, include_docs=True, session_result=None, day='20230201', author='Daniil Emtsev', recipient=None, repo_root=None) -> SubmissionBundleReport",
        "return_type": "SubmissionBundleReport",
        "what_it_does": "Packages a clean, self-contained, pre-seal hygiene-audited tradingOlivie_solution.zip archive containing the Proprietary Evaluation-Only LICENSE, executive README_REVIEWER.md, standalone run_solution.py verifier, SHA-256 MANIFEST.json, PnL/position charts, high-resolution methods taxonomy PNG & vector PDF, 101-row audited methods_table.csv, and optional notebooks/docs/source.",
        "returns": "SubmissionBundleReport with output_path, version, file_count, zip_sha256, hygiene_passed, prompt_history_included, and manifest.",
        "params": [
          {
            "name": "output_path",
            "raw_name": "output_path",
            "default": "'olivie-output/tradingOlivie_solution.zip'",
            "type": "str | Path",
            "required": false,
            "kind": "positional_or_keyword",
            "description": "Destination path for the generated ZIP archive (default 'olivie-output/tradingOlivie_solution.zip')."
          },
          {
            "name": "include_source",
            "raw_name": "include_source",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), includes clean installable src/, cpp/, tests/, and pyproject.toml when running from a checkout."
          },
          {
            "name": "include_notebooks",
            "raw_name": "include_notebooks",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), bundles the 5 live-executed Colab/Jupyter .ipynb notebooks when present."
          },
          {
            "name": "include_charts",
            "raw_name": "include_charts",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), generates and includes Position+PnL, 1-day PnL, and multi-day L26 PnL PNG charts."
          },
          {
            "name": "include_taxonomy",
            "raw_name": "include_taxonomy",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), bundles both the 300 DPI PNG and vector PDF High-Resolution Methods Taxonomy diagrams."
          },
          {
            "name": "include_docs",
            "raw_name": "include_docs",
            "default": "True",
            "type": "bool",
            "required": false,
            "kind": "keyword_only",
            "description": "If True (default), includes README.md and key executive markdown audit/methodology documents when present."
          },
          {
            "name": "session_result",
            "raw_name": "session_result",
            "default": "None",
            "type": "SessionResult | Mapping[str, SessionResult] | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional live SessionResult, BacktestReport, or scenario mapping to plot live position/PnL curves and export executed decision CSVs."
          },
          {
            "name": "day",
            "raw_name": "day",
            "default": "'20230201'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Reference UTC session date in YYYYMMDD or YYYY-MM-DD format used for chart and summary naming (default '20230201')."
          },
          {
            "name": "author",
            "raw_name": "author",
            "default": "'Daniil Emtsev'",
            "type": "str",
            "required": false,
            "kind": "keyword_only",
            "description": "Author attribution written into LICENSE, README_REVIEWER.md, and MANIFEST.json (default 'Daniil Emtsev')."
          },
          {
            "name": "recipient",
            "raw_name": "recipient",
            "default": "None",
            "type": "str | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional evaluator or organization name prepended as a clear evaluation-only header inside the bundled LICENSE."
          },
          {
            "name": "repo_root",
            "raw_name": "repo_root",
            "default": "None",
            "type": "str | Path | None",
            "required": false,
            "kind": "keyword_only",
            "description": "Optional explicit repository checkout directory (auto-detected by default; falls back gracefully in isolated wheel installs)."
          }
        ],
        "param_count": 11,
        "runnable": true,
        "requires_external_data": false,
        "example_code": "import pathlib, tempfile\nimport tradingOlivie as to\n\nwith tempfile.TemporaryDirectory() as tmp:\n    out_zip = pathlib.Path(tmp) / 'tradingOlivie_solution.zip'\n    rep = to.build_submission_zip(\n        out_zip,\n        include_source=False,\n        include_notebooks=False,\n        include_docs=False,\n        recipient='Review Committee',\n    )\n    print(\n        'version:', rep.version,\n        'hygiene:', rep.hygiene_passed,\n        'prompt_history:', rep.prompt_history_included,\n        'files>=9:', rep.file_count >= 9,\n    )",
        "example_output": "version: 3.2.0 hygiene: True prompt_history: False files>=9: True"
      }
    ],
    "stats": {
      "api_count": 51,
      "group_count": 7,
      "param_count": 304,
      "runnable_count": 45
    }
  },
  "chapters": [
    {
      "number": 1,
      "id": "1-installation",
      "aliases": [
        "install-and-run-a-model",
        "install-the-library"
      ],
      "title": "1. Installation",
      "title_text": "1. Installation",
      "short_title": "Installation",
      "est_minutes": 1,
      "plain_english": {
        "summary": "Think of tradingOlivie as a complete toolbox for short-term Bitcoin trading: it reads raw order-book snapshots, predicts whether buying or selling will beat fees over the next few minutes, and simulates every fill on a realistic exchange clock.",
        "takeaway": "Start here to install the package, inspect the headline results on the February 1 benchmark day and the 26-day panel, and pick the workflow that matches your goal."
      },
      "intro_blocks": [
        {
          "type": "paragraph",
          "md": "Clone and install `tradingOlivie` (Python 3.11+; `fast` extra accelerates parsing raw recordings), then verify the package version, registered multi-agent topologies, and stdlib MCP `2025-06-18` tools:"
        },
        {
          "type": "code",
          "language": "bash",
          "code": "git clone https://github.com/daniil-777/tradingOlivie.git\ncd tradingOlivie\npython3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install '.[fast]'\npython -c \"import tradingOlivie; print(tradingOlivie.__name__, tradingOlivie.__version__)\"\npython -m tradingOlivie.cli agents info\npython -m tradingOlivie.cli agents mcp-serve --list-tools",
          "output": {
            "label": "Output (excerpt)",
            "text": "tradingOlivie 3.2.0\n{\"subsystem\": \"tradingOlivie.agents\", \"topologies\": [\"adaptive_state_machine_v6\", \"...\"], \"dead_end_count\": 12}\n{\"protocolVersion\": \"2025-06-18\", \"server\": \"tradingOlivie-mcp\", \"tools\": [\"... 8 tools ...\"]}",
            "default_open": true
          }
        }
      ],
      "sections": []
    },
    {
      "number": 2,
      "id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "aliases": [
        "quickstart"
      ],
      "title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "title_text": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "short_title": "Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "est_minutes": 5,
      "plain_english": {
        "summary": "You do not have to train anything from scratch to start testing. Load the published checkpoint, run a prediction on a market day, and call .to_decisions() to get a clean table of BUY, SELL, and HOLD actions with limit prices and expected profit.",
        "takeaway": "Covers loading pretrained models, decoding simple decisions, inspecting the compact edge surface, and running custom backtests or the adaptive XL bundle."
      },
      "intro_blocks": [
        {
          "type": "paragraph",
          "md": "**Adaptive Execution XL** earned **+1.466350 BTC after fees** on February 1, 2023, the highest base-account PnL among the seven published methods (fitted on January 30 alone; 5 ms latency, 0.005% BitMEX fee). On `L26` (`read once on L26`), **V6 Adaptive Multi-Agent** (`adaptive_state_machine_v6`) recorded **+23.041 / +20.738 BTC** (`1s/3s`) in Track 1 (`fitted on 2023-01-30 alone`, task-eligible) and **+24.148 / +22.074 BTC** in Track 2 (`data up to 2023-01-30, not task-eligible`). [Compare methods](./static/overview-figures/scenario-pnl.csv) · [Reproduce XL](#predict-directly-from-the-published-checkpoint) · [V6 Report](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_V6_RESEARCH_REPORT.md)"
        }
      ],
      "sections": [
        {
          "id": "load-the-original-text-recordings",
          "aliases": [],
          "title": "Load the original text recordings",
          "title_text": "Load the original text recordings",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Copy the BitMEX training-file link from **Market data** and paste it at the prompt (or set `OLIVIE_RAW_TAPES_DIR` to the folder holding `20230130/` and `20230201/` and skip this block):"
            },
            {
              "type": "code",
              "language": "bash",
              "code": "printf 'Paste the BitMEX training-file URL and press Enter:\\n'\nread -r task_recording_url\nexport OLIVIE_RAW_S3_BASE_URL=\"${task_recording_url%/*}\"\nprintf 'Recording source configured.\\n'",
              "output": {
                "label": "Output (prompt and confirmation)",
                "text": "Paste the BitMEX training-file URL and press Enter:\nRecording source configured.",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "The four gzip files (`bitmex_XBTUSD_<day>_depth10.txt.gz` and `deribit_BTC-PERPETUAL_<day>_depth10.txt.gz`, 638 MiB total, SHA-256 checked) parse into ~6 GiB of memory-mapped columns:"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import os\nfrom pathlib import Path\n\nimport torch\nimport tradingOlivie\n\nraw = Path(os.environ.get(\"OLIVIE_RAW_TAPES_DIR\", \"recordings\")).expanduser()\ncache = Path(os.environ.get(\"OLIVIE_README_CACHE\", \"recording-cache\")).expanduser()\ntrain_day = os.environ.get(\"OLIVIE_TRAIN_DAY\", \"20230130\")\ntest_day = os.environ.get(\"OLIVIE_TEST_DAY\", \"20230201\")\nif train_day >= test_day:\n    raise ValueError(\"The test day must follow the training day (YYYYMMDD).\")\n\ndef load_day(day):\n    folder = raw / day\n    if day in {\"20230130\", \"20230201\"}:\n        folder = tradingOlivie.fetch_task_recordings(day, raw)\n    return tradingOlivie.read_task_day(folder, day, work_dir=cache)\n\ntrain_tape, test_tape = load_day(train_day), load_day(test_day)\nfor tape in (train_tape, test_tape):\n    print(tape.day, \"book events per venue:\", *(len(v.book_recv_ns) for v in tape.venues))",
              "output": {
                "label": "Output",
                "text": "20230130 book events per venue: 6042578 9978023\n20230201 book events per venue: 5088338 9525308",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "predict-directly-from-the-published-checkpoint",
          "aliases": [],
          "title": "Predict directly from the published checkpoint",
          "title_text": "Predict directly from the published checkpoint",
          "blocks": [
            {
              "type": "paragraph",
              "md": "The v2.6.0 release bundles a nine-family ensemble fitted on January 30, 2023; XL adds a tree family, online calibration, and a margin supervisor. [Release weights](https://github.com/daniil-777/tradingOlivie/releases/tag/v2.6.0) · [Full XL pipeline](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_XL.md)"
            },
            {
              "type": "details",
              "summary": "Download and verify the published weights (37 MiB, once)",
              "summary_text": "Download and verify the published weights (37 MiB, once)",
              "blocks": [
                {
                  "type": "paragraph",
                  "md": "Sign in to GitHub CLI with repo access, or place the release ZIP in `olivie-weights/` first:"
                },
                {
                  "type": "code",
                  "language": "python",
                  "code": "import hashlib\nimport subprocess\nfrom pathlib import Path\nfrom zipfile import ZipFile\n\nrelease = Path(\"olivie-weights\")\nrelease.mkdir(exist_ok=True)\narchive = release / \"olivie-xl-weights-v2.6.0.zip\"\ndigest = \"f267dc59c56f345134a92829d15f644dd81803fd8f80df07c91caf271a29f1ef\"\nif not archive.exists():\n    subprocess.run([\"gh\", \"release\", \"download\", \"v2.6.0\", \"--repo\", \"daniil-777/tradingOlivie\",\n                    \"--pattern\", archive.name, \"--dir\", str(release)], check=True)\nwith archive.open(\"rb\") as stream:\n    if hashlib.file_digest(stream, \"sha256\").hexdigest() != digest:\n        raise ValueError(\"The checkpoint archive differs from the published release checksum\")\nwith ZipFile(archive) as files:\n    for name in files.namelist():\n        if name.startswith(\"xl-bundle/\"):\n            files.extract(name, release)\nprint(\"Checkpoint SHA-256:\", digest)",
                  "output": {
                    "label": "Output",
                    "text": "Checkpoint SHA-256: f267dc59c56f345134a92829d15f644dd81803fd8f80df07c91caf271a29f1ef",
                    "default_open": true
                  }
                }
              ]
            },
            {
              "type": "code",
              "language": "python",
              "code": "from pathlib import Path\nimport tradingOlivie as to\n\ncheckpoint = Path(\"olivie-weights/xl-bundle/champion/trackA_de_upgraded\")\nensemble = to.TradingStrategy.from_pretrained(checkpoint, device=\"cpu\", require_champion_weights=True)\nprediction = ensemble.predict(test_tape)\nprint(\"Published ensemble:\", prediction.edge_bp.shape)",
              "output": {
                "label": "Output",
                "text": "Published ensemble: (89700, 2, 2, 6)",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "`prediction` is a `ModelPrediction` (supports both `prediction[\"edge_bp\"]` and `prediction.edge_bp`) holding calibrated expected taker edge in basis points before taker fees (`edge_bp`, `float32` `(89700, 2, 2, 6)`), UTC nanosecond timestamps (`timestamps_ns`, `(N,)`), touch edge (`edge_30s_bp`, `(N, 2)`), tail edge (`edge_tail_bp`, `(N, 2, 2)`), and dispersion (`edge_std_bp`, `(N, 2, 2)`). The 4 axes of `edge_bp` ([constants.py](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/constants.py)) are:"
            },
            {
              "type": "list",
              "ordered": false,
              "items": [
                "**`89700`**: causal forecast timestamps (order-book snapshots across `2023-02-01`).",
                "**`2`**: trade sides (`0 = buy`, `1 = sell`).",
                "**`2`**: one-way latencies `LATENCY_MS = (5, 50)` (`5 ms` and `50 ms`).",
                "**`6`**: IOC limit-price aggressiveness tiers `LIMIT_TICKS = (0, 1, 2, 4, 8, 16)` ticks past the opposite best quote."
              ]
            },
            {
              "type": "paragraph",
              "md": "Turn `prediction` directly into a human-readable open-loop `BUY`/`SELL`/`HOLD` stream (`SignalDecisionStream`) or a `3×`-smaller 4-channel `(N, 2, 4)` surface (`CompactEdgeSurface`) with one call:"
            },
            {
              "type": "code",
              "language": "python",
              "code": "# 1) Open-loop BUY / SELL / HOLD signal stream (Z2-equivariant; .to_csv() / .to_dataframe())\nsignals = prediction.to_decisions(scenario=\"base\")\ns = signals.summary()\n# 2) Compact 4-channel (N, 2, 4) surface: buy_touch_bp, sell_touch_bp, walk_slope_bp, edge_std_bp\ncompact = prediction.to_compact_surface(max_k=2)\n# Direct raw slice when needed: edge[:, side(0=buy/1=sell), lat(0=5ms/1=50ms), tick_idx]\nbuy_5ms_touch = prediction[\"edge_bp\"][:, 0, 0, 0]\nprint(\n    f\"signals={s['n_steps']} (buy={s['n_buy']} sell={s['n_sell']} hold={s['n_hold']}) | \"\n    f\"compact={compact.surface.shape} | touch_mean={float(buy_5ms_touch.mean()):+.2f} bp\"\n)",
              "output": {
                "label": "Output",
                "text": "signals=89700 (buy=29072 sell=29736 hold=30892) | compact=(89700, 2, 4) | touch_mean=-1.08 bp",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "To reproduce the headline result, load all ten families and the XL policy from `olivie-weights/xl-bundle`, replay `test_day`, plot all four accounts, and inspect the stateful executed order log (`ExecutedDecisionStream`):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "from pathlib import Path\nfrom tradingOlivie.autodrive import AutodrivePipeline\n\nxl = AutodrivePipeline.from_bundle(Path(\"olivie-weights/xl-bundle\"), tier=\"XL\")\nsession = xl.run_day(raw / test_day, day=test_day, mode=\"new_day\", work_dir=cache)\nto.plot_session_pnl(session.sessions, title=\"Adaptive Execution XL\", save_path=\"olivie-output/adaptive-xl-pnl.png\")\nfor account, pnl in session.pnl_btc.items():\n    print(f\"{account:16} {pnl:+.6f} BTC\")\nex = session.to_decisions(\"base\").summary()\nprint(f\"Executed base orders: {ex['n_orders']} (buy={ex['n_buy']} sell={ex['n_sell']} close={ex['n_close']}) | flat={ex['flat_at_cutoff']}\")",
              "output": {
                "label": "Output",
                "text": "base             +1.466350 BTC\nhigher_fees      +0.673759 BTC\nlonger_delay     -0.419186 BTC\ncombined_stress  +0.642194 BTC\nExecuted base orders: 14908 (buy=3894 sell=3563 close=7451) | flat=True",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "[Open the XL PnL chart at full size](./static/docs-figures/quickstart/adaptive-xl-pnl.png) · Why the model predicts a surface while `.to_decisions()` & `.to_compact_surface()` expose clean `BUY`/`SELL`/`HOLD` & `3×`-compact views (`2023-02-01` paired ablation: `k>=4` `0.000000 BTC` delta, `compact_4ch_linear` `-0.041 BTC`, pure touch-only `-1.403 BTC`): [Output Simplification Research](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OUTPUT_SIMPLIFICATION_RESEARCH.md)."
            }
          ]
        },
        {
          "id": "plot-pnl-on-one-day-2023-02-01",
          "aliases": [],
          "title": "Plot PnL on One Day (`2023-02-01`)",
          "title_text": "Plot PnL on One Day (2023-02-01)",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Self-contained checkout plot (**zero external tapes needed**): intraday base curves (`00:00–24:00 UTC`) + audited 4-scenario & `Sum4` bars (`XL_REF`, `V4 Anchor`, `V6 Track 1 Primary` [`fitted on 2023-01-30 alone`], `V6 Track 2 Primary` [`data up to 2023-01-30, not task-eligible`]):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie\n\none_day = tradingOlivie.plot_one_day_pnl(\"olivie-output/one_day_pnl.png\", day=\"20230201\")\nprint(f\"Saved {one_day['output_path']}\")\nfor row in one_day[\"methods\"]:\n    print(f\"  {row['label']}: base={row['base']:+.4f} BTC | sum4={row['sum4']:+.4f} BTC\")",
              "output": {
                "label": "Output",
                "text": "Saved olivie-output/one_day_pnl.png\n  XL_REF (fitted on 2023-01-30 alone): base=+1.4663 BTC | sum4=+2.3631 BTC\n  V4 Anchor (fitted on 2023-01-30 alone): base=+1.5120 BTC | sum4=+2.3781 BTC\n  V6 Track 1 Primary (fitted on 2023-01-30 alone): base=+1.4270 BTC | sum4=+2.4367 BTC\n  V6 Track 2 Primary (data up to 2023-01-30, not task-eligible): base=+1.4474 BTC | sum4=+1.4046 BTC",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "plot-pnl-across-several-days-l26-26-sessions-2023-02-012025-03-01",
          "aliases": [],
          "title": "Plot PnL Across Several Days (`L26`, 26 Sessions `2023-02-01..2025-03-01`)",
          "title_text": "Plot PnL Across Several Days (L26, 26 Sessions 2023-02-01..2025-03-01)",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Cumulative `L26` `Sum4` curves (marking the `2024-08-01` `$0.10` tick boundary) + per-session bars across top methods and diagnostic `V6 Track 2 Anytime-60` (`read once on L26`, **zero external tapes needed**):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie\n\nmultiday = tradingOlivie.plot_multiday_pnl(\"olivie-output/multiday_l26_pnl.png\")\nprint(f\"Saved {multiday['output_path']} ({multiday['n_days']} sessions: {multiday['start_day']}..{multiday['end_day']})\")\nfor row in multiday[\"methods\"]:\n    print(f\"  {row['label']}: 1s={row['l26_1s']:+.3f} BTC | 3s={row['l26_3s']:+.3f} BTC\")",
              "output": {
                "label": "Output",
                "text": "Saved olivie-output/multiday_l26_pnl.png (26 sessions: 2023-02-01..2025-03-01)\n  XL_REF (fitted on 2023-01-30 alone): 1s=+21.672 BTC | 3s=+20.243 BTC\n  V4 Anchor (fitted on 2023-01-30 alone): 1s=+23.670 BTC | 3s=+20.428 BTC\n  V6 Track 1 Primary (fitted on 2023-01-30 alone, task-eligible): 1s=+23.041 BTC | 3s=+20.738 BTC\n  V6 Track 2 Primary (data up to 2023-01-30, not task-eligible): 1s=+24.148 BTC | 3s=+22.074 BTC\n  V6 Track 2 Anytime-60 diag. (data up to 2023-01-30, not task-eligible): 1s=+26.396 BTC | 3s=+24.639 BTC",
                "default_open": true
              }
            },
            {
              "type": "figure",
              "src": "./static/docs-figures/quickstart/adaptive-xl-pnl.png",
              "alt": "Adaptive Execution XL cumulative net PnL on February 1, 2023. The base account closes at +1.466350 BTC and the longer-delay account at −0.419186 BTC.",
              "caption": "Adaptive Execution XL cumulative net PnL on February 1, 2023. The base account closes at +1.466350 BTC and the longer-delay account at −0.419186 BTC."
            }
          ]
        },
        {
          "id": "follow-the-same-model-across-26-recorded-sessions",
          "aliases": [],
          "title": "Follow the same model across 26 recorded sessions",
          "title_text": "Follow the same model across 26 recorded sessions",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Adaptive Execution XL earned **+10.286298 BTC after fees** across 26 monthly sessions (`2023-02-01..2025-03-01`, base scenario; bundled dated results, February 1 also used in development). [Installation](#install-the-library)"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie\n\nimage = \"olivie-output/xl-26-sessions.png\"\ntradingOlivie.plot_evaluation_pnl(\"autodrive_xl_v40\", scenario=\"base\", save_path=image)\nprint(f\"Saved {image}\")",
              "output": {
                "label": "Output",
                "text": "Saved olivie-output/xl-26-sessions.png",
                "default_open": true
              }
            },
            {
              "type": "figure",
              "src": "./static/docs-figures/quickstart/adaptive-xl-26-sessions.png",
              "alt": "Adaptive Execution XL cumulative base-account net PnL across 26 recorded monthly sessions.",
              "caption": "Adaptive Execution XL cumulative base-account net PnL across 26 recorded monthly sessions."
            }
          ]
        },
        {
          "id": "explore-the-seven-reference-methods",
          "aliases": [],
          "title": "Explore the seven reference methods",
          "title_text": "Explore the seven reference methods",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Export a self-contained offline chart (hover, zoom, session intraday curves, scenario switcher) for the seven published reference methods:"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie\n\nchart = tradingOlivie.write_pnl_explorer(\n    \"olivie-output/method-pnl.html\", scenario=\"base\", day=\"2023-02-01\",\n)\nprint(f\"Interactive chart: {chart}\")",
              "output": {
                "label": "Output",
                "text": "Interactive chart: olivie-output/method-pnl.html",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "[![Cumulative base-account PnL of the seven reference methods. Click to explore all 26 dates and intraday curves.](./static/docs-figures/quickstart/reference-methods-26-sessions.png)](./static/pnl-explorer.html)"
            },
            {
              "type": "paragraph",
              "md": "[**Open the interactive chart in Studio**](./static/pnl-explorer.html) · Supports hover, zoom, and date selection. [Intraday curve checks](https://github.com/daniil-777/tradingOlivie/blob/main/docs/INTRADAY_PNL_REPLAY.md)"
            }
          ]
        }
      ]
    },
    {
      "number": 3,
      "id": "3-train--fine-tune-simply",
      "aliases": [],
      "title": "3. Train & Fine-Tune Simply",
      "title_text": "3. Train & Fine-Tune Simply",
      "short_title": "Train & Fine-Tune Simply",
      "est_minutes": 6,
      "plain_english": {
        "summary": "Train any of the 34 registered architectures on one day or several days, fine-tune a saved checkpoint, run purged splits (train/test splits separated by a safety time gap so nearby snapshots cannot leak) and grid search, and compare all 101 audited methods side by side in one clean pandas table.",
        "takeaway": "Covers AutoModel.fit(), select_finetune_predict(), PurgedHoldoutSplit / PurgedWalkForwardSplit, hyperparameter search, and to.methods_table() / to.get_method() with literal None for unmeasured cells."
      },
      "intro_blocks": [
        {
          "type": "paragraph",
          "md": "Train on January 30, 2023 and evaluate on February 1 (Python 3.12 CPU/MPS). Build labelled `train`, unlabelled `test`, and a 450 s-purged `fit_part` / `adapt` split:"
        },
        {
          "type": "code",
          "language": "python",
          "code": "torch.set_num_threads(1)\ntrain = tradingOlivie.MarketDataset.from_tapes(train_tape, include_labels=True, include_multimodal=False)[0]\ntest = tradingOlivie.MarketDataset.from_tapes(test_tape, include_labels=False, include_multimodal=False)[0]\nsplit = tradingOlivie.PurgedHoldoutSplit(val_fraction=0.35, embargo_s=450)\nfit_rows, adapt_rows = next(split.split(train))\nfit_part, adapt = train.slice_rows(fit_rows), train.slice_rows(adapt_rows)\nprint(\"Training day:\", train.num_rows, \"| fit:\", fit_part.num_rows, \"| adapt:\", adapt.num_rows)\nprint(\"Test day:\", test.num_rows, \"| labels:\", test.labels_buy is not None)",
          "output": {
            "label": "Output",
            "text": "Training day: 4001 | fit: 2570 | adapt: 1400\nTest day: 4003 | labels: False",
            "default_open": true
          }
        },
        {
          "type": "paragraph",
          "md": "Run blocks in order or via `python scripts/run_readme_examples.py --published --work-dir my-first-run` (add `--native` for C++20)."
        }
      ],
      "sections": [
        {
          "id": "fit-a-model-and-predict-a-test-day",
          "aliases": [],
          "title": "Fit a model and predict a test day",
          "title_text": "Fit a model and predict a test day",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Fit ADI–Prony and Telegrapher on January 30, forecast February 1 taker edge (bp), and replay after fees. [January 30 selection results](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/forecast_racing/README.md)"
            },
            {
              "type": "code",
              "language": "python",
              "code": "for kind, name in ((\"adi_prony\", \"ADI–Prony\"), (\"telegrapher_advection_pde\", \"Telegrapher\")):\n    torch.manual_seed(7)\n    config = tradingOlivie.AutoConfig.for_model(\n        kind, in_dim=train.in_dim, preset=train.preset, width=24, depth=1, dropout=0.0\n    )\n    model = tradingOlivie.AutoModel.from_config(config)\n    model.fit(train, epochs=2, batch_size=128, cv_mode=\"none\", seed=7)\n    forecast = model.predict(test)\n    report = model.backtest(test_tape)\n    report.plot(kind=\"pnl\", title=name, save_path=f\"olivie-output/{kind}-pnl.png\")\n    print(f\"{kind} {forecast.edge_bp.shape} | base net {report.scenario_totals_btc['base']:+.6f} BTC\")",
              "output": {
                "label": "Output",
                "text": "adi_prony (4003, 2, 2, 6) | base net -0.505584 BTC\ntelegrapher_advection_pde (4003, 2, 2, 6) | base net -1.461330 BTC",
                "default_open": true
              }
            },
            {
              "type": "figure",
              "src": "./static/docs-figures/quickstart/adi_prony-pnl.png",
              "alt": "ADI–Prony cumulative net PnL on February 1, 2023, with separate curves for the four fee and latency scenarios. The base account closed at −0.505584 BTC.",
              "caption": "ADI–Prony cumulative net PnL on February 1, 2023, with separate curves for the four fee and latency scenarios. The base account closed at −0.505584 BTC."
            },
            {
              "type": "paragraph",
              "md": "Each curve follows one independent account through the day. Open positions are marked at the venue midpoint, and the last point includes the closing fills and fees. [Telegrapher PnL curve](./static/docs-figures/quickstart/telegrapher_advection_pde-pnl.png)"
            }
          ]
        },
        {
          "id": "select-fine-tune-and-predict-in-one-call",
          "aliases": [],
          "title": "Select, fine-tune and predict in one call",
          "title_text": "Select, fine-tune and predict in one call",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Select on the earlier January 30 partition, update the winner on its later partition, and predict February 1."
            },
            {
              "type": "code",
              "language": "python",
              "code": "forecast = tradingOlivie.select_finetune_predict(fit_part, adapt, test)\nprint(\"Selected and fine-tuned:\", forecast.edge_bp.shape)",
              "output": {
                "label": "Output",
                "text": "Selected and fine-tuned: (4003, 2, 2, 6)",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "The selector races four market architectures across four 450 s-purged expanding windows (smallest worst-window MSE wins); pass `candidates` to customize, or call `to.select_forecaster(train)` for the full report. [Search experiment](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/forecast_racing/README.md)"
            }
          ]
        },
        {
          "id": "work-with-multimodal-models--news-extract-news--most-valuable-links",
          "aliases": [],
          "title": "Work with Multimodal Models & News (Extract News & Most Valuable Links)",
          "title_text": "Work with Multimodal Models & News (Extract News & Most Valuable Links)",
          "blocks": [
            {
              "type": "paragraph",
              "md": "`to.extract_news(...)` enforces point-in-time receipt clocks (`avail_ts_ns = max(published, receipt)`, excluding post-23:50 UTC articles), ranks the most valuable institutional links (`Federal Reserve`, `SEC`, `BLS`, `Reuters`, `CoinDesk`, or custom `sources=\"news.jsonl\"` / `fetch_live=True`), and aligns them to order-book timestamps for multimodal LOB+News models. Across our historical audits, point-in-time news is strongest as a bounded volatility/regime gate (`zerogate_film_multimodal`, `domain_grouped_multimodal`) rather than an uncapped directional signal."
            },
            {
              "type": "code",
              "language": "python",
              "code": "import torch, tradingOlivie as to\n\nnews = to.extract_news(\"2023-02-01\")  # also supports sources=\"news.jsonl\" or fetch_live=True\nprint(news.summary(top=4))\nlinks = news.to_dataframe(top=4)\n\nhl = to.extract_news([train_tape, test_tape]).to_headlines_by_day()\nmm_train = to.MarketDataset.from_tapes([train_tape], include_multimodal=True, mm_dim=40, headlines_by_day=hl)\nmm_test = to.MarketDataset.from_tapes([test_tape], include_labels=False, include_multimodal=True, mm_dim=40, headlines_by_day=hl)\ntorch.manual_seed(7)\nmm_cfg = to.AutoConfig.for_model(\"zerogate_film_multimodal\", in_dim=mm_train.in_dim, mm_dim=40, preset=mm_train[0].preset, width=24, depth=1)\nmm_model = to.AutoModelForMultimodalTrading.from_config(mm_cfg)\nmm_model.fit(mm_train, regime=\"oneday_multimodal\", epochs=2, batch_size=64, cv_mode=\"none\", seed=7)\nmm_dec = mm_model.predict(mm_test).to_decisions(scenario=\"base\")\nfc = to.forecast_next_day(\"2023-02-01\", headlines=news.to_records())\nprint(f\"Top links={len(links)} | decisions={len(mm_dec)} | next={fc.target_day} {fc.regime} P(base>0)={fc.p_positive_base:.1%}\")",
              "output": {
                "label": "Output",
                "text": "Olivie News Extraction | days=2023-02-01 | total=5 | causal=4 | excluded_post_close=1\n  #1 [ 94.9/100] T1 [Fed/Macro] Federal Reserve Hikes Rates 25 bps to 4.50%-4.75%, Notes Inflation Has Eased Somewhat (Federal Reserve Board, 19:00 UTC)\n     https://www.federalreserve.gov/newsevents/pressreleases/monetary20230201a.htm\n  #2 [ 80.0/100] T1 [Fed/Macro] US JOLTS Job Openings and ISM Manufacturing Data Signal Mixed Macro Momentum (Bureau of Labor Statistics, 15:00 UTC)\n     https://www.bls.gov/jlt/\n  #3 [ 80.0/100] T1 [Fed/Macro] Chair Powell Press Conference: Disinflationary Process Has Started in Goods Sector (Federal Reserve Board, 19:35 UTC)\n     https://www.federalreserve.gov/monetarypolicy/fomcpresconf20230201.htm\n  #4 [ 78.0/100] T1 [Fed/Macro] US Private Payrolls Growth Slows in January Amid Weather Disruptions (Reuters, 13:15 UTC)\n     https://www.reuters.com/markets/us/\nTop links=4 | decisions=4003 | next=2023-02-02 balanced_two_sided P(base>0)=62.9%",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "train-on-one-day-or-several-with-or-without-news",
          "aliases": [],
          "title": "Train on one day or several, with or without news",
          "title_text": "Train on one day or several, with or without news",
          "blocks": [
            {
              "type": "details",
              "summary": "Show complete one-day and multi-day training on CPU and GPU, with and without news",
              "summary_text": "Show complete one-day and multi-day training on CPU and GPU, with and without news",
              "blocks": [
                {
                  "type": "paragraph",
                  "md": "Fits Kramers–Langevin (market) and zero-gated FiLM (with news) across CPU/GPU; optionally set `OLIVIE_EXTRA_FIT_DAYS=20221201,20230101` (or `OLIVIE_HISTORY_CACHE`) for multi-day priors. Supply custom feeds at `recordings/<day>/news.jsonl` (`title`, `avail_ts_ns`); bundled ECB/FOMC headlines include a 1-minute processing delay. [News records](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/quickstart_news.json)"
                },
                {
                  "type": "code",
                  "language": "python",
                  "code": "import json\nfrom importlib.resources import files\n\nimport numpy as np\nimport tradingOlivie as to\nfrom tradingOlivie.engine.tapes import load_day_mmap\n\noutput = Path(\"olivie-output\").resolve()\noutput.mkdir(exist_ok=True)\nmore_days = tuple(d.strip() for d in os.environ.get(\"OLIVIE_EXTRA_FIT_DAYS\", \"\").split(\",\") if d.strip())\nif more_days != tuple(sorted(set(more_days))) or any(d >= train_day for d in more_days):\n    raise ValueError(\"Extra training days must be unique, ordered and earlier than the task training day.\")\n\ndef load_earlier(day):\n    if os.environ.get(\"OLIVIE_HISTORY_CACHE\"):\n        tape = load_day_mmap(day, os.environ[\"OLIVIE_HISTORY_CACHE\"])\n        if tape.venue1_is_stub:\n            raise ValueError(f\"Provide both recorded venues for {day}\")\n        return tape\n    return load_day(day)\n\nearlier = [load_earlier(d) for d in more_days]\narticles = json.loads(files(\"tradingOlivie.data\").joinpath(\"quickstart_news.json\").read_text())\n\ndef headlines(day):\n    path = raw / day / \"news.jsonl\"\n    if path.is_file():\n        return [json.loads(line) for line in path.read_text().splitlines() if line.strip()]\n    return articles.get(day, [])\n\ndef dataset(tapes, *, with_news=False, labels=True):\n    return to.MarketDataset.from_tapes(\n        tapes, include_labels=labels, include_multimodal=with_news, mm_dim=40,\n        headlines_by_day={t.day: headlines(t.day) for t in tapes} if with_news else None,\n    )\n\nnews_day = dataset([train_tape], with_news=True)[0]\nadapt_inputs = {False: adapt, True: news_day.slice_rows(adapt_rows)}\ncases = {}\nfor with_news, kind in ((False, \"kramers_langevin_de\"), (True, \"zerogate_film_multimodal\")):\n    suffix = \"news\" if with_news else \"market\"\n    part = news_day.slice_rows(fit_rows) if with_news else fit_part\n    cases[f\"one-day {suffix}\"] = (to.MarketDataset([part]), kind, with_news)\n    if earlier:\n        history = dataset(earlier, with_news=with_news)\n        cases[f\"multi-day {suffix}\"] = (to.MarketDataset([*history, part]), kind, with_news)\n\ndevices = [\"cpu\"]\nif torch.cuda.is_available():\n    devices.append(\"cuda\")\nelif torch.backends.mps.is_available():\n    devices.append(\"mps\")\n\ndef fit(model, data, *, regime, rate, epochs):\n    return model.fit(data, regime=regime, epochs=epochs, learning_rate=rate,\n                     cv_mode=\"none\", batch_size=128, seed=7, output_dir=output / \"trainer\")\n\npriors = {}\nfor device in devices:\n    for name, (training, kind, with_news) in cases.items():\n        torch.manual_seed(7)\n        regime = (\"oneday\" if len(training.days) == 1 else \"fewdays\") + (\"_multimodal\" if with_news else \"\")\n        options = {\"mm_dim\": training.mm_dim} if with_news else {\"state_dim\": 16}\n        config = to.AutoConfig.for_model(kind, in_dim=training.in_dim, preset=train.preset,\n                                         width=24, depth=1, dropout=0.0, **options)\n        model = to.AutoModel.from_config(config).to(device)\n        fit(model, training, regime=regime, rate=0.001, epochs=2)\n        path = output / device / name\n        model.save_pretrained(path)\n        priors[device, name] = path\n        print(device, name, \"fit rows\", training.total_rows,\n              \"training loss\", round(model.last_train_result_.training_loss, 4))",
                  "output": {
                    "label": "Output",
                    "text": "cpu one-day market fit rows 2570 training loss 1.502\ncpu multi-day market fit rows 10584 training loss 2251.375\ncpu one-day news fit rows 2570 training loss 1.4486\ncpu multi-day news fit rows 10584 training loss 2.6054\nmps one-day market fit rows 2570 training loss 1.5026\nmps multi-day market fit rows 10584 training loss 2353.623\nmps one-day news fit rows 2570 training loss 1.4488\nmps multi-day news fit rows 10584 training loss 2.5886",
                    "default_open": true
                  }
                }
              ]
            }
          ]
        },
        {
          "id": "fine-tune-a-saved-model-on-one-day",
          "aliases": [],
          "title": "Fine-tune a saved model on one day",
          "title_text": "Fine-tune a saved model on one day",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Reload the saved weights and update them on the later January 30 rows. A second directory keeps the starting checkpoint available."
            },
            {
              "type": "code",
              "language": "python",
              "code": "adapted = {}\nfor (device, name), prior in priors.items():\n    with_news = cases[name][2]\n    model = to.AutoModel.from_pretrained(prior, device=device)\n    fit(model, adapt_inputs[with_news], regime=\"oneday_multimodal\" if with_news else \"oneday\",\n        rate=0.0002, epochs=1)\n    path = output / device / (name + \"-tuned\")\n    model.save_pretrained(path)\n    adapted[device, name] = path\nprint(\"Fine-tuned checkpoints:\", len(adapted))",
              "output": {
                "label": "Output",
                "text": "Fine-tuned checkpoints: 8",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "search-a-model-and-parameter-grid",
          "aliases": [],
          "title": "Search a model and parameter grid",
          "title_text": "Search a model and parameter grid",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Compare two families and two widths on `fit_part` across three 450 s-purged folds (reserving February 1):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "from dataclasses import replace\nfrom tradingOlivie import (\n    AdaptiveMethodSelector, SelectorConfig, build_method_catalog, instantiate_candidate_model,\n)\nfrom tradingOlivie.researcher_test_solution import truncate_tapes_prefix\n\nfamilies = build_method_catalog((\"kramers_langevin_de\", \"homog_swiglu_mlp\"))\ngrid = tuple(replace(family, preset=train.preset,\n                     base_model_kwargs={**family.base_model_kwargs, \"width\": 16, \"depth\": 1},\n                     param_grid={\"width\": (16, 24)},\n                     base_train_kwargs={**family.base_train_kwargs, \"max_steps\": 8})\n             for family in families)\nsearch = AdaptiveMethodSelector(SelectorConfig(\n    catalog=grid, search_strategy=\"grid\", selection_mode=\"single_best\",\n    n_splits=3, cv=\"purged_kfold\", embargo_s=450, device=\"cpu\", seed=7,\n))\nfit_tape = truncate_tapes_prefix(train_tape, int(adapt.timestamps_ns[0]))\nselected = search.fit(fit_part, fit_tapes=fit_tape)\nwinner_id = selected.report.scenarios[\"base\"].dominant_candidate\nwinner = next(c for c in search.build_candidates() if c.candidate_id == winner_id)\nprint(\"Selected configuration:\", winner_id, \"width\", winner.model_kwargs[\"width\"])\n\n# Refit that configuration on the full fit partition before adapting its weights.\ntorch.manual_seed(7)\nprior = instantiate_candidate_model(winner, train.in_dim)\nfit(prior, fit_part, regime=\"oneday\", rate=0.001, epochs=2)\nwinner_path = output / \"grid-winner\"\nprior.save_pretrained(winner_path)",
              "output": {
                "label": "Output",
                "text": "Selected configuration: kramers_langevin_de__base width 16",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "For a broader search, `catalog=\"all_26\"` uses the registered family grids. Supply a multimodal fit bundle to include news families. `search_strategy=\"halving\"` screens candidates before spending the full training budget on the survivors."
            }
          ]
        },
        {
          "id": "choose-a-fine-tuning-split-and-learning-rate",
          "aliases": [],
          "title": "Choose a fine-tuning split and learning rate",
          "title_text": "Choose a fine-tuning split and learning rate",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Compare **trailing holdout** and **expanding windows** (450 s embargo) on `adapt`, selecting the learning rate by row-weighted expanding-window MSE:"
            },
            {
              "type": "code",
              "language": "python",
              "code": "from tradingOlivie import PurgedHoldoutSplit, PurgedWalkForwardSplit\n\nadapt_bundle = adapt\ntimes = adapt_bundle.timestamps_ns\nsplits = {\"holdout\": PurgedHoldoutSplit(val_fraction=0.25, embargo_s=450),\n          \"expanding\": PurgedWalkForwardSplit(n_splits=3, embargo_s=450)}\nrates = (0.0001, 0.0005)\nvalidation = {}\nfor split_name, splitter in splits.items():\n    for rate in rates:\n        errors, counts = [], []\n        for train_idx, val_idx in splitter.split(adapt_bundle):\n            assert times[val_idx].min() - times[train_idx].max() >= 450 * 10**9\n            model = to.AutoModel.from_pretrained(winner_path, device=\"cpu\")\n            fit(model, adapt_bundle.slice_rows(train_idx), regime=\"oneday\", rate=rate, epochs=1)\n            score = model.evaluate(adapt_bundle.slice_rows(val_idx))\n            errors.append(score[\"mse\"])\n            counts.append(len(val_idx))\n        validation[split_name, rate] = float(np.average(errors, weights=counts))\n        print(split_name, rate, \"validation MSE\", round(validation[split_name, rate], 4))\n\nbest_rate = min(rates, key=lambda rate: validation[\"expanding\", rate])\ntuned = to.AutoModel.from_pretrained(winner_path, device=\"cpu\")\nfit(tuned, adapt_bundle, regime=\"oneday\", rate=best_rate, epochs=1)\nprint(\"Selected learning rate:\", best_rate)",
              "output": {
                "label": "Output",
                "text": "holdout 0.0001 validation MSE 1.6961\nholdout 0.0005 validation MSE 1.6731\nexpanding 0.0001 validation MSE 1.4222\nexpanding 0.0005 validation MSE 1.3963\nSelected learning rate: 0.0005",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "predict-one-day-and-evaluate-the-frozen-choices",
          "aliases": [],
          "title": "Predict one day and evaluate the frozen choices",
          "title_text": "Predict one day and evaluate the frozen choices",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Build February 1 labels for scoring (MSE against labels; replay net BTC across all four fee/latency accounts):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "test_inputs = {False: to.MarketDataset([test]), True: dataset([test_tape], with_news=True, labels=False)}\ntest_sets = {flag: dataset([test_tape], with_news=flag) for flag in (False, True)}\n\ndef test_model(model, with_news):\n    forecast = model.predict(test_inputs[with_news])\n    metrics = model.evaluate(test_sets[with_news])\n    report = model.backtest(test_tape, headlines=headlines(test_day) if with_news else None)\n    assert report.all_valid and np.isfinite(metrics[\"mse\"])\n    assert forecast.edge_bp.shape == (len(forecast.timestamps_ns), 2, 2, 6)\n    assert np.isfinite(forecast.edge_bp).all()\n    print(model.device, tuple(forecast.edge_bp.shape), \"MSE\", round(metrics[\"mse\"], 4),\n          \"base net BTC\", round(report.base_net_btc, 6))\n    return report\n\nfor (device, name), path in adapted.items():\n    print(name)\n    test_model(to.AutoModel.from_pretrained(path, device=device), cases[name][2])\nfinal_report = test_model(tuned, False)\nprint(final_report.summary_table())",
              "output": {
                "label": "Output",
                "text": "one-day market\ncpu (4003, 2, 2, 6) MSE 1.3689 base net BTC -0.035105\nmulti-day market\ncpu (4003, 2, 2, 6) MSE 1.6082 base net BTC -1.727204\none-day news\ncpu (4003, 2, 2, 6) MSE 1.2885 base net BTC 0.0\nmulti-day news\ncpu (4003, 2, 2, 6) MSE 1.7798 base net BTC 0.150303\none-day market\nmps:0 (4003, 2, 2, 6) MSE 1.3695 base net BTC -0.03491\nmulti-day market\nmps:0 (4003, 2, 2, 6) MSE 1.6113 base net BTC -1.564045\none-day news\nmps:0 (4003, 2, 2, 6) MSE 1.2885 base net BTC 0.002555\nmulti-day news\nmps:0 (4003, 2, 2, 6) MSE 1.781 base net BTC 0.147794\ncpu (4003, 2, 2, 6) MSE 1.6984 base net BTC -0.201773\nBacktestReport | Day(s): 20230201 (1d) | Valid: True | 4-Scen Complete: True | Flat EOD: True | Decimal(50): True\n------------------------------------------------------------------------------------------\nScenario            Net PnL (BTC)   Gross (BTC)   Fees (BTC)    Fills   Turnover ($M)   Flat\n------------------------------------------------------------------------------------------\nbase                    -0.201773     -0.020424    -0.181349     2518          65.552   True\nhigher_fees             +0.003061     +0.003519    -0.000459        7           0.060   True\nlonger_delay            +0.465293     +0.504932    -0.039640      827          16.572   True\ncombined_stress         +0.004346     +0.005112    -0.000766       11           0.101   True\n------------------------------------------------------------------------------------------\nSum4 / Total            +0.270926     +0.493140    -0.222214     3363          82.285   True",
                "default_open": false
              }
            },
            {
              "type": "paragraph",
              "md": "Market and news examples use different architectures; compare the same architecture with and without headlines to isolate news value."
            }
          ]
        },
        {
          "id": "compare-all-audited-methods-as-a-pandas-table",
          "aliases": [],
          "title": "Compare All Audited Methods as a Pandas Table",
          "title_text": "Compare All Audited Methods as a Pandas Table",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Query all `101` audited experimental methods (`one_day` fitted on `2023-01-30` alone vs `multi_day` data up to `2023-01-30`, not task-eligible; `news=False`/`True`; `venues=\"bitmex\"`/`\"dual\"`, **zero external tapes needed**). Every unmeasured metric stays literal `None` (pass `full=True` for all columns or `to.methods_table(method=\"v6_track1_primary\")` for filtered rows):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie as to\n\nall_methods = to.methods_table()\ncols = [\"method\", \"training\", \"news\", \"venues\", \"feb01_base\", \"feb01_sum4\", \"l26_1s_sum4\", \"l26_3s_sum4\"]\nprint(f\"Total audited methods: {len(all_methods)}\")\nprint(to.methods_table(training=\"one_day\", news=False, sort_by=\"l26_1s_sum4\", top=3)[cols].to_string(index=False))\nprint(to.methods_table(training=\"multi_day\", news=True, sort_by=\"l26_1s_sum4\", top=3)[cols].to_string(index=False))\nxl_row = to.get_method(\"autodrive_xl_v40\")\nprint(\"autodrive_xl_v40:\", {k: xl_row[k] for k in (\"training\", \"news\", \"feb01_base\", \"l26_1s_sum4\", \"d12_sum4\")})",
              "output": {
                "label": "Output",
                "text": "Total audited methods: 101\n              method training  news venues feb01_base feb01_sum4 l26_1s_sum4 l26_3s_sum4\n       v4_anchor_l26  one_day False bitmex   1.512023   2.378123     23.6697     20.4283\ntstus4_distilled_v41  one_day False bitmex   0.932935   -0.07297    23.20694        None\n   v6_track1_primary  one_day False bitmex   1.427029   2.436679     23.0413     20.7381\n                                    method  training  news venues feb01_base feb01_sum4 l26_1s_sum4 l26_3s_sum4\n     v22_homogde_mood_trajectory_hjb_v2_dv multi_day  True   dual    0.57086    1.36128    30.59116        None\n                         v22_expectile_iql multi_day  True   dual   0.247229   1.096745   30.421415        None\nMultiDay_MM96_HomogDE_DP_DV__recorded_asof multi_day  True   dual   0.480818   0.775195    30.11758    27.91745\nautodrive_xl_v40: {'training': 'one_day', 'news': False, 'feb01_base': 1.46635, 'l26_1s_sum4': 21.672447, 'd12_sum4': None}",
                "default_open": true
              }
            }
          ]
        }
      ]
    },
    {
      "number": 4,
      "id": "4-multi-agent-trading-team--post-agent-pnl-plots",
      "aliases": [
        "multi-agent-trading-sdk",
        "build-a-multi-agent-trading-team"
      ],
      "title": "4. Multi-Agent Trading Team & Post-Agent PnL Plots",
      "title_text": "4. Multi-Agent Trading Team & Post-Agent PnL Plots",
      "short_title": "Multi-Agent Trading Team & Post-Agent PnL Plots",
      "est_minutes": 2,
      "plain_english": {
        "summary": "Instead of trusting a single model, the multi-agent desk combines specialist analysts using outlier-resistant voting (Catoni averaging), causal drift and uncertainty checks, an optional point-in-time news filter (timestamped so no future headlines leak), and a hard safety shield that caps risk at +/-$1M and flattens inventory before midnight.",
        "takeaway": "Learn how to compose an AgentTeam, attach sandboxed MCP 2025-06-18 (Model Context Protocol) tools, and inspect execution traces and decision logs."
      },
      "intro_blocks": [],
      "sections": [
        {
          "id": "quick-start-v6-adaptive-multi-agent-desk",
          "aliases": [],
          "title": "Quick Start: V6 Adaptive Multi-Agent Desk",
          "title_text": "Quick Start: V6 Adaptive Multi-Agent Desk",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Run a self-contained **V6 Adaptive Multi-Agent** team right away (`adaptive_state_machine_v6`, PIT `with_news_curator`, sandboxed MCP `2025-06-18` tools, Catoni consensus, `SimplexSafetyShieldAgent`, offline governance — **zero external tapes needed**):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie\nfrom tradingOlivie.agents import AgentTeam, ExecutionHarness, TradingAgent\n\nalpha = TradingAgent(name=\"alpha\", role=\"specialist\", model=\"olivie/ridge-langevin\")\narbiter = TradingAgent(name=\"arbiter\", role=\"arbiter\", model=\"deterministic\")\nv6_team = (\n    AgentTeam(name=\"olivie_v6\", harness=ExecutionHarness(scenarios=(\"base\", \"higher_fees\"), memory_s=1.0))\n    .add_agent(alpha).add_agent(arbiter).with_consensus(mode=\"catoni\", scale=5.0)\n    .with_adaptive_orchestration(topology=\"adaptive_state_machine_v6\", use_causal_row_hazard_attenuation=True)\n    .with_news_curator(track=\"track3_oneday_news\", encoder_mode=\"regime_only\", no_news_prior=0.55)\n    .with_mcp_tools(max_allowed_day=\"20250301\", tool_names=(\"olivie_list_topologies\", \"olivie_verify_z2\"))\n)\nv6_cfg = v6_team.build_system_config()\nv6_z2 = arbiter.call_tool(\"olivie_verify_z2\", mode=\"catoni\", n_specialists=4, n_rows=32)\nv6_rep = v6_team.run(n_snapshots=180, seed=7, run_governance=True)\nv6_dec = v6_rep.to_decisions(\"base\").summary()\nprint(\n    f\"{tradingOlivie.__name__} {tradingOlivie.__version__} | topology={v6_cfg.topology} | \"\n    f\"z2_ok={v6_z2['passed']} | mcp_chain={v6_team.mcp_bridge.registry.verify_receipt_chain()} | \"\n    f\"audit={v6_rep.audit_passed} | valid={v6_rep.all_valid} | verdict={v6_rep.governance_verdict} | \"\n    f\"orders={v6_dec['n_orders']} flat={v6_dec['flat_at_cutoff']}\"\n)",
              "output": {
                "label": "Output",
                "text": "tradingOlivie 3.2.0 | topology=adaptive_state_machine_v6 | z2_ok=True | mcp_chain=True | audit=True | valid=True | verdict=ITERATE | orders=0 flat=True",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "run-a-multi-agent-team-on-the-recorded-session",
          "aliases": [],
          "title": "Run a Multi-Agent Team on the Recorded Session",
          "title_text": "Run a Multi-Agent Team on the Recorded Session",
          "blocks": [
            {
              "type": "paragraph",
              "md": "`tradingOlivie.agents` assembles a declarative multi-agent desk: combine specialist alpha agents with Catoni consensus, delayed causal calibration, inventory control, a settlement shield, and optional offline Ollama governance (`model=\"ollama:qwen3:4b\"` on `risk_arbiter`, keeping live execution sub-millisecond):"
            },
            {
              "type": "figure",
              "src": "./static/docs-figures/book_cards/general-agentic-architecture.svg",
              "alt": "Multi-Agent Quantitative Trading Architecture",
              "caption": "Multi-Agent Quantitative Trading Architecture"
            },
            {
              "type": "code",
              "language": "python",
              "code": "from tradingOlivie.agents import AgentTeam, AgentTool, ExecutionHarness, TradingAgent\n\nalpha = TradingAgent(\n    name=\"alpha_analyst\",\n    role=\"specialist\",\n    model=tuned,\n    instructions=\"Forecast 30 s signed taker edge on BitMEX and Deribit with buy-sell symmetry.\",\n)\nchallenger = (\n    TradingAgent(name=\"physics_challenger\", role=\"specialist\")\n    .add_model(to.AutoModel.from_pretrained(adapted[\"cpu\", \"one-day market\"], device=\"cpu\"))\n    .with_instructions(\"Cross-check alpha_analyst using custom Kramers-Langevin dynamics.\")\n    .add_tool(\n        AgentTool(\n            name=\"peak_edge_bp\",\n            description=\"Inspect peak absolute basis-point edge before consensus.\",\n            func=lambda x: round(float(abs(x).max()), 2),\n        )\n    )\n)\narbiter = TradingAgent(\n    name=\"risk_arbiter\",\n    role=\"governance\",\n    model=\"deterministic\",  # or \"ollama:qwen3:4b\" for offline local LLM governance review\n    instructions=\"Reject any candidate with non-finite predictions or risk-guard violations.\",\n)\n\nharness = ExecutionHarness(\n    topology=\"deliberative_v3\",\n    scenarios=(\"base\", \"higher_fees\", \"longer_delay\", \"combined_stress\"),\n    memory_s=1.0,\n    safety_shield=True,\n)\nteam = (\n    AgentTeam(name=\"dual_venue_desk\")\n    .add_agent(alpha)\n    .add_agent(challenger)\n    .add_agent(arbiter)\n    .with_consensus(mode=\"catoni\", scale=5.0)\n    .with_harness(harness)\n)\nagent_report = team.run(test_tape, dataset=test_inputs[False], run_governance=True)\nagent_dec = agent_report.to_decisions(\"base\").summary()\nprint(\n    f\"Agent team: {agent_report.team_name} | topology={agent_report.topology} | \"\n    f\"scenarios={len(agent_report.pnl_btc)} | audit={agent_report.audit_passed} | \"\n    f\"valid={agent_report.all_valid} | verdict={agent_report.governance_verdict} | \"\n    f\"flat={agent_dec['flat_at_cutoff']}\"\n)",
              "output": {
                "label": "Output",
                "text": "Agent team: dual_venue_desk | topology=deliberative_v3 | scenarios=4 | audit=True | valid=True | verdict=ITERATE | flat=True",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "Docs: [Book Ch. G6](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md#chapter-g6-agentic-architecture) ([Reader ↗](./book.html#chapter-g6-agentic-architecture)) · [Multi-Agent Guide](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_MULTI_AGENT_TRADING.md) · [V4/V5 Nodes](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_V4_NODES_SPEED_AND_COMMS.md) · [V6 Report](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_V6_RESEARCH_REPORT.md) · [Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_METHOD_FULL_AUDIT.md) · [SDK](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/agents/sdk.py)."
            }
          ]
        },
        {
          "id": "plot-pnl-after-running-agents-one-day--several-days",
          "aliases": [],
          "title": "Plot PnL After Running Agents (One Day & Several Days)",
          "title_text": "Plot PnL After Running Agents (One Day & Several Days)",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Plot audited single-day (`2023-02-01`) and 26-session (`L26`) PnL comparing `V6 Track 1 Primary` (`fitted on 2023-01-30 alone`), `V6 Track 2 Primary` & `Anytime-60` (`data up to 2023-01-30, not task-eligible`), `V4 Anchor`, and `XL_REF`:"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie\n\nd1 = tradingOlivie.plot_one_day_pnl(\"olivie-output/agents_one_day_pnl.png\", day=\"20230201\")\nmd = tradingOlivie.plot_multiday_pnl(\"olivie-output/agents_multiday_l26_pnl.png\")\nprint(f\"Saved: {d1['output_path']} ({len(d1['methods'])} methods) | {md['output_path']} ({md['n_days']} sessions)\")\nprint(\" | \".join(f\"{r['label'].split(' (')[0]}={r['l26_1s']:+.3f}/{r['l26_3s']:+.3f}\" for r in md[\"methods\"]))",
              "output": {
                "label": "Output",
                "text": "Saved: olivie-output/agents_one_day_pnl.png (4 methods) | olivie-output/agents_multiday_l26_pnl.png (26 sessions)\nXL_REF=+21.672/+20.243 | V4 Anchor=+23.670/+20.428 | V6 Track 1 Primary=+23.041/+20.738 | V6 Track 2 Primary=+24.148/+22.074 | V6 Track 2 Anytime-60 diag.=+26.396/+24.639",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "adaptive-v6-orchestration-pit-news-curation--mcp-2025-06-18",
          "aliases": [],
          "title": "Adaptive V6 Orchestration, PIT News Curation & MCP 2025-06-18",
          "title_text": "Adaptive V6 Orchestration, PIT News Curation & MCP 2025-06-18",
          "blocks": [
            {
              "type": "paragraph",
              "md": "V6 adds `adaptive_state_machine_v6`, `reflexion_replan_v6`, `blackboard_anytime_v6` (9 topologies), four causal nodes (`RegimeDriftDetectorNode`, `ConformalUncertaintyNode`, `ExecutionRegimeSwitcherNode`, `CrossAssetLeadLagNode`), PIT `AutonomousNewsCuratorNode` (`NO_NEWS >= 0.50`, `edgar_clock`), and stdlib MCP `2025-06-18` (`LocalMCPToolBridge`, `CausalSandboxPolicy` refusing blind dates `>= 20250401`, hash-chained `_receipt`, CLI `agents verify-z2` & `agents mcp-serve`). See the [Campaign V6 `L26` summary table](#campaign-v6-4-track-single-shot-l26-summary) and [`docs/AGENTIC_V6_RESEARCH_REPORT.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_V6_RESEARCH_REPORT.md)."
            }
          ]
        }
      ]
    },
    {
      "number": 5,
      "id": "5-additional-capabilities-tools--reference",
      "aliases": [],
      "title": "5. Additional Capabilities, Tools & Reference",
      "title_text": "5. Additional Capabilities, Tools & Reference",
      "short_title": "Additional Capabilities, Tools & Reference",
      "est_minutes": 22,
      "plain_english": {
        "summary": "Beyond day-to-day forecasting, tradingOlivie lets you build custom PyTorch or physics-inspired differential-equation models, export them to ONNX (a fast portable model format) and C++20 for sub-millisecond inference, and launch the interactive Olivie Studio web app.",
        "takeaway": "Reference section for custom models, Adaptive Execution tiers, ONNX/C++20 deployment, CLI commands, the full method taxonomy, and architecture diagrams."
      },
      "intro_blocks": [],
      "sections": [
        {
          "id": "use-adaptive-execution-s-m-l-and-xl",
          "aliases": [],
          "title": "Use Adaptive Execution S, M, L and XL",
          "title_text": "Use Adaptive Execution S, M, L and XL",
          "blocks": [
            {
              "type": "list",
              "ordered": false,
              "items": [
                "**S**: distilled ridge + fixed fit-day calibration · **M**: ridge + distilled trees + online calibration · **L**: 10 families + causal `moc` · **XL**: L + 5-copy paper `FTL` margin supervisor."
              ]
            },
            {
              "type": "paragraph",
              "md": "`run_tier` exercises all four execution profiles on the February 1 recording using `tuned` scores ([XL bundle guide](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_XL.md) · [tier score builder](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/tier_scores.py)):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "from tradingOlivie import TIERS, run_tier\n\np = tuned.predict(test_inputs[False])\nscores = {\"t\": p.timestamps_ns, \"edge\": p.edge_bp,\n          \"edge_tail\": p.edge_tail_bp, \"edge_std\": p.edge_std_bp}\ntier_results = {}\nfor size in (\"S\", \"M\", \"L\", \"XL\"):\n    tier = TIERS[size]\n    result = run_tier(tier, test_tape, scores, to.StefanHJBController())\n    tier_results[size] = result\n    print(size, tier.families, \"recorded base BTC\", round(result.pnl[\"base\"], 6))",
              "output": {
                "label": "Output",
                "text": "S ridge_d recorded base BTC -0.054747\nM classic_dd recorded base BTC 0.43346\nL all recorded base BTC 0.43346\nXL all recorded base BTC -0.084886",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "On the archive, `solution_autodrive.run(day, tier_name)` assembles each tier's forecasts/calibration via `day_scores(day, tier)` and replays on the exchange clock (`1 s` memory). [Full driver](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/solution_autodrive.py) · [Audit results](#autonomous-driving-methods-analysis-and-trust-audit-v37-v43)"
            }
          ]
        },
        {
          "id": "add-a-new-model-to-tradingolivie",
          "aliases": [
            "add-a-new-model-to-olivie"
          ],
          "title": "Add a new model to tradingOlivie",
          "title_text": "Add a new model to tradingOlivie",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Define a config (`model_type`), subclass a model, register both with `AutoConfig`/`AutoModel`, and test reload + chunk-boundary parity."
            },
            {
              "type": "subheading",
              "id": "develop-an-encoder-and-decoder-for-a-differential-equation-model",
              "title": "Develop an encoder and decoder for a differential-equation model",
              "title_text": "Develop an encoder and decoder for a differential-equation model"
            },
            {
              "type": "paragraph",
              "md": "Extend `KramersLangevinDEModel` with two-layer bias-free ReLU encoder/decoder projections preserving the 74-channel calibrator output contract:"
            },
            {
              "type": "code",
              "language": "python",
              "code": "from torch import nn\n\nclass BookDynamicsConfig(to.KramersLangevinDEConfig):\n    model_type = \"example_book_dynamics\"\n\nclass BookDynamics(to.KramersLangevinDEModel):\n    config_class = BookDynamicsConfig\n\n    def __init__(self, config):\n        super().__init__(config)\n        w = config.width\n        self.in_proj = nn.Sequential(nn.Linear(config.in_dim, w, bias=False),\n                                     nn.ReLU(), nn.Linear(w, w, bias=False))\n        self.head = nn.Sequential(nn.Linear(w, w, bias=False), nn.ReLU(), self.head)\n\nto.AutoConfig.register(BookDynamicsConfig.model_type, BookDynamicsConfig)\nto.AutoModel.register(BookDynamicsConfig, BookDynamics)\ntorch.manual_seed(7)\nconfig = BookDynamicsConfig(in_dim=train.in_dim, preset=train.preset, width=24,\n                            state_dim=16, depth=1, dropout=0.0, gamma_min=0.1, gamma_max=8.0)\ncustom = to.AutoModel.from_config(config)\nfit(custom, fit_part, regime=\"oneday\", rate=0.001, epochs=2)\ncustom.save_pretrained(output / \"custom-de\")\nrestored = to.AutoModel.from_pretrained(output / \"custom-de\")\nrestored_edge = restored.predict(test_inputs[False]).edge_bp\nnp.testing.assert_allclose(restored_edge, custom.predict(test_inputs[False]).edge_bp)\nprint(\"Custom DE:\", type(restored).__name__, restored_edge.shape)",
              "output": {
                "label": "Output",
                "text": "Custom DE: BookDynamics (4003, 2, 2, 6)",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "`gamma_min`/`gamma_max` bound phase-space damping; verify one-pass vs 32-event chunked streaming parity:"
            },
            {
              "type": "code",
              "language": "python",
              "code": "book = test_inputs[False][0]\nviews = (book.features, book.mirror_features, book.dt_s)\nwhole = restored.forward_paired_stateful(*views, device=restored.device, chunk_size=len(book.timestamps_ns))\nchunks = restored.forward_paired_stateful(*views, device=restored.device, chunk_size=32)\nfor full_side, chunked_side in zip(whole, chunks, strict=True):\n    np.testing.assert_allclose(full_side, chunked_side, rtol=1e-5, atol=1e-5)\nprint(\"Streaming parity:\", len(book.timestamps_ns), \"recorded events\")",
              "output": {
                "label": "Output",
                "text": "Streaming parity: 4003 recorded events",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "Register custom classes at startup (or add to library registries with reload, chunk, and buy/sell-swap tests). [Dynamics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [Registry](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/auto.py)"
            }
          ]
        },
        {
          "id": "studio-and-methods-book",
          "aliases": [
            "olivie-quantitative-web-studio",
            "google-style-methods-model-card-book-50-cards"
          ],
          "title": "Studio and methods book",
          "title_text": "Studio and methods book",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Studio provides **Run Day**, browser **Online Fine-Tune & News Lab**, **Model optimizer**, and **Multi-Agent Studio** (`#agents`), with English/Russian toggle:"
            },
            {
              "type": "figure",
              "src": "./static/overview-figures/en/sdk-architecture.svg",
              "alt": "Open the interactive tradingOlivie library pipeline from market recordings to net BTC",
              "caption": "Open the interactive tradingOlivie library pipeline from market recordings to net BTC",
              "caption_md": "[Open the interactive tradingOlivie library pipeline from market recordings to net BTC](./index.html#architecture)"
            },
            {
              "type": "paragraph",
              "md": "[Recordings](./index.html?stage=recordings#architecture) → [Causal features](./index.html?stage=features#architecture) → [Forecasts](./index.html?stage=models#architecture) → [Order decisions](./index.html?stage=policy#architecture) → [Execution](./index.html?stage=execution#architecture) → [Fill ledger](./index.html?stage=ledger#architecture) · [What changed when news was added](./book.html#news-attribution)"
            },
            {
              "type": "paragraph",
              "md": "Browse the General chapters in the [English book](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md) or its [Russian edition](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.ru.md)."
            },
            {
              "type": "paragraph",
              "md": "[What helped and what didn’t](./book.html#chapter-g0-master-playbook-tables) ([Markdown](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md#chapter-g0-master-playbook-tables)) · [Mathematics](./book.html#chapter-g1-what-worked-math) ([Markdown](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md#chapter-g1-what-worked-math)) · [Algorithms and neural networks](./book.html#chapter-g2-algorithms-and-nns) ([Markdown](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md#chapter-g2-algorithms-and-nns)) · [Negative results](./book.html#chapter-g3-what-did-not-work) ([Markdown](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md#chapter-g3-what-did-not-work)) · [Top ten methods](./book.html#chapter-g4-top-10-methods) ([Markdown](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md#chapter-g4-top-10-methods)) · [From forecast to settlement](./book.html#chapter-g5-simplified-math-and-trust) ([Markdown](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md#chapter-g5-simplified-math-and-trust)) · [Agentic architecture](./book.html#chapter-g6-agentic-architecture) ([Markdown](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md#chapter-g6-agentic-architecture))"
            }
          ]
        },
        {
          "id": "recorded-benchmarks-and-replay-tools",
          "aliases": [],
          "title": "Recorded benchmarks and replay tools",
          "title_text": "Recorded benchmarks and replay tools",
          "blocks": [
            {
              "type": "subheading",
              "id": "part-1--reload-and-plot-four-execution-accounts",
              "title": "Part 1 — Reload and plot four execution accounts",
              "title_text": "Part 1 — Reload and plot four execution accounts"
            },
            {
              "type": "paragraph",
              "md": "Save `tuned` as a `TradingStrategy`, reload it, and plot the four accounts on `test_tape`:"
            },
            {
              "type": "code",
              "language": "python",
              "code": "strategy = to.TradingStrategy(model=tuned, regime=\"oneday\", device=\"cpu\")\nstrategy.save_pretrained(output / \"strategy\")\nreloaded = to.TradingStrategy.from_pretrained(output / \"strategy\", device=\"cpu\")\nreplay = reloaded.backtest(test_tape)\nreplay_dec = replay.to_decisions(\"base\")\nprint(\"Reloaded base net BTC:\", round(replay.base_net_btc, 6), \"| flat:\", replay_dec.flat_at_cutoff)\nfigure = replay.plot(save_path=output / \"session_pnl_and_position.png\")",
              "output": {
                "label": "Output",
                "text": "Reloaded base net BTC: -0.201773 | flat: True",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "Archived February 1 output for the published Rung 1 single-venue checkpoint:"
            },
            {
              "type": "paragraph",
              "md": "`Output:`"
            },
            {
              "type": "code",
              "language": "text",
              "code": "BacktestReport | Day(s): 20230201 (1d) | Valid: True | 4-Scen Complete: True | Flat EOD: True | Decimal(50): True\n------------------------------------------------------------------------------------------\nScenario            Net PnL (BTC)   Gross (BTC)   Fees (BTC)    Fills   Turnover ($M)   Flat\n------------------------------------------------------------------------------------------\nbase                    +1.024923     +1.784758    -0.759835    18576         352.867   True\nhigher_fees             +0.103890     +0.368273    -0.264383     1681          35.093   True\nlonger_delay            -0.183474     +0.001886    -0.185359     3896          86.123   True\ncombined_stress         +0.298687     +0.394519    -0.095832      515          12.727   True\n------------------------------------------------------------------------------------------\nSum4 / Total            +1.244027     +2.549436    -1.305409    24668         486.810   True",
              "output": null
            },
            {
              "type": "subheading",
              "id": "part-2--process-raw-recordings",
              "title": "Part 2 — Process raw recordings",
              "title_text": "Part 2 — Process raw recordings"
            },
            {
              "type": "paragraph",
              "md": "Fit preprocessing on the first 30 minutes of the training recording, then reuse it on the first 30 minutes of the test recording. [Raw-data guide](https://github.com/daniil-777/tradingOlivie/blob/main/docs/USER_GUIDE_FIT_PREDICT_AND_TRACKING.md)"
            },
            {
              "type": "code",
              "language": "python",
              "code": "processor = to.AutoProcessor.from_pretrained(\"olivie/financial-raw-processor\")\nwindow_ns = 30 * 60 * 10**9\ntrain_window = truncate_tapes_prefix(train_tape, train_tape.origin_ns + window_ns)\ntest_window = truncate_tapes_prefix(test_tape, test_tape.origin_ns + window_ns)\nraw_train = processor.fit_transform(train_window, include_labels=True)\nraw_test = processor.transform(test_window, include_labels=False)\nprint(\"Raw train/test feature shapes:\", raw_train[\"features\"].shape, raw_test[\"features\"].shape)",
              "output": {
                "label": "Output",
                "text": "Raw train/test feature shapes: (116875, 191) (137101, 191)",
                "default_open": true
              }
            },
            {
              "type": "subheading",
              "id": "part-3--sub-4-ms-leaderboards-compare_methods--optional-wb--clearml-tracking",
              "title": "Part 3 — Sub-`4 ms` Leaderboards, `compare_methods()` & Optional W&B / ClearML Tracking",
              "title_text": "Part 3 — Sub-4 ms Leaderboards, comparemethods() & Optional W&B / ClearML Tracking"
            },
            {
              "type": "code",
              "language": "python",
              "code": "methods = [\"kramers_langevin_de\", \"telegrapher_advection_pde\", \"ridge_langevin\"]\ncomparison = to.compare_methods(methods, data=to.MarketDataset([train]), epochs=2,\n                                device=\"cpu\", seed=42, include_backtest=False)\nfor row in comparison.rows:\n    print(row[\"rank\"], row[\"method\"], \"validation MSE\", round(row[\"oof_mse\"], 4))",
              "output": {
                "label": "Output",
                "text": "1 ridge_langevin validation MSE 1.1631\n2 kramers_langevin_de validation MSE 1.37\n3 telegrapher_advection_pde validation MSE 1.3473",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "Optional `report_to=\"wandb\"`, `\"clearml\"` or `\"jsonl\"` on `model.fit` enables experiment tracking. See the [published leaderboard tables](#published-leaderboard--release-environment-comparison) in Section 6."
            }
          ]
        },
        {
          "id": "production-onnx-export--c20-microsecond-execution",
          "aliases": [
            "native-deployment"
          ],
          "title": "Production ONNX Export & C++20 Microsecond Execution",
          "title_text": "Production ONNX Export & C++20 Microsecond Execution",
          "blocks": [
            {
              "type": "subheading",
              "id": "export-trained-weights-and-run-the-native-engine",
              "title": "Export trained weights and run the native engine",
              "title_text": "Export trained weights and run the native engine"
            },
            {
              "type": "paragraph",
              "md": "Install ONNX export tools (requires C++20 compiler: Xcode CLT or GCC/Clang):"
            },
            {
              "type": "code",
              "language": "bash",
              "code": "python -m pip install '.[onnx]' cmake\npython -c \"import onnxruntime; print('ONNX Runtime available')\"",
              "output": {
                "label": "Output (last line)",
                "text": "ONNX Runtime available",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "Export to ONNX, build the C++20 bundle, and check Python vs standalone C++ parity (`--native` enables this step):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "export = tuned.to_onnx(output / \"forecast.onnx\", seq_len=16)\nassert export.verified\nstrategy = to.TradingStrategy(model=tuned, regime=\"oneday\", device=\"cpu\")\nbundle = strategy.export_cpp_bundle(output / \"native-bundle\", compile_cpp=True)\nfeatures = test_inputs[False][0]\nwith to.CppOnnxPredictor(bundle) as engine:\n    live = engine.predict(features.features[:1], features.mirror_features[:1],\n                          dt=features.dt_s[:1], scale=features.scale[:1],\n                          fee_bp=0.50, latency_ms=5.0, now_ns=int(features.timestamps_ns[0]),\n                          origin_ns=int(test_tape.origin_ns))\n# Export the same book, per-output scales, decision timestamp and session origin for C++.\nrow, mirror = features.features[0], features.mirror_features[0]\nwith (output / \"native-bundle\" / \"readme-event.txt\").open(\"w\") as stream:\n    print(len(row), float(features.dt_s[0]), int(features.timestamps_ns[0]),\n          int(test_tape.origin_ns), file=stream)\n    np.savetxt(stream, np.stack([row, mirror]), fmt=\"%.9g\")\n    np.savetxt(stream, features.scale[:1], fmt=\"%.9g\")\n    print(live[\"target_pos_usd\"][0], file=stream)\nprint(\"Recorded event exported:\", len(row), \"features | ONNX parity:\", export.verified)",
              "output": {
                "label": "Output",
                "text": "Recorded event exported: 96 features | ONNX parity: True",
                "default_open": true
              }
            },
            {
              "type": "paragraph",
              "md": "The standalone C++ program opens the same bundle, prepares the inputs named in its ONNX graph and runs calibration and the Bellman execution decision. Its implementation uses `OnnxModelRunner`, `JointLeverageCalibratorCpp::from_json_file` and `BellmanQVIDPExecutorCpp::from_json_file`. [Native CLI source](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/apps/olivie_infer_cli.cpp) · [C++ deployment guide](https://github.com/daniil-777/tradingOlivie/blob/main/docs/ONNX_AND_CPP_DEPLOYMENT_GUIDE.md) · [Latency study](https://github.com/daniil-777/tradingOlivie/blob/main/docs/CPP_VS_PYTHON_LATENCY_AND_METRIC_STUDY.md)"
            },
            {
              "type": "subheading",
              "id": "call-the-model-calibrator-and-controller-from-c20",
              "title": "Call the model, calibrator and controller from C++20",
              "title_text": "Call the model, calibrator and controller from C++20"
            },
            {
              "type": "paragraph",
              "md": "This minimal client takes the bundle directory as its argument. It reads the recorded book, its mirrored features, scale and timestamps exported above, then prints the target position in USD. The README runner compiles and executes this exact program with `--native`."
            },
            {
              "type": "code",
              "language": "cpp",
              "code": "#include \"tradingOlivie/inference.hpp\"\n\n#include <algorithm>\n#include <array>\n#include <filesystem>\n#include <fstream>\n#include <cstdint>\n#include <iostream>\n#include <unordered_map>\n#include <vector>\n\nint main(int argc, char** argv) {\n    if (argc != 2) return 2;\n    using namespace tradingOlivie;\n    const std::filesystem::path bundle(argv[1]);\n    const auto manifest = (bundle / \"deployment_manifest.json\").string();\n    OnnxModelRunner runner((bundle / \"model.onnx\").string());\n    auto calibrator = JointLeverageCalibratorCpp::from_json_file(manifest);\n    auto controller = BellmanQVIDPExecutorCpp::from_json_file(manifest);\n\n    std::ifstream event(bundle / \"readme-event.txt\");\n    std::int64_t width, now_ns, origin_ns;\n    float dt;\n    if (!(event >> width >> dt >> now_ns >> origin_ns) ||\n        width <= 0 || width != runner.inferred_feature_dim(\"inputs\")) return 1;\n    std::vector<float> book(width), mirror(width);\n    for (auto& value : book) if (!(event >> value)) return 1;\n    for (auto& value : mirror) if (!(event >> value)) return 1;\n    std::array<float, 74> scales{};  // One scale for each output of the saved model.\n    for (auto& value : scales) if (!(event >> value)) return 1;\n    std::int64_t expected_target;\n    if (!(event >> expected_target)) return 1;\n    std::unordered_map<std::string, TensorViewF32> inputs{\n        {\"inputs\", {book.data(), {1, width}, book.size()}},\n        {\"inputs_mirror\", {mirror.data(), {1, width}, mirror.size()}}\n    };\n    const auto& names = runner.input_names();\n    if (std::find(names.begin(), names.end(), \"dt\") != names.end()) {\n        inputs.emplace(\"dt\", TensorViewF32{&dt, {1}, 1});\n    }\n\n    const auto raw = runner.run(inputs);\n    const auto edge = calibrator.unpack_and_transform(raw.at(0).data.data(), raw.at(1).data.data(),\n                                                       scales.data(), 1, scales.size());\n    const auto decision = controller.step(edge.edge_bp.data(), edge.edge_tail_bp.data(),\n                                          edge.edge_std_bp.data(), 0.50, 5.0, 0, 0, now_ns, origin_ns);\n    if (decision.target_pos_usd_v0 != expected_target) return 1;\n    std::cout << \"Native target position (USD): \" << decision.target_pos_usd_v0 << '\\n';\n}",
              "output": {
                "label": "Output",
                "text": "Native target position (USD): 0",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "solution-submission-packager",
          "aliases": [],
          "title": "Solution Submission Packager",
          "title_text": "Solution Submission Packager",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Build a self-contained, pre-seal hygiene-audited reviewer bundle (`tradingOlivie_solution.zip`) with Proprietary Evaluation-Only `LICENSE`, `README_REVIEWER.md`, runnable `run_solution.py`, SHA-256 `MANIFEST.json`, PnL/position charts, high-resolution methods taxonomy PNG/PDF, 101-row `methods_table.csv`, notebooks, and clean source (or via CLI `python -m tradingOlivie.cli package-submission`):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie as to\n\nreport = to.build_submission_zip(\n    \"olivie-output/tradingOlivie_solution.zip\",\n    include_source=False,\n    include_notebooks=False,\n    include_docs=False,\n    recipient=\"Quantitative Research Review\",\n)\nprint(\n    f\"version={report.version} hygiene={report.hygiene_passed} \"\n    f\"prompt_history={report.prompt_history_included} files>=9:{report.file_count >= 9}\"\n)",
              "output": {
                "label": "Output",
                "text": "version=3.2.0 hygiene=True prompt_history=False files>=9:True",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "interactive-colab-notebooks",
          "aliases": [],
          "title": "Interactive Colab Notebooks",
          "title_text": "Interactive Colab Notebooks",
          "blocks": [
            {
              "type": "list",
              "ordered": false,
              "items": [
                "[`01_Quickstart_HuggingFace_Style_Trading.ipynb`](https://github.com/daniil-777/olivieStudio/blob/main/notebooks/01_Quickstart_HuggingFace_Style_Trading.ipynb) — `from_pretrained`, `.to_decisions()`, `methods_table()`, `forecast_next_day()` · [![Colab](./static/colab-badge.svg)](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/01_Quickstart_HuggingFace_Style_Trading.ipynb)",
                "[`02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb`](https://github.com/daniil-777/olivieStudio/blob/main/notebooks/02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb) — 4-quadrant methods table, V6 Multi-Agent & MCP · [![Colab](./static/colab-badge.svg)](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb)",
                "[`03_Custom_Architecture_Processor_and_Trainer.ipynb`](https://github.com/daniil-777/olivieStudio/blob/main/notebooks/03_Custom_Architecture_Processor_and_Trainer.ipynb) — Custom Z2 order-book model & `.fit()` · [![Colab](./static/colab-badge.svg)](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/03_Custom_Architecture_Processor_and_Trainer.ipynb)",
                "[`04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb`](https://github.com/daniil-777/olivieStudio/blob/main/notebooks/04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb) — Dual-Venue 3-clock replay, decisions & charts · [![Colab](./static/colab-badge.svg)](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb)",
                "[`05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb`](https://github.com/daniil-777/olivieStudio/blob/main/notebooks/05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb) — PIT news curation, Bellman/QVI DP & Mood · [![Colab](./static/colab-badge.svg)](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb)"
              ]
            }
          ]
        },
        {
          "id": "documentation",
          "aliases": [],
          "title": "Documentation",
          "title_text": "Documentation",
          "blocks": [
            {
              "type": "list",
              "ordered": false,
              "items": [
                "Forecasts & execution: [Temporal DEs](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/temporal_de/README.md) · [Order-flow signals](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/n6_causal_signals/README.md) · [Online RL](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/online_execution_rl/README.md) · [Online DP](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/online_dp/README.md) · [Trend & timing](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/trend_timing/README.md) · [Entry value](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/counterfactual_entry_value/RESULTS.md) · [Paired replay audit (41 methods)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/RESEARCHER_TEST_TRUST_AND_SIMPLIFICATION_AUDIT.md)",
                "Studies: [$1M portfolios](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/n6_causal_signals/RESULTS.md) · [$25k portfolios](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/physics_signal_benchmark/README.md) · [Counterfactual entry/news](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/counterfactual_entry_value/README.md) · [Innovation gate](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/innovation_gate/README.md) ([Research](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/innovation_gate/RESEARCH.md)) · [Forecast transport](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/forecast_transport/README.md) · [Market dynamics](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/market_dynamics/README.md) ([N6 decision](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/market_dynamics/N6_DECISION_TABLE.md) · [Joint uncertainty](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/market_dynamics/N6_JOINT_UNCERTAINTY.md)) · [N6 operator](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/n6_service/OPERATOR_RESULTS.md) ([Interpretation](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/n6_service/INTERPRETATION.md)) · [Neural DP](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/neural_dp/README.md) ([Monthly](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/neural_dp/ROUTER_MONTHLY_RESULTS.md) · [Chart](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/neural_dp/outputs/router_monthly/paired_cash.png)) · [`v43` archive](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/deep_research_v43/README.md)"
              ]
            },
            {
              "type": "subheading",
              "id": "reproducing-rolling-n6-monthly-sessions",
              "title": "Reproducing rolling N6 monthly sessions",
              "title_text": "Reproducing rolling N6 monthly sessions"
            },
            {
              "type": "paragraph",
              "md": "Pass `expert_book_clock=\"historical_monotonic\"` to `TradingStrategy.from_pretrained` for historical N6 monthly sessions (routing/fills stay on exchange timestamps). [Examples](https://github.com/daniil-777/tradingOlivie/blob/main/docs/N6_HISTORICAL_EXPERT_CLOCK.md) · [Simplification review](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_SIMPLIFICATION_REVIEW.md)"
            },
            {
              "type": "list",
              "ordered": false,
              "items": [
                "[Methods Book (7 Ch. + 50 Cards)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md) ([Reader ↗](./book.html) · [Playbook ↗](./book.html#chapter-g0-master-playbook-tables) · [Top 10 ↗](./book.html#chapter-g4-top-10-methods) · [G5 ↗](./book.html#chapter-g5-simplified-math-and-trust) · [G6 ↗](./book.html#chapter-g6-agentic-architecture)) · [Multi-Agent Architecture](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_MULTI_AGENT_TRADING.md) · [V6 Adaptive/News/MCP](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_V6_RESEARCH_REPORT.md) ([Plan](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_V6_10H_PLAN.md)) · [Agentic Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_METHOD_FULL_AUDIT.md) · [Solution](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/researcher_test_solution.py) · [Trust Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/RESEARCHER_TEST_TRUST_AND_SIMPLIFICATION_AUDIT.md) · [Output Simplification](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OUTPUT_SIMPLIFICATION_RESEARCH.md) · [Controllers & DP](https://github.com/daniil-777/tradingOlivie/blob/main/docs/CONTROLLERS_AND_DP_SIMPLIFICATION_STUDY.md) · [50 Icons](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md) · [Studio Fine-Tune](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_STUDIO_TRAINING_AND_NEWS_AUDIT.md) · [Web Studio Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/WEBAPP_FULL_AUDIT_REPORT.md) · [`auto_best` Selection](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTO_MODEL_SELECTION_ALGORITHM.md) · [Warm-Pool Server](https://github.com/daniil-777/tradingOlivie/blob/main/docs/FAST_MODEL_SERVER_RESEARCH.md) · [Next-Day Forecaster](https://github.com/daniil-777/tradingOlivie/blob/main/docs/NEXT_DAY_PROBABILISTIC_FORECAST_RESEARCH.md)",
                "[Adaptive `v37`–`v43` Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md) · [XL Pipeline](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_XL.md) · [Autonomy](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTONOMY.md) · [`Selector v2`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/ADAPTIVE_METHOD_AND_SCENARIO_SELECTION.md) ([Results](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/adaptive_method_selection/RESULTS.md) · [Audit](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/adaptive_method_selection/AUDIT.md)) · [Selection `v40`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/SELECTION_V40.md) · [Probabilistic `v41`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/PROBABILISTIC.md) · [Executive Table](https://github.com/daniil-777/tradingOlivie/blob/main/docs/EXECUTIVE_TOP_RESULTS_TABLE.md) · [News Decision Memo](https://github.com/daniil-777/tradingOlivie/blob/main/docs/NEWS_VALUE_DECISION_MEMO.md) · [Submission Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/SUBMISSION_READINESS_AUDIT.md)",
                "[Mood v2 & Whole-Library](https://github.com/daniil-777/tradingOlivie/blob/main/docs/WHOLE_LIBRARY_METHODS_AND_MOOD_ANALYSIS.md) · [Flow v2](https://github.com/daniil-777/tradingOlivie/blob/main/docs/FLOW_METHODS_RESEARCH_AND_INTEGRATION.md) · [Distributional/SCPI RL](https://github.com/daniil-777/tradingOlivie/blob/main/docs/RL_METHODS_RESEARCH_AND_INTEGRATION.md) · [C++20 vs Python](https://github.com/daniil-777/tradingOlivie/blob/main/docs/CPP_VS_PYTHON_LATENCY_AND_METRIC_STUDY.md) · [Post-Repair 26-Sys](https://github.com/daniil-777/tradingOlivie/blob/main/docs/POST_REPAIR_CERTIFICATION_REPORT.md) · [Rolling N6 Card](https://github.com/daniil-777/tradingOlivie/blob/main/docs/ROLLING_ADAPTIVE_5M_MODEL_CARD.md) · [Two-Day Reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/docs/TWO_DAY_RECONCILIATION_AND_REPRODUCIBILITY.md) · [User Guide](https://github.com/daniil-777/tradingOlivie/blob/main/docs/USER_GUIDE_FIT_PREDICT_AND_TRACKING.md) · [1-Day N6 Study](https://github.com/daniil-777/tradingOlivie/blob/main/docs/LOB_DE_NEWS_ITERATIVE_CHAMPION_STUDY.md) · [Multimodal Research](https://github.com/daniil-777/tradingOlivie/blob/main/docs/MULTIMODAL_AMAZON_CHAMPION_RESEARCH.md)",
                "[Higher-Fees](https://github.com/daniil-777/tradingOlivie/blob/main/docs/HIGHER_FEES_AND_SCENARIO_BREAKDOWN.md) · [`>+40` News Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/NEWS_OVER40_AND_AMAZON_2DAYS_AUDIT.md) · [News Sync Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/NEWS_SYNC_AND_RESEARCHER_TASK_HONESTY_AUDIT.md) · [Cross-Branch Synthesis](https://github.com/daniil-777/tradingOlivie/blob/main/docs/CROSS_BRANCH_METHODS_AND_PR_SYNTHESIS.md) · [ONNX & C++20](https://github.com/daniil-777/tradingOlivie/blob/main/docs/ONNX_AND_CPP_DEPLOYMENT_GUIDE.md) · [Encoder/DE Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/ENCODER_AND_DE_SIMPLIFICATION_AUDIT.md) · [Homogeneity Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/DIFFERENTIAL_EQUATIONS_DEEP_AUDIT.md) · [Certification](https://github.com/daniil-777/tradingOlivie/blob/main/docs/BENCHMARK_CERTIFICATION.md) · [Taxonomy](https://github.com/daniil-777/tradingOlivie/blob/main/docs/TOP20_METHODS_TAXONOMY.md) · [6-Regime](https://github.com/daniil-777/tradingOlivie/blob/main/docs/REGIME_PROGRESSION_GUIDE.md) · [10-Domain News](https://github.com/daniil-777/tradingOlivie/blob/main/docs/MULTIMODAL_NEWS_DOMAINS_GUIDE.md) · [DP & Mood](https://github.com/daniil-777/tradingOlivie/blob/main/docs/DYNAMIC_PROGRAMMING_AND_MOOD_RESEARCH.md) · [Zero-Pickle](https://github.com/daniil-777/tradingOlivie/blob/main/docs/HUGGINGFACE_ARCHITECTURE.md) · [Codebase Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/HONEST_CODEBASE_AUDIT.md)"
              ]
            }
          ]
        },
        {
          "id": "method-taxonomy",
          "aliases": [],
          "title": "Method taxonomy",
          "title_text": "Method taxonomy",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Rows group variants of the same architecture. Follow a name to its book card, benchmark or implementation. [Search the table in Studio](./book.html?lang=en#method-taxonomy)"
            },
            {
              "type": "figure",
              "src": "./static/docs-figures/methods_taxonomy_hires.png",
              "alt": "tradingOlivie Methods Taxonomy Map (300 DPI, 101 Audited Methods)",
              "caption": "tradingOlivie Methods Taxonomy Map (300 DPI, 101 Audited Methods)"
            },
            {
              "type": "paragraph",
              "md": "[Download Hi-Res PNG (300 DPI)](./static/docs-figures/methods_taxonomy_hires.png) · [Download Vector PDF](./static/docs-figures/methods_taxonomy_hires.pdf)"
            },
            {
              "type": "table",
              "headers": [
                "Method type",
                "How it works",
                "Architectures and methods"
              ],
              "alignments": [
                "left",
                "left",
                "left"
              ],
              "rows": [
                [
                  "[Linear models and boosted trees](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-linear)",
                  "Fit regularized coefficients or combine trees with constant or linear leaf predictions.",
                  "9"
                ],
                [
                  "[Differential equations and state-space models](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-dynamics)",
                  "Advance a physical or learned state using the actual time between book events.",
                  "22"
                ],
                [
                  "[Neural sequence and depth models](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-neural)",
                  "Learn nonlinear features from ordered price levels, short histories or long event sequences.",
                  "8"
                ],
                [
                  "[Order flow, trends and cross-venue pricing](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-flow)",
                  "Measure queue pressure, signed trades and the relative price of the two contracts.",
                  "12"
                ],
                [
                  "[Market ensembles and distillation](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-ensemble)",
                  "Combine complementary forecasts across families or horizons, or train students to reproduce them.",
                  "18"
                ],
                [
                  "[News and multimodal forecasting](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-news)",
                  "Combine the order book with text available at decision time through attention, residuals or learned gates.",
                  "28"
                ],
                [
                  "[Regimes and probabilistic forecasts](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-regime)",
                  "Estimate a changing market state, forecast distribution or probability of a favorable outcome.",
                  "10"
                ],
                [
                  "[Dynamic programming and reinforcement learning](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-control)",
                  "Choose inventory or an execution action under costs, fill uncertainty and position limits.",
                  "13"
                ],
                [
                  "[Model selection, calibration and adaptive execution](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-selection)",
                  "Update model weights, calibration or a policy choice using completed validation blocks or matured feedback.",
                  "20"
                ],
                [
                  "[Execution runtime and parity](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_TAXONOMY.md#type-runtime)",
                  "Compare independent implementations and measure latency on the same signals.",
                  "2"
                ]
              ],
              "is_executive": false,
              "filterable": true
            },
            {
              "type": "details",
              "summary": "Show every method, benchmark variant and implementation",
              "summary_text": "Show every method, benchmark variant and implementation",
              "blocks": [
                {
                  "type": "subheading",
                  "id": "linear-models-and-boosted-trees",
                  "title": "Linear models and boosted trees",
                  "title_text": "Linear models and boosted trees"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "Mirror-balanced, fill-weighted ridge",
                      "Book [`ridge`](./book.html#ridge)<br>Study [`compare_ridge_langevin`](./book.html?architecture=ridge#chapter-0-foundations)",
                      "[timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py) · [scale_free_ridge](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/scale_free_ridge.py)"
                    ],
                    [
                      "Scale-free ridge with online gain",
                      "Benchmark [`scale_free_ridge_gain_v37`](./book.html?method=scale_free_ridge_gain_v37#ridge)",
                      "[study](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/scale_free_gain/study.py) · [online_gain](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/calibration/online_gain.py) · [scale_free_ridge](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/scale_free_ridge.py) · [timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Sign-symmetric bagged trees with linear leaves",
                      "Book [`tree`](./book.html#tree)<br>Benchmark [`tree_lin_v38`](./book.html?method=tree_lin_v38#tree)",
                      "[tree_ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/tree_ensembles.py) · [block_bagging](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/block_bagging.py)"
                    ],
                    [
                      "Optimizer · scale-free ridge",
                      "Optimizer [`scale_free_ridge`](./book.html?architecture=opt-scale-free-ridge#chapter-0-foundations)",
                      "[scale_free_ridge](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/scale_free_ridge.py) · [catalog](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/catalog.py) · [timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Optimizer · bagged constant-leaf trees",
                      "Optimizer [`z2_bagged_trees_const`](./book.html?architecture=opt-constant-leaf-trees#chapter-0-foundations)",
                      "[tree_ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/tree_ensembles.py) · [catalog](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/catalog.py) · [block_bagging](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/block_bagging.py)"
                    ],
                    [
                      "Optimizer · bagged linear-leaf trees",
                      "Optimizer [`z2_bagged_trees`](./book.html?architecture=opt-linear-leaf-trees#chapter-0-foundations)",
                      "[tree_ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/tree_ensembles.py) · [catalog](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/catalog.py) · [block_bagging](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/block_bagging.py)"
                    ],
                    [
                      "Mirror-paired ridge regression",
                      "Benchmark [`lb1d_ridge_langevin`](./book.html?method=lb1d_ridge_langevin#ridge)<br>SDK [`ridge_langevin`](./book.html?architecture=sdk-ridge-langevin#chapter-0-foundations)<br>Optimizer [`ridge_langevin`](./book.html?architecture=sdk-ridge-langevin#chapter-0-foundations)",
                      "[timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Mirror-paired boosted trees",
                      "Benchmark [`lb1d_z2_antisym_gbdt`](./book.html?method=lb1d_z2_antisym_gbdt#tree)<br>SDK [`z2_antisym_gbdt`](./book.html?architecture=sdk-z2-antisym-gbdt#chapter-0-foundations)<br>Optimizer [`z2_antisym_gbdt`](./book.html?architecture=sdk-z2-antisym-gbdt#chapter-0-foundations)",
                      "[timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Payoff regression",
                      "Research module",
                      "[payoff_regression](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/payoff_regression.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "differential-equations-and-state-space-models",
                  "title": "Differential equations and state-space models",
                  "title_text": "Differential equations and state-space models"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "Kramers–Langevin phase-space model",
                      "Book [`kramers`](./book.html#kramers)<br>Study [`compare_kramers_langevin_de`](./book.html?architecture=kramers#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [onnx_model_runner](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/onnx_model_runner.hpp)"
                    ],
                    [
                      "Telegrapher wave and advection model",
                      "Book [`telegraph`](./book.html#telegraph)<br>Study [`compare_telegrapher_advection_pde`](./book.html?architecture=telegraph#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [modeling_utils](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/modeling_utils.py)"
                    ],
                    [
                      "One-day DE8 · eight dynamics models",
                      "Benchmark [`Pure_HomogDE8_1Day_SV`](./book.html?method=Pure_HomogDE8_1Day_SV#book-homog)",
                      "[postfix_26systems_reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/postfix_26systems_reconciliation.json) · [de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py) · [ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Multi-day DE8 · eight dynamics models",
                      "Benchmark [`Pure_HomogDE8_MultiDay_SV`](./book.html?method=Pure_HomogDE8_MultiDay_SV#lob9-de4)",
                      "[postfix_26systems_reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/postfix_26systems_reconciliation.json) · [de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py) · [ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "ADI–Prony spectral operator",
                      "Benchmark [`lb1d_adi_prony`](./book.html?method=lb1d_adi_prony#rung1)<br>SDK [`adi_prony`](./book.html?architecture=sdk-adi-prony#chapter-0-foundations)<br>Optimizer [`adi_prony`](./book.html?architecture=sdk-adi-prony#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py)"
                    ],
                    [
                      "Rational Chebyshev network",
                      "Benchmark [`lb1d_chebyshev_rational_kan`](./book.html?method=lb1d_chebyshev_rational_kan#rung1)<br>SDK [`chebyshev_rational_kan`](./book.html?architecture=sdk-chebyshev-rational-kan#chapter-0-foundations)<br>Optimizer [`chebyshev_rational_kan`](./book.html?architecture=sdk-chebyshev-rational-kan#chapter-0-foundations)",
                      "[ssm_kan](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ssm_kan.py)"
                    ],
                    [
                      "Fokker–Planck moment operator",
                      "Benchmark [`lb1d_fokker_planck_km`](./book.html?method=lb1d_fokker_planck_km#kramers)<br>SDK [`fokker_planck_km`](./book.html?architecture=sdk-fokker-planck-km#chapter-0-foundations)<br>Optimizer [`fokker_planck_km`](./book.html?architecture=sdk-fokker-planck-km#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py)"
                    ],
                    [
                      "Homogeneous liquid state-space model",
                      "Benchmark [`lb1d_homog_liquid_ssm`](./book.html?method=lb1d_homog_liquid_ssm#rung1)<br>SDK [`homog_liquid_ssm`](./book.html?architecture=sdk-homog-liquid-ssm#chapter-0-foundations)<br>Optimizer [`homog_liquid_ssm`](./book.html?architecture=sdk-homog-liquid-ssm#chapter-0-foundations)",
                      "[ssm_kan](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ssm_kan.py)"
                    ],
                    [
                      "Kramers–Langevin encoder",
                      "SDK [`kramers_langevin_de`](./book.html?architecture=sdk-kramers-langevin-de#chapter-0-foundations)<br>Optimizer [`kramers_langevin_de`](./book.html?architecture=sdk-kramers-langevin-de#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py)"
                    ],
                    [
                      "Lorentz-normalized liquid model",
                      "Benchmark [`lb1d_lorentz_liquid_ssm`](./book.html?method=lb1d_lorentz_liquid_ssm#rung1)<br>SDK [`lorentz_liquid_ssm`](./book.html?architecture=sdk-lorentz-liquid-ssm#chapter-0-foundations)<br>Optimizer [`lorentz_liquid_ssm`](./book.html?architecture=sdk-lorentz-liquid-ssm#chapter-0-foundations)",
                      "[ssm_kan](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ssm_kan.py)"
                    ],
                    [
                      "Mori–Zwanzig memory operator",
                      "Benchmark [`lb1d_mori_zwanzig`](./book.html?method=lb1d_mori_zwanzig#kramers)<br>SDK [`mori_zwanzig`](./book.html?architecture=sdk-mori-zwanzig#chapter-0-foundations)<br>Optimizer [`mori_zwanzig`](./book.html?architecture=sdk-mori-zwanzig#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py)"
                    ],
                    [
                      "Port-Hamiltonian dynamics",
                      "Benchmark [`lb1d_port_hamiltonian`](./book.html?method=lb1d_port_hamiltonian#kramers)<br>SDK [`port_hamiltonian`](./book.html?architecture=sdk-port-hamiltonian#chapter-0-foundations)<br>Optimizer [`port_hamiltonian`](./book.html?architecture=sdk-port-hamiltonian#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py)"
                    ],
                    [
                      "Telegrapher wave operator",
                      "SDK [`telegrapher_advection_pde`](./book.html?architecture=sdk-telegrapher-advection-pde#chapter-0-foundations)<br>Optimizer [`telegrapher_advection_pde`](./book.html?architecture=sdk-telegrapher-advection-pde#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py)"
                    ],
                    [
                      "Underdamped oscillator",
                      "Benchmark [`lb1d_uddo_physres`](./book.html?method=lb1d_uddo_physres#kramers)<br>SDK [`uddo_physres`](./book.html?architecture=sdk-uddo-physres#chapter-0-foundations)<br>Optimizer [`uddo_physres`](./book.html?architecture=sdk-uddo-physres#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py)"
                    ],
                    [
                      "Lead–lag controlled state model",
                      "Benchmark [`lb1d_zoh_cde_leadlag_ssm`](./book.html?method=lb1d_zoh_cde_leadlag_ssm#rung1)<br>SDK [`zoh_cde_leadlag_ssm`](./book.html?architecture=sdk-zoh-cde-leadlag-ssm#chapter-0-foundations)<br>Optimizer [`zoh_cde_leadlag_ssm`](./book.html?architecture=sdk-zoh-cde-leadlag-ssm#chapter-0-foundations)",
                      "[ssm_kan](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ssm_kan.py)"
                    ],
                    [
                      "Activity-clock pressure filters",
                      "Research module",
                      "[activity_clock](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/activity_clock.py) · [activity_readout](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/activity_readout.py)"
                    ],
                    [
                      "Controlled order-flow dynamics",
                      "Research module",
                      "[controlled_dynamics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/controlled_dynamics.py) · [controlled_stream](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/controlled_stream.py)"
                    ],
                    [
                      "Depth reaction–diffusion",
                      "Research module",
                      "[depth_diffusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/depth_diffusion.py) · [depth_diffusion_stream](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/depth_diffusion_stream.py)"
                    ],
                    [
                      "Receipt-time ODE forecast bank",
                      "Research module",
                      "[temporal_de](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/temporal_de.py) · [temporal_de_online](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/temporal_de_online.py) · [temporal_de_types](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/temporal_de_types.py)"
                    ],
                    [
                      "Marked book transport",
                      "Research module",
                      "[marked_transport](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/marked_transport.py) · [transport_forecast](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/transport_forecast.py)"
                    ],
                    [
                      "Queue excitation and refill hazards",
                      "Research module",
                      "[model](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/queue_physics/model.py) · [excitation](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/queue_physics/excitation.py) · [clock_model](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/queue_physics/clock_model.py) · [hazard_history](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/queue_physics/hazard_history.py) · [online_hazard](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/online_hazard.py)"
                    ],
                    [
                      "Finite-history sensor observers",
                      "Research module",
                      "[sensor_observer](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/sensor_observer.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "neural-sequence-and-depth-models",
                  "title": "Neural sequence and depth models",
                  "title_text": "Neural sequence and depth models"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "TiDE dense time-series encoder",
                      "Benchmark [`lb1d_google_tide`](./book.html?method=lb1d_google_tide#rung1)<br>SDK [`google_tide`](./book.html?architecture=sdk-google-tide#chapter-0-foundations)<br>Optimizer [`google_tide`](./book.html?architecture=sdk-google-tide#chapter-0-foundations)",
                      "[timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Griffin temporal encoder",
                      "Benchmark [`lb1d_griffin_fdt`](./book.html?method=lb1d_griffin_fdt#rung1)<br>SDK [`griffin_fdt`](./book.html?architecture=sdk-griffin-fdt#chapter-0-foundations)<br>Optimizer [`griffin_fdt`](./book.html?architecture=sdk-griffin-fdt#chapter-0-foundations)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py)"
                    ],
                    [
                      "Homogeneous SwiGLU perceptron",
                      "Benchmark [`lb1d_homog_swiglu_mlp`](./book.html?method=lb1d_homog_swiglu_mlp#rung1)<br>SDK [`homog_swiglu_mlp`](./book.html?architecture=sdk-homog-swiglu-mlp#chapter-0-foundations)<br>Optimizer [`homog_swiglu_mlp`](./book.html?architecture=sdk-homog-swiglu-mlp#chapter-0-foundations)",
                      "[timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Causal patch mixer",
                      "Benchmark [`lb1d_patch_tsmixer`](./book.html?method=lb1d_patch_tsmixer#rung1)<br>SDK [`patch_tsmixer`](./book.html?architecture=sdk-patch-tsmixer#chapter-0-foundations)<br>Optimizer [`patch_tsmixer`](./book.html?architecture=sdk-patch-tsmixer#chapter-0-foundations)",
                      "[timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Causal dilated WaveNet",
                      "Benchmark [`lb1d_rough_hawkes_wavenet`](./book.html?method=lb1d_rough_hawkes_wavenet#flow-pillar)<br>SDK [`rough_hawkes_wavenet`](./book.html?architecture=sdk-rough-hawkes-wavenet#chapter-0-foundations)<br>Optimizer [`rough_hawkes_wavenet`](./book.html?architecture=sdk-rough-hawkes-wavenet#chapter-0-foundations)",
                      "[ssm_kan](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ssm_kan.py)"
                    ],
                    [
                      "Gated variable selection",
                      "Benchmark [`lb1d_tft_varsel`](./book.html?method=lb1d_tft_varsel#rung1)<br>SDK [`tft_varsel`](./book.html?architecture=sdk-tft-varsel#chapter-0-foundations)<br>Optimizer [`tft_varsel`](./book.html?architecture=sdk-tft-varsel#chapter-0-foundations)",
                      "[timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Depth vision on book images",
                      "Research module",
                      "[depth_vision](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/depth_vision.py) · [depth_vision_cpu](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/depth_vision_cpu.py) · [depth_vision_stream](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/depth_vision_stream.py)"
                    ],
                    [
                      "Residual LSTM on synchronized book windows",
                      "Research module",
                      "[residual_lstm](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/residual_lstm.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "order-flow-trends-and-cross-venue-pricing",
                  "title": "Order flow, trends and cross-venue pricing",
                  "title_text": "Order flow, trends and cross-venue pricing"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "Laconic v14 · five one-second flow rules",
                      "Benchmark [`v22_laconic_v14`](./book.html?method=v22_laconic_v14#flow-rule)",
                      "[v22_flow_rl_mood_cpp_summary](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/v22_flow_rl_mood_cpp_summary.json) · [flow_cascade](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/flow_cascade.py) · [order_flow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/order_flow.py) · [flow_and_kinematics](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/flow_and_kinematics.hpp)"
                    ],
                    [
                      "Learned cross-venue flow and execution",
                      "Book [`flow-pillar`](./book.html#flow-pillar)<br>Study [`v22_olivie_flow_v2_neural`](./book.html?architecture=flow-pillar#chapter-0-foundations)",
                      "[order_flow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/order_flow.py) · [flow_cascade](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/flow_cascade.py) · [refill_guard](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/refill_guard.py)"
                    ],
                    [
                      "Order-Flow v2 · rule-based execution",
                      "Book [`flow-rule`](./book.html#flow-rule)<br>Benchmark [`v22_olivie_flow_v2`](./book.html?method=v22_olivie_flow_v2#flow-rule)",
                      "[flow_cascade](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/flow_cascade.py) · [order_flow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/order_flow.py) · [flow_and_kinematics](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/flow_and_kinematics.hpp) · [flow_and_kinematics](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/src/flow_and_kinematics.cpp)"
                    ],
                    [
                      "Staged asymmetric flow strategy · two venues",
                      "Benchmark [`v22_nextgen_v4_dual_attn`](./book.html?method=v22_nextgen_v4_dual_attn#flow-pillar)",
                      "[v22_flow_rl_mood_cpp_summary](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/v22_flow_rl_mood_cpp_summary.json) · [flow_cascade](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/flow_cascade.py) · [order_flow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/order_flow.py) · [refill_guard](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/refill_guard.py)"
                    ],
                    [
                      "Order book with 28 slow time-series features",
                      "Book [`lob-ts28`](./book.html#lob-ts28)<br>Benchmark [`Rung3_MultiDay_LOB_TS28_SingleVenue`](./book.html?method=Rung3_MultiDay_LOB_TS28_SingleVenue#lob-ts28)",
                      "[orderbook](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/orderbook.py) · [ssm_kan](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ssm_kan.py) · [timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py) · [raw_financial](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/raw_financial.py)"
                    ],
                    [
                      "Multi-scale cross-venue flow",
                      "SDK [`multiscale_cross_venue_flow`](./book.html?architecture=sdk-multiscale-cross-venue-flow#chapter-0-foundations)<br>Optimizer [`multiscale_cross_venue_flow`](./book.html?architecture=sdk-multiscale-cross-venue-flow#chapter-0-foundations)",
                      "[order_flow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/order_flow.py)"
                    ],
                    [
                      "Two-venue basis and price discovery",
                      "Research module",
                      "[coupled_basis](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/coupled_basis.py) · [basis_stream](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/basis_stream.py) · [price_discovery](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/price_discovery.py)"
                    ],
                    [
                      "Transient cross-venue price impact",
                      "Research module",
                      "[transient_impact](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/transient_impact.py)"
                    ],
                    [
                      "Signed-flow trend correction and calibration",
                      "Research module",
                      "[learned_trend](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/learned_trend.py) · [trend_flow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/trend_flow.py) · [trend_calibration](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/trend_calibration.py)"
                    ],
                    [
                      "Spread-constrained trend and entry timing",
                      "Research module",
                      "[spread_play](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/spread_play.py) · [trend_timing](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/trend_timing.py) · [trend_timing](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/trend_timing.py) · [stable_trend](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/stable_trend.py)"
                    ],
                    [
                      "Finite-impulse and change detectors",
                      "Research module",
                      "[signal_filter](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/signal_filter.py) · [sensor_detector](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/sensor_detector.py)"
                    ],
                    [
                      "Four-second inverse-return signals",
                      "Research module",
                      "[market_signals](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_signals.py) · [streaming_markout](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/streaming_markout.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "market-ensembles-and-distillation",
                  "title": "Market ensembles and distillation",
                  "title_text": "Market ensembles and distillation"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "One-day homogeneous order-book model",
                      "Book [`book-homog`](./book.html#book-homog)<br>Benchmark [`TrackA_1Day_LOB_HomogDE_SV`](./book.html?method=TrackA_1Day_LOB_HomogDE_SV#book-homog)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [calibrator](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/calibration/calibrator.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [calibrator_and_dp](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/calibrator_and_dp.hpp)"
                    ],
                    [
                      "Equal10 · ten equally weighted families",
                      "Book [`equal10`](./book.html#equal10)<br>Benchmark [`equal10_v39`](./book.html?method=equal10_v39#equal10)",
                      "[scores](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/scores.py) · [pipeline](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/pipeline.py) · [bundle](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/bundle.py) · [calibrator](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/calibration/calibrator.py)"
                    ],
                    [
                      "Five-day book and dynamics ensemble",
                      "Book [`five-day`](./book.html#five-day)<br>Benchmark [`Rung2_5Day_FewDays_LOB_SingleVenue`](./book.html?method=Rung2_5Day_FewDays_LOB_SingleVenue#five-day)",
                      "[splits](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/splits.py) · [de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [rational_hjb](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/rational_hjb.py)"
                    ],
                    [
                      "One-day and multi-day forecast fusion",
                      "Book [`fusion`](./book.html#fusion)<br>Benchmark [`fusion_fork_f_v42`](./book.html?method=fusion_fork_f_v42#fusion)",
                      "[AUTODRIVE_METHODS_AND_METRICS_ANALYSIS](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md) · [autodrive_v39_v43_audited_summary](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/autodrive_v39_v43_audited_summary.json) · [forecast_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/forecast_fusion.py) · [scheduled](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/scheduled.py)"
                    ],
                    [
                      "Track A · homogeneous dynamics on two venues",
                      "Benchmark [`TrackA_1Day_LOB_HomogDE_DV`](./book.html?method=TrackA_1Day_LOB_HomogDE_DV#rung1-dv)",
                      "[de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [multimodal_dual_hjb](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/multimodal_dual_hjb.py) · [session](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/engine/session.py)"
                    ],
                    [
                      "Nine book models plus four dynamics models",
                      "Book [`lob9-de4`](./book.html#lob9-de4)<br>Benchmark [`MultiDay_LOB9_Plus_HomogDE4_SV`](./book.html?method=MultiDay_LOB9_Plus_HomogDE4_SV#lob9-de4)<br>Benchmark [`multiday_lob9_m0_recorded_tick`](./book.html?method=multiday_lob9_m0_recorded_tick#lob9-de4)",
                      "[ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Nine book and four dynamics models · two venues",
                      "Benchmark [`multiday_lob9_dv_m0d_recorded_tick`](./book.html?method=multiday_lob9_dv_m0d_recorded_tick#lob9-de4)",
                      "[dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [timeseries](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/timeseries.py)"
                    ],
                    [
                      "Reference plus linear-leaf trees",
                      "Book [`ref-tree`](./book.html#ref-tree)<br>Benchmark [`champion_plus_tree_lin_v38`](./book.html?method=champion_plus_tree_lin_v38#ref-tree)",
                      "[family_ensemble](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/family_ensemble.py) · [tree_ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/tree_ensembles.py) · [scores](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/scores.py)"
                    ],
                    [
                      "Nine-family one-day reference",
                      "Book [`ref9`](./book.html#ref9)<br>Benchmark [`published_champion_recorded_tick`](./book.html?method=published_champion_recorded_tick#ref9)",
                      "[forecasts](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/forecasts.py) · [catalog](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/catalog.py) · [scores](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/scores.py) · [family_ensemble](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/family_ensemble.py)"
                    ],
                    [
                      "Rung 1 · seven one-day market models",
                      "Book [`rung1`](./book.html#rung1)<br>Benchmark [`Rung1_1Day_LOB_SingleVenue`](./book.html?method=Rung1_1Day_LOB_SingleVenue#rung1)",
                      "[ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [de_physics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/de_physics.py) · [rational_hjb](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/rational_hjb.py) · [strategy](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/strategy.py)"
                    ],
                    [
                      "Two-venue market model and inventory control",
                      "Book [`rung1-dv`](./book.html#rung1-dv)<br>Benchmark [`TrackA_1Day_LOB_DualVenue`](./book.html?method=TrackA_1Day_LOB_DualVenue#rung1-dv)",
                      "[dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [multimodal_dual_hjb](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/multimodal_dual_hjb.py) · [session](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/engine/session.py)"
                    ],
                    [
                      "Horizon-decoupled model ensemble",
                      "Benchmark [`lb1d_horizon_decoupled_ensemble`](./book.html?method=lb1d_horizon_decoupled_ensemble#rung1)<br>SDK [`horizon_decoupled_ensemble`](./book.html?architecture=sdk-horizon-decoupled-ensemble#chapter-0-foundations)",
                      "[ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py)"
                    ],
                    [
                      "XL teacher distilled into one neural model",
                      "Book [`stu1`](./book.html#stu1)<br>Benchmark [`tstu_xl_distilled_v41`](./book.html?method=tstu_xl_distilled_v41#stu1)",
                      "[student](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/probabilistic_gate/scripts/student.py) · [pipeline](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/pipeline.py) · [monotone](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/monotone.py)"
                    ],
                    [
                      "Four-student distillation ensemble",
                      "Book [`stu4`](./book.html#stu4)<br>Benchmark [`tstus4_distilled_v41`](./book.html?method=tstus4_distilled_v41#stu4)",
                      "[student](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/probabilistic_gate/scripts/student.py) · [pipeline](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/pipeline.py) · [monotone](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/monotone.py)"
                    ],
                    [
                      "Family weighting and causal signal fusion",
                      "Research module",
                      "[family_ensemble](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/family_ensemble.py) · [causal_signal_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/causal_signal_fusion.py) · [streaming_signal_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/streaming_signal_fusion.py)"
                    ],
                    [
                      "Forecast fusion from matured errors",
                      "Research module",
                      "[forecast_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/forecast_fusion.py) · [streaming_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/streaming_fusion.py) · [adaptive_transport](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/adaptive_transport.py)"
                    ],
                    [
                      "Frozen market, depth and publisher specialists",
                      "Research module",
                      "[market_dynamics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_dynamics.py) · [market_dynamics_worker](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_dynamics_worker.py)"
                    ],
                    [
                      "Historical inverse-contract inventory models",
                      "Research module",
                      "[historical_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/historical_inventory.py) · [jump_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/jump_inventory.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "news-and-multimodal-forecasting",
                  "title": "News and multimodal forecasting",
                  "title_text": "News and multimodal forecasting"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "Five-day news and regime controller · BitMEX + Deribit",
                      "Benchmark [`FewDays5_Multimodal_DP_Mood_DV`](./book.html?method=FewDays5_Multimodal_DP_Mood_DV#intraday-mood)",
                      "[postfix_26systems_reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/postfix_26systems_reconciliation.json) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "Five-day news and regime controller · BitMEX",
                      "Benchmark [`FewDays5_Multimodal_DP_Mood_SV`](./book.html?method=FewDays5_Multimodal_DP_Mood_SV#intraday-mood)",
                      "[postfix_26systems_reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/postfix_26systems_reconciliation.json) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "Intraday news, market regimes and control",
                      "Book [`intraday-mood`](./book.html#intraday-mood)<br>Benchmark [`OneDay_Multimodal_DP_Mood_SV`](./book.html?method=OneDay_Multimodal_DP_Mood_SV#intraday-mood)",
                      "[news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [bellman_solvers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/bellman_solvers.py)"
                    ],
                    [
                      "N0 · muted-news market baseline",
                      "Benchmark [`OneDay_Pure_Improved_LOB_HomogDE_SV`](./book.html?method=OneDay_Pure_Improved_LOB_HomogDE_SV#book-homog)<br>Benchmark [`OneDay_Pure_Improved_LOB_HomogDE_SV__recorded_asof`](./book.html?method=OneDay_Pure_Improved_LOB_HomogDE_SV__recorded_asof#book-homog)",
                      "[lob_de_news_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/lob_de_news_fusion.py) · [postfix_26systems_reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/postfix_26systems_reconciliation.json) · [multimodal_sync](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/multimodal_sync.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "First-generation MM64 · BitMEX + Deribit",
                      "Benchmark [`Prior_v1_MultiDay_MM64_DV`](./book.html?method=Prior_v1_MultiDay_MM64_DV#rung5)",
                      "[test_mm64_cache_layout](https://github.com/daniil-777/tradingOlivie/blob/main/tests/test_mm64_cache_layout.py) · [postfix_26systems_reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/postfix_26systems_reconciliation.json) · [ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py)"
                    ],
                    [
                      "First-generation MM64 · BitMEX",
                      "Benchmark [`Prior_v1_MultiDay_MM64_SV`](./book.html?method=Prior_v1_MultiDay_MM64_SV#rung4)",
                      "[test_mm64_cache_layout](https://github.com/daniil-777/tradingOlivie/blob/main/tests/test_mm64_cache_layout.py) · [postfix_26systems_reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/postfix_26systems_reconciliation.json) · [ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py)"
                    ],
                    [
                      "Multi-day MM96 and dynamics · two venues",
                      "Book [`mm96-de-dv`](./book.html#mm96-de-dv)<br>Benchmark [`MultiDay_MM96_HomogDE_DP_DV`](./book.html?method=MultiDay_MM96_HomogDE_DP_DV#mm96-de-dv)<br>Benchmark [`MultiDay_MM96_HomogDE_DP_DV__recorded_asof`](./book.html?method=MultiDay_MM96_HomogDE_DP_DV__recorded_asof#mm96-de-dv)",
                      "[news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [bellman_solvers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/bellman_solvers.py)"
                    ],
                    [
                      "Multi-day MM96 and dynamics · one venue",
                      "Book [`mm96-de-sv`](./book.html#mm96-de-sv)<br>Benchmark [`MultiDay_MM96_HomogDE_DP_SV`](./book.html?method=MultiDay_MM96_HomogDE_DP_SV#mm96-de-sv)<br>Benchmark [`MultiDay_MM96_HomogDE_DP_SV__recorded_asof`](./book.html?method=MultiDay_MM96_HomogDE_DP_SV__recorded_asof#mm96-de-sv)",
                      "[news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [bellman_solvers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/bellman_solvers.py)"
                    ],
                    [
                      "Multi-day residual news attention · BitMEX",
                      "Benchmark [`MultiDay_ResAttnHomogMM_SV`](./book.html?method=MultiDay_ResAttnHomogMM_SV#resattn-multi-dv)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "N6 · news modulation on two venues",
                      "Book [`n6-dv`](./book.html#n6-dv)<br>Benchmark [`OneDay_LOB_HomogDE_ResAttnNews_DV`](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_DV#n6-dv)<br>Benchmark [`OneDay_LOB_HomogDE_ResAttnNews_DV__recorded_asof`](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_DV__recorded_asof#n6-dv)",
                      "[lob_de_news_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/lob_de_news_fusion.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [multimodal_dual_hjb](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/multimodal_dual_hjb.py)"
                    ],
                    [
                      "N6 · forward-only intraday refits",
                      "Book [`n6-forward`](./book.html#n6-forward)<br>Study [`1-day-n6-forward-only-jan-0400-utc`](./book.html?architecture=n6-forward#chapter-0-foundations)",
                      "[splits](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/splits.py) · [lob_de_news_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/lob_de_news_fusion.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [run_forward_january_n6_experiment](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/run_forward_january_n6_experiment.py)"
                    ],
                    [
                      "N6 · nested six-by-five training",
                      "Book [`n6-nested`](./book.html#n6-nested)",
                      "[splits](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/splits.py) · [lob_de_news_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/lob_de_news_fusion.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "N6 · news modulation on one venue",
                      "Book [`n6-sv`](./book.html#n6-sv)<br>Benchmark [`OneDay_LOB_HomogDE_ResAttnNews_SV`](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_SV#n6-sv)<br>Benchmark [`OneDay_LOB_HomogDE_ResAttnNews_SV__recorded_asof`](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_SV__recorded_asof#n6-sv)",
                      "[lob_de_news_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/lob_de_news_fusion.py) · [multimodal_sync](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/multimodal_sync.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Nested N6 with locked single-venue execution",
                      "Benchmark [`v22_january_nested_6x5_locked_sv0`](./book.html?method=v22_january_nested_6x5_locked_sv0#n6-nested)",
                      "[v22_flow_rl_mood_cpp_summary](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/v22_flow_rl_mood_cpp_summary.json) · [splits](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/splits.py) · [lob_de_news_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/lob_de_news_fusion.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Nested N6 with standard Bellman execution",
                      "Benchmark [`v22_january_nested_6x5_stock_dp`](./book.html?method=v22_january_nested_6x5_stock_dp#n6-nested)",
                      "[dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [splits](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/data/splits.py) · [lob_de_news_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/lob_de_news_fusion.py)"
                    ],
                    [
                      "One-day intraday news and mood · two venues",
                      "Benchmark [`OneDay_Multimodal_DP_Mood_DV`](./book.html?method=OneDay_Multimodal_DP_Mood_DV#intraday-mood)",
                      "[dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "One-day residual news attention · two venues",
                      "Benchmark [`OneDay_ResAttnHomogMM_DV`](./book.html?method=OneDay_ResAttnHomogMM_DV#resattn-sv)",
                      "[dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [news_attention](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/news_attention.py)"
                    ],
                    [
                      "Multi-day residual news attention · two venues",
                      "Book [`resattn-multi-dv`](./book.html#resattn-multi-dv)<br>Benchmark [`MultiDay_ResAttnHomogMM_DV`](./book.html?method=MultiDay_ResAttnHomogMM_DV#resattn-multi-dv)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Book-queried news attention · one venue",
                      "Book [`resattn-sv`](./book.html#resattn-sv)<br>Benchmark [`OneDay_ResAttnHomogMM_SV`](./book.html?method=OneDay_ResAttnHomogMM_SV#resattn-sv)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [news_attention](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/news_attention.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Rung 4 · multi-day mood on one venue",
                      "Book [`rung4`](./book.html#rung4)<br>Benchmark [`Rung4_MultiDay_Multimodal_MM96_DP_Mood_SingleVenue`](./book.html?method=Rung4_MultiDay_Multimodal_MM96_DP_Mood_SingleVenue#rung4)",
                      "[ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Rung 5 · multi-day mood on two venues",
                      "Book [`rung5`](./book.html#rung5)<br>Benchmark [`Rung5_MultiDay_Multimodal_MM96_DP_Mood_DualVenue`](./book.html?method=Rung5_MultiDay_Multimodal_MM96_DP_Mood_DualVenue#rung5)",
                      "[ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/ensembles.py) · [multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py) · [bellman_solvers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/bellman_solvers.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Low-rank Tucker fusion",
                      "Benchmark [`lb1d_bilinear_tucker_multimodal`](./book.html?method=lb1d_bilinear_tucker_multimodal#resattn-sv)<br>SDK [`bilinear_tucker_multimodal`](./book.html?architecture=sdk-bilinear-tucker-multimodal#chapter-0-foundations)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "Book-to-news cross-attention",
                      "Benchmark [`lb1d_cross_attn_multimodal`](./book.html?method=lb1d_cross_attn_multimodal#resattn-sv)<br>SDK [`cross_attn_multimodal`](./book.html?architecture=sdk-cross-attn-multimodal#chapter-0-foundations)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "Domain-grouped news fusion",
                      "Benchmark [`lb1d_domain_grouped_multimodal`](./book.html?method=lb1d_domain_grouped_multimodal#intraday-mood)<br>SDK [`domain_grouped_multimodal`](./book.html?architecture=sdk-domain-grouped-multimodal#chapter-0-foundations)<br>Optimizer [`domain_grouped_multimodal`](./book.html?architecture=sdk-domain-grouped-multimodal#chapter-0-foundations)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "News correction to a book forecast",
                      "SDK [`lob_de_news_residual_fusion`](./book.html?architecture=sdk-lob-de-news-residual-fusion#chapter-0-foundations)",
                      "[lob_de_news_fusion](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/lob_de_news_fusion.py)"
                    ],
                    [
                      "Residual homogeneous news attention",
                      "SDK [`res_attn_homog_multimodal`](./book.html?architecture=sdk-res-attn-homog-multimodal#chapter-0-foundations)<br>Optimizer [`res_attn_homog_multimodal`](./book.html?architecture=sdk-res-attn-homog-multimodal#chapter-0-foundations)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "Zero-gated FiLM fusion",
                      "Benchmark [`lb1d_zerogate_film_multimodal`](./book.html?method=lb1d_zerogate_film_multimodal#n6-sv)<br>SDK [`zerogate_film_multimodal`](./book.html?architecture=sdk-zerogate-film-multimodal#chapter-0-foundations)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "Publisher-conditioned forecasts and inventory",
                      "Research module",
                      "[news_attention](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/news_attention.py) · [news_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/news_inventory.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "regimes-and-probabilistic-forecasts",
                  "title": "Regimes and probabilistic forecasts",
                  "title_text": "Regimes and probabilistic forecasts"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "Regime detection and trajectory forecasting",
                      "Book [`market-mood`](./book.html#market-mood)",
                      "[market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py) · [market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/market_mood.py) · [mood_trajectory_hjb](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/mood_trajectory_hjb.py)"
                    ],
                    [
                      "Tier L with an 84% probability threshold",
                      "Book [`probgate`](./book.html#probgate)<br>Benchmark [`prob_gate84_on_l_v41`](./book.html?method=prob_gate84_on_l_v41#probgate)",
                      "[guard](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/probabilistic/guard.py) · [monotone](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/monotone.py) · [README](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/probabilistic_gate/README.md)"
                    ],
                    [
                      "ProbNet M · distributional forecast stacker",
                      "Book [`probnet`](./book.html#probnet)<br>Benchmark [`probnet_m_v41`](./book.html?method=probnet_m_v41#probnet)",
                      "[network](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/probabilistic/network.py) · [fit](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/probabilistic/fit.py) · [scores](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/probabilistic/scores.py) · [README](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/probabilistic_gate/README.md)"
                    ],
                    [
                      "Regime-gated mixture of experts",
                      "Benchmark [`lb1d_gauge_regime_moe`](./book.html?method=lb1d_gauge_regime_moe#market-mood)<br>SDK [`gauge_regime_moe`](./book.html?architecture=sdk-gauge-regime-moe#chapter-0-foundations)",
                      "[multimodal](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/multimodal.py)"
                    ],
                    [
                      "Multi-horizon mood forecaster",
                      "Benchmark [`lb1d_multihorizon_mood_forecaster`](./book.html?method=lb1d_multihorizon_mood_forecaster#mood-hjb)<br>SDK [`multihorizon_mood_forecaster`](./book.html?architecture=sdk-multihorizon-mood-forecaster#chapter-0-foundations)",
                      "[market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py)"
                    ],
                    [
                      "Persistence-anchored regime forecast",
                      "SDK [`residual_persistence_mood_forecaster`](./book.html?architecture=sdk-residual-persistence-mood-forecaster#chapter-0-foundations)",
                      "[market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py)"
                    ],
                    [
                      "Sparse-jump and skill detector",
                      "SDK [`sparse_jump_skill_mood_detector`](./book.html?architecture=sdk-sparse-jump-skill-mood-detector#chapter-0-foundations)",
                      "[market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py)"
                    ],
                    [
                      "Unsupervised regime consensus",
                      "Benchmark [`lb1d_unsupervised_mood_consensus`](./book.html?method=lb1d_unsupervised_mood_consensus#market-mood)<br>SDK [`unsupervised_mood_consensus`](./book.html?architecture=sdk-unsupervised-mood-consensus#chapter-0-foundations)",
                      "[market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py)"
                    ],
                    [
                      "Conditional jump response",
                      "Research module",
                      "[jump_response](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/jump_response.py)"
                    ],
                    [
                      "Probabilistic next-day forecasts",
                      "Research module",
                      "[next_day](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/probabilistic/next_day.py) · [network](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/probabilistic/network.py) · [guard](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/probabilistic/guard.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "dynamic-programming-and-reinforcement-learning",
                  "title": "Dynamic programming and reinforcement learning",
                  "title_text": "Dynamic programming and reinforcement learning"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "Matched Bellman baseline with patient closing",
                      "Benchmark [`v22_rl_matched_teacher_base`](./book.html?method=v22_rl_matched_teacher_base#rl-pillar)",
                      "[dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py) · [v22_flow_rl_mood_cpp_summary](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/v22_flow_rl_mood_cpp_summary.json) · [distributional_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/distributional_rl.py) · [scpi_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/scpi_rl.py) · [flow_and_kinematics](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/flow_and_kinematics.hpp)"
                    ],
                    [
                      "Offline expectile action-value learning",
                      "Book [`iql`](./book.html#iql)<br>Benchmark [`v22_expectile_iql`](./book.html?method=v22_expectile_iql#iql)",
                      "[distributional_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/distributional_rl.py) · [scpi_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/scpi_rl.py) · [flow_and_kinematics](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/flow_and_kinematics.hpp)"
                    ],
                    [
                      "Regime trajectories in two-venue inventory control",
                      "Book [`mood-hjb`](./book.html#mood-hjb)<br>Benchmark [`v22_homogde_mood_trajectory_hjb_v2_dv`](./book.html?method=v22_homogde_mood_trajectory_hjb_v2_dv#mood-hjb)",
                      "[mood_trajectory_hjb](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/mood_trajectory_hjb.py) · [market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py) · [dp_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/dp_bellman.py)"
                    ],
                    [
                      "Distributional execution and supported actions",
                      "Book [`rl-pillar`](./book.html#rl-pillar)",
                      "[distributional_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/distributional_rl.py) · [scpi_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/scpi_rl.py) · [flow_and_kinematics](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/flow_and_kinematics.hpp)"
                    ],
                    [
                      "Supported counterfactual policy improvement",
                      "Book [`scpi`](./book.html#scpi)<br>Benchmark [`v22_scpi_qr_recourse_v2`](./book.html?method=v22_scpi_qr_recourse_v2#scpi)",
                      "[scpi_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/scpi_rl.py) · [distributional_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/distributional_rl.py) · [flow_and_kinematics](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/flow_and_kinematics.hpp)"
                    ],
                    [
                      "Bellman target-position student",
                      "Benchmark [`lb1d_bellman_aim_distiller`](./book.html?method=lb1d_bellman_aim_distiller#rl-pillar)<br>SDK [`bellman_aim_distiller`](./book.html?architecture=sdk-bellman-aim-distiller#chapter-0-foundations)",
                      "[market_mood](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/market_mood.py)"
                    ],
                    [
                      "Distributional action-value model",
                      "SDK [`distributional_quantile_rl`](./book.html?architecture=sdk-distributional-quantile-rl#chapter-0-foundations)<br>Optimizer [`distributional_quantile_rl`](./book.html?architecture=sdk-distributional-quantile-rl#chapter-0-foundations)",
                      "[distributional_rl](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/distributional_rl.py)"
                    ],
                    [
                      "XL with a volume-participation pacer",
                      "Book [`v43p`](./book.html#v43p)<br>Benchmark [`v43_p_honest_exit`](./book.html?method=v43_p_honest_exit#v43p)",
                      "[v43_pacer](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/deep_research_v43/src/v43_pacer.py) · [participation](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/controllers/participation.py) · [tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [README](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/deep_research_v43/README.md)"
                    ],
                    [
                      "Neural Bellman planner and delayed-feedback actor–critic",
                      "Research module",
                      "[neural_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/neural_bellman.py) · [online_actor](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/online_actor.py) · [online_bellman](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/online_bellman.py) · [online_execution](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/online_execution.py)"
                    ],
                    [
                      "Counterfactual entry, proposal value and cash payoff",
                      "Research module",
                      "[counterfactual_entry](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/counterfactual_entry.py) · [proposal_value](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/proposal_value.py) · [executable_payoff](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/executable_payoff.py)"
                    ],
                    [
                      "Risk-sensitive and risk-neutral inventory planning",
                      "Research module",
                      "[bellman_solvers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/bellman_solvers.py) · [entropic_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/entropic_inventory.py) · [inventory_grid](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/inventory_grid.py) · [inventory_wake](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/inventory_wake.py) · [inverse_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/inverse_inventory.py) · [risk_neutral_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/risk_neutral_inventory.py)"
                    ],
                    [
                      "Refill-aware execution planning",
                      "Research module",
                      "[neural_refill](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/neural_refill.py) · [refill_planner](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/dp/refill_planner.py) · [refill_guard](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/refill_guard.py) · [queue_entry](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/queue_entry.py)"
                    ],
                    [
                      "Venue capacity and paired inventory decisions",
                      "Research module",
                      "[capacity_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/capacity_inventory.py) · [deribit_capacity](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/deribit_capacity.py) · [deribit_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/deribit_inventory.py) · [paired_inventory](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/paired_inventory.py) · [current_quote_exit](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/current_quote_exit.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "model-selection-calibration-and-adaptive-execution",
                  "title": "Model selection, calibration and adaptive execution",
                  "title_text": "Model selection, calibration and adaptive execution"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "Bayesian online final-layer correction",
                      "Book [`fam03q`](./book.html#fam03q)<br>Benchmark [`live_readout_fam03q_v41`](./book.html?method=live_readout_fam03q_v41#fam03q)",
                      "[live](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/probabilistic/live.py) · [clock](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/clock.py) · [README](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/live_readout/README.md)"
                    ],
                    [
                      "Adaptive Execution L · a fixed policy",
                      "Book [`l`](./book.html#l)<br>Benchmark [`autodrive_l_v40`](./book.html?method=autodrive_l_v40#l)<br>Benchmark [`remix0_retrained_l_v41`](./book.html?method=remix0_retrained_l_v41#l)",
                      "[scores](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/scores.py) · [tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [monotone](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/monotone.py) · [clock](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/clock.py)"
                    ],
                    [
                      "XL with a low-fee disagreement hurdle",
                      "Book [`lowcharge`](./book.html#lowcharge)<br>Benchmark [`shadow_lowcharge_v40`](./book.html?method=shadow_lowcharge_v40#lowcharge)",
                      "[tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [FINAL_shadow_lowcharge](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/outputs/FINAL_shadow_lowcharge.md) · [shadow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/shadow.py) · [scores](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/scores.py)"
                    ],
                    [
                      "Adaptive Execution M · distilled linear and tree models",
                      "Book [`m`](./book.html#m)<br>Benchmark [`autodrive_m_v40`](./book.html?method=autodrive_m_v40#m)",
                      "[tier_scores](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/tier_scores.py) · [zoo](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/method_selection/scripts/zoo.py) · [distill](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/distill.py) · [tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [tree_ensembles](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/tree_ensembles.py) · [monotone](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/monotone.py)"
                    ],
                    [
                      "Adaptive five-minute news routing",
                      "Book [`router`](./book.html#router)<br>Benchmark [`v22_rolling_n6_adaptive_5m`](./book.html?method=v22_rolling_n6_adaptive_5m#router)",
                      "[router](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/router.py) · [streaming_router](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/streaming_router.py) · [refill_guard](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/refill_guard.py) · [bundle_scorer](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/bundle_scorer.py)"
                    ],
                    [
                      "Frozen bank-filtered news expert",
                      "Book [`router-bank`](./book.html#router-bank)<br>Benchmark [`v22_rolling_n6_bank_parent`](./book.html?method=v22_rolling_n6_bank_parent#router-bank)",
                      "[router](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/router.py) · [news_domains](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/processors/news_domains.py) · [bundle_scorer](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/bundle_scorer.py) · [refill_guard](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/refill_guard.py)"
                    ],
                    [
                      "Adaptive Execution S · one distilled linear model",
                      "Book [`s`](./book.html#s)<br>Benchmark [`autodrive_s_v40`](./book.html?method=autodrive_s_v40#s)",
                      "[tier_scores](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/tier_scores.py) · [zoo](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/method_selection/scripts/zoo.py) · [distill](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/distill.py) · [tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [calibrator](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/calibration/calibrator.py)"
                    ],
                    [
                      "Online scenario-specific model selector",
                      "Book [`selector-online`](./book.html#selector-online)<br>Benchmark [`selector_v2_scenario_online_v41`](./book.html?method=selector_v2_scenario_online_v41#selector-online)",
                      "[selector](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/selector.py) · [online](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/online.py) · [statistics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/statistics.py) · [weights](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/weights.py)"
                    ],
                    [
                      "Static scenario-specific model selector",
                      "Book [`selector-static`](./book.html#selector-static)<br>Benchmark [`selector_v2_static_v41`](./book.html?method=selector_v2_static_v41#selector-static)",
                      "[selector](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/selector.py) · [domain](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/domain.py) · [statistics](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/statistics.py) · [weights](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/weights.py)"
                    ],
                    [
                      "Five-policy selector with two distilled family slots",
                      "Benchmark [`shadow_ftl_dmix_v40`](./book.html?method=shadow_ftl_dmix_v40#lowcharge)",
                      "[tier_scores](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/tier_scores.py) · [zoo](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/method_selection/scripts/zoo.py) · [distill](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/distill.py) · [readme_shadow](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/readme_shadow.py) · [mix_distilled](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/mix_distilled.py) · [shadow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/shadow.py) · [tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [scores](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/scores.py)"
                    ],
                    [
                      "Five equally funded paper-policy alternatives",
                      "Benchmark [`shadow_ftl_eq5_v40`](./book.html?method=shadow_ftl_eq5_v40#lowcharge)",
                      "[readme_shadow](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/readme_shadow.py) · [tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [shadow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/shadow.py)"
                    ],
                    [
                      "XL with faster high-fee adaptation",
                      "Benchmark [`shadow_ftl_fasthf_v40_posthoc`](./book.html?method=shadow_ftl_fasthf_v40_posthoc#lowcharge)",
                      "[readme_shadow](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/autonomy_shadow/scripts/readme_shadow.py) · [tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [shadow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/shadow.py)"
                    ],
                    [
                      "XL with fee-specific decision-level calibration",
                      "Book [`t2`](./book.html#t2)<br>Benchmark [`t2_plus_xl_v42`](./book.html?method=t2_plus_xl_v42#t2)",
                      "[monotone](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/monotone.py) · [tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [shadow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/shadow.py) · [AUTODRIVE_METHODS_AND_METRICS_ANALYSIS](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md)"
                    ],
                    [
                      "Huber blend with policy selection and participation control",
                      "Book [`v43a`](./book.html#v43a)<br>Benchmark [`v43_a_honest_exit`](./book.html?method=v43_a_honest_exit#v43a)",
                      "[v43_blend](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/deep_research_v43/src/v43_blend.py) · [v43_pacer](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/deep_research_v43/src/v43_pacer.py) · [README](https://github.com/daniil-777/tradingOlivie/blob/main/experiments/deep_research_v43/README.md) · [scores](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autodrive/scores.py)"
                    ],
                    [
                      "Adaptive Execution XL · five-policy selector",
                      "Book [`xl`](./book.html#xl)<br>Benchmark [`autodrive_xl_v40`](./book.html?method=autodrive_xl_v40#xl)",
                      "[tiers](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/tiers.py) · [shadow](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/shadow.py) · [mode](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/autonomy/mode.py)"
                    ],
                    [
                      "Exact forecast racing over purged folds",
                      "Research module",
                      "[forecast_race](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/forecast_race.py)"
                    ],
                    [
                      "Exhaustive and successive-halving execution search",
                      "Research module",
                      "[selector](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/selector.py)"
                    ],
                    [
                      "Conditional residual and entry gates",
                      "Research module",
                      "[conditional_residual](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/conditional_residual.py) · [conditional_stream](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/conditional_stream.py) · [innovation_gate](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/innovation_gate.py)"
                    ],
                    [
                      "Gain and monotone calibration",
                      "Research module",
                      "[calibrator](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/calibration/calibrator.py) · [online_gain](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/calibration/online_gain.py) · [monotone](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/selection/monotone.py)"
                    ],
                    [
                      "Settled-feedback expert routing",
                      "Research module",
                      "[settled_experts](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/settled_experts.py) · [realized_feedback](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/realized_feedback.py) · [origin_router](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/origin_router.py) · [streaming_router](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/adaptive/streaming_router.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": true
                },
                {
                  "type": "subheading",
                  "id": "execution-runtime-and-parity",
                  "title": "Execution runtime and parity",
                  "title_text": "Execution runtime and parity"
                },
                {
                  "type": "table",
                  "headers": [
                    "Method",
                    "Names and variants",
                    "Implementation"
                  ],
                  "alignments": [
                    "left",
                    "left",
                    "left"
                  ],
                  "rows": [
                    [
                      "Model export, parity and timed replay",
                      "Book [`runtime`](./book.html#runtime)<br>Study [`v22_cpp20_vs_python_study`](./book.html?architecture=runtime#chapter-0-foundations)",
                      "[onnx_exporter](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/export/onnx_exporter.py) · [onnx_model_runner](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/onnx_model_runner.hpp) · [flow_and_kinematics](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/flow_and_kinematics.hpp) · [calibrator_and_dp](https://github.com/daniil-777/tradingOlivie/blob/main/cpp/include/trading_olivie/calibrator_and_dp.hpp)"
                    ],
                    [
                      "Latency-aware forecast application",
                      "Research module",
                      "[forecast_latency](https://github.com/daniil-777/tradingOlivie/blob/main/src/trading_olivie/models/forecast_latency.py)"
                    ]
                  ],
                  "is_executive": false,
                  "filterable": false
                }
              ]
            }
          ]
        },
        {
          "id": "architecture-diagrams-by-method",
          "aliases": [],
          "title": "Architecture diagrams by method",
          "title_text": "Architecture diagrams by method",
          "blocks": [
            {
              "type": "paragraph",
              "md": "[![Kramers–Langevin model architecture](./static/media/method-atlas/en/sdk-kramers-langevin-de.svg)](./static/media/method-atlas/en/sdk-kramers-langevin-de.svg)"
            },
            {
              "type": "paragraph",
              "md": "[Browse the illustrated directory, Russian figures and implementation sources](https://github.com/daniil-777/tradingOlivie/blob/main/docs/media/README.md)"
            },
            {
              "type": "paragraph",
              "md": "**Book methods**"
            },
            {
              "type": "list",
              "ordered": false,
              "items": [
                "[1-Day Queue + Degree-1 Homogeneous Differential Equations (SV)](./static/media/method-atlas/en/book-homog.svg) · [1-Day Queue + 7-Model Differential-Equation Bank (Rung 1 SV)](./static/media/method-atlas/en/rung1.svg) · [1-Day Coupled Two-Queue DE & Dual-Venue Control (Track A DV)](./static/media/method-atlas/en/rung1-dv.svg) · [Order-Flow v2 Multi-Scale Rule Cascade (`olivie_flow_v2` & `laconic_v14`)](./static/media/method-atlas/en/flow-rule.svg) · [Order-Flow v2 Pillar (`olivie/flow-cascade-v2`, Hawkes + OddRevIN + RefillGuard)](./static/media/method-atlas/en/flow-pillar.svg) · [Mirror-Balanced Dollar-Weighted Closed-Form Ridge (`ridge_langevin`)](./static/media/method-atlas/en/ridge.svg)",
                "[Underdamped Position-Velocity Kramers-Langevin SDE (`kramers_langevin_de`)](./static/media/method-atlas/en/kramers.svg) · [Hyperbolic Finite-Speed Telegrapher Wave PDE (`telegrapher_advection_pde`)](./static/media/method-atlas/en/telegraph.svg) · [Multi-Day 9-Model Queue Bank + 4-Model Homogeneous PDE Fusion (`lob9-de4`)](./static/media/method-atlas/en/lob9-de4.svg) · [Multi-Day Queue + Differential Equations + 28 Slow Regime States (`lob-ts28`)](./static/media/method-atlas/en/lob-ts28.svg) · [5-Day Few-Shot Pure Queue + Differential Equations (`five-day`, Rung 2 SV)](./static/media/method-atlas/en/five-day.svg) · [1-Day Queue + Homogeneous DE + Zero-Gate FiLM Text (`n6-sv`)](./static/media/method-atlas/en/n6-sv.svg)",
                "[1-Day Two-Queue Homogeneous DE + Zero-Gate FiLM Text (`n6-dv`)](./static/media/method-atlas/en/n6-dv.svg) · [1-Day `N6` Strictly Nested `6x5` Isolation Protocol (`n6-nested`)](./static/media/method-atlas/en/n6-nested.svg) · [1-Day `N6` Forward-Only Expanding Intraday Fit (`n6-forward`, `04:00 UTC`)](./static/media/method-atlas/en/n6-forward.svg) · [1-Day Queue-Queried Cross-Attention + Homogeneous DP (`resattn-sv`)](./static/media/method-atlas/en/resattn-sv.svg) · [1-Day 10-Domain Intraday `MM96` + Sticky-DP Mood Control (`intraday-mood`)](./static/media/method-atlas/en/intraday-mood.svg) · [Multi-Day 10-Topic MM96 + Homogeneous DE + Dual-Queue Bellman DP](./static/media/method-atlas/en/mm96-de-dv.svg)",
                "[Multi-Day MM96 + Homogeneous DE + Single-Queue Patient Bellman DP](./static/media/method-atlas/en/mm96-de-sv.svg) · [Rung 5: Horizon-Decoupled 10-Topic MM96 + Sticky-DP Mood + Dual-Queue DP](./static/media/method-atlas/en/rung5.svg) · [Rung 4: Single-Queue 10-Topic MM96 + Sticky-DP Mood Ablation](./static/media/method-atlas/en/rung4.svg) · [ResAttnHomog Multimodal Transformer + Dual-Queue Bellman DP](./static/media/method-atlas/en/resattn-multi-dv.svg) · [Causal 5-Minute Matured-Outcome Huber Router + RefillGuard](./static/media/method-atlas/en/router.svg) · [Frozen Bank-Filtered N6 Study Reference (w_t = 1.0 Anchor)](./static/media/method-atlas/en/router-bank.svg)",
                "[MoodTrajectoryHJB: Multi-Horizon Regime Fan & Free-Boundary Control](./static/media/method-atlas/en/mood-hjb.svg) · [Market Mood v2 Pillar: Jump-Penalized Filter & Residual-Persistence TCN](./static/media/method-atlas/en/market-mood.svg) · [Expectile-IQL Distributional RL: 24-DoF Joseph KF & 64-Quantile Critic](./static/media/method-atlas/en/iql.svg) · [SCPI-QR-V2: Two-Stage Stochastic Recourse & Supported Policy Iteration](./static/media/method-atlas/en/scpi.svg) · [Distributional & SCPI RL Pillar: Unified Belief, 64-QR & Support Fallback](./static/media/method-atlas/en/rl-pillar.svg) · [ONNX Opset-17 Compiler & C++20 vs Python 3-Clock Latency Architecture](./static/media/method-atlas/en/runtime.svg)",
                "[Published 1-Day Reference Ensemble (9 Neural/DE/Linear Families)](./static/media/method-atlas/en/ref9.svg) · [Z2BaggedTreeModel (tree_lin): Sign-Symmetric Linear-Leaf Bagged Trees](./static/media/method-atlas/en/tree.svg) · [Reference + Sign-Symmetric Trees (3 : 1 Cross-Family Ensemble)](./static/media/method-atlas/en/ref-tree.svg) · [Card 34 · Equal10 — Uniform 10-Family Perception Ensemble](./static/media/method-atlas/en/equal10.svg) · [Card 35 · Adaptive Execution XL — Five-Policy Execution Selector (Shipped Incumbent)](./static/media/method-atlas/en/xl.svg) · [Card 36 · Adaptive Execution L — Fixed Policy with Causal Recalibration (Shipped)](./static/media/method-atlas/en/l.svg)",
                "[Card 37 · Adaptive Execution M — Teacher-Distilled Zero-Neural Stack (Research)](./static/media/method-atlas/en/m.svg) · [Card 38 · Adaptive Execution S — 30 KB Distilled Linear Floor (Research)](./static/media/method-atlas/en/s.svg) · [Card 39 · shadow_lowcharge — Knightian Disagreement Hurdle on XL (v40 Stage-2)](./static/media/method-atlas/en/lowcharge.svg) · [Card 40 · Single Neural Student (tstuXL) — Homogeneous SwiGLU Distillation + Teacher MOC](./static/media/method-atlas/en/stu1.svg) · [Card 41 · 4-Student Distilled Ensemble (tstus4) — Multi-Scale Neural Student Average](./static/media/method-atlas/en/stu4.svg) · [Card 42 · AdaptiveMethodSelector v2 (Online) — MCS + Paired-EB + BOA + Tail-Slope MOC](./static/media/method-atlas/en/selector-online.svg)",
                "[Card 43 · AdaptiveMethodSelector v2 (Static) — Frozen Offline MCS + Empirical-Bayes Router](./static/media/method-atlas/en/selector-static.svg) · [Card 44 · V43-A (IRLS Huber Blend) — Outlier-Proof Perception & Pre-Registered Honest Exit](./static/media/method-atlas/en/v43a.svg) · [Card 45 · V43-P (XL + H1a Pacer) — Dual-Price Participation Pacer & Integral Lag Lesson](./static/media/method-atlas/en/v43p.svg) · [Card 46 · Live Readout fam03q — Tempered Bayesian Last-Layer Filter & The Burst-Inventory Paradox](./static/media/method-atlas/en/fam03q.svg) · [Card 47 · ProbNet M (mix:M@mu) — Distributional Neural Stacker & Single-Day Tail-Rank Scrambling](./static/media/method-atlas/en/probnet.svg) · [Card 48 · 84% Prob Gate on L (ref~g1) — 1-Sigma Lower-Confidence Abstention & Over-Pruning](./static/media/method-atlas/en/probgate.svg)",
                "[Card 49 · T2+XL — Burst-Deduplicated High-Fee Calibration & The 2-Day Mirage](./static/media/method-atlas/en/t2.svg) · [Card 50 · Fusion Fork F — Multi-Day + 1-Day Forecast Blend (Scope Boundary & Geometry Mismatch)](./static/media/method-atlas/en/fusion.svg)"
              ]
            },
            {
              "type": "paragraph",
              "md": "**Benchmark methods**"
            },
            {
              "type": "list",
              "ordered": false,
              "items": [
                "[Five-day news and market-regime controller · two venues](./static/media/method-atlas/en/fiveday-mood-dv.svg) · [Five-day news and market-regime controller · BitMEX only](./static/media/method-atlas/en/fiveday-mood-sv.svg) · [Nine book models with four dynamics models · BitMEX only](./static/media/method-atlas/en/lob9-de4.svg) · [Multi-day MM96 with Bellman execution · two venues](./static/media/method-atlas/en/mm96-de-dv.svg) · [Multi-day MM96 with Bellman execution · two venues · recorded ticks](./static/media/method-atlas/en/mm96-de-dv.svg) · [Multi-day MM96 with Bellman execution · BitMEX only](./static/media/method-atlas/en/mm96-de-sv.svg)",
                "[Multi-day MM96 with Bellman execution · BitMEX only · recorded ticks](./static/media/method-atlas/en/mm96-de-sv.svg) · [Multi-day residual news attention · two venues](./static/media/method-atlas/en/resattn-multi-dv.svg) · [Multi-day residual news attention · BitMEX only](./static/media/method-atlas/en/multiday-resattn-sv.svg) · [One-day N6 with gated news · two venues](./static/media/method-atlas/en/n6-dv.svg) · [One-day N6 with gated news · two venues · recorded ticks](./static/media/method-atlas/en/n6-dv.svg) · [One-day N6 with gated news · BitMEX only](./static/media/method-atlas/en/n6-sv.svg)",
                "[One-day N6 with gated news · BitMEX only · recorded ticks](./static/media/method-atlas/en/n6-sv.svg) · [One-day MM96 with market-regime control · two venues](./static/media/method-atlas/en/oneday-mood-dv.svg) · [One-day MM96 with market-regime control · BitMEX only](./static/media/method-atlas/en/intraday-mood.svg) · [Improved market-only N0 · BitMEX only](./static/media/method-atlas/en/market-only-n0.svg) · [Improved market-only N0 · BitMEX only · recorded ticks](./static/media/method-atlas/en/market-only-n0.svg) · [One-day residual news attention · two venues](./static/media/method-atlas/en/oneday-resattn-dv.svg)",
                "[One-day residual news attention · BitMEX only](./static/media/method-atlas/en/resattn-sv.svg) · [Legacy multi-day MM64 · two venues](./static/media/method-atlas/en/mm64-dv.svg) · [Legacy multi-day MM64 · BitMEX only](./static/media/method-atlas/en/mm64-sv.svg) · [One-day eight-model physics ensemble · BitMEX only](./static/media/method-atlas/en/pure-de8-day.svg) · [Multi-day eight-model physics ensemble · BitMEX only](./static/media/method-atlas/en/pure-de8-multiday.svg) · [Rung 1 · one-day order-book ensemble](./static/media/method-atlas/en/rung1.svg)",
                "[Rung 2 · five-day order-book ensemble](./static/media/method-atlas/en/five-day.svg) · [Rung 3 · multi-day book model with TS28](./static/media/method-atlas/en/lob-ts28.svg) · [Rung 4 · multi-day news and regime ensemble · BitMEX only](./static/media/method-atlas/en/rung4.svg) · [Rung 5 · multi-day news and regime ensemble · two venues](./static/media/method-atlas/en/rung5.svg) · [Track A · one-day order-book ensemble · two venues](./static/media/method-atlas/en/rung1-dv.svg) · [Track A · one-day homogeneous dynamics · two venues](./static/media/method-atlas/en/homogeneous-track-dv.svg)",
                "[Track A · one-day homogeneous dynamics · BitMEX only](./static/media/method-atlas/en/book-homog.svg) · [Adaptive Execution L · online calibration](./static/media/method-atlas/en/l.svg) · [Adaptive Execution M · distilled linear model and trees](./static/media/method-atlas/en/m.svg) · [Adaptive Execution S · frozen linear student](./static/media/method-atlas/en/s.svg) · [Adaptive Execution XL · five shadow controllers](./static/media/method-atlas/en/xl.svg) · [Nine-family reference with a tree contribution](./static/media/method-atlas/en/ref-tree.svg)",
                "[Equal10 · equal-weight forecast ensemble](./static/media/method-atlas/en/equal10.svg) · [Fusion F · multi-day and one-day forecasts](./static/media/method-atlas/en/fusion.svg) · [ADI–Prony · fast and slow book dynamics](./static/media/method-atlas/en/sdk-adi-prony.svg) · [Bellman target-position distillation](./static/media/method-atlas/en/sdk-bellman-aim-distiller.svg) · [Low-rank Tucker book–news interactions](./static/media/method-atlas/en/sdk-bilinear-tucker-multimodal.svg) · [Rational Chebyshev network](./static/media/method-atlas/en/sdk-chebyshev-rational-kan.svg)",
                "[Order-book queries over news groups](./static/media/method-atlas/en/sdk-cross-attn-multimodal.svg) · [Domain-grouped news fusion](./static/media/method-atlas/en/sdk-domain-grouped-multimodal.svg) · [Fokker–Planck · drift, diffusion and jumps](./static/media/method-atlas/en/sdk-fokker-planck-km.svg) · [Regime-gated mixture of experts](./static/media/method-atlas/en/sdk-gauge-regime-moe.svg) · [TiDE · dense encoder of recent events](./static/media/method-atlas/en/sdk-google-tide.svg) · [Griffin · decaying memory and local attention](./static/media/method-atlas/en/sdk-griffin-fdt.svg)",
                "[Homogeneous liquid state-space model](./static/media/method-atlas/en/sdk-homog-liquid-ssm.svg) · [Homogeneous gated perceptron](./static/media/method-atlas/en/sdk-homog-swiglu-mlp.svg) · [Ensemble with separate horizon weights](./static/media/method-atlas/en/sdk-horizon-decoupled-ensemble.svg) · [Lorentz-normalized liquid state-space model](./static/media/method-atlas/en/sdk-lorentz-liquid-ssm.svg) · [Mori–Zwanzig · market memory](./static/media/method-atlas/en/sdk-mori-zwanzig.svg) · [Multi-horizon market-regime forecaster](./static/media/method-atlas/en/sdk-multihorizon-mood-forecaster.svg)",
                "[Patch mixer for order-book history](./static/media/method-atlas/en/sdk-patch-tsmixer.svg) · [Dissipative port-Hamiltonian network](./static/media/method-atlas/en/sdk-port-hamiltonian.svg) · [Langevin ridge regression](./static/media/method-atlas/en/sdk-ridge-langevin.svg) · [Rough Hawkes WaveNet for order flow](./static/media/method-atlas/en/sdk-rough-hawkes-wavenet.svg) · [Temporal fusion with variable selection](./static/media/method-atlas/en/sdk-tft-varsel.svg) · [Driven, damped order-book oscillator](./static/media/method-atlas/en/sdk-uddo-physres.svg)",
                "[Unsupervised market-regime consensus](./static/media/method-atlas/en/sdk-unsupervised-mood-consensus.svg) · [Buy–sell symmetric boosted trees](./static/media/method-atlas/en/sdk-z2-antisym-gbdt.svg) · [Zero-gate news modulation](./static/media/method-atlas/en/sdk-zerogate-film-multimodal.svg) · [Zero-order-hold lead–lag state model](./static/media/method-atlas/en/sdk-zoh-cde-leadlag-ssm.svg) · [fam03q · online ridge readout on L](./static/media/method-atlas/en/fam03q.svg) · [Multi-day LOB9 and DE4 · two venues](./static/media/method-atlas/en/multiday-lob9-dv.svg)",
                "[Multi-day LOB9 and DE4 · BitMEX only](./static/media/method-atlas/en/lob9-de4.svg) · [Tier L with an 84% cost-coverage gate](./static/media/method-atlas/en/probgate.svg) · [ProbNet M · distributional forecast mixture](./static/media/method-atlas/en/probnet.svg) · [Original nine-family reference · recorded ticks](./static/media/method-atlas/en/ref9.svg) · [remix0 · independently refitted Tier L](./static/media/method-atlas/en/l.svg) · [Scale-free ridge with online gain](./static/media/method-atlas/en/ridge-gain.svg)",
                "[Adaptive selector v2 · scenario-online](./static/media/method-atlas/en/selector-online.svg) · [Adaptive selector v2 · static](./static/media/method-atlas/en/selector-static.svg) · [Distilled forecast mixture with leader switching](./static/media/method-atlas/en/shadow-dmix.svg) · [Five shadow copies with equal allocation](./static/media/method-atlas/en/shadow-equal-five.svg) · [XL with a faster high-fee calibration](./static/media/method-atlas/en/shadow-faster-high-fee.svg) · [XL with a low-fee disagreement charge](./static/media/method-atlas/en/lowcharge.svg)",
                "[T2 + XL · high-fee calibration by decision](./static/media/method-atlas/en/t2.svg) · [Mirror-symmetric bagged trees with linear leaves](./static/media/method-atlas/en/tree.svg) · [One neural student distilled from XL](./static/media/method-atlas/en/stu1.svg) · [Four independently trained students](./static/media/method-atlas/en/stu4.svg) · [Expectile IQL · offline action values](./static/media/method-atlas/en/iql.svg) · [Market-regime trajectory with HJB execution](./static/media/method-atlas/en/mood-hjb.svg)",
                "[Nested January N6 · locked single-venue execution](./static/media/method-atlas/en/nested-locked-sv.svg) · [Nested January N6 · original Bellman execution](./static/media/method-atlas/en/nested-stock-dp.svg) · [Laconic v14 · one-second taker bursts](./static/media/method-atlas/en/flow-laconic.svg) · [NextGen v4 · cross-venue flow confirmation](./static/media/method-atlas/en/flow-staged-dual.svg) · [Olivie Flow v2 · multi-scale order flow](./static/media/method-atlas/en/flow-rule.svg) · [Matched Bellman execution teacher](./static/media/method-atlas/en/bellman-matched-teacher.svg)",
                "[Adaptive N6 news router · five-minute memory](./static/media/method-atlas/en/router.svg) · [N6 · fixed bank-news expert](./static/media/method-atlas/en/router-bank.svg) · [SCPI with supported quantile recourse](./static/media/method-atlas/en/scpi.svg) · [V43-A · robust reweighting and participation pacing](./static/media/method-atlas/en/v43a.svg) · [V43-P · participation control on XL](./static/media/method-atlas/en/v43p.svg)"
              ]
            },
            {
              "type": "paragraph",
              "md": "**SDK model types**"
            },
            {
              "type": "list",
              "ordered": false,
              "items": [
                "[adi_prony](./static/media/method-atlas/en/sdk-adi-prony.svg) · [bellman_aim_distiller](./static/media/method-atlas/en/sdk-bellman-aim-distiller.svg) · [bilinear_tucker_multimodal](./static/media/method-atlas/en/sdk-bilinear-tucker-multimodal.svg) · [chebyshev_rational_kan](./static/media/method-atlas/en/sdk-chebyshev-rational-kan.svg) · [cross_attn_multimodal](./static/media/method-atlas/en/sdk-cross-attn-multimodal.svg) · [distributional_quantile_rl](./static/media/method-atlas/en/sdk-distributional-quantile-rl.svg)",
                "[domain_grouped_multimodal](./static/media/method-atlas/en/sdk-domain-grouped-multimodal.svg) · [fokker_planck_km](./static/media/method-atlas/en/sdk-fokker-planck-km.svg) · [gauge_regime_moe](./static/media/method-atlas/en/sdk-gauge-regime-moe.svg) · [google_tide](./static/media/method-atlas/en/sdk-google-tide.svg) · [griffin_fdt](./static/media/method-atlas/en/sdk-griffin-fdt.svg) · [homog_liquid_ssm](./static/media/method-atlas/en/sdk-homog-liquid-ssm.svg)",
                "[homog_swiglu_mlp](./static/media/method-atlas/en/sdk-homog-swiglu-mlp.svg) · [horizon_decoupled_ensemble](./static/media/method-atlas/en/sdk-horizon-decoupled-ensemble.svg) · [kramers_langevin_de](./static/media/method-atlas/en/sdk-kramers-langevin-de.svg) · [lob_de_news_residual_fusion](./static/media/method-atlas/en/sdk-lob-de-news-residual-fusion.svg) · [lorentz_liquid_ssm](./static/media/method-atlas/en/sdk-lorentz-liquid-ssm.svg) · [mori_zwanzig](./static/media/method-atlas/en/sdk-mori-zwanzig.svg)",
                "[multihorizon_mood_forecaster](./static/media/method-atlas/en/sdk-multihorizon-mood-forecaster.svg) · [multiscale_cross_venue_flow](./static/media/method-atlas/en/sdk-multiscale-cross-venue-flow.svg) · [patch_tsmixer](./static/media/method-atlas/en/sdk-patch-tsmixer.svg) · [port_hamiltonian](./static/media/method-atlas/en/sdk-port-hamiltonian.svg) · [res_attn_homog_multimodal](./static/media/method-atlas/en/sdk-res-attn-homog-multimodal.svg) · [residual_persistence_mood_forecaster](./static/media/method-atlas/en/sdk-residual-persistence-mood-forecaster.svg)",
                "[ridge_langevin](./static/media/method-atlas/en/sdk-ridge-langevin.svg) · [rough_hawkes_wavenet](./static/media/method-atlas/en/sdk-rough-hawkes-wavenet.svg) · [sparse_jump_skill_mood_detector](./static/media/method-atlas/en/sdk-sparse-jump-skill-mood-detector.svg) · [telegrapher_advection_pde](./static/media/method-atlas/en/sdk-telegrapher-advection-pde.svg) · [tft_varsel](./static/media/method-atlas/en/sdk-tft-varsel.svg) · [uddo_physres](./static/media/method-atlas/en/sdk-uddo-physres.svg)",
                "[unsupervised_mood_consensus](./static/media/method-atlas/en/sdk-unsupervised-mood-consensus.svg) · [z2_antisym_gbdt](./static/media/method-atlas/en/sdk-z2-antisym-gbdt.svg) · [zerogate_film_multimodal](./static/media/method-atlas/en/sdk-zerogate-film-multimodal.svg) · [zoh_cde_leadlag_ssm](./static/media/method-atlas/en/sdk-zoh-cde-leadlag-ssm.svg)"
              ]
            },
            {
              "type": "paragraph",
              "md": "**Optimizer models**"
            },
            {
              "type": "list",
              "ordered": false,
              "items": [
                "[adi_prony](./static/media/method-atlas/en/sdk-adi-prony.svg) · [chebyshev_rational_kan](./static/media/method-atlas/en/sdk-chebyshev-rational-kan.svg) · [distributional_quantile_rl](./static/media/method-atlas/en/sdk-distributional-quantile-rl.svg) · [domain_grouped_multimodal](./static/media/method-atlas/en/sdk-domain-grouped-multimodal.svg) · [fokker_planck_km](./static/media/method-atlas/en/sdk-fokker-planck-km.svg) · [google_tide](./static/media/method-atlas/en/sdk-google-tide.svg)",
                "[griffin_fdt](./static/media/method-atlas/en/sdk-griffin-fdt.svg) · [homog_liquid_ssm](./static/media/method-atlas/en/sdk-homog-liquid-ssm.svg) · [homog_swiglu_mlp](./static/media/method-atlas/en/sdk-homog-swiglu-mlp.svg) · [kramers_langevin_de](./static/media/method-atlas/en/sdk-kramers-langevin-de.svg) · [lorentz_liquid_ssm](./static/media/method-atlas/en/sdk-lorentz-liquid-ssm.svg) · [mori_zwanzig](./static/media/method-atlas/en/sdk-mori-zwanzig.svg)",
                "[multiscale_cross_venue_flow](./static/media/method-atlas/en/sdk-multiscale-cross-venue-flow.svg) · [patch_tsmixer](./static/media/method-atlas/en/sdk-patch-tsmixer.svg) · [port_hamiltonian](./static/media/method-atlas/en/sdk-port-hamiltonian.svg) · [res_attn_homog_multimodal](./static/media/method-atlas/en/sdk-res-attn-homog-multimodal.svg) · [ridge_langevin](./static/media/method-atlas/en/sdk-ridge-langevin.svg) · [rough_hawkes_wavenet](./static/media/method-atlas/en/sdk-rough-hawkes-wavenet.svg)",
                "[scale_free_ridge](./static/media/method-atlas/en/opt-scale-free-ridge.svg) · [telegrapher_advection_pde](./static/media/method-atlas/en/sdk-telegrapher-advection-pde.svg) · [tft_varsel](./static/media/method-atlas/en/sdk-tft-varsel.svg) · [uddo_physres](./static/media/method-atlas/en/sdk-uddo-physres.svg) · [z2_antisym_gbdt](./static/media/method-atlas/en/sdk-z2-antisym-gbdt.svg) · [z2_bagged_trees](./static/media/method-atlas/en/opt-linear-leaf-trees.svg)",
                "[z2_bagged_trees_const](./static/media/method-atlas/en/opt-constant-leaf-trees.svg) · [zoh_cde_leadlag_ssm](./static/media/method-atlas/en/sdk-zoh-cde-leadlag-ssm.svg)"
              ]
            }
          ]
        }
      ]
    },
    {
      "number": 6,
      "id": "6-benchmark-results--tables",
      "aliases": [],
      "title": "6. Benchmark Results & Tables",
      "title_text": "6. Benchmark Results & Tables",
      "short_title": "Benchmark Results & Tables",
      "est_minutes": 29,
      "plain_english": {
        "summary": "Browse the full audited benchmark tables (Executive Summary, 26-session L26 monthly panel, 3-second liquidity stress, and V6 multi-agent ablations) alongside forecast_next_day(), which turns today's session metrics and optional news headlines into tomorrow's regime probabilities and BTC profit ranges.",
        "takeaway": "Inspect every 1-day, multi-day, and news method result with honest training-scope labels, and generate calibrated probabilistic next-day forecasts using only past days (causal_cutoff=True)."
      },
      "intro_blocks": [],
      "sections": [
        {
          "id": "probabilistic-forecast-for-the-next-day",
          "aliases": [],
          "title": "Probabilistic Forecast for the Next Day",
          "title_text": "Probabilistic Forecast for the Next Day",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Predict next-day market regime probabilities and scenario PnL quantiles (`p10`/`p50`/`p90`, **zero external tapes needed**; also accepts live `test_tape`, `headlines=...`, `causal_cutoff=True`, and `.to_dataframe()`):"
            },
            {
              "type": "code",
              "language": "python",
              "code": "import tradingOlivie as to\n\nfc = to.forecast_next_day(\"2023-02-01\")\nprint(fc)",
              "output": {
                "label": "Output",
                "text": "2023-02-01 -> 2023-02-02 | regime=balanced_two_sided (49.7%) | stance=normal_two_sided\nP(base>0)=69.4% P(sum4>0)=65.1% | base=[-0.340, +0.189, +1.465] sum4=[-1.097, +0.332, +3.625] BTC\nvol_p50=281.3 bps | spread_p50=0.1185 bps | model=autodrive_xl_v40",
                "default_open": true
              }
            }
          ]
        },
        {
          "id": "executive-benchmark-summary-4-families--all-4-scenarios",
          "aliases": [
            "executive-results"
          ],
          "title": "Executive Benchmark Summary (4 Families · All 4 Scenarios)",
          "title_text": "Executive Benchmark Summary (4 Families · All 4 Scenarios)",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Explore the recorded histories by method and scenario in the [interactive PnL comparison](./index.html#benchmarks)."
            },
            {
              "type": "paragraph",
              "md": "The one-day multimodal model earned 3.704264 BTC at base fees across the two task dates. Its published Sum4 of 7.843641 adds two daily four-scenario scores. [Account reconciliation](https://github.com/daniil-777/tradingOlivie/blob/main/docs/TWO_DAY_RECONCILIATION_AND_REPRODUCIBILITY.md)"
            },
            {
              "type": "paragraph",
              "md": "**L** combines ten families, calibration, and inventory control; **XL** adds five paper margin accounts (completed paper profits pick the live margin); **N6** adds timestamped news; **MM96 with DP** adds multi-day fit and patience/routing DP. [Reviewer guide](https://github.com/daniil-777/tradingOlivie/blob/main/docs/REVIEWER_GUIDE.md) · [Simplifications](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_SIMPLIFICATION_REVIEW.md)"
            },
            {
              "type": "paragraph",
              "md": "`Unseen-26` denotes 26 first-of-month dates (`2023-02-01..2025-03-01`; February 1 is also in the task pair). [Chronology](https://github.com/daniil-777/tradingOlivie/blob/main/docs/TWO_DAY_RECONCILIATION_AND_REPRODUCIBILITY.md)"
            },
            {
              "type": "callout",
              "md": "**Scenario Format (every cell)**: **`Base`** `/ Fees1 / 50ms / Fees+50ms` + `Sum4` — **`Base`** = original task rules (`0.005%` BitMEX / `0.010%` Deribit fees, `5 ms` latency, `±$1M`/venue, `[0, 0]` flat EOD; single-account Net BTC); `Fees1` = Ext. 1 (`0.0175%` / `0.0500%`, `5 ms`); `50ms` = Ext. 2 (`0.005%` / `0.010%`, `50 ms`); `Fees+50ms` = Ext. 1+2 (`0.0175%` / `0.0500%`, `50 ms`). **Units & Depletion**: Bolded **`Base`** is single-account original-rule Net BTC; **`Sum4`** is the 4-scenario stress score across 4 separate flat-to-flat accounts (never conflated). `1s` vs `3s` = self-depletion memory horizon; `—` = cohort/scenario not available in the certified ledger (never interpolated). **Tick & Clock Regimes**: `Fixed $0.50 · Recv` = historical fixed `$0.50` ticks + receipt-order book lookup across all 26 systems; `Manifest $0.10 · Exch-AsOf` = recorded BitMEX `$0.10` ticks (`2024-08..2025-03`) + monotone `ExchangeAsOfIndex` (`0` violations). Most totals use full-precision accounts. Some historical `Sum4` values add four scenario figures that the source stored to four decimal places."
            },
            {
              "type": "table",
              "headers": [
                "Method",
                "Visualization&nbsp;of&nbsp;the&nbsp;method",
                "Scope & Provenance",
                "`2023-01-30`<br>(`Base / Fees1 / 50ms / Fees+50ms`)",
                "`2023-02-01`<br>(`Base / Fees1 / 50ms / Fees+50ms`)",
                "`2-Day Pair`<br>(`Base / Fees1 / 50ms / Fees+50ms`)",
                "`Vault-1 D12 (1s)`<br>(`Base / Fees1 / 50ms / Fees+50ms`)",
                "`Unseen-26 1s`<br>(`Base / Fees1 / 50ms / Fees+50ms`)",
                "`Unseen-26 3s`<br>(`Base / Fees1 / 50ms / Fees+50ms`)"
              ],
              "alignments": [
                "left",
                "center",
                "left",
                "center",
                "center",
                "center",
                "center",
                "center",
                "center"
              ],
              "rows": [
                [
                  "**1. 1-Day Best Methods (Market-Only, No News)**",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  ""
                ],
                [
                  "[**1-Day LOB + Homog DE** (SV)](./book.html#book-homog)",
                  "[![Add two scale-homogeneous physics models to the book ensemble](./static/method_icons/book-homog.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#book-homog)<br>[Diagram](./static/media/method-atlas/en/book-homog.svg)",
                  "Fixed `$0.50` · Recv · Stored",
                  "**+2.5906** / +1.1957 / +2.2576 / +0.7714<br>Sum4: `+6.8153`",
                  "**+1.0269** / +0.1846 / +0.0711 / +0.5791<br>Sum4: `+1.8617`",
                  "**+3.6176** / +1.3802 / +2.3287 / +1.3505<br>Sum4: `+8.6770`",
                  "**+19.7298** / +2.6169 / +6.6279 / +1.6850<br>Sum4: `+30.6596`",
                  "**+9.8021** / +3.1187 / +4.5160 / -0.2371<br>Sum4: `+17.1997`",
                  "**+8.4003** / +3.2406 / +3.5085 / +0.0101<br>Sum4: `+15.1595`"
                ],
                [
                  "[**1-Day LOB + DE** (`Rung 1` SV)](./book.html#rung1)",
                  "[![Combine seven book forecasts and execute on BitMEX](./static/method_icons/rung1.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rung1)<br>[Diagram](./static/media/method-atlas/en/rung1.svg)",
                  "Fixed `$0.50` · Recv · Stored",
                  "**+2.6832** / +1.2032 / +2.3292 / +0.8447<br>Sum4: `+7.0603`",
                  "**+1.0249** / +0.1039 / -0.1835 / +0.2987<br>Sum4: `+1.2440`",
                  "**+3.7081** / +1.3071 / +2.1457 / +1.1434<br>Sum4: `+8.3044`",
                  "**+20.1777** / +3.8124 / +7.6658 / +1.9869<br>Sum4: `+33.6428`",
                  "**+9.5768** / +3.3105 / +4.5085 / -0.5188<br>Sum4: `+16.8771`",
                  "**+8.4563** / +3.4036 / +3.4391 / -0.3448<br>Sum4: `+14.9541`"
                ],
                [
                  "[**1-Day LOB + DE Dual-Venue** (`Track A` DV)](./book.html#rung1-dv)",
                  "[![Route the same seven-model book forecast to two venues](./static/method_icons/rung1-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rung1-dv)<br>[Diagram](./static/media/method-atlas/en/rung1-dv.svg)",
                  "Fixed `$0.50` · Recv · Stored",
                  "**+2.1874** / +1.2032 / +2.3292 / +0.8447<br>Sum4: `+6.5645`",
                  "**-0.0259** / +0.1039 / -0.1835 / +0.2987<br>Sum4: `+0.1932`",
                  "**+2.1615** / +1.3071 / +2.1457 / +1.1434<br>Sum4: `+6.7577`",
                  "**+19.6819** / +3.8124 / +7.6658 / +1.9869<br>Sum4: `+33.1470`",
                  "**+12.7098** / +3.3105 / +4.5085 / -0.5188<br>Sum4: `+20.0101`",
                  "**+11.4131** / +3.4036 / +3.4391 / -0.3448<br>Sum4: `+17.9109`"
                ],
                [
                  "[**Order-Flow v2** (`olivie_flow_v2`, Audited `v2.2`)](./book.html#flow-rule)",
                  "[![Combine signed trade flow and book imbalance across decay times](./static/method_icons/flow-rule.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#flow-rule)<br>[Diagram](./static/media/method-atlas/en/flow-rule.svg)",
                  "Manifest `$0.10` · Exch-AsOf · Rule-Only Flow",
                  "**+1.6720** / +1.1508 / +1.1386 / +0.7965<br>Sum4: `+4.7578`",
                  "**+0.0911** / -0.0286 / +0.0676 / -0.0354<br>Sum4: `+0.0947`",
                  "**+1.7631** / +1.1222 / +1.2062 / +0.7610<br>Sum4: `+4.8525`",
                  "**+1.2076** / -1.1261 / -0.0068 / -1.9946<br>Sum4: `-1.9200`",
                  "**+0.7045** / -0.7054 / -0.2010 / -2.0108<br>Sum4: `-2.2128`",
                  "—"
                ],
                [
                  "**2. Multi-Day Best Methods (Market-Only, No News)**",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  ""
                ],
                [
                  "[**Multi-Day LOB9 + Homog DE-4** (SV)](./book.html#lob9-de4)",
                  "[![Combine nine market models with four homogeneous DE models](./static/method_icons/lob9-de4.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#lob9-de4)<br>[Diagram](./static/media/method-atlas/en/lob9-de4.svg)",
                  "Fixed `$0.50` · Recv · Stored",
                  "**+2.5435** / +0.7625 / +2.3953 / +0.2609<br>Sum4: `+5.9621`",
                  "**+0.9848** / -0.2148 / -0.4235 / -0.5995<br>Sum4: `-0.2529`",
                  "**+3.5283** / +0.5477 / +1.9718 / -0.3387<br>Sum4: `+5.7092`",
                  "**+22.2929** / +6.5837 / +12.0752 / +5.8765<br>Sum4: `+46.8283`",
                  "**+13.4012** / +3.3625 / +6.0250 / +1.7269<br>Sum4: `+24.5156`",
                  "**+11.6852** / +3.4822 / +5.5337 / +1.7199<br>Sum4: `+22.4210`"
                ],
                [
                  "[**Multi-Day LOB + DE + TS28** (`Rung 3` SV)](./book.html#lob-ts28)",
                  "[![Augment the book forecast with 28 market trajectory features](./static/method_icons/lob-ts28.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#lob-ts28)<br>[Diagram](./static/media/method-atlas/en/lob-ts28.svg)",
                  "Fixed `$0.50` · Recv · Stored",
                  "**+2.6212** / +1.0119 / +2.4833 / +0.5405<br>Sum4: `+6.6569`",
                  "**+0.6940** / -0.4466 / -0.6847 / -0.2359<br>Sum4: `-0.6732`",
                  "**+3.3153** / +0.5653 / +1.7986 / +0.3046<br>Sum4: `+5.9837`",
                  "**+22.6644** / +5.8165 / +11.8524 / +3.5025<br>Sum4: `+43.8358`",
                  "**+12.7800** / +3.1186 / +5.2490 / +1.0378<br>Sum4: `+22.1855`",
                  "**+11.0429** / +3.1868 / +4.5470 / +1.0014<br>Sum4: `+19.7782`"
                ],
                [
                  "[**5-Day Pure LOB + DE** (`Rung 2` SV)](./book.html#five-day)",
                  "[![Fit the book and differential-equation model across five days](./static/method_icons/five-day.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#five-day)<br>[Diagram](./static/media/method-atlas/en/five-day.svg)",
                  "Fixed `$0.50` · Recv · Stored",
                  "**+2.7560** / +2.0710 / +1.9522 / +1.5404<br>Sum4: `+8.3196`",
                  "**+0.4901** / -0.6002 / -0.7095 / -0.7802<br>Sum4: `-1.5998`",
                  "**+3.2461** / +1.4708 / +1.2427 / +0.7601<br>Sum4: `+6.7198`",
                  "**+19.9962** / +4.6228 / +7.9372 / +2.2820<br>Sum4: `+34.8382`",
                  "**+10.1973** / +2.9427 / +1.7390 / -0.2204<br>Sum4: `+14.6587`",
                  "**+8.9091** / +2.8961 / +1.2215 / -0.1949<br>Sum4: `+12.8318`"
                ],
                [
                  "**3. 1-Day Best Methods with News (Multimodal)**",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  ""
                ],
                [
                  "[**1-Day LOB + Homog DE + Zero-Gate FiLM News** (`N6` SV, Regen.)](./book.html#n6-sv)",
                  "[![Modulate the book forecast with pooled news, then trade on BitMEX](./static/method_icons/n6-sv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-sv)<br>[Diagram](./static/media/method-atlas/en/n6-sv.svg)",
                  "Fixed `$0.50` · Recv · Regen (`6`-blk Jan)",
                  "**+2.8836** / +1.2455 / +2.7917 / +0.7920<br>Sum4: `+7.7127`",
                  "**+1.4462** / +0.7523 / -0.2800 / +0.4473<br>Sum4: `+2.3658`",
                  "**+4.3298** / +1.9978 / +2.5117 / +1.2392<br>Sum4: `+10.0785`",
                  "**+17.9456** / +1.0298 / +6.5832 / +2.6848<br>Sum4: `+28.2435`",
                  "**+9.4137** / +4.0923 / +3.5573 / +0.4777<br>Sum4: `+17.5410`",
                  "**+8.3655** / +4.0143 / +3.2195 / +0.5217<br>Sum4: `+16.1210`"
                ],
                [
                  "[**1-Day LOB + Homog DE + Zero-Gate FiLM News** (`N6` SV, Manifest)](./book.html#n6-sv)",
                  "[![Modulate the book forecast with pooled news, then trade on BitMEX](./static/method_icons/n6-sv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-sv)<br>[Diagram](./static/media/method-atlas/en/n6-sv.svg)",
                  "Manifest `$0.10` · Exch-AsOf · Raw",
                  "—",
                  "—",
                  "—",
                  "—",
                  "**+9.3644** / +3.8709 / +3.1676 / +0.7637<br>Sum4: `+17.1667`",
                  "**+8.3208** / +3.7736 / +2.8168 / +0.8055<br>Sum4: `+15.7167`"
                ],
                [
                  "[**1-Day `N6` Strictly Nested `6×5` Jan + Frozen Feb** (SV, Locked `SV0`)](./book.html?method=v22_january_nested_6x5_locked_sv0#n6-nested)",
                  "[![Fit the N6 news model in six outer and five inner blocks](./static/method_icons/n6-nested.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-nested)<br>[Diagram](./static/media/method-atlas/en/nested-locked-sv.svg)",
                  "Fixed `$0.50` · `0/30` Base-OOF Overlap",
                  "**+1.9919** / +0.1736 / +1.1051 / +0.6158<br>Sum4: `+3.8864`",
                  "**+1.4462** / +0.7523 / -0.2800 / +0.4473<br>Sum4: `+2.3658`",
                  "**+3.4381** / +0.9259 / +0.8251 / +1.0631<br>Sum4: `+6.2522`",
                  "—",
                  "—",
                  "—"
                ],
                [
                  "[**1-Day `N6` Forward-Only Jan (`04:00 UTC`) + Frozen Feb** (SV, Stock DP)](./book.html#n6-forward)",
                  "[![Expand each January N6 fit using only earlier observations](./static/method_icons/n6-forward.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-forward)<br>[Diagram](./static/media/method-atlas/en/n6-forward.svg)",
                  "Fixed `$0.50` · `0` Later Jan Rows",
                  "**+1.7700** / +0.6511 / +0.4584 / +0.4741<br>Sum4: `+3.3537`",
                  "**+1.4462** / +0.7523 / -0.2800 / +0.4473<br>Sum4: `+2.3658`",
                  "**+3.2162** / +1.4034 / +0.1784 / +0.9214<br>Sum4: `+5.7194`",
                  "—",
                  "—",
                  "—"
                ],
                [
                  "[**1-Day ResAttnHomog Multimodal + DP** (SV)](./book.html#resattn-sv)",
                  "[![Attend to six news tokens with a book query, then trade on BitMEX](./static/method_icons/resattn-sv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#resattn-sv)<br>[Diagram](./static/media/method-atlas/en/resattn-sv.svg)",
                  "Fixed `$0.50` · Recv · Hist-Agg",
                  "**+2.6451** / +1.4371 / +2.7306 / +0.9894<br>Sum4: `+7.8021`",
                  "**+0.8848** / -0.2955 / -0.2086 / +0.7997<br>Sum4: `+1.1804`",
                  "**+3.5299** / +1.1415 / +2.5220 / +1.7891<br>Sum4: `+8.9825`",
                  "**+20.6380** / +3.8537 / +7.6357 / +4.6213<br>Sum4: `+36.7487`",
                  "**+9.7728** / +1.1364 / +4.5366 / +0.9640<br>Sum4: `+16.4098`",
                  "**+8.1069** / +1.2713 / +4.1148 / +1.1433<br>Sum4: `+14.6363`"
                ],
                [
                  "[**1-Day Intraday MM96 + DP + Mood** (SV; `dom10_v2`: `+7.5843`)](./book.html#intraday-mood)",
                  "[![Combine intraday MM96 news and market regime for single-venue control](./static/method_icons/intraday-mood.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#intraday-mood)<br>[Diagram](./static/media/method-atlas/en/intraday-mood.svg)",
                  "Fixed `$0.50` · Recv · `dom10_v1`",
                  "**+2.6997** / +1.2280 / +2.3343 / +0.7799<br>Sum4: `+7.0419`",
                  "**+1.0046** / -0.0901 / -0.2501 / +0.1374<br>Sum4: `+0.8018`",
                  "**+3.7043** / +1.1379 / +2.0842 / +0.9172<br>Sum4: `+7.8436`",
                  "**+20.3572** / +4.3114 / +9.2084 / +1.1505<br>Sum4: `+35.0275`",
                  "**+9.6241** / +2.6271 / +3.7503 / -1.0931<br>Sum4: `+14.9084`",
                  "**+8.4757** / +2.7657 / +2.8906 / -0.9156<br>Sum4: `+13.2164`"
                ],
                [
                  "**4. Multi-Day Best Methods with News (Multimodal)**",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  ""
                ],
                [
                  "[**Multi-Day MM96 + Homog DE + Bellman DP** (DV, Fixed `$0.50`)](./book.html#mm96-de-dv)",
                  "[![Use MM96 and DE forecasts with patient timeout exits on two venues](./static/method_icons/mm96-de-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#mm96-de-dv)<br>[Diagram](./static/media/method-atlas/en/mm96-de-dv.svg)",
                  "Fixed `$0.50` · Recv · Retro `U26`",
                  "**+2.6601** / +0.8808 / +2.5189 / +0.2698<br>Sum4: `+6.3296`",
                  "**+0.4808** / +0.1425 / -0.0229 / +0.1748<br>Sum4: `+0.7752`",
                  "**+3.1409** / +1.0233 / +2.4960 / +0.4446<br>Sum4: `+7.1048`",
                  "**+22.2985** / +6.9114 / +12.6787 / +3.5483<br>Sum4: `+45.4369`",
                  "**+16.0066** / +3.0782 / +6.2271 / +1.9892<br>Sum4: `+27.3010`",
                  "**+14.2481** / +3.2139 / +5.8589 / +2.0253<br>Sum4: `+25.3462`"
                ],
                [
                  "[**Multi-Day MM96 + Homog DE + Bellman DP** (DV, Manifest `$0.10`)](./book.html#mm96-de-dv)",
                  "[![Use MM96 and DE forecasts with patient timeout exits on two venues](./static/method_icons/mm96-de-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#mm96-de-dv)<br>[Diagram](./static/media/method-atlas/en/mm96-de-dv.svg)",
                  "Manifest `$0.10` · Exch-AsOf · Retro `U26`",
                  "—",
                  "—",
                  "—",
                  "—",
                  "**+18.2766** / +3.1248 / +6.0674 / +2.6488<br>Sum4: `+30.1176`",
                  "**+16.3298** / +3.2599 / +5.6770 / +2.6507<br>Sum4: `+27.9174`"
                ],
                [
                  "[**Multi-Day 10-Dom MM96 + DP + Mood** (`Rung 5` DV, *D12 Promoted*)](./book.html#rung5)",
                  "[![Use ten news domains and market regime to control two venues](./static/method_icons/rung5.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rung5)<br>[Diagram](./static/media/method-atlas/en/rung5.svg)",
                  "Fixed `$0.50` · Recv · Pre-Cutoff `D12`",
                  "**+2.4154** / +0.9462 / +2.5656 / +0.4725<br>Sum4: `+6.3996`",
                  "**+0.1514** / -0.1020 / -0.0092 / -0.0736<br>Sum4: `-0.0334`",
                  "**+2.5667** / +0.8442 / +2.5565 / +0.3989<br>Sum4: `+6.3663`",
                  "**+22.5663** / +6.9677 / +12.3320 / +3.9942<br>Sum4: `+45.8602`",
                  "**+14.3979** / +3.2209 / +5.6920 / +0.9239<br>Sum4: `+24.2347`",
                  "**+12.6942** / +3.2717 / +5.2334 / +0.9076<br>Sum4: `+22.1069`"
                ],
                [
                  "[**Multi-Day ResAttnHomog Multimodal + DP** (DV)](./book.html#resattn-multi-dv)",
                  "[![Attend to news tokens with a multi-day fit, then route to two venues](./static/method_icons/resattn-multi-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#resattn-multi-dv)<br>[Diagram](./static/media/method-atlas/en/resattn-multi-dv.svg)",
                  "Fixed `$0.50` · Recv · Hist-Agg",
                  "**+2.3138** / +0.8321 / +2.4111 / +0.2654<br>Sum4: `+5.8224`",
                  "**+0.7120** / -0.2417 / -0.4690 / -0.4817<br>Sum4: `-0.4804`",
                  "**+3.0258** / +0.5904 / +1.9421 / -0.2163<br>Sum4: `+5.3420`",
                  "**+21.9018** / +6.7737 / +11.7030 / +5.1825<br>Sum4: `+45.5610`",
                  "**+13.6335** / +3.4054 / +5.8009 / +1.8157<br>Sum4: `+24.6555`",
                  "**+11.9363** / +3.5577 / +5.2933 / +1.7956<br>Sum4: `+22.5829`"
                ],
                [
                  "[**`olivie/rolling-n6-adaptive-5m`** *(Opt-In Private 5m Router)*](./book.html#router)",
                  "[![Blend filtered news and market-only forecasts using past errors](./static/method_icons/router.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#router)<br>[Diagram](./static/media/method-atlas/en/router.svg)",
                  "Manifest `$0.10` · Exch-AsOf · RefillGuard · Opt-In",
                  "**+3.3520** / +1.0336 / +1.6799 / +0.3091<br>Sum4: `+6.3746`",
                  "**+1.9051** / +0.4611 / +0.2705 / +0.7037<br>Sum4: `+3.3404`",
                  "**+5.2571** / +1.4947 / +1.9504 / +1.0128<br>Sum4: `+9.7150`",
                  "—",
                  "**+11.7299** / +4.7474 / +2.6802 / +4.1445<br>Sum4: `+23.3020`",
                  "—"
                ],
                [
                  "[**`olivie/rolling-n6-bank-parent`** *(Frozen Study Reference)*](./book.html#router-bank)",
                  "[![Use the frozen news expert with the bank and credit domain removed](./static/method_icons/router-bank.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#router-bank)<br>[Diagram](./static/media/method-atlas/en/router-bank.svg)",
                  "Manifest `$0.10` · Exch-AsOf · RefillGuard · Ref",
                  "**+3.3101** / +0.9193 / +1.6015 / +0.3418<br>Sum4: `+6.1727`",
                  "**+1.9047** / +0.5393 / +0.5908 / +0.5632<br>Sum4: `+3.5979`",
                  "**+5.2148** / +1.4586 / +2.1923 / +0.9049<br>Sum4: `+9.7705`",
                  "—",
                  "**+11.6498** / +4.5122 / +2.9082 / +4.1142<br>Sum4: `+23.1844`",
                  "—"
                ],
                [
                  "[**`v2.2` `MoodTrajectoryHJB`** (DV, Audited)](./book.html#mood-hjb)",
                  "[![Shift trading thresholds and inventory targets with market regime](./static/method_icons/mood-hjb.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#mood-hjb)<br>[Diagram](./static/media/method-atlas/en/mood-hjb.svg)",
                  "Manifest `$0.10` · Exch-AsOf · Nested-WF · `v1` HDE",
                  "**+2.7236** / — / — / —<br>Sum4: `+6.6449`",
                  "**+0.5709** / +0.5148 / -0.0348 / +0.3105<br>Sum4: `+1.3613`",
                  "**+3.2945** / — / — / —<br>Sum4: `+8.0062`",
                  "**+22.3673** / +7.1243 / +12.8951 / +3.7214<br>Sum4: `+46.1080`",
                  "**+18.0638** / +3.5632 / +6.2944 / +2.6698<br>Sum4: `+30.5912`",
                  "—"
                ],
                [
                  "[**`v2.2` `Expectile-IQL` Distributional RL** (DV, Audited)](./book.html#iql)",
                  "[![Estimate an upper expectile by weighting positive residuals more](./static/method_icons/iql.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#iql)<br>[Diagram](./static/media/method-atlas/en/iql.svg)",
                  "Manifest `$0.10` · Exch-AsOf · 5-Blk D12 · `v1` HDE",
                  "**+2.6691** / +0.8743 / +2.6985 / +0.3614<br>Sum4: `+6.6034`",
                  "**+0.2472** / +0.4640 / +0.1808 / +0.2047<br>Sum4: `+1.0967`",
                  "**+2.9163** / +1.3384 / +2.8793 / +0.5661<br>Sum4: `+7.7001`",
                  "**+22.7310** / +7.3477 / +13.3163 / +3.7297<br>Sum4: `+47.1247`",
                  "**+17.4450** / +3.4211 / +6.9656 / +2.5897<br>Sum4: `+30.4214`",
                  "—"
                ],
                [
                  "[**`v2.2` `SCPI-QR-V2` Recourse RL** (DV, Audited)](./book.html#scpi)",
                  "[![Reassess holding, refilling, or adding inventory after the initial fill](./static/method_icons/scpi.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#scpi)<br>[Diagram](./static/media/method-atlas/en/scpi.svg)",
                  "Manifest `$0.10` · Exch-AsOf · 12-LODO D12 · `v1` HDE",
                  "**+2.5574** / +0.8523 / +2.6318 / +0.3565<br>Sum4: `+6.3980`",
                  "**+0.3522** / +0.2667 / +0.0801 / +0.2041<br>Sum4: `+0.9030`",
                  "**+2.9095** / +1.1190 / +2.7119 / +0.5605<br>Sum4: `+7.3010`",
                  "**+23.4447** / +6.2804 / +13.0638 / +3.5556<br>Sum4: `+46.3444`",
                  "**+17.3969** / +3.4598 / +6.1312 / +2.7345<br>Sum4: `+29.7224`",
                  "—"
                ],
                [
                  "**5. Adaptive Execution & Adaptive-Selection Methods (`v37`–`v43`, Recorded-Tick Exch-AsOf)**",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  ""
                ],
                [
                  "[**Published 1-Day Champion** (`9` fam, Matched Ref)](./book.html#ref9)",
                  "[![Nine fitted forecasting families feed the published reference blend](./static/method_icons/ref9.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#ref9)<br>[Diagram](./static/media/method-atlas/en/ref9.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` (`01-30`)",
                  "**+2.5906** / +1.1957 / +2.2576 / +0.7714<br>Sum4: `+6.8153`",
                  "**+1.0269** / +0.1846 / +0.0711 / +0.5791<br>Sum4: `+1.8617`",
                  "**+3.6176** / +1.3802 / +2.3287 / +1.3505<br>Sum4: `+8.6770`",
                  "—",
                  "**+10.0146** / +3.0470 / +4.3880 / +0.0168<br>Sum4: `+17.4664`",
                  "**+8.5445** / +3.1199 / +3.3567 / +0.2990<br>Sum4: `+15.3201`"
                ],
                [
                  "[**Adaptive Execution `XL`** (`equal10 + moc + 5-copy FTL`, *Incumbent*)](./book.html#xl)",
                  "[![Five paper margin policies compete and the leading policy trades](./static/method_icons/xl.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#xl)<br>[Diagram](./static/media/method-atlas/en/xl.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v40` Shipped",
                  "**+2.2640** / +0.6092 / +1.6961 / +0.4032<br>Sum4: `+4.9725`",
                  "**+1.4663** / +0.6738 / -0.4192 / +0.6422<br>Sum4: `+2.3631`",
                  "**+3.7304** / +1.2829 / +1.2769 / +1.0454<br>Sum4: `+7.3356`",
                  "—",
                  "**+10.2863** / +3.5947 / +5.5005 / +2.2909<br>Sum4: **`+21.6724`**",
                  "**+9.1395** / +3.3336 / +5.2007 / +2.5696<br>Sum4: **`+20.2434`**"
                ],
                [
                  "[**`AdaptiveMethodSelector v2` Online** (`scenario_online`)](./book.html#selector-online)",
                  "[![Selected family forecasts feed a fee-aware online calibration curve](./static/method_icons/selector-online.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#selector-online)<br>[Diagram](./static/media/method-atlas/en/selector-online.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v41` Shipped",
                  "**+1.9492** / +1.1824 / +1.8769 / +0.7170<br>Sum4: `+5.7255`",
                  "**+1.2524** / +0.5133 / -0.0869 / +0.5945<br>Sum4: `+2.2732`",
                  "**+3.2016** / +1.6957 / +1.7899 / +1.3115<br>Sum4: `+7.9987`",
                  "—",
                  "**+10.6650** / +3.6733 / +5.0549 / +1.9444<br>Sum4: **`+21.3376`**",
                  "**+8.9136** / +3.8132 / +4.2828 / +1.8897<br>Sum4: **`+18.8993`**"
                ],
                [
                  "[**`AdaptiveMethodSelector v2` Static** (`SelectorConfig`)](./book.html#selector-static)",
                  "[![Screen candidate families and freeze the selected forecast weights](./static/method_icons/selector-static.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#selector-static)<br>[Diagram](./static/media/method-atlas/en/selector-static.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v41` Shipped",
                  "**+2.5947** / +0.8955 / +2.3468 / +0.7919<br>Sum4: `+6.6290`",
                  "**+1.2338** / +0.1632 / +0.1177 / +0.3994<br>Sum4: `+1.9140`",
                  "**+3.8285** / +1.0586 / +2.4645 / +1.1914<br>Sum4: `+8.5430`",
                  "—",
                  "**+10.1172** / +2.3678 / +4.3230 / +0.1491<br>Sum4: `+16.9571`",
                  "**+8.9564** / +2.4136 / +3.4786 / +0.4167<br>Sum4: `+15.2654`"
                ],
                [
                  "[**Adaptive Execution `L`** (`equal10 + causal moc`, No Supervisor)](./book.html#l)",
                  "[![Ten forecasts feed a causal step curve and a fixed trading margin](./static/method_icons/l.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#l)<br>[Diagram](./static/media/method-atlas/en/l.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v40` Shipped",
                  "**+2.0720** / +0.7873 / +2.1738 / -0.1220<br>Sum4: `+4.9110`",
                  "**+1.2086** / +0.1283 / -0.3882 / +0.2270<br>Sum4: `+1.1757`",
                  "**+3.2806** / +0.9157 / +1.7855 / +0.1050<br>Sum4: `+6.0868`",
                  "—",
                  "**+10.5373** / +3.0944 / +5.2730 / +1.5065<br>Sum4: `+20.4112`",
                  "**+8.8189** / +3.1687 / +4.1632 / +1.7222<br>Sum4: `+17.8730`"
                ],
                [
                  "[**Adaptive Execution `M`** (Distilled Linear + Trees + `moc`, No NN)](./book.html#m)",
                  "[![Distilled ridge and tree forecasts meet at a causal calibration map](./static/method_icons/m.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#m)<br>[Diagram](./static/media/method-atlas/en/m.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v40` Tier",
                  "**+2.7109** / +1.8832 / +2.6059 / +1.0310<br>Sum4: `+8.2311`",
                  "**+1.1467** / +0.2491 / -0.2788 / +0.2498<br>Sum4: `+1.3668`",
                  "**+3.8576** / +2.1324 / +2.3271 / +1.2808<br>Sum4: `+9.5979`",
                  "—",
                  "**+9.7397** / +2.3506 / +4.9324 / +0.9675<br>Sum4: `+17.9903`",
                  "**+8.8206** / +2.3098 / +4.1502 / +0.6860<br>Sum4: `+15.9667`"
                ],
                [
                  "[**Adaptive Execution `S`** (Distilled Linear, Frozen Cal)](./book.html#s)",
                  "[![A distilled ridge forecast passes through frozen linear calibration](./static/method_icons/s.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#s)<br>[Diagram](./static/media/method-atlas/en/s.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v40` Tier",
                  "**+2.6308** / +1.5738 / +2.9150 / +1.0741<br>Sum4: `+8.1937`",
                  "**+0.6675** / +0.6709 / -0.2624 / -0.4968<br>Sum4: `+0.5792`",
                  "**+3.2983** / +2.2446 / +2.6526 / +0.5773<br>Sum4: `+8.7729`",
                  "—",
                  "**+6.4924** / +2.4337 / +0.6895 / -2.2725<br>Sum4: `+7.3430`",
                  "**+5.8623** / +2.2914 / +0.3949 / -2.1959<br>Sum4: `+6.3526`"
                ],
                [
                  "[**`shadow_lowcharge`** (Lower-Charge FTL, *Not Promoted*)](./book.html#lowcharge)",
                  "[![Family disagreement adds a trading hurdle in low-fee accounts](./static/method_icons/lowcharge.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#lowcharge)<br>[Diagram](./static/media/method-atlas/en/lowcharge.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v40` Stage-2",
                  "**+2.3861** / +0.6092 / +1.9396 / +0.4032<br>Sum4: `+5.3380`",
                  "**+1.2375** / +0.6738 / -0.8018 / +0.6422<br>Sum4: `+1.7516`",
                  "**+3.6236** / +1.2829 / +1.1378 / +1.0454<br>Sum4: `+7.0897`",
                  "—",
                  "**+11.2501** / +3.5947 / +5.0862 / +2.2909<br>Sum4: `+22.2219`",
                  "**+9.3875** / +3.3336 / +4.7999 / +2.5696<br>Sum4: `+20.0905`"
                ],
                [
                  "[**`tstus4`** (4-Student Distilled + Teacher `moc`, *Reporting*)](./book.html#stu4)",
                  "[![Four neural students imitate teacher forecasts and average their outputs](./static/method_icons/stu4.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#stu4)<br>[Diagram](./static/media/method-atlas/en/stu4.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v41` Reporting",
                  "—",
                  "**+0.9329** / -0.2152 / -0.7336 / -0.0571<br>Sum4: `-0.0730`",
                  "—",
                  "—",
                  "**+11.2267** / +3.6218 / +5.7462 / +2.6122<br>Sum4: `+23.2069`",
                  "—"
                ],
                [
                  "[**Champion + `tree_lin`** (`Z2BaggedTreeModel`, `v38` Champion)](./book.html#ref-tree)",
                  "[![Combine calibrated reference and tree scores at three to one](./static/method_icons/ref-tree.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#ref-tree)<br>[Diagram](./static/media/method-atlas/en/ref-tree.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v38`",
                  "**+2.5472** / +0.9919 / +1.9501 / +0.8421<br>Sum4: `+6.3313`",
                  "**+1.0143** / +0.4222 / +0.0713 / +0.9794<br>Sum4: `+2.4872`",
                  "**+3.5615** / +1.4141 / +2.0214 / +1.8214<br>Sum4: `+8.8185`",
                  "—",
                  "**+10.8761** / +2.8778 / +3.3168 / +1.5782<br>Sum4: `+18.6489`",
                  "**+9.9039** / +3.0818 / +2.6084 / +1.7032<br>Sum4: `+17.2973`"
                ],
                [
                  "[**`tree_lin` Standalone** (`Z2BaggedTreeModel`, Zero NN)](./book.html#tree)",
                  "[![Time-block-bagged boosted trees use linear forecasts inside leaves](./static/method_icons/tree.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#tree)<br>[Diagram](./static/media/method-atlas/en/tree.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v38`",
                  "**+1.6671** / +0.9019 / +1.4012 / +0.3130<br>Sum4: `+4.2832`",
                  "**+1.0245** / +1.0920 / +0.3809 / +1.1657<br>Sum4: `+3.6630`",
                  "**+2.6916** / +1.9939 / +1.7821 / +1.4787<br>Sum4: `+7.9462`",
                  "—",
                  "**+10.7190** / +1.5793 / +1.6737 / +0.0656<br>Sum4: `+14.0376`",
                  "**+9.5958** / +1.7247 / +1.6044 / +0.1777<br>Sum4: `+13.1027`"
                ],
                [
                  "[**Equal10** (`10` fam, Frozen Line Cal)](./book.html#equal10)",
                  "[![Ten equally weighted raw family forecasts precede fixed line calibration](./static/method_icons/equal10.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#equal10)<br>[Diagram](./static/media/method-atlas/en/equal10.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v39`",
                  "**+2.5970** / +1.2160 / +2.1489 / +0.6999<br>Sum4: `+6.6619`",
                  "**+1.0109** / +0.1075 / +0.1225 / +0.3272<br>Sum4: `+1.5681`",
                  "**+3.6079** / +1.3235 / +2.2714 / +1.0271<br>Sum4: `+8.2300`",
                  "—",
                  "**+10.0983** / +3.2014 / +4.6917 / +0.1163<br>Sum4: `+18.1077`",
                  "**+8.7509** / +3.2623 / +3.6791 / +0.2488<br>Sum4: `+15.9410`"
                ],
                [
                  "[**`V43-A`** (3-Step IRLS Huber + `moc` + FTL + `H1a`, *Honest Exit*)](./book.html#v43a)",
                  "[![Three Huber reweighting passes limit extreme family forecasts](./static/method_icons/v43a.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v43a)<br>[Diagram](./static/media/method-atlas/en/v43a.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v43` Archive",
                  "**+2.1816** / +0.6951 / +1.8233 / +0.4775<br>Sum4: `+5.1775`",
                  "**+1.3574** / +0.9523 / -0.5979 / +0.4349<br>Sum4: `+2.1467`",
                  "**+3.5390** / +1.6474 / +1.2254 / +0.9124<br>Sum4: `+7.3243`",
                  "—",
                  "**+9.5777** / +4.0005 / +5.4572 / +2.5918<br>Sum4: `+21.6272`",
                  "**+8.7206** / +4.0312 / +5.2524 / +2.5716<br>Sum4: `+20.5758`"
                ],
                [
                  "[**`V43-P`** (`XL` + `H1a` Cap-Gated Pacer, *Honest Exit*)](./book.html#v43p)",
                  "[![Pace entries and reversals when a participation cap is active](./static/method_icons/v43p.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v43p)<br>[Diagram](./static/media/method-atlas/en/v43p.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v43` Archive",
                  "**+2.2640** / +0.6092 / +1.6961 / +0.4032<br>Sum4: `+4.9725`",
                  "**+1.4663** / +0.6738 / -0.4192 / +0.6422<br>Sum4: `+2.3631`",
                  "**+3.7304** / +1.2829 / +1.2769 / +1.0454<br>Sum4: `+7.3356`",
                  "—",
                  "**+10.2863** / +3.5947 / +5.5005 / +2.2909<br>Sum4: `+21.6724`",
                  "**+9.1395** / +3.3336 / +5.2007 / +2.5696<br>Sum4: `+20.2434`"
                ],
                [
                  "[**`Live Readout fam03q`** (Online Ridge on `L`, *Negative Ctrl*)](./book.html#fam03q)",
                  "[![Matured errors update a live ridge correction to the Tier L forecast](./static/method_icons/fam03q.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#fam03q)<br>[Diagram](./static/media/method-atlas/en/fam03q.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v41`",
                  "—",
                  "**+1.2039** / +0.0970 / -0.3858 / +0.2851<br>Sum4: `+1.2002`",
                  "—",
                  "—",
                  "**+10.6265** / +2.9109 / +5.5271 / +1.6977<br>Sum4: `+20.7623`",
                  "—"
                ],
                [
                  "[**`ProbNet M`** (`mix:M@mu`, *Negative Control*)](./book.html#probnet)",
                  "[![A distributional network estimates realized edge and reads out the mean](./static/method_icons/probnet.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#probnet)<br>[Diagram](./static/media/method-atlas/en/probnet.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v41`",
                  "**+1.3983** / +0.0901 / +0.2922 / +0.6101<br>Sum4: `+2.3908`",
                  "**+0.6171** / +0.5220 / -0.2868 / +0.5559<br>Sum4: `+1.4081`",
                  "**+2.0154** / +0.6121 / +0.0054 / +1.1660<br>Sum4: `+3.7989`",
                  "—",
                  "**+4.1280** / +1.6683 / +2.2623 / +1.3866<br>Sum4: `+9.4452`",
                  "—"
                ],
                [
                  "[**`84% Prob Gate on L`** (`ref~g1`, *Negative Control*)](./book.html#probgate)",
                  "[![Trade when confidence that mean edge clears cost reaches 84 percent](./static/method_icons/probgate.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#probgate)<br>[Diagram](./static/media/method-atlas/en/probgate.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v41`",
                  "**+3.0030** / +0.0978 / +0.4679 / +0.6823<br>Sum4: `+4.2510`",
                  "**+0.5232** / +0.4196 / -0.4830 / +1.0714<br>Sum4: `+1.5313`",
                  "**+3.5262** / +0.5174 / -0.0151 / +1.7537<br>Sum4: `+5.7823`",
                  "—",
                  "**+6.4377** / +2.1781 / +3.0619 / +2.2133<br>Sum4: `+13.8909`",
                  "—"
                ],
                [
                  "[**`T2+XL`** (Per-Decision High-Fee Map, *Negative Control*)](./book.html#t2)",
                  "[![A per-decision map recalibrates XL in the two high-fee accounts](./static/method_icons/t2.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#t2)<br>[Diagram](./static/media/method-atlas/en/t2.svg)",
                  "Manifest `$0.10` · Exch-AsOf · `1-Day` · `v42`",
                  "**+2.2640** / +0.7473 / +1.6961 / +0.6859<br>Sum4: `+5.3933`",
                  "**+1.4663** / +0.9060 / -0.4192 / +1.0209<br>Sum4: `+2.9741`",
                  "**+3.7304** / +1.6533 / +1.2769 / +1.7067<br>Sum4: `+8.3674`",
                  "—",
                  "**+10.2863** / +0.9474 / +5.5005 / +0.4010<br>Sum4: `+17.1352`",
                  "—"
                ],
                [
                  "[**`Fusion Fork F`** (Multi-Day + 1-Day, *Not 1-Day Eligible*)](./book.html#fusion)",
                  "[![Combine the one-day and multi-day strategy branches](./static/method_icons/fusion.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#fusion)<br>[Diagram](./static/media/method-atlas/en/fusion.svg)",
                  "Manifest `$0.10` · Exch-AsOf · Multi-Day `<= 01-30` · `v42`",
                  "**+2.3979** / +0.8036 / +1.8734 / +0.3334<br>Sum4: `+5.4082`",
                  "**+0.9157** / +0.0780 / -0.3545 / -0.0100<br>Sum4: `+0.6291`",
                  "**+3.3136** / +0.8816 / +1.5189 / +0.3233<br>Sum4: `+6.0374`",
                  "—",
                  "**+11.1885** / +2.5212 / +4.9460 / +0.6876<br>Sum4: `+19.3434`",
                  "—"
                ]
              ],
              "is_executive": true,
              "filterable": true
            },
            {
              "type": "paragraph",
              "md": "*Full 36-row ledger: [`docs/EXECUTIVE_TOP_RESULTS_TABLE.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/EXECUTIVE_TOP_RESULTS_TABLE.md) · [50-Card Book ↗](./book.html) ([Markdown](https://github.com/daniil-777/tradingOlivie/blob/main/docs/OLIVIE_METHODS_MODEL_CARD_BOOK.md)) · [210-Row Benchmark](https://github.com/daniil-777/tradingOlivie/blob/main/docs/ALL_METHODS_COMPLETE_BENCHMARK.md) · [Adaptive `v37`–`v43` Audit](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md) ([JSON](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/autodrive_v39_v43_audited_summary.json)) · [Method Icons](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md).*"
            },
            {
              "type": "callout",
              "md": "**Reproducibility & Alias Contract**: (1) `olivie/amazon-multimodal-champion` reproduces exact Feb 1 fills (`+1.446209` base / `+2.365774` Sum4) and `+4.329802` 2d base (`+10.078512` Sum4; archived ref `+4.3336` / `+10.1351`) vs nested `6×5` `+3.438122` (`+6.252183`) and forward-only `+3.216230` (`+5.719441`). (2) `get_strategy_alias_metadata()` separates **18 frozen champion loaders** from **architecture factories**; opt-in `olivie/rolling-n6-adaptive-5m` (`+5.2571` 2d base / `+11.7299` U26; `2023-08-01` exch `+0.6773` base / `+0.9144` Sum4) keeps frozen parent `olivie/rolling-n6-bank-parent`. (3) Causal news study (`2,750/2,750` accounts; [`docs/NEWS_VALUE_DECISION_MEMO.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/NEWS_VALUE_DECISION_MEMO.md)) issues **`RETAIN_MARKET_ONLY_INCUMBENT`**; attach AI transcripts to private handoff ([`docs/SUBMISSION_READINESS_AUDIT.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/SUBMISSION_READINESS_AUDIT.md))."
            }
          ]
        },
        {
          "id": "published-leaderboard--release-environment-comparison",
          "aliases": [],
          "title": "Published Leaderboard & Release-Environment Comparison",
          "title_text": "Published Leaderboard & Release-Environment Comparison",
          "blocks": [
            {
              "type": "paragraph",
              "md": "`Output:`"
            },
            {
              "type": "paragraph",
              "md": "Historical published leaderboard and release-environment comparison (`report_to=\"wandb\"`, `\"clearml\"`, or `\"jsonl\"` enables tracking):"
            },
            {
              "type": "table",
              "headers": [
                "Rank",
                "Method / System",
                "Visualization&nbsp;of&nbsp;the&nbsp;method",
                "Regime",
                "2-Day Base (BTC)",
                "01-30 4-Scen",
                "02-01 4-Scen",
                "2-Day 4-Scen",
                "Vault-1 D12 (BTC)",
                "Unseen-26 1s (BTC)",
                "Unseen-26 3s (BTC)",
                "Audit"
              ],
              "alignments": [
                "right",
                "left",
                "center",
                "left",
                "right",
                "right",
                "right",
                "right",
                "right",
                "right",
                "right",
                "left"
              ],
              "rows": [
                [
                  "1",
                  "[OneDay_LOB_HomogDE_ResAttnNews_SV](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_SV#n6-sv)",
                  "[![Modulate the book forecast with pooled news, then trade on BitMEX](./static/method_icons/n6-sv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-sv)<br>[Diagram](./static/media/method-atlas/en/n6-sv.svg)",
                  "oneday_multimodal",
                  "+4.3298",
                  "+7.7127",
                  "+2.3658",
                  "+10.0785",
                  "+28.2435",
                  "+17.5410",
                  "+16.1210",
                  "PASS"
                ],
                [
                  "2",
                  "[OneDay_ResAttnHomogMM_SV](./book.html?method=OneDay_ResAttnHomogMM_SV#resattn-sv)",
                  "[![Attend to six news tokens with a book query, then trade on BitMEX](./static/method_icons/resattn-sv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#resattn-sv)<br>[Diagram](./static/media/method-atlas/en/resattn-sv.svg)",
                  "oneday_multimodal",
                  "+3.5299",
                  "+7.8021",
                  "+1.1804",
                  "+8.9825",
                  "+36.7487",
                  "+16.4098",
                  "+14.6363",
                  "PASS"
                ],
                [
                  "3",
                  "[TrackA_1Day_LOB_HomogDE_SV](./book.html?method=TrackA_1Day_LOB_HomogDE_SV#book-homog)",
                  "[![Add two scale-homogeneous physics models to the book ensemble](./static/method_icons/book-homog.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#book-homog)<br>[Diagram](./static/media/method-atlas/en/book-homog.svg)",
                  "oneday",
                  "+3.6176",
                  "+6.8153",
                  "+1.8617",
                  "+8.6770",
                  "+30.6596",
                  "+17.1997",
                  "+15.1595",
                  "PASS"
                ],
                [
                  "4",
                  "[OneDay_LOB_HomogDE_ResAttnNews_DV](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_DV#n6-dv)",
                  "[![Modulate the book forecast with pooled news, then trade on two venues](./static/method_icons/n6-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-dv)<br>[Diagram](./static/media/method-atlas/en/n6-dv.svg)",
                  "oneday_multimodal",
                  "+2.8704",
                  "+7.0772",
                  "+1.5418",
                  "+8.6191",
                  "+27.6080",
                  "+19.3883",
                  "+17.7683",
                  "PASS"
                ],
                [
                  "5",
                  "[Rung1_1Day_LOB_SingleVenue](./book.html?method=Rung1_1Day_LOB_SingleVenue#rung1)",
                  "[![Combine seven book forecasts and execute on BitMEX](./static/method_icons/rung1.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rung1)<br>[Diagram](./static/media/method-atlas/en/rung1.svg)",
                  "oneday",
                  "+3.7081",
                  "+7.0603",
                  "+1.2440",
                  "+8.3044",
                  "+33.6428",
                  "+16.8771",
                  "+14.9541",
                  "PASS"
                ]
              ],
              "is_executive": false,
              "filterable": false
            },
            {
              "type": "table",
              "headers": [
                "Rank",
                "Method",
                "Visualization&nbsp;of&nbsp;the&nbsp;method",
                "Model Type",
                "CV Mode",
                "OOF 30s IC",
                "OOF MSE",
                "Sum4 (BTC)",
                "Z2 Err",
                "Wall (s)",
                "Audit"
              ],
              "alignments": [
                "right",
                "left",
                "center",
                "left",
                "left",
                "right",
                "right",
                "right",
                "right",
                "right",
                "left"
              ],
              "rows": [
                [
                  "1",
                  "[ridge_langevin](./book.html#ridge)",
                  "[![Ridge fits a regularized line to mirrored book samples](./static/method_icons/ridge.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#ridge)<br>[Diagram](./static/media/method-atlas/en/ridge.svg)",
                  "ridge_langevin",
                  "oneday_purged",
                  "+0.8796",
                  "0.1561",
                  "+1.3725",
                  "0.0e+00",
                  "0.51",
                  "PASS"
                ],
                [
                  "2",
                  "[kramers_langevin_de](./book.html#kramers)",
                  "[![Damping couples position and momentum over elapsed time](./static/method_icons/kramers.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#kramers)<br>[Diagram](./static/media/method-atlas/en/kramers.svg)",
                  "kramers_langevin_de",
                  "oneday_purged",
                  "+0.6238",
                  "0.5797",
                  "+1.0161",
                  "0.0e+00",
                  "0.89",
                  "PASS"
                ],
                [
                  "3",
                  "[telegrapher_advection_pde](./book.html#telegraph)",
                  "[![A damped wave advances across the stream and scale grid](./static/method_icons/telegraph.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#telegraph)<br>[Diagram](./static/media/method-atlas/en/telegraph.svg)",
                  "telegrapher_advection_pde",
                  "oneday_purged",
                  "+0.0952",
                  "0.4881",
                  "+0.3012",
                  "0.0e+00",
                  "0.60",
                  "PASS"
                ]
              ],
              "is_executive": false,
              "filterable": false
            }
          ]
        },
        {
          "id": "v22-audited-mood-order-flow-distributionalscpi-rl--c20-vs-python-study",
          "aliases": [
            "v22-mood-flow-rl--c20-vs-python-study"
          ],
          "title": "`v2.2` Audited Mood, Order-Flow, Distributional/SCPI RL & C++20 vs Python Study",
          "title_text": "v2.2 Audited Mood, Order-Flow, Distributional/SCPI RL & C++20 vs Python Study",
          "blocks": [
            {
              "type": "paragraph",
              "md": "All four `v2.2` pillars are audited with independent execution checks ([`v22_flow_rl_mood_cpp_summary.json`](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/v22_flow_rl_mood_cpp_summary.json)):"
            },
            {
              "type": "table",
              "headers": [
                "`v2.2` Pillar & Factory Preset",
                "Visualization&nbsp;of&nbsp;the&nbsp;method",
                "Core Operators (`safetensors` + ONNX `opset 17`)",
                "Audited `Vault-1 D12` & `Unseen-26` Findings (`manifest + exchange_asof`, `0` Violations)",
                "Report"
              ],
              "alignments": [
                "left",
                "center",
                "left",
                "left",
                "left"
              ],
              "rows": [
                [
                  "[**Market Mood v2** (`\"olivie/residual-persistence-mood\"`)](./book.html?method=v22_homogde_mood_trajectory_hjb_v2_dv#mood-hjb)",
                  "[![Filtered regime probabilities and a learned correction feed HJB](./static/method_icons/market-mood.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#market-mood)<br>[Diagram](./static/media/method-atlas/en/mood-hjb.svg)",
                  "`SparseJumpSkillMoodDetector` + `ResidualPersistenceMoodForecaster` + `MoodTrajectoryHJBController`",
                  "**Target A** (original consensus `burst_30s` IC): `0.5848 -> 0.7325` (`MM96`) / `0.7393` (`LOB`) vs `0.7193` persistence. **Target B** (distinct smoother SJS): `0.8183 -> 0.8478`. Leak-free nested WF D12 `dv_4`: **`+22.3673` Base / `+46.1080` Sum4**; U26 archived `v1+T-2`: `+18.0638` Base / `+30.5912` Sum4, but cross-lineage `PIT v2`/N6 audits retain default `dv_1` (`patient_timeout_close=True`).",
                  "[`WHOLE_LIBRARY_METHODS_AND_MOOD_ANALYSIS.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/WHOLE_LIBRARY_METHODS_AND_MOOD_ANALYSIS.md)"
                ],
                [
                  "[**Order-Flow v2** (`\"olivie/flow-cascade-v2\"`)](./book.html?method=v22_laconic_v14#flow-rule)",
                  "[![Cross-venue flow and a refill check control staged orders](./static/method_icons/flow-pillar.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#flow-pillar)<br>[Diagram](./static/media/method-atlas/en/flow-laconic.svg)",
                  "`MultiScaleCrossVenueFlowModel` + `FlowCascadeMPCController` (`CausalOddRevIN`, `MPC-QueueSync`, `RefillGuard`)",
                  "`920/920` sessions checked (`0` skipped). **Rule-only** strictly separated from hybrid: `#1` OOS `laconic_v14` **`+2.0637` Base / `+2.8996` Sum4** U26 (`+0.6716` / `+1.0535` 2d); `olivie_flow_v2` rule-only `+1.7631` Base / `+4.8525` Sum4 2d (`+0.7045` / `-2.2128` U26); **trained neural hybrid** `olivie_flow_v2_neural`: `+1.0081` Base / `+4.3214` Sum4 2d.",
                  "[`FLOW_METHODS_RESEARCH_AND_INTEGRATION.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/FLOW_METHODS_RESEARCH_AND_INTEGRATION.md)"
                ],
                [
                  "[**Distributional & SCPI RL** (`\"olivie/distributional-scpi-rl\"`)](./book.html?method=v22_rl_matched_teacher_base#rl-pillar)",
                  "[![Action-return quantiles feed a support-gated decision](./static/method_icons/rl-pillar.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rl-pillar)<br>[Diagram](./static/media/method-atlas/en/bellman-matched-teacher.svg)",
                  "24-DoF Joseph KF + `64`-quantile `DistributionalQuantileRLModel` + `SupportedCounterfactualRLController`",
                  "`2,704/2,704` sessions checked across dual lineages (`0` skipped, `Z2` err `0.0`). Default matched **`Teacher_Base`** (`patient_timeout_close=True`) is `#1` U26 Base on BOTH archived `v1+T-2` (**`+18.2766` Base** / `+30.1176` Sum4) and clean **Pure-LOB `Homog DE-4`** (**`+18.3958` Base** / `+29.9088` Sum4); `Expectile_IQL` (`+30.4214` / `+29.9499` Sum4) & `DoubleDQN` retained as exploratory stress overlays.",
                  "[`RL_METHODS_RESEARCH_AND_INTEGRATION.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/RL_METHODS_RESEARCH_AND_INTEGRATION.md)"
                ],
                [
                  "[**C++20 vs Python Study**](./book.html#runtime)",
                  "[![Native kernels and model wrappers are timed as separate workloads](./static/method_icons/runtime.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#runtime)<br>[Diagram](./static/media/method-atlas/en/runtime.svg)",
                  "Native Flow/KF/SCPI kernel, small ONNX networks and separate N6 wrappers",
                  "On an M3 Pro the flow kernel took 0.792 µs median. The one- and six-member ONNX models took 672.7 and 5,658.6 µs. The separate N6 paired-wrapper microbenchmark took 92.907 ms on repeated single-row tensors. A synthetic 71.22 ms component-summed trace gave a two-day adaptive base account of +1.5522 BTC. The 26-month base was +11.5181 BTC at an assumed 25 µs, versus +8.6353 with a borrowed six-member delay trace.",
                  "[Timing and workload definitions](https://github.com/daniil-777/tradingOlivie/blob/main/docs/CPP_VS_PYTHON_LATENCY_AND_METRIC_STUDY.md)"
                ]
              ],
              "is_executive": false,
              "filterable": false
            }
          ]
        },
        {
          "id": "adaptive-execution-methods-analysis-and-trust-audit-v37-v43",
          "aliases": [
            "autonomous-driving-methods-analysis-and-trust-audit-v37-v43"
          ],
          "title": "Adaptive Execution Methods Analysis and Trust Audit (v37-v43)",
          "title_text": "Adaptive Execution Methods Analysis and Trust Audit (v37-v43)",
          "blocks": [
            {
              "type": "paragraph",
              "md": "All `1-Day` adaptive methods were fitted on **`2023-01-30` alone** (`Manifest $0.10 · Exch-AsOf`, `1 s` / `3 s` memory). Full `27`-row audit: [`docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md) · [`autodrive_v39_v43_audited_summary.json`](https://github.com/daniil-777/tradingOlivie/blob/main/benchmarks/results/autodrive_v39_v43_audited_summary.json)."
            },
            {
              "type": "subheading",
              "id": "architecture-ladder-capacity--uncertainty-l26-2023-02-012025-03-01",
              "title": "Architecture Ladder, Capacity & Uncertainty (`L26`, `2023-02-01..2025-03-01`)",
              "title_text": "Architecture Ladder, Capacity & Uncertainty (L26, 2023-02-01..2025-03-01)"
            },
            {
              "type": "paragraph",
              "md": "| Tier / Method | Visualization&nbsp;of&nbsp;the&nbsp;method | Components & Runtime Footprint | `L26 1s` `Sum4` (`HF2`) | `L26 3s` `Sum4` | `Cap25 1s` Base (Pooled Share) | Paired vs Matched Champion (`1s` 90% CI) | Period Decay (`2023` / `24-01..07` / `24-08..25-03`) | | :--- | :---: | :--- | --: | --: | --: | :-: | :-: | | [**Published 1-Day Champion**](./book.html?method=published_champion_recorded_tick#ref9) | [![Nine fitted forecasting families feed the published reference blend](./static/method_icons/ref9.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#ref9)<br>[Diagram](./static/media/method-atlas/en/ref9.svg) | `9` fam, hand-set weights, frozen line cal | `+17.4664` (`+3.0638`) | `+15.3201` | `+1.7149` (`48.5%`) | Reference | `+14.18` / `+2.96` / `+0.32` | | [**`tree_lin` (`v38`)**](./book.html?method=tree_lin_v38#tree) | [![Time-block-bagged boosted trees use linear forecasts inside leaves](./static/method_icons/tree.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#tree)<br>[Diagram](./static/media/method-atlas/en/tree.svg) | `Z2BaggedTreeModel`, **zero NN** | `+14.0376` (`+1.6450`) | `+13.1027` | **`+4.3560`** (`52.4%`) | `-3.43` `[-10.07 .. +3.15]` (**level**) | `+13.45` / `+1.71` / `-1.13` | | [**Champion + `tree_lin` (`v38`)**](./book.html?method=champion_plus_tree_lin_v38#ref-tree) | [![Combine calibrated reference and tree scores at three to one](./static/method_icons/ref-tree.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#ref-tree)<br>[Diagram](./static/media/method-atlas/en/ref-tree.svg) | 9-fam champion + bagged trees | `+18.6489` (`+4.4561`) | `+17.2973` | `+3.4223` (`47.4%`) | `+1.18` `[-2.14 .. +4.55]` (**level**) | `+16.17` / `+2.36` / `+0.11` | | [**Adaptive Execution `S`** *(Research)*](./book.html?method=autodrive_s_v40#s) | [![A distilled ridge forecast passes through frozen linear calibration](./static/method_icons/s.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#s)<br>[Diagram](./static/media/method-atlas/en/s.svg) | Distilled linear, frozen cal · `30 KB`, `0.02 ms` | `+7.3430` (`+0.1612`) | `+6.3526` | `+2.6914` (`32.6%`) | `-10.12` | `+5.84` / `+1.37` / `+0.14` | | [**Adaptive Execution `M`** *(Research)*](./book.html?method=autodrive_m_v40#m) | [![Distilled ridge and tree forecasts meet at a causal calibration map](./static/method_icons/m.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#m)<br>[Diagram](./static/media/method-atlas/en/m.svg) | Distilled linear + trees + `moc`, **zero NN** · `2.2 MB`, `0.67 ms` | `+17.9903` (`+3.3181`) | `+15.9667` | **`+3.9148`** (`43.6%`) | `+0.52` `[-5.74 .. +7.30]` (**level**) | `+14.36` / `+4.23` / `-0.59` | | [**Adaptive Execution `L`** *(Shipped)*](./book.html?method=autodrive_l_v40#l) | [![Ten forecasts feed a causal step curve and a fixed trading margin](./static/method_icons/l.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#l)<br>[Diagram](./static/media/method-atlas/en/l.svg) | `equal10` + causal `moc` (`+0.5 bp`) · `42 MB`, `2.07 ms` | `+20.4112` (`+4.6010`) | `+17.8730` | `+2.1283` (`53.8%`) | `+2.94` `[-1.72 .. +7.67]` (**level**) | `+15.93` / `+4.44` / `+0.04` | | [**Adaptive Execution `XL`** *(Incumbent)*](./book.html?method=autodrive_xl_v40#xl) | [![Five paper margin policies compete and the leading policy trades](./static/method_icons/xl.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#xl)<br>[Diagram](./static/media/method-atlas/en/xl.svg) | `L` + 5-copy paper `FTL` supervisor · `42 MB`, `2.17 ms` | **`+21.6724`** (`+5.8857`) | **`+20.2434`** | `+2.7112` (`56.3%`) | **`+4.21` `[-1.26 .. +9.48]` (level)** | `+16.75` / `+3.78` / `+1.14` | | [**`Selector v2` Online** *(Shipped)*](./book.html?method=selector_v2_scenario_online_v41#selector-online) | [![Selected family forecasts feed a fee-aware online calibration curve](./static/method_icons/selector-online.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#selector-online)<br>[Diagram](./static/media/method-atlas/en/selector-online.svg) | MCS + Paired-EB + tail-preserving causal `moc` | **`+21.3376`** (`+5.6177`) | **`+18.8993`** | `+2.5145` (`55.2%`) | **`+3.87` `[-0.16 .. +7.95]` (level)** | `+16.49` / `+3.98` / `+0.86` | | [**`Selector v2` Static** *(Shipped)*](./book.html?method=selector_v2_static_v41#selector-static) | [![Screen candidate families and freeze the selected forecast weights](./static/method_icons/selector-static.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#selector-static)<br>[Diagram](./static/media/method-atlas/en/selector-static.svg) | MCS + Paired-EB, `100%` frozen post-fit (`02-01 +1.9140`) | `+16.9571` (`+2.5169`) | `+15.2654` | `+2.1961` (`48.4%`) | `-0.51` `[-3.09 .. +2.10]` (**level**) | `+13.91` / `+3.09` / `-0.04` | | [**`shadow_lowcharge`** *(Stage-2)*](./book.html?method=shadow_lowcharge_v40#lowcharge) | [![Family disagreement adds a trading hurdle in low-fee accounts](./static/method_icons/lowcharge.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#lowcharge)<br>[Diagram](./static/media/method-atlas/en/lowcharge.svg) | `XL` lower disagreement charge · `9/26` losing | `+22.2219` (`+5.8857`) | `+20.0905` | `+2.9686` (`50.3%`) | `+4.76` `[-1.02 .. +10.48]` (**level**) | `+17.00` / `+4.16` / `+1.06` | | [**`tstus4`** *(v41 Reporting Row)*](./book.html?method=tstus4_distilled_v41#stu4) | [![Four neural students imitate teacher forecasts and average their outputs](./static/method_icons/stu4.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#stu4)<br>[Diagram](./static/media/method-atlas/en/stu4.svg) | 4 teacher-distilled students + teacher `moc` (`02-01 -0.0730`) | `+23.2069` (`+6.2340`) | — | — (`53.9%`) | vs `XL`: `+1.53` `[-4.14 .. +6.58]` (**level**) | `+16.88` / `+5.22` / `+1.10` | | [**`V43-A`** *(Honest Exit Archive)*](./book.html?method=v43_a_honest_exit#v43a) | [![Three Huber reweighting passes limit extreme family forecasts](./static/method_icons/v43a.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v43a)<br>[Diagram](./static/media/method-atlas/en/v43a.svg) | 3-step IRLS Huber + `XL` `moc` + FTL + `H1a` · `8/26` losing | `+21.6272` (`+6.5923`) | `+20.5758` | `+1.6740` (`53.3%`) | vs `XL`: `-0.05` `[-2.80 .. +2.50]` (**level**, WRC `p=1.00`) | `+16.42` / `+5.05` / `+0.16` |"
            },
            {
              "type": "list",
              "ordered": false,
              "items": [
                "**Honest Limits**: 1. **Power**: Both `XL` (`+4.21 [-1.26 .. +9.48]`, `15/26` ahead, WRC `p = 0.089`) and `Selector v2` Online (`+3.87 [-0.16 .. +7.95]`, `17/26` ahead, WRC `p = 0.0812`) are **level (not distinguishable)** vs the matched champion (`+17.4664`). 2. **2025 Blind Read (`9` Days, `$0.10` Tick)**: Frozen `XL` scored **`-1.140 BTC`** (`6/9` losing, 90% CI `[-2.33 .. +0.05]`, Wilcoxon `p = 0.164`) — **no evidence of an edge in the `$0.10`-tick market**. Seven reserve days (`2026-01..07`) remain unread. 3. **Capacity & Negative Controls**: Under a `25%` participation cap, `XL` (`+2.7112`) and `Selector v2` Online (`+2.5145`) trail neural-free `tree_lin` (`+4.3560`) and Tier `M` (`+3.9148`). Non-promoted controls (`shadow_ftl_fasthf` failed `N18`, `tstus4`/`tstuXL` reporting-only, `ProbNet M`, `84% Prob Gate`, `T2+XL`, `Fusion Fork F`, `V43-P`) did not replace `XL`.",
                "**Execution Audits**: Live `AutodrivePipeline` on raw `2023-02-01` matched `10/10` frozen `v40` files byte-for-byte (`57,508` fills, `0` violations, max PnL diff `1.015e-12 BTC`, `6/6` damaged copies caught); `222,572` `v40` + `220,452` `v43` fills + `24` raw-tape causal truncation cuts all passed with `0` violations."
              ]
            }
          ]
        },
        {
          "id": "historical-benchmarks-and-strategy-charts",
          "aliases": [
            "certified-out-of-sample-results--strategy-charts"
          ],
          "title": "Historical benchmarks and strategy charts",
          "title_text": "Historical benchmarks and strategy charts",
          "blocks": [
            {
              "type": "paragraph",
              "md": "All presets were fitted on **`Vault-1 <= 2023-01-30`** and audited under 3-clock exchange simulation (`±$1M`/venue, `[0, 0]` flat EOD, 50-digit `Decimal`). Promoted `Vault-1 D12` rankings (`Rung 4/5` `+45.8602` ahead of `Multi-Day MM96 + Homog DE + DP` `+45.4369`) are disclosed separately from retrospective `Unseen-26` (`Manifest $0.10 + Exch-AsOf` main cells; fixed-`$0.50` in parentheses):"
            },
            {
              "type": "table",
              "headers": [
                "Archived strategy (Olivie v2.2, one policy per row)",
                "Visualization&nbsp;of&nbsp;the&nbsp;method",
                "Regime (`<= 2023-01-30`)",
                "**2-Day Base (BTC)**",
                "`01-30` 4-Scen¹",
                "`02-01` 4-Scen",
                "**2-Day 4-Scen**",
                "**`Vault-1 D12` `1s` / `3s` 4-Scen**",
                "**`U26` Base `1s` (BTC)** *(Main / Fixed `$0.50`)*",
                "**`Unseen-26` `1s` / `3s` 4-Scen** *(Main / Fixed `$0.50`)*",
                "`t` / `μ/σ` / `Scaled √365`² (`Wins`)"
              ],
              "alignments": [
                "left",
                "center",
                "left",
                "right",
                "right",
                "right",
                "right",
                "center",
                "center",
                "center",
                "center"
              ],
              "rows": [
                [
                  "[**`1-Day LOB + Homog DE + Zero-Gate FiLM News`** (`N6` SV, Regen.)](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_SV#n6-sv)",
                  "[![Modulate the book forecast with pooled news, then trade on BitMEX](./static/method_icons/n6-sv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-sv)<br>[Diagram](./static/media/method-atlas/en/n6-sv.svg)",
                  "`oneday_multimodal` (`01-30`)",
                  "**`+4.3298`**",
                  "**`+7.7127`**",
                  "**`+2.3658`**",
                  "**`+10.0785`**",
                  "`+28.2435` / `+26.6663`",
                  "`+9.3644` *(`+9.4137`)*",
                  "**`+17.1667` / `+15.7167`** *(`+17.5410` / `+16.1210`)*",
                  "`2.76` / `0.54` / `10.34` (`16/26`)"
                ],
                [
                  "[**`1-Day LOB + Homog DE + Zero-Gate FiLM News`** (`N6` DV, Regen.)](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_DV#n6-dv)",
                  "[![Modulate the book forecast with pooled news, then trade on two venues](./static/method_icons/n6-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-dv)<br>[Diagram](./static/media/method-atlas/en/n6-dv.svg)",
                  "`oneday_multimodal` (`BM + Der`)",
                  "`+2.8704`",
                  "`+7.0772`",
                  "`+1.5418`",
                  "`+8.6191`",
                  "`+27.6080` / `+26.0907`",
                  "`+13.4110` *(`+11.2611`)*",
                  "**`+21.2133` / `+19.5693`** *(`+19.3883` / `+17.7683`)*",
                  "`2.55` / `0.50` / `9.57` (`16/26`)"
                ],
                [
                  "[**`1-Day LOB + Homog DE`** (SV, Market-Only)](./book.html?method=TrackA_1Day_LOB_HomogDE_SV#book-homog)",
                  "[![Add two scale-homogeneous physics models to the book ensemble](./static/method_icons/book-homog.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#book-homog)<br>[Diagram](./static/media/method-atlas/en/book-homog.svg)",
                  "`oneday` (`01-30` ONLY)",
                  "`+3.6176`",
                  "`+6.8153`",
                  "**`+1.8617`**",
                  "`+8.6770`",
                  "`+30.6596` / `+29.1075`",
                  "`+9.8021` *(Fixed)*",
                  "`+17.1997` / `+15.1595` *(Fixed)*",
                  "`2.61` / `0.51` / `9.77` (`14/26`)"
                ],
                [
                  "[**`1-Day LOB + DE`** (`Rung 1` SV, Market-Only)](./book.html?method=Rung1_1Day_LOB_SingleVenue#rung1)",
                  "[![Combine seven book forecasts and execute on BitMEX](./static/method_icons/rung1.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rung1)<br>[Diagram](./static/media/method-atlas/en/rung1.svg)",
                  "`oneday` (`01-30` ONLY)",
                  "`+3.7081`",
                  "`+7.0603`",
                  "`+1.2440`",
                  "`+8.3044`",
                  "`+33.6428` / `+31.4653`",
                  "`+9.5768` *(Fixed)*",
                  "`+16.8771` / `+14.9541` *(Fixed)*",
                  "`2.67` / `0.52` / `10.00` (`16/26`)"
                ],
                [
                  "[**Adaptive Execution XL** (`equal10 + moc + 5-copy FTL`, *1-Day Incumbent*)](./book.html?method=autodrive_xl_v40#xl)",
                  "[![Five paper margin policies compete and the leading policy trades](./static/method_icons/xl.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#xl)<br>[Diagram](./static/media/method-atlas/en/xl.svg)",
                  "`oneday_autodrive` (`01-30` ONLY)",
                  "`+3.7304`",
                  "`+4.9725`",
                  "**`+2.3631`**",
                  "`+7.3356`",
                  "*(Design pairs only)*",
                  "`+10.2863` *(Main)*",
                  "**`+21.6724` / `+20.2434`** *(Main)*",
                  "`2.81` / `0.55` / `10.51` (`16/26`)"
                ],
                [
                  "[**`AdaptiveMethodSelector v2` Online** (`scenario_online`, *Shipped*)](./book.html?method=selector_v2_scenario_online_v41#selector-online)",
                  "[![Selected family forecasts feed a fee-aware online calibration curve](./static/method_icons/selector-online.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#selector-online)<br>[Diagram](./static/media/method-atlas/en/selector-online.svg)",
                  "`oneday_selection` (`01-30` ONLY)",
                  "`+3.2016`",
                  "`+5.7255`",
                  "**`+2.2732`**",
                  "`+7.9987`",
                  "*(Design pairs only)*",
                  "`+10.6650` *(Main)*",
                  "**`+21.3376` / `+18.8993`** *(Main)*",
                  "`2.83` / `0.56` / `10.62` (`17/26`)"
                ],
                [
                  "[**`shadow_lowcharge`** (`XL` lower-charge FTL, *Stage-2*)](./book.html?method=shadow_lowcharge_v40#lowcharge)",
                  "[![Family disagreement adds a trading hurdle in low-fee accounts](./static/method_icons/lowcharge.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#lowcharge)<br>[Diagram](./static/media/method-atlas/en/lowcharge.svg)",
                  "`oneday_autodrive` (`01-30` ONLY)",
                  "`+3.6236`",
                  "`+5.3380`",
                  "`+1.7516`",
                  "`+7.0897`",
                  "*(Design pairs only)*",
                  "`+11.2501` *(Main)*",
                  "`+22.2219` / `+20.0905` *(Main)*",
                  "`2.79` / `0.55` / `10.44` (`17/26`)"
                ],
                [
                  "[**Adaptive Execution L** (`equal10 + causal moc`, No Supervisor)](./book.html?method=autodrive_l_v40#l)",
                  "[![Ten forecasts feed a causal step curve and a fixed trading margin](./static/method_icons/l.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#l)<br>[Diagram](./static/media/method-atlas/en/l.svg)",
                  "`oneday_autodrive` (`01-30` ONLY)",
                  "`+3.2806`",
                  "`+4.9110`",
                  "`+1.1757`",
                  "`+6.0868`",
                  "*(Design pairs only)*",
                  "`+10.5373` *(Main)*",
                  "`+20.4112` / `+17.8730` *(Main)*",
                  "`2.62` / `0.51` / `9.81` (`16/26`)"
                ],
                [
                  "[**`Champion + tree_lin`** (`Z2BaggedTreeModel`, `v38` Champion)](./book.html?method=champion_plus_tree_lin_v38#ref-tree)",
                  "[![Combine calibrated reference and tree scores at three to one](./static/method_icons/ref-tree.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#ref-tree)<br>[Diagram](./static/media/method-atlas/en/ref-tree.svg)",
                  "`oneday_trees` (`01-30` ONLY)",
                  "`+3.5615`",
                  "`+6.3313`",
                  "**`+2.4872`**",
                  "`+8.8185`",
                  "*(Design pairs only)*",
                  "`+10.8761` *(Main)*",
                  "`+18.6489` / `+17.2973` *(Main)*",
                  "`2.78` / `0.54` / `10.40` (`16/26`)"
                ],
                [
                  "[**Adaptive Execution M** (Distilled Linear + Trees + `moc`, No NN)](./book.html?method=autodrive_m_v40#m)",
                  "[![Distilled ridge and tree forecasts meet at a causal calibration map](./static/method_icons/m.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#m)<br>[Diagram](./static/media/method-atlas/en/m.svg)",
                  "`oneday_autodrive` (`01-30` ONLY)",
                  "`+3.8576`",
                  "`+8.2311`",
                  "`+1.3668`",
                  "`+9.5979`",
                  "*(Design pairs only)*",
                  "`+9.7397` *(Main)*",
                  "`+17.9903` / `+15.9667` *(Main)*",
                  "`2.25` / `0.44` / `8.42` (`15/26`)"
                ],
                [
                  "[**`V43-A`** (3-Step IRLS Huber + `moc` + FTL + `H1a`, *Honest Exit*)](./book.html?method=v43_a_honest_exit#v43a)",
                  "[![Three Huber reweighting passes limit extreme family forecasts](./static/method_icons/v43a.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v43a)<br>[Diagram](./static/media/method-atlas/en/v43a.svg)",
                  "`oneday_research` (`01-30` ONLY)",
                  "`+3.5390`",
                  "`+5.1775`",
                  "`+2.1467`",
                  "`+7.3243`",
                  "*(Design pairs only)*",
                  "`+9.5777` *(Main)*",
                  "`+21.6272` / `+20.5758` *(Main)*",
                  "`2.85` / `0.56` / `10.66` (`18/26`)"
                ],
                [
                  "[**`Multi-Day LOB9 + Homog DE-4`** (SV, Market-Only)](./book.html?method=MultiDay_LOB9_Plus_HomogDE4_SV#lob9-de4)",
                  "[![Combine nine market models with four homogeneous DE models](./static/method_icons/lob9-de4.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#lob9-de4)<br>[Diagram](./static/media/method-atlas/en/lob9-de4.svg)",
                  "`multiday_lob` (No News)",
                  "`+3.5283`",
                  "`+5.9621`",
                  "`-0.2529`",
                  "`+5.7092`",
                  "**`+46.8283`** / `+44.7457`",
                  "**`+18.3958`*** *(`+13.4012`)*",
                  "**`+29.9088`*** *(`+24.5156` / `+22.4210`)*",
                  "`3.18` / `0.62` / `11.91` (`19/26`)"
                ],
                [
                  "[**`Multi-Day + 10-Dom MM96 + DP + Mood`** (`Rung 4` SV, *D12 Promoted*)](./book.html?method=Rung4_MultiDay_Multimodal_MM96_DP_Mood_SingleVenue#rung4)",
                  "[![Use ten news domains and market regime to control one venue](./static/method_icons/rung4.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rung4)<br>[Diagram](./static/media/method-atlas/en/rung4.svg)",
                  "`multimodal_news` (`MM96 + DP`)",
                  "`+3.2436`",
                  "`+6.5182`",
                  "`+0.5249`",
                  "`+7.0431`",
                  "**`+45.8602`** / **`+45.3600`**",
                  "`+12.8526` *(Fixed)*",
                  "`+22.6894` / `+20.6042` *(Fixed)*",
                  "`3.23` / `0.63` / `12.09` (`19/26`)"
                ],
                [
                  "[**`Multi-Day + 10-Dom MM96 + DP + Dual-Venue`** (`Rung 5`, *D12 Promoted*)](./book.html?method=Rung5_MultiDay_Multimodal_MM96_DP_Mood_DualVenue#rung5)",
                  "[![Use ten news domains and market regime to control two venues](./static/method_icons/rung5.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rung5)<br>[Diagram](./static/media/method-atlas/en/rung5.svg)",
                  "`multimodal_news` (`BM + Der`)",
                  "`+2.5667`",
                  "`+6.3996`",
                  "`-0.0334`",
                  "`+6.3663`",
                  "**`+45.8602`** / **`+45.3600`**",
                  "`+14.3979` *(Fixed)*",
                  "`+24.2347` / `+22.1069` *(Fixed)*",
                  "`2.82` / `0.55` / `10.56` (`17/26`)"
                ],
                [
                  "[**`Multi-Day MM96 + Homog DE + Bellman DP`** (SV, *Retro. U26*)](./book.html?method=MultiDay_MM96_HomogDE_DP_SV#mm96-de-sv)",
                  "[![Use MM96 and DE forecasts with patient timeout exits on BitMEX](./static/method_icons/mm96-de-sv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#mm96-de-sv)<br>[Diagram](./static/media/method-atlas/en/mm96-de-sv.svg)",
                  "`multimodal_news` (`Homog DE`)",
                  "`+3.5097`",
                  "`+6.2364`",
                  "**`+1.2372`**",
                  "**`+7.4736`**",
                  "`+45.4369` / `+43.2439`",
                  "`+13.3467` *(Fixed)*",
                  "`+24.6411` / `+22.6426` *(Fixed)*",
                  "`3.28` / `0.64` / `12.30` (`19/26`)"
                ],
                [
                  "[**`Multi-Day MM96 + Homog DE + Bellman DP`** (DV, *Retro. U26*)³](./book.html?method=MultiDay_MM96_HomogDE_DP_DV#mm96-de-dv)",
                  "[![Use MM96 and DE forecasts with patient timeout exits on two venues](./static/method_icons/mm96-de-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#mm96-de-dv)<br>[Diagram](./static/media/method-atlas/en/mm96-de-dv.svg)",
                  "`multimodal_news` (`BM + Der`)",
                  "`+3.1409`",
                  "`+6.3296`",
                  "`+0.7752`",
                  "`+7.1048`",
                  "`+45.4369` / `+43.2439`",
                  "**`+18.2766`** *(`+16.0066`)*",
                  "**`+30.1176` / `+27.9174`** *(`+27.3010` / `+25.3462`)*",
                  "**`3.47` / `0.68` / `12.99` (`20/26`)**"
                ]
              ],
              "is_executive": false,
              "filterable": true
            },
            {
              "type": "paragraph",
              "md": "*¹ `2023-01-30` is 6-block purged dev (`1-Day`) / pre-`2023-01-01` (`Multi-Day`). ² `μ/σ = t/√26`; `Scaled √365 = (mean/std)×√365` (not a daily Sharpe). ³ Main `Unseen-26` cells report `Manifest $0.10 + Exch-AsOf` (legacy fixed-`$0.50` in parentheses); `*` marks Pure-LOB `Homog DE-4` DV (`+18.3958` base / `+29.9088` Sum4).*"
            },
            {
              "type": "subheading",
              "id": "higher-fees-00175-bitmex--00500-deribit--4-scenario-breakdown",
              "title": "Higher-Fees (0.0175% BitMEX / 0.0500% Deribit) & 4-Scenario Breakdown",
              "title_text": "Higher-Fees (0.0175% BitMEX / 0.0500% Deribit) & 4-Scenario Breakdown"
            },
            {
              "type": "paragraph",
              "md": "Top higher-fee systems (`HF2 = higher_fees + combined_stress`, 26-system fixed-`$0.50` ledger; full table in [`HIGHER_FEES_AND_SCENARIO_BREAKDOWN.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/HIGHER_FEES_AND_SCENARIO_BREAKDOWN.md) & `to.leaderboard(\"higher_fees\")`):"
            },
            {
              "type": "table",
              "headers": [
                "Full-26 Rank",
                "Archived strategy (Single Policy per Row)",
                "Visualization&nbsp;of&nbsp;the&nbsp;method",
                "Regime",
                "`01-30` `hf / comb` (BTC)",
                "`02-01` `hf / comb` (BTC)",
                "`Vault-1 D12` `hf / comb` (`HF2`)",
                "`Unseen-26` `1s` `base / hf / ld / comb` (BTC)",
                "**`Unseen-26` `HF2` `1s` / `3s`**",
                "**`38d` `HF2` / `4-Scen`**"
              ],
              "alignments": [
                "center",
                "left",
                "center",
                "left",
                "center",
                "center",
                "center",
                "center",
                "center",
                "center"
              ],
              "rows": [
                [
                  "`#1`",
                  "[**Multi-Day ResAttnHomog MM + DP (DV)**](./book.html?method=MultiDay_ResAttnHomogMM_DV#resattn-multi-dv)",
                  "[![Attend to news tokens with a multi-day fit, then route to two venues](./static/method_icons/resattn-multi-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#resattn-multi-dv)<br>[Diagram](./static/media/method-atlas/en/resattn-multi-dv.svg)",
                  "`multimodal_news`",
                  "`+0.832 / +0.265`",
                  "`-0.242 / -0.482`",
                  "`+6.774 / +5.183` (**`+11.956`**)",
                  "`+13.63 / +3.41 / +5.80 / +1.82`",
                  "**`+5.2211`** / **`+5.3533`**",
                  "**`+17.177`** / `+70.22`"
                ],
                [
                  "`#3`",
                  "[**Multi-Day LOB9 + Homog DE-4 (SV)**](./book.html?method=MultiDay_LOB9_Plus_HomogDE4_SV#lob9-de4)",
                  "[![Combine nine market models with four homogeneous DE models](./static/method_icons/lob9-de4.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#lob9-de4)<br>[Diagram](./static/media/method-atlas/en/lob9-de4.svg)",
                  "`multiday_lob`",
                  "`+0.762 / +0.261`",
                  "`-0.215 / -0.600`",
                  "`+6.584 / +5.877` (**`+12.460`**)",
                  "`+13.40 / +3.36 / +6.03 / +1.73`",
                  "**`+5.0894`** / `+5.2021`",
                  "**`+17.550`** / `+71.34`"
                ],
                [
                  "`#4`",
                  "[**Multi-Day MM96 + Homog DE + Bellman DP (DV)**](./book.html?method=MultiDay_MM96_HomogDE_DP_DV#mm96-de-dv)",
                  "[![Use MM96 and DE forecasts with patient timeout exits on two venues](./static/method_icons/mm96-de-dv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#mm96-de-dv)<br>[Diagram](./static/media/method-atlas/en/mm96-de-dv.svg)",
                  "`multimodal_news`",
                  "`+0.881 / +0.270`",
                  "`+0.143 / +0.175`",
                  "`+6.911 / +3.548` (`+10.460`)",
                  "`+16.01 / +3.08 / +6.23 / +1.99`",
                  "**`+5.0673`** / `+5.2392`",
                  "`+15.527` / **`+72.74`**"
                ],
                [
                  "`#7`",
                  "[**1-Day LOB + Homog DE + Zero-Gate FiLM News (N6 SV)**](./book.html?method=OneDay_LOB_HomogDE_ResAttnNews_SV#n6-sv)",
                  "[![Modulate the book forecast with pooled news, then trade on BitMEX](./static/method_icons/n6-sv.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#n6-sv)<br>[Diagram](./static/media/method-atlas/en/n6-sv.svg)",
                  "`oneday_multimodal`",
                  "`+1.245 / +0.792`",
                  "**`+0.752 / +0.447`**",
                  "`+1.030 / +2.685` (`+3.715`)",
                  "`+9.41 / +4.09 / +3.56 / +0.48`",
                  "**`+4.5699`** / `+4.5360`",
                  "`+8.285` / `+45.78`"
                ],
                [
                  "`#9`",
                  "[**Multi-Day 10-Dom MM96 + DP + Mood (Rung 5 DV)**](./book.html?method=Rung5_MultiDay_Multimodal_MM96_DP_Mood_DualVenue#rung5)",
                  "[![Use ten news domains and market regime to control two venues](./static/method_icons/rung5.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#rung5)<br>[Diagram](./static/media/method-atlas/en/rung5.svg)",
                  "`multimodal_news`",
                  "`+0.946 / +0.472`",
                  "`-0.102 / -0.074`",
                  "**`+6.968 / +3.994`** (`+10.962`)",
                  "`+14.40 / +3.22 / +5.69 / +0.92`",
                  "**`+4.1448`** / `+4.1793`",
                  "`+15.107` / `+70.09`"
                ],
                [
                  "`#14`",
                  "[**1-Day LOB + Homog DE (SV)**](./book.html?method=TrackA_1Day_LOB_HomogDE_SV#book-homog)",
                  "[![Add two scale-homogeneous physics models to the book ensemble](./static/method_icons/book-homog.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#book-homog)<br>[Diagram](./static/media/method-atlas/en/book-homog.svg)",
                  "`oneday`",
                  "`+1.196 / +0.771`",
                  "`+0.185 / +0.579`",
                  "`+2.617 / +1.685` (`+4.302`)",
                  "`+9.80 / +3.12 / +4.52 / -0.24`",
                  "`+2.8816` / `+3.2507`",
                  "`+7.184` / `+47.86`"
                ]
              ],
              "is_executive": false,
              "filterable": true
            },
            {
              "type": "paragraph",
              "md": "*Recorded-tick (`Manifest $0.10 · Exch-AsOf`) `1-Day` adaptive execution higher-fee comparison (`L26`, `2023-02-01..2025-03-01`; `D12` not scored for `v39`–`v43`; see [`docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md)):*"
            },
            {
              "type": "table",
              "headers": [
                "Recorded-Tick `1-Day` Method (`01-30` Only)",
                "Visualization&nbsp;of&nbsp;the&nbsp;method",
                "Campaign",
                "`01-30` `hf / comb` (BTC)",
                "`02-01` `hf / comb` (BTC)",
                "`L26` `1s` `base / hf / ld / comb` (BTC)",
                "**`L26` `HF2` `1s` / `3s`**",
                "`L26` `Sum4` `1s` / `3s`"
              ],
              "alignments": [
                "left",
                "center",
                "center",
                "center",
                "center",
                "center",
                "center",
                "center"
              ],
              "rows": [
                [
                  "[**`tstuXL`** *(Single `357k` Distilled Student, Reporting)*](./book.html?method=tstu_xl_distilled_v41#stu1)",
                  "[![One neural student imitates the ten-family teacher forecast](./static/method_icons/stu1.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#stu1)<br>[Diagram](./static/media/method-atlas/en/stu1.svg)",
                  "`v41`",
                  "*(Distilled on `01-30`)*",
                  "`-0.108 / +0.044`",
                  "`+10.53 / +4.25 / +5.20 / +2.70`",
                  "**`+6.9564`** / *(1s only)*",
                  "`+22.6961` / *(1s only)*"
                ],
                [
                  "[**`V43-A`** *(IRLS Huber + `moc` + FTL + `H1a`, Honest Exit)*](./book.html?method=v43_a_honest_exit#v43a)",
                  "[![Three Huber reweighting passes limit extreme family forecasts](./static/method_icons/v43a.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#v43a)<br>[Diagram](./static/media/method-atlas/en/v43a.svg)",
                  "`v43`",
                  "`+0.695 / +0.477`",
                  "`+0.952 / +0.435`",
                  "`+9.58 / +4.00 / +5.46 / +2.59`",
                  "**`+6.5923`** / **`+6.6028`**",
                  "`+21.6272` / `+20.5758`"
                ],
                [
                  "[**`tstus4`** *(4-Student Distilled Ensemble, Reporting)*](./book.html?method=tstus4_distilled_v41#stu4)",
                  "[![Four neural students imitate teacher forecasts and average their outputs](./static/method_icons/stu4.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#stu4)<br>[Diagram](./static/media/method-atlas/en/stu4.svg)",
                  "`v41`",
                  "*(Distilled on `01-30`)*",
                  "`-0.215 / -0.057`",
                  "`+11.23 / +3.62 / +5.75 / +2.61`",
                  "`+6.2340` / *(1s only)*",
                  "`+23.2069` / *(1s only)*"
                ],
                [
                  "[**Adaptive Execution XL** *(`equal10 + moc + 5-copy FTL`, Incumbent)*](./book.html?method=autodrive_xl_v40#xl)",
                  "[![Five paper margin policies compete and the leading policy trades](./static/method_icons/xl.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#xl)<br>[Diagram](./static/media/method-atlas/en/xl.svg)",
                  "`v40`",
                  "`+0.609 / +0.403`",
                  "`+0.674 / +0.642`",
                  "`+10.29 / +3.59 / +5.50 / +2.29`",
                  "**`+5.8857`** / **`+5.9032`**",
                  "**`+21.6724`** / `+20.2434`"
                ],
                [
                  "[**`shadow_lowcharge`** *(Lower-Charge FTL Variant, Stage-2)*](./book.html?method=shadow_lowcharge_v40#lowcharge)",
                  "[![Family disagreement adds a trading hurdle in low-fee accounts](./static/method_icons/lowcharge.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#lowcharge)<br>[Diagram](./static/media/method-atlas/en/lowcharge.svg)",
                  "`v40`",
                  "`+0.609 / +0.403`",
                  "`+0.674 / +0.642`",
                  "`+11.25 / +3.59 / +5.09 / +2.29`",
                  "`+5.8857` / `+5.9032`",
                  "`+22.2219` / `+20.0905`"
                ],
                [
                  "[**`AdaptiveMethodSelector v2` Online** *(`scenario_online`, Shipped)*](./book.html?method=selector_v2_scenario_online_v41#selector-online)",
                  "[![Selected family forecasts feed a fee-aware online calibration curve](./static/method_icons/selector-online.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#selector-online)<br>[Diagram](./static/media/method-atlas/en/selector-online.svg)",
                  "`v41`",
                  "`+1.182 / +0.717`",
                  "`+0.513 / +0.594`",
                  "`+10.66 / +3.67 / +5.05 / +1.94`",
                  "`+5.6177` / `+5.7029`",
                  "`+21.3376` / `+18.8993`"
                ],
                [
                  "[**Adaptive Execution L** *(`equal10 + causal moc`, No Supervisor)*](./book.html?method=autodrive_l_v40#l)",
                  "[![Ten forecasts feed a causal step curve and a fixed trading margin](./static/method_icons/l.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#l)<br>[Diagram](./static/media/method-atlas/en/l.svg)",
                  "`v40`",
                  "`+0.787 / -0.122`",
                  "`+0.128 / +0.227`",
                  "`+10.54 / +3.09 / +5.27 / +1.51`",
                  "`+4.6010` / `+4.8908`",
                  "`+20.4112` / `+17.8730`"
                ],
                [
                  "[**`Champion + tree_lin`** *(`Z2BaggedTreeModel`, `v38` Champion)*](./book.html?method=champion_plus_tree_lin_v38#ref-tree)",
                  "[![Combine calibrated reference and tree scores at three to one](./static/method_icons/ref-tree.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#ref-tree)<br>[Diagram](./static/media/method-atlas/en/ref-tree.svg)",
                  "`v38`",
                  "`+0.992 / +0.842`",
                  "`+0.422 / +0.979`",
                  "`+10.88 / +2.88 / +3.32 / +1.58`",
                  "`+4.4561` / `+4.7850`",
                  "`+18.6489` / `+17.2973`"
                ],
                [
                  "[**Published 1-Day Champion** *(9 fam, Matched Recorded-Tick Ref)*](./book.html?method=published_champion_recorded_tick#ref9)",
                  "[![Nine fitted forecasting families feed the published reference blend](./static/method_icons/ref9.svg)](https://github.com/daniil-777/tradingOlivie/blob/main/docs/METHOD_MINI_ARCHITECTURES.md#ref9)<br>[Diagram](./static/media/method-atlas/en/ref9.svg)",
                  "`v39` ref",
                  "`+1.196 / +0.771`",
                  "`+0.185 / +0.579`",
                  "`+10.01 / +3.05 / +4.39 / +0.02`",
                  "`+3.0638` / `+3.4189`",
                  "`+17.4664` / `+15.3201`"
                ]
              ],
              "is_executive": false,
              "filterable": true
            },
            {
              "type": "figure",
              "src": "./static/docs-figures/fig1a_session_pnl_and_position_20230130.png",
              "alt": "Final 1-Day Strategy Position Size (±$1.0M Cap, Flat EOD) & 4-Scenario BTC PnL on 2023-01-30",
              "caption": "Final 1-Day Strategy Position Size (±$1.0M Cap, Flat EOD) & 4-Scenario BTC PnL on 2023-01-30"
            },
            {
              "type": "figure",
              "src": "./static/docs-figures/fig1_session_pnl_and_position_20230201.png",
              "alt": "Final 1-Day Strategy Position Size (±$1.0M Cap, Flat EOD) & 4-Scenario BTC PnL on Unseen 2023-02-01",
              "caption": "Final 1-Day Strategy Position Size (±$1.0M Cap, Flat EOD) & 4-Scenario BTC PnL on Unseen 2023-02-01"
            },
            {
              "type": "figure",
              "src": "./static/docs-figures/fig4_unseen26_equity_and_regimes.png",
              "alt": "2-Year Unseen-26 Cumulative 4-Scenario Score Progression Across Regimes",
              "caption": "2-Year Unseen-26 Cumulative 4-Scenario Score Progression Across Regimes"
            }
          ]
        },
        {
          "id": "campaign-v6-4-track-single-shot-l26-summary",
          "aliases": [
            "higher-fees-breakdown"
          ],
          "title": "Campaign V6 4-Track Single-Shot `L26` Summary",
          "title_text": "Campaign V6 4-Track Single-Shot L26 Summary",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Locked single-shot `L26` confirmation (`read once on L26`, `n = 26` monthly sessions `2023-02-01..2025-03-01`, `6,164/6,164` `SimplexSafetyShieldAgent` `Decimal(50)` audits passing). Full tables & statistics: [`docs/AGENTIC_V6_RESEARCH_REPORT.md`](https://github.com/daniil-777/tradingOlivie/blob/main/docs/AGENTIC_V6_RESEARCH_REPORT.md)."
            },
            {
              "type": "table",
              "headers": [
                "Track & Candidate",
                "Scope & Provenance",
                "`L26 1s` `Sum4`",
                "`L26 3s` `Sum4`",
                "Audited Comparison & Safety"
              ],
              "alignments": [
                "left",
                "left",
                "right",
                "right",
                "left"
              ],
              "rows": [
                [
                  "Track 1 · `XL_REF` (Baseline)",
                  "`fitted on 2023-01-30 alone` (task-eligible)",
                  "`+21.6724`",
                  "`+20.2434`",
                  "Reference incumbent (`260/260` audits)"
                ],
                [
                  "Track 1 · `V4_ANCHOR`",
                  "`fitted on 2023-01-30 alone` (task-eligible)",
                  "`+23.6697`",
                  "`+20.4283`",
                  "`olivie_mesh_v4` anchor (`260/260` audits)"
                ],
                [
                  "Track 1 · **`AGENTIC_V6_TRACK1_PRIMARY`**",
                  "`fitted on 2023-01-30 alone` (task-eligible)",
                  "**`+23.0413`**",
                  "**`+20.7381`**",
                  "`+1.369` vs `XL_REF` / `-0.628` vs `V4` (not distinguishable); `-32.2%` BitMEX turnover"
                ],
                [
                  "Track 2 · **`T2_R2_SM_SLOPE25`** (Primary)",
                  "`data up to 2023-01-30, not task-eligible`",
                  "**`+24.1483`**",
                  "**`+22.0744`**",
                  "`+2.476` vs `XL_REF` (not distinguishable); `-23.1%` BitMEX turnover"
                ],
                [
                  "Track 2 · `T2_R2_ANYTIME_60` (Diagnostic)",
                  "`data up to 2023-01-30, not task-eligible`",
                  "`+26.3964`",
                  "`+24.6390`",
                  "Secondary VoI diagnostic; established `+3.229` vs V3 on `3 s`"
                ],
                [
                  "Track 3 · `T3_L26_AGENT_CURATED`",
                  "`fitted on 2023-01-30 + news, not task-eligible`",
                  "`+22.6047`",
                  "`+20.5307`",
                  "Established `+7.970` rescue vs naive all-news (`+14.6346`); no evidence of an edge vs LOB"
                ],
                [
                  "Track 4 · `T4_L26_AGENT_CURATED_EDGAR`",
                  "`data up to 2023-01-30 + news, not task-eligible`",
                  "`+23.7736`",
                  "`+22.1589`",
                  "Established `+4.217` rescue vs naive all-news (`+19.5564`); no evidence of an edge vs LOB"
                ]
              ],
              "is_executive": false,
              "filterable": true
            }
          ]
        },
        {
          "id": "license--commercial-rights",
          "aliases": [],
          "title": "License & Commercial Rights",
          "title_text": "License & Commercial Rights",
          "blocks": [
            {
              "type": "paragraph",
              "md": "Copyright (c) 2026 **Daniil Emtsev**. All rights reserved."
            },
            {
              "type": "paragraph",
              "md": "This repository, its source code, trained artifacts, notebooks, benchmarks, diagrams, and documentation are provided strictly under a **Proprietary Evaluation-Only & Non-Commercial License** — see [LICENSE](https://github.com/daniil-777/tradingOlivie/blob/main/LICENSE) for full legal terms and commercial licensing contact details. Permission is granted solely to inspect, execute, and benchmark the software for evaluation, academic review, or hiring assessment. Any commercial use, live trading deployment, redistribution, sublicensing, or derivative commercial product requires prior written authorization from the author."
            }
          ]
        }
      ]
    }
  ],
  "search_index": [
    {
      "kind": "guide",
      "view": "guides",
      "id": "1-installation",
      "chapter_id": "1-installation",
      "chapter_title": "1. Installation",
      "title": "1. Installation",
      "snippet": "Clone and install tradingOlivie (Python 3.11+; fast extra accelerates parsing raw recordings), then verify the package version, registered multi-agent topologies, and stdlib MCP 2…",
      "keywords": "1. Installation Clone and install tradingOlivie (Python 3.11+; fast extra accelerates parsing raw recordings), then verify the package version, registered multi-agent topologies, and stdlib MCP 2025-06-18 tools: git clone https://github.com/daniil-777/tradingOlivie.git\ncd tradingOlivie\npython3 -m venv .venv\nsource"
    },
    {
      "kind": "guide",
      "id": "load-the-original-text-recordings",
      "chapter_id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "chapter_title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "title": "Load the original text recordings",
      "snippet": "Copy the BitMEX training-file link from Market data and paste it at the prompt (or set OLIVIERAWTAPESDIR to the folder holding 20230130/ and 20230201/ and skip this block): The fo…",
      "keywords": "Load the original text recordings Copy the BitMEX training-file link from Market data and paste it at the prompt (or set OLIVIERAWTAPESDIR to the folder holding 20230130/ and 20230201/ and skip this block): printf 'Paste the BitMEX training-file URL and press Enter:\\n'\nread -r task_recording_url\nexport OLIVIE_RAW_S3_BASE_URL=\"${task_recording_url%/*}\"\nprintf 'Recording source configured.\\n' Paste the BitMEX training-file URL and press Enter:\nRecordin",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "predict-directly-from-the-published-checkpoint",
      "chapter_id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "chapter_title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "title": "Predict directly from the published checkpoint",
      "snippet": "The v2.6.0 release bundles a nine-family ensemble fitted on January 30, 2023; XL adds a tree family, online calibration, and a margin supervisor. Release weights · Full XL pipeline",
      "keywords": "Predict directly from the published checkpoint The v2.6.0 release bundles a nine-family ensemble fitted on January 30, 2023; XL adds a tree family, online calibration, and a margin supervisor. Release weights · Full XL pipeline Download and verify the published weights (37 MiB, once) Sign in to GitHub CLI with repo access, or place the release ZIP in olivie-weights/ first: import hashlib\nimport subprocess\nfrom pathlib import Path\nfrom zipfile import ZipFile\n\nrele",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "plot-pnl-on-one-day-2023-02-01",
      "chapter_id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "chapter_title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "title": "Plot PnL on One Day (2023-02-01)",
      "snippet": "Self-contained checkout plot (zero external tapes needed): intraday base curves (00:00–24:00 UTC) + audited 4-scenario & Sum4 bars (XLREF, V4 Anchor, V6 Track 1 Primary [fitted on…",
      "keywords": "Plot PnL on One Day (2023-02-01) Self-contained checkout plot (zero external tapes needed): intraday base curves (00:00–24:00 UTC) + audited 4-scenario & Sum4 bars (XLREF, V4 Anchor, V6 Track 1 Primary [fitted on 2023-01-30 alone], V6 Track 2 Primary [data up to 2023-01-30, not task-eligible]): import tradingOlivie\n\none_day = tradingOlivie.plot_one_day_pnl(\"olivie-output/one_day_pnl.png\", day=\"20230201\")\nprint(f\"Saved {one_day['output_path']}\")\nfor",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "plot-pnl-across-several-days-l26-26-sessions-2023-02-012025-03-01",
      "chapter_id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "chapter_title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "title": "Plot PnL Across Several Days (L26, 26 Sessions 2023-02-01..2025-03-01)",
      "snippet": "Cumulative L26 Sum4 curves (marking the 2024-08-01 $0.10 tick boundary) + per-session bars across top methods and diagnostic V6 Track 2 Anytime-60 (read once on L26, zero external…",
      "keywords": "Plot PnL Across Several Days (L26, 26 Sessions 2023-02-01..2025-03-01) Cumulative L26 Sum4 curves (marking the 2024-08-01 $0.10 tick boundary) + per-session bars across top methods and diagnostic V6 Track 2 Anytime-60 (read once on L26, zero external tapes needed): import tradingOlivie\n\nmultiday = tradingOlivie.plot_multiday_pnl(\"olivie-output/multiday_l26_pnl.png\")\nprint(f\"Saved {multiday['output_path']} ({multiday['n_days']} sessions: {multiday['start_day']}..{multiday['end_day']})\")",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "follow-the-same-model-across-26-recorded-sessions",
      "chapter_id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "chapter_title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "title": "Follow the same model across 26 recorded sessions",
      "snippet": "Adaptive Execution XL earned +10.286298 BTC after fees across 26 monthly sessions (2023-02-01..2025-03-01, base scenario; bundled dated results, February 1 also used in developmen…",
      "keywords": "Follow the same model across 26 recorded sessions Adaptive Execution XL earned +10.286298 BTC after fees across 26 monthly sessions (2023-02-01..2025-03-01, base scenario; bundled dated results, February 1 also used in development). Installation import tradingOlivie\n\nimage = \"olivie-output/xl-26-sessions.png\"\ntradingOlivie.plot_evaluation_pnl(\"autodrive_xl_v40\", scenario=\"base\", save_path=image)\nprint(f\"Saved {image}\") Saved olivie-output/xl-26-sessions.png",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "explore-the-seven-reference-methods",
      "chapter_id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "chapter_title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "title": "Explore the seven reference methods",
      "snippet": "Export a self-contained offline chart (hover, zoom, session intraday curves, scenario switcher) for the seven published reference methods: Cumulative base-account PnL of the seven…",
      "keywords": "Explore the seven reference methods Export a self-contained offline chart (hover, zoom, session intraday curves, scenario switcher) for the seven published reference methods: import tradingOlivie\n\nchart = tradingOlivie.write_pnl_explorer(\n    \"olivie-output/method-pnl.html\", scenario=\"base\", day=\"2023-02-01\",\n)\nprint(f\"Interactive chart: {chart}\") Interactive chart: olivie-output/method-pnl.html Cumulative base-account PnL of the seven reference method",
      "view": "guides"
    },
    {
      "kind": "guide",
      "view": "guides",
      "id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "chapter_id": "2-predict-with-the-best-pretrained-model--plot-pnl-one-day--several-days",
      "chapter_title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "title": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days)",
      "snippet": "Adaptive Execution XL earned +1.466350 BTC after fees on February 1, 2023, the highest base-account PnL among the seven published methods (fitted on January 30 alone; 5 ms latency…",
      "keywords": "2. Predict with the Best Pretrained Model & Plot PnL (One Day & Several Days) Adaptive Execution XL earned +1.466350 BTC after fees on February 1, 2023, the highest base-account PnL among the seven published methods (fitted on January 30 alone; 5 ms latency, 0.005% BitMEX fee). On L26 (read once on L26), V6 Adaptive Multi-Agent (adaptivestatemachinev6) recorded +23.041 / +20."
    },
    {
      "kind": "guide",
      "id": "fit-a-model-and-predict-a-test-day",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Fit a model and predict a test day",
      "snippet": "Fit ADI–Prony and Telegrapher on January 30, forecast February 1 taker edge (bp), and replay after fees. January 30 selection results Each curve follows one independent account th…",
      "keywords": "Fit a model and predict a test day Fit ADI–Prony and Telegrapher on January 30, forecast February 1 taker edge (bp), and replay after fees. January 30 selection results for kind, name in ((\"adi_prony\", \"ADI–Prony\"), (\"telegrapher_advection_pde\", \"Telegrapher\")):\n    torch.manual_seed(7)\n    config = tradingOlivie.AutoConfig.for_model(\n        kind, in_dim=train.in_dim, preset=train.preset, width=24, depth=1, dropout=0.0\n    )\n    model = tradingOlivie",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "select-fine-tune-and-predict-in-one-call",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Select, fine-tune and predict in one call",
      "snippet": "Select on the earlier January 30 partition, update the winner on its later partition, and predict February 1. The selector races four market architectures across four 450 s-purged…",
      "keywords": "Select, fine-tune and predict in one call Select on the earlier January 30 partition, update the winner on its later partition, and predict February 1. forecast = tradingOlivie.select_finetune_predict(fit_part, adapt, test)\nprint(\"Selected and fine-tuned:\", forecast.edge_bp.shape) Selected and fine-tuned: (4003, 2, 2, 6) The selector races four market architectures across four 450 s-purged expanding windows (smallest worst-window MSE wins); pass candidates t",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "work-with-multimodal-models--news-extract-news--most-valuable-links",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Work with Multimodal Models & News (Extract News & Most Valuable Links)",
      "snippet": "to.extractnews(...) enforces point-in-time receipt clocks (availtsns = max(published, receipt), excluding post-23:50 UTC articles), ranks the most valuable institutional links (Fe…",
      "keywords": "Work with Multimodal Models & News (Extract News & Most Valuable Links) to.extractnews(...) enforces point-in-time receipt clocks (availtsns = max(published, receipt), excluding post-23:50 UTC articles), ranks the most valuable institutional links (Federal Reserve, SEC, BLS, Reuters, CoinDesk, or custom sources=\"news.jsonl\" / fetchlive=True), and aligns them to order-book timestamps for multimodal LOB+News models. Across our historical audits, point-in-time news is strongest as a bounded",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "train-on-one-day-or-several-with-or-without-news",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Train on one day or several, with or without news",
      "snippet": "",
      "keywords": "Train on one day or several, with or without news Show complete one-day and multi-day training on CPU and GPU, with and without news Fits Kramers–Langevin (market) and zero-gated FiLM (with news) across CPU/GPU; optionally set OLIVIEEXTRAFITDAYS=20221201,20230101 (or OLIVIEHISTORYCACHE) for multi-day priors. Supply custom feeds at recordings/ /news.jsonl (title, availtsns); bundled ECB/FOMC headlines include a 1-minute processing delay. News records import json\nfrom",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "fine-tune-a-saved-model-on-one-day",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Fine-tune a saved model on one day",
      "snippet": "Reload the saved weights and update them on the later January 30 rows. A second directory keeps the starting checkpoint available.",
      "keywords": "Fine-tune a saved model on one day Reload the saved weights and update them on the later January 30 rows. A second directory keeps the starting checkpoint available. adapted = {}\nfor (device, name), prior in priors.items():\n    with_news = cases[name][2]\n    model = to.AutoModel.from_pretrained(prior, device=device)\n    fit(model, adapt_inputs[with_news], regime=\"oneday_multimodal\" if with_news else \"oneday\",\n        rate=0.0002, epochs=1)\n    path =",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "search-a-model-and-parameter-grid",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Search a model and parameter grid",
      "snippet": "Compare two families and two widths on fitpart across three 450 s-purged folds (reserving February 1): For a broader search, catalog=\"all26\" uses the registered family grids. Supp…",
      "keywords": "Search a model and parameter grid Compare two families and two widths on fitpart across three 450 s-purged folds (reserving February 1): from dataclasses import replace\nfrom tradingOlivie import (\n    AdaptiveMethodSelector, SelectorConfig, build_method_catalog, instantiate_candidate_model,\n)\nfrom tradingOlivie.researcher_test_solution import truncate_tapes_prefix\n\nfamilies = build_method_catalog((\"kramers_langevin_de\", \"homog_swiglu_mlp\"))\ngrid = tu",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "choose-a-fine-tuning-split-and-learning-rate",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Choose a fine-tuning split and learning rate",
      "snippet": "Compare trailing holdout and expanding windows (450 s embargo) on adapt, selecting the learning rate by row-weighted expanding-window MSE:",
      "keywords": "Choose a fine-tuning split and learning rate Compare trailing holdout and expanding windows (450 s embargo) on adapt, selecting the learning rate by row-weighted expanding-window MSE: from tradingOlivie import PurgedHoldoutSplit, PurgedWalkForwardSplit\n\nadapt_bundle = adapt\ntimes = adapt_bundle.timestamps_ns\nsplits = {\"holdout\": PurgedHoldoutSplit(val_fraction=0.25, embargo_s=450),\n          \"expanding\": PurgedWalkForwardSplit(n_splits=3, embargo_s=450)}\nrates",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "predict-one-day-and-evaluate-the-frozen-choices",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Predict one day and evaluate the frozen choices",
      "snippet": "Build February 1 labels for scoring (MSE against labels; replay net BTC across all four fee/latency accounts): Market and news examples use different architectures; compare the sa…",
      "keywords": "Predict one day and evaluate the frozen choices Build February 1 labels for scoring (MSE against labels; replay net BTC across all four fee/latency accounts): test_inputs = {False: to.MarketDataset([test]), True: dataset([test_tape], with_news=True, labels=False)}\ntest_sets = {flag: dataset([test_tape], with_news=flag) for flag in (False, True)}\n\ndef test_model(model, with_news):\n    forecast = model.predict(test_inputs[with_news])\n    metrics = model.evaluate(tes",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "compare-all-audited-methods-as-a-pandas-table",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "Compare All Audited Methods as a Pandas Table",
      "snippet": "Query all 101 audited experimental methods (oneday fitted on 2023-01-30 alone vs multiday data up to 2023-01-30, not task-eligible; news=False/True; venues=\"bitmex\"/\"dual\", zero e…",
      "keywords": "Compare All Audited Methods as a Pandas Table Query all 101 audited experimental methods (oneday fitted on 2023-01-30 alone vs multiday data up to 2023-01-30, not task-eligible; news=False/True; venues=\"bitmex\"/\"dual\", zero external tapes needed). Every unmeasured metric stays literal None (pass full=True for all columns or to.methodstable(method=\"v6track1primary\") for filtered rows): import tradingOlivie as to\n\nall_methods = to.methods_table()\ncols = [\"method\",",
      "view": "guides"
    },
    {
      "kind": "guide",
      "view": "guides",
      "id": "3-train--fine-tune-simply",
      "chapter_id": "3-train--fine-tune-simply",
      "chapter_title": "3. Train & Fine-Tune Simply",
      "title": "3. Train & Fine-Tune Simply",
      "snippet": "Train on January 30, 2023 and evaluate on February 1 (Python 3.12 CPU/MPS). Build labelled train, unlabelled test, and a 450 s-purged fitpart / adapt split: Run blocks in order or…",
      "keywords": "3. Train & Fine-Tune Simply Train on January 30, 2023 and evaluate on February 1 (Python 3.12 CPU/MPS). Build labelled train, unlabelled test, and a 450 s-purged fitpart / adapt split: torch.set_num_threads(1)\ntrain = tradingOlivie.MarketDataset.from_tapes(train_tape, include_labels=True, include_multimodal=False)[0]\ntest = tr"
    },
    {
      "kind": "guide",
      "id": "quick-start-v6-adaptive-multi-agent-desk",
      "chapter_id": "4-multi-agent-trading-team--post-agent-pnl-plots",
      "chapter_title": "4. Multi-Agent Trading Team & Post-Agent PnL Plots",
      "title": "Quick Start: V6 Adaptive Multi-Agent Desk",
      "snippet": "Run a self-contained V6 Adaptive Multi-Agent team right away (adaptivestatemachinev6, PIT withnewscurator, sandboxed MCP 2025-06-18 tools, Catoni consensus, SimplexSafetyShieldAge…",
      "keywords": "Quick Start: V6 Adaptive Multi-Agent Desk Run a self-contained V6 Adaptive Multi-Agent team right away (adaptivestatemachinev6, PIT withnewscurator, sandboxed MCP 2025-06-18 tools, Catoni consensus, SimplexSafetyShieldAgent, offline governance — zero external tapes needed): import tradingOlivie\nfrom tradingOlivie.agents import AgentTeam, ExecutionHarness, TradingAgent\n\nalpha = TradingAgent(name=\"alpha\", role=\"specialist\", model=\"olivie/ridge-langevin\")\narbit",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "run-a-multi-agent-team-on-the-recorded-session",
      "chapter_id": "4-multi-agent-trading-team--post-agent-pnl-plots",
      "chapter_title": "4. Multi-Agent Trading Team & Post-Agent PnL Plots",
      "title": "Run a Multi-Agent Team on the Recorded Session",
      "snippet": "tradingOlivie.agents assembles a declarative multi-agent desk: combine specialist alpha agents with Catoni consensus, delayed causal calibration, inventory control, a settlement s…",
      "keywords": "Run a Multi-Agent Team on the Recorded Session tradingOlivie.agents assembles a declarative multi-agent desk: combine specialist alpha agents with Catoni consensus, delayed causal calibration, inventory control, a settlement shield, and optional offline Ollama governance (model=\"ollama:qwen3:4b\" on riskarbiter, keeping live execution sub-millisecond): from tradingOlivie.agents import AgentTeam, AgentTool, ExecutionHarness, TradingAgent\n\nalpha = TradingAgent(",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "plot-pnl-after-running-agents-one-day--several-days",
      "chapter_id": "4-multi-agent-trading-team--post-agent-pnl-plots",
      "chapter_title": "4. Multi-Agent Trading Team & Post-Agent PnL Plots",
      "title": "Plot PnL After Running Agents (One Day & Several Days)",
      "snippet": "Plot audited single-day (2023-02-01) and 26-session (L26) PnL comparing V6 Track 1 Primary (fitted on 2023-01-30 alone), V6 Track 2 Primary & Anytime-60 (data up to 2023-01-30, no…",
      "keywords": "Plot PnL After Running Agents (One Day & Several Days) Plot audited single-day (2023-02-01) and 26-session (L26) PnL comparing V6 Track 1 Primary (fitted on 2023-01-30 alone), V6 Track 2 Primary & Anytime-60 (data up to 2023-01-30, not task-eligible), V4 Anchor, and XLREF: import tradingOlivie\n\nd1 = tradingOlivie.plot_one_day_pnl(\"olivie-output/agents_one_day_pnl.png\", day=\"20230201\")\nmd = tradingOlivie.plot_multiday_pnl(\"olivie-output/agents_multiday_l26_pnl.png\")\nprint",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "adaptive-v6-orchestration-pit-news-curation--mcp-2025-06-18",
      "chapter_id": "4-multi-agent-trading-team--post-agent-pnl-plots",
      "chapter_title": "4. Multi-Agent Trading Team & Post-Agent PnL Plots",
      "title": "Adaptive V6 Orchestration, PIT News Curation & MCP 2025-06-18",
      "snippet": "V6 adds adaptivestatemachinev6, reflexionreplanv6, blackboardanytimev6 (9 topologies), four causal nodes (RegimeDriftDetectorNode, ConformalUncertaintyNode, ExecutionRegimeSwitche…",
      "keywords": "Adaptive V6 Orchestration, PIT News Curation & MCP 2025-06-18 V6 adds adaptivestatemachinev6, reflexionreplanv6, blackboardanytimev6 (9 topologies), four causal nodes (RegimeDriftDetectorNode, ConformalUncertaintyNode, ExecutionRegimeSwitcherNode, CrossAssetLeadLagNode), PIT AutonomousNewsCuratorNode (NONEWS >= 0.50, edgarclock), and stdlib MCP 2025-06-18 (LocalMCPToolBridge, CausalSandboxPolicy refusing blind dates >= 20250401, hash-chained receipt, CLI agents verify-z2 & agen",
      "view": "guides"
    },
    {
      "kind": "guide",
      "view": "guides",
      "id": "4-multi-agent-trading-team--post-agent-pnl-plots",
      "chapter_id": "4-multi-agent-trading-team--post-agent-pnl-plots",
      "chapter_title": "4. Multi-Agent Trading Team & Post-Agent PnL Plots",
      "title": "4. Multi-Agent Trading Team & Post-Agent PnL Plots",
      "snippet": "",
      "keywords": "4. Multi-Agent Trading Team & Post-Agent PnL Plots"
    },
    {
      "kind": "guide",
      "id": "use-adaptive-execution-s-m-l-and-xl",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Use Adaptive Execution S, M, L and XL",
      "snippet": "S: distilled ridge + fixed fit-day calibration · M: ridge + distilled trees + online calibration · L: 10 families + causal moc · XL: L + 5-copy paper FTL margin supervisor. runtie…",
      "keywords": "Use Adaptive Execution S, M, L and XL S: distilled ridge + fixed fit-day calibration · M: ridge + distilled trees + online calibration · L: 10 families + causal moc · XL: L + 5-copy paper FTL margin supervisor. runtier exercises all four execution profiles on the February 1 recording using tuned scores (XL bundle guide · tier score builder): from tradingOlivie import TIERS, run_tier\n\np = tuned.predict(test_inputs[False])\nscores = {\"t\": p.timestamps_ns, \"",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "add-a-new-model-to-tradingolivie",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Add a new model to tradingOlivie",
      "snippet": "Define a config (modeltype), subclass a model, register both with AutoConfig/AutoModel, and test reload + chunk-boundary parity. Extend KramersLangevinDEModel with two-layer bias-…",
      "keywords": "Add a new model to tradingOlivie Define a config (modeltype), subclass a model, register both with AutoConfig/AutoModel, and test reload + chunk-boundary parity. Extend KramersLangevinDEModel with two-layer bias-free ReLU encoder/decoder projections preserving the 74-channel calibrator output contract: from torch import nn\n\nclass BookDynamicsConfig(to.KramersLangevinDEConfig):\n    model_type = \"example_book_dynamics\"\n\nclass BookDynamics(to.KramersLa",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "studio-and-methods-book",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Studio and methods book",
      "snippet": "Studio provides Run Day, browser Online Fine-Tune & News Lab, Model optimizer, and Multi-Agent Studio (#agents), with English/Russian toggle: Recordings → Causal features → Foreca…",
      "keywords": "Studio and methods book Studio provides Run Day, browser Online Fine-Tune & News Lab, Model optimizer, and Multi-Agent Studio (#agents), with English/Russian toggle: Recordings → Causal features → Forecasts → Order decisions → Execution → Fill ledger · What changed when news was added Browse the General chapters in the English book or its Russian edition. What helped and what didn’t (Markdown) · Mathematics (Markdown) · Algorithms and neura",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "recorded-benchmarks-and-replay-tools",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Recorded benchmarks and replay tools",
      "snippet": "Save tuned as a TradingStrategy, reload it, and plot the four accounts on testtape: Archived February 1 output for the published Rung 1 single-venue checkpoint: Output: Fit prepro…",
      "keywords": "Recorded benchmarks and replay tools Save tuned as a TradingStrategy, reload it, and plot the four accounts on testtape: strategy = to.TradingStrategy(model=tuned, regime=\"oneday\", device=\"cpu\")\nstrategy.save_pretrained(output / \"strategy\")\nreloaded = to.TradingStrategy.from_pretrained(output / \"strategy\", device=\"cpu\")\nreplay = reloaded.backtest(test_tape)\nreplay_dec = replay.to_decisions(\"base\")\nprint(\"Reloaded base net BTC:\", round(replay.base_net_bt",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "production-onnx-export--c20-microsecond-execution",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Production ONNX Export & C++20 Microsecond Execution",
      "snippet": "Install ONNX export tools (requires C++20 compiler: Xcode CLT or GCC/Clang): Export to ONNX, build the C++20 bundle, and check Python vs standalone C++ parity (--native enables th…",
      "keywords": "Production ONNX Export & C++20 Microsecond Execution Install ONNX export tools (requires C++20 compiler: Xcode CLT or GCC/Clang): python -m pip install '.[onnx]' cmake\npython -c \"import onnxruntime; print('ONNX Runtime available')\" ONNX Runtime available Export to ONNX, build the C++20 bundle, and check Python vs standalone C++ parity (--native enables this step): export = tuned.to_onnx(output / \"forecast.onnx\", seq_len=16)\nassert export.verified\nstrategy = to.TradingS",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "solution-submission-packager",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Solution Submission Packager",
      "snippet": "Build a self-contained, pre-seal hygiene-audited reviewer bundle (tradingOliviesolution.zip) with Proprietary Evaluation-Only LICENSE, READMEREVIEWER.md, runnable runsolution.py,…",
      "keywords": "Solution Submission Packager Build a self-contained, pre-seal hygiene-audited reviewer bundle (tradingOliviesolution.zip) with Proprietary Evaluation-Only LICENSE, READMEREVIEWER.md, runnable runsolution.py, SHA-256 MANIFEST.json, PnL/position charts, high-resolution methods taxonomy PNG/PDF, 101-row methodstable.csv, notebooks, and clean source (or via CLI python -m tradingOlivie.cli package-submission): import tradingOlivie as to\n\nreport = to.",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "interactive-colab-notebooks",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Interactive Colab Notebooks",
      "snippet": "01QuickstartHuggingFaceStyleTrading.ipynb — frompretrained, .todecisions(), methodstable(), forecastnextday() · Colab 02Top20MethodsDEMoodMultimodalArena.ipynb — 4-quadrant method…",
      "keywords": "Interactive Colab Notebooks 01QuickstartHuggingFaceStyleTrading.ipynb — frompretrained, .todecisions(), methodstable(), forecastnextday() · Colab 02Top20MethodsDEMoodMultimodalArena.ipynb — 4-quadrant methods table, V6 Multi-Agent & MCP · Colab 03CustomArchitectureProcessorandTrainer.ipynb — Custom Z2 order-book model & .fit() · Colab 04ResearcherTestDualVenueSolutionandCharts.ipynb — Dual-Venue 3-clock replay, decisions & charts · Colab 05Doma",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "documentation",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Documentation",
      "snippet": "Forecasts & execution: Temporal DEs · Order-flow signals · Online RL · Online DP · Trend & timing · Entry value · Paired replay audit (41 methods) Studies: $1M portfolios · $25k p…",
      "keywords": "Documentation Forecasts & execution: Temporal DEs · Order-flow signals · Online RL · Online DP · Trend & timing · Entry value · Paired replay audit (41 methods) Studies: $1M portfolios · $25k portfolios · Counterfactual entry/news · Innovation gate (Research) · Forecast transport · Market dynamics (N6 decision · Joint uncertainty) · N6 operator (Interpretation) · Neural DP (Monthly · Chart) · v43 archive Pass expertbookclock=\"hist",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "method-taxonomy",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Method taxonomy",
      "snippet": "Rows group variants of the same architecture. Follow a name to its book card, benchmark or implementation. Search the table in Studio Download Hi-Res PNG (300 DPI) · Download Vect…",
      "keywords": "Method taxonomy Rows group variants of the same architecture. Follow a name to its book card, benchmark or implementation. Search the table in Studio Download Hi-Res PNG (300 DPI) · Download Vector PDF Method type How it works Architectures and methods Linear models and boosted trees Fit regularized coefficients or combine trees with constant or linear leaf predictions. Differential equations and state-space models Advance a physica",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "architecture-diagrams-by-method",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "Architecture diagrams by method",
      "snippet": "Kramers–Langevin model architecture Browse the illustrated directory, Russian figures and implementation sources Book methods 1-Day Queue + Degree-1 Homogeneous Differential Equat…",
      "keywords": "Architecture diagrams by method Kramers–Langevin model architecture Browse the illustrated directory, Russian figures and implementation sources Book methods 1-Day Queue + Degree-1 Homogeneous Differential Equations (SV) · 1-Day Queue + 7-Model Differential-Equation Bank (Rung 1 SV) · 1-Day Coupled Two-Queue DE & Dual-Venue Control (Track A DV) · Order-Flow v2 Multi-Scale Rule Cascade (olivieflowv2 & laconicv14) · Order-Flow v2 Pillar (olivie/flow-",
      "view": "guides"
    },
    {
      "kind": "guide",
      "view": "guides",
      "id": "5-additional-capabilities-tools--reference",
      "chapter_id": "5-additional-capabilities-tools--reference",
      "chapter_title": "5. Additional Capabilities, Tools & Reference",
      "title": "5. Additional Capabilities, Tools & Reference",
      "snippet": "",
      "keywords": "5. Additional Capabilities, Tools & Reference"
    },
    {
      "kind": "guide",
      "id": "probabilistic-forecast-for-the-next-day",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "Probabilistic Forecast for the Next Day",
      "snippet": "Predict next-day market regime probabilities and scenario PnL quantiles (p10/p50/p90, zero external tapes needed; also accepts live testtape, headlines=..., causalcutoff=True, and…",
      "keywords": "Probabilistic Forecast for the Next Day Predict next-day market regime probabilities and scenario PnL quantiles (p10/p50/p90, zero external tapes needed; also accepts live testtape, headlines=..., causalcutoff=True, and .todataframe()): import tradingOlivie as to\n\nfc = to.forecast_next_day(\"2023-02-01\")\nprint(fc) 2023-02-01 -> 2023-02-02 | regime=balanced_two_sided (49.7%) | stance=normal_two_sided\nP(base>0)=69.4% P(sum4>0)=65.1% | base=[-0.340, +0.189, +1",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "executive-benchmark-summary-4-families--all-4-scenarios",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "Executive Benchmark Summary (4 Families · All 4 Scenarios)",
      "snippet": "Explore the recorded histories by method and scenario in the interactive PnL comparison. The one-day multimodal model earned 3.704264 BTC at base fees across the two task dates. I…",
      "keywords": "Executive Benchmark Summary (4 Families · All 4 Scenarios) Explore the recorded histories by method and scenario in the interactive PnL comparison. The one-day multimodal model earned 3.704264 BTC at base fees across the two task dates. Its published Sum4 of 7.843641 adds two daily four-scenario scores. Account reconciliation L combines ten families, calibration, and inventory control; XL adds five paper margin accounts (completed paper profits pick the live margin); N6 adds",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "published-leaderboard--release-environment-comparison",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "Published Leaderboard & Release-Environment Comparison",
      "snippet": "Output: Historical published leaderboard and release-environment comparison (reportto=\"wandb\", \"clearml\", or \"jsonl\" enables tracking):",
      "keywords": "Published Leaderboard & Release-Environment Comparison Output: Historical published leaderboard and release-environment comparison (reportto=\"wandb\", \"clearml\", or \"jsonl\" enables tracking): Rank Method / System Visualization&nbsp;of&nbsp;the&nbsp;method Regime 2-Day Base (BTC) 01-30 4-Scen 02-01 4-Scen 2-Day 4-Scen Vault-1 D12 (BTC) Unseen-26 1s (BTC) Unseen-26 3s (BTC) Audit 1 OneDayLOBHomogDEResAttnNewsSV 2 OneDayResAttnHomogMMSV 3 TrackA1DayLOBHomogDESV 4 OneDayLOBHo",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "v22-audited-mood-order-flow-distributionalscpi-rl--c20-vs-python-study",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "v2.2 Audited Mood, Order-Flow, Distributional/SCPI RL & C++20 vs Python Study",
      "snippet": "All four v2.2 pillars are audited with independent execution checks (v22flowrlmoodcppsummary.json):",
      "keywords": "v2.2 Audited Mood, Order-Flow, Distributional/SCPI RL & C++20 vs Python Study All four v2.2 pillars are audited with independent execution checks (v22flowrlmoodcppsummary.json): v2.2 Pillar & Factory Preset Visualization&nbsp;of&nbsp;the&nbsp;method Core Operators (safetensors + ONNX opset 17) Audited Vault-1 D12 & Unseen-26 Findings (manifest + exchangeasof, 0 Violations) Report Market Mood v2 (\"olivie/residual-persistence-mood\") Filtered regime probabilities and a learned correction feed HJB",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "adaptive-execution-methods-analysis-and-trust-audit-v37-v43",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "Adaptive Execution Methods Analysis and Trust Audit (v37-v43)",
      "snippet": "All 1-Day adaptive methods were fitted on 2023-01-30 alone (Manifest $0.10 · Exch-AsOf, 1 s / 3 s memory). Full 27-row audit: docs/AUTODRIVEMETHODSANDMETRICSANALYSIS.md · autodriv…",
      "keywords": "Adaptive Execution Methods Analysis and Trust Audit (v37-v43) All 1-Day adaptive methods were fitted on 2023-01-30 alone (Manifest $0.10 · Exch-AsOf, 1 s / 3 s memory). Full 27-row audit: docs/AUTODRIVEMETHODSANDMETRICSANALYSIS.md · autodrivev39v43auditedsummary.json. | Tier / Method | Visualization&nbsp;of&nbsp;the&nbsp;method | Components & Runtime Footprint | L26 1s Sum4 (HF2) | L26 3s Sum4 | Cap25 1s Base (Pooled Share) | Paired vs Matched Champion (1s 90% CI) | Period Deca",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "historical-benchmarks-and-strategy-charts",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "Historical benchmarks and strategy charts",
      "snippet": "All presets were fitted on Vault-1 <= 2023-01-30 and audited under 3-clock exchange simulation (±$1M/venue, [0, 0] flat EOD, 50-digit Decimal). Promoted Vault-1 D12 rankings (Rung…",
      "keywords": "Historical benchmarks and strategy charts All presets were fitted on Vault-1 <= 2023-01-30 and audited under 3-clock exchange simulation (±$1M/venue, [0, 0] flat EOD, 50-digit Decimal). Promoted Vault-1 D12 rankings (Rung 4/5 +45.8602 ahead of Multi-Day MM96 + Homog DE + DP +45.4369) are disclosed separately from retrospective Unseen-26 (Manifest $0.10 + Exch-AsOf main cells; fixed-$0.50 in parentheses): Archived strategy (Olivie v2.2, one policy per row) Vi",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "campaign-v6-4-track-single-shot-l26-summary",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "Campaign V6 4-Track Single-Shot L26 Summary",
      "snippet": "Locked single-shot L26 confirmation (read once on L26, n = 26 monthly sessions 2023-02-01..2025-03-01, 6,164/6,164 SimplexSafetyShieldAgent Decimal(50) audits passing). Full table…",
      "keywords": "Campaign V6 4-Track Single-Shot L26 Summary Locked single-shot L26 confirmation (read once on L26, n = 26 monthly sessions 2023-02-01..2025-03-01, 6,164/6,164 SimplexSafetyShieldAgent Decimal(50) audits passing). Full tables & statistics: docs/AGENTICV6RESEARCHREPORT.md. Track & Candidate Scope & Provenance L26 1s Sum4 L26 3s Sum4 Audited Comparison & Safety Track 1 · XLREF (Baseline) fitted on 2023-01-30 alone (task-eligible) Track 1 · V4ANCHOR fitted on 2023",
      "view": "guides"
    },
    {
      "kind": "guide",
      "id": "license--commercial-rights",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "License & Commercial Rights",
      "snippet": "Copyright (c) 2026 Daniil Emtsev. All rights reserved. This repository, its source code, trained artifacts, notebooks, benchmarks, diagrams, and documentation are provided strictl…",
      "keywords": "License & Commercial Rights Copyright (c) 2026 Daniil Emtsev. All rights reserved. This repository, its source code, trained artifacts, notebooks, benchmarks, diagrams, and documentation are provided strictly under a Proprietary Evaluation-Only & Non-Commercial License — see LICENSE for full legal terms and commercial licensing contact details. Permission is granted solely to inspect, execute, and benchmark the software for evaluation, academic",
      "view": "guides"
    },
    {
      "kind": "guide",
      "view": "guides",
      "id": "6-benchmark-results--tables",
      "chapter_id": "6-benchmark-results--tables",
      "chapter_title": "6. Benchmark Results & Tables",
      "title": "6. Benchmark Results & Tables",
      "snippet": "",
      "keywords": "6. Benchmark Results & Tables"
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "method-1day-orderbook",
      "chapter_id": "method-1day-orderbook",
      "chapter_title": "How Methods Work · 1-Day Pure Order Book",
      "title": "1-Day Order-Book Models",
      "snippet": "Imagine watching a busy checkout line: when many buyers rush in while sellers thin out, the price tends to nudge upward over the next few seconds. These models translate order-book depth, tr",
      "keywords": "1-Day Order-Book Models Physics-inspired equations, mirror-symmetric trees, and a 9-family neural/linear ensemble trained on a single day (2023-01-30). 1-Day Pure Order Book Imagine watching a busy checkout line: when many buyers rush in while sellers thin out, the price tends to nudge upward over the next few seconds. These models translate order-book depth, trade imbalance, and short-term price momentum into a predicted profit (in basis points, where 1 bp = 0.01%) for buying or selling at six price offsets — using only one prior day of data. Ridge Langevin Kramers-Langevin SDE (Physics) Telegrapher Wave PDE (Physics) Linear-Leaf Trees (Z2) 9-Family Reference"
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "method-adaptive-xl",
      "chapter_id": "method-adaptive-xl",
      "chapter_title": "How Methods Work · Shipped Flagship Execution",
      "title": "Adaptive Execution Tiers (S → M → L → XL) & Online Selector",
      "snippet": "Even a great weather forecast does not tell you whether to carry an umbrella or stay indoors. The execution layer decides when an expected profit edge is large enough to pay trading fees and",
      "keywords": "Adaptive Execution Tiers (S → M → L → XL) & Online Selector How raw price forecasts turn into real immediate-or-cancel (IOC) trades — from a 30 KB linear model up to XL's 5-account live selector. Shipped Flagship Execution Even a great weather forecast does not tell you whether to carry an umbrella or stay indoors. The execution layer decides when an expected profit edge is large enough to pay trading fees and beat network latency. Our shipped flagship, Adaptive Execution XL, keeps five paper trading accounts running live side by side at different caution levels (from bold to ultra-picky) and dynamically follows the one actually making money today, aided by monotone step calibration (MOC / PAVA) updated every 10 seconds from settled trades. Tier XL (Incumbent) Tier L (Fixed Margin) Tier M (Zero-Neural) Tier S (30 KB Linear) Online Selector v2"
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "method-multiday-news",
      "chapter_id": "method-multiday-news",
      "chapter_title": "How Methods Work · Multi-Day & News Research",
      "title": "Multi-Day & News Models (Plus Honest Experimental Verdict)",
      "snippet": "Does reading crypto news headlines or training on weeks of history beat a sharp 1-day order-book model? We tested both honestly. Training pure order-book models on more historical days (LOB9",
      "keywords": "Multi-Day & News Models (Plus Honest Experimental Verdict) Multi-day order-book banks (LOB9 + DE-4), FiLM headline gating (N6), Bellman dynamic programming (MM96), and the 5-minute rolling router. Multi-Day & News Research Does reading crypto news headlines or training on weeks of history beat a sharp 1-day order-book model? We tested both honestly. Training pure order-book models on more historical days (LOB9 + DE-4) boosts performance when multi-day data is allowed. Adding news via Zero-Gate FiLM (N6) or 10-topic MM96 + Bellman dynamic programming works best as a cautious regime brake — never as a blind directional bet. LOB9 + DE-4 N6 Zero-Gate FiLM MM96 + Bellman DP ResAttn Multimodal 5-Min Rolling Router"
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "method-mood-rl",
      "chapter_id": "method-mood-rl",
      "chapter_title": "How Methods Work · Regime, Flow & RL Pillars",
      "title": "Market Mood, Order-Flow & Reinforcement Learning (v2.2)",
      "snippet": "Markets switch personality between calm range-bound hours and sudden panic bursts. These four v2.2 pillars specialize in reading the market's hidden mood and micro-flow: Order-Flow v2 tracks",
      "keywords": "Market Mood, Order-Flow & Reinforcement Learning (v2.2) Four specialist pillars: MoodTrajectoryHJB, Order-Flow v2, Expectile-IQL distributional RL, and SCPI-QR-V2. Regime, Flow & RL Pillars Markets switch personality between calm range-bound hours and sudden panic bursts. These four v2.2 pillars specialize in reading the market's hidden mood and micro-flow: Order-Flow v2 tracks bursty trade waves where one trade triggers more trades (Hawkes intensity), MoodTrajectoryHJB uses an optimal threshold controller (HJB) to tighten caution when volatility jumps, and Expectile-IQL / SCPI-QR-V2 predict 64 profit percentiles from worst-case to best-case instead of a single average guess. MoodTrajectoryHJB Order-Flow v2 Pillar Expectile-IQL RL SCPI-QR-V2 RL"
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "method-multi-agent",
      "chapter_id": "method-multi-agent",
      "chapter_title": "How Methods Work · V3-V6 Multi-Agent Desk + MCP",
      "title": "Multi-Agent Trading Team (V3-V6 & MCP 2025-06-18)",
      "snippet": "Think of a real trading desk with clear roles instead of one black box. Specialist agents read the order book, vote using an outlier-resistant average (Catoni M-estimator) that ignores rogue",
      "keywords": "Multi-Agent Trading Team (V3-V6 & MCP 2025-06-18) Specialist analysts, outlier-proof Catoni voting, causal drift/uncertainty gates, PIT news curator, hard safety shield, and sandboxed MCP tools. V3-V6 Multi-Agent Desk + MCP Think of a real trading desk with clear roles instead of one black box. Specialist agents read the order book, vote using an outlier-resistant average (Catoni M-estimator) that ignores rogue predictions, pass through causal uncertainty and drift checks, optionally consult a point-in-time news filter (timestamped so no future headlines leak), and ALWAYS finish at a hard safety shield that enforces the +/-$1M position cap and flattens everything before 23:50 UTC. Adaptive XL Core Online Selector v2 ONNX & C++20 Runtime"
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "method-decisions-forecast",
      "chapter_id": "method-decisions-forecast",
      "chapter_title": "How Methods Work · Human-Friendly Outputs (v3.2.0)",
      "title": "Output Simplification & Next-Day Probabilistic Forecast",
      "snippet": "Under the hood, order-book models output a 4-dimensional array of shape (N, 2, 2, 6): for every timestamp N, two sides (0=BUY and 1=SELL), two one-way network latencies (5 ms and 50 ms), and",
      "keywords": "Output Simplification & Next-Day Probabilistic Forecast Turning raw (N, 2, 2, 6) edge tensors into plain BUY/SELL/HOLD decisions and turning daily metrics into tomorrow's profit probabilities. Human-Friendly Outputs (v3.2.0) Under the hood, order-book models output a 4-dimensional array of shape (N, 2, 2, 6): for every timestamp N, two sides (0=BUY and 1=SELL), two one-way network latencies (5 ms and 50 ms), and six immediate-or-cancel (IOC) limit-price tiers (0, 1, 2, 4, 8, and 16 ticks = $0 to $8 past the opposite best quote). Most users just want two practical answers: 'Should I BUY, SELL, or HOLD right now?' and 'What does tomorrow look like?' Calling .to_decisions() answers the first question cleanly, and forecast_next_day() answers the second with calibrated probabilities. Adaptive XL Reference 9-Family"
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "methods-glossary",
      "chapter_id": "methods-glossary",
      "chapter_title": "Plain-English Glossary",
      "title": "Basis point (bp)",
      "snippet": "One hundredth of a percent (1 bp = 0.01% = 0.0001). At $23,000 BTC, 1 bp is $2.30.",
      "keywords": "Basis point (bp) One hundredth of a percent (1 bp = 0.01% = 0.0001). At $23,000 BTC, 1 bp is $2.30."
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "methods-glossary",
      "chapter_id": "methods-glossary",
      "chapter_title": "Plain-English Glossary",
      "title": "Order book & tick ($0.50 / $0.10)",
      "snippet": "The live queue of buyers (bids) and sellers (asks) at each price level. A tick is the smallest price step ($0.50 on BitMEX perpetuals before August 2024; $0.10 from 2024-08-01 onwa",
      "keywords": "Order book & tick ($0.50 / $0.10) The live queue of buyers (bids) and sellers (asks) at each price level. A tick is the smallest price step ($0.50 on BitMEX perpetuals before August 2024; $0.10 from 2024-08-01 onward); k=0 means the best quote, k=4 means 4 ticks deeper into the book."
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "methods-glossary",
      "chapter_id": "methods-glossary",
      "chapter_title": "Plain-English Glossary",
      "title": "IOC limit order",
      "snippet": "Immediate-Or-Cancel: an order that fills immediately against resting quotes at or better than your limit price, and cancels any leftover part right away instead of sitting in the q",
      "keywords": "IOC limit order Immediate-Or-Cancel: an order that fills immediately against resting quotes at or better than your limit price, and cancels any leftover part right away instead of sitting in the queue."
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "methods-glossary",
      "chapter_id": "methods-glossary",
      "chapter_title": "Plain-English Glossary",
      "title": "Buy/Sell symmetry (Z2)",
      "snippet": "If you flip bids and asks (turn the order book upside down), a Z2-symmetric model flips its BUY edge into the exact matching SELL edge — cutting estimation noise in half.",
      "keywords": "Buy/Sell symmetry (Z2) If you flip bids and asks (turn the order book upside down), a Z2-symmetric model flips its BUY edge into the exact matching SELL edge — cutting estimation noise in half."
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "methods-glossary",
      "chapter_id": "methods-glossary",
      "chapter_title": "Plain-English Glossary",
      "title": "Base vs Stress scenarios",
      "snippet": "Every strategy is replayed across four official fee and one-way network-delay regimes: base (0.50 bp BitMEX / 1.00 bp Deribit fee, 5 ms delay), higher_fees (1.75 bp / 5.00 bp, 5 ms",
      "keywords": "Base vs Stress scenarios Every strategy is replayed across four official fee and one-way network-delay regimes: base (0.50 bp BitMEX / 1.00 bp Deribit fee, 5 ms delay), higher_fees (1.75 bp / 5.00 bp, 5 ms), longer_delay (0.50 bp / 1.00 bp, 50 ms), and combined_stress (1.75 bp / 5.00 bp, 50 ms)."
    },
    {
      "kind": "method",
      "view": "methods",
      "id": "methods-glossary",
      "chapter_id": "methods-glossary",
      "chapter_title": "Plain-English Glossary",
      "title": "Point-in-time (PIT) & Exchange clock",
      "snippet": "Strict no-peek discipline: features, news headlines, and fills are timestamped on the exchange's own clock so a model can never react to information that has not arrived yet.",
      "keywords": "Point-in-time (PIT) & Exchange clock Strict no-peek discipline: features, news headlines, and fills are timestamped on the exchange's own clock so a model can never react to information that has not arrived yet."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-read_task_day",
      "chapter_id": "data",
      "chapter_title": "API · Data & Splits",
      "title": "read_task_day",
      "snippet": "Reads one day of raw BitMEX (and optional Deribit) compressed .txt.gz order-book and trade recordings from disk and packages them into a fast DayTapes object ready for modeling or backtestin",
      "keywords": "read_task_day read_task_day(raw_dir, day, work_dir) -> DayTapes Reads one day of raw BitMEX (and optional Deribit) compressed .txt.gz order-book and trade recordings from disk and packages them into a fast DayTapes object ready for modeling or backtesting. Data & Splits"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-read_task_day",
      "arg_name": "raw_dir",
      "chapter_id": "data",
      "chapter_title": "Arg of read_task_day",
      "title": "raw_dir (read_task_day)",
      "snippet": "Folder on disk containing the compressed .txt.gz exchange recording files for that date.",
      "keywords": "raw_dir read_task_day (required) Folder on disk containing the compressed .txt.gz exchange recording files for that date."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-read_task_day",
      "arg_name": "day",
      "chapter_id": "data",
      "chapter_title": "Arg of read_task_day",
      "title": "day (read_task_day)",
      "snippet": "Trading date string formatted as 'YYYYMMDD' (for example '20230201').",
      "keywords": "day read_task_day (required) Trading date string formatted as 'YYYYMMDD' (for example '20230201')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-read_task_day",
      "arg_name": "work_dir",
      "chapter_id": "data",
      "chapter_title": "Arg of read_task_day",
      "title": "work_dir (read_task_day)",
      "snippet": "Scratch/cache directory where parsed binary arrays can be stored so repeat reads load in milliseconds.",
      "keywords": "work_dir read_task_day (required) Scratch/cache directory where parsed binary arrays can be stored so repeat reads load in milliseconds."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-fetch_task_recordings",
      "chapter_id": "data",
      "chapter_title": "API · Data & Splits",
      "title": "fetch_task_recordings",
      "snippet": "Downloads the official compressed order-book and trade archive for a given trading day into a local folder so you can pass it directly to read_task_day().",
      "keywords": "fetch_task_recordings fetch_task_recordings(day, directory, base_url=None) -> Path Downloads the official compressed order-book and trade archive for a given trading day into a local folder so you can pass it directly to read_task_day(). Data & Splits"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-fetch_task_recordings",
      "arg_name": "day",
      "chapter_id": "data",
      "chapter_title": "Arg of fetch_task_recordings",
      "title": "day (fetch_task_recordings)",
      "snippet": "Trading date string formatted as 'YYYYMMDD' (for example '20230130').",
      "keywords": "day fetch_task_recordings (required) Trading date string formatted as 'YYYYMMDD' (for example '20230130')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-fetch_task_recordings",
      "arg_name": "directory",
      "chapter_id": "data",
      "chapter_title": "Arg of fetch_task_recordings",
      "title": "directory (fetch_task_recordings)",
      "snippet": "Local destination folder where the downloaded files should be saved.",
      "keywords": "directory fetch_task_recordings (required) Local destination folder where the downloaded files should be saved."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-fetch_task_recordings",
      "arg_name": "base_url",
      "chapter_id": "data",
      "chapter_title": "Arg of fetch_task_recordings",
      "title": "base_url (fetch_task_recordings)",
      "snippet": "Optional custom mirror URL (leave as None to use the configured default repository/mirror).",
      "keywords": "base_url fetch_task_recordings None Optional custom mirror URL (leave as None to use the configured default repository/mirror)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "chapter_id": "data",
      "chapter_title": "API · Data & Splits",
      "title": "MarketDataset.from_tapes",
      "snippet": "Turns a list of DayTapes into a structured MarketDataset containing aligned order-book features, optional forward profit labels (for training), and optional point-in-time news/multimodal emb",
      "keywords": "MarketDataset.from_tapes MarketDataset.from_tapes(tapes_list, include_labels=True, include_multimodal=True, mm_dim=40, news_domains=None, news_group=None, source_tiers=None, include_sec_filings=True, intraday_only_mm=False, sync_news_timeseries=True, headlines_by_day=None) -> MarketDataset Turns a list of DayTapes into a structured MarketDataset containing aligned order-book features, optional forward profit labels (for training), and optional point-in-time news/multimodal embeddings. Data & Splits"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "tapes_list",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "tapes_list (MarketDataset.from_tapes)",
      "snippet": "List or sequence of one or more DayTapes objects (for example from read_task_day or generate_synthetic_market_dataset).",
      "keywords": "tapes_list MarketDataset.from_tapes (required) List or sequence of one or more DayTapes objects (for example from read_task_day or generate_synthetic_market_dataset)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "include_labels",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "include_labels (MarketDataset.from_tapes)",
      "snippet": "If True, computes ground-truth forward profit targets needed for training and evaluation. Set False for live inference.",
      "keywords": "include_labels MarketDataset.from_tapes True If True, computes ground-truth forward profit targets needed for training and evaluation. Set False for live inference."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "include_multimodal",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "include_multimodal (MarketDataset.from_tapes)",
      "snippet": "If True, builds the news/regime feature vector alongside order-book features.",
      "keywords": "include_multimodal MarketDataset.from_tapes True If True, builds the news/regime feature vector alongside order-book features."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "mm_dim",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "mm_dim (MarketDataset.from_tapes)",
      "snippet": "Size (number of columns) of the news/multimodal feature vector (default 40).",
      "keywords": "mm_dim MarketDataset.from_tapes 40 Size (number of columns) of the news/multimodal feature vector (default 40)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "news_domains",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "news_domains (MarketDataset.from_tapes)",
      "snippet": "Optional list of specific news categories to include (None uses all allowed categories).",
      "keywords": "news_domains MarketDataset.from_tapes None Optional list of specific news categories to include (None uses all allowed categories)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "news_group",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "news_group (MarketDataset.from_tapes)",
      "snippet": "Optional named preset of news categories (for example 'all_domains' or 'crypto_only').",
      "keywords": "news_group MarketDataset.from_tapes None Optional named preset of news categories (for example 'all_domains' or 'crypto_only')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "source_tiers",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "source_tiers (MarketDataset.from_tapes)",
      "snippet": "Optional allowlist of news publisher reliability tiers.",
      "keywords": "source_tiers MarketDataset.from_tapes None Optional allowlist of news publisher reliability tiers."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "include_sec_filings",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "include_sec_filings (MarketDataset.from_tapes)",
      "snippet": "If True, includes timestamped SEC (U.S. regulatory) filing events in the news channel.",
      "keywords": "include_sec_filings MarketDataset.from_tapes True If True, includes timestamped SEC (U.S. regulatory) filing events in the news channel."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "intraday_only_mm",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "intraday_only_mm (MarketDataset.from_tapes)",
      "snippet": "If True, resets news memory at midnight UTC each day so only same-day headlines contribute.",
      "keywords": "intraday_only_mm MarketDataset.from_tapes False If True, resets news memory at midnight UTC each day so only same-day headlines contribute."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "sync_news_timeseries",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "sync_news_timeseries (MarketDataset.from_tapes)",
      "snippet": "If True, aligns news features strictly onto each order-book snapshot timestamp so no future headlines leak.",
      "keywords": "sync_news_timeseries MarketDataset.from_tapes True If True, aligns news features strictly onto each order-book snapshot timestamp so no future headlines leak."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-MarketDataset.from_tapes",
      "arg_name": "headlines_by_day",
      "chapter_id": "data",
      "chapter_title": "Arg of MarketDataset.from_tapes",
      "title": "headlines_by_day (MarketDataset.from_tapes)",
      "snippet": "Optional dictionary mapping day strings ('YYYYMMDD') to custom timestamped headline lists.",
      "keywords": "headlines_by_day MarketDataset.from_tapes None Optional dictionary mapping day strings ('YYYYMMDD') to custom timestamped headline lists."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-extract_news",
      "chapter_id": "data",
      "chapter_title": "API · Data & Splits",
      "title": "extract_news",
      "snippet": "Extracts point-in-time financial, macro, regulatory, and crypto news for one or more trading days, enforces strict causal receipt clocks (excluding post-23:50 UTC articles), ranks the most v",
      "keywords": "extract_news extract_news(days='2023-02-01', sources=None, fetch_live=False, include_archive=True, domains=None, max_tier=4, causal_only=False, top=None) -> NewsExtractionReport Extracts point-in-time financial, macro, regulatory, and crypto news for one or more trading days, enforces strict causal receipt clocks (excluding post-23:50 UTC articles), ranks the most valuable institutional links on a transparent 0-100 score, and exports headlines ready for multimodal LOB+News datasets and next-day forecasting. Data & Splits"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-extract_news",
      "arg_name": "days",
      "chapter_id": "data",
      "chapter_title": "Arg of extract_news",
      "title": "days (extract_news)",
      "snippet": "Single date string ('2023-02-01' or '20230201'), DayTapes object, clock-window dict, or a sequence of days to analyze chronologically.",
      "keywords": "days extract_news '2023-02-01' Single date string ('2023-02-01' or '20230201'), DayTapes object, clock-window dict, or a sequence of days to analyze chronologically."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-extract_news",
      "arg_name": "sources",
      "chapter_id": "data",
      "chapter_title": "Arg of extract_news",
      "title": "sources (extract_news)",
      "snippet": "Optional custom news input: a local file path (.jsonl, .json, .csv, .xml RSS/Atom, or 'URL | Title' text), a raw text string, a single headline dict, or a Python list of headline d",
      "keywords": "sources extract_news None Optional custom news input: a local file path (.jsonl, .json, .csv, .xml RSS/Atom, or 'URL | Title' text), a raw text string, a single headline dict, or a Python list of headline dicts/strings."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-extract_news",
      "arg_name": "fetch_live",
      "chapter_id": "data",
      "chapter_title": "Arg of extract_news",
      "title": "fetch_live (extract_news)",
      "snippet": "If True, polls official Federal Reserve, SEC, and CoinDesk RSS feeds with a short timeout and falls back cleanly offline. Keep False (default) for deterministic offline runs.",
      "keywords": "fetch_live extract_news False If True, polls official Federal Reserve, SEC, and CoinDesk RSS feeds with a short timeout and falls back cleanly offline. Keep False (default) for deterministic offline runs."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-extract_news",
      "arg_name": "include_archive",
      "chapter_id": "data",
      "chapter_title": "Arg of extract_news",
      "title": "include_archive (extract_news)",
      "snippet": "If True, includes Olivie's bundled curated historical institutional news archive for matching sessions. Set False to score strictly on custom sources.",
      "keywords": "include_archive extract_news True If True, includes Olivie's bundled curated historical institutional news archive for matching sessions. Set False to score strictly on custom sources."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-extract_news",
      "arg_name": "domains",
      "chapter_id": "data",
      "chapter_title": "Arg of extract_news",
      "title": "domains (extract_news)",
      "snippet": "Optional domain or category filter (for example 'central_banks' or ['central_banks', 'sec/etf']) to keep only matching catalysts.",
      "keywords": "domains extract_news None Optional domain or category filter (for example 'central_banks' or ['central_banks', 'sec/etf']) to keep only matching catalysts."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-extract_news",
      "arg_name": "max_tier",
      "chapter_id": "data",
      "chapter_title": "Arg of extract_news",
      "title": "max_tier (extract_news)",
      "snippet": "Highest publisher credibility tier to keep (1 = official/wire only, 2 = specialist desk, up to 4 = all sources).",
      "keywords": "max_tier extract_news 4 Highest publisher credibility tier to keep (1 = official/wire only, 2 = specialist desk, up to 4 = all sources)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-extract_news",
      "arg_name": "causal_only",
      "chapter_id": "data",
      "chapter_title": "Arg of extract_news",
      "title": "causal_only (extract_news)",
      "snippet": "If True, removes post-close excluded articles (arriving after the 23:50 UTC cutoff) from report.links.",
      "keywords": "causal_only extract_news False If True, removes post-close excluded articles (arriving after the 23:50 UTC cutoff) from report.links."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-extract_news",
      "arg_name": "top",
      "chapter_id": "data",
      "chapter_title": "Arg of extract_news",
      "title": "top (extract_news)",
      "snippet": "Optional cap on how many top-ranked links to retain in report.links (None keeps all matching links).",
      "keywords": "top extract_news None Optional cap on how many top-ranked links to retain in report.links (None keeps all matching links)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "chapter_id": "data",
      "chapter_title": "API · Data & Splits",
      "title": "generate_synthetic_market_dataset",
      "snippet": "Generates realistic synthetic BitMEX + Deribit order books, trades, and optional news embeddings in memory — ideal for instant tutorials, unit tests, and prototyping with zero external data ",
      "keywords": "generate_synthetic_market_dataset generate_synthetic_market_dataset(days=('20230130',), n_snapshots=800, seed=42, include_multimodal=True, mm_dim=40, news_domains=None, news_group=None, intraday_only_mm=False, sync_news_timeseries=True) -> tuple[MarketDataset, dict[str, DayTapes]] Generates realistic synthetic BitMEX + Deribit order books, trades, and optional news embeddings in memory — ideal for instant tutorials, unit tests, and prototyping with zero external data files. Data & Splits"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "days",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "days (generate_synthetic_market_dataset)",
      "snippet": "Tuple of synthetic date strings to generate (default ('20230130',)).",
      "keywords": "days generate_synthetic_market_dataset ('20230130',) Tuple of synthetic date strings to generate (default ('20230130',))."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "n_snapshots",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "n_snapshots (generate_synthetic_market_dataset)",
      "snippet": "Number of order-book snapshots per synthetic day (default 800; use 180-360 for rapid tests).",
      "keywords": "n_snapshots generate_synthetic_market_dataset 800 Number of order-book snapshots per synthetic day (default 800; use 180-360 for rapid tests)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "seed",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "seed (generate_synthetic_market_dataset)",
      "snippet": "Random seed so the generated synthetic market is identical on every run.",
      "keywords": "seed generate_synthetic_market_dataset 42 Random seed so the generated synthetic market is identical on every run."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "include_multimodal",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "include_multimodal (generate_synthetic_market_dataset)",
      "snippet": "If True, attaches synthetic multimodal news features alongside order-book features.",
      "keywords": "include_multimodal generate_synthetic_market_dataset True If True, attaches synthetic multimodal news features alongside order-book features."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "mm_dim",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "mm_dim (generate_synthetic_market_dataset)",
      "snippet": "Size (number of columns) of the synthetic news/multimodal feature vector (default 40).",
      "keywords": "mm_dim generate_synthetic_market_dataset 40 Size (number of columns) of the synthetic news/multimodal feature vector (default 40)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "news_domains",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "news_domains (generate_synthetic_market_dataset)",
      "snippet": "Optional subset of news domains to simulate.",
      "keywords": "news_domains generate_synthetic_market_dataset None Optional subset of news domains to simulate."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "news_group",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "news_group (generate_synthetic_market_dataset)",
      "snippet": "Optional named group of simulated news domains.",
      "keywords": "news_group generate_synthetic_market_dataset None Optional named group of simulated news domains."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "intraday_only_mm",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "intraday_only_mm (generate_synthetic_market_dataset)",
      "snippet": "If True, keeps simulated news features strictly intraday.",
      "keywords": "intraday_only_mm generate_synthetic_market_dataset False If True, keeps simulated news features strictly intraday."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-generate_synthetic_market_dataset",
      "arg_name": "sync_news_timeseries",
      "chapter_id": "data",
      "chapter_title": "Arg of generate_synthetic_market_dataset",
      "title": "sync_news_timeseries (generate_synthetic_market_dataset)",
      "snippet": "If True, synchronizes simulated news features to each snapshot's timestamp.",
      "keywords": "sync_news_timeseries generate_synthetic_market_dataset True If True, synchronizes simulated news features to each snapshot's timestamp."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-PurgedHoldoutSplit",
      "chapter_id": "data",
      "chapter_title": "API · Data & Splits",
      "title": "PurgedHoldoutSplit",
      "snippet": "Splits a time-ordered dataset into an earlier training block and a later validation block, automatically carving out a 450-second safety gap (embargo) between them so 5-minute profit labels ",
      "keywords": "PurgedHoldoutSplit PurgedHoldoutSplit(val_fraction=0.25, embargo_s=450.0, max_train_window_s=None, allow_sub450_embargo=False) -> None Splits a time-ordered dataset into an earlier training block and a later validation block, automatically carving out a 450-second safety gap (embargo) between them so 5-minute profit labels cannot overlap. Data & Splits"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedHoldoutSplit",
      "arg_name": "val_fraction",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedHoldoutSplit",
      "title": "val_fraction (PurgedHoldoutSplit)",
      "snippet": "Share of the timeline reserved at the end for validation (default 0.25 = final 25%).",
      "keywords": "val_fraction PurgedHoldoutSplit 0.25 Share of the timeline reserved at the end for validation (default 0.25 = final 25%)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedHoldoutSplit",
      "arg_name": "embargo_s",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedHoldoutSplit",
      "title": "embargo_s (PurgedHoldoutSplit)",
      "snippet": "Safety gap in seconds removed between train and validation slices (default 450.0 s = 7.5 min) so nearby order-book events and 5-minute labels cannot leak.",
      "keywords": "embargo_s PurgedHoldoutSplit 450.0 Safety gap in seconds removed between train and validation slices (default 450.0 s = 7.5 min) so nearby order-book events and 5-minute labels cannot leak."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedHoldoutSplit",
      "arg_name": "max_train_window_s",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedHoldoutSplit",
      "title": "max_train_window_s (PurgedHoldoutSplit)",
      "snippet": "Optional cap in seconds on how far back the training window looks (None uses all earlier data).",
      "keywords": "max_train_window_s PurgedHoldoutSplit None Optional cap in seconds on how far back the training window looks (None uses all earlier data)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedHoldoutSplit",
      "arg_name": "allow_sub450_embargo",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedHoldoutSplit",
      "title": "allow_sub450_embargo (PurgedHoldoutSplit)",
      "snippet": "Safety guard preventing tiny embargoes below 450s; set True only on ultra-short synthetic test snippets.",
      "keywords": "allow_sub450_embargo PurgedHoldoutSplit False Safety guard preventing tiny embargoes below 450s; set True only on ultra-short synthetic test snippets."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-PurgedWalkForwardSplit",
      "chapter_id": "data",
      "chapter_title": "API · Data & Splits",
      "title": "PurgedWalkForwardSplit",
      "snippet": "Creates multiple expanding chronological train/validation folds, each separated by a purged embargo gap so you can measure stability across the whole session without peeking forward.",
      "keywords": "PurgedWalkForwardSplit PurgedWalkForwardSplit(n_splits=4, min_train_fraction=0.34, embargo_s=450.0, max_train_window_s=None, allow_sub450_embargo=False) -> None Creates multiple expanding chronological train/validation folds, each separated by a purged embargo gap so you can measure stability across the whole session without peeking forward. Data & Splits"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedWalkForwardSplit",
      "arg_name": "n_splits",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedWalkForwardSplit",
      "title": "n_splits (PurgedWalkForwardSplit)",
      "snippet": "Number of expanding chronological folds to produce (default 4).",
      "keywords": "n_splits PurgedWalkForwardSplit 4 Number of expanding chronological folds to produce (default 4)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedWalkForwardSplit",
      "arg_name": "min_train_fraction",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedWalkForwardSplit",
      "title": "min_train_fraction (PurgedWalkForwardSplit)",
      "snippet": "Minimum fraction of the timeline required in the first training fold (default 0.34).",
      "keywords": "min_train_fraction PurgedWalkForwardSplit 0.34 Minimum fraction of the timeline required in the first training fold (default 0.34)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedWalkForwardSplit",
      "arg_name": "embargo_s",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedWalkForwardSplit",
      "title": "embargo_s (PurgedWalkForwardSplit)",
      "snippet": "Safety gap in seconds dropped between each fold's train and validation slice (default 450.0 s = 7.5 min) so nearby order-book events cannot leak.",
      "keywords": "embargo_s PurgedWalkForwardSplit 450.0 Safety gap in seconds dropped between each fold's train and validation slice (default 450.0 s = 7.5 min) so nearby order-book events cannot leak."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedWalkForwardSplit",
      "arg_name": "max_train_window_s",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedWalkForwardSplit",
      "title": "max_train_window_s (PurgedWalkForwardSplit)",
      "snippet": "Optional rolling maximum width in seconds for training windows (None = expanding from start).",
      "keywords": "max_train_window_s PurgedWalkForwardSplit None Optional rolling maximum width in seconds for training windows (None = expanding from start)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-PurgedWalkForwardSplit",
      "arg_name": "allow_sub450_embargo",
      "chapter_id": "data",
      "chapter_title": "Arg of PurgedWalkForwardSplit",
      "title": "allow_sub450_embargo (PurgedWalkForwardSplit)",
      "snippet": "Safety override flag; keep False in research runs so 300s labels cannot overlap.",
      "keywords": "allow_sub450_embargo PurgedWalkForwardSplit False Safety override flag; keep False in research runs so 300s labels cannot overlap."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-list_registered_models",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "list_registered_models",
      "snippet": "Lists all 34 built-in model architectures registered in tradingOlivie (linear, differential-equation, tree, neural, multimodal, order-flow, mood, and RL families) with their names and descri",
      "keywords": "list_registered_models list_registered_models() -> list[dict[str, str]] Lists all 34 built-in model architectures registered in tradingOlivie (linear, differential-equation, tree, neural, multimodal, order-flow, mood, and RL families) with their names and descriptions. Models, Training & Tuning"
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AutoConfig.for_model",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "AutoConfig.for_model",
      "snippet": "Creates the configuration object for any of the 34 registered model types by name, letting you override hyperparameters cleanly (just like HuggingFace Transformers).",
      "keywords": "AutoConfig.for_model AutoConfig.for_model(model_type, **kwargs) -> OliviePreTrainedConfig Creates the configuration object for any of the 34 registered model types by name, letting you override hyperparameters cleanly (just like HuggingFace Transformers). Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutoConfig.for_model",
      "arg_name": "model_type",
      "chapter_id": "models",
      "chapter_title": "Arg of AutoConfig.for_model",
      "title": "model_type (AutoConfig.for_model)",
      "snippet": "Registered model identifier string (for example 'ridge_langevin', 'kramers_langevin_de', or 'z2_bagged_tree').",
      "keywords": "model_type AutoConfig.for_model (required) Registered model identifier string (for example 'ridge_langevin', 'kramers_langevin_de', or 'z2_bagged_tree')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutoConfig.for_model",
      "arg_name": "kwargs",
      "chapter_id": "models",
      "chapter_title": "Arg of AutoConfig.for_model",
      "title": "kwargs (AutoConfig.for_model)",
      "snippet": "Optional model-specific hyperparameter overrides (such as alpha, hidden_dim, or seed).",
      "keywords": "kwargs AutoConfig.for_model {} Optional model-specific hyperparameter overrides (such as alpha, hidden_dim, or seed)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AutoModel.from_config",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "AutoModel.from_config",
      "snippet": "Instantiates a fresh, untrained trading model from an OliviePreTrainedConfig object so you can train it on your own dataset with .fit().",
      "keywords": "AutoModel.from_config AutoModel.from_config(config, **kwargs) -> OliviePreTrainedModel Instantiates a fresh, untrained trading model from an OliviePreTrainedConfig object so you can train it on your own dataset with .fit(). Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutoModel.from_config",
      "arg_name": "config",
      "chapter_id": "models",
      "chapter_title": "Arg of AutoModel.from_config",
      "title": "config (AutoModel.from_config)",
      "snippet": "Configuration object created by AutoConfig.for_model(...) or a specific *Config class.",
      "keywords": "config AutoModel.from_config (required) Configuration object created by AutoConfig.for_model(...) or a specific *Config class."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutoModel.from_config",
      "arg_name": "kwargs",
      "chapter_id": "models",
      "chapter_title": "Arg of AutoModel.from_config",
      "title": "kwargs (AutoModel.from_config)",
      "snippet": "Optional extra constructor arguments forwarded to the model class (for example device='cpu').",
      "keywords": "kwargs AutoModel.from_config {} Optional extra constructor arguments forwarded to the model class (for example device='cpu')."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AutoModel.from_pretrained",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "AutoModel.from_pretrained",
      "snippet": "Loads a saved model checkpoint from a local folder (safetensors + JSON config, zero pickle) or a named built-in preset so you can predict immediately.",
      "keywords": "AutoModel.from_pretrained AutoModel.from_pretrained(pretrained_model_name_or_path, config=None, device='cpu', **kwargs) -> OliviePreTrainedModel Loads a saved model checkpoint from a local folder (safetensors + JSON config, zero pickle) or a named built-in preset so you can predict immediately. Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutoModel.from_pretrained",
      "arg_name": "pretrained_model_name_or_path",
      "chapter_id": "models",
      "chapter_title": "Arg of AutoModel.from_pretrained",
      "title": "pretrained_model_name_or_path (AutoModel.from_pretrained)",
      "snippet": "Local checkpoint directory created by .save_pretrained(...) or a built-in preset name.",
      "keywords": "pretrained_model_name_or_path AutoModel.from_pretrained (required) Local checkpoint directory created by .save_pretrained(...) or a built-in preset name."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutoModel.from_pretrained",
      "arg_name": "config",
      "chapter_id": "models",
      "chapter_title": "Arg of AutoModel.from_pretrained",
      "title": "config (AutoModel.from_pretrained)",
      "snippet": "Optional explicit config override (leave None to read config.json from the checkpoint).",
      "keywords": "config AutoModel.from_pretrained None Optional explicit config override (leave None to read config.json from the checkpoint)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutoModel.from_pretrained",
      "arg_name": "device",
      "chapter_id": "models",
      "chapter_title": "Arg of AutoModel.from_pretrained",
      "title": "device (AutoModel.from_pretrained)",
      "snippet": "Device to load weights onto ('cpu', 'cuda', or 'mps').",
      "keywords": "device AutoModel.from_pretrained 'cpu' Device to load weights onto ('cpu', 'cuda', or 'mps')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutoModel.from_pretrained",
      "arg_name": "kwargs",
      "chapter_id": "models",
      "chapter_title": "Arg of AutoModel.from_pretrained",
      "title": "kwargs (AutoModel.from_pretrained)",
      "snippet": "Optional extra loader arguments forwarded to the model class.",
      "keywords": "kwargs AutoModel.from_pretrained {} Optional extra loader arguments forwarded to the model class."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "OliviePreTrainedModel.fit",
      "snippet": "Trains a model on labeled market snapshots and (by default) fits its causal probability/scale calibrator so predicted basis-point edges are properly scaled before trading.",
      "keywords": "OliviePreTrainedModel.fit OliviePreTrainedModel.fit(data, eval_data=None, regime='oneday', epochs=None, batch_size=None, learning_rate=None, report_to='none', project_name='trading-olivie', run_name=None, calibrate=True, **kwargs) -> Self Trains a model on labeled market snapshots and (by default) fits its causal probability/scale calibrator so predicted basis-point edges are properly scaled before trading. Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "data",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "data (OliviePreTrainedModel.fit)",
      "snippet": "Training MarketDataset (with labels included) or sequence of DayTapes.",
      "keywords": "data OliviePreTrainedModel.fit (required) Training MarketDataset (with labels included) or sequence of DayTapes."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "eval_data",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "eval_data (OliviePreTrainedModel.fit)",
      "snippet": "Optional separate validation MarketDataset used to monitor validation loss during training.",
      "keywords": "eval_data OliviePreTrainedModel.fit None Optional separate validation MarketDataset used to monitor validation loss during training."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "regime",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "regime (OliviePreTrainedModel.fit)",
      "snippet": "Training regime tag ('oneday' or 'multiday') controlling default calibration and feature settings.",
      "keywords": "regime OliviePreTrainedModel.fit 'oneday' Training regime tag ('oneday' or 'multiday') controlling default calibration and feature settings."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "epochs",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "epochs (OliviePreTrainedModel.fit)",
      "snippet": "Optional number of training passes for neural models (None uses the model's recommended default).",
      "keywords": "epochs OliviePreTrainedModel.fit None Optional number of training passes for neural models (None uses the model's recommended default)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "batch_size",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "batch_size (OliviePreTrainedModel.fit)",
      "snippet": "Optional mini-batch size for neural training (None uses the model's default).",
      "keywords": "batch_size OliviePreTrainedModel.fit None Optional mini-batch size for neural training (None uses the model's default)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "learning_rate",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "learning_rate (OliviePreTrainedModel.fit)",
      "snippet": "Optional optimizer learning rate override for gradient-trained models.",
      "keywords": "learning_rate OliviePreTrainedModel.fit None Optional optimizer learning rate override for gradient-trained models."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "report_to",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "report_to (OliviePreTrainedModel.fit)",
      "snippet": "Optional experiment tracker ('none' disables external logging).",
      "keywords": "report_to OliviePreTrainedModel.fit 'none' Optional experiment tracker ('none' disables external logging)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "project_name",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "project_name (OliviePreTrainedModel.fit)",
      "snippet": "Experiment project label used only when report_to is enabled.",
      "keywords": "project_name OliviePreTrainedModel.fit 'trading-olivie' Experiment project label used only when report_to is enabled."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "run_name",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "run_name (OliviePreTrainedModel.fit)",
      "snippet": "Optional human-readable run name for logging.",
      "keywords": "run_name OliviePreTrainedModel.fit None Optional human-readable run name for logging."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "calibrate",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "calibrate (OliviePreTrainedModel.fit)",
      "snippet": "If True (recommended), fits the post-prediction calibrator on the training data.",
      "keywords": "calibrate OliviePreTrainedModel.fit True If True (recommended), fits the post-prediction calibrator on the training data."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.fit",
      "arg_name": "kwargs",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.fit",
      "title": "kwargs (OliviePreTrainedModel.fit)",
      "snippet": "Optional model-specific training overrides.",
      "keywords": "kwargs OliviePreTrainedModel.fit {} Optional model-specific training overrides."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-OliviePreTrainedModel.predict",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "OliviePreTrainedModel.predict",
      "snippet": "Runs inference on a MarketDataset or DayTapes and returns predicted profit edges (in bp) across buy/sell sides, 5 ms / 50 ms one-way latencies, and six limit-price tick offsets — ready for .",
      "keywords": "OliviePreTrainedModel.predict OliviePreTrainedModel.predict(inputs=None, calibrate=True, fee_bp=0.5, batch_size=8192, return_dict=True, **kwargs) -> ModelPrediction | np.ndarray Runs inference on a MarketDataset or DayTapes and returns predicted profit edges (in bp) across buy/sell sides, 5 ms / 50 ms one-way latencies, and six limit-price tick offsets — ready for .to_decisions(). Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.predict",
      "arg_name": "inputs",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.predict",
      "title": "inputs (OliviePreTrainedModel.predict)",
      "snippet": "MarketDataset, DayTapes, or raw feature array to score.",
      "keywords": "inputs OliviePreTrainedModel.predict None MarketDataset, DayTapes, or raw feature array to score."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.predict",
      "arg_name": "calibrate",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.predict",
      "title": "calibrate (OliviePreTrainedModel.predict)",
      "snippet": "If True, applies the model's fitted calibrator so edge numbers are properly scaled in basis points.",
      "keywords": "calibrate OliviePreTrainedModel.predict True If True, applies the model's fitted calibrator so edge numbers are properly scaled in basis points."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.predict",
      "arg_name": "fee_bp",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.predict",
      "title": "fee_bp (OliviePreTrainedModel.predict)",
      "snippet": "Reference trading fee in basis points used to compute quick diagnostic tradeability flags.",
      "keywords": "fee_bp OliviePreTrainedModel.predict 0.5 Reference trading fee in basis points used to compute quick diagnostic tradeability flags."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.predict",
      "arg_name": "batch_size",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.predict",
      "title": "batch_size (OliviePreTrainedModel.predict)",
      "snippet": "Number of snapshots processed per inference chunk (default 8192 keeps memory low).",
      "keywords": "batch_size OliviePreTrainedModel.predict 8192 Number of snapshots processed per inference chunk (default 8192 keeps memory low)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.predict",
      "arg_name": "return_dict",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.predict",
      "title": "return_dict (OliviePreTrainedModel.predict)",
      "snippet": "If True (default), returns a rich ModelPrediction with .to_decisions(); if False, returns a plain NumPy ndarray.",
      "keywords": "return_dict OliviePreTrainedModel.predict True If True (default), returns a rich ModelPrediction with .to_decisions(); if False, returns a plain NumPy ndarray."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.predict",
      "arg_name": "kwargs",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.predict",
      "title": "kwargs (OliviePreTrainedModel.predict)",
      "snippet": "Optional model-specific inference options.",
      "keywords": "kwargs OliviePreTrainedModel.predict {} Optional model-specific inference options."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-OliviePreTrainedModel.evaluate",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "OliviePreTrainedModel.evaluate",
      "snippet": "Computes predictive accuracy metrics (such as mean squared error, rank correlation / IC, and directional accuracy) comparing a fitted model's forecasts against labeled ground-truth edges.",
      "keywords": "OliviePreTrainedModel.evaluate OliviePreTrainedModel.evaluate(data, regime='oneday', batch_size=8192, processor=None) -> dict[str, float] Computes predictive accuracy metrics (such as mean squared error, rank correlation / IC, and directional accuracy) comparing a fitted model's forecasts against labeled ground-truth edges. Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.evaluate",
      "arg_name": "data",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.evaluate",
      "title": "data (OliviePreTrainedModel.evaluate)",
      "snippet": "Labeled MarketDataset to evaluate on.",
      "keywords": "data OliviePreTrainedModel.evaluate (required) Labeled MarketDataset to evaluate on."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.evaluate",
      "arg_name": "regime",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.evaluate",
      "title": "regime (OliviePreTrainedModel.evaluate)",
      "snippet": "Evaluation regime label ('oneday' or 'multiday').",
      "keywords": "regime OliviePreTrainedModel.evaluate 'oneday' Evaluation regime label ('oneday' or 'multiday')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.evaluate",
      "arg_name": "batch_size",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.evaluate",
      "title": "batch_size (OliviePreTrainedModel.evaluate)",
      "snippet": "Batch size for batched scoring (default 8192).",
      "keywords": "batch_size OliviePreTrainedModel.evaluate 8192 Batch size for batched scoring (default 8192)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.evaluate",
      "arg_name": "processor",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.evaluate",
      "title": "processor (OliviePreTrainedModel.evaluate)",
      "snippet": "Optional custom feature processor (None uses the model's own fitted processor).",
      "keywords": "processor OliviePreTrainedModel.evaluate None Optional custom feature processor (None uses the model's own fitted processor)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-OliviePreTrainedModel.backtest",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "OliviePreTrainedModel.backtest",
      "snippet": "Replays a fitted model through the exact-replay exchange simulator across fee and latency scenarios (enforcing +/-$1M inventory cap, liquidity memory, and end-of-day flattening).",
      "keywords": "OliviePreTrainedModel.backtest OliviePreTrainedModel.backtest(tapes_or_days=None, controller='auto', scenarios=('base', 'higher_fees', 'longer_delay', 'combined_stress'), clock_mode='exchange', enable_deribit=None, **kwargs) -> BacktestReport Replays a fitted model through the exact-replay exchange simulator across fee and latency scenarios (enforcing +/-$1M inventory cap, liquidity memory, and end-of-day flattening). Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.backtest",
      "arg_name": "tapes_or_days",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.backtest",
      "title": "tapes_or_days (OliviePreTrainedModel.backtest)",
      "snippet": "DayTapes object, list of DayTapes, or dict mapping day strings to DayTapes.",
      "keywords": "tapes_or_days OliviePreTrainedModel.backtest None DayTapes object, list of DayTapes, or dict mapping day strings to DayTapes."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.backtest",
      "arg_name": "controller",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.backtest",
      "title": "controller (OliviePreTrainedModel.backtest)",
      "snippet": "Execution controller preset ('auto' picks the matching default controller for the model).",
      "keywords": "controller OliviePreTrainedModel.backtest 'auto' Execution controller preset ('auto' picks the matching default controller for the model)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.backtest",
      "arg_name": "scenarios",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.backtest",
      "title": "scenarios (OliviePreTrainedModel.backtest)",
      "snippet": "Tuple of fee/latency stress scenarios to replay (default: base, higher_fees, longer_delay, combined_stress).",
      "keywords": "scenarios OliviePreTrainedModel.backtest ('base', 'higher_fees', 'longer_delay', 'combined_stress') Tuple of fee/latency stress scenarios to replay (default: base, higher_fees, longer_delay, combined_stress)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.backtest",
      "arg_name": "clock_mode",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.backtest",
      "title": "clock_mode (OliviePreTrainedModel.backtest)",
      "snippet": "Timestamp clock used for order arrivals ('exchange' is the official strict audit clock).",
      "keywords": "clock_mode OliviePreTrainedModel.backtest 'exchange' Timestamp clock used for order arrivals ('exchange' is the official strict audit clock)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.backtest",
      "arg_name": "enable_deribit",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.backtest",
      "title": "enable_deribit (OliviePreTrainedModel.backtest)",
      "snippet": "Whether to allow Deribit secondary-venue fills (None auto-detects from tapes).",
      "keywords": "enable_deribit OliviePreTrainedModel.backtest None Whether to allow Deribit secondary-venue fills (None auto-detects from tapes)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OliviePreTrainedModel.backtest",
      "arg_name": "kwargs",
      "chapter_id": "models",
      "chapter_title": "Arg of OliviePreTrainedModel.backtest",
      "title": "kwargs (OliviePreTrainedModel.backtest)",
      "snippet": "Optional simulator overrides (such as memory_s or initial_cash).",
      "keywords": "kwargs OliviePreTrainedModel.backtest {} Optional simulator overrides (such as memory_s or initial_cash)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-select_finetune_predict",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "select_finetune_predict",
      "snippet": "One-call helper that screens candidate models on purged folds, lightly fine-tunes the winner on an adaptation split, and returns calibrated predictions on your test set.",
      "keywords": "select_finetune_predict select_finetune_predict(train, adapt, test, candidates=None, criterion='worst_fold', folds=4, epochs=1, learning_rate=0.0002, device='cpu', seed=7) -> ModelPrediction One-call helper that screens candidate models on purged folds, lightly fine-tunes the winner on an adaptation split, and returns calibrated predictions on your test set. Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "train",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "train (select_finetune_predict)",
      "snippet": "Initial historical training MarketDataset.",
      "keywords": "train select_finetune_predict (required) Initial historical training MarketDataset."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "adapt",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "adapt (select_finetune_predict)",
      "snippet": "Recent labeled MarketDataset used to pick the best candidate and lightly fine-tune it.",
      "keywords": "adapt select_finetune_predict (required) Recent labeled MarketDataset used to pick the best candidate and lightly fine-tune it."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "test",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "test (select_finetune_predict)",
      "snippet": "Target MarketDataset to generate predictions for (labels not used).",
      "keywords": "test select_finetune_predict (required) Target MarketDataset to generate predictions for (labels not used)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "candidates",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "candidates (select_finetune_predict)",
      "snippet": "Optional dict mapping candidate names to OliviePreTrainedConfig objects (None uses the default fast pool).",
      "keywords": "candidates select_finetune_predict None Optional dict mapping candidate names to OliviePreTrainedConfig objects (None uses the default fast pool)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "criterion",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "criterion (select_finetune_predict)",
      "snippet": "Ranking rule for picking the winner ('worst_fold' favors consistent stability across folds).",
      "keywords": "criterion select_finetune_predict 'worst_fold' Ranking rule for picking the winner ('worst_fold' favors consistent stability across folds)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "folds",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "folds (select_finetune_predict)",
      "snippet": "Number of purged validation folds used to compare candidates (default 4).",
      "keywords": "folds select_finetune_predict 4 Number of purged validation folds used to compare candidates (default 4)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "epochs",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "epochs (select_finetune_predict)",
      "snippet": "Number of gentle fine-tuning epochs on the adaptation set (default 1 prevents overfitting).",
      "keywords": "epochs select_finetune_predict 1 Number of gentle fine-tuning epochs on the adaptation set (default 1 prevents overfitting)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "learning_rate",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "learning_rate (select_finetune_predict)",
      "snippet": "Small learning rate used during fine-tuning (default 0.0002).",
      "keywords": "learning_rate select_finetune_predict 0.0002 Small learning rate used during fine-tuning (default 0.0002)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "device",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "device (select_finetune_predict)",
      "snippet": "Compute device ('cpu', 'cuda', or 'mps').",
      "keywords": "device select_finetune_predict 'cpu' Compute device ('cpu', 'cuda', or 'mps')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-select_finetune_predict",
      "arg_name": "seed",
      "chapter_id": "models",
      "chapter_title": "Arg of select_finetune_predict",
      "title": "seed (select_finetune_predict)",
      "snippet": "Random seed for deterministic selection and fine-tuning.",
      "keywords": "seed select_finetune_predict 7 Random seed for deterministic selection and fine-tuning."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AdaptiveMethodSelector",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "AdaptiveMethodSelector",
      "snippet": "Full automated model-selection and ensemble-weighting engine: runs purged cross-validation, Model Confidence Sets (MCS), correlation clustering, and empirical-Bayes shrinkage to build a robu",
      "keywords": "AdaptiveMethodSelector AdaptiveMethodSelector(config=None, calibrator_kwargs=None, base_controller=None, processor=None, **overrides) -> None Full automated model-selection and ensemble-weighting engine: runs purged cross-validation, Model Confidence Sets (MCS), correlation clustering, and empirical-Bayes shrinkage to build a robust weighted blend without peeking at test days. Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AdaptiveMethodSelector",
      "arg_name": "config",
      "chapter_id": "models",
      "chapter_title": "Arg of AdaptiveMethodSelector",
      "title": "config (AdaptiveMethodSelector)",
      "snippet": "Optional SelectorConfig controlling the candidate pool, CV folds, MCS alpha, and shrinkage.",
      "keywords": "config AdaptiveMethodSelector None Optional SelectorConfig controlling the candidate pool, CV folds, MCS alpha, and shrinkage."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AdaptiveMethodSelector",
      "arg_name": "calibrator_kwargs",
      "chapter_id": "models",
      "chapter_title": "Arg of AdaptiveMethodSelector",
      "title": "calibrator_kwargs (AdaptiveMethodSelector)",
      "snippet": "Optional dictionary of settings forwarded to the internal edge calibrator.",
      "keywords": "calibrator_kwargs AdaptiveMethodSelector None Optional dictionary of settings forwarded to the internal edge calibrator."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AdaptiveMethodSelector",
      "arg_name": "base_controller",
      "chapter_id": "models",
      "chapter_title": "Arg of AdaptiveMethodSelector",
      "title": "base_controller (AdaptiveMethodSelector)",
      "snippet": "Optional execution controller instance used when tuning controller margins.",
      "keywords": "base_controller AdaptiveMethodSelector None Optional execution controller instance used when tuning controller margins."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AdaptiveMethodSelector",
      "arg_name": "processor",
      "chapter_id": "models",
      "chapter_title": "Arg of AdaptiveMethodSelector",
      "title": "processor (AdaptiveMethodSelector)",
      "snippet": "Optional shared feature processor applied across all candidate models.",
      "keywords": "processor AdaptiveMethodSelector None Optional shared feature processor applied across all candidate models."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AdaptiveMethodSelector",
      "arg_name": "overrides",
      "chapter_id": "models",
      "chapter_title": "Arg of AdaptiveMethodSelector",
      "title": "overrides (AdaptiveMethodSelector)",
      "snippet": "Optional keyword overrides applied directly on top of SelectorConfig fields (for example seed=7).",
      "keywords": "overrides AdaptiveMethodSelector {} Optional keyword overrides applied directly on top of SelectorConfig fields (for example seed=7)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-SelectorConfig",
      "chapter_id": "models",
      "chapter_title": "API · Models, Training & Tuning",
      "title": "SelectorConfig",
      "snippet": "Complete configuration dataclass for AdaptiveMethodSelector — controls the candidate pool, purged cross-validation embargo, successive halving, Model Confidence Set screening, clustering, an",
      "keywords": "SelectorConfig SelectorConfig(catalog='champion_10', include_param_grid=True, max_configs_per_method=3, cv='purged_kfold', n_splits=6, embargo_s=450.0, allow_sub450_embargo=False, search_strategy='halving', halving_factor=3, rung0_splits=2, rung0_step_fraction=0.35, min_survivors=6, preserve_pillar_diversity=True, selection_mode='scenario_mcs_cluster', mcs_alpha=0.2, mcs_subblocks=12, mcs_n_boot=1000, cluster_threshold=0.95, cluster_max_factor=1.25, eb_shrink=0.45, paired_eb=True, max_weight_multiple=2.0, hurdle_loss_weight=0.5, ic_loss_weight=0.3, hurdle_offset_lowfee_bp=0.5, hurdle_offset_highfee_bp=0.35, recency_halflife_hours=None, adaptive_recency=True, enable_output_clip=True, output_clip_tail_q=0.001, enable_domain_gate=False, recalibration_mode='none', recal_prior_share=0.5, recal_highfee_prior_share=0.15, recal_tail_slope=0.75, recal_linear_blend=0.25, recal_margin_shift_bp=None, tune_controller_margins=False, controller_margin_shifts_bp=(-0.25, 0.0, 0.25, 0.5), n_inner_bags=1, device='cpu', seed=42) -> None Complete configuration dataclass for AdaptiveMethodSelector — controls the candidate pool, purged cross-validation embargo, successive halving, Model Confidence Set screening, clustering, and causal online recalibration. Models, Training & Tuning"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "catalog",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "catalog (SelectorConfig)",
      "snippet": "Named preset pool of candidate models to test (for example 'champion_10' for the core 10-family benchmark pool).",
      "keywords": "catalog SelectorConfig 'champion_10' Named preset pool of candidate models to test (for example 'champion_10' for the core 10-family benchmark pool)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "include_param_grid",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "include_param_grid (SelectorConfig)",
      "snippet": "If True, also tests small hyperparameter variations for each model instead of only its default settings.",
      "keywords": "include_param_grid SelectorConfig True If True, also tests small hyperparameter variations for each model instead of only its default settings."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "max_configs_per_method",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "max_configs_per_method (SelectorConfig)",
      "snippet": "Maximum number of hyperparameter configurations kept per model family so search stays fast and balanced.",
      "keywords": "max_configs_per_method SelectorConfig 3 Maximum number of hyperparameter configurations kept per model family so search stays fast and balanced."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "cv",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "cv (SelectorConfig)",
      "snippet": "Time-ordered cross-validation rule used during selection ('purged_kfold' inserts a safety gap between train and validation slices).",
      "keywords": "cv SelectorConfig 'purged_kfold' Time-ordered cross-validation rule used during selection ('purged_kfold' inserts a safety gap between train and validation slices)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "n_splits",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "n_splits (SelectorConfig)",
      "snippet": "Number of time-ordered held-out validation folds used to measure stability across the session.",
      "keywords": "n_splits SelectorConfig 6 Number of time-ordered held-out validation folds used to measure stability across the session."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "embargo_s",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "embargo_s (SelectorConfig)",
      "snippet": "Safety gap in seconds dropped between train and validation slices (450 s = 7.5 min) so nearby order-book events and 5-minute profit labels cannot leak.",
      "keywords": "embargo_s SelectorConfig 450.0 Safety gap in seconds dropped between train and validation slices (450 s = 7.5 min) so nearby order-book events and 5-minute profit labels cannot leak."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "allow_sub450_embargo",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "allow_sub450_embargo (SelectorConfig)",
      "snippet": "Safety override flag. Keep False in real studies; set True only in tiny unit tests with very short synthetic tapes.",
      "keywords": "allow_sub450_embargo SelectorConfig False Safety override flag. Keep False in real studies; set True only in tiny unit tests with very short synthetic tapes."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "search_strategy",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "search_strategy (SelectorConfig)",
      "snippet": "How weak candidates are eliminated early ('halving' drops lower-scoring models on smaller subsets first to save compute).",
      "keywords": "search_strategy SelectorConfig 'halving' How weak candidates are eliminated early ('halving' drops lower-scoring models on smaller subsets first to save compute)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "halving_factor",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "halving_factor (SelectorConfig)",
      "snippet": "Keep ratio at each screening round (3 keeps the top one-third of candidates each round).",
      "keywords": "halving_factor SelectorConfig 3 Keep ratio at each screening round (3 keeps the top one-third of candidates each round)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "rung0_splits",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "rung0_splits (SelectorConfig)",
      "snippet": "Number of quick initial folds scored in the first screening round.",
      "keywords": "rung0_splits SelectorConfig 2 Number of quick initial folds scored in the first screening round."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "rung0_step_fraction",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "rung0_step_fraction (SelectorConfig)",
      "snippet": "Fraction of training steps used in the first screening round to quickly eliminate weak models.",
      "keywords": "rung0_step_fraction SelectorConfig 0.35 Fraction of training steps used in the first screening round to quickly eliminate weak models."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "min_survivors",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "min_survivors (SelectorConfig)",
      "snippet": "Minimum number of models kept alive after screening so the final blend stays diverse.",
      "keywords": "min_survivors SelectorConfig 6 Minimum number of models kept alive after screening so the final blend stays diverse."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "preserve_pillar_diversity",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "preserve_pillar_diversity (SelectorConfig)",
      "snippet": "If True, keeps at least one representative from each model family (linear, tree, neural, physics equations) when pruning.",
      "keywords": "preserve_pillar_diversity SelectorConfig True If True, keeps at least one representative from each model family (linear, tree, neural, physics equations) when pruning."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "selection_mode",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "selection_mode (SelectorConfig)",
      "snippet": "Rule for weighting surviving models ('scenario_mcs_cluster' uses statistical Model Confidence Sets plus correlation clustering).",
      "keywords": "selection_mode SelectorConfig 'scenario_mcs_cluster' Rule for weighting surviving models ('scenario_mcs_cluster' uses statistical Model Confidence Sets plus correlation clustering)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "mcs_alpha",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "mcs_alpha (SelectorConfig)",
      "snippet": "Statistical cutoff for the Model Confidence Set test (0.20 drops models that lag the leaders at 80% confidence).",
      "keywords": "mcs_alpha SelectorConfig 0.2 Statistical cutoff for the Model Confidence Set test (0.20 drops models that lag the leaders at 80% confidence)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "mcs_subblocks",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "mcs_subblocks (SelectorConfig)",
      "snippet": "Number of contiguous time chunks used when resampling blocks to test whether two models truly differ.",
      "keywords": "mcs_subblocks SelectorConfig 12 Number of contiguous time chunks used when resampling blocks to test whether two models truly differ."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "mcs_n_boot",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "mcs_n_boot (SelectorConfig)",
      "snippet": "Number of bootstrap resamples used to compute Model Confidence Set p-values (higher gives steadier p-values).",
      "keywords": "mcs_n_boot SelectorConfig 1000 Number of bootstrap resamples used to compute Model Confidence Set p-values (higher gives steadier p-values)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "cluster_threshold",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "cluster_threshold (SelectorConfig)",
      "snippet": "Correlation cutoff above which two very similar models are grouped together so near-duplicates do not get double weight.",
      "keywords": "cluster_threshold SelectorConfig 0.95 Correlation cutoff above which two very similar models are grouped together so near-duplicates do not get double weight."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "cluster_max_factor",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "cluster_max_factor (SelectorConfig)",
      "snippet": "Upper cap on how much weight any single correlated cluster can receive compared to an equal share.",
      "keywords": "cluster_max_factor SelectorConfig 1.25 Upper cap on how much weight any single correlated cluster can receive compared to an equal share."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "eb_shrink",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "eb_shrink (SelectorConfig)",
      "snippet": "Shrinkage strength (0..1) pulling noisy single-fold scores gently toward the group average (empirical-Bayes smoothing).",
      "keywords": "eb_shrink SelectorConfig 0.45 Shrinkage strength (0..1) pulling noisy single-fold scores gently toward the group average (empirical-Bayes smoothing)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "paired_eb",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "paired_eb (SelectorConfig)",
      "snippet": "If True, smooths head-to-head differences between models on the exact same validation folds rather than raw scores.",
      "keywords": "paired_eb SelectorConfig True If True, smooths head-to-head differences between models on the exact same validation folds rather than raw scores."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "max_weight_multiple",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "max_weight_multiple (SelectorConfig)",
      "snippet": "Caps any single model's blend weight at this multiple of equal weighting so one lucky fold cannot dominate.",
      "keywords": "max_weight_multiple SelectorConfig 2.0 Caps any single model's blend weight at this multiple of equal weighting so one lucky fold cannot dominate."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "hurdle_loss_weight",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "hurdle_loss_weight (SelectorConfig)",
      "snippet": "Weight placed on accurately scoring high-edge tradeable moments above the fee hurdle.",
      "keywords": "hurdle_loss_weight SelectorConfig 0.5 Weight placed on accurately scoring high-edge tradeable moments above the fee hurdle."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "ic_loss_weight",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "ic_loss_weight (SelectorConfig)",
      "snippet": "Weight placed on rank correlation (Information Coefficient — how well predicted rankings match actual realized profits).",
      "keywords": "ic_loss_weight SelectorConfig 0.3 Weight placed on rank correlation (Information Coefficient — how well predicted rankings match actual realized profits)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "hurdle_offset_lowfee_bp",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "hurdle_offset_lowfee_bp (SelectorConfig)",
      "snippet": "Minimum profit threshold (bp) used to score tradeable signals under low-fee conditions (0.50 bp BitMEX base fee).",
      "keywords": "hurdle_offset_lowfee_bp SelectorConfig 0.5 Minimum profit threshold (bp) used to score tradeable signals under low-fee conditions (0.50 bp BitMEX base fee)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "hurdle_offset_highfee_bp",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "hurdle_offset_highfee_bp (SelectorConfig)",
      "snippet": "Higher profit threshold (bp) used to score tradeable signals under higher-fee stress (1.75 bp BitMEX higher_fees scenario).",
      "keywords": "hurdle_offset_highfee_bp SelectorConfig 0.35 Higher profit threshold (bp) used to score tradeable signals under higher-fee stress (1.75 bp BitMEX higher_fees scenario)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "recency_halflife_hours",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "recency_halflife_hours (SelectorConfig)",
      "snippet": "Optional decay half-life in hours to weight newer training samples more heavily (None weights all samples equally).",
      "keywords": "recency_halflife_hours SelectorConfig None Optional decay half-life in hours to weight newer training samples more heavily (None weights all samples equally)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "adaptive_recency",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "adaptive_recency (SelectorConfig)",
      "snippet": "If True, automatically increases recency weighting when intraday market drift is detected.",
      "keywords": "adaptive_recency SelectorConfig True If True, automatically increases recency weighting when intraday market drift is detected."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "enable_output_clip",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "enable_output_clip (SelectorConfig)",
      "snippet": "If True, caps extreme tail edge predictions so rare outlier ticks cannot trigger oversized orders.",
      "keywords": "enable_output_clip SelectorConfig True If True, caps extreme tail edge predictions so rare outlier ticks cannot trigger oversized orders."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "output_clip_tail_q",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "output_clip_tail_q (SelectorConfig)",
      "snippet": "Tail percentile cutoff (0.001 = top/bottom 0.1%) used when output clipping is enabled.",
      "keywords": "output_clip_tail_q SelectorConfig 0.001 Tail percentile cutoff (0.001 = top/bottom 0.1%) used when output clipping is enabled."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "enable_domain_gate",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "enable_domain_gate (SelectorConfig)",
      "snippet": "If True, turns on an optional news/multimodal gating layer inside the selector pipeline.",
      "keywords": "enable_domain_gate SelectorConfig False If True, turns on an optional news/multimodal gating layer inside the selector pipeline."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "recalibration_mode",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "recalibration_mode (SelectorConfig)",
      "snippet": "Optional causal post-fit score calibration mode ('none', linear scaling, or tail-slope adjustment).",
      "keywords": "recalibration_mode SelectorConfig 'none' Optional causal post-fit score calibration mode ('none', linear scaling, or tail-slope adjustment)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "recal_prior_share",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "recal_prior_share (SelectorConfig)",
      "snippet": "Weight kept on the fit-day baseline curve when updating calibration online (0.5 = 50% prior, 50% live updates).",
      "keywords": "recal_prior_share SelectorConfig 0.5 Weight kept on the fit-day baseline curve when updating calibration online (0.5 = 50% prior, 50% live updates)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "recal_highfee_prior_share",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "recal_highfee_prior_share (SelectorConfig)",
      "snippet": "Fit-day baseline retention weight specifically for higher-fee calibration regimes.",
      "keywords": "recal_highfee_prior_share SelectorConfig 0.15 Fit-day baseline retention weight specifically for higher-fee calibration regimes."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "recal_tail_slope",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "recal_tail_slope (SelectorConfig)",
      "snippet": "Slope multiplier applied to extreme tail edges during recalibration to curb overconfidence.",
      "keywords": "recal_tail_slope SelectorConfig 0.75 Slope multiplier applied to extreme tail edges during recalibration to curb overconfidence."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "recal_linear_blend",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "recal_linear_blend (SelectorConfig)",
      "snippet": "Blend factor (0..1) mixing raw predictions with recalibrated predictions.",
      "keywords": "recal_linear_blend SelectorConfig 0.25 Blend factor (0..1) mixing raw predictions with recalibrated predictions."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "recal_margin_shift_bp",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "recal_margin_shift_bp (SelectorConfig)",
      "snippet": "Optional manual basis-point hurdle shift added after recalibration (None chooses automatically).",
      "keywords": "recal_margin_shift_bp SelectorConfig None Optional manual basis-point hurdle shift added after recalibration (None chooses automatically)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "tune_controller_margins",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "tune_controller_margins (SelectorConfig)",
      "snippet": "If True, also tests small execution fee-hurdle shifts on validation folds.",
      "keywords": "tune_controller_margins SelectorConfig False If True, also tests small execution fee-hurdle shifts on validation folds."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "controller_margin_shifts_bp",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "controller_margin_shifts_bp (SelectorConfig)",
      "snippet": "Candidate fee-hurdle shifts in basis points tested when tune_controller_margins=True.",
      "keywords": "controller_margin_shifts_bp SelectorConfig (-0.25, 0.0, 0.25, 0.5) Candidate fee-hurdle shifts in basis points tested when tune_controller_margins=True."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "n_inner_bags",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "n_inner_bags (SelectorConfig)",
      "snippet": "Number of inner resampled models averaged per candidate to lower variance (1 = single fit).",
      "keywords": "n_inner_bags SelectorConfig 1 Number of inner resampled models averaged per candidate to lower variance (1 = single fit)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "device",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "device (SelectorConfig)",
      "snippet": "Compute device for PyTorch models ('cpu', 'cuda', or 'mps').",
      "keywords": "device SelectorConfig 'cpu' Compute device for PyTorch models ('cpu', 'cuda', or 'mps')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SelectorConfig",
      "arg_name": "seed",
      "chapter_id": "models",
      "chapter_title": "Arg of SelectorConfig",
      "title": "seed (SelectorConfig)",
      "snippet": "Random seed ensuring repeatable splits, weight initialization, and resampling.",
      "keywords": "seed SelectorConfig 42 Random seed ensuring repeatable splits, weight initialization, and resampling."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-TradingStrategy.from_pretrained",
      "chapter_id": "strategies",
      "chapter_title": "API · Strategies & Adaptive XL",
      "title": "TradingStrategy.from_pretrained",
      "snippet": "Loads a complete ready-to-trade strategy (model + calibrator + execution controller) from a published checkpoint name or local directory in one line.",
      "keywords": "TradingStrategy.from_pretrained TradingStrategy.from_pretrained(name_or_path='olivie/multimodal-dp-champion', device='auto', prefer_local_champion=True, require_champion_weights=False, **kwargs) -> Self Loads a complete ready-to-trade strategy (model + calibrator + execution controller) from a published checkpoint name or local directory in one line. Strategies & Adaptive XL"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_pretrained",
      "arg_name": "name_or_path",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_pretrained",
      "title": "name_or_path (TradingStrategy.from_pretrained)",
      "snippet": "Published preset ID (default 'olivie/multimodal-dp-champion') or local checkpoint directory.",
      "keywords": "name_or_path TradingStrategy.from_pretrained 'olivie/multimodal-dp-champion' Published preset ID (default 'olivie/multimodal-dp-champion') or local checkpoint directory."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_pretrained",
      "arg_name": "device",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_pretrained",
      "title": "device (TradingStrategy.from_pretrained)",
      "snippet": "Compute device ('auto' picks CPU/GPU cleanly, or pass 'cpu' explicitly).",
      "keywords": "device TradingStrategy.from_pretrained 'auto' Compute device ('auto' picks CPU/GPU cleanly, or pass 'cpu' explicitly)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_pretrained",
      "arg_name": "prefer_local_champion",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_pretrained",
      "title": "prefer_local_champion (TradingStrategy.from_pretrained)",
      "snippet": "If True, checks bundled local champion weights before attempting any remote download.",
      "keywords": "prefer_local_champion TradingStrategy.from_pretrained True If True, checks bundled local champion weights before attempting any remote download."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_pretrained",
      "arg_name": "require_champion_weights",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_pretrained",
      "title": "require_champion_weights (TradingStrategy.from_pretrained)",
      "snippet": "If True, raises an error instead of falling back if champion weights are not present locally.",
      "keywords": "require_champion_weights TradingStrategy.from_pretrained False If True, raises an error instead of falling back if champion weights are not present locally."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_pretrained",
      "arg_name": "kwargs",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_pretrained",
      "title": "kwargs (TradingStrategy.from_pretrained)",
      "snippet": "Optional overrides forwarded to the underlying model and controller.",
      "keywords": "kwargs TradingStrategy.from_pretrained {} Optional overrides forwarded to the underlying model and controller."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-TradingStrategy.from_regime",
      "chapter_id": "strategies",
      "chapter_title": "API · Strategies & Adaptive XL",
      "title": "TradingStrategy.from_regime",
      "snippet": "Builds a fresh TradingStrategy pre-configured for a chosen trading regime ('oneday' or 'multiday'), optional dual-venue execution, and optional news domain group.",
      "keywords": "TradingStrategy.from_regime TradingStrategy.from_regime(regime='oneday', news_group='all_domains', enable_dual_venue=True, model_type=None, compact=False, device='auto', **kwargs) -> Self Builds a fresh TradingStrategy pre-configured for a chosen trading regime ('oneday' or 'multiday'), optional dual-venue execution, and optional news domain group. Strategies & Adaptive XL"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_regime",
      "arg_name": "regime",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_regime",
      "title": "regime (TradingStrategy.from_regime)",
      "snippet": "Operating regime preset ('oneday' for strict 1-day training or 'multiday' for multi-day stacks).",
      "keywords": "regime TradingStrategy.from_regime 'oneday' Operating regime preset ('oneday' for strict 1-day training or 'multiday' for multi-day stacks)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_regime",
      "arg_name": "news_group",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_regime",
      "title": "news_group (TradingStrategy.from_regime)",
      "snippet": "News category group attached to the feature pipeline (default 'all_domains').",
      "keywords": "news_group TradingStrategy.from_regime 'all_domains' News category group attached to the feature pipeline (default 'all_domains')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_regime",
      "arg_name": "enable_dual_venue",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_regime",
      "title": "enable_dual_venue (TradingStrategy.from_regime)",
      "snippet": "If True, configures the controller to trade across both BitMEX and Deribit.",
      "keywords": "enable_dual_venue TradingStrategy.from_regime True If True, configures the controller to trade across both BitMEX and Deribit."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_regime",
      "arg_name": "model_type",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_regime",
      "title": "model_type (TradingStrategy.from_regime)",
      "snippet": "Optional explicit registered model_type string (None selects the regime's recommended model).",
      "keywords": "model_type TradingStrategy.from_regime None Optional explicit registered model_type string (None selects the regime's recommended model)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_regime",
      "arg_name": "compact",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_regime",
      "title": "compact (TradingStrategy.from_regime)",
      "snippet": "If True, selects a lightweight fast-CPU architecture variant.",
      "keywords": "compact TradingStrategy.from_regime False If True, selects a lightweight fast-CPU architecture variant."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_regime",
      "arg_name": "device",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_regime",
      "title": "device (TradingStrategy.from_regime)",
      "snippet": "Compute device ('auto', 'cpu', 'cuda', or 'mps').",
      "keywords": "device TradingStrategy.from_regime 'auto' Compute device ('auto', 'cpu', 'cuda', or 'mps')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingStrategy.from_regime",
      "arg_name": "kwargs",
      "chapter_id": "strategies",
      "chapter_title": "Arg of TradingStrategy.from_regime",
      "title": "kwargs (TradingStrategy.from_regime)",
      "snippet": "Optional extra model or controller overrides.",
      "keywords": "kwargs TradingStrategy.from_regime {} Optional extra model or controller overrides."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AutodrivePipeline.from_bundle",
      "chapter_id": "strategies",
      "chapter_title": "API · Strategies & Adaptive XL",
      "title": "AutodrivePipeline.from_bundle",
      "snippet": "Loads a frozen Adaptive Execution bundle (Tiers S, M, L, or flagship XL) from disk so you can replay any trading day with the exact shipped 5-account adaptive selector.",
      "keywords": "AutodrivePipeline.from_bundle AutodrivePipeline.from_bundle(path, tier='XL') -> AutodrivePipeline Loads a frozen Adaptive Execution bundle (Tiers S, M, L, or flagship XL) from disk so you can replay any trading day with the exact shipped 5-account adaptive selector. Strategies & Adaptive XL"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutodrivePipeline.from_bundle",
      "arg_name": "path",
      "chapter_id": "strategies",
      "chapter_title": "Arg of AutodrivePipeline.from_bundle",
      "title": "path (AutodrivePipeline.from_bundle)",
      "snippet": "Folder path to the frozen safetensors + JSON autodrive bundle directory on disk.",
      "keywords": "path AutodrivePipeline.from_bundle (required) Folder path to the frozen safetensors + JSON autodrive bundle directory on disk."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutodrivePipeline.from_bundle",
      "arg_name": "tier",
      "chapter_id": "strategies",
      "chapter_title": "Arg of AutodrivePipeline.from_bundle",
      "title": "tier (AutodrivePipeline.from_bundle)",
      "snippet": "Execution tier to run: 'XL' (5-account adaptive incumbent), 'L' (fixed recalibrated), 'M' (zero-neural), or 'S' (30 KB linear).",
      "keywords": "tier AutodrivePipeline.from_bundle 'XL' Execution tier to run: 'XL' (5-account adaptive incumbent), 'L' (fixed recalibrated), 'M' (zero-neural), or 'S' (30 KB linear)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AutodrivePipeline.run_day",
      "chapter_id": "strategies",
      "chapter_title": "API · Strategies & Adaptive XL",
      "title": "AutodrivePipeline.run_day",
      "snippet": "Runs a loaded AutodrivePipeline (such as Adaptive Execution XL) on one day of raw order-book recordings across all four fee/latency scenarios and returns exact-replay results.",
      "keywords": "AutodrivePipeline.run_day AutodrivePipeline.run_day(raw_dir, day=None, mode='new_day', work_dir=None) -> AutodriveDayResult Runs a loaded AutodrivePipeline (such as Adaptive Execution XL) on one day of raw order-book recordings across all four fee/latency scenarios and returns exact-replay results. Strategies & Adaptive XL"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutodrivePipeline.run_day",
      "arg_name": "raw_dir",
      "chapter_id": "strategies",
      "chapter_title": "Arg of AutodrivePipeline.run_day",
      "title": "raw_dir (AutodrivePipeline.run_day)",
      "snippet": "Folder containing the day's compressed .txt.gz exchange recording files.",
      "keywords": "raw_dir AutodrivePipeline.run_day (required) Folder containing the day's compressed .txt.gz exchange recording files."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutodrivePipeline.run_day",
      "arg_name": "day",
      "chapter_id": "strategies",
      "chapter_title": "Arg of AutodrivePipeline.run_day",
      "title": "day (AutodrivePipeline.run_day)",
      "snippet": "Optional trading date 'YYYYMMDD' (None auto-detects the date from filenames in raw_dir).",
      "keywords": "day AutodrivePipeline.run_day None Optional trading date 'YYYYMMDD' (None auto-detects the date from filenames in raw_dir)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutodrivePipeline.run_day",
      "arg_name": "mode",
      "chapter_id": "strategies",
      "chapter_title": "Arg of AutodrivePipeline.run_day",
      "title": "mode (AutodrivePipeline.run_day)",
      "snippet": "Execution labeling mode ('new_day' for standard causal replay).",
      "keywords": "mode AutodrivePipeline.run_day 'new_day' Execution labeling mode ('new_day' for standard causal replay)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutodrivePipeline.run_day",
      "arg_name": "work_dir",
      "chapter_id": "strategies",
      "chapter_title": "Arg of AutodrivePipeline.run_day",
      "title": "work_dir (AutodrivePipeline.run_day)",
      "snippet": "Optional temporary cache directory for parsed tape arrays.",
      "keywords": "work_dir AutodrivePipeline.run_day None Optional temporary cache directory for parsed tape arrays."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-pipeline",
      "chapter_id": "strategies",
      "chapter_title": "API · Strategies & Adaptive XL",
      "title": "pipeline",
      "snippet": "HuggingFace-style factory function that assembles a ready-to-call trading pipeline (processor + model + calibrator + controller) for tasks such as 'orderbook-alpha'.",
      "keywords": "pipeline pipeline(task='orderbook-alpha', model=None, processor=None, calibrator=None, controller=None, device='auto', **model_kwargs) -> BaseTradingPipeline HuggingFace-style factory function that assembles a ready-to-call trading pipeline (processor + model + calibrator + controller) for tasks such as 'orderbook-alpha'. Strategies & Adaptive XL"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-pipeline",
      "arg_name": "task",
      "chapter_id": "strategies",
      "chapter_title": "Arg of pipeline",
      "title": "task (pipeline)",
      "snippet": "Named pipeline task (default 'orderbook-alpha').",
      "keywords": "task pipeline 'orderbook-alpha' Named pipeline task (default 'orderbook-alpha')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-pipeline",
      "arg_name": "model",
      "chapter_id": "strategies",
      "chapter_title": "Arg of pipeline",
      "title": "model (pipeline)",
      "snippet": "Optional registered model_type string, pretrained model instance, or None for the task default.",
      "keywords": "model pipeline None Optional registered model_type string, pretrained model instance, or None for the task default."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-pipeline",
      "arg_name": "processor",
      "chapter_id": "strategies",
      "chapter_title": "Arg of pipeline",
      "title": "processor (pipeline)",
      "snippet": "Optional custom feature processor.",
      "keywords": "processor pipeline None Optional custom feature processor."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-pipeline",
      "arg_name": "calibrator",
      "chapter_id": "strategies",
      "chapter_title": "Arg of pipeline",
      "title": "calibrator (pipeline)",
      "snippet": "Optional custom edge calibrator.",
      "keywords": "calibrator pipeline None Optional custom edge calibrator."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-pipeline",
      "arg_name": "controller",
      "chapter_id": "strategies",
      "chapter_title": "Arg of pipeline",
      "title": "controller (pipeline)",
      "snippet": "Optional custom execution controller.",
      "keywords": "controller pipeline None Optional custom execution controller."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-pipeline",
      "arg_name": "device",
      "chapter_id": "strategies",
      "chapter_title": "Arg of pipeline",
      "title": "device (pipeline)",
      "snippet": "Compute device ('auto', 'cpu', 'cuda', or 'mps').",
      "keywords": "device pipeline 'auto' Compute device ('auto', 'cpu', 'cuda', or 'mps')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-pipeline",
      "arg_name": "model_kwargs",
      "chapter_id": "strategies",
      "chapter_title": "Arg of pipeline",
      "title": "model_kwargs (pipeline)",
      "snippet": "Optional keyword overrides passed when constructing the model.",
      "keywords": "model_kwargs pipeline {} Optional keyword overrides passed when constructing the model."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-ModelPrediction.to_decisions",
      "chapter_id": "decisions",
      "chapter_title": "API · Simple Decisions & Compact Outputs",
      "title": "ModelPrediction.to_decisions",
      "snippet": "Converts a model's 4D edge prediction grid into a simple, human-readable stream of BUY, SELL, or HOLD actions with recommended tick offset, expected net profit (bp), and confidence.",
      "keywords": "ModelPrediction.to_decisions ModelPrediction.to_decisions(latency_ms=None, fee_bp=None, scenario=None, max_k=None, ambiguity_kappa=0.0, ticks=(0, 1, 2, 4, 8, 16)) -> SignalDecisionStream Converts a model's 4D edge prediction grid into a simple, human-readable stream of BUY, SELL, or HOLD actions with recommended tick offset, expected net profit (bp), and confidence. Simple Decisions & Compact Outputs"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ModelPrediction.to_decisions",
      "arg_name": "latency_ms",
      "chapter_id": "decisions",
      "chapter_title": "Arg of ModelPrediction.to_decisions",
      "title": "latency_ms (ModelPrediction.to_decisions)",
      "snippet": "Assumed one-way network delay in milliseconds (official values: 5 ms for base/higher_fees, 50 ms for longer_delay/combined_stress). Leave None to use the preset chosen by scenario.",
      "keywords": "latency_ms ModelPrediction.to_decisions None Assumed one-way network delay in milliseconds (official values: 5 ms for base/higher_fees, 50 ms for longer_delay/combined_stress). Leave None to use the preset chosen by scenario."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ModelPrediction.to_decisions",
      "arg_name": "fee_bp",
      "chapter_id": "decisions",
      "chapter_title": "Arg of ModelPrediction.to_decisions",
      "title": "fee_bp (ModelPrediction.to_decisions)",
      "snippet": "Taker trading fee in basis points per trade (1 bp = 0.01%; official BitMEX fees are 0.50 bp base and 1.75 bp higher_fees). Leave None to use the preset chosen by scenario.",
      "keywords": "fee_bp ModelPrediction.to_decisions None Taker trading fee in basis points per trade (1 bp = 0.01%; official BitMEX fees are 0.50 bp base and 1.75 bp higher_fees). Leave None to use the preset chosen by scenario."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ModelPrediction.to_decisions",
      "arg_name": "scenario",
      "chapter_id": "decisions",
      "chapter_title": "Arg of ModelPrediction.to_decisions",
      "title": "scenario (ModelPrediction.to_decisions)",
      "snippet": "Optional shorthand preset ('base', 'higher_fees', 'longer_delay', or 'combined_stress') that fills in matching fee_bp and latency_ms automatically.",
      "keywords": "scenario ModelPrediction.to_decisions None Optional shorthand preset ('base', 'higher_fees', 'longer_delay', or 'combined_stress') that fills in matching fee_bp and latency_ms automatically."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ModelPrediction.to_decisions",
      "arg_name": "max_k",
      "chapter_id": "decisions",
      "chapter_title": "Arg of ModelPrediction.to_decisions",
      "title": "max_k (ModelPrediction.to_decisions)",
      "snippet": "Highest order-book depth tier index (0..5) to consider. Setting max_k=2 focuses on the top 3 price tiers (0, 1, and 2 ticks past the opposite best quote).",
      "keywords": "max_k ModelPrediction.to_decisions None Highest order-book depth tier index (0..5) to consider. Setting max_k=2 focuses on the top 3 price tiers (0, 1, and 2 ticks past the opposite best quote)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ModelPrediction.to_decisions",
      "arg_name": "ambiguity_kappa",
      "chapter_id": "decisions",
      "chapter_title": "Arg of ModelPrediction.to_decisions",
      "title": "ambiguity_kappa (ModelPrediction.to_decisions)",
      "snippet": "Extra caution multiplier on model disagreement/uncertainty (0.0 disables the penalty; larger values demand a stronger expected profit before trading).",
      "keywords": "ambiguity_kappa ModelPrediction.to_decisions 0.0 Extra caution multiplier on model disagreement/uncertainty (0.0 disables the penalty; larger values demand a stronger expected profit before trading)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ModelPrediction.to_decisions",
      "arg_name": "ticks",
      "chapter_id": "decisions",
      "chapter_title": "Arg of ModelPrediction.to_decisions",
      "title": "ticks (ModelPrediction.to_decisions)",
      "snippet": "Tuple of integer price-tick steps past the opposite best quote for the last axis of edge_bp (default: 0, 1, 2, 4, 8, 16 ticks).",
      "keywords": "ticks ModelPrediction.to_decisions (0, 1, 2, 4, 8, 16) Tuple of integer price-tick steps past the opposite best quote for the last axis of edge_bp (default: 0, 1, 2, 4, 8, 16 ticks)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-ModelPrediction.to_compact_surface",
      "chapter_id": "decisions",
      "chapter_title": "API · Simple Decisions & Compact Outputs",
      "title": "ModelPrediction.to_compact_surface",
      "snippet": "Compresses a full (N, 2, 2, 6) edge tensor into a 3x-smaller physical 4-channel surface (buy touch, sell touch, book-walk slope, and uncertainty per latency) fitted on the near-touch zone (0",
      "keywords": "ModelPrediction.to_compact_surface ModelPrediction.to_compact_surface(max_k=2, ticks=(0, 1, 2, 4, 8, 16)) -> CompactEdgeSurface Compresses a full (N, 2, 2, 6) edge tensor into a 3x-smaller physical 4-channel surface (buy touch, sell touch, book-walk slope, and uncertainty per latency) fitted on the near-touch zone (0..max_k ticks) where fills actually occur. Simple Decisions & Compact Outputs"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ModelPrediction.to_compact_surface",
      "arg_name": "max_k",
      "chapter_id": "decisions",
      "chapter_title": "Arg of ModelPrediction.to_compact_surface",
      "title": "max_k (ModelPrediction.to_compact_surface)",
      "snippet": "Highest tick-offset index to keep (default 2 keeps 0, 1, and 2 ticks = $0.00, $0.50, $1.00).",
      "keywords": "max_k ModelPrediction.to_compact_surface 2 Highest tick-offset index to keep (default 2 keeps 0, 1, and 2 ticks = $0.00, $0.50, $1.00)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ModelPrediction.to_compact_surface",
      "arg_name": "ticks",
      "chapter_id": "decisions",
      "chapter_title": "Arg of ModelPrediction.to_compact_surface",
      "title": "ticks (ModelPrediction.to_compact_surface)",
      "snippet": "Tuple of tick offsets corresponding to the full 6-slot surface (default (0, 1, 2, 4, 8, 16)).",
      "keywords": "ticks ModelPrediction.to_compact_surface (0, 1, 2, 4, 8, 16) Tuple of tick offsets corresponding to the full 6-slot surface (default (0, 1, 2, 4, 8, 16))."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "chapter_id": "decisions",
      "chapter_title": "API · Simple Decisions & Compact Outputs",
      "title": "decisions_from_edge_surface",
      "snippet": "Standalone decoder that turns ANY raw NumPy edge array of shape (N, 2, 2, 6) into a clean BUY / SELL / HOLD SignalDecisionStream — useful for custom models, ONNX outputs, or C++20 prediction",
      "keywords": "decisions_from_edge_surface decisions_from_edge_surface(edge_bp, timestamps_ns=None, edge_std_bp=None, latency_ms=None, fee_bp=None, scenario=None, max_k=None, ambiguity_kappa=0.0, ticks=(0, 1, 2, 4, 8, 16)) -> SignalDecisionStream Standalone decoder that turns ANY raw NumPy edge array of shape (N, 2, 2, 6) into a clean BUY / SELL / HOLD SignalDecisionStream — useful for custom models, ONNX outputs, or C++20 predictions. Simple Decisions & Compact Outputs"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "edge_bp",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "edge_bp (decisions_from_edge_surface)",
      "snippet": "NumPy float array of predicted profit edges in basis points with shape (N, 2, 2, 6) or (N, 2, 2, K).",
      "keywords": "edge_bp decisions_from_edge_surface (required) NumPy float array of predicted profit edges in basis points with shape (N, 2, 2, 6) or (N, 2, 2, K)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "timestamps_ns",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "timestamps_ns (decisions_from_edge_surface)",
      "snippet": "Optional 1D array of UTC timestamps in nanoseconds matching the N rows.",
      "keywords": "timestamps_ns decisions_from_edge_surface None Optional 1D array of UTC timestamps in nanoseconds matching the N rows."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "edge_std_bp",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "edge_std_bp (decisions_from_edge_surface)",
      "snippet": "Optional uncertainty/disagreement standard deviation array (same shape as edge_bp) used when ambiguity_kappa > 0.",
      "keywords": "edge_std_bp decisions_from_edge_surface None Optional uncertainty/disagreement standard deviation array (same shape as edge_bp) used when ambiguity_kappa > 0."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "latency_ms",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "latency_ms (decisions_from_edge_surface)",
      "snippet": "Assumed one-way network delay in milliseconds (official values: 5 ms for base/higher_fees, 50 ms for longer_delay/combined_stress). Leave None to use the preset chosen by scenario.",
      "keywords": "latency_ms decisions_from_edge_surface None Assumed one-way network delay in milliseconds (official values: 5 ms for base/higher_fees, 50 ms for longer_delay/combined_stress). Leave None to use the preset chosen by scenario."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "fee_bp",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "fee_bp (decisions_from_edge_surface)",
      "snippet": "Taker trading fee in basis points per trade (1 bp = 0.01%; official BitMEX fees are 0.50 bp base and 1.75 bp higher_fees). Leave None to use the preset chosen by scenario.",
      "keywords": "fee_bp decisions_from_edge_surface None Taker trading fee in basis points per trade (1 bp = 0.01%; official BitMEX fees are 0.50 bp base and 1.75 bp higher_fees). Leave None to use the preset chosen by scenario."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "scenario",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "scenario (decisions_from_edge_surface)",
      "snippet": "Optional shorthand preset ('base', 'higher_fees', 'longer_delay', or 'combined_stress') that fills in matching fee_bp and latency_ms automatically.",
      "keywords": "scenario decisions_from_edge_surface None Optional shorthand preset ('base', 'higher_fees', 'longer_delay', or 'combined_stress') that fills in matching fee_bp and latency_ms automatically."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "max_k",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "max_k (decisions_from_edge_surface)",
      "snippet": "Highest order-book depth tier index (0..5) to consider. Setting max_k=2 focuses on the top 3 price tiers (0, 1, and 2 ticks past the opposite best quote).",
      "keywords": "max_k decisions_from_edge_surface None Highest order-book depth tier index (0..5) to consider. Setting max_k=2 focuses on the top 3 price tiers (0, 1, and 2 ticks past the opposite best quote)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "ambiguity_kappa",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "ambiguity_kappa (decisions_from_edge_surface)",
      "snippet": "Extra caution multiplier on model disagreement/uncertainty (0.0 disables the penalty; larger values demand a stronger expected profit before trading).",
      "keywords": "ambiguity_kappa decisions_from_edge_surface 0.0 Extra caution multiplier on model disagreement/uncertainty (0.0 disables the penalty; larger values demand a stronger expected profit before trading)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-decisions_from_edge_surface",
      "arg_name": "ticks",
      "chapter_id": "decisions",
      "chapter_title": "Arg of decisions_from_edge_surface",
      "title": "ticks (decisions_from_edge_surface)",
      "snippet": "Tuple of integer price-tick steps past the opposite best quote for the last axis of edge_bp (default: 0, 1, 2, 4, 8, 16 ticks).",
      "keywords": "ticks decisions_from_edge_surface (0, 1, 2, 4, 8, 16) Tuple of integer price-tick steps past the opposite best quote for the last axis of edge_bp (default: 0, 1, 2, 4, 8, 16 ticks)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-compact_surface_from_edge",
      "chapter_id": "decisions",
      "chapter_title": "API · Simple Decisions & Compact Outputs",
      "title": "compact_surface_from_edge",
      "snippet": "Standalone helper that compresses any raw NumPy (N, 2, 2, 6) edge array into a 3x-smaller 4-channel CompactEdgeSurface (buy touch, sell touch, book-walk slope, uncertainty) fitted up to max_",
      "keywords": "compact_surface_from_edge compact_surface_from_edge(edge_bp, timestamps_ns=None, edge_std_bp=None, max_k=2, ticks=(0, 1, 2, 4, 8, 16)) -> CompactEdgeSurface Standalone helper that compresses any raw NumPy (N, 2, 2, 6) edge array into a 3x-smaller 4-channel CompactEdgeSurface (buy touch, sell touch, book-walk slope, uncertainty) fitted up to max_k. Simple Decisions & Compact Outputs"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compact_surface_from_edge",
      "arg_name": "edge_bp",
      "chapter_id": "decisions",
      "chapter_title": "Arg of compact_surface_from_edge",
      "title": "edge_bp (compact_surface_from_edge)",
      "snippet": "Raw NumPy edge array of shape (N, 2, 2, 6) in basis points.",
      "keywords": "edge_bp compact_surface_from_edge (required) Raw NumPy edge array of shape (N, 2, 2, 6) in basis points."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compact_surface_from_edge",
      "arg_name": "timestamps_ns",
      "chapter_id": "decisions",
      "chapter_title": "Arg of compact_surface_from_edge",
      "title": "timestamps_ns (compact_surface_from_edge)",
      "snippet": "Optional 1D array of UTC timestamps in nanoseconds for the N snapshots.",
      "keywords": "timestamps_ns compact_surface_from_edge None Optional 1D array of UTC timestamps in nanoseconds for the N snapshots."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compact_surface_from_edge",
      "arg_name": "edge_std_bp",
      "chapter_id": "decisions",
      "chapter_title": "Arg of compact_surface_from_edge",
      "title": "edge_std_bp (compact_surface_from_edge)",
      "snippet": "Optional per-cell uncertainty standard deviation array matching edge_bp.",
      "keywords": "edge_std_bp compact_surface_from_edge None Optional per-cell uncertainty standard deviation array matching edge_bp."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compact_surface_from_edge",
      "arg_name": "max_k",
      "chapter_id": "decisions",
      "chapter_title": "Arg of compact_surface_from_edge",
      "title": "max_k (compact_surface_from_edge)",
      "snippet": "Maximum tick offset index to keep (default 2 keeps ticks 0, 1, and 2).",
      "keywords": "max_k compact_surface_from_edge 2 Maximum tick offset index to keep (default 2 keeps ticks 0, 1, and 2)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compact_surface_from_edge",
      "arg_name": "ticks",
      "chapter_id": "decisions",
      "chapter_title": "Arg of compact_surface_from_edge",
      "title": "ticks (compact_surface_from_edge)",
      "snippet": "Tick offset tuple corresponding to the 6 original slots (default (0, 1, 2, 4, 8, 16)).",
      "keywords": "ticks compact_surface_from_edge (0, 1, 2, 4, 8, 16) Tick offset tuple corresponding to the 6 original slots (default (0, 1, 2, 4, 8, 16))."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-SessionResult.to_decisions",
      "chapter_id": "decisions",
      "chapter_title": "API · Simple Decisions & Compact Outputs",
      "title": "SessionResult.to_decisions",
      "snippet": "Extracts an audited trade-by-trade ExecutedDecisionStream from a single-scenario simulation SessionResult, including fill prices, sizes, inventory after each trade, and exact net BTC PnL.",
      "keywords": "SessionResult.to_decisions SessionResult.to_decisions(include_holds=False, timestamps_ns=None) -> ExecutedDecisionStream Extracts an audited trade-by-trade ExecutedDecisionStream from a single-scenario simulation SessionResult, including fill prices, sizes, inventory after each trade, and exact net BTC PnL. Simple Decisions & Compact Outputs"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SessionResult.to_decisions",
      "arg_name": "include_holds",
      "chapter_id": "decisions",
      "chapter_title": "Arg of SessionResult.to_decisions",
      "title": "include_holds (SessionResult.to_decisions)",
      "snippet": "If False (default), returns only timestamps where a BUY or SELL fill occurred; if True, includes HOLD rows too.",
      "keywords": "include_holds SessionResult.to_decisions False If False (default), returns only timestamps where a BUY or SELL fill occurred; if True, includes HOLD rows too."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-SessionResult.to_decisions",
      "arg_name": "timestamps_ns",
      "chapter_id": "decisions",
      "chapter_title": "Arg of SessionResult.to_decisions",
      "title": "timestamps_ns (SessionResult.to_decisions)",
      "snippet": "Optional full session timestamp grid used when include_holds=True to align HOLD rows.",
      "keywords": "timestamps_ns SessionResult.to_decisions None Optional full session timestamp grid used when include_holds=True to align HOLD rows."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-BacktestReport.to_decisions",
      "chapter_id": "decisions",
      "chapter_title": "API · Simple Decisions & Compact Outputs",
      "title": "BacktestReport.to_decisions",
      "snippet": "Pulls a clean ExecutedDecisionStream out of a multi-scenario or multi-day BacktestReport for any chosen fee/latency scenario (and optional single day).",
      "keywords": "BacktestReport.to_decisions BacktestReport.to_decisions(scenario='base', day=None, include_holds=False) -> ExecutedDecisionStream Pulls a clean ExecutedDecisionStream out of a multi-scenario or multi-day BacktestReport for any chosen fee/latency scenario (and optional single day). Simple Decisions & Compact Outputs"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-BacktestReport.to_decisions",
      "arg_name": "scenario",
      "chapter_id": "decisions",
      "chapter_title": "Arg of BacktestReport.to_decisions",
      "title": "scenario (BacktestReport.to_decisions)",
      "snippet": "Scenario name to inspect ('base', 'higher_fees', 'longer_delay', or 'combined_stress').",
      "keywords": "scenario BacktestReport.to_decisions 'base' Scenario name to inspect ('base', 'higher_fees', 'longer_delay', or 'combined_stress')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-BacktestReport.to_decisions",
      "arg_name": "day",
      "chapter_id": "decisions",
      "chapter_title": "Arg of BacktestReport.to_decisions",
      "title": "day (BacktestReport.to_decisions)",
      "snippet": "Optional specific date string ('YYYYMMDD') when the report covers multiple days (None merges all days).",
      "keywords": "day BacktestReport.to_decisions None Optional specific date string ('YYYYMMDD') when the report covers multiple days (None merges all days)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-BacktestReport.to_decisions",
      "arg_name": "include_holds",
      "chapter_id": "decisions",
      "chapter_title": "Arg of BacktestReport.to_decisions",
      "title": "include_holds (BacktestReport.to_decisions)",
      "snippet": "If True, keeps non-trading HOLD snapshots alongside executed BUY/SELL fills.",
      "keywords": "include_holds BacktestReport.to_decisions False If True, keeps non-trading HOLD snapshots alongside executed BUY/SELL fills."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AutodriveDayResult.to_decisions",
      "chapter_id": "decisions",
      "chapter_title": "API · Simple Decisions & Compact Outputs",
      "title": "AutodriveDayResult.to_decisions",
      "snippet": "Converts the result of an Adaptive Execution (S/M/L/XL) day replay into the exact same ExecutedDecisionStream table used by models and agent teams.",
      "keywords": "AutodriveDayResult.to_decisions AutodriveDayResult.to_decisions(scenario='base', include_holds=False) -> ExecutedDecisionStream Converts the result of an Adaptive Execution (S/M/L/XL) day replay into the exact same ExecutedDecisionStream table used by models and agent teams. Simple Decisions & Compact Outputs"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutodriveDayResult.to_decisions",
      "arg_name": "scenario",
      "chapter_id": "decisions",
      "chapter_title": "Arg of AutodriveDayResult.to_decisions",
      "title": "scenario (AutodriveDayResult.to_decisions)",
      "snippet": "Which replayed scenario to extract ('base', 'higher_fees', 'longer_delay', or 'combined_stress').",
      "keywords": "scenario AutodriveDayResult.to_decisions 'base' Which replayed scenario to extract ('base', 'higher_fees', 'longer_delay', or 'combined_stress')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AutodriveDayResult.to_decisions",
      "arg_name": "include_holds",
      "chapter_id": "decisions",
      "chapter_title": "Arg of AutodriveDayResult.to_decisions",
      "title": "include_holds (AutodriveDayResult.to_decisions)",
      "snippet": "If True, includes HOLD rows in addition to executed BUY/SELL trades.",
      "keywords": "include_holds AutodriveDayResult.to_decisions False If True, includes HOLD rows in addition to executed BUY/SELL trades."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-forecast_next_day",
      "chapter_id": "tables_plots",
      "chapter_title": "API · Next-Day Forecast, Methods Table & Charts",
      "title": "forecast_next_day",
      "snippet": "Produces a plain-English probabilistic forecast for the NEXT trading day: expected market regime (calm / active / stress), chance of positive net BTC profit, and conservative (p10), median (",
      "keywords": "forecast_next_day forecast_next_day(day_input=None, headlines=None, day=None, current_metrics=None, causal_cutoff=False) -> NextDayForecast Produces a plain-English probabilistic forecast for the NEXT trading day: expected market regime (calm / active / stress), chance of positive net BTC profit, and conservative (p10), median (p50), and optimistic (p90) profit ranges across all 4 fee/latency scenarios. Next-Day Forecast, Methods Table & Charts"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-forecast_next_day",
      "arg_name": "day_input",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of forecast_next_day",
      "title": "day_input (forecast_next_day)",
      "snippet": "Date string ('2023-02-01' or '20230201'), BacktestReport, SessionResult, or None (defaults to latest audited panel day).",
      "keywords": "day_input forecast_next_day None Date string ('2023-02-01' or '20230201'), BacktestReport, SessionResult, or None (defaults to latest audited panel day)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-forecast_next_day",
      "arg_name": "headlines",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of forecast_next_day",
      "title": "headlines (forecast_next_day)",
      "snippet": "Optional list of timestamped news headline strings used for a cautious regime-only mood adjustment (never leaks future headlines).",
      "keywords": "headlines forecast_next_day None Optional list of timestamped news headline strings used for a cautious regime-only mood adjustment (never leaks future headlines)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-forecast_next_day",
      "arg_name": "day",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of forecast_next_day",
      "title": "day (forecast_next_day)",
      "snippet": "Optional explicit date string if day_input is a report or metrics dict without a date label.",
      "keywords": "day forecast_next_day None Optional explicit date string if day_input is a report or metrics dict without a date label."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-forecast_next_day",
      "arg_name": "current_metrics",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of forecast_next_day",
      "title": "current_metrics (forecast_next_day)",
      "snippet": "Optional custom dict of today's realized session metrics (net_pnl_btc, trades, volatility) if forecasting a custom day.",
      "keywords": "current_metrics forecast_next_day None Optional custom dict of today's realized session metrics (net_pnl_btc, trades, volatility) if forecasting a custom day."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-forecast_next_day",
      "arg_name": "causal_cutoff",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of forecast_next_day",
      "title": "causal_cutoff (forecast_next_day)",
      "snippet": "If True, fits the forecaster strictly on historical days on or before the requested date (prevents any future-day lookahead on historical replays).",
      "keywords": "causal_cutoff forecast_next_day False If True, fits the forecaster strictly on historical days on or before the requested date (prevents any future-day lookahead on historical replays)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-methods_table",
      "chapter_id": "tables_plots",
      "chapter_title": "API · Next-Day Forecast, Methods Table & Charts",
      "title": "methods_table",
      "snippet": "Returns a clean pandas DataFrame comparing ALL 101 audited methods in tradingOlivie across single-day and multi-day training, with or without news, keeping unmeasured metrics honestly as lit",
      "keywords": "methods_table methods_table(training=None, news=None, venues=None, tick_clock=None, method=None, sort_by='l26_1s_sum4', ascending=False, top=None, full=False) -> pd.DataFrame Returns a clean pandas DataFrame comparing ALL 101 audited methods in tradingOlivie across single-day and multi-day training, with or without news, keeping unmeasured metrics honestly as literal None. Next-Day Forecast, Methods Table & Charts"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "training",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "training (methods_table)",
      "snippet": "Filter by training scope: 'one_day' (strict 2023-01-30 fit; alias '1d'), 'multi_day' (alias 'multiday'), or None (both).",
      "keywords": "training methods_table None Filter by training scope: 'one_day' (strict 2023-01-30 fit; alias '1d'), 'multi_day' (alias 'multiday'), or None (both)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "news",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "news (methods_table)",
      "snippet": "Filter by news usage: True (uses news), False (pure order book), or None (all).",
      "keywords": "news methods_table None Filter by news usage: True (uses news), False (pure order book), or None (all)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "venues",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "venues (methods_table)",
      "snippet": "Filter by trading venue: 'bitmex' (single venue; alias 'sv'), 'dual' (BitMEX + Deribit; alias 'dv'), or None (all).",
      "keywords": "venues methods_table None Filter by trading venue: 'bitmex' (single venue; alias 'sv'), 'dual' (BitMEX + Deribit; alias 'dv'), or None (all)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "tick_clock",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "tick_clock (methods_table)",
      "snippet": "Filter by tick/clock mode: 'recorded_exch' (recorded exchange-clock ticks), 'fixed_recv' (historical fixed $0.50 receipt-clock ticks), or None (all).",
      "keywords": "tick_clock methods_table None Filter by tick/clock mode: 'recorded_exch' (recorded exchange-clock ticks), 'fixed_recv' (historical fixed $0.50 receipt-clock ticks), or None (all)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "method",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "method (methods_table)",
      "snippet": "Optional substring or exact method ID filter (for example 'autodrive_xl').",
      "keywords": "method methods_table None Optional substring or exact method ID filter (for example 'autodrive_xl')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "sort_by",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "sort_by (methods_table)",
      "snippet": "Column name to sort results by (default 'l26_1s_sum4' = 26-day 4-scenario BTC sum).",
      "keywords": "sort_by methods_table 'l26_1s_sum4' Column name to sort results by (default 'l26_1s_sum4' = 26-day 4-scenario BTC sum)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "ascending",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "ascending (methods_table)",
      "snippet": "If False (default), highest values appear first; set True for lowest first.",
      "keywords": "ascending methods_table False If False (default), highest values appear first; set True for lowest first."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "top",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "top (methods_table)",
      "snippet": "Optional integer cap returning only the top N rows (None returns all matching rows).",
      "keywords": "top methods_table None Optional integer cap returning only the top N rows (None returns all matching rows)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-methods_table",
      "arg_name": "full",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of methods_table",
      "title": "full (methods_table)",
      "snippet": "If False (default), shows the clean core comparison columns; if True, includes all detailed metadata columns.",
      "keywords": "full methods_table False If False (default), shows the clean core comparison columns; if True, includes all detailed metadata columns."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-get_method",
      "chapter_id": "tables_plots",
      "chapter_title": "API · Next-Day Forecast, Methods Table & Charts",
      "title": "get_method",
      "snippet": "Looks up one specific audited method by ID or fuzzy name query and returns its full dictionary of audited metrics, training eligibility label, and notes.",
      "keywords": "get_method get_method(query, full=True) -> dict[str, Any] Looks up one specific audited method by ID or fuzzy name query and returns its full dictionary of audited metrics, training eligibility label, and notes. Next-Day Forecast, Methods Table & Charts"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-get_method",
      "arg_name": "query",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of get_method",
      "title": "query (get_method)",
      "snippet": "Exact method ID (such as 'autodrive_xl_v40') or unique case-insensitive name substring.",
      "keywords": "query get_method (required) Exact method ID (such as 'autodrive_xl_v40') or unique case-insensitive name substring."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-get_method",
      "arg_name": "full",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of get_method",
      "title": "full (get_method)",
      "snippet": "If True (default), returns every detailed metric and metadata field; if False, returns core summary columns.",
      "keywords": "full get_method True If True (default), returns every detailed metric and metadata field; if False, returns core summary columns."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-plot_one_day_pnl",
      "chapter_id": "tables_plots",
      "chapter_title": "API · Next-Day Forecast, Methods Table & Charts",
      "title": "plot_one_day_pnl",
      "snippet": "Renders and saves a crisp high-resolution PNG comparing audited single-day PnL trajectories (default: February 1, 2023) across flagship methods and scenarios.",
      "keywords": "plot_one_day_pnl plot_one_day_pnl(output_path='olivie-output/one_day_pnl.png', day='20230201', v6_root=None) -> dict[str, Any] Renders and saves a crisp high-resolution PNG comparing audited single-day PnL trajectories (default: February 1, 2023) across flagship methods and scenarios. Next-Day Forecast, Methods Table & Charts"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_one_day_pnl",
      "arg_name": "output_path",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_one_day_pnl",
      "title": "output_path (plot_one_day_pnl)",
      "snippet": "Destination file path where the PNG image will be written.",
      "keywords": "output_path plot_one_day_pnl 'olivie-output/one_day_pnl.png' Destination file path where the PNG image will be written."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_one_day_pnl",
      "arg_name": "day",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_one_day_pnl",
      "title": "day (plot_one_day_pnl)",
      "snippet": "Audited day string to plot (default '20230201').",
      "keywords": "day plot_one_day_pnl '20230201' Audited day string to plot (default '20230201')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_one_day_pnl",
      "arg_name": "v6_root",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_one_day_pnl",
      "title": "v6_root (plot_one_day_pnl)",
      "snippet": "Optional custom path to V6 benchmark artifacts (None uses bundled audited data).",
      "keywords": "v6_root plot_one_day_pnl None Optional custom path to V6 benchmark artifacts (None uses bundled audited data)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-plot_multiday_pnl",
      "chapter_id": "tables_plots",
      "chapter_title": "API · Next-Day Forecast, Methods Table & Charts",
      "title": "plot_multiday_pnl",
      "snippet": "Renders and saves a high-resolution PNG of cumulative 26-day panel PnL (L26) comparing the flagship strategies across fee and latency regimes.",
      "keywords": "plot_multiday_pnl plot_multiday_pnl(output_path='olivie-output/multiday_l26_pnl.png', v6_root=None) -> dict[str, Any] Renders and saves a high-resolution PNG of cumulative 26-day panel PnL (L26) comparing the flagship strategies across fee and latency regimes. Next-Day Forecast, Methods Table & Charts"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_multiday_pnl",
      "arg_name": "output_path",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_multiday_pnl",
      "title": "output_path (plot_multiday_pnl)",
      "snippet": "Destination file path where the PNG chart will be saved.",
      "keywords": "output_path plot_multiday_pnl 'olivie-output/multiday_l26_pnl.png' Destination file path where the PNG chart will be saved."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_multiday_pnl",
      "arg_name": "v6_root",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_multiday_pnl",
      "title": "v6_root (plot_multiday_pnl)",
      "snippet": "Optional custom path to V6 artifact directory (None uses bundled audited panel data).",
      "keywords": "v6_root plot_multiday_pnl None Optional custom path to V6 artifact directory (None uses bundled audited panel data)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-plot_evaluation_pnl",
      "chapter_id": "tables_plots",
      "chapter_title": "API · Next-Day Forecast, Methods Table & Charts",
      "title": "plot_evaluation_pnl",
      "snippet": "Draws a Matplotlib Figure showing per-day and cumulative BTC profit for one or more audited methods from the 27-day evaluation panel.",
      "keywords": "plot_evaluation_pnl plot_evaluation_pnl(methods='autodrive_xl_v40', scenario='base', save_path=None) -> Figure Draws a Matplotlib Figure showing per-day and cumulative BTC profit for one or more audited methods from the 27-day evaluation panel. Next-Day Forecast, Methods Table & Charts"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_evaluation_pnl",
      "arg_name": "methods",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_evaluation_pnl",
      "title": "methods (plot_evaluation_pnl)",
      "snippet": "Single method ID string (default 'autodrive_xl_v40') or list of method IDs to compare on one chart.",
      "keywords": "methods plot_evaluation_pnl 'autodrive_xl_v40' Single method ID string (default 'autodrive_xl_v40') or list of method IDs to compare on one chart."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_evaluation_pnl",
      "arg_name": "scenario",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_evaluation_pnl",
      "title": "scenario (plot_evaluation_pnl)",
      "snippet": "Scenario to plot ('base', 'higher_fees', 'longer_delay', or 'combined_stress').",
      "keywords": "scenario plot_evaluation_pnl 'base' Scenario to plot ('base', 'higher_fees', 'longer_delay', or 'combined_stress')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_evaluation_pnl",
      "arg_name": "save_path",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_evaluation_pnl",
      "title": "save_path (plot_evaluation_pnl)",
      "snippet": "Optional file path to save the figure as PNG/SVG (None returns the Figure without writing).",
      "keywords": "save_path plot_evaluation_pnl None Optional file path to save the figure as PNG/SVG (None returns the Figure without writing)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-plot_session_pnl",
      "chapter_id": "tables_plots",
      "chapter_title": "API · Next-Day Forecast, Methods Table & Charts",
      "title": "plot_session_pnl",
      "snippet": "Plots intraday mark-to-market BTC profit and inventory curves from live backtest SessionResult objects across one or more scenarios.",
      "keywords": "plot_session_pnl plot_session_pnl(scenario_results, title=None, save_path=None) -> Figure Plots intraday mark-to-market BTC profit and inventory curves from live backtest SessionResult objects across one or more scenarios. Next-Day Forecast, Methods Table & Charts"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_session_pnl",
      "arg_name": "scenario_results",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_session_pnl",
      "title": "scenario_results (plot_session_pnl)",
      "snippet": "Dictionary mapping scenario names (e.g. 'base') to SessionResult objects (such as report.scenarios).",
      "keywords": "scenario_results plot_session_pnl (required) Dictionary mapping scenario names (e.g. 'base') to SessionResult objects (such as report.scenarios)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_session_pnl",
      "arg_name": "title",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_session_pnl",
      "title": "title (plot_session_pnl)",
      "snippet": "Optional custom chart title string.",
      "keywords": "title plot_session_pnl None Optional custom chart title string."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-plot_session_pnl",
      "arg_name": "save_path",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of plot_session_pnl",
      "title": "save_path (plot_session_pnl)",
      "snippet": "Optional destination path to save the figure as PNG/SVG.",
      "keywords": "save_path plot_session_pnl None Optional destination path to save the figure as PNG/SVG."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-write_pnl_explorer",
      "chapter_id": "tables_plots",
      "chapter_title": "API · Next-Day Forecast, Methods Table & Charts",
      "title": "write_pnl_explorer",
      "snippet": "Generates a standalone interactive HTML PnL Explorer report that opens in any browser with zero internet connection so you can zoom and compare audited methods.",
      "keywords": "write_pnl_explorer write_pnl_explorer(path, methods=None, scenario='base', day=None) -> Path Generates a standalone interactive HTML PnL Explorer report that opens in any browser with zero internet connection so you can zoom and compare audited methods. Next-Day Forecast, Methods Table & Charts"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-write_pnl_explorer",
      "arg_name": "path",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of write_pnl_explorer",
      "title": "path (write_pnl_explorer)",
      "snippet": "Destination HTML file path (for example 'pnl_explorer.html').",
      "keywords": "path write_pnl_explorer (required) Destination HTML file path (for example 'pnl_explorer.html')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-write_pnl_explorer",
      "arg_name": "methods",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of write_pnl_explorer",
      "title": "methods (write_pnl_explorer)",
      "snippet": "Optional list of method IDs to highlight (None includes the core benchmark suite).",
      "keywords": "methods write_pnl_explorer None Optional list of method IDs to highlight (None includes the core benchmark suite)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-write_pnl_explorer",
      "arg_name": "scenario",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of write_pnl_explorer",
      "title": "scenario (write_pnl_explorer)",
      "snippet": "Default fee/latency scenario opened initially ('base', 'higher_fees', 'longer_delay', or 'combined_stress').",
      "keywords": "scenario write_pnl_explorer 'base' Default fee/latency scenario opened initially ('base', 'higher_fees', 'longer_delay', or 'combined_stress')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-write_pnl_explorer",
      "arg_name": "day",
      "chapter_id": "tables_plots",
      "chapter_title": "Arg of write_pnl_explorer",
      "title": "day (write_pnl_explorer)",
      "snippet": "Optional focus date string ('YYYYMMDD') to highlight on load.",
      "keywords": "day write_pnl_explorer None Optional focus date string ('YYYYMMDD') to highlight on load."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-TradingAgent",
      "chapter_id": "agents_mcp",
      "chapter_title": "API · Multi-Agent Teams & MCP",
      "title": "TradingAgent",
      "snippet": "Defines a single named member of an AgentTeam — wrapping a trading model (or ensemble of models), its desk role, optional instructions, and optional tools.",
      "keywords": "TradingAgent TradingAgent(name, role=AgentRole.SPECIALIST, model=None, models=(), instructions='', tools=(), memory=None, metadata=None) -> None Defines a single named member of an AgentTeam — wrapping a trading model (or ensemble of models), its desk role, optional instructions, and optional tools. Multi-Agent Teams & MCP"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingAgent",
      "arg_name": "name",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of TradingAgent",
      "title": "name (TradingAgent)",
      "snippet": "Unique human-readable identifier for this agent on the team (for example 'orderbook_analyst').",
      "keywords": "name TradingAgent (required) Unique human-readable identifier for this agent on the team (for example 'orderbook_analyst')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingAgent",
      "arg_name": "role",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of TradingAgent",
      "title": "role (TradingAgent)",
      "snippet": "Desk role enum (default AgentRole.SPECIALIST; other roles include CONSENSUS, CALIBRATION, REGIME, ARBITER, EXECUTION, SAFETY, and ADVISOR).",
      "keywords": "role TradingAgent AgentRole.SPECIALIST Desk role enum (default AgentRole.SPECIALIST; other roles include CONSENSUS, CALIBRATION, REGIME, ARBITER, EXECUTION, SAFETY, and ADVISOR)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingAgent",
      "arg_name": "model",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of TradingAgent",
      "title": "model (TradingAgent)",
      "snippet": "Optional fitted model object or shorthand string ('olivie/<model-id>', 'ollama:<tag>', or 'deterministic').",
      "keywords": "model TradingAgent None Optional fitted model object or shorthand string ('olivie/<model-id>', 'ollama:<tag>', or 'deterministic')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingAgent",
      "arg_name": "models",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of TradingAgent",
      "title": "models (TradingAgent)",
      "snippet": "Optional tuple of multiple models when one specialist runs an internal sub-ensemble.",
      "keywords": "models TradingAgent () Optional tuple of multiple models when one specialist runs an internal sub-ensemble."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingAgent",
      "arg_name": "instructions",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of TradingAgent",
      "title": "instructions (TradingAgent)",
      "snippet": "Optional plain-English role description recorded in audit logs and governance traces.",
      "keywords": "instructions TradingAgent '' Optional plain-English role description recorded in audit logs and governance traces."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingAgent",
      "arg_name": "tools",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of TradingAgent",
      "title": "tools (TradingAgent)",
      "snippet": "Optional tuple of AgentTool objects the agent is permitted to call.",
      "keywords": "tools TradingAgent () Optional tuple of AgentTool objects the agent is permitted to call."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingAgent",
      "arg_name": "memory",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of TradingAgent",
      "title": "memory (TradingAgent)",
      "snippet": "Optional dedicated memory object (None uses the team's shared 3-tier memory store).",
      "keywords": "memory TradingAgent None Optional dedicated memory object (None uses the team's shared 3-tier memory store)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-TradingAgent",
      "arg_name": "metadata",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of TradingAgent",
      "title": "metadata (TradingAgent)",
      "snippet": "Optional dictionary of custom tags stored in execution audit traces.",
      "keywords": "metadata TradingAgent None Optional dictionary of custom tags stored in execution audit traces."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AgentTool",
      "chapter_id": "agents_mcp",
      "chapter_title": "API · Multi-Agent Teams & MCP",
      "title": "AgentTool",
      "snippet": "Wraps a plain Python function as a named, self-describing tool that a TradingAgent or LocalMCPToolBridge can invoke safely inside audit logs.",
      "keywords": "AgentTool AgentTool(name, func, description='') -> None Wraps a plain Python function as a named, self-describing tool that a TradingAgent or LocalMCPToolBridge can invoke safely inside audit logs. Multi-Agent Teams & MCP"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTool",
      "arg_name": "name",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTool",
      "title": "name (AgentTool)",
      "snippet": "Short tool name (lowercase with underscores, e.g. 'spread_check').",
      "keywords": "name AgentTool (required) Short tool name (lowercase with underscores, e.g. 'spread_check')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTool",
      "arg_name": "func",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTool",
      "title": "func (AgentTool)",
      "snippet": "Callable Python function executed when the tool is invoked.",
      "keywords": "func AgentTool (required) Callable Python function executed when the tool is invoked."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTool",
      "arg_name": "description",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTool",
      "title": "description (AgentTool)",
      "snippet": "Short plain-English explanation of what the tool computes and returns.",
      "keywords": "description AgentTool '' Short plain-English explanation of what the tool computes and returns."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-ExecutionHarness",
      "chapter_id": "agents_mcp",
      "chapter_title": "API · Multi-Agent Teams & MCP",
      "title": "ExecutionHarness",
      "snippet": "Configures the shared simulation, consensus topology, and non-bypassable risk rules (+/-$1M inventory cap, participation limit, liquidity memory, and end-of-day flatten) for an AgentTeam.",
      "keywords": "ExecutionHarness ExecutionHarness(topology='deliberative_v3', scenarios=('base', 'higher_fees', 'longer_delay', 'combined_stress'), memory_s=1.0, max_participation_rate=0.25, participation_window_s=60.0, safety_shield=True, audit_fills=True, strict_causality=True, latency_jitter_ms=0.0, controller=None, use_refill_guard=False, realized_feedback_mode='off') -> None Configures the shared simulation, consensus topology, and non-bypassable risk rules (+/-$1M inventory cap, participation limit, liquidity memory, and end-of-day flatten) for an AgentTeam. Multi-Agent Teams & MCP"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "topology",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "topology (ExecutionHarness)",
      "snippet": "Multi-agent workflow topology (e.g. 'minimal_flat', 'deliberative_v3', or 'adaptive_state_machine_v6').",
      "keywords": "topology ExecutionHarness 'deliberative_v3' Multi-agent workflow topology (e.g. 'minimal_flat', 'deliberative_v3', or 'adaptive_state_machine_v6')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "scenarios",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "scenarios (ExecutionHarness)",
      "snippet": "Tuple of fee/latency stress scenarios evaluated during team replay.",
      "keywords": "scenarios ExecutionHarness ('base', 'higher_fees', 'longer_delay', 'combined_stress') Tuple of fee/latency stress scenarios evaluated during team replay."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "memory_s",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "memory_s (ExecutionHarness)",
      "snippet": "Exchange liquidity memory window in seconds (default 1.0s; 3.0s is the stricter depletion check).",
      "keywords": "memory_s ExecutionHarness 1.0 Exchange liquidity memory window in seconds (default 1.0s; 3.0s is the stricter depletion check)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "max_participation_rate",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "max_participation_rate (ExecutionHarness)",
      "snippet": "Maximum fraction of observed market volume the team may consume in one window (default 0.25 = 25%).",
      "keywords": "max_participation_rate ExecutionHarness 0.25 Maximum fraction of observed market volume the team may consume in one window (default 0.25 = 25%)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "participation_window_s",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "participation_window_s (ExecutionHarness)",
      "snippet": "Rolling time window in seconds over which max_participation_rate is enforced (default 60.0s).",
      "keywords": "participation_window_s ExecutionHarness 60.0 Rolling time window in seconds over which max_participation_rate is enforced (default 60.0s)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "safety_shield",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "safety_shield (ExecutionHarness)",
      "snippet": "If True (strongly recommended), enforces hard +/-$1M inventory cap and 23:50 UTC flattening.",
      "keywords": "safety_shield ExecutionHarness True If True (strongly recommended), enforces hard +/-$1M inventory cap and 23:50 UTC flattening."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "audit_fills",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "audit_fills (ExecutionHarness)",
      "snippet": "If True, checks every simulated fill against causal book depth and exchange timestamps.",
      "keywords": "audit_fills ExecutionHarness True If True, checks every simulated fill against causal book depth and exchange timestamps."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "strict_causality",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "strict_causality (ExecutionHarness)",
      "snippet": "If True, raises an error if any agent timestamp attempts to move backwards or peek ahead.",
      "keywords": "strict_causality ExecutionHarness True If True, raises an error if any agent timestamp attempts to move backwards or peek ahead."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "latency_jitter_ms",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "latency_jitter_ms (ExecutionHarness)",
      "snippet": "Optional extra random network latency jitter in milliseconds (0.0 = deterministic replay).",
      "keywords": "latency_jitter_ms ExecutionHarness 0.0 Optional extra random network latency jitter in milliseconds (0.0 = deterministic replay)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "controller",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "controller (ExecutionHarness)",
      "snippet": "Optional custom execution controller override (None uses the harness default).",
      "keywords": "controller ExecutionHarness None Optional custom execution controller override (None uses the harness default)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "use_refill_guard",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "use_refill_guard (ExecutionHarness)",
      "snippet": "If True, pauses re-entry briefly after depleted book levels until liquidity refills.",
      "keywords": "use_refill_guard ExecutionHarness False If True, pauses re-entry briefly after depleted book levels until liquidity refills."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-ExecutionHarness",
      "arg_name": "realized_feedback_mode",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of ExecutionHarness",
      "title": "realized_feedback_mode (ExecutionHarness)",
      "snippet": "Whether completed fills adjust live trade sizing ('off' keeps sizing based purely on pre-trade forecasts).",
      "keywords": "realized_feedback_mode ExecutionHarness 'off' Whether completed fills adjust live trade sizing ('off' keeps sizing based purely on pre-trade forecasts)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AgentTeam",
      "chapter_id": "agents_mcp",
      "chapter_title": "API · Multi-Agent Teams & MCP",
      "title": "AgentTeam",
      "snippet": "Top-level multi-agent desk orchestrator. Combine specialist agents with fluent builders (.with_adaptive_orchestration(), .with_news_curator(), .with_mcp_tools()) and execute via .run().",
      "keywords": "AgentTeam AgentTeam(name='olivie_agent_team', harness=None, agents=(), instructions='', consensus=None, memory_store=None, max_rules=32, bm25_top_k=3) -> None Top-level multi-agent desk orchestrator. Combine specialist agents with fluent builders (.with_adaptive_orchestration(), .with_news_curator(), .with_mcp_tools()) and execute via .run(). Multi-Agent Teams & MCP"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam",
      "arg_name": "name",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam",
      "title": "name (AgentTeam)",
      "snippet": "Human-readable name for the desk recorded in reports and JSONL traces.",
      "keywords": "name AgentTeam 'olivie_agent_team' Human-readable name for the desk recorded in reports and JSONL traces."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam",
      "arg_name": "harness",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam",
      "title": "harness (AgentTeam)",
      "snippet": "ExecutionHarness specifying topology, scenarios, and safety shield rules (None uses default harness).",
      "keywords": "harness AgentTeam None ExecutionHarness specifying topology, scenarios, and safety shield rules (None uses default harness)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam",
      "arg_name": "agents",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam",
      "title": "agents (AgentTeam)",
      "snippet": "Sequence of TradingAgent specialists participating in consensus.",
      "keywords": "agents AgentTeam () Sequence of TradingAgent specialists participating in consensus."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam",
      "arg_name": "instructions",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam",
      "title": "instructions (AgentTeam)",
      "snippet": "Optional top-level desk mandate stored in governance logs.",
      "keywords": "instructions AgentTeam '' Optional top-level desk mandate stored in governance logs."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam",
      "arg_name": "consensus",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam",
      "title": "consensus (AgentTeam)",
      "snippet": "Optional custom voting rule (None uses outlier-resistant Catoni averaging that ignores rogue predictions).",
      "keywords": "consensus AgentTeam None Optional custom voting rule (None uses outlier-resistant Catoni averaging that ignores rogue predictions)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam",
      "arg_name": "memory_store",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam",
      "title": "memory_store (AgentTeam)",
      "snippet": "Optional 3-tier agent memory store (short-term working memory, past dead-end lessons, and distilled rules).",
      "keywords": "memory_store AgentTeam None Optional 3-tier agent memory store (short-term working memory, past dead-end lessons, and distilled rules)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam",
      "arg_name": "max_rules",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam",
      "title": "max_rules (AgentTeam)",
      "snippet": "Maximum distilled lessons kept in memory (default 32 keeps prompts compact).",
      "keywords": "max_rules AgentTeam 32 Maximum distilled lessons kept in memory (default 32 keeps prompts compact)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam",
      "arg_name": "bm25_top_k",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam",
      "title": "bm25_top_k (AgentTeam)",
      "snippet": "Number of relevant past dead-end lessons retrieved per round via lightweight text search (default 3).",
      "keywords": "bm25_top_k AgentTeam 3 Number of relevant past dead-end lessons retrieved per round via lightweight text search (default 3)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AgentTeam.run",
      "chapter_id": "agents_mcp",
      "chapter_title": "API · Multi-Agent Teams & MCP",
      "title": "AgentTeam.run",
      "snippet": "Executes the entire multi-agent pipeline (specialists -> consensus -> causal drift/uncertainty gates -> safety shield -> exact-replay fills) on real or synthetic market data.",
      "keywords": "AgentTeam.run AgentTeam.run(tapes=None, dataset=None, scores_by_agent=None, scenarios=None, n_snapshots=360, seed=7, run_governance=False, parallel=True, max_workers=None, specialist_priors=None, row_attenuation=None) -> AgentTeamRunReport Executes the entire multi-agent pipeline (specialists -> consensus -> causal drift/uncertainty gates -> safety shield -> exact-replay fills) on real or synthetic market data. Multi-Agent Teams & MCP"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "tapes",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "tapes (AgentTeam.run)",
      "snippet": "Optional DayTapes or dict of DayTapes to replay (None auto-generates a fast synthetic day).",
      "keywords": "tapes AgentTeam.run None Optional DayTapes or dict of DayTapes to replay (None auto-generates a fast synthetic day)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "dataset",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "dataset (AgentTeam.run)",
      "snippet": "Optional pre-built MarketDataset matching tapes.",
      "keywords": "dataset AgentTeam.run None Optional pre-built MarketDataset matching tapes."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "scores_by_agent",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "scores_by_agent (AgentTeam.run)",
      "snippet": "Optional dict of precomputed edge arrays per agent name (useful for fast ablation replays).",
      "keywords": "scores_by_agent AgentTeam.run None Optional dict of precomputed edge arrays per agent name (useful for fast ablation replays)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "scenarios",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "scenarios (AgentTeam.run)",
      "snippet": "Optional tuple overriding the harness scenarios (for example ('base',)).",
      "keywords": "scenarios AgentTeam.run None Optional tuple overriding the harness scenarios (for example ('base',))."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "n_snapshots",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "n_snapshots (AgentTeam.run)",
      "snippet": "Snapshot count used when auto-generating synthetic tapes (default 360).",
      "keywords": "n_snapshots AgentTeam.run 360 Snapshot count used when auto-generating synthetic tapes (default 360)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "seed",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "seed (AgentTeam.run)",
      "snippet": "Random seed for reproducible synthetic tapes and specialist draws.",
      "keywords": "seed AgentTeam.run 7 Random seed for reproducible synthetic tapes and specialist draws."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "run_governance",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "run_governance (AgentTeam.run)",
      "snippet": "If True, runs the optional local-LLM governance claim check after replay.",
      "keywords": "run_governance AgentTeam.run False If True, runs the optional local-LLM governance claim check after replay."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "parallel",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "parallel (AgentTeam.run)",
      "snippet": "If True, evaluates independent specialist agents concurrently across worker threads.",
      "keywords": "parallel AgentTeam.run True If True, evaluates independent specialist agents concurrently across worker threads."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "max_workers",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "max_workers (AgentTeam.run)",
      "snippet": "Optional cap on concurrent specialist threads (None picks a safe CPU default).",
      "keywords": "max_workers AgentTeam.run None Optional cap on concurrent specialist threads (None picks a safe CPU default)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "specialist_priors",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "specialist_priors (AgentTeam.run)",
      "snippet": "Optional dict of initial reliability weights per specialist name.",
      "keywords": "specialist_priors AgentTeam.run None Optional dict of initial reliability weights per specialist name."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeam.run",
      "arg_name": "row_attenuation",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeam.run",
      "title": "row_attenuation (AgentTeam.run)",
      "snippet": "Optional per-timestamp confidence multiplier array (0..1) from an external gate.",
      "keywords": "row_attenuation AgentTeam.run None Optional per-timestamp confidence multiplier array (0..1) from an external gate."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-AgentTeamRunReport.to_decisions",
      "chapter_id": "agents_mcp",
      "chapter_title": "API · Multi-Agent Teams & MCP",
      "title": "AgentTeamRunReport.to_decisions",
      "snippet": "Extracts a clean executed BUY / SELL / HOLD trade table from an AgentTeamRunReport so you can audit exactly what the multi-agent desk traded and reconcile net BTC profit.",
      "keywords": "AgentTeamRunReport.to_decisions AgentTeamRunReport.to_decisions(scenario='base', include_holds=False) -> ExecutedDecisionStream Extracts a clean executed BUY / SELL / HOLD trade table from an AgentTeamRunReport so you can audit exactly what the multi-agent desk traded and reconcile net BTC profit. Multi-Agent Teams & MCP"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeamRunReport.to_decisions",
      "arg_name": "scenario",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeamRunReport.to_decisions",
      "title": "scenario (AgentTeamRunReport.to_decisions)",
      "snippet": "Scenario name to inspect (default 'base').",
      "keywords": "scenario AgentTeamRunReport.to_decisions 'base' Scenario name to inspect (default 'base')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-AgentTeamRunReport.to_decisions",
      "arg_name": "include_holds",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of AgentTeamRunReport.to_decisions",
      "title": "include_holds (AgentTeamRunReport.to_decisions)",
      "snippet": "If True, keeps HOLD rows alongside executed BUY/SELL fills.",
      "keywords": "include_holds AgentTeamRunReport.to_decisions False If True, keeps HOLD rows alongside executed BUY/SELL fills."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-LocalMCPToolBridge",
      "chapter_id": "agents_mcp",
      "chapter_title": "API · Multi-Agent Teams & MCP",
      "title": "LocalMCPToolBridge",
      "snippet": "In-process Model Context Protocol (MCP 2025-06-18 JSON-RPC 2.0) server bridge exposing tradingOlivie's read-only benchmark, topology, and safety tools behind a strict allowlist sandbox.",
      "keywords": "LocalMCPToolBridge LocalMCPToolBridge(registry=None, policy=None, bus=None, sender='local_mcp_bridge') -> None In-process Model Context Protocol (MCP 2025-06-18 JSON-RPC 2.0) server bridge exposing tradingOlivie's read-only benchmark, topology, and safety tools behind a strict allowlist sandbox. Multi-Agent Teams & MCP"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-LocalMCPToolBridge",
      "arg_name": "registry",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of LocalMCPToolBridge",
      "title": "registry (LocalMCPToolBridge)",
      "snippet": "Optional MCPToolRegistry of allowed tools (None loads the built-in 8 read-only Olivie tools).",
      "keywords": "registry LocalMCPToolBridge None Optional MCPToolRegistry of allowed tools (None loads the built-in 8 read-only Olivie tools)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-LocalMCPToolBridge",
      "arg_name": "policy",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of LocalMCPToolBridge",
      "title": "policy (LocalMCPToolBridge)",
      "snippet": "Optional MCPSandboxPolicy controlling read-only enforcement, argument size limits, and tool allowlists.",
      "keywords": "policy LocalMCPToolBridge None Optional MCPSandboxPolicy controlling read-only enforcement, argument size limits, and tool allowlists."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-LocalMCPToolBridge",
      "arg_name": "bus",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of LocalMCPToolBridge",
      "title": "bus (LocalMCPToolBridge)",
      "snippet": "Optional swarm MessageBus where tool-call audit envelopes are published.",
      "keywords": "bus LocalMCPToolBridge None Optional swarm MessageBus where tool-call audit envelopes are published."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-LocalMCPToolBridge",
      "arg_name": "sender",
      "chapter_id": "agents_mcp",
      "chapter_title": "Arg of LocalMCPToolBridge",
      "title": "sender (LocalMCPToolBridge)",
      "snippet": "Agent/component identifier stamped onto emitted audit messages (default 'local_mcp_bridge').",
      "keywords": "sender LocalMCPToolBridge 'local_mcp_bridge' Agent/component identifier stamped onto emitted audit messages (default 'local_mcp_bridge')."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-export_model_to_onnx",
      "chapter_id": "onnx_studio",
      "chapter_title": "API · ONNX, C++20, Studio & Packaging",
      "title": "export_model_to_onnx",
      "snippet": "Exports any fitted tradingOlivie model to a portable ONNX opset-17 graph (zero pickle) and optionally checks numerical parity against PyTorch / NumPy on the spot.",
      "keywords": "export_model_to_onnx export_model_to_onnx(model, output_path, seq_len=16, opset_version=17, verify=True, atol=0.0001) -> OnnxExportReport Exports any fitted tradingOlivie model to a portable ONNX opset-17 graph (zero pickle) and optionally checks numerical parity against PyTorch / NumPy on the spot. ONNX, C++20, Studio & Packaging"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_model_to_onnx",
      "arg_name": "model",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_model_to_onnx",
      "title": "model (export_model_to_onnx)",
      "snippet": "Fitted OliviePreTrainedModel instance to export.",
      "keywords": "model export_model_to_onnx (required) Fitted OliviePreTrainedModel instance to export."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_model_to_onnx",
      "arg_name": "output_path",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_model_to_onnx",
      "title": "output_path (export_model_to_onnx)",
      "snippet": "Destination .onnx file path on disk.",
      "keywords": "output_path export_model_to_onnx (required) Destination .onnx file path on disk."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_model_to_onnx",
      "arg_name": "seq_len",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_model_to_onnx",
      "title": "seq_len (export_model_to_onnx)",
      "snippet": "Temporal sequence window length baked into dynamic/sample export tracing (default 16).",
      "keywords": "seq_len export_model_to_onnx 16 Temporal sequence window length baked into dynamic/sample export tracing (default 16)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_model_to_onnx",
      "arg_name": "opset_version",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_model_to_onnx",
      "title": "opset_version (export_model_to_onnx)",
      "snippet": "ONNX file format version (17 is the standard version supported across runtimes).",
      "keywords": "opset_version export_model_to_onnx 17 ONNX file format version (17 is the standard version supported across runtimes)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_model_to_onnx",
      "arg_name": "verify",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_model_to_onnx",
      "title": "verify (export_model_to_onnx)",
      "snippet": "If True (default), runs ONNX Runtime on a probe batch and checks max numeric difference against atol.",
      "keywords": "verify export_model_to_onnx True If True (default), runs ONNX Runtime on a probe batch and checks max numeric difference against atol."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_model_to_onnx",
      "arg_name": "atol",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_model_to_onnx",
      "title": "atol (export_model_to_onnx)",
      "snippet": "Maximum allowed numeric difference (in bp) between Python and ONNX outputs during the parity check (default 0.0001 bp).",
      "keywords": "atol export_model_to_onnx 0.0001 Maximum allowed numeric difference (in bp) between Python and ONNX outputs during the parity check (default 0.0001 bp)."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-compile_cpp_engine",
      "chapter_id": "onnx_studio",
      "chapter_title": "API · ONNX, C++20, Studio & Packaging",
      "title": "compile_cpp_engine",
      "snippet": "Compiles the native C++20 inference shared library via CMake so exported ONNX models can run with sub-millisecond latency outside Python's Global Interpreter Lock (GIL).",
      "keywords": "compile_cpp_engine compile_cpp_engine(build_dir=None, source_dir=None, build_type='Release', link_ort=False, force_rebuild=False) -> Path Compiles the native C++20 inference shared library via CMake so exported ONNX models can run with sub-millisecond latency outside Python's Global Interpreter Lock (GIL). ONNX, C++20, Studio & Packaging"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compile_cpp_engine",
      "arg_name": "build_dir",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of compile_cpp_engine",
      "title": "build_dir (compile_cpp_engine)",
      "snippet": "Optional CMake build folder (None uses a clean cache folder under the user cache directory).",
      "keywords": "build_dir compile_cpp_engine None Optional CMake build folder (None uses a clean cache folder under the user cache directory)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compile_cpp_engine",
      "arg_name": "source_dir",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of compile_cpp_engine",
      "title": "source_dir (compile_cpp_engine)",
      "snippet": "Optional path to the C++ source directory (None locates the package's bundled cpp/ folder).",
      "keywords": "source_dir compile_cpp_engine None Optional path to the C++ source directory (None locates the package's bundled cpp/ folder)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compile_cpp_engine",
      "arg_name": "build_type",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of compile_cpp_engine",
      "title": "build_type (compile_cpp_engine)",
      "snippet": "CMake optimization profile (default 'Release' for maximum speed).",
      "keywords": "build_type compile_cpp_engine 'Release' CMake optimization profile (default 'Release' for maximum speed)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compile_cpp_engine",
      "arg_name": "link_ort",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of compile_cpp_engine",
      "title": "link_ort (compile_cpp_engine)",
      "snippet": "If True, links directly against the local ONNX Runtime C API dynamic library.",
      "keywords": "link_ort compile_cpp_engine False If True, links directly against the local ONNX Runtime C API dynamic library."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-compile_cpp_engine",
      "arg_name": "force_rebuild",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of compile_cpp_engine",
      "title": "force_rebuild (compile_cpp_engine)",
      "snippet": "If True, recompiles even if a built shared library already exists.",
      "keywords": "force_rebuild compile_cpp_engine False If True, recompiles even if a built shared library already exists."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-CppOnnxPredictor",
      "chapter_id": "onnx_studio",
      "chapter_title": "API · ONNX, C++20, Studio & Packaging",
      "title": "CppOnnxPredictor",
      "snippet": "High-speed C++20 + ONNX Runtime inference wrapper that scores order-book feature batches using a compiled native library and an exported .onnx model.",
      "keywords": "CppOnnxPredictor CppOnnxPredictor(bundle_or_onnx_path, lib_path=None, intra_op_threads=1, inter_op_threads=1, auto_compile=True) -> None High-speed C++20 + ONNX Runtime inference wrapper that scores order-book feature batches using a compiled native library and an exported .onnx model. ONNX, C++20, Studio & Packaging"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-CppOnnxPredictor",
      "arg_name": "bundle_or_onnx_path",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of CppOnnxPredictor",
      "title": "bundle_or_onnx_path (CppOnnxPredictor)",
      "snippet": "Path to an exported .onnx file or directory containing an ONNX model bundle.",
      "keywords": "bundle_or_onnx_path CppOnnxPredictor (required) Path to an exported .onnx file or directory containing an ONNX model bundle."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-CppOnnxPredictor",
      "arg_name": "lib_path",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of CppOnnxPredictor",
      "title": "lib_path (CppOnnxPredictor)",
      "snippet": "Optional explicit path to the compiled C++20 shared library (None auto-locates it).",
      "keywords": "lib_path CppOnnxPredictor None Optional explicit path to the compiled C++20 shared library (None auto-locates it)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-CppOnnxPredictor",
      "arg_name": "intra_op_threads",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of CppOnnxPredictor",
      "title": "intra_op_threads (CppOnnxPredictor)",
      "snippet": "CPU threads used inside a single ONNX math operation (default 1 keeps microsecond latency steady).",
      "keywords": "intra_op_threads CppOnnxPredictor 1 CPU threads used inside a single ONNX math operation (default 1 keeps microsecond latency steady)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-CppOnnxPredictor",
      "arg_name": "inter_op_threads",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of CppOnnxPredictor",
      "title": "inter_op_threads (CppOnnxPredictor)",
      "snippet": "CPU threads used across parallel graph branches (default 1 keeps latency jitter minimal).",
      "keywords": "inter_op_threads CppOnnxPredictor 1 CPU threads used across parallel graph branches (default 1 keeps latency jitter minimal)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-CppOnnxPredictor",
      "arg_name": "auto_compile",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of CppOnnxPredictor",
      "title": "auto_compile (CppOnnxPredictor)",
      "snippet": "If True, compiles the C++20 library automatically if it has not been built yet.",
      "keywords": "auto_compile CppOnnxPredictor True If True, compiles the C++20 library automatically if it has not been built yet."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-export_static_webapp",
      "chapter_id": "onnx_studio",
      "chapter_title": "API · ONNX, C++20, Studio & Packaging",
      "title": "export_static_webapp",
      "snippet": "Exports the entire self-contained Olivie Quantitative Studio site (Live Studio index.html, Documentation Portal docs.html, and 50-Card Methods Book book.html) ready for GitHub Pages or offli",
      "keywords": "export_static_webapp export_static_webapp(out_dir, repo_root=None, static_dir=None, suite=None) -> dict[str, Any] Exports the entire self-contained Olivie Quantitative Studio site (Live Studio index.html, Documentation Portal docs.html, and 50-Card Methods Book book.html) ready for GitHub Pages or offline viewing with zero external CDNs. ONNX, C++20, Studio & Packaging"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_static_webapp",
      "arg_name": "out_dir",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_static_webapp",
      "title": "out_dir (export_static_webapp)",
      "snippet": "Destination directory where the static website bundle (index.html, docs.html, book.html, static/) is written.",
      "keywords": "out_dir export_static_webapp (required) Destination directory where the static website bundle (index.html, docs.html, book.html, static/) is written."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_static_webapp",
      "arg_name": "repo_root",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_static_webapp",
      "title": "repo_root (export_static_webapp)",
      "snippet": "Optional repository root used to locate audited benchmark artifacts (None auto-detects).",
      "keywords": "repo_root export_static_webapp None Optional repository root used to locate audited benchmark artifacts (None auto-detects)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_static_webapp",
      "arg_name": "static_dir",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_static_webapp",
      "title": "static_dir (export_static_webapp)",
      "snippet": "Optional override directory for static HTML/CSS/JS assets (None uses the package's bundled static/).",
      "keywords": "static_dir export_static_webapp None Optional override directory for static HTML/CSS/JS assets (None uses the package's bundled static/)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-export_static_webapp",
      "arg_name": "suite",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of export_static_webapp",
      "title": "suite (export_static_webapp)",
      "snippet": "Optional pre-warmed ResidentModelSuite instance to reuse during export.",
      "keywords": "suite export_static_webapp None Optional pre-warmed ResidentModelSuite instance to reuse during export."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-OlivieWebServer",
      "chapter_id": "onnx_studio",
      "chapter_title": "API · ONNX, C++20, Studio & Packaging",
      "title": "OlivieWebServer",
      "snippet": "Starts the local Olivie Quantitative Studio HTTP server hosting Live Studio (/), Documentation Portal (/docs), Methods Book (/book), and live benchmark/simulation APIs.",
      "keywords": "OlivieWebServer OlivieWebServer(host='127.0.0.1', port=8080, workers=2, warmup_on_init=True, state=None) -> None Starts the local Olivie Quantitative Studio HTTP server hosting Live Studio (/), Documentation Portal (/docs), Methods Book (/book), and live benchmark/simulation APIs. ONNX, C++20, Studio & Packaging"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OlivieWebServer",
      "arg_name": "host",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of OlivieWebServer",
      "title": "host (OlivieWebServer)",
      "snippet": "Network interface to bind to (default '127.0.0.1' keeps the server private on your machine).",
      "keywords": "host OlivieWebServer '127.0.0.1' Network interface to bind to (default '127.0.0.1' keeps the server private on your machine)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OlivieWebServer",
      "arg_name": "port",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of OlivieWebServer",
      "title": "port (OlivieWebServer)",
      "snippet": "TCP port number (default 8080; pass 0 to let the operating system pick any free port).",
      "keywords": "port OlivieWebServer 8080 TCP port number (default 8080; pass 0 to let the operating system pick any free port)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OlivieWebServer",
      "arg_name": "workers",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of OlivieWebServer",
      "title": "workers (OlivieWebServer)",
      "snippet": "Number of background worker threads handling live simulation requests (default 2).",
      "keywords": "workers OlivieWebServer 2 Number of background worker threads handling live simulation requests (default 2)."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OlivieWebServer",
      "arg_name": "warmup_on_init",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of OlivieWebServer",
      "title": "warmup_on_init (OlivieWebServer)",
      "snippet": "If True (default), pre-loads default studio models at startup for instant first-click responses.",
      "keywords": "warmup_on_init OlivieWebServer True If True (default), pre-loads default studio models at startup for instant first-click responses."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-OlivieWebServer",
      "arg_name": "state",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of OlivieWebServer",
      "title": "state (OlivieWebServer)",
      "snippet": "Optional pre-initialized OlivieWebAppState object to share across HTTP and ASGI apps.",
      "keywords": "state OlivieWebServer None Optional pre-initialized OlivieWebAppState object to share across HTTP and ASGI apps."
    },
    {
      "kind": "api",
      "view": "api",
      "id": "api-build_submission_zip",
      "chapter_id": "onnx_studio",
      "chapter_title": "API · ONNX, C++20, Studio & Packaging",
      "title": "build_submission_zip",
      "snippet": "Packages a clean, self-contained, pre-seal hygiene-audited tradingOlivie_solution.zip archive containing the Proprietary Evaluation-Only LICENSE, executive README_REVIEWER.md, standalone run",
      "keywords": "build_submission_zip build_submission_zip(output_path='olivie-output/tradingOlivie_solution.zip', include_source=True, include_notebooks=True, include_charts=True, include_taxonomy=True, include_docs=True, session_result=None, day='20230201', author='Daniil Emtsev', recipient=None, repo_root=None) -> SubmissionBundleReport Packages a clean, self-contained, pre-seal hygiene-audited tradingOlivie_solution.zip archive containing the Proprietary Evaluation-Only LICENSE, executive README_REVIEWER.md, standalone run_solution.py verifier, SHA-256 MANIFEST.json, PnL/position charts, high-resolution methods taxonomy PNG & vector PDF, 101-row audited methods_table.csv, and optional notebooks/docs/source. ONNX, C++20, Studio & Packaging"
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "output_path",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "output_path (build_submission_zip)",
      "snippet": "Destination path for the generated ZIP archive (default 'olivie-output/tradingOlivie_solution.zip').",
      "keywords": "output_path build_submission_zip 'olivie-output/tradingOlivie_solution.zip' Destination path for the generated ZIP archive (default 'olivie-output/tradingOlivie_solution.zip')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "include_source",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "include_source (build_submission_zip)",
      "snippet": "If True (default), includes clean installable src/, cpp/, tests/, and pyproject.toml when running from a checkout.",
      "keywords": "include_source build_submission_zip True If True (default), includes clean installable src/, cpp/, tests/, and pyproject.toml when running from a checkout."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "include_notebooks",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "include_notebooks (build_submission_zip)",
      "snippet": "If True (default), bundles the 5 live-executed Colab/Jupyter .ipynb notebooks when present.",
      "keywords": "include_notebooks build_submission_zip True If True (default), bundles the 5 live-executed Colab/Jupyter .ipynb notebooks when present."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "include_charts",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "include_charts (build_submission_zip)",
      "snippet": "If True (default), generates and includes Position+PnL, 1-day PnL, and multi-day L26 PnL PNG charts.",
      "keywords": "include_charts build_submission_zip True If True (default), generates and includes Position+PnL, 1-day PnL, and multi-day L26 PnL PNG charts."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "include_taxonomy",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "include_taxonomy (build_submission_zip)",
      "snippet": "If True (default), bundles both the 300 DPI PNG and vector PDF High-Resolution Methods Taxonomy diagrams.",
      "keywords": "include_taxonomy build_submission_zip True If True (default), bundles both the 300 DPI PNG and vector PDF High-Resolution Methods Taxonomy diagrams."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "include_docs",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "include_docs (build_submission_zip)",
      "snippet": "If True (default), includes README.md and key executive markdown audit/methodology documents when present.",
      "keywords": "include_docs build_submission_zip True If True (default), includes README.md and key executive markdown audit/methodology documents when present."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "session_result",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "session_result (build_submission_zip)",
      "snippet": "Optional live SessionResult, BacktestReport, or scenario mapping to plot live position/PnL curves and export executed decision CSVs.",
      "keywords": "session_result build_submission_zip None Optional live SessionResult, BacktestReport, or scenario mapping to plot live position/PnL curves and export executed decision CSVs."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "day",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "day (build_submission_zip)",
      "snippet": "Reference UTC session date in YYYYMMDD or YYYY-MM-DD format used for chart and summary naming (default '20230201').",
      "keywords": "day build_submission_zip '20230201' Reference UTC session date in YYYYMMDD or YYYY-MM-DD format used for chart and summary naming (default '20230201')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "author",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "author (build_submission_zip)",
      "snippet": "Author attribution written into LICENSE, README_REVIEWER.md, and MANIFEST.json (default 'Daniil Emtsev').",
      "keywords": "author build_submission_zip 'Daniil Emtsev' Author attribution written into LICENSE, README_REVIEWER.md, and MANIFEST.json (default 'Daniil Emtsev')."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "recipient",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "recipient (build_submission_zip)",
      "snippet": "Optional evaluator or organization name prepended as a clear evaluation-only header inside the bundled LICENSE.",
      "keywords": "recipient build_submission_zip None Optional evaluator or organization name prepended as a clear evaluation-only header inside the bundled LICENSE."
    },
    {
      "kind": "arg",
      "view": "api",
      "id": "api-build_submission_zip",
      "arg_name": "repo_root",
      "chapter_id": "onnx_studio",
      "chapter_title": "Arg of build_submission_zip",
      "title": "repo_root (build_submission_zip)",
      "snippet": "Optional explicit repository checkout directory (auto-detected by default; falls back gracefully in isolated wheel installs).",
      "keywords": "repo_root build_submission_zip None Optional explicit repository checkout directory (auto-detected by default; falls back gracefully in isolated wheel installs)."
    }
  ]
};
