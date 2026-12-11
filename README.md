<p align="center"><a href="https://daniil-777.github.io/olivieStudio/"><img src="site/static/olivie-icon.svg" width="76" height="76" alt="Olivie"></a></p>

<h1 align="center">Olivie Studio</h1>
<p align="center">Replay trading sessions, train market signals and compare models in your browser.</p>

<p align="center">
  <a href="https://github.com/daniil-777/olivieStudio/actions/workflows/pages.yml"><img src="https://github.com/daniil-777/olivieStudio/actions/workflows/pages.yml/badge.svg?branch=main" alt="Studio build, tests and Pages deployment"></a>
  <a href="https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/olivie-studio-quickstart.ipynb"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open the quickstart in Google Colab"></a>
</p>

<p align="center">
  <a href="https://daniil-777.github.io/olivieStudio/"><strong>Open Studio</strong></a> ·
  <a href="https://daniil-777.github.io/olivieStudio/docs.html">Documentation</a> ·
  <a href="https://daniil-777.github.io/olivieStudio/index.html#architecture">Library pipeline</a> ·
  <a href="https://daniil-777.github.io/olivieStudio/index.html#benchmarks">Compare methods</a> ·
  <a href="https://daniil-777.github.io/olivieStudio/index.html#optimizer">Model optimizer</a> ·
  <a href="https://daniil-777.github.io/olivieStudio/book.html?lang=en">Methods book</a> ·
  <a href="https://daniil-777.github.io/olivieStudio/book.html?lang=ru" lang="ru">Книга на русском</a> ·
  <a href="https://github.com/daniil-777/tradingOlivie">Python library</a>
</p>

## Install and run a model

Use Python 3.11 or later and an account with access to the library repository.

```bash
git clone https://github.com/daniil-777/tradingOlivie.git
cd tradingOlivie
python3 -m venv .venv
source .venv/bin/activate
python -m pip install '.[fast]'
python -c "import tradingOlivie; print(tradingOlivie.__name__, tradingOlivie.__version__)"
```

**Output (last line)**

```text
tradingOlivie 3.2.0
```

Set `OLIVIE_RAW_S3_BASE_URL` to the download directory from your task’s **Market data** section, or set `OLIVIE_RAW_TAPES_DIR` to a folder containing its two daily recording pairs. This CPU example opens the original text, fits and fine-tunes on two chronological portions of January 30, then predicts February 1. [Full recorded-data quickstart](https://github.com/daniil-777/tradingOlivie#quickstart)

```python
import os
from pathlib import Path
import tradingOlivie

root = Path(os.environ.get("OLIVIE_RAW_TAPES_DIR", "recordings"))
cache = Path(os.environ.get("OLIVIE_README_CACHE", "recording-cache"))

def recorded(day, *, labels):
    folder = tradingOlivie.fetch_task_recordings(day, root)
    tape = tradingOlivie.read_task_day(folder, day, work_dir=cache)
    return tradingOlivie.MarketDataset.from_tapes(tape, include_labels=labels, include_multimodal=False)[0]

train = recorded("20230130", labels=True)
test = recorded("20230201", labels=False)
earlier, later = next(tradingOlivie.PurgedHoldoutSplit(val_fraction=0.35, embargo_s=450).split(train))
forecast = tradingOlivie.select_finetune_predict(train.slice_rows(earlier), train.slice_rows(later), test)
print(test.day, forecast.edge_bp.shape)
```

**Output**

```text
20230201 (4003, 2, 2, 6)
```

<!-- architecture-directory -->
<details>
<summary>Architecture diagrams by method</summary>

[![Kramers–Langevin model architecture](site/static/media/method-atlas/en/sdk-kramers-langevin-de.svg)](site/static/media/method-atlas/en/sdk-kramers-langevin-de.svg)

[Browse the illustrated directory, Russian figures and implementation sources](https://github.com/daniil-777/tradingOlivie/blob/main/docs/media/README.md)

**Book methods**

- [1-Day Queue + Degree-1 Homogeneous Differential Equations (SV)](site/static/media/method-atlas/en/book-homog.svg) · [1-Day Queue + 7-Model Differential-Equation Bank (Rung 1 SV)](site/static/media/method-atlas/en/rung1.svg) · [1-Day Coupled Two-Queue DE & Dual-Venue Control (Track A DV)](site/static/media/method-atlas/en/rung1-dv.svg) · [Order-Flow v2 Multi-Scale Rule Cascade (`olivie_flow_v2` & `laconic_v14`)](site/static/media/method-atlas/en/flow-rule.svg) · [Order-Flow v2 Pillar (`olivie/flow-cascade-v2`, Hawkes + OddRevIN + RefillGuard)](site/static/media/method-atlas/en/flow-pillar.svg) · [Mirror-Balanced Dollar-Weighted Closed-Form Ridge (`ridge_langevin`)](site/static/media/method-atlas/en/ridge.svg)
- [Underdamped Position-Velocity Kramers-Langevin SDE (`kramers_langevin_de`)](site/static/media/method-atlas/en/kramers.svg) · [Hyperbolic Finite-Speed Telegrapher Wave PDE (`telegrapher_advection_pde`)](site/static/media/method-atlas/en/telegraph.svg) · [Multi-Day 9-Model Queue Bank + 4-Model Homogeneous PDE Fusion (`lob9-de4`)](site/static/media/method-atlas/en/lob9-de4.svg) · [Multi-Day Queue + Differential Equations + 28 Slow Regime States (`lob-ts28`)](site/static/media/method-atlas/en/lob-ts28.svg) · [5-Day Few-Shot Pure Queue + Differential Equations (`five-day`, Rung 2 SV)](site/static/media/method-atlas/en/five-day.svg) · [1-Day Queue + Homogeneous DE + Zero-Gate FiLM Text (`n6-sv`)](site/static/media/method-atlas/en/n6-sv.svg)
- [1-Day Two-Queue Homogeneous DE + Zero-Gate FiLM Text (`n6-dv`)](site/static/media/method-atlas/en/n6-dv.svg) · [1-Day `N6` Strictly Nested `6x5` Isolation Protocol (`n6-nested`)](site/static/media/method-atlas/en/n6-nested.svg) · [1-Day `N6` Forward-Only Expanding Intraday Fit (`n6-forward`, `04:00 UTC`)](site/static/media/method-atlas/en/n6-forward.svg) · [1-Day Queue-Queried Cross-Attention + Homogeneous DP (`resattn-sv`)](site/static/media/method-atlas/en/resattn-sv.svg) · [1-Day 10-Domain Intraday `MM96` + Sticky-DP Mood Control (`intraday-mood`)](site/static/media/method-atlas/en/intraday-mood.svg) · [Multi-Day 10-Topic MM96 + Homogeneous DE + Dual-Queue Bellman DP](site/static/media/method-atlas/en/mm96-de-dv.svg)
- [Multi-Day MM96 + Homogeneous DE + Single-Queue Patient Bellman DP](site/static/media/method-atlas/en/mm96-de-sv.svg) · [Rung 5: Horizon-Decoupled 10-Topic MM96 + Sticky-DP Mood + Dual-Queue DP](site/static/media/method-atlas/en/rung5.svg) · [Rung 4: Single-Queue 10-Topic MM96 + Sticky-DP Mood Ablation](site/static/media/method-atlas/en/rung4.svg) · [ResAttnHomog Multimodal Transformer + Dual-Queue Bellman DP](site/static/media/method-atlas/en/resattn-multi-dv.svg) · [Causal 5-Minute Matured-Outcome Huber Router + RefillGuard](site/static/media/method-atlas/en/router.svg) · [Frozen Bank-Filtered N6 Study Reference (w_t = 1.0 Anchor)](site/static/media/method-atlas/en/router-bank.svg)
- [MoodTrajectoryHJB: Multi-Horizon Regime Fan & Free-Boundary Control](site/static/media/method-atlas/en/mood-hjb.svg) · [Market Mood v2 Pillar: Jump-Penalized Filter & Residual-Persistence TCN](site/static/media/method-atlas/en/market-mood.svg) · [Expectile-IQL Distributional RL: 24-DoF Joseph KF & 64-Quantile Critic](site/static/media/method-atlas/en/iql.svg) · [SCPI-QR-V2: Two-Stage Stochastic Recourse & Supported Policy Iteration](site/static/media/method-atlas/en/scpi.svg) · [Distributional & SCPI RL Pillar: Unified Belief, 64-QR & Support Fallback](site/static/media/method-atlas/en/rl-pillar.svg) · [ONNX Opset-17 Compiler & C++20 vs Python 3-Clock Latency Architecture](site/static/media/method-atlas/en/runtime.svg)
- [Published 1-Day Reference Ensemble (9 Neural/DE/Linear Families)](site/static/media/method-atlas/en/ref9.svg) · [Z2BaggedTreeModel (tree_lin): Sign-Symmetric Linear-Leaf Bagged Trees](site/static/media/method-atlas/en/tree.svg) · [Reference + Sign-Symmetric Trees (3 : 1 Cross-Family Ensemble)](site/static/media/method-atlas/en/ref-tree.svg) · [Card 34 · Equal10 — Uniform 10-Family Perception Ensemble](site/static/media/method-atlas/en/equal10.svg) · [Card 35 · Adaptive Execution XL — Five-Policy Execution Selector (Shipped Incumbent)](site/static/media/method-atlas/en/xl.svg) · [Card 36 · Adaptive Execution L — Fixed Policy with Causal Recalibration (Shipped)](site/static/media/method-atlas/en/l.svg)
- [Card 37 · Adaptive Execution M — Teacher-Distilled Zero-Neural Stack (Research)](site/static/media/method-atlas/en/m.svg) · [Card 38 · Adaptive Execution S — 30 KB Distilled Linear Floor (Research)](site/static/media/method-atlas/en/s.svg) · [Card 39 · shadow_lowcharge — Knightian Disagreement Hurdle on XL (v40 Stage-2)](site/static/media/method-atlas/en/lowcharge.svg) · [Card 40 · Single Neural Student (tstuXL) — Homogeneous SwiGLU Distillation + Teacher MOC](site/static/media/method-atlas/en/stu1.svg) · [Card 41 · 4-Student Distilled Ensemble (tstus4) — Multi-Scale Neural Student Average](site/static/media/method-atlas/en/stu4.svg) · [Card 42 · AdaptiveMethodSelector v2 (Online) — MCS + Paired-EB + BOA + Tail-Slope MOC](site/static/media/method-atlas/en/selector-online.svg)
- [Card 43 · AdaptiveMethodSelector v2 (Static) — Frozen Offline MCS + Empirical-Bayes Router](site/static/media/method-atlas/en/selector-static.svg) · [Card 44 · V43-A (IRLS Huber Blend) — Outlier-Proof Perception & Pre-Registered Honest Exit](site/static/media/method-atlas/en/v43a.svg) · [Card 45 · V43-P (XL + H1a Pacer) — Dual-Price Participation Pacer & Integral Lag Lesson](site/static/media/method-atlas/en/v43p.svg) · [Card 46 · Live Readout fam03q — Tempered Bayesian Last-Layer Filter & The Burst-Inventory Paradox](site/static/media/method-atlas/en/fam03q.svg) · [Card 47 · ProbNet M (mix:M@mu) — Distributional Neural Stacker & Single-Day Tail-Rank Scrambling](site/static/media/method-atlas/en/probnet.svg) · [Card 48 · 84% Prob Gate on L (ref~g1) — 1-Sigma Lower-Confidence Abstention & Over-Pruning](site/static/media/method-atlas/en/probgate.svg)
- [Card 49 · T2+XL — Burst-Deduplicated High-Fee Calibration & The 2-Day Mirage](site/static/media/method-atlas/en/t2.svg) · [Card 50 · Fusion Fork F — Multi-Day + 1-Day Forecast Blend (Scope Boundary & Geometry Mismatch)](site/static/media/method-atlas/en/fusion.svg)

**Benchmark methods**

- [Five-day news and market-regime controller · two venues](site/static/media/method-atlas/en/fiveday-mood-dv.svg) · [Five-day news and market-regime controller · BitMEX only](site/static/media/method-atlas/en/fiveday-mood-sv.svg) · [Nine book models with four dynamics models · BitMEX only](site/static/media/method-atlas/en/lob9-de4.svg) · [Multi-day MM96 with Bellman execution · two venues](site/static/media/method-atlas/en/mm96-de-dv.svg) · [Multi-day MM96 with Bellman execution · two venues · recorded ticks](site/static/media/method-atlas/en/mm96-de-dv.svg) · [Multi-day MM96 with Bellman execution · BitMEX only](site/static/media/method-atlas/en/mm96-de-sv.svg)
- [Multi-day MM96 with Bellman execution · BitMEX only · recorded ticks](site/static/media/method-atlas/en/mm96-de-sv.svg) · [Multi-day residual news attention · two venues](site/static/media/method-atlas/en/resattn-multi-dv.svg) · [Multi-day residual news attention · BitMEX only](site/static/media/method-atlas/en/multiday-resattn-sv.svg) · [One-day N6 with gated news · two venues](site/static/media/method-atlas/en/n6-dv.svg) · [One-day N6 with gated news · two venues · recorded ticks](site/static/media/method-atlas/en/n6-dv.svg) · [One-day N6 with gated news · BitMEX only](site/static/media/method-atlas/en/n6-sv.svg)
- [One-day N6 with gated news · BitMEX only · recorded ticks](site/static/media/method-atlas/en/n6-sv.svg) · [One-day MM96 with market-regime control · two venues](site/static/media/method-atlas/en/oneday-mood-dv.svg) · [One-day MM96 with market-regime control · BitMEX only](site/static/media/method-atlas/en/intraday-mood.svg) · [Improved market-only N0 · BitMEX only](site/static/media/method-atlas/en/market-only-n0.svg) · [Improved market-only N0 · BitMEX only · recorded ticks](site/static/media/method-atlas/en/market-only-n0.svg) · [One-day residual news attention · two venues](site/static/media/method-atlas/en/oneday-resattn-dv.svg)
- [One-day residual news attention · BitMEX only](site/static/media/method-atlas/en/resattn-sv.svg) · [Legacy multi-day MM64 · two venues](site/static/media/method-atlas/en/mm64-dv.svg) · [Legacy multi-day MM64 · BitMEX only](site/static/media/method-atlas/en/mm64-sv.svg) · [One-day eight-model physics ensemble · BitMEX only](site/static/media/method-atlas/en/pure-de8-day.svg) · [Multi-day eight-model physics ensemble · BitMEX only](site/static/media/method-atlas/en/pure-de8-multiday.svg) · [Rung 1 · one-day order-book ensemble](site/static/media/method-atlas/en/rung1.svg)
- [Rung 2 · five-day order-book ensemble](site/static/media/method-atlas/en/five-day.svg) · [Rung 3 · multi-day book model with TS28](site/static/media/method-atlas/en/lob-ts28.svg) · [Rung 4 · multi-day news and regime ensemble · BitMEX only](site/static/media/method-atlas/en/rung4.svg) · [Rung 5 · multi-day news and regime ensemble · two venues](site/static/media/method-atlas/en/rung5.svg) · [Track A · one-day order-book ensemble · two venues](site/static/media/method-atlas/en/rung1-dv.svg) · [Track A · one-day homogeneous dynamics · two venues](site/static/media/method-atlas/en/homogeneous-track-dv.svg)
- [Track A · one-day homogeneous dynamics · BitMEX only](site/static/media/method-atlas/en/book-homog.svg) · [Adaptive Execution L · online calibration](site/static/media/method-atlas/en/l.svg) · [Adaptive Execution M · distilled linear model and trees](site/static/media/method-atlas/en/m.svg) · [Adaptive Execution S · frozen linear student](site/static/media/method-atlas/en/s.svg) · [Adaptive Execution XL · five shadow controllers](site/static/media/method-atlas/en/xl.svg) · [Nine-family reference with a tree contribution](site/static/media/method-atlas/en/ref-tree.svg)
- [Equal10 · equal-weight forecast ensemble](site/static/media/method-atlas/en/equal10.svg) · [Fusion F · multi-day and one-day forecasts](site/static/media/method-atlas/en/fusion.svg) · [ADI–Prony · fast and slow book dynamics](site/static/media/method-atlas/en/sdk-adi-prony.svg) · [Bellman target-position distillation](site/static/media/method-atlas/en/sdk-bellman-aim-distiller.svg) · [Low-rank Tucker book–news interactions](site/static/media/method-atlas/en/sdk-bilinear-tucker-multimodal.svg) · [Rational Chebyshev network](site/static/media/method-atlas/en/sdk-chebyshev-rational-kan.svg)
- [Order-book queries over news groups](site/static/media/method-atlas/en/sdk-cross-attn-multimodal.svg) · [Domain-grouped news fusion](site/static/media/method-atlas/en/sdk-domain-grouped-multimodal.svg) · [Fokker–Planck · drift, diffusion and jumps](site/static/media/method-atlas/en/sdk-fokker-planck-km.svg) · [Regime-gated mixture of experts](site/static/media/method-atlas/en/sdk-gauge-regime-moe.svg) · [TiDE · dense encoder of recent events](site/static/media/method-atlas/en/sdk-google-tide.svg) · [Griffin · decaying memory and local attention](site/static/media/method-atlas/en/sdk-griffin-fdt.svg)
- [Homogeneous liquid state-space model](site/static/media/method-atlas/en/sdk-homog-liquid-ssm.svg) · [Homogeneous gated perceptron](site/static/media/method-atlas/en/sdk-homog-swiglu-mlp.svg) · [Ensemble with separate horizon weights](site/static/media/method-atlas/en/sdk-horizon-decoupled-ensemble.svg) · [Lorentz-normalized liquid state-space model](site/static/media/method-atlas/en/sdk-lorentz-liquid-ssm.svg) · [Mori–Zwanzig · market memory](site/static/media/method-atlas/en/sdk-mori-zwanzig.svg) · [Multi-horizon market-regime forecaster](site/static/media/method-atlas/en/sdk-multihorizon-mood-forecaster.svg)
- [Patch mixer for order-book history](site/static/media/method-atlas/en/sdk-patch-tsmixer.svg) · [Dissipative port-Hamiltonian network](site/static/media/method-atlas/en/sdk-port-hamiltonian.svg) · [Langevin ridge regression](site/static/media/method-atlas/en/sdk-ridge-langevin.svg) · [Rough Hawkes WaveNet for order flow](site/static/media/method-atlas/en/sdk-rough-hawkes-wavenet.svg) · [Temporal fusion with variable selection](site/static/media/method-atlas/en/sdk-tft-varsel.svg) · [Driven, damped order-book oscillator](site/static/media/method-atlas/en/sdk-uddo-physres.svg)
- [Unsupervised market-regime consensus](site/static/media/method-atlas/en/sdk-unsupervised-mood-consensus.svg) · [Buy–sell symmetric boosted trees](site/static/media/method-atlas/en/sdk-z2-antisym-gbdt.svg) · [Zero-gate news modulation](site/static/media/method-atlas/en/sdk-zerogate-film-multimodal.svg) · [Zero-order-hold lead–lag state model](site/static/media/method-atlas/en/sdk-zoh-cde-leadlag-ssm.svg) · [fam03q · online ridge readout on L](site/static/media/method-atlas/en/fam03q.svg) · [Multi-day LOB9 and DE4 · two venues](site/static/media/method-atlas/en/multiday-lob9-dv.svg)
- [Multi-day LOB9 and DE4 · BitMEX only](site/static/media/method-atlas/en/lob9-de4.svg) · [Tier L with an 84% cost-coverage gate](site/static/media/method-atlas/en/probgate.svg) · [ProbNet M · distributional forecast mixture](site/static/media/method-atlas/en/probnet.svg) · [Original nine-family reference · recorded ticks](site/static/media/method-atlas/en/ref9.svg) · [remix0 · independently refitted Tier L](site/static/media/method-atlas/en/l.svg) · [Scale-free ridge with online gain](site/static/media/method-atlas/en/ridge-gain.svg)
- [Adaptive selector v2 · scenario-online](site/static/media/method-atlas/en/selector-online.svg) · [Adaptive selector v2 · static](site/static/media/method-atlas/en/selector-static.svg) · [Distilled forecast mixture with leader switching](site/static/media/method-atlas/en/shadow-dmix.svg) · [Five shadow copies with equal allocation](site/static/media/method-atlas/en/shadow-equal-five.svg) · [XL with a faster high-fee calibration](site/static/media/method-atlas/en/shadow-faster-high-fee.svg) · [XL with a low-fee disagreement charge](site/static/media/method-atlas/en/lowcharge.svg)
- [T2 + XL · high-fee calibration by decision](site/static/media/method-atlas/en/t2.svg) · [Mirror-symmetric bagged trees with linear leaves](site/static/media/method-atlas/en/tree.svg) · [One neural student distilled from XL](site/static/media/method-atlas/en/stu1.svg) · [Four independently trained students](site/static/media/method-atlas/en/stu4.svg) · [Expectile IQL · offline action values](site/static/media/method-atlas/en/iql.svg) · [Market-regime trajectory with HJB execution](site/static/media/method-atlas/en/mood-hjb.svg)
- [Nested January N6 · locked single-venue execution](site/static/media/method-atlas/en/nested-locked-sv.svg) · [Nested January N6 · original Bellman execution](site/static/media/method-atlas/en/nested-stock-dp.svg) · [Laconic v14 · one-second taker bursts](site/static/media/method-atlas/en/flow-laconic.svg) · [NextGen v4 · cross-venue flow confirmation](site/static/media/method-atlas/en/flow-staged-dual.svg) · [Olivie Flow v2 · multi-scale order flow](site/static/media/method-atlas/en/flow-rule.svg) · [Matched Bellman execution teacher](site/static/media/method-atlas/en/bellman-matched-teacher.svg)
- [Adaptive N6 news router · five-minute memory](site/static/media/method-atlas/en/router.svg) · [N6 · fixed bank-news expert](site/static/media/method-atlas/en/router-bank.svg) · [SCPI with supported quantile recourse](site/static/media/method-atlas/en/scpi.svg) · [V43-A · robust reweighting and participation pacing](site/static/media/method-atlas/en/v43a.svg) · [V43-P · participation control on XL](site/static/media/method-atlas/en/v43p.svg)

**SDK model types**

- [adi_prony](site/static/media/method-atlas/en/sdk-adi-prony.svg) · [bellman_aim_distiller](site/static/media/method-atlas/en/sdk-bellman-aim-distiller.svg) · [bilinear_tucker_multimodal](site/static/media/method-atlas/en/sdk-bilinear-tucker-multimodal.svg) · [chebyshev_rational_kan](site/static/media/method-atlas/en/sdk-chebyshev-rational-kan.svg) · [cross_attn_multimodal](site/static/media/method-atlas/en/sdk-cross-attn-multimodal.svg) · [distributional_quantile_rl](site/static/media/method-atlas/en/sdk-distributional-quantile-rl.svg)
- [domain_grouped_multimodal](site/static/media/method-atlas/en/sdk-domain-grouped-multimodal.svg) · [fokker_planck_km](site/static/media/method-atlas/en/sdk-fokker-planck-km.svg) · [gauge_regime_moe](site/static/media/method-atlas/en/sdk-gauge-regime-moe.svg) · [google_tide](site/static/media/method-atlas/en/sdk-google-tide.svg) · [griffin_fdt](site/static/media/method-atlas/en/sdk-griffin-fdt.svg) · [homog_liquid_ssm](site/static/media/method-atlas/en/sdk-homog-liquid-ssm.svg)
- [homog_swiglu_mlp](site/static/media/method-atlas/en/sdk-homog-swiglu-mlp.svg) · [horizon_decoupled_ensemble](site/static/media/method-atlas/en/sdk-horizon-decoupled-ensemble.svg) · [kramers_langevin_de](site/static/media/method-atlas/en/sdk-kramers-langevin-de.svg) · [lob_de_news_residual_fusion](site/static/media/method-atlas/en/sdk-lob-de-news-residual-fusion.svg) · [lorentz_liquid_ssm](site/static/media/method-atlas/en/sdk-lorentz-liquid-ssm.svg) · [mori_zwanzig](site/static/media/method-atlas/en/sdk-mori-zwanzig.svg)
- [multihorizon_mood_forecaster](site/static/media/method-atlas/en/sdk-multihorizon-mood-forecaster.svg) · [multiscale_cross_venue_flow](site/static/media/method-atlas/en/sdk-multiscale-cross-venue-flow.svg) · [patch_tsmixer](site/static/media/method-atlas/en/sdk-patch-tsmixer.svg) · [port_hamiltonian](site/static/media/method-atlas/en/sdk-port-hamiltonian.svg) · [res_attn_homog_multimodal](site/static/media/method-atlas/en/sdk-res-attn-homog-multimodal.svg) · [residual_persistence_mood_forecaster](site/static/media/method-atlas/en/sdk-residual-persistence-mood-forecaster.svg)
- [ridge_langevin](site/static/media/method-atlas/en/sdk-ridge-langevin.svg) · [rough_hawkes_wavenet](site/static/media/method-atlas/en/sdk-rough-hawkes-wavenet.svg) · [sparse_jump_skill_mood_detector](site/static/media/method-atlas/en/sdk-sparse-jump-skill-mood-detector.svg) · [telegrapher_advection_pde](site/static/media/method-atlas/en/sdk-telegrapher-advection-pde.svg) · [tft_varsel](site/static/media/method-atlas/en/sdk-tft-varsel.svg) · [uddo_physres](site/static/media/method-atlas/en/sdk-uddo-physres.svg)
- [unsupervised_mood_consensus](site/static/media/method-atlas/en/sdk-unsupervised-mood-consensus.svg) · [z2_antisym_gbdt](site/static/media/method-atlas/en/sdk-z2-antisym-gbdt.svg) · [zerogate_film_multimodal](site/static/media/method-atlas/en/sdk-zerogate-film-multimodal.svg) · [zoh_cde_leadlag_ssm](site/static/media/method-atlas/en/sdk-zoh-cde-leadlag-ssm.svg)

**Optimizer models**

- [adi_prony](site/static/media/method-atlas/en/sdk-adi-prony.svg) · [chebyshev_rational_kan](site/static/media/method-atlas/en/sdk-chebyshev-rational-kan.svg) · [distributional_quantile_rl](site/static/media/method-atlas/en/sdk-distributional-quantile-rl.svg) · [domain_grouped_multimodal](site/static/media/method-atlas/en/sdk-domain-grouped-multimodal.svg) · [fokker_planck_km](site/static/media/method-atlas/en/sdk-fokker-planck-km.svg) · [google_tide](site/static/media/method-atlas/en/sdk-google-tide.svg)
- [griffin_fdt](site/static/media/method-atlas/en/sdk-griffin-fdt.svg) · [homog_liquid_ssm](site/static/media/method-atlas/en/sdk-homog-liquid-ssm.svg) · [homog_swiglu_mlp](site/static/media/method-atlas/en/sdk-homog-swiglu-mlp.svg) · [kramers_langevin_de](site/static/media/method-atlas/en/sdk-kramers-langevin-de.svg) · [lorentz_liquid_ssm](site/static/media/method-atlas/en/sdk-lorentz-liquid-ssm.svg) · [mori_zwanzig](site/static/media/method-atlas/en/sdk-mori-zwanzig.svg)
- [multiscale_cross_venue_flow](site/static/media/method-atlas/en/sdk-multiscale-cross-venue-flow.svg) · [patch_tsmixer](site/static/media/method-atlas/en/sdk-patch-tsmixer.svg) · [port_hamiltonian](site/static/media/method-atlas/en/sdk-port-hamiltonian.svg) · [res_attn_homog_multimodal](site/static/media/method-atlas/en/sdk-res-attn-homog-multimodal.svg) · [ridge_langevin](site/static/media/method-atlas/en/sdk-ridge-langevin.svg) · [rough_hawkes_wavenet](site/static/media/method-atlas/en/sdk-rough-hawkes-wavenet.svg)
- [scale_free_ridge](site/static/media/method-atlas/en/opt-scale-free-ridge.svg) · [telegrapher_advection_pde](site/static/media/method-atlas/en/sdk-telegrapher-advection-pde.svg) · [tft_varsel](site/static/media/method-atlas/en/sdk-tft-varsel.svg) · [uddo_physres](site/static/media/method-atlas/en/sdk-uddo-physres.svg) · [z2_antisym_gbdt](site/static/media/method-atlas/en/sdk-z2-antisym-gbdt.svg) · [z2_bagged_trees](site/static/media/method-atlas/en/opt-linear-leaf-trees.svg)
- [z2_bagged_trees_const](site/static/media/method-atlas/en/opt-constant-leaf-trees.svg) · [zoh_cde_leadlag_ssm](site/static/media/method-atlas/en/sdk-zoh-cde-leadlag-ssm.svg)

</details>
<!-- /architecture-directory -->

<details>
<summary>Studio tools and their data</summary>

| Tab | What you can do |
| --- | --- |
| Run Day Studio | Choose a sample day or upload a tape to see its four PnL curves. Above the published results table, compare net BTC for all 95 catalog entries, switch execution scenarios, and read which recordings each result covers. Select a method name to open its book explanation. |
| Online Fine-Tune & News Lab | Choose a training approach, upload dated prices, select a model and fit it. News modes display the time-stamped feed. Open a later target day to compare the four execution accounts and their net PnL. |
| Model optimizer | Rank published models under matching execution assumptions, search measured temporal-model settings, or fit and evaluate the SDK selector on dated recordings through a connected server. |
| All-Methods Benchmark | Search and sort the catalog. The default curves use dated session closes. Select horizontal bars to compare recorded period totals. Both views follow the table filters. Forecast-only entries show when trading PnL is unavailable. Browse the eight source tables or export the results. |
| Next-Day Probabilistic Forecast | Choose a session, optionally add market text and examine the forecast quantiles and regime probabilities. |
| Library Pipeline | Select a stage to see what it receives, what it produces and where to read more. The same diagram is available in the book’s Foundations chapter. The tab also shows backend timings. |

The three sample tapes are synthetic. Run Day shows the four accounts for the recording you selected. The ranking below lists the published benchmark results and sorts them by the column you choose. [Browse the 50 method cards](https://daniil-777.github.io/olivieStudio/book.html) · [Open the Top 10 chapter](https://daniil-777.github.io/olivieStudio/book.html#chapter-g4-top-10-methods)

During a scratch fit, the Lab displays the measured training loss at the optimizer updates. [Fine-tuning audit and measured timings](docs/fine-tuning-audit.md)

The smaller seeded market lab remains available at its own address. [Open the market lab](https://daniil-777.github.io/olivieStudio/lab/)

</details>

<details>
<summary>Run and test locally</summary>

Use Node.js 22 or later and Python 3 for the local HTTP server.

```sh
npm ci
npm run build
npm test
npx playwright install chromium firefox webkit
npm run test:browser
python3 -m http.server 8000 --bind 127.0.0.1 --directory build
```

**Output (server startup)**

```text
Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...
```

Open `http://127.0.0.1:8000/olivieStudio/` to use the development build. [Studio source](site/) · [Browser tests](tests/browser/)

</details>

<details>
<summary>Open direct-link access &amp; public Colab notebooks</summary>

The hosted Olivie Studio (`index.html`), Documentation Portal (`docs.html`), Methods Book (`book.html`), and Market Lab (`lab/`) are published directly on GitHub Pages with **open direct-link access** (no sign-in screen or password gate) and full multi-device mobile support.

All five `v3.2.0` tutorial notebooks are mirrored in [`notebooks/`](notebooks/) for one-click zero-auth Google Colab launch:

- [`01_Quickstart_HuggingFace_Style_Trading.ipynb`](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/01_Quickstart_HuggingFace_Style_Trading.ipynb)
- [`02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb`](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/02_Top20_Methods_DE_Mood_Multimodal_Arena.ipynb)
- [`03_Custom_Architecture_Processor_and_Trainer.ipynb`](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/03_Custom_Architecture_Processor_and_Trainer.ipynb)
- [`04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb`](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/04_Researcher_Test_DualVenue_Solution_and_Charts.ipynb)
- [`05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb`](https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/05_Domain_News_Dynamic_Programming_and_Mood_Lab.ipynb)

Copyright (c) 2026 **Daniil Emtsev**. All rights reserved. Provided strictly under a **Proprietary Evaluation-Only & Non-Commercial License** — commercial use, live trading deployment, or redistribution requires prior written authorization from the author.

</details>
