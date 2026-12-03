/**
 * Deterministically compiled by scripts/compile_methods_book.py.
 * Contains Chapter 0, Part G (quick reference, General Chapters & Top-10 Showcase),
 * all 50 Google-Style Method Model Cards, and the Capstone Chapter.
 */
globalThis.OLIVIE_METHODS_BOOK_DATA = {
  "schema_version": "2.5.1",
  "version": "2.5.1",
  "book_title": "The tradingOlivie Methods Model Card Book",
  "book_subtitle": "What Worked, What Failed, the Top 10 Best Methods & All 50 Google-Style Quantitative Model Cards — Queue Physics, Differential Equations, Multimodal News, Distributional RL, Symmetric Trees & Autonomous-Driving Stacks",
  "total_cards": 50,
  "general_chapters_count": 5,
  "top10_count": 10,
  "champions_count": 18,
  "negative_controls_count": 7,
  "families": [
    {
      "family_number": 1,
      "family_id": "family_1",
      "short_label": "Family 1 · 1-Day Queue & DE",
      "full_label": "Family 1 — 1-Day Queue Physics, Homogeneous Differential Equations & Order-Flow",
      "card_count": 8
    },
    {
      "family_number": 2,
      "family_id": "family_2",
      "short_label": "Family 2 · Multi-Day Queue & TS28",
      "full_label": "Family 2 — Multi-Day Pure-Queue Spectral DE-4 & State-Space Memory",
      "card_count": 3
    },
    {
      "family_number": 3,
      "family_id": "family_3",
      "short_label": "Family 3 · 1-Day Text Fusion",
      "full_label": "Family 3 — 1-Day Multimodal Text Fusion (Zero-Gate FiLM, Cross-Attention & Intraday Mood)",
      "card_count": 6
    },
    {
      "family_number": 4,
      "family_id": "family_4",
      "short_label": "Family 4 · Multi-Day Topic & DP",
      "full_label": "Family 4 — Multi-Day 10-Domain Topic Fusion, Bellman DP & 5-Minute Router",
      "card_count": 7
    },
    {
      "family_number": 5,
      "family_id": "family_5",
      "short_label": "Family 5 · HJB, Dist-RL & Trees",
      "full_label": "Family 5 — Regime Trajectory HJB, Distributional / Recourse RL, C++20 Runtime & Symmetric Trees",
      "card_count": 9
    },
    {
      "family_number": 6,
      "family_id": "family_6",
      "short_label": "Family 6 · Autodrive & Selectors",
      "full_label": "Family 6 — Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "card_count": 17
    }
  ],
  "foundations": {
    "id": "chapter-0-foundations",
    "title": "Chapter 0 — Foundations & Mental Models (Zero Finance Jargon)",
    "diagram_svg": "./static/book_cards/foundations-overview.svg",
    "diagram_title": "Two-Sided Priority Queue, Causal Clocks & Comfort-Band Control Loop",
    "diagram_desc": "Google-style block diagram of the digital waiting-line problem: two-sided priority queue, mirror symmetry, multi-horizon forecaster, comfort-band controller, 50 ms wire delay, and 4 parallel evaluation accounts.",
    "markdown": "# Chapter 0 — Foundations & Mental Models for CS, Math & AI Readers\n\n> **No Wall Street Background Required.** Every method in `tradingOlivie` solves a clean problem in **distributed systems, statistical physics, machine learning, and optimal control**: observing a noisy, high-speed **two-sided digital priority queue**, forecasting how its midpoint will shift over the next `0.3` to `300` seconds, and deciding when a controller should act despite **service fees** and **network wire delay**. If you are comfortable with vectors, matrices, derivatives, ordinary/partial differential equations, ridge regression, cross-attention, and dynamic programming, you already possess every mathematical tool needed to understand and reimplement all 50 Model Cards in this book from scratch.\n\n![Two-Sided Priority Queue, Causal Clocks & Comfort-Band Control Loop](./static/book_cards/foundations-overview.svg)\n\n---\n\n## 0.1 The Physical System: A Two-Sided Digital Waiting Line\n\nIn software and systems papers, the central data structure of an electronic exchange is often called a **Limit Order Book (`LOB`)**, or specifically a **Depth-10 Level-2 (`L2`) Book**. Strip away the finance label and it is simply **two sorted priority queues facing each other across a price gap**:\n\n1. **The Buy Waiting Line (\"Bids\")**: A priority queue of participants offering to *buy* units at or below a stated price, sorted **highest price first**:\n   $$b_1(t) > b_2(t) > \\dots > b_{10}(t)$$\n   At each price rung $k \\in \\{1, \\dots, 10\\}$, the queue reports the total waiting USD quantity $V_k^{\\text{buy}}(t) > 0$.\n2. **The Sell Waiting Line (\"Asks\")**: A priority queue of participants offering to *sell* units at or above a stated price, sorted **lowest price first**:\n   $$a_1(t) < a_2(t) < \\dots < a_{10}(t)$$\n   with waiting USD quantities $V_k^{\\text{sell}}(t) > 0$.\n\nWhy is $b_1(t)$ strictly less than $a_1(t)$ at every valid snapshot? Because if someone willing to buy at $\\$23{,}010$ met someone willing to sell at $\\$23{,}009$, the matching server would immediately pair them up and remove both offers from the waiting lines! Thus, the two queues always sit separated by a positive gap:\n\n- **Midpoint Price ($m_t$)**: The center between the best waiting buyer and best waiting seller:\n  $$m_t = \\frac{a_1(t) + b_1(t)}{2}$$\n- **Queue Gap / Spread ($s_t$)**: The empty distance between the two front rungs:\n  $$s_t = a_1(t) - b_1(t) > 0$$\n- **Minimum Grid Step (Code Term: \"Tick Size\", $\\Delta p$)**: Prices are discrete multiples of a minimum step $\\Delta p$ (for instance, $\\Delta p = \\$0.50$ on historical recordings and $\\Delta p = \\$0.10$ after an August 2024 exchange grid update). When $s_t = \\Delta p$ — the gap is compressed to a single grid step and cannot shrink further without crossing — code comments call the queue **\"tick-bound\"** (or *\"tick binding\"*).\n- **Relative Units — Basis Points (`bp` / `bps`)**: Because an asset's nominal dollar price might be $\\$17{,}000$ in one year and $\\$95{,}000$ two years later, measuring moves in raw dollars breaks formulas across years. Instead, we measure fractional shifts in **basis points (`bp`, plural `bps`)**, where **$1\\text{ bp} = 10^{-4} = 0.01\\%$** (one part in ten thousand):\n  $$\\Delta_{\\text{bp}}(p_{\\text{new}}, p_{\\text{old}}) = 10^4 \\cdot \\frac{p_{\\text{new}} - p_{\\text{old}}}{p_{\\text{old}}}$$\n  At $m_t = \\$25{,}000$, a $\\$2.50$ move equals $1.0\\text{ bp}$; at $m_t = \\$100{,}000$, a $\\$10.00$ move also equals $1.0\\text{ bp}$.\n\n### Two Ways to Interact with the Queue (and Why Stale Offers Lose)\n\nAny participant can interact with the digital waiting line in one of two ways:\n- **Joining the Waiting Line (Finance Term: \"Passive / Maker / Limit Offer\")**: You post an offer inside the queue and wait. You avoid crossing the gap, *but* you only get filled when someone else chooses to hit your price — which disproportionately happens right before the midpoint moves *against* you! In systems terms, if true value jumps upward before you can cancel your resting sell offer, a faster participant snaps up your underpriced unit. Finance papers call this **\"adverse selection\"**; in plain words, **stale-offer pick-off**.\n- **Crossing Immediately (Finance Term: \"Aggressive / Taker / Immediate-or-Cancel `IOC`\")**: Throughout `tradingOlivie`, our controller submits **Immediate-or-Cancel (`IOC`)** commands with an optional worst-acceptable price rung (`limit_price_ticks`). An `IOC` buy command immediately consumes available sell offers starting at $a_1(t)$ up to its price limit, and any unfilled remainder cancels instantaneously on the spot — zero resting leftovers sit stranded in the queue. Crossing immediately pays half the gap $\\frac{1}{2}s_t$ (plus any deeper rungs walked if the order is large) and an exchange **service fee**.\n\n---\n\n## 0.2 Queue Conservation Laws: Arrival-Minus-Cancellation Pressure (`OFI`) & Depletion\n\nHow do we predict whether the midpoint $m_t$ is about to step upward or downward? Imagine two supermarket checkout lines or two opposing tug-of-war teams:\n- If new buyers keep **arriving** at the front of the buy queue ($b_1$), or sellers at the front of the sell queue ($a_1$) keep **canceling** or getting **consumed by buy sweeps**, the sell side thins out until $a_1$ steps upward.\n\nIn `src/trading_olivie/models/order_flow.py`, this **arrival-minus-cancellation pressure** (called **Order-Flow Imbalance**, or **`OFI`**, following Cont, Kukanov & Stoikov) is tracked causally across the top 5 rungs of each side with distance weights $w = (1.0, 0.70, 0.50, 0.35, 0.25)$:\n\n$$\\Delta q_{t,\\ell}^{\\text{buy}} = \\begin{cases} +V_{t,\\ell}^{\\text{buy}}, & b_{t,\\ell} > b_{t-1,\\ell} \\;\\;(\\text{new higher rung stepped in}) \\\\ V_{t,\\ell}^{\\text{buy}} - V_{t-1,\\ell}^{\\text{buy}}, & b_{t,\\ell} = b_{t-1,\\ell} \\;\\;(\\text{net arrivals minus cancellations}) \\\\ -V_{t-1,\\ell}^{\\text{buy}}, & b_{t,\\ell} < b_{t-1,\\ell} \\;\\;(\\text{front rung wiped out}) \\end{cases}$$\n\n$$\\Delta q_{t,\\ell}^{\\text{sell}} = \\begin{cases} +V_{t,\\ell}^{\\text{sell}}, & a_{t,\\ell} < a_{t-1,\\ell} \\\\ V_{t,\\ell}^{\\text{sell}} - V_{t-1,\\ell}^{\\text{sell}}, & a_{t,\\ell} = a_{t-1,\\ell} \\\\ -V_{t-1,\\ell}^{\\text{sell}}, & a_{t,\\ell} > a_{t-1,\\ell} \\end{cases}, \\qquad \\text{OFI}_t = \\sum_{\\ell=1}^{5} w_\\ell \\Big(\\Delta q_{t,\\ell}^{\\text{buy}} - \\Delta q_{t,\\ell}^{\\text{sell}}\\Big)$$\n\nNotice the clean sign convention: $\\text{OFI}_t > 0$ means net upward pressure (buying arrivals + selling removals exceed selling arrivals + buying removals), while $\\text{OFI}_t < 0$ means net downward pressure.\n\nTo give a model memory across irregular nanosecond timestamps without storing millions of past events, `tradingOlivie` integrates both **completed trade sweeps** and **queue pressure impulses** via exact continuous-time exponential decay filters (`Prony` / `Laplace` states) across log-spaced memory constants $\\tau_m$ (such as $\\{0.1, 0.3, 1, 3, 10, 30, 100, 300\\}\\text{ s}$ or $\\{0.25, 1, 4, 15\\}\\text{ s}$):\n\n$$F_{\\tau_m}(t_i) = e^{-(t_i - t_{i-1}) / \\tau_m}\\,F_{\\tau_m}(t_{i-1}) + x_i$$\n\n### Self-Depletion Memory (`1 s` and `3 s` Queue Depletion)\n\nRecorded historical files contain what happened *without* our controller present. If level $a_1$ displays $\\$40{,}000$ of resting sell offers across 20 consecutive snapshots spaced $5\\text{ ms}$ apart, a naive replay program might let a simulated buyer purchase $\\$40{,}000$ twenty times in a row ($\\$800{,}000$ from the same $\\$40{,}000$ pile!). To prevent this physical impossibility, `src/trading_olivie/engine/book.py` enforces **level-by-level self-depletion memory** (called *Pauli depletion* in code comments, by analogy with no two particles occupying the same state):\n- Whenever our controller consumes $u$ USD at `(venue, side, price_rung)` at execution time $t_{\\text{exec}}$, that exact rung's available quantity is reduced by $u$ for a rolling window of **`1.0 s`** (and re-tested at **`3.0 s`** in conservative benchmarks) unless an explicit exchange book-clear reset occurs.\n\n---\n\n## 0.3 Three Physical Clocks, Wire Delay (`5 ms` / `50 ms`), and Two Parallel Venues\n\nReal distributed control systems never observe distant servers instantaneously:\n\n1. **Exchange Server Clock ($t_{\\text{exch}}$)**: The nanosecond timestamp when the central matching engine processed an update.\n2. **Local Receipt Clock ($t_{\\text{recv}} \\ge t_{\\text{exch}}$)**: The nanosecond timestamp when that packet arrived at our controller's network card. Our feature extractors and models wake at $t_{\\text{recv}}$ and are strictly forbidden from reading any row with $t_{\\text{recv}}' > t_{\\text{recv}}$ (**zero future lookahead**).\n3. **Order Execution Clock ($t_{\\text{exec}} = t_{\\text{recv}} + \\Delta_{\\text{wire}}$)**: When our controller sends an `IOC` order at $t_{\\text{recv}}$, the packet travels across the network for $\\Delta_{\\text{wire}} \\in \\{5\\text{ ms}, 50\\text{ ms}\\}$ and matches against the server's true queue snapshot at $t_{\\text{exec}}$ via `ExchangeAsOfIndex`:\n   $$i^\\star(t_{\\text{exec}}) = \\arg\\max_{i \\,:\\, 0 < \\tau_i \\le t_{\\text{exec}}} (\\tau_i, i)$$\n   Meanwhile, an order acknowledgment returns after a round-trip (`in_flight` lock), meaning our controller cannot spam overlapping commands while a previous packet is still in flight!\n\n### Single-Queue (`SV`) vs. Coupled Two-Queue (`DV`) Operation\n\nMany methods in this book appear in two execution scopes:\n- **Single-Venue (`SV`)**: Observes inputs and executes exclusively on **Queue A** (`BitMEX XBTUSD`, where the base service fee is $0.50\\text{ bp}$ and lot size is $\\$100$).\n- **Dual-Venue (`DV`)**: Simultaneously observes and controls **Queue A** (`BitMEX`) and **Queue B** (`Deribit BTC-PERPETUAL`, lot size $\\$10$, higher service fee $1.00\\text{ bp}$ in Base and $5.00\\text{ bp}$ in High-Fee stress). Because the two servers sit in different data centers with different participants, one queue often shifts a few milliseconds before the other (**cross-queue lead-lag**), while the tiny relative price difference between them ($b_t = 10^4 (m_t^B / m_t^A - 1)$, called the **cross-venue basis**) acts like a stretched spring pulling the lagging queue toward the leader.\n\n### Point-in-Time (`PIT`) Text Streams\n\nIn Multimodal cards (Families 3 & 4), numerical queue tapes are paired with global text headlines, regulatory filings, and macro announcements (`MM96` = 96 channels organized across 10 topic domains). Every text item carries a nanosecond **receipt timestamp** $t_{\\text{text,recv}}$, and a headline enters the feature state at wakeup $t$ **if and only if** $t_{\\text{text,recv}} \\le t$.\n\n---\n\n## 0.4 Exact Mathematical Symmetries: Why Physics Models Generalize Better\n\nTraining a neural network on **one single 24-hour day** (`2023-01-30`, roughly `30,000` to `80,000` correlated sub-second events) is an extreme low-sample-diversity regime. Standard unconstrained MLPs memorize that day's average drift and nominal spread size. `tradingOlivie` bakes **two exact physical symmetries** directly into its neural layers so models cannot learn unphysical shortcuts:\n\n### Symmetry 1: Buy-Sell Mirror Parity ($\\mathbb{Z}_2$ Equivariance)\n\nSuppose at noon the buy queue is twice as deep as the sell queue, and our model predicts the price will rise by $+1.4\\text{ bp}$. What should the exact same model predict if we **mirror** the snapshot — swapping every buy rung with every sell rung and flipping buy sweeps into sell sweeps? By pure symmetry of the queue rules, it *must* predict $-1.4\\text{ bp}$!\n\nMathematically, let $M$ be the **Buy $\\leftrightarrow$ Sell mirror operator**. Every feature channel in `tradingOlivie` has definite parity under $M$:\n- **$\\mathbb{Z}_2$-Odd (Directional) Channels ($x_{\\text{mirror}} = -x$)**: Queue imbalance, signed arrival sweeps, midpoint velocity, signed text sentiment (`36` odd channels in `MM96`).\n- **$\\mathbb{Z}_2$-Even (Magnitude/State) Channels ($x_{\\text{mirror}} = +x$)**: Spread width $s_t$, trailing volatility $\\sigma_t$, inter-event gap $\\Delta t$, total headline arrival rate (`60` even channels in `MM96`).\n\nEvaluating any model $F$ on both the **Buyer perspective** $(X, \\text{MM}_b)$ and the **Seller mirror perspective** $(X_m, \\text{MM}_s)$ and applying `project_z2_v3_pair` (`src/trading_olivie/modeling_utils.py`) enforces exact physical symmetry across the three parts of the 74-channel output (`Z2 Swap Error = 0.0`):\n1. **Shared-Weight Executable Edges (`cols 0..47`, `e1..de1030`)**: Each channel combines directional drift with half-spread cost ($p_b \\approx +\\text{drift} - \\text{cost}$, $p_s \\approx -\\text{drift} - \\text{cost}$). Because the *same* network evaluates $X$ and $X_m$, swapping $(X, X_m) \\leftrightarrow (X_m, X)$ automatically swaps $(p_b, p_s) \\leftrightarrow (p_s, p_b)$ without mixing the two signs!\n2. **Arrival Passivity (`cols 48..59`, `e0`, $\\frac{1}{2}(e_0^{\\text{buy}} + e_0^{\\text{sell}}) \\le 0$)**: Subtracts $\\max(0, \\frac{1}{2}(p_{b,e_0} + p_{s,e_0}))$ equally from both views so crossing the queue gap immediately before drift can never hallucinate free round-trip money.\n3. **Antisymmetric Midpoint Continuation (`cols 60..73`, `m_aux`)**: Pure midpoint moves have zero spread cost, so they are projected onto the exact odd subspace $m_{\\text{odd}} = \\frac{1}{2}(p_{b,\\text{m}} - p_{s,\\text{m}})$, setting $(+m_{\\text{odd}}, -m_{\\text{odd}})$.\n\n> **Concrete Numerical Example of Mirroring ($X \\mapsto X_m$):**\n> Suppose at $m_t = \\$20{,}000$, the front buy rung has $V_1^{\\text{buy}} = \\$80{,}000$, the front sell rung has $V_1^{\\text{sell}} = \\$20{,}000$, the spread is $s_t = 1.0\\text{ bp}$, and the 1-second net sweep flow is $+\\$50{,}000$ (buyers dominating):\n> - **Buyer View ($X$)**: Imbalance $\\frac{80 - 20}{80 + 20} = +0.60$ (*odd*), Sweep Flow $= +50\\text{k}$ (*odd*), Spread $= +1.0\\text{ bp}$ (*even*).\n> - **Seller Mirror View ($X_m$)**: We swap the buy and sell waiting lines ($V_1^{\\text{buy}'} = 20\\text{k}, V_1^{\\text{sell}'} = 80\\text{k}$) and flip sweep signs, giving Imbalance $= -0.60$ (*negated!*), Sweep Flow $= -50\\text{k}$ (*negated!*), Spread $= +1.0\\text{ bp}$ (*unchanged!*).\n> A mirror-symmetric model predicting $+1.20\\text{ bp}$ for buying in state $X$ **must** predict $+1.20\\text{ bp}$ for *selling* in mirrored state $X_m$ (equivalently, $-1.20\\text{ bp}$ midpoint move).\n\n### Symmetry 2: Euler Degree-1 Scale Homogeneity ($f(\\lambda x) = \\lambda f(x)$)\n\nSuppose on January 30, 2023, the asset price is $\\$23{,}000$ and a quiet spread is $1.0\\text{ bp}$, whereas on a stormy day in 2025 the price is $\\$95{,}000$ and volatility bursts $10\\times$ wider. A standard neural layer like $\\tanh(W x + b)$ or `LayerNorm` either **clips** large $10\\sigma$ bursts to a flat ceiling or adds a fixed constant bias $b$ that injects phantom trades when the queue is dead quiet ($x \\to 0$).\n\nA function $F$ is **positively homogeneous of Euler degree $k$** if rescaling directional amplitude by any positive scalar $\\lambda > 0$ rescales the output by $\\lambda^k$:\n$$F(\\lambda x) = \\lambda^k F(x) \\qquad \\forall \\lambda > 0$$\nIn `src/trading_olivie/models/de_physics.py` (`homogeneous_degree1=True`), every layer is built from a **Degree-0 Direction Gate $\\times$ Bias-Free Degree-1 Linear Force**:\n$$\\hat{x} = \\frac{x}{\\|x\\|_{\\text{rms}}} \\;\\;(\\text{degree } 0), \\qquad \\|x\\|_{\\text{rms}} = \\sqrt{\\frac{1}{D}\\sum_{j=1}^D x_j^2} \\;\\;(\\text{degree } 1), \\qquad \\operatorname{Layer}(x) = 2\\sigma(W_{\\text{gate}} \\hat{x} + b_{\\text{gate}}) \\odot (W_{\\text{val}} x)$$\nVerify what happens when $x \\mapsto \\lambda x$ ($\\lambda > 0$):\n- The normalized direction $\\widehat{\\lambda x} = \\frac{\\lambda x}{\\lambda \\|x\\|_{\\text{rms}}} = \\hat{x}$ is **unchanged** (degree 0), so the nonlinear gate $2\\sigma(W_{\\text{gate}}\\hat{x} + b_{\\text{gate}})$ does not saturate!\n- The bias-free linear map $W_{\\text{val}}(\\lambda x) = \\lambda (W_{\\text{val}} x)$ scales **exact linearly** (degree 1), and at $x = 0$ outputs exact $0$!\n- Input standardization sets `zero_mu=True` (dividing by pooled RMS without subtracting a nonzero mean $\\mu$), preserving $S(\\lambda x) = \\lambda S(x)$ end-to-end.\n\n---\n\n## 0.5 What the Models Predict: The 74-Channel Multi-Horizon Target Vector\n\nEvery forecasting model in `tradingOlivie` maps the causal history up to $t_{\\text{recv}}$ onto a structured **`74`-channel output vector** (`N_OUT_V3 = 74` in `constants.py`), normalized in units of local volatility $\\sigma_t$:\n\n| Output Slice | Indices | Count | Plain-English Physical Meaning |\n| :--- | :---: | :---: | :--- |\n| **`e1`** | `0 .. 11` | `12` | Executable net edge 1.0 s after arrival across `2` wire delays (`5 ms`, `50 ms`) $\\times$ `6` price limit rungs (`0, 1, 2, 4, 8, 16` ticks) |\n| **`de13`** | `12 .. 23` | `12` | Incremental drift from `1.0 s` to `3.0 s` ($e_{3\\text{s}} - e_{1\\text{s}}$) across `2` delays $\\times$ `6` rungs |\n| **`de310`** | `24 .. 35` | `12` | Incremental drift from `3.0 s` to `10.0 s` ($e_{10\\text{s}} - e_{3\\text{s}}$) across `2` delays $\\times$ `6` rungs |\n| **`de1030`** | `36 .. 47` | `12` | Incremental drift from `10.0 s` to `30.0 s` ($e_{30\\text{s}} - e_{10\\text{s}}$) across `2` delays $\\times$ `6` rungs |\n| **`e0`** | `48 .. 59` | `12` | Instantaneous arrival cost at $t_{\\text{exec}}$ (always non-positive across buy+sell pair; deeper rungs never beat touch before drift) |\n| **`m_aux`** | `60 .. 73` | `14` | Symmetric midpoint continuation across `7` horizons (`0.3, 1, 3, 10, 30, 100, 300 s`) $\\times$ `2` delays (`5 ms`, `50 ms`) |\n\nWhy predict **incremental differences** ($e_1$, $e_3 - e_1$, $e_{10} - e_3$, $e_{30} - e_{10}$) instead of raw cumulative moves? Because over non-overlapping future intervals $(t+1\\text{s}, t+3\\text{s}]$ and $(t+3\\text{s}, t+10\\text{s}]$, random walk increments are nearly orthogonal! On a single training day (`86,400` seconds), there are ~86,400 independent `1 s` increments (`high signal-to-noise`) but fewer than `300` independent `300 s` intervals (`low signal-to-noise`). Separating horizons (`FAST_COLS_74`, `MED_COLS_74`, `MESO_COLS_74`) lets fast queue models own the `0–3 s` channels while preventing noisy multi-minute heads from corrupting millisecond execution.\n\n### How the 74 Channels Unpack into Controller Basis-Point Edges (`unpack_v3_components`)\n\nWhen reimplementing the full pipeline from model output `(pb, ps)` (each of shape `[T, 74]`) to controller input `edge` (shape `[T, 2_sides, 2_delays, 6_rungs]`), `src/trading_olivie/processors/kernels.py` performs three clean arithmetic steps:\n1. **Multiply by Local Volatility Scale ($\\sigma_t$)**: Each dimensionless output channel $c \\in \\{0..73\\}$ is multiplied by its causal volatility scale factor `scale_t[c]` (in `bp`), converting normalized model units back into physical basis points.\n2. **Reconstruct Cumulative Horizons via Telescoping Sums**: Each 12-column slice reshapes into `(delay=2, rung=6)` for `5 ms` and `50 ms` wire delays across limit rungs `(0, 1, 2, 4, 8, 16)`:\n   $$e_{1\\text{s}} = y_{[0:12]}, \\quad e_{3\\text{s}} = e_{1\\text{s}} + y_{[12:24]}, \\quad e_{10\\text{s}} = e_{3\\text{s}} + y_{[24:36]}, \\quad e_{30\\text{s}} = e_{10\\text{s}} + y_{[36:48]}$$\n3. **Stack Buyer (`side=0`) and Seller (`side=1`) Views & Scale by Calibrator Slope ($s_{\\text{cal}}$)**: Stacking Buyer and Seller views yields `(T, 2, 2, 6)` executable edges `s_cal * sig_e` passed directly to `controller.bind_scores(t=t_ns, edge=calibrated_edge)`.\n\n---\n\n## 0.6 Optimal Control, Inventory Comfort Bands (`QVI` / `HJB`), and BTC Accounting\n\nHaving a great forecast $\\hat{e}_t$ (in `bp`) is only half the system. Suppose our model predicts the midpoint will rise by $+0.40\\text{ bp}$, and the exchange charges a **$0.50\\text{ bp}$ service fee** each time we buy and another **$0.50\\text{ bp}$** when we later sell ($1.00\\text{ bp}$ round-trip). If we buy on a $+0.40\\text{ bp}$ forecast, **we lose $-0.60\\text{ bp}$ after fees!**\n\n### The Thermostat Analogy for Bellman `QVI` and `HJB` Controllers\n\nIn control theory, two closely related names appear across our controller modules (`dp_bellman.py`, `rational_hjb.py`, `mood_trajectory_hjb.py`):\n- **Bellman Dynamic Programming / Quasi-Variational Inequality (`QVI`)** (discrete-time step-by-step form), and\n- **Hamilton-Jacobi-Bellman (`HJB`) Free-Boundary Control** (continuous-time PDE form).\n\nBoth express the exact same intuitive **Home Heating Thermostat Principle**:\n- If switching a furnace ON or OFF costs wear-and-tear $c_{\\text{scen}} > 0$, a smart thermostat does **not** flick the relay at $19.999^\\circ\\text{C}$ and off at $20.001^\\circ\\text{C}$. Instead, it computes a **no-action comfort band $[L_t(q), U_t(q)]$**:\n  $$V_t(q) = \\max\\Bigg\\{\\underbrace{V_{t+1}(q)}_{\\text{WAIT / HOLD inside comfort band}},\\;\\; \\max_{\\Delta q \\neq 0}\\Big[\\underbrace{\\hat{e}_t(\\Delta q) - c_{\\text{scen}}|\\Delta q| + V_{t+1}(q + \\Delta q)}_{\\text{PAY FEE } c_{\\text{scen}} \\text{ TO SHIFT INVENTORY BY } \\Delta q}\\Big]\\Bigg\\}$$\n- Here $q_t \\in [-\\$1{,}000{,}000,\\; +\\$1{,}000{,}000]$ is our **current inventory** in USD per venue:\n  - $q_t > 0$ (\"Long\"): We currently hold units and profit if the price rises.\n  - $q_t < 0$ (\"Short\"): We currently owe units (sold first, will buy back later) and profit if the price falls.\n  - $q_t = 0$ (\"Flat\"): Zero exposure. Every daily session warms up until `00:05:00 UTC`, stops opening new exposure at `23:39:00 UTC`, actively unwinds at `23:45:00 UTC`, and **must reach exact `q = 0` on every venue by `23:50:00 UTC`**.\n\n### Exact Inverse Perpetual BTC Settlement\n\nOn inverse perpetual contracts (`XBTUSD` and `BTC-PERPETUAL`), order sizes $A_i$ are quoted in integer USD (`$100` lots on Queue A, `$10` lots on Queue B), while cash profit-and-loss settles in **BTC** using 50-digit `Decimal` arithmetic (`engine/ledger.py`):\n$$\\text{Net BTC} = \\sum_{i=1}^{N_{\\text{fills}}} \\frac{A_i}{P_i}\\,\\big(S_i - f_{\\text{venue}}\\big), \\qquad S_i = \\begin{cases} +1 & \\text{if fill } i \\text{ is a BUY} \\\\ -1 & \\text{if fill } i \\text{ is a SELL} \\end{cases}$$\nWhy does buying low ($P_{\\text{buy}} = \\$20{,}000$, $S = +1$) and selling the same $\\$100{,}000$ notional higher ($P_{\\text{sell}} = \\$25{,}000$, $S = -1$) yield positive BTC?\n$$\\frac{100{,}000}{20{,}000}(+1) + \\frac{100{,}000}{25{,}000}(-1) = +5.0\\text{ BTC} - 4.0\\text{ BTC} = +1.0\\text{ BTC (before fees)}!$$\n\n---\n\n## 0.7 The Four Parallel Stress Scenarios & Honest Evaluation Rules\n\nEvery strategy in `tradingOlivie` is tested across **four independent flat-to-flat simulation accounts** on every day:\n\n| Scenario Key | Queue A Fee (`BitMEX`) | Queue B Fee (`Deribit`) | Network Wire Delay | What Physical Failure Mode It Tests |\n| :--- | :---: | :---: | :---: | :--- |\n| **`1. Base`** | `0.50 bp` (`0.005%`) | `1.00 bp` (`0.010%`) | `5 ms` | Standard fast co-located execution |\n| **`2. Higher Fees` (`Fees1`)** | `1.75 bp` (`0.0175%`) | `5.00 bp` (`0.050%`) | `5 ms` | Penalizes high-turnover jitter ($3.5\\times$–$5\\times$ fee jump!) |\n| **`3. Longer Delay` (`50ms`)** | `0.50 bp` (`0.005%`) | `1.00 bp` (`0.010%`) | `50 ms` | Penalizes fleeting signals that decay while packet is on the wire |\n| **`4. Combined` (`Fees+50ms`)** | `1.75 bp` (`0.0175%`) | `5.00 bp` (`0.050%`) | `50 ms` | Simultaneous $3.5\\times$–$5\\times$ fees AND $10\\times$ wire latency |\n\n- **`Sum4`**: The arithmetic sum of Net BTC across those **4 separate accounts** (`Base + Fees1 + 50ms + Combined`). Never confuse `Sum4` with single-account `Base` BTC — our tables always show **`Base`** alongside `Sum4`.\n- **Execution & Risk Diagnostics (`Slippage`, `Drawdown`, `Sharpe` / `t`-Stat)**:\n  - **Slippage (Depth-Walk & Wire-Delay Cost)**: The shortfall between the top-of-queue price visible at decision time $t_{\\text{recv}}$ and the actual volume-weighted fill price achieved at $t_{\\text{exec}}$ — arising when a large order walks deeper rungs or when the queue shifts during the `5 ms`/`50 ms` wire flight.\n  - **Drawdown (Peak-to-Valley Drop)**: The worst cumulative drop from a running high-water mark in net BTC equity to a later low ($\\max_{s \\le t}(\\text{BTC}_s - \\text{BTC}_t)$), measuring interim downside pain.\n  - **Signal-to-Noise Ratios (`Sharpe` & Paired `t`-Statistic)**: Rather than looking only at total BTC (which could come from one lucky session), we measure consistency across $N_d$ days via the **daily Sharpe ratio** ($\\bar{r} / \\hat{\\sigma}_r$, mean daily profit divided by daily standard deviation) and the **paired `t`-statistic** ($t = \\bar{d} / (\\hat{\\sigma}_d / \\sqrt{N_d})$), which tests how many standard errors a method's average daily improvement sits above zero.\n\n### Leak-Free Validation & Plain-Language Honesty Rules\n\n1. **Two-Sided `450 s` Purged Block Split (1-Day Fits)**: Because labels look up to `300.05 s` ahead and exponential features decay up to `150 s` behind, `make_oneday_purged_blocks` deletes a **`450 s` (`7.5 min`) buffer on BOTH sides** of every validation block on `2023-01-30`.\n2. **Strict Data-Scope Disclosure**:\n   - **1-Day Task-Eligible Methods** (Families 1, 3, and 6) are fitted on **`2023-01-30` alone**.\n   - **Multi-Day Pre-Cutoff Methods** (Families 2, 4, and 5) are fitted on historical recordings **`<= 2023-01-30`** (`Vault-1`: 5, 12, 14, or 30 days) and are explicitly labeled *multi-day scope, not 1-day task-eligible*.\n   - **Evaluation Cohorts**: `2023-02-01` (the paired Federal Reserve announcement day), `Vault-1 D12` (12 pre-cutoff monthly sessions), and the 26 first-of-month recordings from `2023-02-01` through `2025-03-01` (historically nicknamed the 26-session monthly panel; because multiple research iterations compared architectures across this panel, we report results candidly without over-claiming).\n\n---\n\n## 0.8 Rosetta Stone: Code & Domain Terms Translated into Plain CS / Physics\n\nBookmark this table — whenever a class name or benchmark column uses a shorthand term, here is its exact CS/Physics meaning:\n\n| Code / Paper Term | Plain-English CS & Physics Translation |\n| :--- | :--- |\n| **`LOB` / Depth-10 `L2` Book** | Two sorted 10-rung priority queues of waiting buy (`Bid`) and sell (`Ask`) offers. |\n| **Midpoint ($m_t$) & Spread ($s_t$)** | Center price $\\frac{1}{2}(a_1 + b_1)$ and empty price gap $a_1 - b_1 > 0$ between the two queues. |\n| **Tick ($\\Delta p$) / Tick-Bound** | Minimum discrete price grid step (`$0.50` or `$0.10`); *tick-bound* means $s_t = \\Delta p$ (minimum possible gap). |\n| **Basis Point (`bp` / `bps`)** | Relative unit equal to $10^{-4} = 0.01\\%$ of the current price (scale-invariant across $\\$17\\text{k} \\to \\$100\\text{k}$). |\n| **`Slippage` (Walk / Delay)** | Price worsening between decision snapshot $t_{\\text{recv}}$ and fill $t_{\\text{exec}}$ from walking deeper queue rungs or wire delay. |\n| **`Drawdown`** | Worst peak-to-valley drop in cumulative BTC equity $\\max_{s \\le t}(\\text{BTC}_s - \\text{BTC}_t)$ during a session or multi-day run. |\n| **`Sharpe` & `t`-Statistic** | Signal-to-noise metrics: mean daily gain divided by daily standard deviation (`Sharpe`) or standard error (`t`-stat). |\n| **`Lorentz Soft-Sphere Norm`** | Smooth bounded normalization $x / \\sqrt{1 + \\|x\\|_{\\text{rms}}^2 / c^2}$: linear for small inputs, saturating smoothly near radius $c$. |\n| **`IOC` / Taker vs. Maker** | *Immediate-or-Cancel* command that crosses the gap immediately (paying fee $c$) vs. waiting passively in line. |\n| **Adverse Selection** | *Stale-offer pick-off*: getting filled on a waiting offer only because true value just jumped past your price. |\n| **`OFI` (Order-Flow Imbalance)** | Weighted net *arrivals minus cancellations/sweeps* at the front rungs of the buy queue vs. sell queue. |\n| **Venue Lead-Lag & Basis ($b_t$)** | Millisecond propagation delay and relative price gap between two parallel servers (`Queue A` and `Queue B`). |\n| **Pauli Depletion (`1 s` / `3 s`)** | Self-impact memory: units our own orders consume stay removed from that price rung for `1 s` (or `3 s`). |\n| **$\\mathbb{Z}_2$ Mirror Parity** | Exact reflection symmetry under swapping Buy $\\leftrightarrow$ Sell: odd features negate ($-x$), even features stay ($+x$). |\n| **Euler Degree-1 Homogeneity** | Scale covariance $f(\\lambda x) = \\lambda f(x)$ ($\\lambda > 0$): doubling input amplitudes doubles output edge without clipping. |\n| **`Prony` / `Hawkes` Kernels** | Bank of causal exponential memory filters $F_\\tau(t_i) = e^{-\\Delta t / \\tau} F_\\tau(t_{i-1}) + x_i$ across log-spaced $\\tau$. |\n| **`FiLM` (Zero-Gate FiLM)** | *Feature-wise Linear Modulation* $(1 + \\tanh(\\alpha)\\gamma(z)) \\odot h + \\tanh(\\alpha)\\beta(z)$ initialized at $\\alpha = 0$. |\n| **`Bellman QVI` / `HJB` Band** | Dynamic programming *thermostat comfort band* $[L_t, U_t]$ that holds still unless predicted gain beats fee $c$. |\n| **Markout / Executable Edge** | Realized net fractional price move over horizon $h$ after accounting for wire delay $\\Delta_{\\text{wire}}$ and entry rung. |\n| **`Purged OOB` / `OOF`** | Out-of-block / out-of-fold validation predictions computed with a `450 s` two-sided time gap so zero labels overlap. |\n| **`Notional USD` ($A_i$)** | Order size measured in US dollars (`$100` increments on Queue A, `$10` increments on Queue B). |\n| **`MFE` (Max Favorable Excursion)** | Peak unrealized gain (in `bp`) reached so far during an active multi-clip position episode, used by trailing ratchets. |\n| **`Vault-1` (`D12` / `D30`)** | Pre-cutoff historical session archive recorded strictly on or before `2023-01-30` (`D12` = 12 clean monthly days). |\n| **`FOMC` Session (`2023-02-01`)** | US central-bank (*Federal Open Market Committee*) interest-rate announcement day — a classic high-volatility stress test. |\n| **`Locked SV0` / `Stock DP`** | Pre-fixed default single-venue Bellman controller hyperparameters held untouched so model audits have zero controller tuning. |\n| **`FRED` & `SEC EDGAR`** | Public macroeconomic indicator archive (`FRED`) and corporate regulatory filing timestamp feed (`EDGAR`). |"
  },
  "general_chapters": [
    {
      "id": "chapter-g0-methods-at-a-glance",
      "chapter_code": "G0",
      "short_toc_label": "Methods at a glance",
      "title": "Methods at a glance",
      "aliases": [],
      "diagram_svg": "",
      "diagram_title": "",
      "diagram_desc": "",
      "markdown": "# Methods at a glance\n\n**Sum4** adds net BTC from four accounts run with different fees and delays. **Base** is the standard account. **L26** is the 26-date historical replay. The one-day methods were fitted on 30 January 2023. Multi-day studies used data up to that date. L26 figures use one-second liquidity memory.\n\n[Jump to what didn’t help](#what-didnt-help)\n\n## What helped\n\n| Method | Explanation |\n| --- | --- |\n| **Scale-aware forecasts** | The model reads the shape of order-book pressure separately from its size, so doubling the pressure doubles the predicted response. At 10× input scale, relative error was **under one part per million**, compared with **51–80%** for the legacy reference models. [Scale audit](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/OLIVIE_AI_FROM_ZERO_TEXTBOOK.md#L359-L371) |\n| **Blend neural models with trees** | Trees with linear leaves capture sharp changes in the book that smooth neural forecasts can miss. Adding a 25% tree component raised L26 Sum4 from **17.47 to 18.65 BTC**. With trading capped at 25% of market volume, Base rose from **1.71 to 3.42 BTC**. [Tree replay](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/experiments/tree_bagging/RESULTS.md) |\n| **Distill the ensemble into a linear model** | The small model learns from the ensemble's averaged forecasts, which are less noisy than individual price moves. The 30 KB student earned **7.34 BTC** on L26 Sum4 versus **3.58 BTC** for direct training on price outcomes. [Tier S comparison](part3_autodrive_and_selectors.md#s) |\n| **Recalibrate as outcomes arrive** | Tier L used completed forecasts to keep its profit estimates aligned with recent trading conditions. The monotone calibration and a half-basis-point higher entry threshold together raised L26 Sum4 from **18.11 to 20.41 BTC**. [Layer comparison](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md#3-layer-attribution-tier-ladder--paired-uncertainty) |\n| **Choose a threshold with paper accounts** | XL ran five simulated accounts with different entry thresholds. It periodically chose the one with the best fee-adjusted equity, so the threshold could respond to changing conditions. L26 Sum4 rose **1.26 BTC** over Tier L. Most of the gain came from one date and the uncertainty interval included zero. [Paired comparison](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md#3-layer-attribution-tier-ladder--paired-uncertainty) |\n| **Let liquidity refill on routine exits** | When a position times out, trading in small slices gives the order book time to refill. With multi-day training, Sum4 rose from **45.65 to 45.86 BTC** on the 12-date pre-cutoff selection panel. [Controller ablation](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/methods/multiday_news_mm96_bellman_dp.md#L199-L207) |\n| **Plan for wire delay and switching costs** | The Bellman controller weighs the cost of trading now against waiting and accounts for quotes moving during the wire delay. Adding those two changes raised Sum4 from **22.69 to 23.45 BTC** on the 26-date multi-day-fit replay with a fixed $0.50 grid. [Controller ablation](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/methods/multiday_news_mm96_bellman_dp.md#L199-L207) |\n| **Fallback for unfamiliar books** | The reinforcement-learning adjustment fades when the book looks unlike the training examples. With multi-day, book-only training, the fallback added **0.69 BTC** to Sum4 versus the same controller with the fallback disabled across 15 historical dates in 2024–25. [Fallback ablation](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/RL_METHODS_RESEARCH_AND_INTEGRATION.md#53-control-3--physical-prefix-truncation--conformal-ood-fallback-verification) |\n| **Best-quote decoding** | The model-agreement calculation uses just the best bid and offer. Decoding those quotes alone avoids work on deeper prices. Median decoder time fell from **12.98 to 2.30 ms** on 16,000 synthetic rows, and the release replay produced identical fills. [Decoder benchmark](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/REVIEWER_GUIDE.md#why-the-compact-decoder-is-sufficient) |\n\n## What didn’t help\n\n| Method | Explanation |\n| --- | --- |\n| **Train a large probability model on one day** | ProbNet got better at estimating probabilities on average, but it ranked the rare trades that could cover fees worse. L26 Sum4 fell from **20.41 BTC** with Tier L to **9.45 BTC**. [ProbNet comparison](part3_autodrive_and_selectors.md#probnet) |\n| **Demand 84% confidence before every entry** | A fixed cutoff skipped too many small trades with positive expected profit after fees. L26 Sum4 fell from **20.41 to 13.89 BTC** against Tier L. [Confidence gate](part3_autodrive_and_selectors.md#probgate) |\n| **Refit feature weights throughout the day** | Many forecasts in a burst share the same price move, so a quick refit can count one shock as many observations. Even after adjusting for overlap, the L26 gain over Tier L was **0.35 BTC** and the paired test did not distinguish it from noise. [Live readout](part3_autodrive_and_selectors.md#fam03q) |\n| **Give quiet and busy periods equal weight at high fees** | The T2 calibration diluted the busiest bursts, where the moves large enough to pay higher fees tended to occur. Across the two high-fee accounts, L26 profit fell from **5.89 to 1.35 BTC** versus XL. [High-fee calibration](part3_autodrive_and_selectors.md#t2) |\n| **Apply the same patient exit to a reversal** | A reversal signal means the market may be moving against the open position. Waiting for quotes to refill lost **5.70 BTC** versus the urgent exit across the 12-date pre-cutoff Bellman selection study. [Exit comparison](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/DYNAMIC_PROGRAMMING_AND_MOOD_RESEARCH.md#L126-L135) |\n| **Leave the news input on by default** | Late headlines can miss the first market move. The N6 gate gained on 1 February 2023, when its first Fed headlines arrived 31 minutes after the statement. Across the 26-date historical audit, keeping text on cost **0.50 BTC** in Base versus muting it in the same January-fitted model. [News controls](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/NEWS_VALUE_DECISION_MEMO.md#2-claim-by-claim-audit-ledger) |\n| **Add a deeper neural correction to XL** | The extra head reduced forecast error on the January fit examples. The same fitted head cost **0.05 BTC** in the 50 ms account on 1 March 2023 and **0.22 BTC** in the combined-stress account on 1 April. Small average forecast gains can still change costly orders at the entry threshold. [Matched replay](https://github.com/daniil-777/tradingOlivie/blob/v2.5.4/docs/REVIEWER_GUIDE.md#does-another-neural-layer-improve-trading) |\n| **Raise the entry threshold when trading volume heats up** | The V43-P pace controller raised the hurdle during bursts and missed follow-on trades. In L26 Base with a 25% participation cap, it lost **1.22 BTC** versus XL. [Pacer comparison](part3_autodrive_and_selectors.md#v43p) |"
    },
    {
      "id": "chapter-g1-what-worked-math",
      "chapter_code": "G1",
      "short_toc_label": "Math That Worked",
      "title": "Chapter G1 — What Worked in Mathematics (and Why)",
      "aliases": [
        "what-worked",
        "math-that-worked",
        "chapter-g1",
        "g1"
      ],
      "diagram_svg": "./static/book_cards/general-math-worked.svg",
      "diagram_title": "What Worked in Mathematics: Five Surviving Pillars of Queue Physics and Control",
      "diagram_desc": "Five connected Google-style blocks in runtime pipeline order: degree-1 scale homogeneity, Z2 buy-sell mirror parity, damped physics differential equations, Empirical-Bayes isotonic PAVA calibration (G1.5), and Bellman/HJB switching-cost comfort-band control (G1.4).",
      "markdown": "# Chapter G1 — What Worked in Mathematics (and Why)\n\n> **Plain-Words Synthesis for Math, CS & AI Readers.** Before diving into fifty individual Model Cards, step back and ask a single question: *across dozens of architectures, stress tests, and multi-year replays, which mathematical equations actually survived real friction — and why did so many textbook formulas crumble?* No Wall Street vocabulary is needed here. Every surviving method in `tradingOlivie` rests on **five concrete mathematical pillars** drawn from symmetry groups, classical physics, optimal control, and non-parametric statistics.\n\n![What Worked in Mathematics](./static/book_cards/general-math-worked.svg)\n\n> **Reading the Runtime Pipeline Above:** At live inference time, raw events flow left-to-right through **① Scale Homogeneity (G1.1) $\\to$ ② $\\mathbb{Z}_2$ Mirror Parity (G1.2) $\\to$ ③ Damped Physics DEs (G1.3) $\\to$ ④ Prior + Isotonic `MOC` Calibration (G1.5) $\\to$ ⑤ Comfort-Band Dynamic Programming (G1.4)** because dimensionless forecasts must be calibrated into physical basis points *before* the comfort-band controller compares them against service fees. In our pedagogical tour below, we introduce the switching-cost comfort band in Section G1.4 first so you immediately see *why* calibrated basis-point units in Section G1.5 matter so much.\n\n---\n\n## G1.1 Scale-Free Degree-1 Homogeneity ($f(\\alpha x) = \\alpha f(x)$): One Equation for Quiet Nights and `5x` Volume Spikes\n\nImagine training a neural network on **one single 24-hour recording** (`2023-01-30`, when one unit of the underlying asset cost roughly `$23,000` and a typical 1-second price wiggle was under `1.0` **basis point**, where $1\\text{ bp} = 0.01\\% = 10^{-4}$ of the midpoint price). Months later, you run that exact frozen model during a stormy macroeconomic announcement when **arrival-minus-cancellation pressure** in the **two-sided digital priority queue** (the sorted waiting lines of buy offers and sell offers) surges **`5x` to `10x` stronger**, or two years later when the nominal dollar price sits near `$95,000`.\n\nWhy does an ordinary textbook layer like $h(x) = \\tanh(W x + b)$ or `LayerNorm` fail at **both** extremes?\n\n1. **At the quiet end ($x \\to 0$, phantom drift):** When both waiting lines sit completely balanced and nobody is arriving or canceling ($x = 0$), a nonzero additive bias $b \\neq 0$ produces $h(0) = \\tanh(b) \\neq 0$. The network hallucinates a permanent push to buy or sell out of dead silence, simply memorizing whichever way prices happened to drift on `2023-01-30`!\n2. **At the stormy end ($x \\mapsto 5x$ or $10x$, saturation blindness):** Because $\\tanh(z) \\to \\pm 1$ for $|z| \\ge 3$, multiplying every queue imbalance and arrival rate by $\\alpha = 5$ pushes standard activations flat against their ceiling. To a saturating network, a $10\\sigma$ breakout and a $3\\sigma$ ripple look almost indistinguishable — right when accurate magnitude matters most to clear high **service fees**.\n\nThe surviving fix across `tradingOlivie` (`homogeneous_degree1=True` in [Card 01 (`#book-homog`)](part1_families_1_to_3.md#book-homog), [Card 07 (`#kramers`)](part1_families_1_to_3.md#kramers), [Card 09 (`#lob9-de4`)](part1_families_1_to_3.md#lob9-de4), and [Card 40 (`#stu1`)](part3_autodrive_and_selectors.md#stu1)) enforces **positive Euler degree-1 homogeneity**:\n\n$$f(\\alpha x) = \\alpha f(x) \\qquad \\text{for every } \\alpha > 0.$$\n\nHow can a deep, **nonlinear** neural network behave like a linear ruler under positive rescaling? By splitting every vector $x \\in \\mathbb{R}^D$ into its **scale-free direction** on the unit root-mean-square (`RMS`) sphere (Euler degree $0$) and its **bias-free linear magnitude** (Euler degree $1$):\n\n$$u(x) = \\frac{x}{\\|x\\|_{\\text{rms}}}, \\qquad \\|x\\|_{\\text{rms}} = \\sqrt{\\frac{1}{D}\\sum_{j=1}^{D} x_j^2}, \\qquad f(x) = 2\\sigma\\!\\big(W_{\\text{gate}}\\,u(x) + b_{\\text{gate}}\\big) \\odot (W_{\\text{val}}\\,x).$$\n\nFollow what happens step by step when every queue pressure coordinate is multiplied by $\\alpha = 5$:\n\n- **The direction gate does not saturate:** Because $\\|\\alpha x\\|_{\\text{rms}} = \\alpha \\|x\\|_{\\text{rms}}$, the $\\alpha$ cancels out inside $u(\\alpha x) = \\frac{\\alpha x}{\\alpha \\|x\\|_{\\text{rms}}} = u(x)$. Notice that $b_{\\text{gate}}$ *is* allowed inside the gate because $u(x)$ is already scale-free! The gate $2\\sigma(\\cdot) \\in (0, 2)$ inspects *which pattern of queue levels is active*, never clipping large amplitudes.\n- **The force branch scales proportionally and vanishes at rest:** Because $W_{\\text{val}} x$ has **zero additive bias**, $W_{\\text{val}}(5x) = 5(W_{\\text{val}} x)$, and at $x = 0$ we get exact $f(0) = 0$.\n- **Input normalization omits mean subtraction (`zero_mu=True`):** Standardizing inputs as $(x - \\mu) / s$ with $\\mu \\neq 0$ secretly injects a constant offset $-W_{\\text{val}}\\mu / s$. Dividing strictly by pooled `RMS` preserves exact scale proportionality from raw Relative Basis Points (`bp`) all the way to the output prediction.\n\n> **Concrete Payoff:** Fitted on `2023-01-30` alone, upgrading non-homogeneous neural layers to exact degree-1 homogeneity in [Card 01 (`#book-homog`)](part1_families_1_to_3.md#book-homog) lifted single-venue 4-scenario net total (`Sum4`) on the held-out `2023-02-01` central-bank shock session from `+1.2440 BTC` ([Card 02 (`#rung1`)](part1_families_1_to_3.md#rung1)) to **`+1.8617 BTC`** (`+50%` more stress-tested profit) and reached **`+17.1997 BTC`** on Fixed-`$0.50` (`+17.4664 BTC` on recorded `$0.10` ticks) across the 26-session monthly panel.\n\n---\n\n## G1.2 Exact Mirror Parity ($\\mathbb{Z}_2$ Symmetry, $f(-x) = -f(x)$): Zero Directional Bias, Preserved Spread Costs & `2x` Sample Power\n\nLook at the physical rules of a two-sided digital priority queue: waiting buyers line up below the midpoint price $m_t = \\frac{1}{2}(a_1 + b_1)$, and waiting sellers line up above $m_t$. Nothing in the matching engine's code prefers upward price moves over downward price moves.\n\nSuppose at `14:00 UTC` the front buy rung holds `$80,000`, the front sell rung holds `$20,000`, buyers are sweeping `$50,000/s`, and our model predicts the midpoint will shift by $+1.20\\text{ bp}$. Now perform a **mirror reflection** $M$: swap every buy rung with its matching sell rung (`$20,000` buy vs `$80,000` sell) and flip net buy arrivals into net sell arrivals (`-$50,000/s`). By symmetry of the queue laws, the predicted midpoint shift **must** be $-1.20\\text{ bp}$!\n\nIn group theory, this reflection generates the two-element parity group $\\mathbb{Z}_2 = \\{+1, -1\\}$, splitting every input channel into two clean classes:\n\n- **$\\mathbb{Z}_2$-Odd (Directional) Channels ($x_{\\text{mirror}} = -x$):** Queue depth imbalance $\\frac{V^{\\text{buy}} - V^{\\text{sell}}}{V^{\\text{buy}} + V^{\\text{sell}}}$, net arrival-minus-cancellation pressure, recent midpoint velocity, and signed headline polarity.\n- **$\\mathbb{Z}_2$-Even (Unsigned Context) Channels ($x_{\\text{mirror}} = +x$):** The empty price gap between front rungs ($s_t = a_1 - b_1 > 0$), trailing volatility $\\sigma_t$, inter-packet elapsed time $\\Delta t$, and unsigned headline arrival rate.\n\nInstead of *hoping* stochastic gradient descent discovers buy/sell symmetry from one noisy day of data, `project_z2_v3_pair` (`src/trading_olivie/modeling_utils.py`, used across all 50 cards from [Card 06 (`#ridge`)](part1_families_1_to_3.md#ridge) to [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl)) enforces it **algebraically** by evaluating the exact same weight tensor $F$ on both the Buyer view $X$ and the Seller mirror view $X_m$.\n\n### Why `project_z2_v3_pair` Splits the 74 Outputs into Three Distinct Symmetry Slices\n\nA subtle trap awaits anyone who naively applies $f_{\\text{odd}}(X) = \\frac{1}{2}(F(X) - F(X_m))$ to every output column! Consider what an **executable net edge** (`cols 0..47`) actually measures: if true midpoint drift is $+\\mu$, an Immediate-or-Cancel (`IOC`) buyer crossing the empty queue gap $s_t = a_1 - b_1 > 0$ immediately pays the **negative half-spread arrival cost** $-\\frac{1}{2}s_t$ (`even` sign — crossing costs money in *both* directions!):\n\n$$p_{\\text{buy}} \\approx +\\mu - \\tfrac{1}{2}s_t, \\qquad p_{\\text{sell}} \\approx -\\mu - \\tfrac{1}{2}s_t.$$\n\nLook what would happen if you subtracted $p_{\\text{sell}}$ from $p_{\\text{buy}}$: $\\frac{1}{2}(p_{\\text{buy}} - p_{\\text{sell}}) = \\frac{1}{2}\\big((+\\mu - \\frac{1}{2}s_t) - (-\\mu - \\frac{1}{2}s_t)\\big) = +\\mu$ — **algebraically erasing the real $-\\frac{1}{2}s_t$ spread crossing cost** and tricking the controller into firing losing trades across wide spreads! `project_z2_v3_pair` handles all three physical quantities across the 74-channel target vector with `Z2 Swap Error = 0.0`:\n\n1. **Shared-Weight Un-Subtracted Executable Net Edges (`cols 0..47`, `e1..de1030`):** Keeps $(p_{\\text{buy}}, p_{\\text{sell}}) = (F_{[0:48]}(X),\\, F_{[0:48]}(X_m))$ un-subtracted from a single shared-weight network $F$. Because the *exact same* function $F$ evaluates $X$ and $X_m$, swapping $(X, X_m) \\leftrightarrow (X_m, X)$ swaps $(p_{\\text{buy}}, p_{\\text{sell}}) \\leftrightarrow (p_{\\text{sell}}, p_{\\text{buy}})$ with `0.0` directional bias **while preserving the real $-\\frac{1}{2}s_t$ spread cost on both legs**!\n2. **Instantaneous Gap Passivity (`cols 48..59`, `e0`, $\\frac{1}{2}(e_0^{\\text{buy}} + e_0^{\\text{sell}}) \\le 0$):** Subtracts $\\max\\!\\big(0, \\frac{1}{2}(p_{\\text{buy},e_0} + p_{\\text{sell},e_0})\\big)$ equally from both views so crossing the positive gap $s_t > 0$ and immediately crossing back before drift can never hallucinate free round-trip money.\n3. **Antisymmetric Midpoint Continuation (`cols 60..73`, `m_aux`):** Pure center-price shifts carry zero spread crossing cost, so they project onto the exact odd subspace:\n   $$m_{\\text{odd}}(X) = \\frac{1}{2}\\Big(F_{[60:74]}(X) - F_{[60:74]}(X_m)\\Big) \\implies m_{\\text{odd}}(X_m) = -m_{\\text{odd}}(X).$$\n\nWhy is $\\mathbb{Z}_2$ parity doubly decisive when fitting on `2023-01-30` alone? Because prices on `2023-01-30` happened to drift downward over the 24-hour window! An unconstrained regressor memorizes that negative drift and leans short on every calm day of 2023–2025. Exact $\\mathbb{Z}_2$ parity **cancels single-day drift bias to zero** and **doubles effective directional sample size** by pairing every real trajectory with its mirror twin.\n\n---\n\n## G1.3 Damped Physics Differential Equations: Why Inertia and Finite Wave Speed Beat Static Snapshots\n\nSuppose I show you a single still photograph of a swinging pendulum at $30^\\circ$ to the right. Can you tell whether it is still flying outward or already snapping back toward the center? Impossible — a static photograph records **position**, not **velocity** or **restoring tension**.\n\nA single snapshot of the 10-rung priority queue has the exact same blind spot. Two timestamps can show identical front-rung depths (`$40,000` buy vs `$40,000` sell), yet at one timestamp buyers just swept three rungs upward in `50 ms` (high upward momentum), whereas at the other timestamp a brief spike already stalled `4 seconds` ago and resting offers are refilling behind it (mean-reverting pullback).\n\nInstead of feeding raw lag tables into black-box layers, `tradingOlivie` integrates irregular nanosecond event streams ($\\Delta t_i = t_i - t_{i-1}$) through **three classical differential equations** whose inductive biases mirror real queue mechanics:\n\n### 1. Overdamped Langevin Relaxation (Exponential Memory Bank)\n\nModels the tug-of-war between external arrival impulses $u_t$ and queue refill damping $\\kappa > 0$ ([Card 06 (`#ridge`)](part1_families_1_to_3.md#ridge)):\n\n$$dx_t = -\\kappa\\,x_t\\,dt + B\\,u_t\\,dt + \\sigma\\,dW_t \\quad \\implies \\quad x_{t_i} = e^{-\\kappa(t_i - t_{i-1})} x_{t_{i-1}} + \\Delta u_i.$$\n\nUsing a bank of log-spaced relaxation time constants $\\tau_m = 1/\\kappa_m \\in \\{0.1, 0.3, 1, 3, 10, 30, 100, 300\\}\\text{ s}$ compresses millions of irregular events into an $O(1)$-memory sufficient state that handles `0.2 ms` micro-bursts and `5 s` quiet lulls without clock discretization artifacts.\n\n### 2. Underdamped Kramers-Langevin Phase-Space SDE (Position + Velocity)\n\nTracks coupled **queue displacement ($x_t$)** and **sweep velocity ($v_t$)** with friction $\\gamma > 0$ and restoring stiffness $\\omega_0^2 > 0$ ([Card 07 (`#kramers`)](part1_families_1_to_3.md#kramers)):\n\n$$dx_t = v_t\\,dt, \\qquad dv_t = -\\gamma\\,v_t\\,dt - \\omega_0^2\\,x_t\\,dt + F_{\\text{homog}}(u_t)\\,dt + \\Sigma\\,dW_t.$$\n\nUpdated via an exact $2 \\times 2$ matrix exponential in an $O(\\log_2 T)$ parallel prefix scan (`28.7 µs` in C++20 ONNX), Kramers phase space separates **accelerating breakouts** ($x_t$ and $v_t$ share the same sign) from **exhausted overshoots** ($x_t$ is still high, but $v_t$ has already crossed zero!).\n\n### 3. Hyperbolic Telegrapher Wave PDE (Finite Propagation Speed Across Price Rungs)\n\nWhen a sudden sweep wipes out the front price rung ($k = 1$), replenishment and cancellations ripple outward into deeper rungs ($k = 2, \\dots, 10$) at a **finite reaction speed $c < \\infty$** — not instantaneously! Whereas a parabolic heat equation ($\\partial_t u = D\\,\\partial_{xx} u$) transmits boundary shocks at unphysical infinite speed, the damped wave equation ([Card 08 (`#telegraph`)](part1_families_1_to_3.md#telegraph)) adds second-order temporal inertia $\\partial_{tt} u$:\n\n$$\\frac{\\partial^2 u}{\\partial t^2} + 2\\gamma\\,\\frac{\\partial u}{\\partial t} = c^2\\,\\frac{\\partial^2 u}{\\partial x^2} + S(x, t), \\qquad c > 0,\\;\\gamma > 0.$$\n\nIntegrated across an $8 \\times 8$ price-rung lattice with 3 implicit-explicit (`IMEX`) Crank–Nicolson steps, discrete wave energy decays monotonically whenever external forcing stops — preventing numerical blow-ups on thin holiday sessions.\n\n---\n\n## G1.4 Switching-Cost Dynamic Programming: The No-Action Comfort Band $[L_t(s), U_t(s)]$\n\nEven an oracle-quality forecast loses money if paired with a naive controller. Suppose at every packet arrival (`~10` times per second) your model predicts a tiny $+0.30\\text{ bp}$ upward nudge, then `100 ms` later predicts $-0.30\\text{ bp}$. Crossing the queue immediately via an Immediate-or-Cancel (`IOC`) command pays a mandatory **service fee** $c_{\\text{fee}}$ (`0.50 bp` per leg on Queue A in Base, `1.75 bp` in Higher Fees, and up to `5.00 bp` on Queue B in Higher Fees!). Flipping back and forth on $0.30\\text{ bp}$ forecasts burns `1.00` to `10.00 bp` per round-trip in service fees alone.\n\nOptimal control theory resolves this cleanly through **Bellman Switching-Cost Dynamic Programming** (`dp_bellman.py` in [Card 18 (`#mm96-de-dv`)](part2_families_4_to_5_and_trees.md#mm96-de-dv)) and its continuous-time **Hamilton–Jacobi–Bellman (`HJB`) free-boundary** formulation (`rational_hjb.py` and `mood_trajectory_hjb.py` in [Card 25 (`#mood-hjb`)](part2_families_4_to_5_and_trees.md#mood-hjb) and [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl)). At current USD inventory $q \\in [-\\text{Cap}, +\\text{Cap}]$ (`±$1,000,000` per venue) and regime state $s$, the value function $V_t(q, s)$ compares **waiting** against **paying the switching toll**:\n\n$$V_t(q, s) = \\max\\Big\\{V_{t+1}(q, s) \\;\\text{(wait, } 0\\text{ fee)},\\;\\; \\max_{\\Delta q \\neq 0}\\big[\\hat{e}_t(\\Delta q) - c_{\\text{fee}}\\,|\\Delta q| - \\tfrac{1}{2}\\eta\\,(q + \\Delta q)^2 + V_{t+1}(q + \\Delta q, s)\\big]\\Big\\}.$$\n\nSolving this recursion carves state space into three intuitive zones — just like a **home heating thermostat** that refuses to wear out its relay on $0.01^\\circ\\text{C}$ drafts:\n\n1. **Inside the Comfort Band $\\hat{e}_t \\in [L_t(q, s),\\, U_t(q, s)]$ (`WAIT`, $\\Delta q = 0$):** Even if you currently hold `$1,000,000` and the forecast dips slightly negative (say $-0.45\\text{ bp}$ under a `1.75 bp` service fee), selling now and re-entering later costs `3.50 bp` in fees! Holding still inside the band captures the **option value of waiting** (for example, the `-0.88 bp` patient hold threshold in multi-day Bellman Quasi-Variational Inequality, or `QVI`, discrete switching-cost control).\n2. **Above $U_t(q, s)$ or Below $L_t(q, s)$ (`IMPULSE`, $\\Delta q \\neq 0$):** Predicted gain exceeds the round-trip fee hurdle plus inventory risk penalty, so the controller steps decisively toward the target boundary.\n3. **Deterministic End-of-Day Funnel (`23:40 -> 23:50 UTC`):** As remaining session time $T - t$ shrinks below `600 s`, the inventory cap tightens linearly to `$0`, smoothly bringing every account to exact `[0, 0]` flat exposure before `23:50 UTC`.\n\n---\n\n## G1.5 Empirical-Bayes Prior Shrinkage & Isotonic `PAVA` Calibration (`MOC`)\n\nNotice what Bellman and `HJB` control in Section G1.4 require: $\\hat{e}_t$ **must be calibrated in accurate physical basis points (`bp`)** so subtracting service fee $c_{\\text{fee}}$ compares like with like! Yet one 24-hour training day contains only **`2,880` non-overlapping 30-second episodes** — and fewer than **`150`** in the top `5%` tail where high-fee trades actually fire. Two statistical tools kept 1-day models from overfitting that tiny sample budget:\n\n### 1. Empirical-Bayes Quadratic Shrinkage Toward a Safe Structural Prior ($\\lambda \\|\\theta - \\theta_0\\|_2^2$)\n\nStandard ridge regression shrinks parameters toward zero ($\\lambda \\|\\theta\\|_2^2$). When combining $M$ diverse forecasting families, shrinking toward zero under-scales the ensemble, whereas unconstrained least squares inverts a nearly singular $10 \\times 10$ correlation matrix ($\\rho \\approx 0.95$) and blows up noise! Instead, `tradingOlivie` anchors parameter vector $\\theta$ toward a **safe prior $\\theta_0$** — such as uniform `1/M` clone-discounted ensemble weights:\n\n$$\\hat{\\theta}_{\\text{EB}} = \\arg\\min_{\\theta}\\Big\\{\\mathcal{L}_{\\text{day}}(\\theta) + \\lambda\\,\\|\\theta - \\theta_0\\|_2^2\\Big\\}.$$\n\nIn [Card 42 (`#selector-online`)](part3_autodrive_and_selectors.md#selector-online), **Paired-Demeaned Empirical Bayes** first subtracts the common cross-expert market return at every timestamp before computing skill variance. Because all models experience the same macro price shock $r_t$, demeaning cancels over `90%` of background return variance and lets $\\lambda$ reflect true inter-model skill differences rather than luck! Similarly, the Studio `auto_best` router (`DomainGate` in Part IV) shrinks model-selection tilts smoothly back to $\\theta_0$ via $\\omega_{\\text{nov}}(z) = \\exp(-\\frac{1}{2}\\max(0, \\|z\\|_2 - \\tau_{\\text{dom}})^2)$ whenever an opening session looks unfamiliar.\n\n### 2. Causal Monotone Output Calibration (`MOC`) via Unnormalized USD Priors & Supported-Knot `PAVA`\n\nRaw dimensionless model scores $z_t$ do not map into real-world basis points along a rigid straight line $\\hat{e} = s \\cdot z$: small scores curve gently inside the queue gap, medium scores rise steeply, and extreme holiday spikes plateau as front rungs deplete. Yet fitting a high-degree polynomial or neural calibrator on one day wiggles non-monotonically (predicting *less* profit for a `+4.0` score than for a `+3.2` score!).\n\n**Monotone Output Calibration (`MOC`, `src/trading_olivie/selection/monotone.py:248-280` in [Card 36 (`#l`)](part3_autodrive_and_selectors.md#l) and [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl))** computes the exact non-decreasing shape-constrained least-squares fit across $K = 25$ quantile knots in $O(K)$ linear time using the **Pool Adjacent Violators Algorithm (`PAVA`)**:\n\n$$w_k^{\\text{prior}} = 0.50\\,w_k^{\\text{fit}} + 10^{-4}\\sum_{j=1}^{K} w_j^{\\text{fit}}, \\qquad \\bar{y}_k(t) = \\frac{w_k^{\\text{prior}} y_k^{\\text{fit}} + \\sum_{i \\in \\mathcal{M}_k(t)} w_i r_i}{w_k^{\\text{prior}} + \\sum_{i \\in \\mathcal{M}_k(t)} w_i},$$\n\n$$\\min_{\\{g_k\\}_{k \\in \\mathcal{S}} \\text{ non-decreasing}} \\sum_{k \\in \\mathcal{S}} \\Big(w_k^{\\text{prior}} + w_k^{\\text{seen}}(t)\\Big)\\,\\big(g_k - \\bar{y}_k(t)\\big)^2, \\qquad \\mathcal{S} = \\big\\{k : w_k^{\\text{fit}} > 0\\big\\}.$$\n\nLook closely at **two critical implementation safeguards** in those equations:\n\n1. **Unnormalized Dollar-Activity Units (`w_prior` vs `w_seen`):** Here $w_k^{\\text{fit}}$ is the total USD notional activity observed in knot $k$ on `2023-01-30` (tens of millions of dollars), and $\\mathcal{M}_k(t)$ collects **strictly matured** in-day observations (`>= 31 s` elapsed on `BookClock`). Crucially, `MOC` **never normalizes** $w^{\\text{fit}}$ and $w^{\\text{seen}}(t)$ separately to `0.50` each! Why? If you normalized both vectors to sum to `0.50` right after the first `$10,000` trade at `00:06 UTC`, that single noisy trade would immediately seize `50%` control of the calibration curve! Keeping raw USD-activity units makes today's weight start near `0%` at `00:05 UTC` and ramp smoothly toward `~50%` as millions of matured dollars accumulate across the day.\n2. **Supported-Knot Mask ($\\mathcal{S} = \\{k : w_k^{\\text{fit}} > 0\\}$):** Outer guard knots that received zero fit-day mass (`w_fit == 0`) are excluded from `PAVA` pooling so empty boundary slots cannot drag extreme upper-tail forecasts toward zero! Refreshing this 25-bin S-curve every `10 seconds` lifted `Equal10` (`+18.1077 BTC`) to **`+20.4112 BTC`** in `Autodrive Tier L` (`+2.3035 BTC` gain on `L26` `1s Sum4`, fitted on `2023-01-30` alone).\n\n---\n\n## G1.6 Summary of the Five Surviving Mathematical Pillars\n\n| Mathematical Pillar | Core Formula | Failure Mode Eliminated | Representative Model Cards |\n| :--- | :--- | :--- | :--- |\n| **1. Degree-1 Scale Homogeneity** | $f(\\alpha x) = \\alpha f(x)$ ($\\alpha > 0$), $u = x / \\|x\\|_{\\text{rms}}$ | Activation clipping on `5x–10x` spikes & nonzero bias drift at $x = 0$ | [Card 01 (`#book-homog`)](part1_families_1_to_3.md#book-homog), [Card 09 (`#lob9-de4`)](part1_families_1_to_3.md#lob9-de4), [Card 40 (`#stu1`)](part3_autodrive_and_selectors.md#stu1) |\n| **2. Exact $\\mathbb{Z}_2$ Mirror Parity** | 3-slice `project_z2_v3_pair`: shared $(F(X), F(X_m))$ + odd $m_{\\text{aux}}$ | Memorizing 1-day drift while preserving $-\\frac{1}{2}s_t$ arrival spread cost | [Card 06 (`#ridge`)](part1_families_1_to_3.md#ridge), [Card 32 (`#tree`)](part2_families_4_to_5_and_trees.md#tree), [Card 34 (`#equal10`)](part3_autodrive_and_selectors.md#equal10) |\n| **3. Damped Physics DEs** | Langevin $e^{-\\kappa \\Delta t}$, Kramers $(x, v)$, Telegrapher $u_{tt} + 2\\gamma u_t = c^2 u_{xx}$ | Static snapshot blindness & unphysical infinite-speed shock diffusion | [Card 06 (`#ridge`)](part1_families_1_to_3.md#ridge), [Card 07 (`#kramers`)](part1_families_1_to_3.md#kramers), [Card 08 (`#telegraph`)](part1_families_1_to_3.md#telegraph) |\n| **4. Comfort-Band DP (`Bellman` / `HJB`)** | Hold $\\Delta q = 0$ while $\\hat{e}_t \\in [L_t(q,s), U_t(q,s)]$ | Death by a thousand service fees on sub-hurdle forecast wiggles | [Card 18 (`#mm96-de-dv`)](part2_families_4_to_5_and_trees.md#mm96-de-dv), [Card 25 (`#mood-hjb`)](part2_families_4_to_5_and_trees.md#mood-hjb), [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl) |\n| **5. Empirical-Bayes Prior & `PAVA` `MOC`** | $\\lambda\\|\\theta - \\theta_0\\|_2^2$ + supported-knot `PAVA` $g_1 \\le \\dots \\le g_{25}$ | Collinear weight blow-up, `00:06 UTC` noise jumps & rigid linear slopes | [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl), [Card 36 (`#l`)](part3_autodrive_and_selectors.md#l), [Card 42 (`#selector-online`)](part3_autodrive_and_selectors.md#selector-online) |\n\n---\n\n### Check Your Understanding — Student Q&A\n\n**Q1: In the degree-1 homogeneous layer $f(x) = 2\\sigma(W_{\\text{gate}}\\,u(x) + b_{\\text{gate}}) \\odot (W_{\\text{val}}\\,x)$, why is an additive bias $b_{\\text{gate}}$ allowed inside the gate $\\sigma(\\cdot)$, whereas an additive bias $b_{\\text{val}}$ is strictly forbidden inside the value branch $W_{\\text{val}}\\,x$?**\n\n**A1:** Check how both branches transform when input $x \\neq 0$ is rescaled to $\\alpha x$ ($\\alpha > 0$). Inside the gate, $u(\\alpha x) = \\frac{\\alpha x}{\\|\\alpha x\\|_{\\text{rms}}} = u(x)$ has Euler degree $0$ (scale-invariant), so adding a constant $b_{\\text{gate}}$ keeps $2\\sigma(W_{\\text{gate}} u(\\alpha x) + b_{\\text{gate}})$ completely invariant to $\\alpha$! By contrast, the value branch carries the Euler degree-1 amplitude: if we wrote $(W_{\\text{val}} x + b_{\\text{val}})$ with $b_{\\text{val}} \\neq 0$, then at $\\alpha x$ we would get $\\alpha W_{\\text{val}} x + b_{\\text{val}} \\neq \\alpha(W_{\\text{val}} x + b_{\\text{val}})$, and at rest ($x = 0$) the layer would output $2\\sigma(\\cdot) \\odot b_{\\text{val}} \\neq 0$, re-introducing a permanent phantom buy/sell bias!\n\n**Q2: Suppose our controller already holds `+$1,000,000` of inventory in the Higher-Fees scenario (`1.75 bp` service fee per trade) and our model's forecast suddenly turns mildly negative at $-0.40\\text{ bp}$ over the next 30 seconds. Why does Bellman dynamic programming choose to HOLD the position instead of immediately selling to flat?**\n\n**A2:** Because exiting `+$1,000,000` right now pays an immediate **`1.75 bp` service fee** (plus half the queue gap), and if a positive signal returns a minute later, buying back costs *another* `1.75 bp` (`3.50 bp` round-trip!). Absorbing an expected $-0.40\\text{ bp}$ drift while waiting inside the comfort band $[L_t, U_t]$ loses only `0.40 bp` in expectation — saving `1.35 bp` immediately compared to panic-selling on a mild wiggle. Dynamic programming automatically widens $[L_t, U_t]$ in proportion to $c_{\\text{fee}}$ and local signal mean-reversion speed.\n\n**Q3: Why can `MOC` safely update 25 calibration bins every 10 seconds inside a live day using `PAVA`, whereas fitting a 25-parameter unconstrained polynomial or neural layer every 10 seconds overfits badly?**\n\n**A3:** Because the order constraint $g_1 \\le g_2 \\le \\dots \\le g_{25}$ drastically restricts the function space! An unconstrained 25-bin lookup table has 25 independent degrees of freedom and chases every noisy 30-second outlier with zig-zag spikes. Under `PAVA` (anchored by the `2023-01-30` prior weight $w_k^{\\text{prior}}$), any noisy bin that tries to jump above its right neighbor or dip below its left neighbor is immediately pooled into a flat monotone plateau, typically leaving only `4` to `7` effective monotone steps across the entire curve.\n\n**Q4: Why does `project_z2_v3_pair` apply $\\frac{1}{2}(F(X) - F(X_m))$ to midpoint channels (`cols 60..73`) while keeping executable net-edge channels (`cols 0..47`) as un-subtracted shared-weight $(F(X), F(X_m))$ — what happens to the negative half-spread cost $-\\frac{1}{2}s_t$ if you odd-subtract `cols 0..47`?**\n\n**A4:** An executable Immediate-or-Cancel (`IOC`) edge combines **two different $\\mathbb{Z}_2$ parities**: an odd directional drift $+\\mu$ and an **even negative arrival spread cost** $-\\frac{1}{2}s_t < 0$ ($p_{\\text{buy}} \\approx +\\mu - \\frac{1}{2}s_t$, $p_{\\text{sell}} \\approx -\\mu - \\frac{1}{2}s_t$). If you applied odd subtraction $\\frac{1}{2}(p_{\\text{buy}} - p_{\\text{sell}})$, the two $-\\frac{1}{2}s_t$ terms would **cancel each other out**, leaving $+\\mu$ and blinding the controller to spread crossing costs! Evaluating a single shared-weight network separately on $(X, X_m)$ keeps $-\\frac{1}{2}s_t$ intact on both sides with `0.0` buy/sell asymmetry, whereas midpoint continuation (`cols 60..73`) has zero spread crossing cost and therefore belongs purely to the odd subspace $\\pm\\frac{1}{2}(F(X) - F(X_m))$.\n\n**Q5: Why must `MOC`'s `50%` fit-day prior $w_k^{\\text{prior}} = 0.50\\,w_k^{\\text{fit}} + 10^{-4}\\sum_j w_j^{\\text{fit}}$ stay in unnormalized USD-activity units (with `PAVA` restricted to supported knots $w_k^{\\text{fit}} > 0$) instead of normalizing both fit-day and intraday weights to sum to `0.50` after the first morning trade at `00:06 UTC`?**\n\n**A5:** Normalizing both weight vectors separately at `00:06 UTC` would give **one single `$10,000` morning fill equal `50%` voting power** against tens of millions of dollars of `2023-01-30` calibration evidence — causing violent early-morning curve swings! Keeping `w_prior` and `w_seen(t)` in physical USD-activity units ensures today's evidence starts near `0%` weight at `00:05 UTC` and grows smoothly toward `~50%` only as comparable dollar volume matures, while restricting `PAVA` to supported knots ($w_k^{\\text{fit}} > 0$) prevents empty outer guard knots from artificially pulling extreme tail bins down toward zero.\n\n> **Next in the Narrative Arc → [Chapter G2 — What Worked in Algorithms & Neural Networks](general_ch2_algorithms_and_neural_nets.md#chapter-g2-algorithms-and-nns):** Now that our five mathematical symmetries, differential equations, and comfort bands are locked in, let's see how neural modulators (`Zero-Gate FiLM`), queue-queried cross-attention, branch-free $\\mathbb{Z}_2$ decision trees, `31 s` matured online learners, and `3.7 µs` C++20/ONNX compilers turn those equations into fast production algorithms."
    },
    {
      "id": "chapter-g2-algorithms-and-nns",
      "chapter_code": "G2",
      "short_toc_label": "Algorithms & Neural Nets",
      "title": "Chapter G2 — What Worked in Algorithms & Neural Networks",
      "aliases": [
        "neural-networks",
        "algorithms-and-neural-nets",
        "algorithms-that-worked",
        "chapter-g2",
        "g2"
      ],
      "diagram_svg": "./static/book_cards/general-nn-algorithms.svg",
      "diagram_title": "What Worked in Algorithms and Neural Networks: Six Production Mechanisms",
      "diagram_desc": "Three-stage Google-style diagram connecting safe multimodal fusion (1. Zero-Gate FiLM and 2. Queue-Queried Cross-Attention), 3. orthogonal neural-plus-tree diversity with 4. OOF distillation, and 5. 31-second BookClock online adaptation plus 6. 64-quantile RL and C++20 ONNX.",
      "markdown": "<a id=\"chapter-g2-algorithms-and-neural-nets\"></a>\n# Chapter G2 — What Worked in Algorithms & Neural Networks\n\n> **Plain-Words Synthesis for AI, ML & Systems Readers.** Chapter G1 showed the five mathematical laws that keep a queue controller grounded in physical reality. Now we ask the algorithmic question: *when we build neural networks, attention layers, decision-tree ensembles, online learners, reinforcement-learning critics, and C++20 inference runtimes, which concrete architectures actually delivered measurable gains — and why?*\n\n![What Worked in Algorithms and Neural Networks](./static/book_cards/general-nn-algorithms.svg)\n\n---\n\n## G2.1 Identity-Initialized Zero-Gate FiLM Modulation (`N6`): Parity-Safe Text Fusion Without a `0 * 0` Saddle Point\n\nSuppose you have a crisp `139`-channel vector summarizing the live **two-sided digital priority queue** (waiting buy and sell depths, arrival-minus-cancellation pressure, and damped physics states, measured in relative **basis points** where $1\\text{ bp} = 0.01\\% = 10^{-4}$ of price) alongside a `96`-channel vector of **point-in-time text embeddings** (`MM96`: headlines, central-bank releases, and regulatory filings across 10 topic domains, strictly filtered so `receipt_utc <= exchange_asof_utc`).\n\nWhat happens if you simply **concatenate** `[x_queue, x_text]` (`235` channels) at the bottom of a Multi-Layer Perceptron (`MLP`) on a single training day (`2023-01-30`)? Disaster! On most minutes of the day, zero market-moving headlines arrive — yet those `96` text channels still carry lingering background noise, giving random initial text weights direct additive access to every hidden neuron from epoch 0 and corrupting sub-second queue timing!\n\nThe `N6` family (`lob_de_news_fusion.py` in [Card 12 (`#n6-sv`)](part1_families_1_to_3.md#n6-sv) and [Card 13 (`#n6-dv`)](part1_families_1_to_3.md#n6-dv)) resolves this via **Parity-Preserving Zero-Gate Feature-wise Linear Modulation (`Zero-Gate FiLM`)**:\n\n$$\\hat{y}(x_t, m_t) = f_{\\text{DE}}(x_t) \\odot \\Big(1 + \\mathbf{h}_s \\odot \\tanh(\\alpha_s) \\odot \\gamma(m_{t,\\text{even}})\\Big) + \\|x_t\\|_{\\text{rms}}\\,\\Big(\\mathbf{h}_r \\odot \\tanh(\\alpha_r) \\odot \\beta(x_t, m_t)\\Big).$$\n\nEvery symbol in that equation solves a subtle mathematical trap:\n\n1. **Exact Pure-Queue Start ($\\alpha_s = \\alpha_r = 0 \\implies \\hat{y} = f_{\\text{DE}}(x_t)$):** At training step 0, $\\tanh(0) = 0$, so the multiplicative factor is exact `1` and the additive shift is exact `0`. The multimodal network starts life **bit-for-bit identical** to the pure-queue homogeneous differential-equation trunk $f_{\\text{DE}}(x_t)$!\n2. **Strict $\\mathbb{Z}_2$ Parity Conservation (`even * odd = odd`):** Because the pure-queue forecast $f_{\\text{DE}}(x_t)$ is **$\\mathbb{Z}_2$-odd** ($f_{\\text{DE}}(-x) = -f_{\\text{DE}}(x)$), multiplying it by signed directional text (`odd * odd = even`) would destroy buy/sell mirror symmetry! Therefore, the multiplicative gain $\\gamma(m_{t,\\text{even}})$ receives **strictly $\\mathbb{Z}_2$-even** text channels (unsigned shock intensity, topic surprise, headline arrival rate — keeping `even * odd = odd`), while directional text sentiment enters through the **$\\mathbb{Z}_2$-odd** residual branch $\\beta(x_t, m_t)$ scaled by queue RMS amplitude $\\|x_t\\|_{\\text{rms}}$ (preserving Euler degree-1 homogeneity!).\n3. **Sub-Second Horizon Masks ($\\mathbf{h}_s, \\mathbf{h}_r \\in \\{0.0, 0.72, 1.00\\}$):** Hard-set to `0.0` on immediate touch/sub-second channels (`0.72` on medium, `1.00` on `10–300 s` channels) so slower text streams never corrupt millisecond queue execution.\n4. **Escaping the Dead `0 * 0` Saddle Point at Step 0:** If *both* $\\alpha_s = 0$ and the inner projection matrix $W_\\gamma = 0$ started at zero, gradients would freeze forever (`0 * 0`). Initializing $\\alpha_s = \\alpha_r = 0$ while drawing $W_\\gamma, W_\\beta \\sim \\mathcal{N}(0, 0.02^2)$ small and **non-zero** (with bias-free $\\gamma(0) = 0$) gives exact pure-queue output at step 0 *and* an immediate non-zero first-step gradient because $\\left.\\frac{d}{d\\alpha}\\tanh(\\alpha)\\right|_{\\alpha=0} = \\operatorname{sech}^2(0) = 1$:\n   $$\\left.\\frac{\\partial \\mathcal{L}}{\\partial \\alpha_s}\\right|_{\\alpha_s=0} = \\frac{\\partial \\mathcal{L}}{\\partial \\hat{y}} \\odot f_{\\text{DE}}(x_t) \\odot \\mathbf{h}_s \\odot \\gamma(m_{t,\\text{even}}) \\neq 0.$$\n\n> **Real Benchmark Lift:** Fitted on `2023-01-30` alone, single-venue `N6` ([Card 12 (`#n6-sv`)](part1_families_1_to_3.md#n6-sv)) earned **`+1.4462 BTC` Base (`+2.3658 BTC` `Sum4`)** on the held-out `2023-02-01` central-bank rate announcement session (`+10.0785 BTC` 2-day `Sum4`), while coupled two-queue `N6 DV` ([Card 13 (`#n6-dv`)](part1_families_1_to_3.md#n6-dv), `+1.5418 BTC` on `2023-02-01` / `+8.6191 BTC` 2-day `Sum4`) expanded 26-session `Manifest $0.10` `1s Sum4` from `+17.1667 BTC` (`SV`) to **`+21.2133 BTC`** (`+13.4110 BTC` Base).\n\n---\n\n## G2.2 Queue-Queried Cross-Attention (`ResAttnHomog`): Letting the Live Waiting Line Interrogate Text\n\nZero-Gate FiLM pools text channels before modulating the queue trunk. What if **six headlines arrive in the same minute** — five routine corporate blurbs and one urgent regulatory shock — and we want the **live physical queue** to decide *which* topic domain actually explains current order-flow pressure?\n\nIn `ResAttnHomogMultimodalModel` ([Card 16 (`#resattn-sv`)](part1_families_1_to_3.md#resattn-sv) for 1-day fits; [Card 22 (`#resattn-multi-dv`)](part2_families_4_to_5_and_trees.md#resattn-multi-dv) for multi-day pre-cutoff fits `<= 2023-01-30`), `MM96`'s 10 topic domains are organized into $M = 6$ credibility-weighted semantic tokens (Central Banks/Macro, Dual-LLM Consensus, Systemic Risk, Tech/Regulatory/Crypto, Geopolitics/Commodities, and Residual Chatter). Rather than letting noisy text query the queue, **the roles are inverted**:\n\n- **Query ($Q_t$):** Projected from the **normalized live queue state** $u_t = x_t / \\|x_t\\|_{\\text{rms}}$ (specifically using sign-even energy features $u_t^2$ so attention weights stay invariant when Buy and Sell queues swap!).\n- **Keys ($K_t$) & Values ($V_t$):** Projected from the 6 semantic text tokens, split cleanly into $\\mathbb{Z}_2$-even keys and $\\mathbb{Z}_2$-odd directional values:\n\n$$A_t = \\operatorname{softmax}\\!\\left(\\frac{Q_t K_t^\\top}{\\sqrt{d_k}}\\right) \\in \\mathbb{R}^{1 \\times 6}, \\qquad h_t^{\\text{attn}} = h_t + \\tanh(\\alpha_{\\text{attn}})\\,\\|x_t\\|_{\\text{rms}}\\,(A_t V_t^{\\text{odd}}).$$\n\nThink of this as a **smart detective interrogating six witnesses**: if the physical waiting line is calm and balanced, false-alarm gossip tokens fail to align with $Q_t$ and receive minimal impact; when a real shock hits both a specific news domain *and* queue arrival velocity simultaneously, cross-attention locks onto the matching token while preserving exact degree-1 scale covariance and $\\mathbb{Z}_2$ buy/sell parity! Across the 26-session Fixed-`$0.50` panel (multi-day pre-cutoff training `<= 2023-01-30`), [Card 22 (`#resattn-multi-dv`)](part2_families_4_to_5_and_trees.md#resattn-multi-dv) achieved the **`#1` Higher-Fees subtotal (`HF2 = +5.2211 BTC`: `+3.4054` Higher Fees + `+1.8157` Combined, `+24.6555 BTC` `1s Sum4`)**.\n\n---\n\n## G2.3 Orthogonal Diversity (`Equal10` + `tree_lin`) & `1,400x` Teacher-Student Distillation\n\nA classic trap in deep learning is training 50 slightly different Multi-Layer Perceptrons and calling them an \"ensemble.\" Suppose $M$ models each have error variance $\\sigma^2$ and pairwise error correlation $\\rho$. Elementary probability gives the variance of their uniform average:\n\n$$\\operatorname{Var}\\!\\left(\\frac{1}{M}\\sum_{m=1}^{M} \\varepsilon_m\\right) = \\sigma^2\\left(\\rho + \\frac{1 - \\rho}{M}\\right) \\longrightarrow \\rho\\,\\sigma^2 \\quad \\text{as } M \\to \\infty.$$\n\nOn `2023-01-30`, smooth continuous architectures (homogeneous MLPs, Kramers/Telegrapher PDEs, Liquid state-space models, rational KANs) exhibit pairwise forecast correlation $\\rho \\approx 0.84$ — meaning `6` fold checkpoints already reach `97%` of the single-family ceiling! To push $\\rho$ genuinely lower, you need an **orthogonally different mathematical species**: axis-aligned **decision trees**.\n\n### 1. Branch-Free Sign-Symmetric Linear-Leaf Forests (`tree_lin` + `Equal10`)\n\nStandard gradient-boosted trees (`x_j <= threshold` with constant leaves) fail on 1-day queue data because asymmetric splits violate $f(-x) = -f(x)$ and flat leaves clip large volatility spikes. `Z2BaggedTreeModel` (`tree_lin`, [Card 32 (`#tree`)](part2_families_4_to_5_and_trees.md#tree)) fixes both flaws and compiles the entire forest into **branch-free matrix multiplication** (Hummingbird-style `GEMM`):\n\n- **Exact $\\mathbb{Z}_2$ Tree Symmetry:** Evaluates every tree on $(+x)$ and $(-x)$ as $\\frac{1}{2}(T(x) - T(-x))$ and fits **ridge-damped linear regressions inside each leaf** so predictions extrapolate smoothly during volatility bursts.\n- **Zero `if/else` CPU Branch Mispredictions (`0.28 ms`):** Compiles `6` purged time-block bags $\\times$ `200` depth-3 trees (`8` leaves per tree) into packed float32/int32 comparison tensors evaluated in one SIMD sweep.\n- **Measurable Lift (Fitted on `2023-01-30` Alone, Read Once on `L26`):**\n  - Blending `0.75 * ref9 + 0.25 * tree_lin` ([Card 33 (`#ref-tree`)](part2_families_4_to_5_and_trees.md#ref-tree)) lifted `L26` `1s Sum4` from `+17.4664` ([Card 31 (`#ref9`)](part2_families_4_to_5_and_trees.md#ref9)) to **`+18.6489 BTC`** and doubled 25%-volume-capped Base profit (`+1.7149 -> +3.4223 BTC`; standalone `tree_lin` ranks `#1` across all 1-day models at **`+4.3560 BTC` `Cap25 Base`**!).\n  - Averaging all `9` smooth neural/DE/SSM families + `1` `tree_lin` family with **exact uniform `1/10` weights** (`Equal10`, [Card 34 (`#equal10`)](part3_autodrive_and_selectors.md#equal10)) lifted `+17.4664 -> +18.1077 BTC` (`+0.6413 BTC` lift) with **zero learned stacking weights** to overfit!\n\n### 2. Out-of-Fold (`OOF`) Teacher-Student Distillation (`42 MB -> 2.2 MB -> 30 KB`)\n\nEvaluating all 10 families (`54` smooth fold checkpoints + `1,200` trees) requires a `42 MB` bundle and `~1.95 ms` per CPU decision. Can a tiny pure-queue student model learn directly from `Equal10`'s **6-block purged out-of-fold (`OOF`) forecasts** on `2023-01-30`?\n\nYes — and crucially, **training a student on smooth teacher `OOF` forecasts works dramatically better than training that same student on raw 30-second market returns!** Raw 30-second returns are `~98%` unpredictable random shocks plus `~2%` structured queue signal; the 10-family teacher averages away most of the random noise first, handing the student a clean signal surface:\n\n- **`Autodrive Tier S` ([Card 38 (`#s`)](part3_autodrive_and_selectors.md#s)):** Compresses `42 MB` into a **`30 KB`** single linear dot product (`1,400x` smaller, `0.02 ms` full decision / `0.4 µs` kernel), **more than doubling** raw label-trained linear ridge on `L26` (`+3.58 -> +7.3430 BTC` `1s Sum4`)!\n- **`Autodrive Tier M` ([Card 37 (`#m`)](part3_autodrive_and_selectors.md#m)):** Pairs distilled Ridge + distilled $\\mathbb{Z}_2$ trees + causal `MOC` in **`2.2 MB`** (`0.67 ms` CPU, **zero neural networks**), scoring **`+17.9903 BTC` `L26 1s Sum4`** (`+2.83 BTC` above label-trained Ridge+Trees) and **`#2` overall `+3.9148 BTC` on `Cap25 Base`**!\n- **Homogeneous SwiGLU Neural Students (`tstuXL` [Card 40 (`#stu1`)](part3_autodrive_and_selectors.md#stu1) & `tstus4` [Card 41 (`#stu4`)](part3_autodrive_and_selectors.md#stu4)):** Compress the 10-family bank into `1.4 MB` (`0.45 ms`) and `2.6 MB` (`0.22 ms`), scoring `+22.6961` and `+23.2069 BTC` as non-promoted reporting rows when paired with the mandatory **`tstu:` Teacher-MOC calibration firewall** (reusing the teacher's `OOF` calibrator rather than re-fitting on student cross-predictions, which would leak second-order fold labels — see Chapter G3!).\n\n---\n\n## G2.4 Strictly Matured-Outcome Online Learning: The `31 s` `BookClock` Gate, 5-Copy Paper `FTL` & Predictable `BOAhedge`\n\nEvery engineer who builds a streaming controller eventually asks: *\"Can our system adapt during the live session if today's queue conditions are rougher or calmer than `2023-01-30`?\"*\n\nOnline adaptation succeeds **only** if it obeys two strict rules: (1) **never peek at an unmatured future window**, and (2) **adapt only low-dimensional scalar parameters or variance-penalized simplex weights** rather than hundreds of noisy linear coefficients!\n\n### 1. The `31-Second` Wire-Plus-Horizon Maturity Clock (`BookClock`)\n\nSuppose at `10:00:00.000 UTC` your model predicts a 30-second move after a `5 ms` or `50 ms` network wire delay. When do you legally know the true 30-second outcome of that prediction? **Not at `10:00:05`, and not at `10:00:29`!** Any update before $t_{\\text{recv}} + \\Delta_{\\text{wire}} + 30\\text{ s}$ peeks into the future. `BookClock` (`src/trading_olivie/autonomy/clock.py`) seals every pending observation inside a FIFO maturity queue until:\n\n$$t_{\\text{unlock}}(i) = \\max\\!\\big(t_i + 31.0\\text{ s},\\;\\; t_i + \\Delta_{\\text{wire}} + 30.0\\text{ s}\\big) \\le t_{\\text{now}}.$$\n\nCutting any input tape in half at `12:00 UTC` (`run_truncation_causality_check()` in Part IV) produces **exact `0.0` difference** across every pre-noon trade!\n\n### 2. Parallel 5-Copy Paper-Account Follow-The-Leader (`FTL` in `Autodrive Tier XL`)\n\nInstead of trying to optimize a non-differentiable fee hurdle via noisy gradient steps, **`Autodrive Tier XL` ([Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl))** runs **five parallel virtual \"paper\" accounts** per fee scenario alongside the live controller, spanning five fixed entry-hurdle caution shifts:\n\n$$\\Delta_{\\text{caution}} \\in \\{0.00,\\; +0.25,\\; +0.50,\\; +0.75,\\; +1.00\\}\\text{ bp}.$$\n\n- During the opening **`2 hours` (`7,200 s`)**, the live controller safely runs the middle copy (`+0.50 bp`).\n- Every **`30 minutes` (`1,800 s`)** thereafter, `FTL` inspects each virtual copy's **causally settled, fee-netted paper BTC equity**:\n  $$E_j(t) = c_j(t) - \\frac{q_j(t)}{m_t},$$\n  and hands live control to $\\arg\\max_j E_j(t)$! *(Why is there a **minus sign** in $-q_j(t)/m_t$? Under inverse BTC settlement in `shadow.py`, buying `+$100,000` at entry price $P_{\\text{buy}}$ immediately credits $+\\frac{100{,}000}{P_{\\text{buy}}}$ BTC to settled cash ledger $c_j$; closing that open `+$100,000` position later at current midpoint $m_t$ requires selling and subtracting $\\frac{100{,}000}{m_t}$ BTC — leaving net gain $\\frac{100\\text{k}}{P_{\\text{buy}}} - \\frac{100\\text{k}}{m_t} > 0$ whenever $m_t > P_{\\text{buy}}$!)* On clean trending days, copy `0` (`+0.00 bp`) captures full amplitude; on choppy whipsaw days, copy `4` (`+1.00 bp`) raises the shield — adding **`+1.2612 BTC`** over unsupervised `Tier L` to reach **`+21.6724 BTC` (`1s`) / `+20.2434 BTC` (`3s`)** on `L26` (fitted on `2023-01-30` alone).\n\n### 3. Wintenberger's Predictable Bernstein Online Aggregation (`BOAhedge` in `selection/online.py`)\n\nIn [Card 42 (`#selector-online`)](part3_autodrive_and_selectors.md#selector-online), offline screening on `2023-01-30` selects a **Model Confidence Set (`MCS`)** of diverse experts with Paired-Demeaned Empirical-Bayes prior weights $\\pi_{0,m}$. Online during each session, **`BOAhedge`** (`src/trading_olivie/selection/online.py:398-436`) updates simplex expert weights every `10 seconds` on `BookClock`-matured linearized regret losses $\\ell_{s,m} = \\langle f_{s,m} - \\bar{f}_s,\\, g_s\\rangle$ using **predictable pre-step learning rates** $\\eta_{s-1,m}$:\n\n$$C_{s,m} = C_{s-1,m} + \\tfrac{1}{2}\\Big(\\ell_{s,m}\\big(1 + \\eta_{s-1,m}\\ell_{s,m}\\big) + R_{s,m}\\,\\mathbb{I}\\big(\\eta_{s-1,m}\\ell_{s,m} > 0.5\\big)\\Big),$$\n\n$$v_{t,m} \\propto \\pi_{0,m}\\,\\eta_{t,m}\\,\\exp\\!\\big(-\\eta_{t,m} C_{t,m}\\big), \\qquad w_t = (1 - \\alpha_{\\text{share}})\\,v_t + \\alpha_{\\text{share}}\\,\\pi_0.$$\n\nHere $R_{s,m}$ is a doubling power-of-2 range envelope, $V_{s,m} = V_{s-1,m} + \\kappa_{\\text{ov}}\\ell_{s,m}^2$ accumulates overlap-adjusted squared loss, and $\\eta_{s,m} = \\min\\!\\big(1/R_{s,m},\\, \\sqrt{\\ln K / V_{s,m}}\\big)$ shrinks automatically whenever expert $m$ becomes volatile. Notice Wintenberger's **multiplicative $\\eta_{t,m}$ prefactor** in front of $\\exp(-\\eta_{t,m} C_{t,m})$ (damping erratic experts whose $\\eta_{t,m}$ collapsed) and the prior floor $\\alpha_{\\text{share}}\\pi_0$. Paired with tail-preserving `MOC`, `Selector v2 Online` reached **`+21.3376 BTC` (`1s Sum4`)** on `L26`, outperforming the 9-family reference across **all 4 stress scenarios** (`17/26` winning days, paired `t = 2.83`, **White Reality Check** `p = 0.0812` — a stationary-bootstrap multiple-testing p-value that penalizes searching across candidate models).\n\n---\n\n## G2.5 Non-Crossing 64-Quantile RL + Joseph Kalman Filtering & `3.7 µs` C++20/ONNX Compilation\n\nTwo final algorithmic advances power `tradingOlivie`'s multi-day execution controllers and ultra-low-latency runtime:\n\n### 1. Offline Distributional & Two-Stage Recourse RL (`iql` & `scpi`, Multi-Day Pre-Cutoff `<= 2023-01-30`)\n\nStandard `Q-learning` fails on historical waiting-line logs because $\\max_a Q(s', a)$ queries actions never tested in historical data (hallucinating fake edges) and predicts only a mean return (ignoring crash risk). Cards [27 (`#iql`)](part2_families_4_to_5_and_trees.md#iql) and [28 (`#scpi`)](part2_families_4_to_5_and_trees.md#scpi) combine three numerically rock-solid primitives:\n\n- **24-DoF Joseph-Form Kalman State Filter:** Updates latent position-velocity-acceleration belief covariance via the symmetric sum-of-quadratics formula $P^+ = (I - K H) P^- (I - K H)^\\top + K R K^\\top$, preventing `float32` round-off from ever producing negative variances over millions of sub-second packets.\n- **Strictly Non-Crossing 64-Quantile Critic (`_MonotoneQuantileHead`):** Parameterizes the 64 return quantiles $\\tau_1 < \\dots < \\tau_{64}$ via cumulative positive `softplus` gaps $\\hat{q}_{k+1}(s,a) = \\hat{q}_k(s,a) + \\operatorname{softplus}(\\Delta_k(s,a))$, making quantile crossing ($\\hat{q}_{0.40} > \\hat{q}_{0.45}$) algebraically impossible!\n- **Two-Stage `1.05 s` Stochastic Recourse + Mahalanobis Support Gate (`SCPI-QR-V2`):** Instead of gambling the entire target size at $t = 0$, enters a cautious `75%–85%` probe at Stage 0, observes real post-fill queue refill `1.05 s` later at Stage 1, and executes a continuation/abort recourse step *only* inside the Mahalanobis ellipsoid of historical state-action support (falling back to Bellman `DP` outside support) — earning **`#1` Group-4 `Vault-1 D12 Base` (`+23.4447 BTC`)** and **`+2.7345 BTC` in 26-session `Combined Stress`**.\n\n### 2. Zero-Pickle ONNX Opset-17 & C++20 `3.7 µs` Runtime ([Card 30 (`#runtime`)](part2_families_4_to_5_and_trees.md#runtime))\n\nOn a moving priority queue, **compute latency is indistinguishable from extra network wire delay**: if a Python wrapper takes `92.91 ms` (including PyTorch dispatch and garbage-collection pauses) before emitting an order, the queue has already moved! `onnx_exporter.py` compiles **all 34 registered model families** into zero-pickle `Safetensors` + **ONNX Opset-17** graphs and native **C++20** kernels (`3.719 µs`/event batched ONNX, `0.792 µs` p50 native C++20 flow/recourse kernels). At zero simulated compute delay, C++20 and Python produce identical SHA-256 fill ledgers (`0` divergences across `170,265` wakes); under realistic 3-clock hardware timing, cutting compute delay to `25 µs` lifts 26-session `adaptive_5m` Base profit from `+8.6353 BTC` to **`+11.5181 BTC` (`+2.88 BTC` recovered purely from systems engineering!)**.\n\n---\n\n## G2.6 Comparison Table: Six Algorithmic Mechanisms That Earned Real Lift\n\n| # | Neural / Algorithmic Mechanism | Core Design Principle | Why It Worked in Closed-Loop Replay | Flagship Model Card |\n| :---: | :--- | :--- | :--- | :--- |\n| **1** | **Zero-Gate `FiLM` Modulation** | Even $\\gamma(m_{\\text{even}}) \\odot f_{\\text{DE}} + \\text{odd }\\beta\\,\\|x\\|_{\\text{rms}}$, $\\alpha_0 = 0$ | Starts as exact pure-queue physics; preserves $\\mathbb{Z}_2$ parity & masks sub-second noise | [Card 13 (`#n6-dv`)](part1_families_1_to_3.md#n6-dv) (`+21.21 BTC` `L26` `1s`, 1-day fit) |\n| **2** | **Queue-Queried Cross-Attention** | Live normalized queue = Query $Q$; 6 topic tokens = $K, V$ | Filters out false-alarm chatter unless physical queue state matches the news topic | [Card 22 (`#resattn-multi-dv`)](part2_families_4_to_5_and_trees.md#resattn-multi-dv) (`#1` Fixed `HF2 +5.22 BTC`, multi-day) |\n| **3** | **Orthogonal Smooth + $\\mathbb{Z}_2$ `GEMM` Trees** | `9` smooth neural/DE families + `1` branch-free odd linear-leaf forest | Cuts cross-family tail error correlation without fitting noisy stacking weights | [Card 33 (`#ref-tree`)](part2_families_4_to_5_and_trees.md#ref-tree) & [Card 34 (`#equal10`)](part3_autodrive_and_selectors.md#equal10) (`+0.64 BTC` lift) |\n| **4** | **OOF Teacher-Student Distillation** | Train compact student on 6-fold purged `Equal10` `OOF` targets + `tstu:` firewall | Teacher averages out `98%` label noise; shrinks `42 MB` into `2.2 MB` (`M`) or `30 KB` (`S`) | [Card 37 (`#m`)](part3_autodrive_and_selectors.md#m) (`#2` `Cap25 +3.91 BTC`) & [Card 38 (`#s`)](part3_autodrive_and_selectors.md#s) |\n| **5** | **`31 s` `BookClock` + `FTL` / `BOAhedge`** | Matured-outcome FIFO lock + 5-copy paper equity `FTL` or predictable `BOAhedge` | Adapts caution hurdles & expert weights intraday with zero future lookahead | [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl) (`+21.67 BTC`) & [Card 42 (`#selector-online`)](part3_autodrive_and_selectors.md#selector-online) (`+21.34 BTC`) |\n| **6** | **64-Quantile RL + Joseph KF + C++20** | Non-crossing `softplus` quantiles + `1.05 s` recourse + `3.7 µs` ONNX / `0.79 µs` C++20 | Eliminates negative covariance drift, quantile crossing, out-of-support RL & GC lag | [Card 28 (`#scpi`)](part2_families_4_to_5_and_trees.md#scpi) & [Card 30 (`#runtime`)](part2_families_4_to_5_and_trees.md#runtime) |\n\n---\n\n### Check Your Understanding — Student Q&A\n\n**Q1: Why does `Zero-Gate FiLM` initialize $\\alpha_s = \\alpha_r = 0$ instead of initializing $\\alpha = 1$ or concatenating `[x_queue, z_t]` at the input layer?**\n\n**A1:** On a single 24-hour training tape (`2023-01-30`), relevant market-moving headlines occur on only a tiny fraction of minutes, whereas sub-second queue events arrive tens of thousands of times. Concatenating `96` text channels at the input layer (or setting $\\alpha = 1$ at epoch 0) injects random initial text projections into *every* timestamp's prediction, forcing limited 1-day gradients to spend capacity canceling text noise! Starting at $\\alpha_s = \\alpha_r = 0$ ($\\tanh(0) = 0$) enforces exact pure-queue performance at epoch 0 and opens text modulation strictly when cross-block gradients justify it.\n\n**Q2: How can a `30 KB` linear student (`Autodrive Tier S`, `+7.3430 BTC` on `L26`) earn more than double the profit of the exact same `30 KB` linear architecture trained directly on `2023-01-30` market return labels (`+3.58 BTC`)?**\n\n**A2:** A single 30-second realized price return $r_i = \\mu(x_i) + \\varepsilon_i$ is dominated by huge unpredictable post-decision arrival shocks $\\varepsilon_i$ (macro trades, random cancellations). When a linear ridge model fits $r_i$ directly on one day, high-leverage noisy rows pull its linear hyperplane off-axis. When `Equal10` (`9` smooth nonlinear/PDE families + `1` bagged tree family) predicts out-of-fold targets $\\hat{\\mu}_{\\text{OOF}}(x_i)$ first, it filters out most of $\\varepsilon_i$ — letting the `30 KB` linear student align its single hyperplane cleanly with the true expected-edge gradient!\n\n**Q3: Why must `BookClock` wait at least `31.0 seconds` (`>= wire_delay + 30.0 s`) before feeding an observation into `MOC`, `FTL` paper scoring, or `BOAhedge`?**\n\n**A3:** Because our models predict cumulative `30.0-second` post-execution price movement (`e30s`), and an order dispatched at local receipt time $t_{\\text{recv}}$ first travels across the wire for $\\Delta_{\\text{wire}} \\in \\{5\\text{ ms}, 50\\text{ ms}\\}$ before matching! If an online learner updated at $t_{\\text{recv}} + 5\\text{ s}$ using $r_{t \\to t+30\\text{s}}$, it would literally read `25 seconds` into the future — creating spectacular fake backtest numbers that evaporate in live production and immediately fail a `12:00 UTC` tape-truncation causality check.\n\n**Q4: In `Zero-Gate FiLM` (`lob_de_news_fusion.py`), why must multiplicative gain $\\gamma(m_{t,\\text{even}})$ take strictly $\\mathbb{Z}_2$-even text channels with sub-second horizon masks $\\mathbf{h}_s \\in \\{0.0, 0.72, 1.00\\}$, AND why doesn't $\\alpha_s = 0$ get stuck in a dead `0 * 0` zero-gradient saddle point?**\n\n**A4:** First, the pure-queue backbone $f_{\\text{DE}}(x_t)$ is $\\mathbb{Z}_2$-odd ($f_{\\text{DE}}(-x) = -f_{\\text{DE}}(x)$). By basic parity multiplication, `odd * even = odd` whereas `odd * odd = even`! Feeding signed odd text into $\\gamma(\\cdot)$ would create an even term that refuses to flip sign when Buy and Sell queues mirror, breaking parity; restricting $\\gamma(\\cdot)$ to unsigned $\\mathbb{Z}_2$-even text intensity keeps the product strictly odd, while zeroing sub-second mask slots ($\\mathbf{h}_s = 0$ on touch edges) protects millisecond execution from slow headline jitter. Second, $\\tanh(\\alpha)$ has slope $\\operatorname{sech}^2(0) = 1$ at $\\alpha = 0$: because the inner weight matrix $W_\\gamma \\sim \\mathcal{N}(0, 0.02^2)$ is initialized small and **non-zero**, $\\gamma(m_{t,\\text{even}}) \\neq 0$ whenever news arrives, so $\\left.\\partial\\mathcal{L}/\\partial\\alpha_s\\right|_0 = (\\partial\\mathcal{L}/\\partial\\hat{y}) \\odot f_{\\text{DE}}(x_t) \\odot \\mathbf{h}_s \\odot \\gamma(m_{t,\\text{even}}) \\neq 0$ flows cleanly on batch 1!\n\n**Q5: Why does Wintenberger's `BOAhedge` (`src/trading_olivie/selection/online.py`) include a second-order squared-loss penalty, predictable $\\eta_{s-1,m}$, and a multiplicative $\\eta_{t,m}$ prefactor $\\pi_{0,m}\\,\\eta_{t,m}\\exp(-\\eta_{t,m} C_{t,m})$ instead of textbook Hedge $\\pi_{0,m}\\exp(-\\eta \\sum_s \\ell_{s,m})$?**\n\n**A5:** Textbook Hedge uses a single fixed learning rate $\\eta$ across all experts: if $\\eta$ is too large, one volatile expert's lucky morning spike hijacks the simplex; if $\\eta$ is too small, adaptation crawls, and tuning $\\eta$ after seeing the day's range leaks future scale! `BOAhedge` gives each expert $m$ its own **predictable** step size $\\eta_{s-1,m} = \\min(1/R_{s-1,m},\\, \\sqrt{\\ln K / V_{s-1,m}})$ computed strictly before loss $\\ell_{s,m}$ is scored, adds the Bernstein variance penalty $\\frac{1}{2}\\eta_{s-1,m}\\ell_{s,m}^2$ inside $C_{t,m}$, and multiplies the exponential weight by $\\eta_{t,m}$ itself — automatically shrinking weight on erratic, high-variance experts even when their cumulative mean regret briefly ties a calm, low-variance expert!\n\n> **Next in the Narrative Arc → [Chapter G3 — What Didn't Work: 8 Tempting Ideas That Failed Rigorous Testing](general_ch3_what_did_not_work.md#chapter-g3-what-did-not-work):** Before we rank the library's Top 10 winners, we inspect the equally important flip side of scientific engineering — eight plausible, textbook-endorsed AI ideas that looked great on paper or offline proxy metrics yet failed closed-loop testing."
    },
    {
      "id": "chapter-g3-what-did-not-work",
      "chapter_code": "G3",
      "short_toc_label": "What Didn't Work",
      "title": "Chapter G3 — What Didn't Work: 8 Tempting Ideas That Failed Rigorous Testing",
      "aliases": [
        "what-failed",
        "what-didnt-work",
        "what-did-not-work",
        "chapter-g3",
        "g3"
      ],
      "diagram_svg": "./static/book_cards/general-what-failed.svg",
      "diagram_title": "What Did Not Work and Why: Eight Tempting Ideas That Failed Rigorous Testing",
      "diagram_desc": "Diagnostic two-by-four matrix of Google Red and Amber post-mortem cards detailing eight failed or unpromoted hypotheses, real benchmark impacts, and Green/Navy surviving fixes.",
      "markdown": "# Chapter G3 — What Didn't Work: 8 Tempting Ideas That Failed Rigorous Testing\n\n> **Why Negative Results Are Half the Science.** Most AI benchmarks publish only the winners, leaving readers to stumble into the exact same traps all over again. Across `tradingOlivie`'s research campaigns, dozens of plausible, mathematically sophisticated ideas were built, unit-tested, and evaluated under identical closed-loop rules — and **failed**. Here are the **eight most tempting dead ends**, with exact numbers from our recorded ledgers and the concrete mathematical reason each one broke.\n\n![What Did Not Work and Why](./static/book_cards/general-what-failed.svg)\n\n---\n\n## G3.1 Unconstrained `MLP`s with Additive Biases & Raw Dollar Prices\n\n**Why it sounded smart:** Deep Multi-Layer Perceptrons (`MLP`s) with `ReLU`, `tanh`, or `LayerNorm` and standard $(x - \\mu)/\\sigma$ standardization dominate generic tabular and vision benchmarks. Why not feed raw dollar prices (`$23,000`), dollar spreads (`$0.50`), and 10-rung queue depths straight into an unconstrained `MLP`?\n\n**How it failed:** Standard unconstrained networks broke in **three independent places** when trained on a single 24-hour recording (`2023-01-30`):\n\n1. **Memorized Drift via Additive Biases ($b \\neq 0$):** Because prices happened to drift net downward over `2023-01-30`, unconstrained intercepts $b$ learned $f(0) < 0$ — continuously pushing the controller short even during completely balanced, silent waiting lines ($x = 0$) months later!\n2. **Nominal Price Non-Stationarity:** A feature measuring raw dollar spread or price level near `$23,000` sits `4x` off-scale when the asset trades near `$95,000`.\n3. **Tail Saturation Blindness:** Smooth saturating activations ($\\tanh(W x + b)$) squash a $10\\sigma$ liquidity sweep onto the exact same `±1.0` ceiling as a mild $3\\sigma$ wiggle, erasing magnitude differentiation right when high **service fees** (`1.75` to `5.00` **basis points**, where $1\\text{ bp} = 0.01\\% = 10^{-4}$ of price) require large true edges.\n\n**What worked instead:** Enforcing exact **Euler degree-1 scale homogeneity** ($f(\\alpha x) = \\alpha f(x)$ with `zero_mu=True` RMS normalization) and **$\\mathbb{Z}_2$ buy/sell mirror parity** ($f(-x) = -f(x)$ via `project_z2_v3_pair`), which lifted single-venue 4-scenario stress total (`Sum4`) on `2023-02-01` from `+1.2440 BTC` ([Card 02 (`#rung1`)](part1_families_1_to_3.md#rung1)) to **`+1.8617 BTC`** ([Card 01 (`#book-homog`)](part1_families_1_to_3.md#book-homog)).\n\n---\n\n## G3.2 Fast Intraday Online Linear Weight Updates ([Card 46 (`#fam03q`)](part3_autodrive_and_selectors.md#fam03q))\n\n**Why it sounded smart:** Keep `Autodrive Tier L`'s frozen 10-family perception + monotone `MOC` baseline intact, and attach a lightweight $D$-dimensional **Bayesian Recursive Least Squares (`RLS` / Kalman) linear readout** $\\theta_t^\\top x_t$ that updates every `10 seconds` on strictly matured (`>= 31 s` `BookClock`) 30-second forecast residuals. Surely adapting feature weights to today's live market beats keeping perception frozen!\n\n**How it failed (Fitted on `2023-01-30` Alone; Read Once on `L26`):**\n\n- **Failure Stage 1 — Overlapping-Horizon Overconfidence (`+17.48 BTC` vs `+20.4112 BTC` `Tier L`, `-2.93 BTC` loss):** During a fast arrival burst, `20` to `34` decision packets fire within a single 30-second window and experience the **exact same 30-second price shock**. Naive `RLS` treated all 30 packets as independent coin flips, making its posterior precision matrix **`3.4x` to `4.1x` overconfident** and chasing random 30-second noise (`-4.19 BTC` below `Tier XL` `+21.6724 BTC`)!\n- **Failure Stage 2 — The Full-Inventory Burst Paradox (`+20.7623 BTC` tempered vs `+21.6724 BTC` `Tier XL`, `-0.9101 BTC` behind `XL`):** Even after repairing covariance inflation with a 5-minute sandwich `overlap_factor` — which boosted offline *all-rows* open-loop skill by **`+16%`** — closed-loop profit barely budged past `Tier L` (`+0.3511 BTC`, paired `p = 0.52` noise) and still trailed `Tier XL` by `-0.9101 BTC`! Why? Because row 1 of a burst immediately fills the controller's `±$1,000,000` inventory cap; rows `2..30` cannot buy a single extra dollar! On actionable **first-entry rows**, `fam03q`'s 31-second-lagged linear weights had **`-6%` skill**.\n\n**What worked instead:** Keep multidimensional perception weights **frozen**, calibrate outputs with a low-variance 1D monotone curve (`MOC`), and adapt caution hurdles via closed-loop paper equity (`5-Copy FTL` in [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl)).\n\n---\n\n## G3.3 Multi-Head Distributional Neural Stackers Fitted on 1 Day ([Card 47 (`#probnet`)](part3_autodrive_and_selectors.md#probnet))\n\n**Why it sounded smart:** Uniform `1/10` averaging (`Equal10`) predicts only a point mean. Why not stack a `2 x 32` `SiLU` residual neural network (`3,720` parameters per fold, zero-initialized output layer) with **three distributional heads** — heteroscedastic Gaussian `beta`-NLL, `5` non-crossing `softplus` quantiles (`q10..q90`), and `4` fee-exceedance binary cross-entropy (`BCE`) classifiers (`ProbNet M`, `mix:M@mu`) — or wider 16-quantile / Student-style mixture variants (`ProbNet L`, `ProbNet XL`)? On `2023-01-30` purged validation, average **Brier probability skill** (*the squared-error accuracy improvement of predicted probabilities relative to a constant base-rate guess*) reached a clean `+0.040`!\n\n**How it failed (Fitted on `2023-01-30` Alone; Read Once on `L26`):** **`ProbNet M` plunged `-10.97 BTC`** relative to uniform `Tier L` — dropping from **`+20.4112 BTC` down to `+9.4452 BTC`** (`Base` fell `+10.5373 -> +4.1280 BTC`), while wider `ProbNet L` (`-5.29 BTC`) and `ProbNet XL` (`-0.65 BTC`) turned **net negative**!\n\n**Root mathematical cause — Tail Starvation & Winsorization Scrambling:** One 24-hour tape contains only `~3,000` non-overlapping 30-second episodes — leaving only **`~150` independent events in the top `5%` tail** where high-conviction trades actually clear service fees! Fitting `3,720` nonlinear weights across `0.95`-correlated family inputs on `150` tail clusters memorized accidental day-one coincidences. Worse, `±8` Median Absolute Deviation (`MAD`, robust dispersion scale) input clipping squashed $8\\sigma$ and $15\\sigma$ breakouts onto the same ceiling, scrambling **top-5% tail rank** (`+1.99 bp` realized edge vs `+2.26 bp` for simple `Equal10` across `19` of `26` sessions).\n\n---\n\n## G3.4 Hard `84%` Confidence / Probability Gates ([Card 48 (`#probgate`)](part3_autodrive_and_selectors.md#probgate))\n\n**Why it sounded smart:** Almost every safety-minded engineer proposes the same rule: *\"Don't trade whenever expected profit barely beats the service fee — demand at least `84%` posterior confidence that bin $k$'s true mean edge exceeds cost $c$!\"* Using 30-second cluster variance plus a 6-segment intraday drift term $\\widehat{\\text{SE}}_k(t)$, [Card 48 (`#probgate`)](part3_autodrive_and_selectors.md#probgate) required $\\Phi((\\hat{\\mu}_k - c)/\\widehat{\\text{SE}}_k) \\ge 0.8413$. Since $\\Phi^{-1}(0.8413) = 1.0$, this is an exact **$1\\sigma$ Lower Confidence Bound (`LCB`)**: $\\hat{\\mu}_k - 1.0\\,\\widehat{\\text{SE}}_k \\ge c$.\n\n**How it failed (Fitted on `2023-01-30` Alone; Read Once on `L26`):** While `Combined Stress` nudged up by `+0.71 BTC` (`+1.5065 -> +2.2133 BTC`), overall `L26` `1s Sum4` lost **`-6.5203 BTC`** — falling from **`+20.4112 BTC` (`Tier L`) to `+13.8909 BTC`** (`90% CI [-12.4 .. -1.0] BTC`), slashing low-fee `Base` by **`-4.10 BTC`** (`+10.5373 -> +6.4377 BTC`) and cutting active participation in half (`53.8% -> 26.7%`)!\n\n**Root mathematical cause:** Pessimistic `LCB` bounds are optimal when picking **one irreversible bridge design** where a single mistake is fatal. Our controller makes **`~100,000` bounded-inventory (`±$1,000,000`) decisions** across 26 sessions! By the law of large numbers, individual trade estimation noise averages out across thousands of independent episodes; a risk-neutral repeat player maximizes cumulative BTC by acting whenever **expected net edge exceeds cost ($p^* > 50\\%$, $z = 0$)**. Subtracting $1.0\\,\\widehat{\\text{SE}}_k$ on every tick starved thousands of bread-and-butter `+0.8` to `+1.5 bp` winners.\n\n---\n\n## G3.5 Per-Decision High-Fee Calibration & Tick-by-Tick Switching Whipsaw ([Card 49 (`#t2`)](part3_autodrive_and_selectors.md#t2))\n\n**Why it sounded smart:** In `Tier XL`, `MOC` weights each matured observation by dollar activity — so a frantic 20-second burst of 30 events carries `~30x` the weight of a quiet single-packet trade. What if, on high-fee scenarios (`Fees1` and `Combined`, `1.75 bp` fee), we **deduplicate contiguous bursts (`T2+XL`)** so every episode gets `1` equal vote, or switch fee maps dynamically on a per-decision basis? On the early **2-day check** (`2023-01-30` + `2023-02-01`), `T2+XL` jumped **`+1.03 BTC` ahead of `Tier XL`** (`2023-02-01 Sum4`: `+2.9741` vs `+2.3631 BTC`)!\n\n**How it failed (Read Once on `L26`):** What looked like a `+1.03 BTC` breakthrough on two days turned into a **`-4.5372 BTC` loss on `L26`** (`+17.1352` vs `+21.6724 BTC` `XL`, `90% CI [-9.15 .. -0.36] BTC`), destroying **`77%` of high-fee profit** (`HF2` plunged from `+5.8857` down to `+1.3484 BTC`)! Likewise, reactive tick-by-tick threshold switching across fee boundaries suffered boundary whipsaw compared to `Tier XL`'s calm 30-minute `FTL` handoffs.\n\n**Root mathematical cause:** Clearing a `3.50+ bp` round-trip high-fee toll is physically impossible during calm 1-packet trickles — genuine `> 4 bp` 30-second moves **only happen inside high-volume bursts**! Stripping burst dollar weight down to `1` equal vote flooded upper calibration bins with quiet-market false alarms, pulling calibrated upper bins *below* the `3.65 bp` entry hurdle and muting real breakouts for two years. *(Bonus architectural mismatch lesson from [Card 50 (`#fusion`)](part3_autodrive_and_selectors.md#fusion): naively blending 1-day `Equal10` and multi-day `M0` also lost to **both** parents at `+19.3434 BTC` because `MOC` tail clamps and continuous-time Hamilton–Jacobi–Bellman `HJB` vs discrete step-by-step Bellman Quasi-Variational Inequality `QVI` comfort bands cannot be spliced together blindly!)*\n\n---\n\n## G3.6 Extra Inner-Loop Complexity, Dynamic Hurdle Traps & Second-Order Distillation Leakage ([Cards 40–41, 44–45](part3_autodrive_and_selectors.md#v43a))\n\nDuring `v40`–`v43`, three subtle inner-loop lessons separated rigorous governance from backtest overfitting:\n\n### 1. Pre-Registered Honest Exits (`V43-A` & `V43-P`)\n\n- **`V43-A` ([Card 44 (`#v43a`)](part3_autodrive_and_selectors.md#v43a)):** Replaced `Equal10`'s `1/10` mean with a **3-step Iteratively Reweighted Least Squares (`IRLS`) Huber M-estimator** (`delta = 1.345`) to clamp `±17,000 bp` holiday single-family spikes. Read once on `L26`, it ended in an **exact statistical tie** (`+21.6272` vs `+21.6724 BTC` `XL`, `-0.0453 BTC`, **White Reality Check** `p = 1.0000` — a bootstrap multiple-testing p-value equal to `1.0` after accounting for candidate search!): downstream 25-bin `MOC` *already* clamped extreme blend spikes, while row-wise `MAD` occasionally downweighted `tree_lin` simply for being the lone bounded tree voice (`1 vs 9` smooth models).\n- **`V43-P` ([Card 45 (`#v43p`)](part3_autodrive_and_selectors.md#v43p)):** Wrapped `Tier XL` in a **Lagrange Dual-Price Participation Pacer (`H1a`)** raising an integral entry hurdle $\\lambda_t \\in [0, 4.0\\text{ bp}]$ whenever rolling 60-second market volume share exceeded `20%`. Uncapped diff was exact `0.000000 BTC`, yet **`Cap25 Base` dropped `-1.2179 BTC` (`+2.7112 -> +1.4933 BTC`, `p = 0.0312`)**!\n\n### 2. Unifying Law: When Dynamic Entry Hurdles $+\\Delta_t \\ge 0$ Help vs. Starve Control\n\nNotice that `FTL` (`+1.26 BTC`, [Card 35](part3_autodrive_and_selectors.md#xl)), `shadow_lowcharge` ([Card 39](part3_autodrive_and_selectors.md#lowcharge)), `V43-P` (`-1.22 BTC` on `Cap25`), and `84% ProbGate` (`-6.52 BTC`, [Card 48](part3_autodrive_and_selectors.md#probgate)) **all add a nonnegative shift $+\\Delta_t \\ge 0$ to the positive entry hurdle** — yet two helped or held level while two destroyed value! Three physical criteria explain why:\n\n1. **Zero Benign-Regime Bias ($\\Delta_t \\to 0$ on clean setups):** `FTL` freely selects copy `0` (`+0.00 bp`) on clean trending sessions and `shadow_lowcharge` ($\\frac{1}{2}\\sigma_{\\text{fam}}(t)$) vanishes whenever the 10 families agree, whereas `84% ProbGate` ($+1.0\\,\\widehat{\\text{SE}}_k$) imposes a permanent $1\\sigma$ penalty against the risk-neutral $z^* = 0$ optimum.\n2. **Timescale Separation from `5–20 s` Alpha Bursts:** `shadow_lowcharge` acts *instantaneously* (`0 s` lag) and `FTL` switches on slow `30-minute` windows (`>> 20 s`), whereas `V43-P`'s integral state $\\lambda_t$ integrates on the *exact same* `10–60 s` timescale as a burst — staying near zero before the burst, winding up mid-burst, and blocking follow-on breakout waves!\n3. **Closed-Loop Fee-Settled Feedback:** `FTL` judges candidate hurdles directly on **fee-netted paper BTC equity**, not open-loop variance or volume surrogates.\n\n### 3. Second-Order Cross-Fitting Calibration Leakage in Distillation (`stu:` vs `tstu:`)\n\nIn [Cards 40–41 (`#stu1`, `#stu4`)](part3_autodrive_and_selectors.md#stu1), student neural networks never touched raw `2023-01-30` return labels — they trained strictly on 6-fold out-of-fold (`OOF`) teacher predictions $T^{(-k)}(x_i)$. Yet when an early prototype (`stu:`) re-fitted a linear calibration slope on 6-fold cross-fitted student predictions $S^{(-m)}(x_i)$, fit-day profit jumped by a **phantom `+8.24 BTC`** via `20%–30%` over-steep slopes! Why? Follow the **two-hop leakage loop**: teacher fold $T^{(-k)}$ (evaluated on block $k \\neq m$) had **trained directly on block $m$'s true labels**; student fold $S^{(-m)}$, trained to imitate $T^{(-k)}$ on block $k$, memorized echoes of block $m$'s realized noise and reflected them right back onto block $m$! Freezing and reusing the teacher's first-order `MOC` calibrator (`tstu:` firewall) severs the second-order loop completely.\n\n---\n\n## G3.7 Naive Text Concatenation & Un-Lagged Macro Releases (`T-2` Rule & `receipt_utc <= exchange_asof_utc`)\n\n**Why it sounded smart:** Join public macroeconomic tables (`CPI` inflation, employment, industrial output) and global news headlines onto order-book timestamps by matching calendar dates or article publish timestamps, then concatenate all `96` text channels onto the queue vector.\n\n**Two hidden failure traps uncovered by causal audits:**\n\n1. **Calendar Reference Period vs Public Release Date (`T-2` Month Rule):** Official government tables label January's inflation report `\"2023-01\"` — even though the statistical agency did not publish that number until **mid-February**! Joining monthly macro indicators without a **`T-2` month safety lag** (or exact archival release timestamp) leaks weeks of future economic reality into historical replays.\n2. **Editorial Timestamp vs Wire-Receipt Timestamp (`receipt_utc <= exchange_asof_utc`):** A news wire item carrying a rounded `14:00:00` publisher timestamp often arrives over TCP `200 ms` to `2.0 s` later — *after* co-located servers have already swept the waiting line! Enforcing `receipt_utc <= exchange_asof_utc` plus Zero-Gate `FiLM` ([Card 12 (`#n6-sv`)](part1_families_1_to_3.md#n6-sv)) and paired counterfactual placebo checks (`NEWS_VALUE_DECISION_MEMO.md`) stripped away every millisecond of timestamp illusion.\n\n---\n\n## G3.8 Ignoring Physical Marketplace Grid Shifts (`$0.50 -> $0.10` in August 2024)\n\n**What happened in the physical marketplace:** On our `2023-01-30` training day (asset price `~$23,000`), Queue A (`BitMEX XBTUSD`) enforced a minimum discrete price grid step of **`$0.50`** (`~0.22 bp`). Because `$0.50` was relatively wide, millions of dollars of waiting buy and sell offers piled densely onto the front `1` to `3` price rungs — a **`tick-bound`** queue (*where the empty gap between best buy and best sell is pinned at a single `$0.50` minimum grid step*).\n\nOn **`2024-08-01`**, the exchange narrowed its minimum price grid step **5x (`$0.50 -> $0.10`)**; by early 2025 (asset price `~$95,000`), a single `$0.10` rung equaled **`~0.01 bp`** — a **`20x` finer relative grid**! Waiting liquidity fractured across dozens of thin micro-rungs, so the \"top 10 rungs\" suddenly covered only `$1.00` of price depth instead of `$5.00`.\n\n**Result on 9 Blind 2025 Sessions:** Evaluated once with zero re-tuning, frozen 2023-fitted `Autodrive Tier XL` read **`-1.140 BTC` `Sum4`** (`6/9` losing sessions, Wilcoxon `p = 0.164` — **no evidence of an edge** in the `$0.10` micro-grid market). Scalar output calibration (`MOC`) and hurdle shifts (`FTL`) can rescale a model's output curve, yet cannot repair raw depth-10 input features whose physical spatial span shrank `20x`!\n\n---\n\n## G3.9 The 5 Golden Rules Before Trying a New Idea\n\n> [!IMPORTANT]\n> **Pin This Checklist Above Every Quantitative ML Experiment:**\n> 1. **Count Independent Tail Episodes, Not Raw Rows:** One day of `80,000` sub-second packets has only `~3,000` non-overlapping `30 s` windows and `~150` top-`5%` tail events — never fit thousands of unconstrained stacking weights on `150` collinear clusters ([`#probnet`](part3_autodrive_and_selectors.md#probnet)).\n> 2. **Score Actionable First-Entry Rows, Not Maxed-Out Bursts:** An online filter that improves `all-row MSE` by `+16%` inside already-full `±$1,000,000` inventory bursts adds zero live BTC if its first-entry skill is negative ([`#fam03q`](part3_autodrive_and_selectors.md#fam03q)).\n> 3. **Discount Burst Overlap in `SE`, Keep Activity Weight in the Mean:** Divide burst sample counts by `~4x` when computing confidence intervals, *never* when estimating high-fee calibration means where burst volume is the physical signal ([`#t2`](part3_autodrive_and_selectors.md#t2)).\n> 4. **Audit Clocks & Second-Order Fold Loops:** Enforce `receipt_utc <= exchange_asof_utc`, `T-2` macro release lags, `>= 31 s` `BookClock` maturity, and `tstu:` teacher-calibrator firewalls (`0.0` pre-cut diff on 12:00 UTC tape truncation).\n> 5. **Write Pre-Registered Gates Before Computing Test Numbers — and Respect Ties:** When a clever inner loop ties the incumbent (`White RC p = 1.0000`, [`#v43a`](part3_autodrive_and_selectors.md#v43a)) or lags bursts ([`#v43p`](part3_autodrive_and_selectors.md#v43p)), keeping the simpler model is a scientific win, not a failure!\n\n| Failed / Unpromoted Idea | Card | Benchmark Outcome (`Read Once on L26`) | Root Failure Bottleneck |\n| :--- | :---: | :--- | :--- |\n| **1. Biased Raw-Price `MLP`s** | [Card 01 (`#book-homog`)](part1_families_1_to_3.md#book-homog) *(fix)* | Non-homog `Rung 1` trailed `book-homog` (`+1.24` vs `+1.86 BTC` on `02-01`) | Nonzero bias $b \\neq 0$ ghost drift + $\\tanh$ clipping on $10\\sigma$ spikes |\n| **2. Fast Online Linear `RLS`** | [Card 46 (`#fam03q`)](part3_autodrive_and_selectors.md#fam03q) | Untempered `+17.48 BTC`; tempered `+20.76 BTC` (`-0.91` vs `XL`, `p=0.52` vs `L`) | `4.1x` 30 s burst overlap + `-6%` skill on actionable first-entry rows |\n| **3. 1-Day Neural `ProbNet M`** | [Card 47 (`#probnet`)](part3_autodrive_and_selectors.md#probnet) | `+9.4452 BTC` vs `+20.4112 BTC` `Tier L` (**`-10.97 BTC`**; `L/XL` negative) | `3,720` weights on `~150` tail clusters + `±8 MAD` tail-rank scrambling |\n| **4. Hard `84%` Confidence Gate** | [Card 48 (`#probgate`)](part3_autodrive_and_selectors.md#probgate) | `+13.8909 BTC` vs `+20.4112 BTC` `Tier L` (**`-6.5203 BTC`**, Base `-4.10 BTC`) | $1\\sigma$ `LCB` (`z = 1`) starves positive-EV medium-edge repeated bets |\n| **5. Burst-Deduplicated High-Fee `T2`** | [Card 49 (`#t2`)](part3_autodrive_and_selectors.md#t2) | `+2.97` on `02-01` -> **`+17.1352 BTC`** on `L26` (**`-4.54 BTC`**, `HF2 -77%`) | 2-day mirage; 1-vote burst stripping pulls upper bins below `3.65 bp` fee |\n| **6. `IRLS` Huber & Dual Pacer** | [Cards 44–45 (`#v43a`, `#v43p`)](part3_autodrive_and_selectors.md#v43a) | `v43a`: `+21.6272` (`p=1.00` tie); `v43p`: `Cap25` `+1.49` (`-1.22 BTC`) | Redundant with `MOC` (`9 vs 1` tree suppression) & integral windup in bursts |\n| **7. Naive Text & Raw Macro Dates** | [Card 12 (`#n6-sv`)](part1_families_1_to_3.md#n6-sv) *(fix)* | Un-gated text leaks future fills; raw concat degrades 1-day queue accuracy | Publisher-vs-receipt latency & `1–2` month macro publication delay |\n| **8. Frozen `$0.50` Models on `$0.10` Grid** | [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl) *(boundary)* | **`-1.140 BTC` `Sum4`** on `9` blind 2025 days (`6/9` losing, `p = 0.164`) | `20x` finer relative price step fragments depth beyond top-10 input rungs |\n\n---\n\n### Check Your Understanding — Student Q&A\n\n**Q1: `ProbNet M` ([Card 47](part3_autodrive_and_selectors.md#probnet)) achieved a positive offline Brier probability skill (`+0.040`) across all rows on `2023-01-30`, yet lost `-10.97 BTC` against uniform `Tier L` on `L26`. How can a model have better average probability calibration across all rows and still lose badly in closed-loop control?**\n\n**A1:** Because `95%` of timestamps sit safely *inside* the controller's no-action comfort band $[L_t, U_t]$, where predicting `+0.15 bp` vs `+0.25 bp` improves average Brier score while triggering **zero trades**! Closed-loop profit is determined almost entirely by **ranking accuracy inside the top `5%` extreme tail** that clears service fees. `ProbNet`'s `±8 MAD` input clipping and `3,720` over-parameterized weights improved mild interior rows while scrambling the ordering of $8\\sigma$ vs $15\\sigma$ breakouts (`+1.99 bp` vs `+2.26 bp` for `Equal10`).\n\n**Q2: Compare `fam03q` ([Card 46](part3_autodrive_and_selectors.md#fam03q)) and `T2+XL` ([Card 49](part3_autodrive_and_selectors.md#t2)): why must you *downweight* contiguous 30-second bursts when computing uncertainty (`SE`), yet *keep* full dollar-activity weights when computing `MOC`'s expected-edge curve?**\n\n**A2:** Separate **information count** from **physical regime conditioning**! Thirty packets spaced `0.5 s` apart share the same forward `30 s` price window, so they provide only `~1/4` as many independent error degrees of freedom as 30 widely separated trades — ignoring that overlap makes variance estimates `4x` too small (`fam03q`). However, *large `> 4 bp` price moves physically happen almost exclusively during high-dollar bursts*! Giving a 30-event high-volume breakout the same `1` vote as a sleepy midnight trickle (`T2+XL`) averages two different physical regimes together and drags upper-bin expectations below the `3.65 bp` high-fee hurdle.\n\n**Q3: Why couldn't `Tier XL`'s live in-day `MOC` S-curve and `5-Copy FTL` supervisor rescue performance on the 9 blind 2025 sessions (`-1.140 BTC`) after the exchange narrowed its grid step from `$0.50` to `$0.10`?**\n\n**A3:** `MOC` is a strictly 1D post-processing map $g_t(z_t)$ applied to the scalar ensemble score $z_t$, and `FTL` shifts a scalar entry threshold. Neither can change *how `z_t` is computed from the 10 raw price rungs*! When `$0.50 -> $0.10` narrowed relative rung spacing by `~20x` at `$95,000`, the top 10 rungs observed only `~0.10 bp` of book depth instead of `~2.2 bp` — starving the frozen input feature extractors of resting liquidity visibility before `z_t` was ever emitted. Adapting to a physical grid change requires price-band-aggregated depth features (`bp`-binned buckets) or re-fitting perception on fine-grid data.\n\n**Q4: How did re-fitting a linear calibrator on 6-fold cross-fitted student predictions (`stu:`, [Cards 40–41](part3_autodrive_and_selectors.md#stu1)) leak `+8.24 BTC` of phantom fit-day performance even though the student never saw raw target labels directly ($T^{(-k)} \\to S^{(-m)}$), and why does freezing the teacher's `MOC` (`tstu:`) stop it?**\n\n**A4:** Trace the **two-hop cross-fitting loop** across the 6 purged blocks of `2023-01-30`! On training block $k \\neq m$, the teacher prediction $T^{(-k)}(x_i)$ comes from teacher fold $(-k)$, which **trained directly on block $m$'s realized target labels**. When student fold $S^{(-m)}$ trains on block $k$ to imitate $T^{(-k)}$, it absorbs statistical echoes of block $m$'s realized return shocks and projects them back when evaluated out-of-fold on block $m$ — tricking a student-fitted calibrator (`stu:`) into `20%–30%` over-steep slopes (`+8.24 BTC` fit-day mirage)! Reusing the teacher's first-order `OOF` calibrator untouched (`tstu:`) breaks the second-order loop completely because $T^{(-m)}$ never saw block $m$.\n\n**Q5: `Tier XL`'s `FTL` (`+1.26 BTC`), `shadow_lowcharge`, `V43-P` (`-1.22 BTC` on `Cap25`), and `84% ProbGate` (`-6.52 BTC`) all add dynamic nonnegative shifts $+\\Delta_t \\ge 0$ to the `HJB` entry hurdle — what unifying principle determines when a dynamic hurdle shift helps versus starves a closed-loop controller?**\n\n**A5:** A dynamic hurdle $+\\Delta_t \\ge 0$ succeeds if and only if it obeys **three physical control laws**: (1) **Zero benign-regime bias** ($\\Delta_t \\to 0$ when signals agree and trades profit, true for `FTL` copy `0` and `shadow_lowcharge`, violated by `84% ProbGate`'s permanent $+1.0\\,\\widehat{\\text{SE}}_k$ penalty across `100,000` bounded-stake bets); (2) **Timescale separation from `5–20 s` alpha bursts** (`0 s` instantaneous for `shadow_lowcharge` or `30 min >> 20 s` for `FTL`, violated by `V43-P`'s `10–60 s` integral windup $\\lambda_t$ that peaks right inside high-alpha breakouts); and (3) **Closed-loop fee-settled scoring** (`FTL` optimizes realized net paper BTC equity rather than open-loop variance or volume surrogates).\n\n> **Next in the Narrative Arc → [Chapter G4 — The Top 10 Best Methods in `tradingOlivie`: Ranked Guide & Decision Matrix](general_ch4_top_10_best_methods.md#chapter-g4-top-10-methods):** Armed with both the surviving mathematical/algorithmic principles and the post-mortem guardrails from Chapters G1–G3, we now rank the 10 strongest flagship architectures side-by-side (cleanly separated into 1-day-fitted and multi-day pre-cutoff tracks) and map every deployment constraint to its ideal Model Card."
    },
    {
      "id": "chapter-g4-top-10-methods",
      "chapter_code": "G4",
      "short_toc_label": "Top 10 Best Methods",
      "title": "Chapter G4 — The Top 10 Best Methods in `tradingOlivie`: Ranked Guide & Decision Matrix",
      "aliases": [
        "top-10",
        "top10",
        "top-10-methods",
        "top-10-best-methods",
        "chapter-g4",
        "g4"
      ],
      "diagram_svg": "./static/book_cards/general-top10-podium.svg",
      "diagram_title": "Top 10 Best Methods Overview and Scenario Decision Map",
      "diagram_desc": "Google-style ranking and decision diagram separating the Top 10 tradingOlivie methods into 1-Day-Fitted Task-Eligible systems and Multi-Day Pre-Cutoff systems alongside scenario routing.",
      "markdown": "# Chapter G4 — The Top 10 Best Methods in `tradingOlivie`: Ranked Guide & Decision Matrix\n\n> **Your Practical Field Guide to the `50`-Card Catalog.** After seeing which mathematics survived ([Chapter G1](general_ch1_math_that_worked.md#chapter-g1-what-worked-math)), which neural and online algorithms earned real gains ([Chapter G2](general_ch2_algorithms_and_neural_nets.md#chapter-g2-algorithms-and-nns)), and which tempting ideas failed ([Chapter G3](general_ch3_what_did_not_work.md#chapter-g3-what-did-not-work)), one practical question remains: ***out of all 50 Model Cards, which 10 methods are the best — and which one should I choose for my exact compute, data, and fee constraints?***\n\n![Top 10 Best Methods Overview and Decision Map](./static/book_cards/general-top10-podium.svg)\n\n---\n\n## G4.1 Fair Comparison Rules: Scope Separation & Reading Uncertainty Honestly\n\nBefore ranking a single method, we enforce two ironclad scientific rules:\n\n1. **Never Mix 1-Day Fits with Multi-Day Fits Without Scope Badges:**\n   - **Track A — 1-Day-Fitted Task-Eligible (`Fitted on 2023-01-30 Alone`):** Offline weights read market and text events from **one single 24-hour UTC recording (`2023-01-30`)** — roughly `2,880` non-overlapping 30-second intervals — plus optional strictly causal, `BookClock`-gated (`>= 31 s` wire-plus-horizon maturity) intraday calibration. Six of our Top 10 (`#1 xl`, `#2 selector-online`, `#4 l`, `#5 n6-dv`, `#7 ref-tree`, and `#10 m`) belong to this strict 1-day track.\n   - **Track B — Multi-Day Pre-Cutoff (`Data <= 2023-01-30, Not 1-Day Task-Eligible`):** Fitted across `5` to `30` historical pre-cutoff recordings on or before `2023-01-30` (`Vault-1`), giving multi-topic Transformers, 30–180 s regime filters, and two-stage recourse RL enough multi-session diversity to learn cross-day patterns. Four of our Top 10 (`#3 mm96-de-dv`, `#6 resattn-multi-dv`, `#8 mood-hjb`, and `#9 scpi`) represent the pinnacle of this multi-day pre-cutoff track.\n2. **Read 26-Day Point Totals Alongside Bootstrap Intervals (`Level` vs. `Consistency`):** Twenty-six daily sessions contain huge day-to-day volatility swings. A discrete supervisor like `#1 Tier XL` (`+21.6724 BTC`) captures large windfalls on shock sessions (widening its 26-day Politis–Romano stationary-bootstrap interval vs the 9-family reference to `+4.21 [-1.29 .. +9.49] BTC`, labeled `level`), whereas a smooth online simplex blend like `#2 Selector v2 Online` (`+21.3376 BTC`) earns smaller, steadier daily increments (`17/26` wins, paired `t = 2.83`, **White Reality Check** `p = 0.0812` — a bootstrap multiple-testing p-value accounting for candidate search). Treat small `0.3 BTC` gaps across 26 days as **statistically indistinguishable peers**, and choose by your physical constraint (fees, venues, volume cap, or latency)!\n\n### Quick Refresher on Our Plain-Words Scoreboard Columns\n\n- **`Base` vs `Sum4`:** **`Base`** is single-account Net BTC under standard service fees (`0.50 bp` on Queue A `BitMEX`, `1.00 bp` on Queue B `Deribit`, where $1\\text{ bp} = 0.01\\%$) and `5 ms` network wire delay. **`Sum4`** is the sum across **4 separate flat-to-flat stress accounts**: `Base` + `Higher Fees` (`1.75 / 5.00 bp`) + `50 ms Delay` + `Combined Stress` (`1.75 / 5.00 bp` at `50 ms`). **`HF2`** is the high-fee subtotal (`Higher Fees + Combined Stress`).\n- **`1 s` vs `3 s` Depletion & `Cap25 Base`:** `1 s` and `3 s` measure how long units consumed by our own Immediate-or-Cancel (`IOC`) orders stay removed from that price rung. **`Cap25 Base`** caps our rolling 60-second order flow at `<= 25%` of observed market volume.\n- **Grid & Clock Conventions:** `Fixed $0.50 · Recv` uses historical `$0.50` price rungs and receipt-order book lookup across the 26-session monthly panel (`2023-02-01 .. 2025-03-01`); `Manifest $0.10 · Exch-AsOf` uses recorded `$0.10` rungs (`2024-08..2025-03`) and monotone exchange-clock matching (`L26` denotes the single-shot 26-day evaluation panel in `v37`–`v43`).\n\n---\n\n## G4.2 The Top 10 Flagship Methods in `tradingOlivie`\n\n### `#1` · `Autodrive Tier XL` — [Card 35 (`#xl`)](part3_autodrive_and_selectors.md#xl)\n- **Award & Track:** *Overall 1-Day Shipped Incumbent* · **Track A: Fitted on `2023-01-30` Alone** (`Family 6 · 42 MB · 2.17 ms CPU`)\n- **Recorded Headline Metrics:** Read once on `L26` (`Manifest $0.10 · Exch-AsOf`): **`+21.6724 BTC` `1 s Sum4`** (`Base +10.2863`, `Higher Fees +3.5947`, `50 ms +5.5005`, `Combined +2.2909`; `HF2 = +5.8857 BTC`) · **`+20.2434 BTC` `3 s Sum4`** · `2-Day Pair Sum4 = +7.3356 BTC` (`2023-02-01`: `+2.3631 BTC`) · `Cap25 Base = +2.7112 BTC`.\n- **Why It Earned `#1` in Plain Words:** `Tier XL` unites every surviving lesson of Chapters G1–G2 into one autonomous-driving stack: `Equal10` (`9` smooth homogeneous neural/PDE/SSM families + `1` branch-free $\\mathbb{Z}_2$ tree family averaged by `1/10`), a `BookClock`-gated (`>= 31 s`) 25-bin `PAVA` monotone calibrator (`MOC`) refreshed every `10 s`, and a **5-copy paper-account `FollowTheLeader` (`FTL`) supervisor** that tests five entry-hurdle caution shifts (`0.00` to `+1.00 bp`) in parallel and hands live control every `30 minutes` to the highest-equity virtual copy.\n- **Honest Limitation:** Uncapped `XL` consumes `56.3%` of pooled Queue A volume (trailing sparser `Tier M` under a `25%` volume cap: `+2.7112` vs `+3.9148 BTC`), its `+4.21 BTC` 26-day gain over the 9-family reference carries a wide 90% bootstrap interval `[-1.29 .. +9.49] BTC` (`level`), and on 9 blind 2025 fine-grid (`$0.10`) sessions it read `-1.140 BTC`.\n\n---\n\n### `#2` · `AdaptiveMethodSelector v2 (Online)` — [Card 42 (`#selector-online`)](part3_autodrive_and_selectors.md#selector-online)\n- **Award & Track:** *Best Automated Online Model Router & All-Scenario Consistency* · **Track A: Fitted on `2023-01-30` Alone** (`Family 6 · ~34 MB · 2.19 ms CPU`)\n- **Recorded Headline Metrics:** Read once on `L26`: **`+21.3376 BTC` `1 s Sum4`** (`Base +10.6650`, `Higher Fees +3.6733`, `50 ms +5.0549`, `Combined +1.9444`; `HF2 = +5.6177 BTC`) · `+18.8993 BTC` `3 s Sum4` · `2-Day Pair Sum4 = +7.9987 BTC` · **`17/26` daily wins vs 9-family reference (`t = 2.83`, White Reality Check `p = 0.0812`, ahead in all 4 scenarios!)**.\n- **Why It Earned `#2` in Plain Words:** Rather than hard-coding a fixed `1/10` family list, `Selector v2 Online` runs an offline 3-rung tournament on `2023-01-30` (Successive Halving $\\to$ 6-block purged `OOF` $\\to$ Hansen–Lunde–Nason **Model Confidence Set**, clone-clustered via `UPGMA` at $\\rho = 0.95$ with **Paired-Demeaned Empirical-Bayes** priors), then adapts expert weights every `10 s` intraday via predictable **Bernstein Online Aggregation (`BOAhedge`)** and tail-slope `MOC`. (Its stateless twin, [Card 43 (`#selector-static`)](part3_autodrive_and_selectors.md#selector-static), earns `+1.9140 BTC` across all 4 scenarios on `2023-02-01` with zero online mutation.)\n- **Honest Limitation:** Drops slightly more than `Tier XL` when self-depletion memory triples from `1 s` to `3 s` (`+18.8993` vs `+20.2434 BTC`) because simplex expert reweighting does not directly widen controller entry hurdles during choppy sessions.\n\n---\n\n### `#3` · `Multi-Day 10-Topic MM96 + Homog DE + Dual-Queue Bellman DP` — [Card 18 (`#mm96-de-dv`)](part2_families_4_to_5_and_trees.md#mm96-de-dv)\n- **Award & Track:** *Flagship Multi-Day Multimodal Dual-Venue System* · **Track B: Multi-Day Pre-Cutoff (`<= 2023-01-30`, Not 1-Day Eligible)** (`Family 4 · ~1.4 ms Py / < 0.7 ms C++20 ONNX`)\n- **Recorded Headline Metrics:** `Manifest $0.10 · Exch-AsOf` 26-session **`+30.1176 BTC` `1 s Sum4`** (`Base +18.2766` — `#1` multi-day Base! — `Higher Fees +3.1248`, `50 ms +6.0674`, `Combined +2.6488`; **`+27.9174 BTC` `3 s Sum4`**) · `Fixed $0.50` 26-session **`+27.3010 BTC` `1 s Sum4`** (`+16.0066 Base`, `+25.3462 3s`, `20/26` positive sessions) · `Vault-1 D12 1 s Sum4 = +45.4369 BTC`.\n- **Why It Earned `#3` in Plain Words (Plus Exact 3-Factor Attribution):** Combines multi-day 10-domain global news representations (`MM96`) with degree-1 homogeneous two-queue differential equations (capturing millisecond lead-lag between Queue A and Queue B) and a **patient 5-stage Dual-Queue Bellman `QVI` controller** (*Quasi-Variational Inequality — discrete step-by-step switching-cost dynamic programming*) with `1.05 s` refill-epoch timeout slicing. Decomposing its `+30.1176 BTC` (`Manifest $0.10` `1 s Sum4`) from 1-day single-venue pure queue ([`#book-homog`](part1_families_1_to_3.md#book-homog) `+17.4664 BTC`) reveals where the gain actually comes from: **(a) multi-day training depth** lifts single-venue pure queue to `+25.0604 BTC` ([`#lob9-de4`](part1_families_1_to_3.md#lob9-de4) SV, **`+7.5940 BTC`**); **(b) adding the second venue (`SV -> DV`)** lifts multi-day pure queue to `+29.9088 BTC` (`M0+D`, **`+4.8484 BTC`** — matching 1-day [`#n6-sv`](part1_families_1_to_3.md#n6-sv) `+17.1667 ->` [`#n6-dv`](part1_families_1_to_3.md#n6-dv) `+21.2133 BTC`, `+4.0466 BTC`); and **(c) 10-domain `MM96` news** adds a clean refinement (`+25.0604 -> +25.3608 BTC` in [`#mm96-de-sv`](part2_families_4_to_5_and_trees.md#mm96-de-sv), `+29.9088 -> +30.1176 BTC` in `#mm96-de-dv`, **`+0.2088 BTC`**)!\n- **Honest Limitation:** Requires multi-day pre-cutoff sessions (`<= 2023-01-30`, ineligible for the 1-day track), requires synchronized dual-venue quotes plus point-in-time `MM96` text streams, and trailed `Rung 5` ([Card 20 (`#rung5`)](part2_families_4_to_5_and_trees.md#rung5), `+45.8602 BTC`) by `-0.42 BTC` on pre-cutoff `Vault-1 D12` promotion folds.\n\n---\n\n### `#4` · `Autodrive Tier L` — [Card 36 (`#l`)](part3_autodrive_and_selectors.md#l)\n- **Award & Track:** *Cleanest Unsupervised 1-Day Autonomy & Studio Low-Fee Speedster* · **Track A: Fitted on `2023-01-30` Alone** (`Family 6 · 42 MB · 2.07 ms CPU`)\n- **Recorded Headline Metrics:** Read once on `L26`: **`+20.4112 BTC` `1 s Sum4`** (**`Base +10.5373 BTC`** — `+0.25 BTC` higher `Base` than `Tier XL`! — `Higher Fees +3.0944`, `50 ms +5.2730`, `Combined +1.5065`; `HF2 = +4.6010 BTC`) · `+17.8730 BTC` `3 s Sum4` · `388 ms` warm 4-scenario Studio replay.\n- **Why It Earned `#4` in Plain Words:** Strips away the 5-copy virtual paper fleet and runs a single clean controller atop `Equal10` + `BookClock`-gated 25-bin `PAVA` `MOC` (`+0.50 bp` fixed caution shift). It cleanly isolates the **`+2.3035 BTC` causal `MOC` lift** over frozen-line `Equal10` (`+18.1077 BTC`) and serves as `auto_best`'s fast low-fee anchor.\n- **Honest Limitation:** Without `FTL`'s dynamic `+0.75 / +1.00 bp` caution gears, `Tier L` earns `-1.2847 BTC` less than `Tier XL` under high-fee stress (`HF2 +4.6010` vs `+5.8857 BTC`).\n\n---\n\n### `#5` · `1-Day Two-Queue Homogeneous DE + Zero-Gate FiLM Text (N6 DV)` — [Card 13 (`#n6-dv`)](part1_families_1_to_3.md#n6-dv)\n- **Award & Track:** *Best 1-Day Multimodal Dual-Venue Architecture* · **Track A: Fitted on `2023-01-30` Alone** (`Family 3 · ~1.9 ms CPU`)\n- **Recorded Headline Metrics:** `Manifest $0.10 · Exch-AsOf` 26-session **`+21.2133 BTC` `1 s Sum4`** (**`Base +13.4110 BTC`**, `Higher Fees +3.8709`, `50 ms +3.1676`, `Combined +0.7637`; `+19.5693 BTC` `3 s Sum4`) · `Fixed $0.50` 26-session `+19.3883 BTC` `1 s Sum4` · `2-Day Pair Sum4 = +8.6191 BTC` (single-venue sibling [Card 12 (`#n6-sv`)](part1_families_1_to_3.md#n6-sv) hits **`+10.0785 BTC` 2-day `Sum4`** and `+2.3658 BTC` on `2023-02-01`).\n- **Why It Earned `#5` in Plain Words:** Proves that **1-day multimodal learning works when text is gated at exact zero**: a coupled two-venue homogeneous DE trunk extracts cross-queue lead-lag cleanly from step 0, while parity-safe Zero-Gate `FiLM` ($\\alpha_s = \\alpha_r = 0$) amplifies queue convictions only when receipt-gated headlines (`receipt_utc <= exchange_asof_utc`) confirm a shock.\n- **Honest Limitation:** Single-day **cross-venue basis** calibration (*estimating the normal relative price gap $10^4(m^B/m^A - 1)$ between Queue B and Queue A from `2023-01-30` alone*) experienced mild friction on `2023-02-01` Base (`+0.6223 BTC` DV vs `+1.4462 BTC` SV), and on single-venue primary Base across 26 sessions `N6` trailed pure-queue `N0` slightly (`-0.5024 BTC`) while beating `N0` under Higher Fees (`+0.8465 BTC`) and Combined Stress (`+1.2410 BTC`).\n\n---\n\n### `#6` · `ResAttnHomog Multimodal Transformer + Dual-Queue DP` — [Card 22 (`#resattn-multi-dv`)](part2_families_4_to_5_and_trees.md#resattn-multi-dv)\n- **Award & Track:** *`#1` Fixed-Grid Multi-Day High-Fee Stress Specialist* · **Track B: Multi-Day Pre-Cutoff (`<= 2023-01-30`, Not 1-Day Eligible)** (`Family 4 · ~1.9 ms CPU`)\n- **Recorded Headline Metrics:** **`#1` Fixed-`$0.50` 26-session Higher-Fees subtotal (`HF2 = +5.2211 BTC`: `+3.4054` Higher Fees + `+1.8157` Combined)** · `Fixed $0.50` 26-session `+24.6555 BTC` `1 s Sum4` (`Base +13.6335`, `50 ms +5.8009`, `+22.5829 BTC` `3 s Sum4`) · `Vault-1 D12 1 s Sum4 = +45.5610 BTC`.\n- **Why It Earned `#6` in Plain Words:** Reconciles two-tower Transformer Cross-Attention with exact degree-1 scale covariance and $\\mathbb{Z}_2$ buy/sell odd symmetry! By making the normalized live queue state the **Query ($Q$)** and 6 credibility-gated topic tokens the **Keys/Values ($K, V$)**, it suppresses false-alarm chatter that would otherwise burn `1.75–5.00 bp` service fees.\n- **Honest Limitation:** Multi-day training scope (`<= 2023-01-30`, not 1-day eligible), and its conservative high-fee passivity trades less aggressively in low-fee `Base` than `mm96-de-dv` (`+13.6335` vs `+16.0066 BTC` Fixed-`$0.50` Base).\n\n---\n\n### `#7` · `Reference + Sign-Symmetric Trees (3 : 1 Cross-Family Blend)` — [Card 33 (`#ref-tree`)](part2_families_4_to_5_and_trees.md#ref-tree)\n- **Award & Track:** *Best Stateless 1-Day Cross-Architecture Ensemble* · **Track A: Fitted on `2023-01-30` Alone** (`Family 5B/6 · ~2.16 ms CPU · Zero Online State`)\n- **Recorded Headline Metrics:** `L26 1 s Sum4 = +18.6489 BTC` (`Base +10.8761`, `Higher Fees +2.8778`, `50 ms +3.3168`, `Combined +1.5782` vs `+0.0168` for `ref9`; `+17.2973 BTC` `3 s Sum4`) · `2023-02-01 Sum4 = +2.4872 BTC` (`2-Day Pair +8.8185 BTC`, all 4 scenarios positive!) · **`Cap25 Base = +3.4223 BTC` (2x `ref9`'s `+1.7149 BTC`!)**.\n- **Why It Earned `#7` in Plain Words:** Demonstrates pure **orthogonal architectural diversity** with zero online mutation: blending `75%` smooth 9-family neural/PDE forecasts ([Card 31 (`#ref9`)](part2_families_4_to_5_and_trees.md#ref9)) with `25%` branch-free $\\mathbb{Z}_2$ linear-leaf bagged trees ([Card 32 (`#tree`)](part2_families_4_to_5_and_trees.md#tree), which ranks **`#1` on 1-day `Cap25 Base` at `+4.3560 BTC`**) rescues `Combined Stress` by `+1.56 BTC` and doubles volume-capped efficiency.\n- **Honest Limitation:** Uses a frozen fit-day linear calibrator rather than causal in-day `MOC`, leaving `-1.76 BTC` behind `Tier L` and `-3.02 BTC` behind `Tier XL` on uncapped `L26`.\n\n---\n\n### `#8` · `MoodTrajectoryHJB: Multi-Horizon Regime Fan & Free-Boundary Control` — [Card 25 (`#mood-hjb`)](part2_families_4_to_5_and_trees.md#mood-hjb)\n- **Award & Track:** *Best Regime-Aware Continuous-Time Free-Boundary Controller* · **Track B: Multi-Day Pre-Cutoff (`<= 2023-01-30`, Not 1-Day Eligible)** (`Family 5A · ~12 µs Hamilton–Jacobi–Bellman HJB Step`)\n- **Recorded Headline Metrics:** `26`-session (`v1+T-2` lineage, `Manifest $0.10 · Exch-AsOf`) **`+30.5912 BTC` `1 s Sum4`** (`Base +18.0638`, `Higher Fees +3.5632`, `50 ms +6.2944`, `Combined +2.6698`; `+28.3168 BTC` `3 s Sum4`) · Decontaminated nested `Vault-1 D12 Sum4 = +46.1080 BTC` (`Base +22.3673`).\n- **Why It Earned `#8` in Plain Words:** Rather than holding the comfort band $[L, U]$ static until after volatility spikes, `MoodTrajectoryHJB` solves a continuous-time **Hamilton–Jacobi–Bellman (`HJB`)** switching-cost boundary driven by multi-horizon (`30 s, 60 s, 180 s`) regime persistence, an exponentially weighted multi-horizon lookahead aim (`Garleanu–Pedersen` trajectory target), and **Mondrian conformal** uncertainty fans (*per-regime distribution-free prediction intervals calibrated separately within each volatility state*) from [Card 26 (`#market-mood`)](part2_families_4_to_5_and_trees.md#market-mood) to widen entry shields *ahead* of choppy fee traps while relaxing hurdles during skill-confirmed breakouts.\n- **Honest Limitation:** Multi-day pre-cutoff scope (`<= 2023-01-30`, not 1-day eligible), and requires calibrated upstream `Market Mood v2` quantiles (on un-retuned cross-lineage point-in-time `v2/N6` bundles, default `patient_timeout_close=True` Bellman `DV` remains more robust).\n\n---\n\n### `#9` · `SCPI-QR-V2: Two-Stage Stochastic Recourse & Supported RL` — [Card 28 (`#scpi`)](part2_families_4_to_5_and_trees.md#scpi)\n- **Award & Track:** *`#1` Multi-Day `Vault-1 D12` Base & `Combined Stress` Recourse Controller* · **Track B: Multi-Day Pre-Cutoff (`<= 2023-01-30`, Not 1-Day Eligible)** (`Family 5A · ~18 µs Hook / < 1 µs C++20`)\n- **Recorded Headline Metrics:** **`#1` Group-4 `Vault-1 D12 Base = +23.4447 BTC`** (`+46.3444 BTC` `Sum4`) · **`#1` Group-4 26-session `Combined Stress = +2.7345 BTC`** (`50 ms` + high fees) · `26`-session `1 s Sum4 = +29.7224 BTC` (`Base +17.3969`, `Higher Fees +3.4598`, `50 ms +6.1312`; sibling `Expectile-IQL` [Card 27 (`#iql`)](part2_families_4_to_5_and_trees.md#iql) reaches `+47.1247 BTC` `D12 Sum4` and `+6.9656 BTC` at `50 ms`).\n- **Why It Earned `#9` in Plain Words:** Replaces all-or-nothing execution with **two-stage stochastic recourse**: enters a cautious `75%–85%` Stage-0 probe, observes how the physical waiting line refills over the next `1.05 s` via a 24-DoF Joseph Kalman filter + non-crossing 64-quantile critic, and adds/aborts at Stage 1 strictly inside the Mahalanobis ellipsoid of historical state-action support.\n- **Honest Limitation:** Multi-day scope (`<= 2023-01-30`, not 1-day eligible), and its conservative `75%–85%` Stage-0 probe gives up `-0.3952 BTC` of low-fee 26-session `Sum4` relative to matched all-in `Teacher_Base` (`+29.7224` vs `+30.1176 BTC`).\n\n---\n\n### `#10` · `Autodrive Tier M` — [Card 37 (`#m`)](part3_autodrive_and_selectors.md#m) *(with Sub-ms Companions `Tier S` [`#s`](part3_autodrive_and_selectors.md#s) & `C++20/ONNX` [`#runtime`](part2_families_4_to_5_and_trees.md#runtime))*\n- **Award & Track:** *Best Zero-Neural Sub-Millisecond & Volume-Capped (`Cap25`) Stack* · **Track A: Fitted on `2023-01-30` Alone** (`Family 6 · 2.2 MB · 0.67 ms CPU · Zero Neural Nets`)\n- **Recorded Headline Metrics:** **`#2` overall 1-day `Cap25 Base = +3.9148 BTC` (`+1.2036 BTC` ahead of `Tier XL` under a `25%` market-volume cap!)** · `L26 1 s Sum4 = +17.9903 BTC` (`Base +9.7397`, `Higher Fees +2.3506`, `50 ms +4.9324`, `Combined +0.9675`; `3 s Sum4 = +15.9667 BTC`) · **`2-Day Pair Sum4 = +9.5979 BTC` (`+3.8576 Base`)** · `3.2x` faster & `19x` smaller than `XL`.\n- **Why It Earned `#10` in Plain Words:** Distills `Equal10`'s 6-block purged `OOF` knowledge into pure linear Ridge + 6-bag branch-free $\\mathbb{Z}_2$ trees + causal `MOC` — **zero PyTorch or neural layers at runtime!** Because its sparser distilled signal fires selectively on crisp dislocations (`43.6%` uncapped share vs `56.3%` for `XL`), it naturally preserves 60-second participation quota without integral pacer lag.\n- **Sub-Millisecond & Microsecond Companions:** When latency budgets tighten even further, pair `Tier M` (`0.67 ms`) with **`Autodrive Tier S` ([Card 38 (`#s`)](part3_autodrive_and_selectors.md#s): `30 KB`, `20 µs` decision / `0.4 µs` dot product, `+7.3430 BTC` `L26 Sum4`)** or compile any of 34 neural/DE cards via **[Card 30 (`#runtime`)](part2_families_4_to_5_and_trees.md#runtime) (`3.719 µs` batched ONNX Opset-17 / `0.792 µs` native C++20 kernels)**.\n- **Honest Limitation:** Without the 8 smooth neural/PDE families and 5-copy `FTL` supervisor, uncapped `L26` `Sum4` trails `Tier XL` by `-3.6821 BTC` (`+17.9903` vs `+21.6724 BTC`).\n\n---\n\n## G4.3 Scenario Selection Cheat-Sheet Matrix: Which Card Should You Deploy?\n\n| Deployment Scenario & Binding Constraint | Primary Choice (`#<slug>`) | Runner-Up (`#<slug>`) | Why This Pair Fits Best |\n| :--- | :--- | :--- | :--- |\n| **1. Strict 1-Day Training (`2023-01-30` Only), Uncapped All-Scenario Production** | **`Autodrive Tier XL`** ([`#xl`](part3_autodrive_and_selectors.md#xl), Card 35) | **`Selector v2 Online`** ([`#selector-online`](part3_autodrive_and_selectors.md#selector-online), Card 42) | Highest 1-day `L26` `1s` (`+21.67 BTC`), `3s` (`+20.24 BTC`), and `HF2` (`+5.89 BTC`); `#selector-online` (`+21.34 BTC`, `t = 2.83`) automates expert selection across all 4 scenarios. |\n| **2. Strict 1-Day Training, Low-Fee `Base` Priority & Simpler 1-Controller Runtime** | **`Autodrive Tier L`** ([`#l`](part3_autodrive_and_selectors.md#l), Card 36) | **`Ref + Z2 Trees`** ([`#ref-tree`](part2_families_4_to_5_and_trees.md#ref-tree), Card 33) | `Tier L` earns higher `L26` `Base` (`+10.54` vs `+10.29 BTC` `XL`) with zero shadow-fleet state; `#ref-tree` (`+10.88 BTC` `Base`) is completely stateless post-fit (`0` online buffers). |\n| **3. Strict 1-Day Training with Live Point-in-Time Headlines & Two Queues** | **`1-Day N6 Dual-Venue`** ([`#n6-dv`](part1_families_1_to_3.md#n6-dv), Card 13) | **`1-Day N6 Single-Venue`** ([`#n6-sv`](part1_families_1_to_3.md#n6-sv), Card 12) | Zero-Gate `FiLM` starts as pure two-queue physics (`+21.21 BTC` `Manifest` `Sum4`, `+13.41 Base`), while `#n6-sv` leads the 2-day macro shock pair (`+10.08 BTC` `Sum4`). |\n| **4. Strict `<= 25%` Market-Volume Cap (`Cap25`) OR Zero-PyTorch CPU Environment** | **`Autodrive Tier M`** ([`#m`](part3_autodrive_and_selectors.md#m), Card 37) | **`Z2BaggedTreeModel`** ([`#tree`](part2_families_4_to_5_and_trees.md#tree), Card 32) | `#tree` (`+4.36 BTC`) and `#m` (`+3.91 BTC`, `0.67 ms`, `2.2 MB`) beat uncapped leader `#xl` (`+2.71 BTC`) under a `25%` cap by naturally conserving 60 s quota for sharp bursts. |\n| **5. Multi-Day Pre-Cutoff Archive (`<= 2023-01-30`) + Dual-Venue + 10-Domain News** | **`MM96 + Homog DE + DP`** ([`#mm96-de-dv`](part2_families_4_to_5_and_trees.md#mm96-de-dv), Card 18) | **`MoodTrajectoryHJB`** ([`#mood-hjb`](part2_families_4_to_5_and_trees.md#mood-hjb), Card 25) | `#mm96-de-dv` delivers `+30.12 BTC` `Manifest` `1s Sum4` (`+18.28 Base`, `+27.92 3s`); `#mood-hjb` (`+30.59 BTC` on `v1+T-2`, `+46.11 D12`) adds 30–180 s conformal regime shields. |\n| **6. Extreme Service Fees (`1.75–5.00 bp`) & `50 ms` Wire Delay Under Multi-Day Fit** | **`ResAttn Multi-DV`** ([`#resattn-multi-dv`](part2_families_4_to_5_and_trees.md#resattn-multi-dv), Card 22) | **`SCPI-QR-V2 Recourse RL`** ([`#scpi`](part2_families_4_to_5_and_trees.md#scpi), Card 28) | `#resattn-multi-dv` leads Fixed-`$0.50` `HF2` (`+5.22 BTC`) via queue-queried cross-attention; `#scpi` leads `Manifest` `Combined Stress` (`+2.73 BTC`) via `1.05 s` two-stage recourse. |\n| **7. Hard `< 50 µs` Embedded / Co-Located C++20 Latency Budget** | **`ONNX & C++20 Runtime`** ([`#runtime`](part2_families_4_to_5_and_trees.md#runtime), Card 30) | **`Autodrive Tier S`** ([`#s`](part3_autodrive_and_selectors.md#s), Card 38) | Compiles 34 models to `3.7 µs` batched ONNX / `0.79 µs` native C++20 (`+2.88 BTC` recovered vs Python GC lag), while `30 KB` `#s` (`20 µs` full step) gives a pure dot-product floor. |\n\n---\n\n### Check Your Understanding — Student Q&A\n\n**Q1: Why is `Multi-Day MM96 + Homog DE + Bellman DP` (`#3`, `+30.12 BTC` on `Manifest $0.10`) ranked separately from `Autodrive Tier XL` (`#1`, `+21.67 BTC`) instead of declaring `#mm96-de-dv` the single universal winner?**\n\n**A1:** Because they operate under **two fundamentally different data and venue rules**! `Autodrive Tier XL` (`#xl`) is fitted on **one single 24-hour recording (`2023-01-30` alone)** and executes on a **single venue** (`Queue A`, `±$1,000,000` cap), whereas `#mm96-de-dv` trains on **multi-day pre-cutoff archives (`<= 2023-01-30`)** and executes simultaneously across **two parallel venues** (`Queue A` + `Queue B`, `±$2,000,000` combined cap) with 10-domain news streams. Comparing `+30.12 BTC` directly against `+21.67 BTC` without separating Track A (1-day single-venue) from Track B (multi-day dual-venue) would mix training sample size and inventory capacity with model quality!\n\n**Q2: How can zero-neural `Autodrive Tier M` (`#10`, `+17.99 BTC` uncapped) beat `Autodrive Tier XL` (`#1`, `+21.67 BTC` uncapped) by `+1.20 BTC` when a `25%` market-volume participation cap (`Cap25 Base`) is turned on (`+3.9148` vs `+2.7112 BTC`)?**\n\n**A2:** When volume is uncapped, `Tier XL` aggressively harvests even moderate `+0.6` to `+1.0 bp` edges, consuming `56.3%` of pooled market volume. Under a strict rolling `60-second <= 25%` participation cap, spending your `25%` quota early on moderate signals leaves the quota tank empty five seconds later when a huge `+4.0 bp` dislocation erupts! Because `Tier M`'s compact Ridge + $\\mathbb{Z}_2$ tree distillation produces sparser, sharper peaks (`43.6%` uncapped share), it naturally saves rolling 60-second quota for the highest-conviction bursts without suffering the integral lag of a dual-price pacer (`#v43p`).\n\n**Q3: Suppose you need zero runtime state mutation (so replaying 10:00–11:00 UTC depends strictly on frozen weights with no morning `BookClock` history), and you only have `2023-01-30` for training. Which Top-10 method should you pick, and what do you trade off?**\n\n**A3:** Pick **`Reference + Sign-Symmetric Trees` (`#7`, [`#ref-tree`](part2_families_4_to_5_and_trees.md#ref-tree), Card 33)** — or its automated tournament cousin **`Selector v2 Static` ([`#selector-static`](part3_autodrive_and_selectors.md#selector-static), Card 43)**. Both are completely stateless after offline `2023-01-30` fitting (`0` ring buffers, `0` online `PAVA` tables), so any arbitrary 5-minute slice evaluates identically in isolation or in parallel batches (`#ref-tree` scores `+18.65 BTC` `L26 Sum4`, `+2.49 BTC` on `2023-02-01`, and `+3.42 BTC` `Cap25 Base`). What you trade off is `~3.0 BTC` of multi-year stress adaptability (`+18.65` vs `+21.67 BTC` `Tier XL`) that comes from bending the `MOC` S-curve and `FTL` caution hurdle to each new session's volatility regime.\n\n**Q4: Why does `#1 Autodrive Tier XL`'s `+4.21 BTC` gain over the 9-family reference carry a wide 26-day 90% stationary-bootstrap interval `[-1.29 .. +9.49] BTC` (`level`), while `#2 Selector v2 Online` (`+21.34 BTC`) hits `17/26` daily wins and `t = 2.83` (`White RC p = 0.0812`) — and how should an engineer interpret overlapping multi-day intervals?**\n\n**A4:** A paired $t$-statistic equals $\\bar{d} / (\\hat{\\sigma}_d / \\sqrt{26})$ — the ratio of mean daily improvement $\\bar{d}$ to **day-to-day improvement volatility** $\\hat{\\sigma}_d$! `Tier XL`'s discrete 5-copy `FTL` supervisor switches entry hurdles by up to `+1.00 bp`, harvesting large windfalls on extreme shock days while occasionally trailing on quiet days (larger $\\bar{d}$, larger $\\hat{\\sigma}_d \\implies$ wider confidence interval), whereas `Selector v2 Online`'s continuous `BOAhedge` simplex reweighting produces smaller, lower-variance daily lifts across `17/26` days (tighter $\\hat{\\sigma}_d \\implies t = 2.83$). When two systems sit at `+21.67` vs `+21.34 BTC` with overlapping 26-day bootstrap intervals, treat their raw point totals as **statistically indistinguishable (`level`)** and select between them based on architectural needs (`3 s` depletion resilience for `#xl` vs automated catalog screening for `#selector-online`).\n\n**Q5: Using exact recorded `Manifest $0.10 · Exch-AsOf` 26-session `1 s Sum4` numbers from our catalog (`#book-homog` `+17.47`, `#lob9-de4` `+25.06 SV / +29.91 DV`, `#mm96-de-sv` `+25.36`, `#mm96-de-dv` `+30.12`, `#n6-sv` `+17.17 -> #n6-dv +21.21`), how does `#3 MM96 + Homog DE + DP`'s `+30.12 BTC` decompose across (a) multi-day sample size, (b) adding the second venue (`SV -> DV`), and (c) 10-domain news?**\n\n**A5:** Starting from 1-day single-venue pure queue (`#book-homog` / `#ref9` = **`+17.4664 BTC`**), the `+12.6512 BTC` climb to `#mm96-de-dv` (**`+30.1176 BTC`**) splits cleanly into three additive physical steps:\n1. **(a) Multi-Day Pre-Cutoff Sample Depth (`1 day -> Vault-1`, `#lob9-de4` SV `M0`):** `+17.4664 -> +25.0604 BTC` (**`+7.5940 BTC`**, `60.0%` of total lift) from multi-session diversity + patient Bellman `QVI` holding.\n2. **(b) Coupled Second Venue (`SV -> DV`, `#lob9-de4` DV `M0+D`):** `+25.0604 -> +29.9088 BTC` (**`+4.8484 BTC`**, `38.3%` of total lift) from cross-server lead-lag and doubled `±$2M` dual-venue capacity — closely echoed on the 1-day track where `#n6-sv` (`+17.1667 BTC`) jumps **`+4.0466 BTC`** to `#n6-dv` (`+21.2133 BTC`)!\n3. **(c) 10-Domain Point-in-Time News (`MM96`):** `+29.9088 -> +30.1176 BTC` (**`+0.2088 BTC`**, `1.7%` of total lift in DV; `+25.0604 -> +25.3608 BTC` = `+0.3004 BTC` in SV `#mm96-de-sv`), showing honestly that **multi-day queue physics and dual-venue control drive over `98%` of the gain** while structured news provides a disciplined incremental edge!\n\n> **Next in the Narrative Arc → [Parts I–III: All 50 Model Cards (Starting at Card 01 `#book-homog`)](part1_families_1_to_3.md#book-homog) & [Part IV Capstone (`#chapter-4-capstone`)](part4_capstone_and_reimplementation.md):** Dive straight into any of the **50 full Reimplementation Model Cards (`#01`–`#50`)** below for complete symbol dictionaries, step-by-step equations, and runnable NumPy blueprints — or jump to the **[Part IV Capstone](part4_capstone_and_reimplementation.md)** to explore the `0.34 ms` Halton QMC `auto_best` router and the self-contained `MinimalAutodriveXL` reference engine."
    }
  ],
  "top10_showcase": {
    "section_title": "Top 10 Flagship Methods & Scenario Decision Matrix",
    "section_subtitle": "Scope-separated rankings across Track A (fitted on `2023-01-30` alone, 1-day task-eligible) and Track B (multi-day pre-cutoff $\\le$ `2023-01-30`), with recorded multi-scenario benchmarks, plain-words intuition, and honest failure boundaries.",
    "selection_matrix": [
      {
        "scenario": "1-Day Training Only (`2023-01-30` Alone) · Uncapped All-Scenario Production",
        "recommended_slug": "xl",
        "recommended_card_number": 35,
        "recommended_title": "Autodrive Tier XL",
        "runner_up_slug": "selector-online",
        "runner_up_slugs": [
          "selector-online"
        ],
        "why": "Leads all shipped 1-day methods on `L26` `1 s Sum4` (`+21.6724 BTC`), `3 s Sum4` (`+20.2434 BTC`), and High-Fee `HF2` (`+5.8857 BTC`); runner-up `#selector-online` (`+21.3376 BTC`, $t = 2.83$) automates expert selection and beats the 9-family reference in all 4 stress scenarios."
      },
      {
        "scenario": "1-Day Training Only · Low-Fee `Base` Priority & Single-Controller Simplicity",
        "recommended_slug": "l",
        "recommended_card_number": 36,
        "recommended_title": "Autodrive Tier L",
        "runner_up_slug": "ref-tree",
        "runner_up_slugs": [
          "ref-tree"
        ],
        "why": "`Tier L` reaches `+10.5373 BTC` `L26 Base` (`+20.4112 BTC Sum4`) in `2.07 ms` without maintaining a 5-copy virtual fleet; `#ref-tree` (`+10.8761 BTC Base`, `+18.6489 Sum4`) provides a completely stateless post-fit alternative."
      },
      {
        "scenario": "1-Day Training Only + Point-in-Time News Stream & Coupled Dual-Queue Feeds",
        "recommended_slug": "n6-dv",
        "recommended_card_number": 13,
        "recommended_title": "1-Day Two-Queue Homogeneous DE + Zero-Gate FiLM Text",
        "runner_up_slug": "n6-sv",
        "runner_up_slugs": [
          "n6-sv"
        ],
        "why": "Parity-safe Zero-Gate `FiLM` starts at exact pure-queue identity ($\\alpha_s = \\alpha_r = 0$) and opens text gain only when headlines carry signal, lifting 1-day dual-venue `Manifest` `1 s Sum4` to `+21.2133 BTC` (`+13.4110 Base`) while `#n6-sv` leads the 2-day announcement pair (`+10.0785 BTC Sum4`)."
      },
      {
        "scenario": "Strict $\\le 25\\%$ Market-Volume Cap (`Cap25`) OR Zero-PyTorch CPU Deployment",
        "recommended_slug": "m",
        "recommended_card_number": 37,
        "recommended_title": "Autodrive Tier M",
        "runner_up_slug": "tree",
        "runner_up_slugs": [
          "tree"
        ],
        "why": "Sparser distilled Ridge + $\\mathbb{Z}_2$ linear-leaf trees naturally save rolling 60-second volume quota for sharp dislocations, earning `+3.9148 BTC` (`#m`, `0.67 ms`, `0` neural nets) and `+4.3560 BTC` (`#tree`) on `Cap25 Base` versus `+2.7112 BTC` for uncapped leader `#xl`."
      },
      {
        "scenario": "Multi-Day Pre-Cutoff Archive ($\\le$ `2023-01-30`) · Dual-Venue + 10-Domain News",
        "recommended_slug": "mm96-de-dv",
        "recommended_card_number": 18,
        "recommended_title": "Multi-Day 10-Topic MM96 + Homogeneous DE + Dual-Queue Bellman DP",
        "runner_up_slug": "mood-hjb",
        "runner_up_slugs": [
          "mood-hjb"
        ],
        "why": "Combines 10-domain `MM96` news with coupled two-queue homogeneous DEs and patient 5-stage Bellman `QVI` dynamic programming for `+30.1176 BTC` `Manifest` `1 s Sum4` (`+18.2766 Base`); `#mood-hjb` (`+30.5912 BTC` on `v1+T-2`, `+46.1080 D12`) adds 30–180 s conformal regime shields."
      },
      {
        "scenario": "High Service Fees (`1.75–5.00 bp`) & `50 ms` Network Delay (Multi-Day Pre-Cutoff)",
        "recommended_slug": "resattn-multi-dv",
        "recommended_card_number": 22,
        "recommended_title": "ResAttnHomog Multimodal Transformer + Dual-Queue Bellman DP",
        "runner_up_slug": "scpi",
        "runner_up_slugs": [
          "scpi"
        ],
        "why": "Queue-queried parity cross-attention filters false-alarm chatter for `#1` Fixed-`$0.50` `HF2` (`+5.2211 BTC`), while `#scpi` uses `1.05 s` two-stage stochastic recourse to lead `Manifest` `Combined Stress` (`+2.7345 BTC`) and `Vault-1 D12 Base` (`+23.4447 BTC`)."
      },
      {
        "scenario": "Hard Microsecond Latency ($< 50\\;\\mu\\text{s}$) / Native C++20 & Embedded Execution",
        "recommended_slug": "runtime",
        "recommended_card_number": 30,
        "recommended_title": "ONNX Opset-17 Compiler & C++20 3-Clock Runtime",
        "runner_up_slug": "s",
        "runner_up_slugs": [
          "s"
        ],
        "why": "Compiles all 34 architectures to zero-pickle `ONNX Opset-17` (`3.719 µs` batched) and native `C++20` kernels (`0.792 µs` p50, recovering `+2.88 BTC` vs Python GC lag), paired with `30 KB` distilled linear floor `#s` (`20 µs` full decision step)."
      }
    ],
    "top10": [
      {
        "rank": 1,
        "slug": "xl",
        "card_number": 35,
        "title": "Autodrive Tier XL — Full Supervised Autonomous Stack",
        "award_badge": "#1 Overall 1-Day Shipped Incumbent",
        "family_number": 6,
        "family_label": "Family 6 · Autonomous-Driving Stacks & Online Supervisors",
        "training_scope": "Track A: Fitted on `2023-01-30` alone + causal `BookClock` ($\\ge 31\\text{ s}$) `MOC` & 5-copy paper `FTL` (1-day task-eligible)",
        "headline_metrics": "L26 1 s Sum4: +21.6724 BTC (Base +10.2863 · HF2 +5.8857) | 3 s Sum4: +20.2434 BTC | Cap25 Base: +2.7112 BTC | 42 MB · 2.17 ms CPU",
        "plain_words_why_it_works": "Unites a uniform $1/10$ blend of 9 smooth neural/DE families plus 1 sign-symmetric tree forest (`Equal10`) with a 10-second causal `PAVA` monotone S-curve (`MOC`) and five parallel virtual paper controllers testing caution hurdles $\\{0.00, \\dots, +1.00\\}\\text{ bp}$, handing live control every 30 minutes to the highest-equity copy.",
        "core_math_and_algo": "Degree-1 homogeneous & $\\mathbb{Z}_2$-odd `Equal10` perception $\\to$ 25-bin `BookClock` ($\\ge 31\\text{ s}$) `PAVA` isotonic recalibration (unnormalized USD fit-day prior + matured today) $\\to$ 5-copy settled paper BTC equity $E_j = c_j - q_j / m_t$ `FollowTheLeader` $\\to$ scheduled `HJB` comfort-band impulse control.",
        "honest_limitation": "Uncapped trading consumes `56.3%` of pooled Queue A volume (trailing sparser `Tier M` under a `25%` volume cap: `+2.7112` vs `+3.9148 BTC`), its `+4.21 BTC` 26-day lift over the 9-family reference sits at `[-1.29 .. +9.49] BTC` (`level`), and frozen 2023 inputs read `-1.140 BTC` across 9 blind 2025 fine-grid (`$0.10`) sessions.",
        "when_to_choose": "Default choice whenever training is restricted strictly to one 24-hour session (`2023-01-30`), CPU budget allows `~2.2 ms` per wake, and robust performance across both low-fee and high-fee stress scenarios is required.",
        "mini_icon_svg": "./static/method_icons/xl.svg",
        "diagram_svg": "./static/book_cards/xl.svg"
      },
      {
        "rank": 2,
        "slug": "selector-online",
        "card_number": 42,
        "title": "AdaptiveMethodSelector v2 (Online) — MCS + Paired-EB + BOA + Tail MOC",
        "award_badge": "#2 Automated 1-Day Router & 4/4 Scenario Consistency",
        "family_number": 6,
        "family_label": "Family 6 · Autonomous-Driving Stacks & Online Routers",
        "training_scope": "Track A: Fitted on `2023-01-30` alone + causal `BookClock` `BOAhedge` simplex & tail-slope `MOC` (1-day task-eligible, shipped)",
        "headline_metrics": "L26 1 s Sum4: +21.3376 BTC (Base +10.6650 · HF2 +5.6177) | 3 s Sum4: +18.8993 BTC | 17/26 wins vs Ref (t = 2.83, White RC bootstrap multiple-testing p = 0.0812) | 2.19 ms CPU",
        "plain_words_why_it_works": "Automates ensemble construction from a multi-pillar candidate pool without human hand-picking: eliminates weak models via a stationary-bootstrap Model Confidence Set (`MCS`), discounts correlated clones, shrinks noisy 1-day differences via Paired-Demeaned Empirical Bayes, and adapts simplex weights every 10 s via predictable Bernstein Online Aggregation (`BOAhedge`).",
        "core_math_and_algo": "Successive Halving + 6-block `450 s` purged `OOF` $\\to$ Hansen–Lunde–Nason `MCS` ($\\alpha = 0.20$) + `UPGMA` clone clustering ($\\rho = 0.95$) + Paired-Demeaned Empirical-Bayes prior $\\pi_0$ $\\to$ `BookClock` ($\\ge 31\\text{ s}$) predictable `BOAhedge` ($v_{t,m} \\propto \\pi_{0,m}\\eta_{t,m}\\exp(-\\eta_{t,m}C_{t,m})$) + tail-slope `PAVA` `MOC`.",
        "honest_limitation": "Shows slightly larger drop than `Tier XL` when self-depletion memory triples from `1 s` to `3 s` (`+18.8993` vs `+20.2434 BTC`) because online expert reweighting adjusts forecast combinations without directly shifting the `HJB` controller's entry hurdle.",
        "when_to_choose": "Ideal when screening a large catalog of candidate models automatically on 1 day of data and seeking balanced superiority across all four stress scenarios (`Base`, `Higher Fees`, `50 ms Delay`, and `Combined`).",
        "mini_icon_svg": "./static/method_icons/selector-online.svg",
        "diagram_svg": "./static/book_cards/selector-online.svg"
      },
      {
        "rank": 3,
        "slug": "mm96-de-dv",
        "card_number": 18,
        "title": "Multi-Day 10-Topic MM96 + Homogeneous DE + Dual-Queue Bellman DP",
        "award_badge": "#1 Multi-Day Dual-Venue Base & Overall Multimodal Flagship",
        "family_number": 4,
        "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion & Bellman DP",
        "training_scope": "Track B: Multi-day pre-cutoff training (data $\\le$ `2023-01-30`; NOT eligible under the single-day `2023-01-30` rule)",
        "headline_metrics": "Manifest `$0.10` 26-Session 1 s Sum4: +30.1176 BTC (Base +18.2766 · 3 s +27.9174) | Fixed `$0.50` 1 s Sum4: +27.3010 BTC (20/26 pos.) | D12 Sum4: +45.4369 BTC",
        "plain_words_why_it_works": "Pairs multi-day 10-domain semantic news embeddings (`MM96`) with coupled two-queue homogeneous differential equations that track millisecond lead-lag between Queue A and Queue B, governed by a patient 5-stage Bellman `QVI` (discrete switching-cost dynamic-programming) controller that waits out sub-fee dips rather than churning. Starting from 1-day single-venue pure queue (`+17.47 BTC`), multi-day sample depth lifts single-venue pure queue to `+25.06 BTC` (`+7.59`), adding the second venue lifts dual-venue pure queue to `+29.91 BTC` (`+4.85`), and 10-domain `MM96` news adds `+0.21 BTC` to reach `+30.12 BTC`.",
        "core_math_and_algo": "Receipt-gated 96-channel 10-domain text + coupled two-venue Euler degree-1 Homogeneous DEs ($\\mathbb{Z}_2$ swap error $= 0.0$) $\\to$ 2D Dual-Queue Bellman `QVI` value iteration with $-0.88\\text{ bp}$ patient hold band and `1.05 s` refill-epoch timeout slicing (`~1.4 ms` Py / `< 0.7 ms` C++20 ONNX).",
        "honest_limitation": "Requires multi-day pre-cutoff training data ($\\le$ `2023-01-30`, outside the 1-day eligibility track) plus live dual-venue feeds and point-in-time 10-domain news; trailed `Rung 5` (`+45.8602 BTC`) by `-0.42 BTC` on pre-cutoff `Vault-1 D12` promotion folds.",
        "when_to_choose": "Top choice when multi-day historical archives ($\\le$ cutoff), synchronized two-venue execution (Queue A + Queue B), and point-in-time structured news feeds are all available.",
        "mini_icon_svg": "./static/method_icons/mm96-de-dv.svg",
        "diagram_svg": "./static/book_cards/mm96-de-dv.svg"
      },
      {
        "rank": 4,
        "slug": "l",
        "card_number": 36,
        "title": "Autodrive Tier L — Unsupervised Causal-MOC Fast Stack",
        "award_badge": "#1 Unsupervised 1-Day Stack & Studio Low-Fee Speed Anchor",
        "family_number": 6,
        "family_label": "Family 6 · Autonomous-Driving Stacks & Causal Calibration",
        "training_scope": "Track A: Fitted on `2023-01-30` alone + causal `BookClock` ($\\ge 31\\text{ s}$) 25-bin `PAVA` `MOC` (`supervisor=False`; 1-day task-eligible, shipped)",
        "headline_metrics": "L26 1 s Sum4: +20.4112 BTC (Base +10.5373 · HF2 +4.6010) | 3 s Sum4: +17.8730 BTC | +2.3035 BTC MOC lift over Equal10 | 2.07 ms CPU (388 ms 4-scen)",
        "plain_words_why_it_works": "Runs a single clean comfort-band controller on `Equal10` forecasts calibrated every 10 seconds by a 25-bin monotone S-curve (blending unnormalized fit-day USD prior mass with matured in-day returns), capturing `+0.25 BTC` more low-fee `Base` profit than `Tier XL` with zero shadow-fleet bookkeeping.",
        "core_math_and_algo": "Uniform $1/10$ `Equal10` odd perception $\\to$ `BookClock` ($\\ge 31\\text{ s}$) USD-activity-weighted supported-knot 25-bin Pool Adjacent Violators (`PAVA`) isotonic calibration $\\to$ scheduled `RationalHJBController` with fixed $+0.50\\text{ bp}$ caution shift.",
        "honest_limitation": "Fixed $+0.50\\text{ bp}$ entry hurdle shift cannot dynamically tighten to $+0.75$ or $+1.00\\text{ bp}$ on choppy high-fee sessions, trailing `Tier XL` by `-1.2847 BTC` on `HF2` (`+4.6010` vs `+5.8857 BTC`).",
        "when_to_choose": "Ideal for low-fee `Base` accounts, clean ablation baselines isolating monotone output calibration (`+2.30 BTC` lift), and fast interactive Studio replays.",
        "mini_icon_svg": "./static/method_icons/l.svg",
        "diagram_svg": "./static/book_cards/l.svg"
      },
      {
        "rank": 5,
        "slug": "n6-dv",
        "card_number": 13,
        "title": "1-Day Two-Queue Homogeneous DE + Zero-Gate FiLM Text (N6 DV)",
        "award_badge": "#1 1-Day Multimodal Dual-Venue Architecture",
        "family_number": 3,
        "family_label": "Family 3 · 1-Day Multimodal Text Fusion",
        "training_scope": "Track A: Fitted on 1 paired day alone (`2023-01-30` Queue A + Queue B + receipt-gated text; 1-day task-eligible)",
        "headline_metrics": "Manifest `$0.10` 26-Session 1 s Sum4: +21.2133 BTC (Base +13.4110 · 3 s +19.5693) | Fixed `$0.50` Sum4: +19.3883 BTC | 2-Day Pair: +8.6191 BTC (SV sibling +10.0785)",
        "plain_words_why_it_works": "Tames 1-day text noise by keeping a pure two-queue homogeneous differential-equation trunk intact along an identity highway and multiplying hidden states by a parity-safe $\\mathbb{Z}_2$-even Zero-Gate `FiLM` modulator initialized at exact zero ($\\alpha_s = \\alpha_r = 0$), so headlines act as a selective gain knob only when justified.",
        "core_math_and_algo": "Coupled two-venue Euler degree-1 Homogeneous Multi-DE trunk + receipt-gated (`receipt_utc <= exchange_asof_utc`) `FiLM` highway $f_{\\text{DE}}(x) \\odot (1 + \\mathbf{h}_s \\odot \\tanh(\\alpha_s)\\gamma(m_{\\text{even}})) + \\|x\\|_{\\text{rms}}(\\mathbf{h}_r \\odot \\tanh(\\alpha_r)\\beta(x, m))$ + Dual-Venue Bellman `QVI` DP (`~1.9 ms` CPU).",
        "honest_limitation": "Single-day cross-venue basis calibration (relative price gap $10^4(m^B/m^A - 1)$ estimated on `2023-01-30` alone) caused mild `Base` drag on `2023-02-01` (`+0.6223 DV` vs `+1.4462 BTC SV`), and on single-venue primary `Base` across 26 sessions `N6` trailed pure-queue `N0` slightly (`-0.5024 BTC`) while improving high-fee scenarios.",
        "when_to_choose": "Best choice when training data is strictly limited to a single 24-hour session (`2023-01-30`) yet live dual-venue order books and point-in-time news headlines are available.",
        "mini_icon_svg": "./static/method_icons/n6-dv.svg",
        "diagram_svg": "./static/book_cards/n6-dv.svg"
      },
      {
        "rank": 6,
        "slug": "resattn-multi-dv",
        "card_number": 22,
        "title": "ResAttnHomog Multimodal Transformer + Dual-Queue Bellman DP",
        "award_badge": "#1 Fixed-$0.50 Multi-Day Higher-Fees Stress Specialist",
        "family_number": 4,
        "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion & Cross-Attention",
        "training_scope": "Track B: Multi-day pre-cutoff training (data $\\le$ `2023-01-30`; NOT eligible under the single-day `2023-01-30` rule)",
        "headline_metrics": "Fixed `$0.50` 26-Session HF2: +5.2211 BTC (#1 Fixed High-Fee: +3.4054 Fees1 + +1.8157 Comb) | 1 s Sum4: +24.6555 BTC (3 s +22.5829) | D12 Sum4: +45.5610 BTC",
        "plain_words_why_it_works": "Inverts standard multimodal attention so the normalized live physical queue serves as the Query ($Q$) and 6 credibility-weighted news topic tokens serve as Keys and Values ($K, V$), ignoring irrelevant chatter unless the physical waiting line confirms the topic.",
        "core_math_and_algo": "Two-tower 6-token parity self-attention + unit-sphere 2D ADI-Prony Homogeneous DE + sign-even query $q = u_{\\text{de}}^2$ cross-attending $\\mathbb{Z}_2$-odd news values scaled by $\\|x\\|_{\\text{rms}}$ + high-fee Dual-Queue Bellman `QVI` (`~1.9 ms` Python CPU).",
        "honest_limitation": "Trained on multi-day pre-cutoff sessions ($\\le$ `2023-01-30`, outside 1-day eligibility), and conservative high-fee passivity trades less often in low-fee `Base` than `#mm96-de-dv` (`+13.6335` vs `+16.0066 BTC` Fixed-`$0.50` `Base`).",
        "when_to_choose": "Best suited for multi-day dual-venue deployments facing steep service fees (`1.75–5.00 bp`) and noisy multi-topic news streams where filtering false alarms is paramount.",
        "mini_icon_svg": "./static/method_icons/resattn-multi-dv.svg",
        "diagram_svg": "./static/book_cards/resattn-multi-dv.svg"
      },
      {
        "rank": 7,
        "slug": "ref-tree",
        "card_number": 33,
        "title": "Reference + Sign-Symmetric Linear-Leaf Trees (3 : 1 Ensemble)",
        "award_badge": "#1 Stateless 1-Day Cross-Architecture Blend",
        "family_number": 5,
        "family_label": "Family 5B / 6 · 1-Day Smooth Reference + Symmetric Forests",
        "training_scope": "Track A: Strict 1-day fit on `2023-01-30` alone with pre-declared `0.75 : 0.25` weights and zero online mutation (1-day task-eligible)",
        "headline_metrics": "L26 1 s Sum4: +18.6489 BTC (Base +10.8761 · Comb +1.5782 · 3 s +17.2973) | 2023-02-01 Sum4: +2.4872 BTC (4/4 pos.) | Cap25 Base: +3.4223 BTC (2x ref9)",
        "plain_words_why_it_works": "Combines two genuinely orthogonal function classes—smooth differential-equation/neural operators ($0.75 \\times$ `ref9`) and axis-aligned branch-free sign-symmetric linear-leaf decision trees ($0.25 \\times$ `tree_lin`)—cutting extreme-tail error correlation without fitting fragile stacking weights or mutating state online.",
        "core_math_and_algo": "54 smooth fold models (`ref9`) + 6-bag $\\times$ 200 depth-3 SVD-projected $\\mathbb{Z}_2$ linear-leaf `CompiledForest` evaluated via branch-free 3D `GEMM` (`0.28 ms` marginal cost) + zero-intercept linear calibrator + 1D Bellman `QVI`.",
        "honest_limitation": "Frozen fit-day linear slope cannot bend intraday when volatility-to-return curvature shifts, leaving `-1.76 BTC` behind `Tier L` and `-3.02 BTC` behind `Tier XL` on uncapped `L26`.",
        "when_to_choose": "Best 1-day architecture when deterministic stateless inference is required (for example, parallelized slice scoring with zero morning history buffers).",
        "mini_icon_svg": "./static/method_icons/ref-tree.svg",
        "diagram_svg": "./static/book_cards/ref-tree.svg"
      },
      {
        "rank": 8,
        "slug": "mood-hjb",
        "card_number": 25,
        "title": "MoodTrajectoryHJB — Multi-Horizon Regime Fan & Free-Boundary Control",
        "award_badge": "Best Forward-Looking Regime Free-Boundary Controller",
        "family_number": 5,
        "family_label": "Family 5A · Regime Trajectory HJB & Conformal Control",
        "training_scope": "Track B: Multi-day pre-cutoff training (data $\\le$ `2023-01-30`; NOT eligible under the single-day `2023-01-30` rule)",
        "headline_metrics": "v1+T-2 26-Session 1 s Sum4: +30.5912 BTC (Base +18.0638 · 50 ms +6.2944 · Comb +2.6698 · 3 s +28.3168) | Nested D12 Sum4: +46.1080 BTC | ~12 µs HJB step",
        "plain_words_why_it_works": "Replaces a static thermostat band with a forward-looking Hamilton–Jacobi–Bellman (`HJB`) free boundary driven by 30 s, 60 s, and 180 s regime forecasts and per-regime distribution-free conformal uncertainty bounds—raising entry shields before toxic chop erupts and relaxing entry hurdles during skill-confirmed directional bursts.",
        "core_math_and_algo": "`Market Mood v2` (4-state `SparseJumpSkill` DP + `SwiGLU-TCN` + per-regime Mondrian conformal quantiles) $\\to$ $O(1)$ analytical free-boundary `HJB` band $[L(q_t, s_t), U(q_t, s_t)]$ with exponentially weighted multi-horizon lookahead aim nudge (`Garleanu–Pedersen` target) and `1.05 s` timeout slicing.",
        "honest_limitation": "Multi-day pre-cutoff scope ($\\le$ `2023-01-30`, not 1-day eligible), and sensitive to upstream `Market Mood v2` lineage calibration (on un-retuned cross-lineage point-in-time `v2/N6` bundles, default `patient_timeout_close=True` Bellman `DV` remains safer).",
        "when_to_choose": "Strongest in multi-day dual-venue stacks when sessions alternate sharply between quiet fee traps and sustained multi-minute volatility bursts.",
        "mini_icon_svg": "./static/method_icons/mood-hjb.svg",
        "diagram_svg": "./static/book_cards/mood-hjb.svg"
      },
      {
        "rank": 9,
        "slug": "scpi",
        "card_number": 28,
        "title": "SCPI-QR-V2 — Two-Stage Stochastic Recourse & Supported RL",
        "award_badge": "#1 Multi-Day Vault-1 D12 Base & Combined-Stress Recourse RL",
        "family_number": 5,
        "family_label": "Family 5A · Distributional & Two-Stage Recourse RL",
        "training_scope": "Track B: Offline pre-cutoff episode trajectories (data $\\le$ `2023-01-30`; NOT eligible under the single-day `2023-01-30` rule)",
        "headline_metrics": "Vault-1 D12 Base: +23.4447 BTC (#1 Group-4, +46.3444 Sum4) | 26-Session Combined Stress: +2.7345 BTC (#1 Group-4) | 1 s Sum4: +29.7224 BTC | ~18 µs hook",
        "plain_words_why_it_works": "Avoids all-or-nothing entry gambles and offline RL hallucinations: sends a cautious `75%–85%` fractional probe at $t = 0$, observes real post-fill queue refill `1.05 s` later through a 24-DoF Joseph Kalman filter and non-crossing 64-quantile critic, and executes recourse strictly inside historical state-action support.",
        "core_math_and_algo": "Stage-0 fractional probe $\\to$ 24-DoF Joseph-form Kalman filter + `CausalRevIN` 64-quantile `softplus` head $\\to$ Stage-1 ($t + 1.05\\text{ s}$) 42-basis Mahalanobis-ellipsoid-gated recourse critic (`< 1 µs` native `C++20` in `#rl-pillar`).",
        "honest_limitation": "Multi-day pre-cutoff scope ($\\le$ `2023-01-30`, not 1-day eligible), and cautious `75%–85%` initial probing trades off `-0.3952 BTC` of low-fee 26-session `Sum4` against matched all-in `Teacher_Base` (`+29.7224` vs `+30.1176 BTC`).",
        "when_to_choose": "Best multi-day execution controller when both network wire delay (`50 ms`) and high service fees (`1.75–5.00 bp`) hit simultaneously and post-fill self-impact uncertainty is high.",
        "mini_icon_svg": "./static/method_icons/scpi.svg",
        "diagram_svg": "./static/book_cards/scpi.svg"
      },
      {
        "rank": 10,
        "slug": "m",
        "card_number": 37,
        "title": "Autodrive Tier M — Distilled Zero-Neural & Cap-Resilient Stack (+ Tier S / C++20 Companions)",
        "award_badge": "#1 Shipped Cap25 Autonomy Tier & Best Zero-Neural Stack",
        "family_number": 6,
        "family_label": "Family 6 · Teacher-Student Distillation & Compact Runtimes",
        "training_scope": "Track A: Fitted on `2023-01-30` alone via 6-block purged `OOF` distillation from `Equal10` + causal `MOC` (1-day task-eligible)",
        "headline_metrics": "Cap25 Base: +3.9148 BTC (#2 overall, +1.2036 ahead of XL!) | L26 1 s Sum4: +17.9903 BTC (3 s +15.9667) | 2-Day Pair: +9.5979 BTC | 2.2 MB · 0.67 ms · 0 NNs",
        "plain_words_why_it_works": "Compresses `Equal10`'s `42 MB` 10-family `OOF` wisdom into `2.2 MB` of pure linear Ridge + branch-free $\\mathbb{Z}_2$ trees + causal `MOC` (zero neural networks at runtime), naturally conserving rolling 60-second market-volume quota for crisp breakouts; pairs seamlessly with `30 KB` `Tier S` (`#s`, `20 µs`) and `C++20 ONNX` (`#runtime`, `3.7 µs`).",
        "core_math_and_algo": "6-block `450 s`-purged `Equal10` `OOF` teacher targets $\\to$ Scale-free Ridge + 6-bag $\\mathbb{Z}_2$ linear-leaf `CompiledForest` student + `BookClock` ($\\ge 31\\text{ s}$) 25-bin `PAVA` `MOC` (companions: `#s` `30 KB` single dot product at `0.4 µs`; `#runtime` 34-model `ONNX Opset-17` & `0.79 µs` `C++20`).",
        "honest_limitation": "Dropping the 8 smooth neural/PDE families and 5-copy `FTL` supervisor leaves `-3.6821 BTC` on uncapped `L26` `1 s Sum4` compared to full `Tier XL` (`+17.9903` vs `+21.6724 BTC`, especially in `HF2` `+3.3181` vs `+5.8857 BTC`).",
        "when_to_choose": "Top choice under strict $\\le 25\\%$ market-volume participation caps, sub-millisecond CPU budgets without PyTorch/GPUs (`0.67 ms`), or alongside `#s` (`20 µs`) and `#runtime` (`3.7 µs`) for microsecond `C++20` production.",
        "mini_icon_svg": "./static/method_icons/m.svg",
        "diagram_svg": "./static/book_cards/m.svg"
      }
    ]
  },
  "parts": [
    {
      "part_id": "part1",
      "part_number": 1,
      "part_title": "Part I — Queue Physics, Differential Equations & Same-Day Multimodal Fusion",
      "part_subtitle": "From a single day of digital waiting-line snapshots to scale-free differential equations and text-modulated neural gates",
      "card_start": 1,
      "card_end": 17
    },
    {
      "part_id": "part2",
      "part_number": 2,
      "part_title": "Part II — Multi-Day Topic Fusion, Dynamic Programming, Distributional RL & Symmetric Trees",
      "part_subtitle": "Cards 18–33: 10-Domain Hawkes News Fusion, 5-Minute Huber Routing, Free-Boundary HJB Regime Control, 24-DoF Joseph Kalman + 64-Quantile & Supported Recourse RL, Native C++20/ONNX Runtime, and 1-Day Sign-Symmetric Linear-Leaf Decision Trees",
      "card_start": 18,
      "card_end": 33
    },
    {
      "part_id": "part3",
      "part_number": 3,
      "part_title": "Part III — Autonomous-Driving Stacks, Knowledge Distillation, Online Routers & Scientific Negative Controls",
      "part_subtitle": "Cards 34–50 · Diverse 10-Family Perception, Causal Isotonic Calibration, 5-Copy Paper Supervision, Teacher–Student Compression, Online Simplex Routing & Seven Pre-Registered Negative Controls",
      "card_start": 34,
      "card_end": 50
    }
  ],
  "cards": [
    {
      "slug": "book-homog",
      "card_number": 1,
      "part_number": 1,
      "title": "1-Day Queue + Degree-1 Homogeneous Differential Equations (SV)",
      "readme_name": "1-Day LOB + Homog DE (SV)",
      "family_number": 1,
      "family_id": "family_1",
      "family_label": "Family 1 · 1-Day Queue Dynamics & Flow",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 1 day alone (2023-01-30, 6-block 450 s purged split; 1-day task-eligible)",
      "compute_profile": "Sub-ms PyTorch / ONNX Opset-17 & C++20 inference; ~45 s single-day fit",
      "source_files": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/calibration/calibrator.py",
        "src/trading_olivie/controllers/dp_bellman.py",
        "cpp/include/trading_olivie/calibrator_and_dp.hpp"
      ],
      "benchmark_highlight": "Fitted on 2023-01-30 alone: +1.0269 BTC Base (+1.8617 Sum4) on held-out 2023-02-01, +3.6176 BTC Base (+8.6770 Sum4) on the 2-day pair, and +9.8021 BTC Base (+17.1997 Sum4) across the 26-session monthly panel (Fixed $0.50 receipt book; +17.4664 Sum4 on recorded $0.10 ticks).",
      "diagram_svg": "./static/book_cards/book-homog.svg",
      "mini_icon_svg": "./static/method_icons/book-homog.svg",
      "diagram_title": "1-Day Queue + Degree-1 Homogeneous Differential Equations (book-homog)",
      "diagram_desc": "Architecture diagram for book-homog: 143-dim queue state splits into degree-0 RMS direction gates and bias-free linear PDE operators (ADI-Prony, Telegrapher, Fokker-Planck), recombined homogeneously into √-leverage calibration and Bellman QVI control.",
      "plain_english_summary": "When you train a neural network on a single calm Tuesday where the asset trades near $23,000, what happens two years later when the price is $95,000 or an announcement makes the waiting-line gap (spread) jump 10x wider? Standard neural layers with bias offsets or saturating tanh activations either clip big shocks flat or fire false signals on dead-quiet queues. This method upgrades the single-day waiting-line (Limit Order Book, or LOB) differential-equation ensemble to obey exact Euler degree-1 scale homogeneity, f(c * x) = c * f(x) for every positive scale c > 0, alongside exact buy-sell mirror symmetry, f(-x) = -f(x). Every nonlinear gate reads only the unit-norm direction vector x / ||x||_rms (scale-invariant, degree 0), while every value projection is strictly linear with zero bias (degree 1). Combined with zero-mean RMS standardization, a root-Fisher out-of-block leverage calibrator, and a Bellman dynamic programming comfort-band controller (Quasi-Variational Inequality, or QVI), a single training day transports cleanly across multi-year price and volatility shifts.",
      "real_world_analogy": "Think of an automatic camera lens vs. a spring scale. If a neural layer uses tanh(x), it behaves like an overexposed photo sensor that turns pure white whether a spotlight is 5x or 50x brighter. A degree-1 homogeneous operator behaves like Hooke's ideal spring combined with a compass: the compass reads the exact angle of the push (unit vector x / ||x||_rms) to pick the right stiffness, and the spring stretches in exact 1-to-1 proportion to the push's magnitude ||x||_rms—returning exact zero when nobody pushes.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "1-Day Queue Tape & Zero-Mean RMS Scaler [T x 143]",
          "role": "Extracts 143 features from the 10-rung buy/sell waiting lines and arrival sweeps on 2023-01-30. Standardizes each channel by pooled root-mean-square scale without subtracting a nonzero mean (zero_mu=True) so rescaling x -> c*x is preserved."
        },
        {
          "step": 2,
          "block": "Degree-0 Unit-Direction Gate (x_hat = x / ||x||_rms)",
          "role": "Normalizes each row to unit RMS length so gating MLPs 2*sigmoid(W_g x_hat + b_g) depend purely on queue shape and direction, never saturating on 10-sigma bursts."
        },
        {
          "step": 3,
          "block": "Bias-Free Homogeneous PDE Bank & Head-74",
          "role": "Integrates scale-homogeneous 2D ADI-Prony Laplace sweeps, Telegrapher damped waves, 4th-order Fokker-Planck moments, and UDDO oscillators, projecting onto 74 multi-horizon targets where deeper-rung walk penalties scale linearly with ||h||_rms."
        },
        {
          "step": 4,
          "block": "Purged 6-Block Root-Fisher Leverage Calibrator",
          "role": "Partitions 2023-01-30 into 6 blocks with a 450 s two-sided gap and fits a zero-intercept slope weighted by sqrt(sum w_i p_i^2) so one noisy burst block cannot dominate leverage."
        },
        {
          "step": 5,
          "block": "Single-Venue Bellman QVI Comfort-Band Controller",
          "role": "Compares predicted move against the scenario service fee (0.50 or 1.75 bp) and waiting option value, holding inside a calm no-action band and slicing timeout exits every 1.05 s."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "x, x_m \\in \\mathbb{R}^{143}",
            "meaning": "Zero-mean RMS-standardized waiting-line & flow feature vector at local receipt time $t$, and its buy-sell mirror $x_m$ (swaps buy/sell rungs, negates signed flow)."
          },
          {
            "symbol": "r(x) = \\|x\\|_{\\text{rms}}",
            "meaning": "Exact degree-1 radial amplitude $\\sqrt{\\frac{1}{D}\\sum_{j=1}^D x_j^2 + \\epsilon^2}$ (with $\\epsilon \\to 0$ away from origin)."
          },
          {
            "symbol": "\\hat{x} = x / r(x)",
            "meaning": "Degree-0 unit-RMS direction vector satisfying $\\widehat{c x} = \\hat{x}$ for all $c > 0$."
          },
          {
            "symbol": "W_g, W_v \\in \\mathbb{R}^{W \\times D},\\; b_g \\in \\mathbb{R}^W",
            "meaning": "Gating weights $(W_g, b_g)$ acting on unit direction $\\hat{x}$ and bias-free linear force matrix $W_v$ acting on raw $x$."
          },
          {
            "symbol": "\\Delta t \\in \\mathbb{R}_+",
            "meaning": "Elapsed physical seconds since previous wakeup, mapped to dimensionless step $h(\\Delta t) = \\operatorname{clip}(\\log_2(1 + \\Delta t / 0.10), 0.05, 3.5)$."
          },
          {
            "symbol": "p_b, p_s \\in \\mathbb{R}^{74}",
            "meaning": "Paired Buyer-view ($x$) and Seller-view ($x_m$) 74-channel multi-horizon forecast vectors (`[0:48]` executable edges, `[48:60]` arrival cost $e_0$, `[60:74]` midpoint drift)."
          },
          {
            "symbol": "s_{\\text{cal}} \\in [0.70, 2.55]",
            "meaning": "Zero-intercept out-of-block calibration slope converting dimensionless forecasts to basis points ($10^{-4}$)."
          },
          {
            "symbol": "q_t \\in [-10^6, +10^6],\\; V_t(q_t) \\in \\mathbb{R}",
            "meaning": "Current controller inventory in USD on Queue A (BitMEX, capped at ±$1,000,000) and Bellman continuation value $V_t(q_t)$."
          },
          {
            "symbol": "c_{\\text{scen}} > 0",
            "meaning": "Per-action service fee rate in basis points (`0.50 bp` in Base/50ms; `1.75 bp` in Higher-Fees/Combined)."
          }
        ],
        "equations": [
          {
            "label": "Degree-1 Homogeneous Force x Mobility Layer",
            "latex": "\\operatorname{HomogLayer}(x) = x + 2\\sigma\\!\\big(W_g \\hat{x} + b_g\\big) \\odot (W_v x), \\qquad \\hat{x} = \\frac{x}{\\sqrt{\\frac{1}{D}\\|x\\|_2^2}}",
            "explanation": "Multiplying a scale-invariant gate $2\\sigma(W_g \\hat{x} + b_g)$ by a bias-free linear map $W_v x$ makes the entire residual layer obey $\\operatorname{HomogLayer}(c x) = c \\cdot \\operatorname{HomogLayer}(x)$ for all $c > 0$."
          },
          {
            "label": "Homogeneous Monotone Arrival-Walk Readout (Head-74)",
            "latex": "e_{0,0}(h) = 2\\sigma(W_{t0}\\hat{h} + b_{t0}) \\odot (W_{tv} h), \\qquad \\Delta e_{0,k}(h) = -0.25\\,\\|h\\|_{\\text{rms}}\\,\\operatorname{softplus}(W_{\\text{walk},k}\\hat{h} + b_k) \\le 0",
            "explanation": "Ensures deeper queue rungs $k \\in \\{1,2,4,8,16\\}$ never have higher immediate arrival value than the front rung ($k=0$), while scaling linearly with $\\|h\\|_{\\text{rms}}$ instead of adding a fixed nonzero offset at $h=0$."
          },
          {
            "label": "Exact Z_2 Swap, Passivity & Odd-Drift Projection (project_z2_v3_pair)",
            "latex": "p_{v,0:48}^{\\text{out}} = p_{v,0:48}, \\quad p_{v,48:60}^{\\text{out}} = p_{v,48:60} - \\max\\!\\big(0, \\tfrac{1}{2}(p_{b,48:60} + p_{s,48:60})\\big), \\quad p_{b,60:74}^{\\text{out}} = -p_{s,60:74}^{\\text{out}} = \\tfrac{1}{2}(p_{b,60:74} - p_{s,60:74})",
            "explanation": "Executable edges `[0:48]` combine odd drift and even spread cost ($\\pm\\text{drift} - \\text{cost}$) and already swap cleanly because the shared network evaluates both $x$ and $x_m$; arrival costs `[48:60]` subtract any positive pair mean so immediate round-trip crossing is passive; and pure midpoint drift `[60:74]` (`m_aux`) projects onto the exact odd subspace."
          },
          {
            "label": "Bellman QVI Comfort-Band Optimality",
            "latex": "V_t(q_t) = \\max\\!\\Big\\{V_{t+1}(q_t),\\; \\max_{\\Delta q \\neq 0}\\big[s_{\\text{cal}}\\,\\hat{e}_t(\\Delta q) - c_{\\text{scen}}|\\Delta q| + V_{t+1}(q_t + \\Delta q)\\big]\\Big\\}",
            "explanation": "The controller holds its current inventory $q_t$ unless the calibrated expected edge exceeds the service fee hurdle $c_{\\text{scen}}$ plus the continuation value lost by shifting position."
          }
        ]
      },
      "algorithm_steps": [
        "Extract 143 waiting-line and exponential-decay features $(X, X_m)$ and inter-event gaps $\\Delta t$ on `2023-01-30`; compute pooled zero-mean RMS scale $\\text{std}_j = \\sqrt{\\frac{1}{2}\\operatorname{mean}(X_j^2 + X_{m,j}^2)}$ and divide without mean subtraction.",
        "Split 2023-01-30 into K = 6 contiguous time blocks and delete a 450 s embargo zone before and after each validation block so 300 s target windows and 150 s exponential features have zero overlap.",
        "For each fold, train the degree-1 homogeneous PDE members (Homog ADI-Prony, Telegrapher Wave PDE, 4th-order Fokker-Planck, and Homog UDDO) alongside core anchors using paired Huber + directional correlation loss.",
        "Blend member out-of-block 74-channel forecasts via capped non-negative simplex quadratic programming (w_i <= 0.38, sum_i w_i = 1) across fast (0-3 s), medium (3-30 s), and meso (100-300 s) target bands.",
        "Fit the zero-intercept root-Fisher calibration slope s_cal = sum_b sqrt(den_b) * (num_b / den_b) / sum_b sqrt(den_b) on purged out-of-block predictions for both 5 ms and 50 ms wire delays.",
        "During evaluation, run paired forward_paired(X, X_m, dt), multiply by s_cal and local volatility sigma_t, and step BellmanQVIDPController with 1.05 s patient timeout slicing and mandatory 23:50 UTC flat settlement."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef rms_radius(x: np.ndarray, eps: float = 1e-12) -> np.ndarray:\n    return np.sqrt(np.mean(x * x, axis=-1, keepdims=True) + eps * eps)\n\ndef rms_direction(x: np.ndarray, eps: float = 1e-12) -> np.ndarray:\n    return x / rms_radius(x, eps=eps)\n\ndef sigmoid(z: np.ndarray) -> np.ndarray:\n    return 1.0 / (1.0 + np.exp(-np.clip(z, -40.0, 40.0)))\n\ndef softplus(z: np.ndarray) -> np.ndarray:\n    return np.log1p(np.exp(-np.abs(z))) + np.maximum(z, 0.0)\n\ndef homog_adi_prony_step(x: np.ndarray, dt_s: np.ndarray, params: dict) -> np.ndarray:\n    \"\"\"Degree-1 2D Peaceman-Rachford sweep over 8 streams x 8 relaxation scales.\"\"\"\n    t_len = x.shape[0]\n    grid = x[:, :64].reshape(t_len, 8, 8)\n    taus = np.geomspace(0.1, 300.0, 8)\n    dt_step = np.clip(np.log2(1.0 + dt_s[:, None, None] / 0.10), 0.05, 3.5) * 0.10\n    pole_mod = 1.0 + np.tanh(params[\"dt_gain\"]) * (np.exp(-dt_step / taus) - 0.5)\n    grid = grid * pole_mod  # degree-0 in x * degree-1 grid -> degree-1!\n    g_scale = 2.0 * sigmoid(rms_direction(grid) @ params[\"W_sg\"] + params[\"b_sg\"])\n    h_s = grid + g_scale * (grid @ params[\"W_sv\"])  # W_sv has zero bias\n    h_t = np.swapaxes(h_s, -1, -2)\n    g_chan = 2.0 * sigmoid(rms_direction(h_t) @ params[\"W_cg\"] + params[\"b_cg\"])\n    h_sc = h_s + np.swapaxes(g_chan * (h_t @ params[\"W_cv\"]), -1, -2)\n    flat = h_sc.reshape(t_len, 64)\n    g_out = 2.0 * sigmoid(rms_direction(x[:, :64]) @ params[\"W_og\"] + params[\"b_og\"])\n    return (flat * g_out) @ params[\"W_proj\"]\n\ndef homog_head74_paired(xb: np.ndarray, xs: np.ndarray, dt_s: np.ndarray, params: dict) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Paired Buyer/Seller homogeneous forward pass + exact project_z2_v3_pair.\"\"\"\n    outs = []\n    for v in (xb, xs):\n        h = homog_adi_prony_step(v, dt_s, params)\n        h_dir, r_h = rms_direction(h), rms_radius(h)\n        touch0 = (2.0 * sigmoid(h_dir @ params[\"W_tg\"] + params[\"b_tg\"]) * (h @ params[\"W_tv\"]))[:, :, None]\n        walk_inc = (-0.25 * r_h * softplus(h_dir @ params[\"W_wg\"] + params[\"b_wg\"])).reshape(-1, 2, 5)\n        e0 = np.concatenate([touch0, touch0 + np.cumsum(walk_inc, axis=-1)], axis=-1).reshape(-1, 12)\n        e1 = e0 + (h @ params[\"W_de01\"])\n        drift_m = h @ params[\"W_drift\"]  # 50 channels: 36 increments + 14 midpoint aux\n        outs.append(np.concatenate([e1, drift_m[:, :36], e0, drift_m[:, 36:]], axis=-1))\n    pb, ps = outs[0].copy(), outs[1].copy()\n    exc = np.maximum(0.0, 0.5 * (pb[:, 48:60] + ps[:, 48:60]))\n    pb[:, 48:60], ps[:, 48:60] = pb[:, 48:60] - exc, ps[:, 48:60] - exc\n    rem = np.maximum(0.0, pb[:, 48:60] + ps[:, 48:60])\n    pb[:, 48:60], ps[:, 48:60] = pb[:, 48:60] - rem, ps[:, 48:60] - rem\n    m_odd = 0.5 * (pb[:, 60:74] - ps[:, 60:74])\n    pb[:, 60:74], ps[:, 60:74] = m_odd, -m_odd\n    return pb, ps",
      "pros": [
        "Automatic price-scale and volatility transport: exact f(c*x) = c*f(x) prevents saturation during 10-sigma bursts and avoids false offsets on quiet queues across $17k-$105k price levels.",
        "Trained strictly on a single 24-hour day (2023-01-30) with zero multi-day or external text dependencies, yet improves 2023-02-01 Sum4 from +1.2440 (Rung 1) to +1.8617 BTC (+0.6177 BTC gain under 50 ms delay).",
        "Exports cleanly to zero-pickle safetensors + ONNX Opset-17 and runs in sub-millisecond C++20 alongside native Bellman QVI dynamic programming."
      ],
      "cons": [
        "Historical Fixed-$0.50 replay overstates minimum queue gaps after August 2024 (when Queue A lowered its grid step to $0.10), requiring recorded-tick Exch-AsOf replay (N0 control) for modern spread fidelity.",
        "Single-venue scope caps maximum position at +/-$1.0M on Queue A alone, leaving Queue B (Deribit) capacity untapped.",
        "Zero-mean RMS standardization discards steady nonzero resting-depth offsets that multi-day background models (like TS28) can track explicitly."
      ],
      "conclusion": "Card 01 establishes the core physical principle of Part I: when training data is limited to a single day, baking exact Euler degree-1 homogeneity and buy-sell mirror symmetry directly into differential-equation layers buys far better stress-scenario transfer than adding unconstrained parameters.",
      "student_qa": [
        {
          "question": "Why does subtracting the training-day feature mean (x - mu) / sigma break degree-1 homogeneity?",
          "answer": "If mu != 0, rescaling the raw input by c > 0 gives (c*x - mu)/sigma != c * (x - mu)/sigma. When passed into a linear weight matrix W, that leftover -W*(mu/sigma) acts like a permanent constant bias calibrated to Tuesday's average drift, injecting phantom buy or sell pressure whenever a future day has different volatility. Setting zero_mu=True (dividing by pooled RMS only, while Z2 odd symmetry already makes true odd means zero) keeps S(c*x) = c*S(x) exact."
        },
        {
          "question": "In Head-74, why do we multiply softplus(W_walk * h_hat + b) by ||h||_rms instead of applying softplus directly to W_walk * h?",
          "answer": "Because softplus(0) = ln(2) approx 0.6931 != 0! Applying -0.25 * softplus(W_walk * h) directly produces -0.1733 even when the hidden state h is exact zero, breaking f(c*h) = c*f(h). Evaluating softplus on the unit direction h_hat (always positive, degree 0) and multiplying by the radial norm ||h||_rms (non-negative, degree 1) keeps every deeper-rung increment strictly <= 0 AND exact degree-1 homogeneous."
        },
        {
          "question": "Why use root-Fisher weighting sqrt(den_b) in the 6-block calibrator instead of standard ordinary least squares across the whole day?",
          "answer": "In pooled ordinary least squares, block $b$ gets weight proportional to $\\text{den}_b = \\sum w_i p_i^2$, which scales with variance $\\sigma_b^2$. If one 4-hour block has a $4\\times$ volatility burst, it gets $16\\times$ the regression weight and dominates the entire day's leverage! Weighting per-block slopes by $\\sqrt{\\text{den}_b}$ (proportional to $\\sigma_b$) balances calm and active blocks fairly."
        },
        {
          "question": "In homog_adi_prony_step, why convert physical seconds dt into clip(log2(1 + dt / 0.10), 0.05, 3.5) instead of dt / 0.10 directly, and why doesn't dt break f(c * x, dt) = c * f(x, dt)?",
          "answer": "Real inter-event gaps $\\Delta t$ span seven orders of magnitude—from $10\\text{ }\\mu\\text{s}$ packet bursts to $20\\text{ s}$ quiet lulls! A linear step $\\Delta t / 0.10$ hits $200.0$ on a $20\\text{ s}$ lull, causing stiffness blowups, whereas $\\log_2(1 + \\Delta t / 0.10)$ equals $1.0$ right at the canonical $100\\text{ ms}$ clock, shrinks smoothly toward $0.05$ on bursts, and compresses multi-second gaps below $3.5$. Crucially, homogeneity $f(c \\cdot x, \\Delta t) = c \\cdot f(x, \\Delta t)$ rescales waiting-line feature amplitudes $x \\mapsto c x$ (price/volatility scale), NOT wall-clock seconds $\\Delta t$: $\\Delta t$ is Euler degree $0$ in $x$, so `pole_mod(dt)` multiplies degree-1 `grid` by a scale-free factor and preserves exact degree-1 homogeneity!"
        }
      ],
      "is_top10": false
    },
    {
      "slug": "rung1",
      "card_number": 2,
      "part_number": 1,
      "title": "1-Day Queue + 7-Model Differential-Equation Bank (Rung 1 SV)",
      "readme_name": "1-Day LOB + DE (Rung 1 SV)",
      "family_number": 1,
      "family_id": "family_1",
      "family_label": "Family 1 · 1-Day Queue Dynamics & Flow",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 1 day alone (2023-01-30, 6-block 450 s purged split; 1-day task-eligible)",
      "compute_profile": "7-model horizon-decoupled ensemble; sub-ms C++20/ONNX per member (~1.8 ms full bank)",
      "source_files": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/ensembles.py",
        "src/trading_olivie/controllers/rational_hjb.py",
        "src/trading_olivie/strategy.py"
      ],
      "benchmark_highlight": "Default Quickstart 1-day alias ('olivie/oneday-single-venue'): +2.6832 BTC Base (+7.0603 Sum4) on 2023-01-30, +1.0249 BTC Base (+1.2440 Sum4) on held-out 2023-02-01, and +9.5768 BTC Base (+16.8771 Sum4) on the 26-session monthly panel (1 s depletion).",
      "diagram_svg": "./static/book_cards/rung1.svg",
      "mini_icon_svg": "./static/method_icons/rung1.svg",
      "diagram_title": "1-Day Queue + 7-Model Differential-Equation Bank (rung1)",
      "diagram_desc": "Architecture diagram for Rung 1 SV: 139-dim queue and velocity features feed a 3-branch bank of 7 physics/sequence models blended across fast, medium, and meso horizons into Rational HJB control.",
      "plain_english_summary": "No single differential equation captures every physical motion of a digital waiting line: after a sudden buy sweep, top rungs refill exponentially like heat diffusing (ADI-Prony), midpoints overshoot and bounce back like a damped spring (Kramers-Langevin & UDDO), hidden slicing orders create delayed drag (Mori-Zwanzig memory bath), and shocks travel at finite speed across price rungs (Telegrapher wave). Rung 1 SV combines seven complementary single-day models trained on 139 waiting-line and velocity features from 2023-01-30 alone, blending their predictions with separate non-negative simplex weights for fast (0-3 s), medium (3-30 s), and meso (100-300 s) horizons before routing into a latency-aware Hamilton-Jacobi-Bellman (HJB, thermostat comfort-band) controller.",
      "real_world_analogy": "Imagine forecasting ocean waves hitting a pier using a 3-sensor instrument pod: an accelerometer tracks sub-second chop (fast 0-3 s), a pressure gauge tracks 10-second swells (medium 3-30 s), and a tide float tracks 5-minute drift (meso 100-300 s). Instead of forcing one sensor to guess all three timescales, HorizonDecoupledEnsembleModel assigns each timescale band to the physics models that predict that band most accurately on held-out blocks.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "139-Dim Queue + Velocity Extractor (surg_de139)",
          "role": "Computes 8-stream x 8-pole continuous-time Laplace decays, queue-depth slopes, midpoint velocities, and inter-event gaps dt across 2023-01-30."
        },
        {
          "step": 2,
          "block": "7-Member Physics & Sequence Bank",
          "role": "Evaluates 7 diverse operators on Buyer/Seller mirror pairs: Kramers-Langevin, UDDO, Telegrapher PDE, 2D ADI-Prony, Mori-Zwanzig Bath, Liquid ZOH-CDE SSM, and Ridge."
        },
        {
          "step": 3,
          "block": "3-Band Capped Simplex Horizon Blender [7 x 74]",
          "role": "Fits separate non-negative weights summing to 1 (capped at w_i <= 0.38 for diversity) on fast (cols 0:24, 48:66), medium (cols 24:48, 66:70), and meso (cols 70:74) targets."
        },
        {
          "step": 4,
          "block": "Purged 6-Block Calibrator & Epistemic Spread",
          "role": "Scales ensemble forecasts into basis points across 450 s embargoed folds and computes member disagreement edge_std_bp to penalize ambiguous jumps."
        },
        {
          "step": 5,
          "block": "Single-Venue Rational HJB Controller",
          "role": "Selects optimal order rungs and position steps on Queue A (+/-$1M cap) separately for 5 ms and 50 ms wire delays across the 4 stress accounts."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "M = 7",
            "meaning": "Number of heterogeneous physics, state-space, and linear models in the Rung 1 bank."
          },
          {
            "symbol": "\\hat{P}^{(m)} \\in \\mathbb{R}^{N \\times 74}",
            "meaning": "Purged out-of-block 74-channel forecast matrix from member $m \\in \\{1..M\\}$."
          },
          {
            "symbol": "\\tilde{P} \\in \\mathbb{R}^{N \\times M},\\; \\tilde{r} \\in \\mathbb{R}^N",
            "meaning": "Unit-RMS standardized member predictions and unit-RMS target return vector on a horizon band."
          },
          {
            "symbol": "D = \\operatorname{diag}(w_1, \\dots, w_N)",
            "meaning": "Diagonal matrix of normalized executable-USD sample weights ($\\sum_{i=1}^N w_i = 1$)."
          },
          {
            "symbol": "w^{(b)} \\in \\Delta_{\\text{cap}}(M)",
            "meaning": "Simplex weight vector for horizon band $b \\in \\{\\text{fast}, \\text{med}, \\text{meso}\\}$ with $0 \\le w_m^{(b)} \\le 0.38$ and $\\sum_m w_m^{(b)} = 1$."
          },
          {
            "symbol": "w_{\\text{glob}} \\in \\Delta_{\\text{cap}}(M),\\; \\lambda_2 = 0.25",
            "meaning": "Global 30 s anchor weight vector (shrunk with $\\lambda_{\\text{anc}} = 0.20$) and isotropic ridge diversity penalty $\\lambda_2$."
          },
          {
            "symbol": "\\sigma_{\\text{ens}, t} \\ge 0,\\; \\lambda_{\\text{amb}} \\ge 0",
            "meaning": "Weighted inter-member standard deviation at step $t$ and ambiguity-aversion coefficient widening the no-action band."
          },
          {
            "symbol": "\\theta_{\\text{inv}}(q_t) \\in \\mathbb{R}",
            "meaning": "Inventory shadow-price hurdle shifting the comfort band as position $q_t$ grows toward ±$1,000,000."
          }
        ],
        "equations": [
          {
            "label": "Anchored & Capped Simplex Quadratic Program",
            "latex": "\\min_{w \\in \\Delta_{\\text{cap}}(M)} \\; \\frac{1}{2} w^\\top (\\tilde{P}^\\top D \\tilde{P} + \\lambda_2 I) w - w^\\top \\tilde{P}^\\top D \\tilde{r} + \\frac{\\lambda_{\\text{anc}}}{2}\\|w - w_{\\text{glob}}\\|_2^2",
            "explanation": "Standardizes each member's column to unit RMS ($\\tilde{P}$) so neural vs. linear amplitude differences cannot bias weights, enforces $w_m \\le 0.38$ so at least 3 models stay active, and shrinks band weights toward $w_{\\text{glob}}$."
          },
          {
            "label": "3-Band Horizon-Decoupled Prediction & Epistemic Uncertainty",
            "latex": "\\hat{y}_{t,c} = \\sum_{m=1}^{M} W_{m,c}\\,\\hat{P}^{(m)}_{t,c}, \\qquad \\sigma_{\\text{ens},t,c} = \\sqrt{\\sum_{m=1}^{M} W_{m,c}\\big(\\hat{P}^{(m)}_{t,c} - \\hat{y}_{t,c}\\big)^2}",
            "explanation": "Combines the 7 models column-by-column using the 3-band weight matrix $W \\in \\mathbb{R}^{7 \\times 74}$ while tracking member dispersion $\\sigma_{\\text{ens}}$ in a single pass."
          },
          {
            "label": "Ambiguity-Penalized Rational HJB Entry Rule",
            "latex": "\\text{Act}(\\Delta q) \\iff s_{\\text{cal}}\\,\\hat{e}_{t,\\delta}(\\Delta q) - \\lambda_{\\text{amb}}\\,\\sigma_{\\text{ens},t} - c_{\\text{scen}} > \\theta_{\\text{inv}}(q_t)",
            "explanation": "Requires predicted net move at wire delay $\\delta \\in \\{5\\text{ ms}, 50\\text{ ms}\\}$ to clear service fee $c_{\\text{scen}}$, member disagreement penalty, and current inventory shadow price $\\theta_{\\text{inv}}(q_t)$."
          }
        ]
      },
      "algorithm_steps": [
        "Compute 139 causal waiting-line features (surg_de139) and 6-block 450 s purged splits on 2023-01-30; fit fold-specific Lorentz Soft-Sphere ($x / \\sqrt{1 + \\|x\\|_{\\text{rms}}^2 / c^2}$, linear near zero and smoothly bounded inside radius $c$) and LayerNorm scalers inside each training subset.",
        "Train all 7 candidate architectures across the 6 purged folds to collect leak-free out-of-block Buyer/Seller predictions $\\hat{P}^{(m)} \\in \\mathbb{R}^{N \\times 74}$, then fit full-day checkpoints for deployment.",
        "Normalize each candidate's out-of-block predictions to unit dollar-weighted RMS and compute w_glob on 30 s executable touch returns via 400 steps of projected gradient descent onto {w >= 0 : sum w = 1, w_i <= 0.38}.",
        "Fit dedicated fast (0-3 s), medium (3-30 s), and meso (100-300 s) simplex vectors anchored toward w_glob (anchor_reg = 0.20); prune tiny dust weights w_i < 0.03 and renormalize to sum to 1.",
        "Assemble the (7, 74) weight_matrix buffer, calibrate 5 ms and 50 ms slopes on the blended out-of-block stream, and bind to RationalHJBController on Queue A."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef project_capped_simplex(v: np.ndarray, cap: float = 0.38) -> np.ndarray:\n    \"\"\"Euclidean projection onto {w >= 0 : sum(w) == 1, w_i <= cap} via 44-step bisection.\"\"\"\n    m = len(v)\n    eff_cap = max(cap, 1.0 / m + 1e-6)\n    lo, hi = float(np.min(v)) - 2.0, float(np.max(v)) + 2.0\n    for _ in range(44):\n        mid = 0.5 * (lo + hi)\n        if float(np.clip(v - mid, 0.0, eff_cap).sum()) > 1.0:\n            lo = mid\n        else:\n            hi = mid\n    w = np.clip(v - 0.5 * (lo + hi), 0.0, eff_cap)\n    return w / max(float(w.sum()), 1e-12)\n\ndef fit_band_simplex_weights(\n    pred_mat: np.ndarray, target: np.ndarray, usd_w: np.ndarray,\n    w_anchor: np.ndarray | None = None, l2_reg: float = 0.25, anchor_reg: float = 0.20,\n) -> np.ndarray:\n    \"\"\"Fit diversity-capped simplex weights for one horizon band (pred_mat: [N, M]).\"\"\"\n    m = pred_mat.shape[1]\n    wt = usd_w / max(float(usd_w.sum()), 1e-9)\n    rms = np.sqrt(np.maximum((wt[:, None] * pred_mat * pred_mat).sum(axis=0), 1e-9))\n    p_u = pred_mat / rms[None, :]\n    r_u = target / np.sqrt(max(float((wt * target * target).sum()), 1e-9))\n    reg = l2_reg + (anchor_reg if w_anchor is not None else 0.0)\n    gram = (p_u.T * wt[None, :]) @ p_u + reg * np.eye(m)\n    rhs = p_u.T @ (wt * r_u) + (anchor_reg * w_anchor if w_anchor is not None else 0.0)\n    w = w_anchor.copy() if w_anchor is not None else np.ones(m) / m\n    lr = 1.0 / max(float(np.linalg.eigvalsh(gram).max()), 1e-6)\n    for _ in range(400):\n        w = project_capped_simplex(w - 0.5 * lr * (gram @ w - rhs), cap=0.38)\n    keep = w >= 0.03\n    if int(keep.sum()) < 2:\n        keep[np.argsort(-w)[:2]] = True\n    w = np.where(keep, w, 0.0)\n    return w / float(w.sum())\n\ndef blend_horizon_decoupled(member_preds: np.ndarray, w_fast: np.ndarray, w_med: np.ndarray, w_meso: np.ndarray) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"member_preds: [M, T, 74] -> returns (blended [T, 74], ens_std [T, 74]).\"\"\"\n    w_mat = np.zeros((member_preds.shape[0], 74), dtype=np.float64)\n    w_mat[:, np.r_[0:24, 48:66]] = w_fast[:, None]\n    w_mat[:, np.r_[24:48, 66:70]] = w_med[:, None]\n    w_mat[:, 70:74] = w_meso[:, None]\n    mean_pred = np.einsum(\"mc,mtc->tc\", w_mat, member_preds)\n    diff = member_preds - mean_pred[None, :, :]\n    std_pred = np.sqrt(np.maximum(np.einsum(\"mc,mtc->tc\", w_mat, diff * diff), 0.0))\n    return mean_pred, std_pred",
      "pros": [
        "Clean, reproducible baseline rung ('olivie/oneday-single-venue') demonstrating how 7 distinct physics and sequence priors outperform any individual 1-day model.",
        "Capped simplex projection (w_i <= 0.38) prevents single-fold luck from collapsing the ensemble onto a single high-variance neural network.",
        "Outputs explicit inter-model standard deviation sigma_ens so the controller naturally widens its comfort band during unfamiliar market jumps."
      ],
      "cons": [
        "Legacy Lorentz Soft-Sphere normalization (x / sqrt(1 + ||x||^2 / c^2)) saturates during extreme 10-sigma announcements, trailing homogeneous Card 01 by -0.6177 BTC Sum4 on 2023-02-01 (specifically -0.1835 vs +0.0711 at 50 ms delay).",
        "Evaluating 7 neural/PDE members increases un-distilled CPU latency (~1.8 ms) compared with single-model or linear-distilled tiers.",
        "Single-venue execution leaves cross-exchange capacity unused."
      ],
      "conclusion": "Rung 1 SV is the foundational single-day multi-physics benchmark of tradingOlivie: it proves that decoupling fast, medium, and meso horizons across diverse differential-equation operators yields durable positive performance from one day of data, while motivating the exact scale-homogeneity upgrade of Card 01.",
      "student_qa": [
        {
          "question": "Why standardize each candidate model's predictions to unit RMS before solving the simplex QP?",
          "answer": "Closed-form Ridge predictions typically have smaller raw variance than deep residual networks trained with Huber loss. Because simplex weights are constrained to sum to 1 (sum w_m = 1), an unnormalized QP would artificially favor whichever model outputs larger raw numbers so it can reach the target amplitude! Normalizing to unit RMS makes the simplex allocate weight strictly by correlation and orthogonality, leaving overall amplitude scaling to the calibrator."
        },
        {
          "question": "Why shrink the 100-300 s meso band weights toward the 30 s global anchor (anchor_reg = 0.20)?",
          "answer": "A 24-hour session contains 86,400 seconds, which means there are only 288 non-overlapping 300-second intervals in the entire training day! Fitting 7 unconstrained ensemble weights on ~288 noisy intervals risks severe small-sample overfitting; pulling meso weights toward the much better-conditioned 30 s anchor stabilizes long-horizon drift estimates."
        },
        {
          "question": "How does bisecting the Lagrange multiplier compute exact Euclidean projection onto the capped simplex in 44 iterations?",
          "answer": "By Karush-Kuhn-Tucker (KKT) optimality, the Euclidean projection of v onto {0 <= w_i <= cap, sum w_i = 1} has the exact closed form w_i(mu) = clip(v_i - mu, 0, cap), which is monotonically non-increasing in the scalar shift mu. Bisecting mu 44 times shrinks the bracket by 2^-44 (< 1e-13), finding the machine-exact root sum_i clip(v_i - mu, 0, cap) = 1 without external solvers."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "rung1-dv",
      "card_number": 3,
      "part_number": 1,
      "title": "1-Day Coupled Two-Queue DE & Dual-Venue Control (Track A DV)",
      "readme_name": "1-Day LOB + DE Dual-Venue (Track A DV)",
      "family_number": 1,
      "family_id": "family_1",
      "family_label": "Family 1 · 1-Day Queue Dynamics & Flow",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 1 paired day alone (2023-01-30 Queue A + Queue B; 1-day task-eligible)",
      "compute_profile": "Coupled 7-model DE bank + 2D Dual-Venue HJB/DP solver; ~2.1 ms per paired event",
      "source_files": [
        "src/trading_olivie/controllers/multimodal_dual_hjb.py",
        "src/trading_olivie/controllers/dp_bellman.py",
        "src/trading_olivie/engine/session.py"
      ],
      "benchmark_highlight": "1-day dual-venue preset ('olivie/oneday-champion'): expands 26-session monthly 1 s Sum4 from +16.8771 BTC (single-venue Rung 1) to +20.0101 BTC (+12.7098 BTC Base, +17.9109 BTC at 3 s depletion), while illustrating single-day basis calibration friction on 2023-02-01 (-0.0259 Base).",
      "diagram_svg": "./static/book_cards/rung1-dv.svg",
      "mini_icon_svg": "./static/method_icons/rung1-dv.svg",
      "diagram_title": "Coupled Two-Queue Lead-Lag Differential Equations & 2D Control (rung1-dv)",
      "diagram_desc": "Architecture diagram for Rung 1 Dual-Venue: coupled Queue A (BitMEX) and Queue B (Deribit) exchange lead-lag waves through a cointegrated basis spring into a 7-model DE bank, asymmetric fee gates, and 2D inventory DP.",
      "plain_english_summary": "Suppose two concert ticket platforms sell seats for the exact same show on two independent servers in different cities: Server A charges a tiny 0.50 bp service fee, while Server B charges double in normal mode (1.00 bp) and 5.00 bp under stress, yet Server B often reacts a few milliseconds earlier to big demand bursts. Track A Dual-Venue (rung1-dv) takes the exact same 1-day 7-model differential-equation forecast bank from Card 02 and routes orders across BOTH queues simultaneously (up to +/-$1.0M per server). It models the relative price gap between the two queues as an elastic spring that pulls the lagging server toward the leader, while applying asymmetric fee hurdles and a coupled 2D inventory penalty so the expensive secondary server only fires when expected edge comfortably clears its steeper fee.",
      "real_world_analogy": "Picture driving a hybrid dual-motor vehicle with a high-efficiency main electric motor (Queue A, low friction) and a thirsty turbo booster motor (Queue B, high fuel cost). On gentle highway cruising or expensive fuel scenarios, you keep the booster motor switched off and let its sensors inform the main motor; when a steep hill arrives and the main motor hits its torque cap ($1.0M), you engage the second motor to double your climbing power.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "As-Of Synchronized Dual Queue Tapes (Queue A + Queue B)",
          "role": "Pairs every local wakeup t_recv on Queue A (BitMEX) with the latest already-received snapshot t_recv,B <= t_recv on Queue B (Deribit) with zero future lookahead."
        },
        {
          "step": 2,
          "block": "Coupled Cross-Queue Lead-Lag DE Bank",
          "role": "Extracts the 60 s exponentially smoothed relative price gap (basis deviation) and cross-queue Fick diffusion sweeps inside the 7-model differential-equation bank."
        },
        {
          "step": 3,
          "block": "Venue-Specific Asymmetric Fee Hurdles",
          "role": "Applies 0.50 bp (Base) / 1.75 bp (High-Fee) hurdles on Queue A versus 1.00 bp (Base) / 5.00 bp (High-Fee) hurdles on Queue B, shutting off marginal Queue B churn in stress."
        },
        {
          "step": 4,
          "block": "2D Coupled Inventory HJB / DP Planner (q_A, q_B)",
          "role": "Penalizes total directional risk (q_A + q_B)^2 alongside per-venue exposure while respecting independent +/-$1.0M position caps on each server."
        },
        {
          "step": 5,
          "block": "Synchronized Dual-Queue Execution & [0, 0] Close",
          "role": "Dispatches Immediate-or-Cancel orders to either or both servers and flattens both inventories to exact [0, 0] before 23:50:00 UTC."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "m_t^A, m_t^B > 0",
            "meaning": "Causal depth-weighted midpoint prices ($50k depth) on Queue A (BitMEX) and Queue B (Deribit)."
          },
          {
            "symbol": "g_t,\\; b_t \\in \\mathbb{R}",
            "meaning": "Instantaneous relative gap $10^4(m_t^B / m_t^A - 1)$ and its causal 60 s EWMA equilibrium offset $b_t$ in basis points."
          },
          {
            "symbol": "\\delta b_t \\in [-50, 50]",
            "meaning": "Instantaneous elastic price-gap stretch $g_t - b_{t^-}$ in basis points."
          },
          {
            "symbol": "\\kappa_A, \\kappa_B > 0",
            "meaning": "Cointegrated cross-queue restoring rates pulling the lagging midpoint toward the leader."
          },
          {
            "symbol": "q_A, q_B \\in [-10^6, +10^6]",
            "meaning": "Separate USD inventory holdings on Queue A and Queue B ($q_v' = q_v + \\Delta q_v$), each bounded by ±$1,000,000."
          },
          {
            "symbol": "c_A, c_B > 0,\\; \\lambda_{\\text{net}}, \\lambda_{\\text{leg}} > 0",
            "meaning": "Asymmetric service fees `(0.50, 1.00) bp` Base / `(1.75, 5.00) bp` Stress, plus net and per-leg quadratic risk weights."
          }
        ],
        "equations": [
          {
            "label": "Causal Cross-Queue Elastic Gap (Basis Deviation)",
            "latex": "g_t = 10^4\\!\\left(\\frac{m_t^B}{m_t^A} - 1\\right), \\qquad b_t = e^{-\\Delta t / 60} b_{t-1} + \\big(1 - e^{-\\Delta t / 60}\\big) g_t, \\qquad \\delta b_t = g_t - b_{t^-}",
            "explanation": "Tracks the slow drifting offset $b_t$ between the two servers causally so $\\delta b_t$ isolates fast millisecond lead-lag dislocations without leaking future equilibria."
          },
          {
            "label": "Coupled Two-Queue Cointegrated Drift SDE",
            "latex": "\\begin{bmatrix} dS_t^A \\\\ dS_t^B \\end{bmatrix} = \\begin{bmatrix} +\\kappa_A\\,\\delta b_t \\\\ -\\kappa_B\\,\\delta b_t \\end{bmatrix} dt + \\mu_{\\text{DE}}(x_t^{A,B})\\,dt + \\Sigma^{1/2}\\,dW_t",
            "explanation": "When Queue B surges ahead of Queue A ($\\delta b_t > 0$), the spring term $+\\kappa_A \\delta b_t$ predicts upward catch-up on Queue A while dampening further chasing on Queue B."
          },
          {
            "label": "Coupled 2D Inventory Risk & Asymmetric Fee Objective",
            "latex": "\\max_{\\Delta q_A, \\Delta q_B} \\sum_{v \\in \\{A, B\\}} \\!\\big(\\hat{e}_t^v \\Delta q_v - c_v |\\Delta q_v|\\big) - \\frac{\\lambda_{\\text{net}}}{2}(q_A' + q_B')^2 - \\frac{\\lambda_{\\text{leg}}}{2}\\big((q_A')^2 + (q_B')^2\\big)",
            "explanation": "Balances directional capacity across both servers (up to $2M combined when aligned) against each venue's distinct service fee $c_v$ and joint variance penalty."
          }
        ]
      },
      "algorithm_steps": [
        "Load paired Queue A and Queue B depth-10 recordings; at each wakeup t_recv, compute $50k depth-weighted midpoints m_t^A, m_t^B and update the 60 s causal EWMA offset b_t.",
        "Evaluate the frozen 7-model Rung 1 differential-equation bank on the paired Buyer/Seller states to obtain Queue A edge forecast e_hat^A and derive Queue B adjusted edge e_hat^B = e_hat^A - kappa_B * delta_b_t.",
        "Resolve current scenario fees (c_A, c_B): in Higher-Fees and Combined scenarios where c_B = 5.00 bp (10x Queue A's base fee!), lock Queue B new entries off unless net surplus exceeds c_B + safety margin.",
        "Evaluate the 2D quadratic inventory objective over admissible clip steps (Delta_q_A, Delta_q_B) respecting |q_A + Delta_q_A| <= $1M and |q_B + Delta_q_B| <= $1M.",
        "Submit Immediate-or-Cancel clips to active venues, track in-flight acknowledgments independently per server, and unwind both legs to [0, 0] before 23:50:00 UTC."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef causal_cross_queue_gap_bp(t_ns: np.ndarray, mid_a: np.ndarray, mid_b: np.ndarray, tau_s: float = 60.0) -> np.ndarray:\n    \"\"\"Strictly causal event-time EWMA price-gap stretch delta_b_t in basis points.\"\"\"\n    out = np.zeros(len(t_ns), dtype=np.float64)\n    ema, inited, tau_ns = 0.0, False, tau_s * 1e9\n    for i in range(len(t_ns)):\n        if mid_a[i] <= 0.0 or mid_b[i] <= 0.0:\n            continue\n        raw_gap = (mid_b[i] / mid_a[i] - 1.0) * 1e4\n        if not inited:\n            ema, inited = raw_gap, True\n        else:\n            w = np.exp(-max(0.0, float(t_ns[i] - t_ns[i - 1])) / tau_ns)\n            out[i] = np.clip(raw_gap - ema, -50.0, 50.0)\n            ema = w * ema + (1.0 - w) * raw_gap\n    return out\n\ndef step_dual_queue_controller(\n    edge_a_bp: float, delta_b_bp: float, q_a: int, q_b: int,\n    fee_a_bp: float, fee_b_bp: float, clip_usd: int = 250_000, cap_usd: int = 1_000_000,\n) -> tuple[int, int]:\n    \"\"\"Choose (dq_a, dq_b) USD steps under asymmetric fees and coupled quadratic risk.\"\"\"\n    edge_b_bp = edge_a_bp - 0.35 * delta_b_bp\n    lam_net, lam_leg = 0.45 / (cap_usd ** 2), 0.20 / (cap_usd ** 2)\n    best_gain, best_step = 0.0, (0, 0)\n    cur_pen = 0.5 * lam_net * ((q_a + q_b) ** 2) + 0.5 * lam_leg * (q_a ** 2 + q_b ** 2)\n    cands_b = [0] if (fee_b_bp >= 5.0 and abs(edge_b_bp) < 7.5) else [0, clip_usd, -clip_usd]\n    for dqa in (0, clip_usd, -clip_usd):\n        na = q_a + dqa\n        if abs(na) > cap_usd:\n            continue\n        for dqb in cands_b:\n            nb = q_b + dqb\n            if abs(nb) > cap_usd:\n                continue\n            gross = (edge_a_bp * dqa + edge_b_bp * dqb) * 1e-4 / cap_usd\n            cost = (fee_a_bp * abs(dqa) + fee_b_bp * abs(dqb)) * 1e-4 / cap_usd\n            new_pen = 0.5 * lam_net * ((na + nb) ** 2) + 0.5 * lam_leg * (na ** 2 + nb ** 2)\n            gain = gross - cost - (new_pen - cur_pen)\n            if gain > best_gain + 1e-9:\n                best_gain, best_step = gain, (dqa, dqb)\n    return best_step",
      "pros": [
        "Doubles maximum directional capacity from $1.0M to $2.0M during strong trends, lifting 26-session Base BTC from +9.5768 (SV) to +12.7098 BTC (+3.1330 BTC gain!).",
        "Asymmetric fee gating automatically shields the controller from Queue B's 5.00 bp fee in stress accounts, preserving identical stress resilience to Rung 1 SV.",
        "Causal cross-queue gap tracking captures millisecond price discovery between independent server matching engines."
      ],
      "cons": [
        "Calibrating cross-queue gap thresholds on a single day (2023-01-30) can suffer mild offset shift on the very next central-bank announcement day (FOMC 2023-02-01 Base dipped to -0.0259 BTC vs +1.0249 SV).",
        "Requires simultaneous low-drop recordings from two exchanges; missing secondary packets fall back to single-venue mode.",
        "Higher Queue B base fee (1.00 bp vs 0.50 bp on Queue A) demands twice the minimum forecast edge before the second leg breaks even."
      ],
      "conclusion": "Card 03 shows both the power and the subtlety of coupled two-queue control: adding a second exchange unlocks over +3.1 BTC of extra multi-month trend capacity, but single-day basis calibration must respect steeper secondary fees and cross-day spread shifts.",
      "student_qa": [
        {
          "question": "Why must $\\delta b_t$ subtract the PREVIOUS exponential moving average $b_{t^-}$ before incorporating $g_t$?",
          "answer": "If you update $\\text{ema}_t$ first and then compute $g_t - \\text{ema}_t$, you attenuate the true surprise impulse by a factor of $w = e^{-\\Delta t / \\tau}$, which shrinks toward zero whenever an inactive period has a large inter-event gap $\\Delta t$! Comparing $g_t$ against the strictly prior state $b_{t^-}$ measures the full causal innovation and stays invariant to future events."
        },
        {
          "question": "Why use a $50,000 depth-weighted midpoint instead of the 1-lot top-of-book midpoint for the cross-queue gap?",
          "answer": "On Queue B (where minimum lot size is just $10!), a single tiny $10 offer placed inside the gap shifts the naive top-of-book midpoint without representing real executable liquidity. Averaging across the first $50,000 of resting buy and sell depth filters out $10 dust flicker."
        },
        {
          "question": "Why separate net risk (q_A + q_B)^2 from per-leg risk (q_A^2 + q_B^2) in the 2D controller?",
          "answer": "Because Queue A and Queue B track the exact same underlying asset! Holding +$1M on Queue A and +$1M on Queue B creates $2M of directional exposure ($(q_A + q_B)^2 = 4\\text{M}^2$), whereas holding +$500k on A and -$500k on B has near-zero net price risk but still carries exchange margin and basis risk ($q_A^2 + q_B^2 > 0$). Weighting both terms models both risks cleanly."
        },
        {
          "question": "When Queue A quotes in $100 lots (0.50 bp fee) and Queue B quotes in $10 lots (1.00 bp Base / 5.00 bp Stress fee), why can't we lock an equal-and-opposite risk-free spread (+$1M on A, -$1M on B) whenever |g_t| > 1.5 bp?",
          "answer": "Because inventories on two separate exchange servers DO NOT cross-net—every leg opened must later be closed back to exact `[0, 0]` on its own server by `23:50:00 UTC`! Opening AND closing both legs crosses four times, paying $2 \\times (0.50 + 1.00) = 3.00\\text{ bp}$ of service fees in Base and $2 \\times (1.75 + 5.00) = 13.50\\text{ bp}$ in Higher-Fees/Combined—PLUS crossing two immediate half-spreads ($\\ge 0.5\\text{–}1.5\\text{ bp}$), walking deeper rungs on $1M size, and suffering one-legged execution risk during the `5 ms` or `50 ms` wire delay! Furthermore, slow perpetual funding/basis equilibrium $b_t$ can stay nonzero for hours, so `rung1-dv` uses lead-lag $\\delta b_t$ primarily for directional catch-up rather than naive tiny-spread stat-arb."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "flow-rule",
      "card_number": 4,
      "part_number": 1,
      "title": "Order-Flow v2 Multi-Scale Rule Cascade (`olivie_flow_v2` & `laconic_v14`)",
      "readme_name": "Order-Flow v2 (olivie_flow_v2, Audited v2.2)",
      "family_number": 1,
      "family_id": "family_1",
      "family_label": "Family 1 · 1-Day Queue Dynamics & Flow",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fixed-coefficient rule physics (0 post-2023-01-30 weights; reference scales anchored <= 2023-01-30)",
      "compute_profile": "0.792 us native C++20 kernel / 0.016 ms Python batch; zero GPU or neural weights required",
      "source_files": [
        "src/trading_olivie/models/order_flow.py",
        "src/trading_olivie/controllers/flow_cascade.py",
        "cpp/include/trading_olivie/flow_and_kinematics.hpp",
        "cpp/src/flow_and_kinematics.cpp"
      ],
      "benchmark_highlight": "Checked across 920/920 scenario accounts on recorded $0.10 ticks + Exch-AsOf: olivie_flow_v2 earns +1.7631 BTC Base (+4.8525 Sum4) on the 2-day pair (-2.2128 Sum4 on 26 monthly sessions due to tight-spread turnover), while sparser laconic_v14 earns +2.0637 BTC Base (+2.8996 Sum4) on 26 sessions.",
      "diagram_svg": "./static/book_cards/flow-rule.svg",
      "mini_icon_svg": "./static/method_icons/flow-rule.svg",
      "diagram_title": "Multi-Scale Arrival-Flow Cascade & MPC-QueueSync (flow-rule)",
      "diagram_desc": "Architecture diagram for flow-rule: coalesced sweep packets feed 4 exponential memory filters (0.25s, 1s, 4s, 15s), normalized by trailing liquidity and gated by cross-queue confirmation and MFE trailing ratchets.",
      "plain_english_summary": "What is the simplest, fastest possible physics controller you can build without fitting a single neural network weight? When a wave of aggressive buyers suddenly sweeps through the sell waiting line—say, over $160,000 of immediate buy sweeps within 1 second, confirmed on the second server without opposing sell bursts—the queue rarely stops moving instantaneously. Card 04 packages three pure rule-based arrival-flow cascades (laconic_v14, nextgen_v4_dual_attn, and olivie_flow_v2) into a sub-microsecond (0.792 us) C++20 and Python state machine. It coalesces simultaneous trade packets, integrates signed bursts across 4 decay horizons (0.25 s, 1 s, 4 s, 15 s), scales USD burst hurdles upward during high-turnover bull regimes using an inverse price-impact ('Kyle liquidity') multiplier, latches pre-empted signals across 50 ms wire flights (MPC-QueueSync), and locks in gains using clip-tiered trailing ratchets.",
      "real_world_analogy": "Think of a mechanical floodgate with a ratchet gear on a mountain river. Small ripples under $150,000/s leave the gate shut. When a genuine flash-flood surge hits both upstream gauges in the same direction, the gate steps open one notch at a time (every 2.25 s, up to 5 notches), and a one-way mechanical ratchet locks behind Peak Water Level so if the surge reverses by 22-25 bp, the gate snaps shut to keep what it captured.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Packet Coalescer & Monotone Exch-AsOf Tape",
          "role": "Merges split fills arriving at identical (t_recv, side) into single net/gross USD sweep packets so fragmented prints cannot double-count or distort inter-arrival gaps."
        },
        {
          "step": 2,
          "block": "4-Horizon Exponential Decay Filter Bank",
          "role": "Scans signed sweep USD and top-5 queue pressure across tau in (0.25 s, 1.0 s, 4.0 s, 15.0 s) in exact O(1) memory per event (0.792 us in C++20)."
        },
        {
          "step": 3,
          "block": "Upward Kyle Liquidity Scale (Sweep-Absorption Depth) & Opposition Veto",
          "role": "Adjusts for inverse price-per-dollar impact ('Kyle liquidity'—deeper queues and higher turnover absorb bigger sweeps without moving price) by raising $160k/$145k hurdles up to 2.10x; vetoes if Queue B opposes >=$200k."
        },
        {
          "step": 4,
          "block": "MPC-QueueSync & Clip-Tiered MFE Ratchet",
          "role": "Spaces up to 5 progressive clips by >= 2.25 s, arms trailing profit ratchets (60/25, 57/24, 55/22 bp) suspended during active >$100k continuation sweeps, and latches 50 ms pulses."
        },
        {
          "step": 5,
          "block": "Basis-Point Geometry Execution ($0.10 / $0.50 Safe)",
          "role": "Converts tick offsets into basis-point walk bounds (0.22 bp entry, 2.50 bp close) so order limits behave identically across $0.50 and $0.10 exchange grid steps."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "F_{v,\\tau}(t) \\in \\mathbb{R}",
            "meaning": "Causal exponentially decayed signed USD sweep flow on venue $v \\in \\{0, 1\\}$ at memory scale $\\tau \\in \\{0.25, 1, 4, 15\\}\\text{ s}$."
          },
          {
            "symbol": "S_j \\in \\{-1, +1\\},\\; A_j > 0",
            "meaning": "Sweep direction ($+1$ buy, $-1$ sell) and coalesced USD notional size of packet $j$."
          },
          {
            "symbol": "\\dot{V}_{300\\text{s}}(t),\\; D_{2\\text{bp}}(t) > 0",
            "meaning": "Trailing 300 s gross USD turnover rate ($/s) and resting USD queue depth within $2\\text{ bp}$ of touch."
          },
          {
            "symbol": "s_{\\text{liq}, v}(t) \\in [1.0, 2.10]",
            "meaning": "One-sided upward sweep-absorption ('Kyle liquidity') multiplier anchored to pre-cutoff medians ($5,500/s turnover, $220k near-2bp depth)."
          },
          {
            "symbol": "\\theta_{\\text{long}}, \\theta_{\\text{short}}",
            "meaning": "Base 1 s USD entry burst thresholds ($160,000 Long / $145,000 Short in `olivie_flow_v2`; $150,000 symmetric in `laconic_v14`)."
          },
          {
            "symbol": "k_{\\text{clips}} \\in \\{0..5\\},\\; \\text{PnL}_t^{\\text{bp}} \\in \\mathbb{R}",
            "meaning": "Current number of active staged USD clips and unrealized position gain in basis points."
          },
          {
            "symbol": "M_t^{\\text{MFE}} \\ge 0,\\; (a_k, r_k)",
            "meaning": "Peak unrealized gain (Max Favorable Excursion) and clip-count ratchet arm/trail thresholds: `(60, 25)`, `(57, 24)`, `(55, 22)` bp."
          }
        ],
        "equations": [
          {
            "label": "Exact Causal Exponential Impulse Recurrence",
            "latex": "F_{v,\\tau}(t_i) = e^{-(t_i - t_{i-1})/\\tau}\\,F_{v,\\tau}(t_{i-1}) + \\sum_{j : t_{\\text{recv},j} = t_i} S_j\\,A_j",
            "explanation": "Integrates coalesced sweep packets (signed USD notional $S_j A_j$) in $O(1)$ operations per timestamp with zero prefix drift."
          },
          {
            "label": "One-Sided Upward Kyle-Impact (Sweep-Absorption) Hurdle Scaling",
            "latex": "s_{\\text{liq},0}(t) = \\operatorname{clip}\\!\\left(\\Big(0.75\\,\\frac{\\dot{V}_{300\\text{s}}(t)}{5500} + 0.25\\,\\frac{D_{2\\text{bp}}(t)}{220000}\\Big)^{0.35},\\; 1.0,\\; 2.10\\right)",
            "explanation": "Because price move per dollar of sweep volume shrinks when turnover $\\dot{V}_{300\\text{s}}$ and near-touch queue depth $D_{2\\text{bp}}$ double, $s_{\\text{liq},0}$ raises USD burst thresholds up to $2.10\\times$ in deep bull markets while never relaxing below $1.0\\times$ during thin lulls."
          },
          {
            "label": "Flow-Guarded Clip-Tiered Trailing Ratchet Exit",
            "latex": "\\text{RatchetExit}_t \\iff \\big(k_{\\text{clips}} \\ge 2\\big) \\land \\big(M_t^{\\text{MFE}} \\ge a_k\\big) \\land \\big(M_t^{\\text{MFE}} - \\text{PnL}_t^{\\text{bp}} \\ge r_k\\big) \\land \\big(|F_{0,1\\text{s}}(t)| < 10^5\\big)",
            "explanation": "Locks in multi-clip episode gains once unrealized profit pulls back by $r_k\\text{ bp}$ from its peak $\\ge a_k\\text{ bp}$, unless an active $\\ge$ $100k/s continuation sweep is still pushing in our favor."
          }
        ]
      },
      "algorithm_steps": [
        "Coalesce simultaneous trade prints at identical (recv_ns, side) into net signed USD and gross USD packets on Queue A and Queue B.",
        "Advance 4-scale exponential flow accumulators $F_{v,\\tau}$ ($\\tau \\in \\{0.25, 1.0, 4.0, 15.0\\}\\text{ s}$), trailing 300 s gross turnover rate, 300 s 1-second return volatility `rv_300s_bp`, and 75/90 bp extreme-excursion flip detectors.",
        "Compute effective entry hurdle $\\theta_{\\text{eff}} = \\theta_{\\text{base}} \\cdot ((1 - w_{\\text{reg}}) + w_{\\text{reg}} s_{\\text{liq}}) \\cdot (1.15 \\text{ if high\\_fee else } 1.0)$; in high-fee scenarios, block opens if `rv_300s_bp` $< 0.25\\text{ bp}$ (quiet fee-trap shield).",
        "When flat (`clips == 0`) and $|F_{0,1\\text{s}}| \\ge \\theta_{\\text{eff}}$ without opposing Queue B flow $\\ge$ $200k or opposing 60 s basis stretch $\\ge 0.25\\text{ bp}$, submit clip #1 (and Queue B leg if $|F_{1,1\\text{s}}| \\ge$ $80k).",
        "While holding 1..4 clips, add progressive clips spaced >= 2.25 s apart on fresh bursts; if an order is in flight under 50 ms delay, latch the pulse via MPC-QueueSync and fire on ack.",
        "Exit immediately on a 75/90 bp reversal stop, opposing burst >= $150k, armed MFE trailing ratchet pullback, or 900 s hold timeout."
      ],
      "reimplementation_pseudocode": "import math\nimport numpy as np\n\ndef run_flow_rule_cascade(\n    t_ns: np.ndarray, net_bmx_usd: np.ndarray, net_der_usd: np.ndarray,\n    mid_usd: np.ndarray, near_2bp_depth_usd: np.ndarray, is_high_fee: bool = False,\n) -> np.ndarray:\n    \"\"\"Minimal streaming state machine mirroring FlowCascadeMPCController ('olivie_flow_v2').\"\"\"\n    n = len(t_ns)\n    target_clips = np.zeros(n, dtype=np.int32)\n    f_bmx_1s, f_der_1s, gross_300s = 0.0, 0.0, 5_500.0 * 300.0\n    side, clips, entry_mid, peak_mfe_bp, last_clip_ns, enter_ns = 0, 0, 0.0, 0.0, -(1 << 60), 0\n    arm_map = {2: (60.0, 25.0), 3: (57.0, 24.0), 4: (55.0, 22.0), 5: (55.0, 22.0)}\n\n    for i in range(n):\n        dt_s = 0.0 if i == 0 else max(0.0, float(t_ns[i] - t_ns[i - 1]) * 1e-9)\n        f_bmx_1s = math.exp(-dt_s / 1.0) * f_bmx_1s + float(net_bmx_usd[i])\n        f_der_1s = math.exp(-dt_s / 1.0) * f_der_1s + float(net_der_usd[i])\n        gross_300s = math.exp(-dt_s / 300.0) * gross_300s + abs(float(net_bmx_usd[i]))\n\n        turn_ratio = min(max(max(gross_300s / 300.0, 800.0) / 5_500.0, 0.25), 6.0)\n        depth_ratio = min(max(max(float(near_2bp_depth_usd[i]), 30_000.0) / 220_000.0, 0.25), 6.0)\n        liq_scale = min(max((0.75 * turn_ratio + 0.25 * depth_ratio) ** 0.35, 1.0), 2.10)\n        eff_mult = (0.65 + 0.35 * liq_scale) * (1.15 if is_high_fee else 1.0)\n\n        if side != 0 and mid_usd[i] > 0.0:\n            pnl_bp = side * (mid_usd[i] - entry_mid) / entry_mid * 1e4\n            peak_mfe_bp = max(peak_mfe_bp, pnl_bp)\n            hold_expired = (t_ns[i] - enter_ns) >= int(900.0 * 1e9)\n            opp_burst = (side * f_bmx_1s) <= -150_000.0 * eff_mult\n            ratchet_hit = False\n            if clips in arm_map:\n                arm_bp, trail_bp = arm_map[clips]\n                ratchet_hit = (peak_mfe_bp >= arm_bp) and (peak_mfe_bp - pnl_bp >= trail_bp) and (side * f_bmx_1s < 100_000.0)\n            if hold_expired or opp_burst or ratchet_hit or pnl_bp <= -75.0:\n                side, clips, peak_mfe_bp = 0, 0, 0.0\n\n        if side == 0:\n            if f_bmx_1s >= 160_000.0 * eff_mult and f_der_1s > -200_000.0:\n                side, clips, entry_mid, peak_mfe_bp, enter_ns, last_clip_ns = 1, 1, mid_usd[i], 0.0, int(t_ns[i]), int(t_ns[i])\n            elif f_bmx_1s <= -145_000.0 * eff_mult and f_der_1s < 200_000.0:\n                side, clips, entry_mid, peak_mfe_bp, enter_ns, last_clip_ns = -1, 1, mid_usd[i], 0.0, int(t_ns[i]), int(t_ns[i])\n        elif clips < 5 and (t_ns[i] - last_clip_ns) >= int(2.25 * 1e9):\n            add_thr = (135_000.0 if side == 1 else 130_000.0) * eff_mult\n            if side * f_bmx_1s >= add_thr:\n                clips += 1\n                last_clip_ns = int(t_ns[i])\n        target_clips[i] = side * clips\n    return target_clips",
      "pros": [
        "Sub-microsecond execution (0.792 us in native C++20) with zero neural weights, zero gradient variance, and crystal-clear physical rules.",
        "Strictly separates fixed-coefficient rule presets (laconic_v14, olivie_flow_v2) from learned neural hybrids across 920/920 checked sessions.",
        "Sparser laconic_v14 preset stays profitable across the 26-session monthly panel (+2.0637 Base / +2.8996 Sum4) with zero post-2023-01-30 tuning."
      ],
      "cons": [
        "High-turnover multi-clip olivie_flow_v2 suffers cumulative fee drag in post-2024 compressed `$0.10`-tick markets (-2.2128 BTC Sum4 on 26 monthly sessions despite +4.8525 Sum4 on the 2-day pair).",
        "Fixed shape of exponential burst hurdles cannot capture subtle multi-level passive queue replenishment patterns without a learned readout.",
        "Momentum-following bursts lose money on mean-reverting range-bound days where sweeps immediately snap back."
      ],
      "conclusion": "Card 04 demonstrates both the speed advantage and the structural ceiling of pure arrival-flow rules: ultra-fast burst cascades thrive during directional sweep days (+4.85 Sum4 on the 2-day pair) and sparse holding rules (laconic_v14) survive multi-year regimes, but high-frequency multi-clip rules need learned queue-physics probability calibration in tight-spread markets.",
      "student_qa": [
        {
          "question": "Why is it essential to coalesce trade prints that share the exact same receipt timestamp t_recv before computing exponential flow?",
          "answer": "When one large $300,000 buy sweep walks 8 resting sell orders on the matching server, the feed emits 8 separate trade lines stamped with the exact same t_recv. Processing them sequentially could cross the $160k entry threshold on line 4 and falsely trigger a second 'add clip' or skew packet-count diagnostics on line 8 of the very same atomic order! Summing simultaneous prints into one sweep packet restores physical event atomicity."
        },
        {
          "question": "Why is the liquidity hurdle multiplier s_liq clamped to [1.0, 2.10] instead of allowing it to drop below 1.0 on quiet days?",
          "answer": "During quiet weekend or holiday sessions where average turnover drops to $900/s, allowing s_liq < 1.0 would lower the entry threshold from $160k down to ~$50k. In a quiet market, $50k sweeps are routine random noise that fail to move the midpoint enough to cover service fees—so relaxing hurdles downward creates a classic fee-churn trap."
        },
        {
          "question": "Why did sparser laconic_v14 (+2.8996 Sum4) beat richer multi-clip olivie_flow_v2 (-2.2128 Sum4) over the 26 monthly sessions?",
          "answer": "laconic_v14 holds patiently for 900 s (or 3600 s at 50 ms delay) without tight 22-25 bp ratchet exits and completely disables expensive Queue B orders in high-fee scenarios. In 2024-2025 sessions with tighter spreads, olivie_flow_v2's tighter ratchets exited and re-entered more frequently, paying extra round-trip service fees."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "flow-pillar",
      "card_number": 5,
      "part_number": 1,
      "title": "Order-Flow v2 Pillar (`olivie/flow-cascade-v2`, Hawkes + OddRevIN + RefillGuard)",
      "readme_name": "Order-Flow v2 (\"olivie/flow-cascade-v2\")",
      "family_number": 1,
      "family_id": "family_1",
      "family_label": "Family 1 · 1-Day Queue Dynamics & Flow",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Architecture factory preset ('olivie/flow-cascade-v2'); supports rule-only or 1-day purged neural fit",
      "compute_profile": "O(T * 16) local-window attention + associative scan; ONNX Opset-17 & 0.79 us C++20 flow extractor",
      "source_files": [
        "src/trading_olivie/models/order_flow.py",
        "src/trading_olivie/controllers/flow_cascade.py",
        "src/trading_olivie/adaptive/refill_guard.py",
        "cpp/include/trading_olivie/flow_and_kinematics.hpp"
      ],
      "benchmark_highlight": "Checked across 920/920 scenario sessions (0 violations on Manifest `$0.10` + Exch-AsOf): rule-only laconic_v14 earns +2.0637 Base / +2.8996 Sum4 on 26 monthly sessions, while the 1-day trained neural hybrid olivie_flow_v2_neural earns +1.0081 Base / +4.3214 Sum4 on the 2-day pair.",
      "diagram_svg": "./static/book_cards/flow-pillar.svg",
      "mini_icon_svg": "./static/method_icons/flow-pillar.svg",
      "diagram_title": "Cross-Queue Hawkes Flow + Odd-RevIN Attention + RefillGuard (flow-pillar)",
      "diagram_desc": "Architecture diagram for flow-pillar (olivie/flow-cascade-v2): paired venue flows pass through a contractive 4x4 Hawkes matrix, CausalOddRevIN, even cosine confirmation/spoof gates, OddQKRMSNorm window-16 attention, and RefillGuard.",
      "plain_english_summary": "Card 04 used hand-crafted burst thresholds; Card 05 turns multi-scale cross-queue arrival flow into a full sign-symmetric neural sequence architecture (MultiScaleCrossVenueFlowModel) paired with a physical liquidity-replenishment shield (RefillGuard). First, it couples aggressive sweeps and top-5 arrival-minus-cancellation pressure (Order-Flow Imbalance, or OFI) across both servers via a contractive 4x4 Hawkes self-and-cross excitation matrix (spectral radius < 0.90). Next, CausalOddRevIN blends raw impulses with trailing root-mean-square z-scores so burst magnitudes adapt across years while preserving exact odd symmetry f(-u) = -f(u). A dimensionless cosine-alignment gate amplifies bursts when both servers move together and vetoes single-venue head-fakes ('spoofing'). Finally, OddQKRMSNorm local-window attention (window W = 16) predicts 74-channel edges, and RefillGuard verifies that displayed queue depth has genuinely refilled since our previous fill before staging the next child clip.",
      "real_world_analogy": "Imagine two seismic stations watching for real earthquakes while ignoring a heavy truck driving past Station 1. If Station 1 shakes hard while Station 2 shakes in the opposite direction, the cosine alignment is negative—flagging a local false alarm ('spoof veto'). And before sending a second rescue convoy across a narrow bridge, RefillGuard checks the bridge sensors to confirm the first convoy has cleared and structural capacity has recovered.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "4-Stream x 4-Horizon Flow & Queue Imbalance Stem",
          "role": "Projects inputs without bias into [f_A, f_B, ofi_A, ofi_B] across tau in (0.25, 1.0, 4.0, 15.0 s) and integrates with fluctuation-dissipation gain sqrt(1 - a^2)."
        },
        {
          "step": 2,
          "block": "Contractive 4x4 Hawkes Coupling & CausalOddRevIN",
          "role": "Applies cross-stream excitation I + B (where B = 0.225 * tanh(B_raw), spectral radius < 0.90) and normalizes by trailing causal EMA(u^2) energy (even under u -> -u)."
        },
        {
          "step": 3,
          "block": "Even Cosine Confirmation & Spoof-Veto Gate",
          "role": "Computes cross-queue cosine c_m in [-1, 1] per timescale: c_m > 0 boosts confirmed two-server waves, while c_m < 0 attenuates unconfirmed single-server spikes."
        },
        {
          "step": 4,
          "block": "OddQKRMSNorm Window-16 Attention + RefillGuard",
          "role": "Runs O(T * 16) local attention where odd Q and odd K produce strictly even inner products Q K^T, then gates staged child orders behind RefillGuard replenishment checks."
        },
        {
          "step": 5,
          "block": "Staged Dual-Venue FlowCascadeMPC Execution",
          "role": "Combines optional neural edge (15,000 USD/bp conversion) with receding-horizon clip staging and 1.05 s patient timeout slicing."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "s_{t,m} \\in \\mathbb{R}^4",
            "meaning": "Scanned odd vector $[f_A, f_B, \\text{ofi}_A, \\text{ofi}_B]$ at decay horizon $\\tau_m \\in \\{0.25, 1, 4, 15\\}\\text{ s}$."
          },
          {
            "symbol": "B = 0.225\\tanh(B_{\\text{raw}}) \\in \\mathbb{R}^{4 \\times 4}",
            "meaning": "Contractive Hawkes excitation matrix with row-sum $\\le 0.90 < 1$."
          },
          {
            "symbol": "\\sigma_{t}^2 = \\operatorname{EMA}_{\\le t}(u_t^2)",
            "meaning": "Causal 300 s trailing squared-flow energy (strictly even under $u \\mapsto -u$)."
          },
          {
            "symbol": "c_{t,m} \\in [-1, +1],\\; w_{\\text{veto}} \\in [0, 1]",
            "meaning": "Dimensionless cross-queue cosine alignment (even under sign flip) and single-server spoof-veto weight."
          },
          {
            "symbol": "W = 16",
            "meaning": "Causal local attention window length ($O(T W)$ memory, zero $O(T^2)$ blowup)."
          }
        ],
        "equations": [
          {
            "label": "CausalOddRevIN Regime-Adaptive Normalization",
            "latex": "\\sigma_t^2 = a_t \\sigma_{t-1}^2 + (1 - a_t) u_t^2, \\qquad \\tilde{u}_t = (1 - w)\\,u_t + w\\,\\frac{g \\odot u_t}{\\sqrt{\\sigma_t^2 + \\epsilon}}, \\qquad \\tilde{u}(-u) = -\\tilde{u}(u)",
            "explanation": "Because u_t^2 is strictly even under u -> -u, dividing odd u_t by sqrt(sigma_t^2 + eps) adapts automatically to bull/bear liquidity shifts while preserving exact single-view antisymmetry."
          },
          {
            "label": "Even Cross-Queue Cosine Confirmation & Spoof Veto",
            "latex": "c_{t,m} = \\frac{2\\big(f_{A,m} f_{B,m} + 0.5\\,o_{A,m} o_{B,m}\\big)}{f_{A,m}^2 + f_{B,m}^2 + 0.5(o_{A,m}^2 + o_{B,m}^2) + 10^{-4}}, \\qquad f_{A,m}^{\\text{veto}} = \\big(1 - w_{\\text{veto}}\\max(0, -c_{t,m})\\big) f_{A,m}",
            "explanation": "Products $f_A f_B$ are unchanged when both signs flip ($(-f_A)(-f_B) = +f_A f_B$), so $c_{t,m}$ is an exact even scalar that suppresses opposing-server head-fakes without breaking odd parity."
          },
          {
            "label": "Algebraically Antisymmetric QK-RMSNorm Window Attention",
            "latex": "\\operatorname{Attn}(-h) = \\operatorname{softmax}\\!\\Big(\\tau\\,\\hat{Q}(-h)\\hat{K}(-h)^\\top - \\lambda\\log(1 + 20\\Delta t)\\Big) W_V(-h) = -\\operatorname{Attn}(h)",
            "explanation": "Negating h negates both Q_hat and K_hat, leaving their dot product +Q_hat K_hat^T and softmax weights completely unchanged while negating the bias-free value vector W_V h!"
          }
        ]
      },
      "algorithm_steps": [
        "Project standardized inputs x_t (zero_mu=True) linearly without bias into 16 raw flow/imbalance channels (4 streams x 4 horizons) and scan causally with FDT factor sqrt(1 - exp(-2*dt/tau)).",
        "Apply the contractive 4x4 Hawkes coupling hwk = scanned @ (I + B^T) within each horizon m in {1..4} and normalize via CausalOddRevIN.",
        "Compute even cross-queue cosine $c_{t,m}$, forming 6 interaction channels per horizon: `[f_A, f_B, o_A, o_B, confirmed_cross_odd, spoof_vetoed_A_odd]`.",
        "Concatenate the 24 interaction channels with odd Weber-Fechner compressed inputs asinh(x_t / s), project without bias to width 96, and run 2 OddQKRMSNormCausalFlowBlocks (window = 16, 4 heads).",
        "Project through output OnnxOddAsinh and bias-free linear head to 74 channels; pass edge + CausalFlowTable into FlowCascadeMPCController with enable_refill_guard=True."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef causal_odd_revin(u: np.ndarray, dt_s: np.ndarray, tau_s: float = 300.0, blend: float = 0.55) -> np.ndarray:\n    \"\"\"Strictly causal, odd-symmetric regime normalizer: u has shape [T, D].\"\"\"\n    t_len, dim = u.shape\n    var_ema = np.zeros((t_len, dim), dtype=np.float64)\n    var_ema[0] = 0.5 * (u[0] * u[0]) + 0.5\n    for t in range(1, t_len):\n        a = np.exp(-max(float(dt_s[t]), 1e-6) / tau_s)\n        var_ema[t] = a * var_ema[t - 1] + (1.0 - a) * (u[t] * u[t])\n    u_z = u / np.sqrt(var_ema + 1e-4)\n    return (1.0 - blend) * u + blend * u_z\n\ndef cross_venue_spoof_gate(flow_4d: np.ndarray, veto_w: float = 0.65) -> np.ndarray:\n    \"\"\"flow_4d: [T, 4_taus, 4_streams] -> [T, 24] odd interaction tensor.\"\"\"\n    f_a, f_b = flow_4d[:, :, 0], flow_4d[:, :, 1]\n    o_a, o_b = flow_4d[:, :, 2], flow_4d[:, :, 3]\n    energy = f_a * f_a + f_b * f_b + 0.5 * (o_a * o_a + o_b * o_b) + 1e-4\n    cos_align = np.clip(2.0 * (f_a * f_b + 0.5 * o_a * o_b) / energy, -1.0, 1.0)\n    confirm_even = np.maximum(cos_align, 0.0)  # strictly even\n    spoof_even = np.maximum(-cos_align, 0.0)   # strictly even\n    confirmed_odd = confirm_even * (0.5 * (f_a + f_b) + 0.25 * (o_a + o_b))\n    vetoed_a_odd = (1.0 - veto_w * spoof_even) * f_a\n    out_6d = np.stack([f_a, f_b, o_a, o_b, confirmed_odd, vetoed_a_odd], axis=-1)\n    return out_6d.reshape(flow_4d.shape[0], -1)\n\ndef odd_window_attention_step(h: np.ndarray, w_q: np.ndarray, w_k: np.ndarray, w_v: np.ndarray, win: int = 16) -> np.ndarray:\n    \"\"\"Verify single-view antisymmetry f(-h) == -f(h) on causal window W.\"\"\"\n    t_len, dim = h.shape\n    q = h @ w_q\n    q = q / np.sqrt(np.mean(q * q, axis=-1, keepdims=True) + 1e-8)\n    k = h @ w_k\n    k = k / np.sqrt(np.mean(k * k, axis=-1, keepdims=True) + 1e-8)\n    v = h @ w_v\n    ctx = np.zeros_like(h)\n    for t in range(t_len):\n        lo = max(0, t - win + 1)\n        scores = (q[t : t + 1] @ k[lo : t + 1].T) * 6.0  # even under h -> -h!\n        probs = np.exp(scores - scores.max())\n        probs /= probs.sum()\n        ctx[t] = (probs @ v[lo : t + 1])[0]\n    return ctx",
      "pros": [
        "Enforces exact single-view buy-sell antisymmetry f(-x, dt) = -f(x, dt) before AND after training, not merely via post-hoc pair averaging.",
        "Cosine alignment explicitly distinguishes genuine two-server market sweeps from single-server spoofing or stale-feed divergence.",
        "RefillGuard prevents consecutive child clips from repeatedly hitting a depleted top rung before passive liquidity replenishes."
      ],
      "cons": [
        "Because 'olivie/flow-cascade-v2' is an architecture factory rather than a frozen 18-alias checkpoint, instantiating the neural hybrid requires passing require_champion_weights=False or supplying trained safetensors weights.",
        "Trained purely on short-horizon flow features without multi-minute Bellman QVI value tables, its 26-session standalone edge trails full multi-physics Homog DE ensembles.",
        "Local attention window (W = 16 events) captures sub-second burst geometry; longer memory relies exclusively on the 15 s and 300 s exponential scans."
      ],
      "conclusion": "Card 05 bridges pure rule-based order-flow physics and modern attention architectures, showing how to construct an attention block where every single operation—from reversible variance scaling to QK dot products and spoof-veto gates—preserves exact mathematical sign symmetry.",
      "student_qa": [
        {
          "question": "Why does standard Transformer self-attention break exact odd symmetry f(-h) = -f(h), and what two changes fix it here?",
          "answer": "Standard Linear(d, d, bias=True) layers add nonzero bias vectors b_Q, b_K, b_V, so Q(-h) = -W_Q h + b_Q != -Q(h), making Q(-h)K(-h)^T differ between Buy and Sell views! Setting bias=False on Q, K, V makes Q(-h) = -Q(h) and K(-h) = -K(h), so (-Q)(-K)^T = +Q K^T (identical attention weights!) and multiplying by V(-h) = -V(h) yields exact -Attn(h). Similarly, gating the FFN on squared channel energy h^2 (even) instead of h keeps the FFN exact odd."
        },
        {
          "question": "Why enforce |self_excitation| + |cross_excitation| < 0.95 on the 4x4 Hawkes matrix B?",
          "answer": "In a mutually exciting point process, if the spectral radius rho(B) >= 1, each arrival triggers more than one expected child arrival on average, causing supercritical feedback explosion. Bounding B = 0.225 * tanh(B_raw) caps every row sum strictly below 4 * 0.225 = 0.90 < 1, keeping the coupled 2-server process contractive for all parameter updates."
        },
        {
          "question": "What exact physical problem does RefillGuard prevent during multi-clip execution?",
          "answer": "Suppose our first $250,000 buy clip consumes the entire front sell rung at $23,010.50, and 2.25 seconds later flow is still positive, but only $15,000 of new sell offers have refilled near the touch. Firing another full $250,000 market sweep right away would walk deep into expensive thin rungs! RefillGuard inspects acknowledged fills vs. newly displayed depth and throttles the next clip to what the waiting line actually replenished."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "ridge",
      "card_number": 6,
      "part_number": 1,
      "title": "Mirror-Balanced Dollar-Weighted Closed-Form Ridge (`ridge_langevin`)",
      "readme_name": "ridge_langevin",
      "family_number": 1,
      "family_id": "family_1",
      "family_label": "Family 1 · 1-Day Queue Dynamics & Flow",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 1 day (oneday_purged blocks in exact float64; also ScaleFreeRidge variant)",
      "compute_profile": "0.51 s full fit + eval wall time on CPU; single MatMul in ONNX Opset-17 (< 2 us)",
      "source_files": [
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/scale_free_ridge.py"
      ],
      "benchmark_highlight": "Rank #1 speed-to-accuracy baseline in Quickstart Part 3 Arena (0.51 s wall time, exact 0.0 Z2 swap error, ONNX Opset-17 native), serving both as standalone benchmark and stabilizing linear anchor inside multi-model ensembles and Tier M/S distillations.",
      "diagram_svg": "./static/book_cards/ridge.svg",
      "mini_icon_svg": "./static/method_icons/ridge.svg",
      "diagram_title": "Mirror-Balanced Dollar-Weighted Closed-Form Ridge (ridge)",
      "diagram_desc": "Architecture diagram for ridge_langevin: buyer view X and seller mirror view X_m are stacked into a 2N design matrix, weighted by executable fill dollars W_$, and computed via Cholesky regularized normal equations.",
      "plain_english_summary": "Before trusting any deep differential-equation or attention network, a disciplined engineer always asks: what happens if we fit a clean, regularized straight line to the exact same waiting-line features? Card 06 (RidgeLangevinModel, paired with its volatility-deflated cousin ScaleFreeRidgeModel) computes the global optimum in one closed-form linear-algebra step in exact 64-bit floating point—zero stochastic gradient epochs, zero learning-rate schedules, and zero random-seed variance! By stacking every Buyer snapshot $(+X, Y_{\\text{buy}})$ together with its exact Seller mirror $(X_m, Y_{\\text{sell}})$ and weighting each timestamp by executable fill dollars $W_{\\$}$, the normal equations automatically zero out spurious single-day directional drift while estimating the linearized Ornstein-Uhlenbeck restoring pull around the midpoint.",
      "real_world_analogy": "Fitting a deep neural network to noisy queue snapshots is like sculpting a landscape with thousands of tiny chisel taps—powerful, but sensitive to where you start. RidgeLangevin is like stretching a taut elastic sheet anchored by springs (L2 penalty alpha = 250) across perfectly mirrored left-and-right pins: physics determines one unique equilibrium surface instantaneously via Cholesky matrix factorization.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Mirrored Buyer (+X) & Seller (X_m) Stacking [2N x D]",
          "role": "Stacks N Buyer rows and N Seller-mirrored rows into a 2N design matrix so every odd feature column has exact zero weighted mean and symmetric split covariance."
        },
        {
          "step": 2,
          "block": "Optional Volatility Deflation (ScaleFreeRidge)",
          "role": "Divides price-unit columns (returns, basis_dev, spread) by exp(log_sigma - log_sigma_ref) and clips to [-4, +4] so inputs carry the same volatility units as targets."
        },
        {
          "step": 3,
          "block": "Fill-Dollar Weighted Gram Matrix & Cholesky Solve",
          "role": "Weights each row by executable dollar liquidity w_i, adds Tikhonov penalty alpha = 250 on slopes (and tiny 1e-3 on intercept), and solves in float64."
        },
        {
          "step": 4,
          "block": "Gram-Downdate Purged Cross-Validation (Optional)",
          "role": "Selects per-group penalty alpha from {25 .. 250,000} across 6 purged blocks by subtracting block + embargo Gram matrices from the day total without re-scanning rows."
        },
        {
          "step": 5,
          "block": "Single-MatMul Inference & Z_2 Pair Projection",
          "role": "Stores float32 buffers (weight_mat [D, 74], bias_vec [74]) in safetensors for microsecond y_hat = X @ W + b evaluation and 4-scenario QVI backtesting."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "A = \\begin{bmatrix} X & \\mathbf{1} \\\\ X_m & \\mathbf{1} \\end{bmatrix} \\in \\mathbb{R}^{2N \\times (D+1)}",
            "meaning": "Mirror-augmented design matrix stacking Buyer and Seller views with an intercept column."
          },
          {
            "symbol": "W_{\\$} = \\operatorname{diag}(w_1, \\dots, w_{2N})",
            "meaning": "Normalized positive sample weights proportional to executable USD depth at each timestamp."
          },
          {
            "symbol": "\\alpha = 250.0",
            "meaning": "Tikhonov L2 ridge shrinkage penalty on feature slopes ($10^{-3}$ on the passive arrival-cost intercept)."
          },
          {
            "symbol": "\\Theta = [W^\\top, b^\\top]^\\top \\in \\mathbb{R}^{(D+1) \\times 74}",
            "meaning": "Closed-form linear susceptibility weights $W$ and arrival half-spread offset vector $b$."
          },
          {
            "symbol": "\\ell_t = \\ln \\sigma_t - \\ln \\sigma_{\\text{ref}}",
            "meaning": "Log-volatility shift used in `ScaleFreeRidgeModel` to deflate raw basis-point inputs."
          }
        ],
        "equations": [
          {
            "label": "Mirror-Balanced Dollar-Weighted Normal Equations",
            "latex": "\\Big(A^\\top W_{\\$} A + \\operatorname{diag}(\\alpha, \\dots, \\alpha, 10^{-3})\\Big)\\,\\Theta = A^\\top W_{\\$} \\begin{bmatrix} Y_{\\text{buy}} \\\\ Y_{\\text{sell}} \\end{bmatrix}",
            "explanation": "Computes the exact weighted ridge estimator across all 74 multi-horizon targets simultaneously via one symmetric positive-definite linear solve."
          },
          {
            "label": "Why Mirror Stacking Zeroes Directional Intercept Bias",
            "latex": "x_{m,j} = -x_j \\implies \\sum_{i=1}^{N} w_i (x_{i,j} + x_{m,i,j}) = 0, \\qquad b_k = \\frac{1}{2}\\,\\overline{Y_{\\text{buy},k} + Y_{\\text{sell},k}}",
            "explanation": "Odd directional columns become strictly orthogonal to the intercept column 1, so the intercept b_k captures only the true even arrival cost (<= 0) and zero trend bias!"
          },
          {
            "label": "O(D^3) Purged Leave-Block-Out Gram Downdate",
            "latex": "G_{\\text{train}}^{(-b)} = G_{\\text{total}} - G_{\\text{block } b} - G_{\\text{tail}(b-1)} - G_{\\text{head}(b+1)}",
            "explanation": "Pre-accumulating (D+1)x(D+1) Gram matrices on 3*B segments lets us evaluate every purged fold and every penalty alpha via one eigendecomposition per fold without revisiting N rows."
          }
        ]
      },
      "algorithm_steps": [
        "Sanitize Buyer features X, Seller mirror features X_m, and 74-channel targets (Y_buy, Y_sell) in float64; compute row weights w_row = mean(sample_weights, axis=-1) normalized to mean 1.0.",
        "If using ScaleFreeRidgeModel (deflate=True), undo standardization on price-unit columns, multiply by exp(-clip(ln_sigma - ln_sigma_ref, -6, 6)), re-center/scale on both views, and clip to [-4, +4].",
        "Stack A = [[X, 1], [X_m, 1]] of shape (2N, D+1) and Y_aug = [Y_buy; Y_sell] of shape (2N, 74).",
        "Form the regularized Gram matrix $G = A^\\top W_{\\$} A + \\operatorname{diag}(\\alpha, \\dots, \\alpha, 10^{-3})$ and right-hand side $R = A^\\top W_{\\$} Y_{\\text{aug}}$.",
        "Factor G via np.linalg.solve(G, R) (with lstsq fallback if rank-deficient), copy W = Theta[:-1] and b = Theta[-1] into float32 PyTorch buffers, and project paired predictions via project_z2_v3_pair."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef fit_mirror_weighted_ridge(\n    xb: np.ndarray, xs: np.ndarray, yb: np.ndarray, ys: np.ndarray,\n    wb: np.ndarray | None = None, ws: np.ndarray | None = None, ridge_alpha: float = 250.0,\n) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Exact float64 mirror-balanced RidgeLangevin fit returning (W [D, 74], b [74]).\"\"\"\n    x_aug = np.nan_to_num(np.concatenate([xb.astype(np.float64), xs.astype(np.float64)], axis=0))\n    y_aug = np.nan_to_num(np.concatenate([yb.astype(np.float64), ys.astype(np.float64)], axis=0))\n    if wb is not None and ws is not None:\n        w_raw = np.concatenate([wb.mean(axis=-1), ws.mean(axis=-1)], axis=0).astype(np.float64)\n    else:\n        w_raw = np.ones(len(x_aug), dtype=np.float64)\n    w_norm = np.maximum(np.nan_to_num(w_raw), 1e-6)\n    w_norm = w_norm * (len(x_aug) / max(float(w_norm.sum()), 1e-12))\n\n    ones = np.ones((len(x_aug), 1), dtype=np.float64)\n    design = np.concatenate([x_aug, ones], axis=1)\n    reg = np.full(design.shape[1], max(float(ridge_alpha), 1e-6), dtype=np.float64)\n    reg[-1] = 1e-3  # tiny penalty on even arrival-cost intercept\n    gram = (design.T * w_norm[None, :]) @ design + np.diag(reg)\n    rhs = (design.T * w_norm[None, :]) @ y_aug\n    theta = np.linalg.solve(gram, rhs)\n    return theta[:-1].astype(np.float32), theta[-1].astype(np.float32)\n\ndef predict_mirror_ridge_paired(\n    xb: np.ndarray, xs: np.ndarray, w_mat: np.ndarray, b_vec: np.ndarray,\n) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Fast single-MatMul inference + exact project_z2_v3_pair (74-channel v3 layout).\"\"\"\n    pb = (xb @ w_mat + b_vec[None, :]).copy()\n    ps = (xs @ w_mat + b_vec[None, :]).copy()\n    # [0:48] swap automatically via shared weights; [48:60] passive e0; [60:74] odd m_aux\n    exc = np.maximum(0.0, 0.5 * (pb[:, 48:60] + ps[:, 48:60]))\n    pb[:, 48:60], ps[:, 48:60] = pb[:, 48:60] - exc, ps[:, 48:60] - exc\n    rem = np.maximum(0.0, pb[:, 48:60] + ps[:, 48:60])\n    pb[:, 48:60], ps[:, 48:60] = pb[:, 48:60] - rem, ps[:, 48:60] - rem\n    m_odd = 0.5 * (pb[:, 60:74] - ps[:, 60:74])\n    pb[:, 60:74], ps[:, 60:74] = m_odd, -m_odd\n    return pb, ps",
      "pros": [
        "Deterministic 0.51 s closed-form fit with zero SGD randomness, zero learning-rate tuning, and exact 0.0 buy-sell swap error.",
        "Colinear 10-rung queue depths are cleanly shrunk by Tikhonov regularization (alpha = 250), making it remarkably resilient on small 1-day slices.",
        "ScaleFreeRidge variant eliminates quadratic volatility inflation when moving from calm training days to high-volatility test days."
      ],
      "cons": [
        "Purely static linear combination of pre-extracted features: cannot learn state-dependent damping rates or multiplicative liquidity x flow interactions.",
        "Unclipped standard RidgeLangevin (without volatility deflation) can over-extrapolate raw basis-point columns during 5x volatility spikes.",
        "Pointwise operator ignores inter-event trajectory curvature beyond what exponential Prony input filters already summarize."
      ],
      "conclusion": "Card 06 is every quantitative engineer's sanity anchor: fast, transparent, closed-form, and symmetry-exact—both an indispensable yardstick for testing whether complex neural PDEs earn their keep and a core ingredient inside distilled sub-millisecond production tiers.",
      "student_qa": [
        {
          "question": "Why put a tiny penalty (10^-3) on the last diagonal entry of the Gram matrix instead of penalizing the intercept by alpha = 250?",
          "answer": "For even arrival-cost channels e_0 (cols 48..59), the true physical mean is systematically negative (crossing a 1 bp spread immediately costs -0.5 bp!). Shrinking the intercept heavily toward 0 with alpha = 250 would underestimate immediate crossing cost and trick the controller into over-trading! A tiny 10^-3 keeps the matrix strictly invertible while leaving average spread cost unshrunk."
        },
        {
          "question": "In ScaleFreeRidgeModel, why would an ordinary linear model inflate forecasts by the SQUARE of volatility if price-unit inputs are not deflated?",
          "answer": "The 74 training targets are normalized in units of local volatility sigma_t (target = raw_bp / sigma_t), so at inference time predictions are multiplied back by sigma_t. If an input feature like raw spread or raw return is measured in raw basis points, it ALREADY grows by 3x on a 3x-volatility day—and multiplying the linear output by 3x sigma_t again inflates the basis-point forecast by 3 * 3 = 9x! Dividing price-unit inputs by sigma_t fixes the unit mismatch."
        },
        {
          "question": "How does Gram-matrix downdating compute 6-fold purged cross-validation without looping over the N data rows 6 times?",
          "answer": "Matrix multiplication A^T W A is additive over disjoint row slices! By slicing the day into 3 * 6 = 18 contiguous segments (head embargo, body, tail embargo per block) in a single pass over the data, each fold's training Gram matrix is just G_total minus 3 small (D+1)x(D+1) segment matrices—reducing cross-validation cost from O(B * N * D^2) to O(N * D^2 + B * D^3)."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "kramers",
      "card_number": 7,
      "part_number": 1,
      "title": "Underdamped Position-Velocity Kramers-Langevin SDE (`kramers_langevin_de`)",
      "readme_name": "kramers_langevin_de",
      "family_number": 1,
      "family_id": "family_1",
      "family_label": "Family 1 · 1-Day Queue Dynamics & Flow",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 1 day (oneday_purged splits; default homogeneous_degree1=True)",
      "compute_profile": "O(log2 T) parallel 2x2 scan; 0.89 s Quickstart fit; 28.7 us C++20 ONNX Opset-17 inference",
      "source_files": [
        "src/trading_olivie/models/de_physics.py",
        "cpp/include/trading_olivie/onnx_model_runner.hpp"
      ],
      "benchmark_highlight": "Core continuous-time phase-space SDE ('olivie/kramers-langevin-de'): 0.0 Z2 swap error, 0.0 causal chunk-boundary drift via forward_paired_stateful, and 1.79e-7 max float32 parity diff between PyTorch and C++20 ONNX Opset-17 at 28.7 us latency.",
      "diagram_svg": "./static/book_cards/kramers.svg",
      "mini_icon_svg": "./static/method_icons/kramers.svg",
      "diagram_title": "Underdamped Position-Velocity Kramers-Langevin SDE (kramers)",
      "diagram_desc": "Architecture diagram for kramers_langevin_de: queue state and elapsed dt drive a coupled position-velocity phase-space loop with viscous friction gamma, restoring spring omega^2, Kubo FDT thermal scaling, and Hillis-Steele 2x2 associative scan.",
      "plain_english_summary": "First-order exponential filters (like simple moving averages or diagonal state-space models) can only decay monotonically toward zero—they have position, but no momentum! Yet in a real digital waiting line, a burst of sweeps carries inertial velocity for tens of milliseconds before resting liquidity pushes back like a spring and damps it out. KramersLangevinDEModel integrates Hendrik Kramers' 1940 coupled position-velocity stochastic differential equation (dx = v dt, dv = -gamma v dt - omega^2 x dt + F dt + sigma dW_t) across irregular physical inter-event gaps dt spanning 1 microsecond to 30 seconds. Using an exact 2x2 implicit-velocity matrix resolvent (whose determinant 1 + h*gamma + h^2*omega^2 is strictly > 1 for every gap h > 0!) evaluated in O(log2 T) depth via a Hillis-Steele parallel scan, it captures underdamped momentum at 5-50 ms while decaying smoothly without numerical explosion across 20-second quiet lulls.",
      "real_world_analogy": "Compare a feather in honey (1st-order overdamped: stops the instant you stop pushing) with a car suspension shock absorber hitting a speed bump (2nd-order Kramers-Langevin: tracks both wheel displacement x_t and vertical velocity v_t). During a fast 10 ms bump, wheel momentum carries upward; over a 5-second straightaway, spring stiffness omega^2 and viscous oil damping gamma settle the wheel smoothly back to equilibrium without oscillating forever.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Degree-1 Stem & Irregular Physical Gap dt [B x T x W]",
          "role": "Maps waiting-line inputs via (2*sigmoid(W_g x_hat + b_g)) * (W_in x) and clamps inter-event elapsed seconds dt into [1e-6 s, 30.0 s]."
        },
        {
          "step": 2,
          "block": "State-Dependent Friction gamma(u_hat) & Spring omega^2(u_hat)",
          "role": "Predicts 48 log-spaced damping rates gamma in [0.08, 40.0] s^-1 and restoring frequencies omega in [0.05, 8.0] s^-1 from the degree-0 unit direction u_hat."
        },
        {
          "step": 3,
          "block": "2x2 L-Stable Implicit Resolvent & Kubo Thermal Gain",
          "role": "Forms exact 2x2 transition matrix M_t = (I - h A_t)^-1 and scales velocity shocks by Kubo's fluctuation-dissipation factor sqrt(1 - exp(-2 * gamma * h))."
        },
        {
          "step": 4,
          "block": "O(log2 T) Hillis-Steele 2x2 Parallel Associative Scan",
          "role": "Composes affine pairs (M_hi, b_hi) o (M_lo, b_lo) in logarithmic tree depth (16 loop-free Slice/Mul/Add stages in ONNX Opset-17) followed by HomogSwiGLU FFN."
        },
        {
          "step": 5,
          "block": "Stateful Full-Day Carry & Homogeneous Head-74",
          "role": "Passes (x_last, v_last) across 8,192-event chunks for 0.0 boundary drift and projects onto 74 multi-horizon basis-point channels."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "(x_t, v_t) \\in \\mathbb{R}^{48} \\times \\mathbb{R}^{48}",
            "meaning": "Latent queue displacement $x_t$ and momentum velocity $v_t$ at event step $t$."
          },
          {
            "symbol": "h_t = \\Delta t_t \\in [10^{-6}, 30]",
            "meaning": "Irregular physical time elapsed (in seconds) between event $t-1$ and event $t$."
          },
          {
            "symbol": "\\gamma_t \\in [0.08, 40],\\; \\omega_t \\in [0.05, 8]",
            "meaning": "State-dependent viscous friction rate and harmonic restoring frequency (degree $0$ in $u_t$)."
          },
          {
            "symbol": "F_{\\text{drift}}(u_t),\\; F_{\\text{stoch}}(u_t) \\in \\mathbb{R}^{48}",
            "meaning": "Bias-free deterministic drift force and fluctuation-dissipation kick projected from stem $u_t$."
          },
          {
            "symbol": "\\sigma_{\\text{FDT}}(u_t),\\; W_t",
            "meaning": "Kubo thermal diffusion amplitude and standard 48-dimensional Brownian motion $W_t$."
          },
          {
            "symbol": "M_t \\in \\mathbb{R}^{2 \\times 2},\\; \\Delta_t > 1",
            "meaning": "Per-channel implicit-Euler transition matrix over step $h_t$ with determinant $\\Delta_t = 1 + h_t \\gamma_t + h_t^2 \\omega_t^2 > 1$."
          }
        ],
        "equations": [
          {
            "label": "Continuous-Time Kramers-Langevin Phase-Space SDE",
            "latex": "dx(t) = v(t)\\,dt, \\qquad dv(t) = -\\gamma(\\hat{u}_t)\\,v(t)\\,dt - \\omega(\\hat{u}_t)^2 x(t)\\,dt + F_{\\text{drift}}(u_t)\\,dt + \\sigma_{\\text{FDT}}(u_t)\\,dW_t",
            "explanation": "Couples latent position x and velocity v so millisecond order-flow bursts carry inertial momentum before viscous damping gamma and restoring force omega^2 x pull the trajectory back."
          },
          {
            "label": "Unconditionally L-Stable 2x2 Implicit Resolvent",
            "latex": "M_t = \\left(I - h_t \\begin{bmatrix} 0 & 1 \\\\ -\\omega_t^2 & -\\gamma_t \\end{bmatrix}\\right)^{\\!-1} = \\frac{1}{1 + h_t \\gamma_t + h_t^2 \\omega_t^2}\\begin{pmatrix} 1 + h_t \\gamma_t & h_t \\\\ -h_t \\omega_t^2 & 1 \\end{pmatrix}",
            "explanation": "Unlike explicit Euler (1 - h*gamma, which explodes to -infinity when h*gamma > 2 on a 5-second lull!), M_t smoothly decays toward 0 as h_t -> infinity with zero ringing."
          },
          {
            "label": "Kubo Fluctuation-Dissipation Innovation & Associative Composition",
            "latex": "\\Delta v_t^{\\text{raw}} = h_t F_{\\text{drift}}(u_t) + \\sqrt{1 - e^{-2 h_t \\gamma_t}}\\,F_{\\text{stoch}}(u_t), \\qquad (M_2, b_2) \\circ (M_1, b_1) = (M_2 M_1,\\; M_2 b_1 + b_2)",
            "explanation": "Scaling stochastic kicks by $\\sqrt{1 - e^{-2 h \\gamma}}$ keeps stationary velocity variance bounded as $h_t \\to 0$, while affine matrix-pair associativity evaluates $T$ steps in $\\log_2(T)$ parallel stages."
          }
        ]
      },
      "algorithm_steps": [
        "Compute degree-1 stem representation $u_t \\in \\mathbb{R}^{B \\times T \\times W}$ and unit-RMS direction $\\hat{u}_t = u_t / \\|u_t\\|_{\\text{rms}}$.",
        "Predict per-channel damping gamma_t = exp(log_gmin + log_grange * sigmoid(W_gamma u_hat_t + b_gamma)) and frequency omega_t (bias initialized linearly across fast 25 ms to slow 12 s modes).",
        "Evaluate determinant inv_det = 1 / (1 + h * gamma_t + h^2 * omega_t^2) and the four scalar 2x2 entries (m00, m01, m10, m11) plus Kubo-scaled innovation (b0, b1).",
        "If streaming across day chunks, fold previous carry state (x_prev, v_prev) into step 0: b[:, 0] += M[:, 0] @ [x_prev, v_prev].",
        "Run the Hillis-Steele doubling loop (stride = 1, 2, 4, ..., < T) composing 2x2 matrices and vectors in float32 to obtain full trajectory (x_traj, v_traj).",
        "Concatenate xv = [x_traj, v_traj], apply degree-1 gated residual readout + HomogSwiGLU FFN, and map through homogeneous Head-74."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef parallel_scan_2x2(\n    m00: np.ndarray, m01: np.ndarray, m10: np.ndarray, m11: np.ndarray,\n    b0: np.ndarray, b1: np.ndarray,\n) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"O(log2 T) Hillis-Steele associative scan for s_t = M_t s_{t-1} + b_t (shape [T, S]).\"\"\"\n    t_len = b0.shape[0]\n    c00, c01, c10, c11 = m00.copy(), m01.copy(), m10.copy(), m11.copy()\n    c00[0], c01[0], c10[0], c11[0] = 0.0, 0.0, 0.0, 0.0\n    x0, x1 = b0.copy(), b1.copy()\n    stride = 1\n    while stride < t_len:\n        l00, l01, l10, l11 = c00[:-stride], c01[:-stride], c10[:-stride], c11[:-stride]\n        h00, h01, h10, h11 = c00[stride:], c01[stride:], c10[stride:], c11[stride:]\n        nx0 = h00 * x0[:-stride] + h01 * x1[:-stride] + x0[stride:]\n        nx1 = h10 * x0[:-stride] + h11 * x1[:-stride] + x1[stride:]\n        n00, n01 = h00 * l00 + h01 * l10, h00 * l01 + h01 * l11\n        n10, n11 = h10 * l00 + h11 * l10, h10 * l01 + h11 * l11\n        x0 = np.concatenate([x0[:stride], nx0], axis=0)\n        x1 = np.concatenate([x1[:stride], nx1], axis=0)\n        c00 = np.concatenate([c00[:stride], n00], axis=0)\n        c01 = np.concatenate([c01[:stride], n01], axis=0)\n        c10 = np.concatenate([c10[:stride], n10], axis=0)\n        c11 = np.concatenate([c11[:stride], n11], axis=0)\n        stride <<= 1\n    return x0, x1\n\ndef kramers_langevin_layer(\n    u: np.ndarray, dt_s: np.ndarray, gamma: np.ndarray, omega: np.ndarray,\n    w_drift: np.ndarray, w_stoch: np.ndarray, carry: tuple[np.ndarray, np.ndarray] | None = None,\n) -> tuple[np.ndarray, tuple[np.ndarray, np.ndarray]]:\n    \"\"\"Integrate coupled (x_t, v_t) over irregular dt_s [T] with exact chunk-boundary carry.\"\"\"\n    h = np.clip(dt_s[:, None], 1e-6, 30.0)\n    hg, hw2 = h * gamma[None, :], (h * h) * (omega[None, :] ** 2)\n    inv_det = 1.0 / (1.0 + hg + hw2)\n    m00, m01, m10, m11 = (1.0 + hg) * inv_det, h * inv_det, (-h * (omega[None, :] ** 2)) * inv_det, inv_det\n    fdt_std = np.sqrt(np.maximum(1.0 - np.exp(-2.0 * hg), 1e-8))\n    raw_dv = h * (u @ w_drift) + fdt_std * (u @ w_stoch)\n    b0, b1 = (h * inv_det * raw_dv).copy(), (inv_det * raw_dv).copy()\n    if carry is not None:\n        b0[0] += m00[0] * carry[0] + m01[0] * carry[1]\n        b1[0] += m10[0] * carry[0] + m11[0] * carry[1]\n    x_traj, v_traj = parallel_scan_2x2(m00, m01, m10, m11, b0, b1)\n    return np.concatenate([x_traj, v_traj], axis=-1), (x_traj[-1], v_traj[-1])",
      "pros": [
        "Captures second-order underdamped recoil and inertial momentum across 50 ms wire delays that monotone real-eigenvalue RNNs/SSMs cannot represent.",
        "Unconditionally L-stable across 7 orders of magnitude in inter-event gaps (1 us bursts to 30 s quiet gaps) without explicit-Euler blowup.",
        "Exports as a loop-free 16-stage DAG in ONNX Opset-17 (max float32 diff 1.79e-7, 28.7 us in C++20)."
      ],
      "cons": [
        "Iterative AdamW sequence training takes slightly longer (~0.89 s in Quickstart) than closed-form Cholesky ridge (0.51 s).",
        "In stateless batch calls without forward_paired_stateful, chunk boundaries reset (x_0, v_0) = (0, 0) (use forward_paired_stateful for 0.0 boundary drift).",
        "Models each latent channel's (x, v) pair independently during the scan, relying on the interleaved HomogSwiGLU block to mix across channels."
      ],
      "conclusion": "Card 07 turns classical non-equilibrium statistical mechanics into a rock-solid GPU and C++20 sequence layer: by discretizing position and velocity implicitly and scanning in O(log2 T) depth, it predicts post-sweep bounce versus continuation cleanly across irregular event clocks.",
      "student_qa": [
        {
          "question": "Why does naive explicit Euler discretization dv = -gamma * v * dt blow up on real waiting-line event streams?",
          "answer": "In explicit Euler, $v_t = (1 - h_t \\gamma) v_{t-1}$. A fast channel with damping rate $\\gamma = 25\\text{ s}^{-1}$ (a $40\\text{ ms}$ relaxation timescale) works fine when events arrive every $5\\text{ ms}$ ($1 - 0.125 = 0.875$), but the very first time the market goes quiet for $1.5\\text{ s}$, $1 - 1.5 \\times 25 = -36.5$, multiplying velocity by $-36.5$ and exploding exponentially! The implicit $2 \\times 2$ resolvent divides by $1 + h\\gamma + h^2\\omega^2 > 1$, which shrinks smoothly to $\\approx 0.026$ on that same $1.5\\text{ s}$ lull."
        },
        {
          "question": "What goes wrong on sub-millisecond bursts if you omit the Kubo Fluctuation-Dissipation factor sqrt(1 - exp(-2 * h * gamma))?",
          "answer": "If you inject unscaled unit innovations $+F_{\\text{stoch}}(u_t)$ on every packet arrival, then when 500 packets arrive within $1\\text{ ms}$ ($h \\to 0$, decay $e^{-h\\gamma} \\to 1$), those 500 kicks sum up almost without decay, causing hidden-state variance to explode like $O(1 / h)$! Scaling by $\\sqrt{1 - e^{-2 h \\gamma}} \\approx \\sqrt{2 h \\gamma}$ matches exact Ornstein-Uhlenbeck Brownian sampling so variance stays independent of packet arrival rate."
        },
        {
          "question": "How can a sequential recurrence $s_t = M_t s_{t-1} + b_t$ be computed in parallel in $O(\\log_2 T)$ depth?",
          "answer": "Although applying $M_t$ to a vector $s_{t-1}$ looks sequential, function composition of affine maps $f_t(s) = M_t s + b_t$ is strictly ASSOCIATIVE: $f_3(f_2(f_1(s))) = (f_3 \\circ f_2)(f_1(s))$ where $(M_{\\text{hi}}, b_{\\text{hi}}) \\circ (M_{\\text{lo}}, b_{\\text{lo}}) = (M_{\\text{hi}} M_{\\text{lo}},\\; M_{\\text{hi}} b_{\\text{lo}} + b_{\\text{hi}})$. Hillis-Steele prefix doubling combines neighbors at strides $1, 2, 4, 8, \\dots$ across all $T$ steps simultaneously on SIMD/GPU."
        },
        {
          "question": "In parallel_scan_2x2, why do we zero out c00[0] = c01[0] = c10[0] = c11[0] = 0.0 at index 0 before the Hillis-Steele loop, and how do we pass (x_prev, v_prev) across 8,192-row chunks without boundary drift?",
          "answer": "Before entering `parallel_scan_2x2`, step $0$ already folds the incoming carry state `carry = (x_prev, v_prev)` directly into `b0[0] += m00[0]*x_prev + m01[0]*v_prev` and `b1[0] += m10[0]*x_prev + m11[0]*v_prev` (or starts from $(0, 0)$ on chunk $0$). That means $(b_0[0], b_1[0])$ IS ALREADY the exact state $s_0$! Setting $C_0 = 0$ turns step $0$ into a constant reset map $f_0(s_{-1}) = 0 \\cdot s_{-1} + s_0 = s_0$, so every prefix composition $(M_{t:1}, b_{t:1}) \\circ (0, s_0) = (0,\\; M_{t:1} s_0 + b_{t:1})$ outputs the exact state $s_t$ in `(x0[t], x1[t])`—giving `0.0` floating-point drift between one full-day scan and sequential 8,192-row chunks!"
        }
      ],
      "is_top10": false
    },
    {
      "slug": "telegraph",
      "card_number": 8,
      "part_number": 1,
      "title": "Hyperbolic Finite-Speed Telegrapher Wave PDE (`telegrapher_advection_pde`)",
      "readme_name": "telegrapher_advection_pde",
      "family_number": 1,
      "family_id": "family_1",
      "family_label": "Family 1 · 1-Day Queue Dynamics & Flow",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 1 day (oneday_purged splits; default homogeneous_degree1=True)",
      "compute_profile": "3 Crank-Nicolson IMEX steps on an 8x8 lattice; 0.60 s Quickstart fit; ONNX Opset-17 native",
      "source_files": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/modeling_utils.py"
      ],
      "benchmark_highlight": "Hyperbolic wave PDE member of both 1-Day Queue + Homog DE (Card 01) and Multi-Day Homog DE-4 (Card 09): 0.60 s wall time in Quickstart Part 3, exact 0.0 Z2 swap error, and strict discrete wave-energy decay (0.0 passivity violations).",
      "diagram_svg": "./static/book_cards/telegraph.svg",
      "mini_icon_svg": "./static/method_icons/telegraph.svg",
      "diagram_title": "Hyperbolic Finite-Speed Telegrapher Wave PDE (telegraph)",
      "diagram_desc": "Architecture diagram for telegrapher_advection_pde: lifts inputs onto an 8x8 stream-scale lattice (U, W=dU/dt), propagates shocks at finite wave speed c=sqrt(D/tau_r) with skew-symmetric cross-queue advection and Crank-Nicolson implicit damping.",
      "plain_english_summary": "Standard diffusion equations (like the heat equation dU/dt = D d^2U/dx^2) have a famous unphysical flaw: infinite propagation speed—a drop of ink at x = 0 instantaneously makes concentration nonzero at x = 1,000! On real electronic servers separated by fiber-optic cables and discrete price rungs, shocks travel at a strictly FINITE wave speed (~5-50 ms). TelegrapherAdvectionPDEModel replaces parabolic diffusion with the Cattaneo-Vernotte hyperbolic Telegrapher wave PDE across an 8-stream by 8-scale microstructure grid. By introducing a relaxation time tau_r (~50 ms), shocks advance inside a finite-speed wave cone c_wave = sqrt(D / tau_r) with directed cross-server advection (seeded from Queue B toward Queue A) and exponential attenuation, stepped via an unconditionally energy-stable Crank-Nicolson midpoint solver.",
      "real_world_analogy": "Flicking one end of a heavy garden hose sends a crisp ripple traveling down the hose at a finite speed while friction gradually shrinks the ripple's height—the far end of the hose does NOT move at t = 0.0001 s! That traveling, damped ripple is Oliver Heaviside's Telegrapher equation (originally derived in 1876 to describe electrical pulses traveling down undersea telegraph cables with finite speed and resistance).",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "8-Stream x 8-Scale Grid Lift (U^0, W^0 = dU/dt)",
          "role": "Reshapes the leading 64 Prony Laplace channels (8 venue/flow streams x 8 poles 0.1..300 s) plus bias-free linear lifts into initial wave field U^0 and velocity W^0."
        },
        {
          "step": 2,
          "block": "State-Dependent Wave Speeds & Skew-Symmetric Advection",
          "role": "Computes bounded advection speeds c(u_hat) in [-3.5, +3.5] and applies skew-symmetric cross-stream transport K_adv = 0.5*(A - A^T) seeded for Queue B -> Queue A lead-lag."
        },
        {
          "step": 3,
          "block": "Negative-Semidefinite Neumann Scale & Channel Laplacians",
          "role": "Applies zero-flux Neumann finite-difference Laplacian L_2 <= 0 across scales and factored -G^T G <= 0 across streams so diffusion strictly dissipates energy."
        },
        {
          "step": 4,
          "block": "3-Step Crank-Nicolson Implicit Wave Integrator",
          "role": "Treats wave damping alpha*W and diagonal Laplacian stiffness implicitly via exact scalar denominator > 1, preventing Courant-Friedrichs-Lewy (CFL) step-size blowup."
        },
        {
          "step": 5,
          "block": "Degree-1 Homogeneous SwiGLU & Head-74 Readout",
          "role": "Flattens final (U, W) wave states [128], gates by unit-RMS direction, refines through HomogSwiGLU blocks, and outputs 74 Z2-symmetric multi-horizon forecasts."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "U(c, s, t),\\; W = \\partial_t U \\in \\mathbb{R}^{8 \\times 8}",
            "meaning": "Wave amplitude field and wave velocity field across 8 streams $c$ and 8 log-timescales $s$."
          },
          {
            "symbol": "\\tau_r \\in [0.005, 5.0]\\text{ s}",
            "meaning": "Learnable Cattaneo relaxation time per grid cell (initialized at $0.05\\text{ s} = 50\\text{ ms}$ wire scale)."
          },
          {
            "symbol": "\\alpha = (1 + \\gamma \\tau_r) / \\tau_r > 0",
            "meaning": "Effective hyperbolic wave attenuation rate combining intrinsic damping $\\gamma > 0$ and $\\tau_r$."
          },
          {
            "symbol": "D \\ge 0,\\; S(u) \\in \\mathbb{R}^{8 \\times 8}",
            "meaning": "Non-negative wave diffusivity $D$ (giving wavefront speed $c_{\\text{wave}} = \\sqrt{D / \\tau_r}$) and bias-free source $S(u)$."
          },
          {
            "symbol": "K_{\\text{adv}} = \\tfrac{1}{2}(A - A^\\top),\\; L_{\\text{ch}} = -G^\\top G \\preceq 0",
            "meaning": "Skew-symmetric $8 \\times 8$ cross-channel advection generator and negative-semidefinite channel graph Laplacian."
          },
          {
            "symbol": "R(U^k) \\in \\mathbb{R}^{8 \\times 8},\\; \\mu_{\\text{diag}} \\ge 0",
            "meaning": "Spatial wave force $D\\,\\Delta U^k - c(\\hat{u})\\cdot\\nabla U^k + S(u)$ and non-negative diagonal Laplacian stiffness $\\mu_{\\text{diag}}$."
          }
        ],
        "equations": [
          {
            "label": "2D Cattaneo-Vernotte Hyperbolic Telegrapher PDE",
            "latex": "\\tau_r \\frac{\\partial^2 U}{\\partial t^2} + (1 + \\gamma \\tau_r)\\frac{\\partial U}{\\partial t} + c(\\hat{u}) \\cdot \\nabla U = D\\,\\Delta U + S(u)",
            "explanation": "Adding tau_r * d^2U/dt^2 turns infinite-speed diffusion into a damped wave with finite wavefront speed c_wave = sqrt(D / tau_r) and directed transport c(u_hat)."
          },
          {
            "label": "Unconditionally Energy-Stable Crank-Nicolson Midpoint Update",
            "latex": "W^{k+1} = \\frac{\\big(1 - \\tfrac{h\\alpha}{2} - \\tfrac{h^2 \\mu_{\\text{diag}}}{4\\tau_r}\\big) W^k + h\\,\\tau_r^{-1} R(U^k)}{1 + \\tfrac{h\\alpha}{2} + \\tfrac{h^2 \\mu_{\\text{diag}}}{4\\tau_r}}, \\qquad U^{k+1} = U^k + \\frac{h}{2}(W^k + W^{k+1})",
            "explanation": "Because the denominator is strictly $> 1$ for every positive step $h > 0$, discrete wave energy decays monotonically ($E^{k+1} - E^k \\le 0$) without CFL instability."
          },
          {
            "label": "ONNX-Clean Positive Diagonal Stiffness Identity",
            "latex": "\\big(\\operatorname{diag}(G^\\top G)\\big)_j = \\sum_{i=1}^{8} G_{i,j}^2 \\ge 0, \\qquad F(\\lambda x, \\Delta t) = \\lambda F(x, \\Delta t) \\;\\;(\\forall \\lambda > 0)",
            "explanation": "Computes diagonal Laplacian stiffness via columnwise squared sums (avoiding unsupported `aten::diag` in ONNX export) while keeping every operator exact degree-1 homogeneous."
          }
        ]
      },
      "algorithm_steps": [
        "Construct the $8 \\times 8$ central-difference advection matrix $D_1$ and negative-semidefinite zero-flux Neumann Laplacian $L_2$ (row sums $= 0$, $x^\\top L_2 x \\le 0$).",
        "Lift input $x \\in \\mathbb{R}^{T \\times D}$ via bias-free projections into initial grid state $U^0 \\in \\mathbb{R}^{T \\times 8 \\times 8}$, wave velocity $W^0 \\in \\mathbb{R}^{T \\times 8 \\times 8}$, and degree-1 source $S(x)$.",
        "Predict bounded degree-0 advection speeds $c_{\\text{ch}}, c_{\\text{sc}} \\in [-3.5, +3.5]$ from unit-RMS direction $\\hat{x}$ and form skew-symmetric $K_{\\text{adv}} = \\frac{1}{2}(A - A^\\top)$ (seeded with $+0.35$ from odd Queue B channels to even Queue A channels).",
        "Compute dimensionless step $h = \\log_2(1 + \\Delta t / 0.05) / \\text{pde\\_steps}$ and Crank-Nicolson implicit denominator $1 + \\frac{1}{2}h\\alpha + \\frac{1}{4}h^2(\\mu_{\\text{diag}} / \\tau_r) > 1$.",
        "Iterate 3 Crank-Nicolson steps updating $(W_{\\text{grid}}, U_{\\text{grid}})$, concatenate flattened $[U_{\\text{grid}}, W_{\\text{grid}}] \\in \\mathbb{R}^{T \\times 128}$, apply directional mobility gate, add stem context, and refine through HomogSwiGLU + Head-74."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef build_neumann_operators(n: int = 8) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Central difference D1 and negative-semidefinite zero-flux Neumann Laplacian L2.\"\"\"\n    d1 = np.zeros((n, n), dtype=np.float64)\n    l2 = np.zeros((n, n), dtype=np.float64)\n    for i in range(n):\n        d1[i, min(n - 1, i + 1)] += 0.5\n        d1[i, max(0, i - 1)] -= 0.5\n        if i > 0:\n            l2[i, i - 1] += 1.0\n            l2[i, i] -= 1.0\n        if i < n - 1:\n            l2[i, i + 1] += 1.0\n            l2[i, i] -= 1.0\n    return d1, l2\n\ndef telegrapher_crank_nicolson(\n    u0: np.ndarray, w0: np.ndarray, src: np.ndarray, dt_s: np.ndarray,\n    ch_adv_raw: np.ndarray, ch_diff_g: np.ndarray, tau_r: float = 0.05, gamma: float = 0.80, steps: int = 3,\n) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Integrate 2D Telegrapher wave PDE on [T, 8, 8] grid with strict energy stability.\"\"\"\n    d1_s, l2_s = build_neumann_operators(8)\n    k_adv = 0.5 * (ch_adv_raw - ch_adv_raw.T)          # skew-symmetric: u^T K_adv u == 0\n    l_ch = -(ch_diff_g.T @ ch_diff_g)                  # negative-semidefinite <= 0\n    diag_stiff = (-np.diag(l2_s))[None, :] + (ch_diff_g ** 2).sum(axis=0)[:, None]\n    alpha = (1.0 + gamma * tau_r) / tau_r\n    h = (np.clip(np.log2(1.0 + dt_s / 0.05), 0.05, 3.5) / steps)[:, None, None]\n    denom = 1.0 + 0.5 * h * alpha + 0.25 * (h * h) * (diag_stiff / tau_r)\n    num_w = 1.0 - 0.5 * h * alpha - 0.25 * (h * h) * (diag_stiff / tau_r)\n\n    u_g, w_g = u0.copy(), w0.copy()\n    for _ in range(steps):\n        adv = np.einsum(\"tcs,sd->tcd\", u_g, d1_s.T) + np.einsum(\"cd,tds->tcs\", k_adv, u_g)\n        lap = 0.3 * np.einsum(\"tcs,sd->tcd\", u_g, l2_s.T) + 0.3 * np.einsum(\"cd,tds->tcs\", l_ch, u_g)\n        rhs = (lap - adv + src) / tau_r\n        w_next = (num_w * w_g + h * rhs) / denom\n        u_g = u_g + 0.5 * h * (w_g + w_next)\n        w_g = w_next\n    return u_g, w_g",
      "pros": [
        "Physically faithful finite-speed shockwave propagation (tau_r ~ 50 ms) directly tailored to 5 ms and 50 ms wire-delay execution.",
        "Skew-symmetric advection K_adv = -K_adv^T + negative-semidefinite Laplacian -G^T G + Crank-Nicolson stepping prevents numerical energy explosion at any step size.",
        "Provides strong structural orthogonality alongside parabolic ADI-Prony and stochastic Kramers-Langevin inside Homogeneous DE ensembles (Cards 01, 09, 12)."
      ],
      "cons": [
        "On tiny 2-epoch synthetic Quickstart slices (~300 rows), its 2D wave-speed parameters underfit when run alone compared with 1-step closed-form Ridge, requiring full-session epochs or ensemble blending to shine.",
        "Pointwise lattice evolution starts each event's 3-step internal wave propagation from the current Prony Laplace snapshot rather than carrying wave state across events.",
        "Fixed 8x8 grid layout assumes the leading 64 input channels follow the canonical 8-stream x 8-pole Prony ordering."
      ],
      "conclusion": "Card 08 completes Family 1 by bringing hyperbolic finite-speed wave physics to queue modeling: instead of smearing shocks instantaneously across every timescale, Cattaneo-Vernotte relaxation tracks directed cross-venue wavefronts with unconditionally stable discrete energy decay.",
      "student_qa": [
        {
          "question": "Why do we parameterize the cross-channel advection matrix as K_adv = 0.5 * (A - A^T) and diffusion as -G^T G?",
          "answer": "If a neural network learns an unconstrained 8x8 spatial matrix M, positive real eigenvalues of M act like anti-diffusion (running the heat equation backward in time!), exponentially amplifying high-frequency grid noise. Splitting M into skew-symmetric K_adv = -K_adv^T (purely imaginary eigenvalues -> lossless wave transport, u^T K_adv u = 0) plus negative-semidefinite -G^T G (eigenvalues <= 0 -> pure energy dissipation) makes unstable positive eigenvalues algebraically impossible!"
        },
        {
          "question": "What is the Courant-Friedrichs-Lewy (CFL) condition for wave equations, and how does Crank-Nicolson avoid CFL blowup here?",
          "answer": "Explicit leapfrog or forward-Euler wave solvers blow up whenever $c_{\\text{wave}} \\Delta t / \\Delta x > 1$ (a wave jumping more than 1 grid cell per step). Treating wave damping and diagonal Laplacian stiffness implicitly at the midpoint $\\frac{1}{2}(W^k + W^{k+1})$ places $1 + \\frac{1}{2}h\\alpha + \\frac{1}{4}h^2\\mu/\\tau_r > 1$ in the denominator, bounding the amplification magnitude $\\le 1$ for every positive step size $h$."
        },
        {
          "question": "Why are odd channel indices (2p+1) seeded with +0.35 advection into even channel indices (2p) at initialization?",
          "answer": "In the canonical 8-stream Prony layout (PRONY_PREFIXES in constants.py), even indices (0, 2, 4, 6) belong to Queue A (flow0, ret0, rflow0, zret0) while odd indices (1, 3, 5, 7) belong to Queue B (flow1, ret1, rflow1, zret1). Seeding A[2p, 2p+1] = +0.35 initializes the wave equation with a gentle Queue B -> Queue A lead-lag transport prior right from step 0."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "lob9-de4",
      "card_number": 9,
      "part_number": 1,
      "title": "Multi-Day 9-Model Queue Bank + 4-Model Homogeneous PDE Fusion (`lob9-de4`)",
      "readme_name": "Multi-Day LOB9 + Homog DE-4 (SV)",
      "family_number": 2,
      "family_id": "family_2",
      "family_label": "Family 2 · Multi-Day Queue & TS28",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Data up to 2023-01-30 (pre-cutoff Vault-1 multi-day sessions; NOT 1-day task-eligible)",
      "compute_profile": "13-member multi-architecture ensemble (9 sequence/tabular + 4 Homog PDEs) + Bellman QVI DP",
      "source_files": [
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/models/ensembles.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "Top pure-queue (no-news) system on the 12-day pre-cutoff Vault-1 D12 archive (+22.2929 Base / +46.8283 Sum4) and across the 26-session monthly panel (+13.4012 Base / +24.5156 Sum4 Fixed $0.50; +25.0604 SV and +29.9088 DV M0+D on recorded $0.10 Exch-AsOf ticks; -0.2529 Sum4 on 2023-02-01).",
      "diagram_svg": "./static/book_cards/lob9-de4.svg",
      "mini_icon_svg": "./static/method_icons/lob9-de4.svg",
      "diagram_title": "Multi-Day 9-Model Queue Bank + 4-Model Homogeneous PDE Fusion (lob9-de4)",
      "diagram_desc": "Architecture diagram for Multi-Day LOB9 + Homog DE-4: 30 pre-cutoff sessions feed two parallel branches—LOB9 tabular/SSM/mixer bank on 191 features and Homog DE-4 scale-free PDE bank on 143 features—fused via held-day simplex weights into Bellman QVI DP.",
      "plain_english_summary": "What happens when you give pure waiting-line physics multiple weeks of pre-cutoff sessions (all recorded on or before January 30, 2023, spanning calm, choppy, and crash days between $17,000 and $61,000) AND pair that breadth with exact degree-1 scale homogeneity? Card 09 fuses two complementary multi-day banks without touching a single word of external text: (1) LOB9, a 9-model statistical and sequence bank (TiDE, PatchTSMixer, TFT Variable Selection, Liquid SSM, Rough-Hawkes WaveNet, Chebyshev Rational KAN, SwiGLU MLP, Z2-Antisym LightGBM, and Ridge) seeing 191 features including 28 slow multi-hour regime descriptors (TS28); and (2) Homog DE-4, four exact degree-1 homogeneous PDE operators (ADI-Prony, Telegrapher Wave, Kramers-Langevin, and UDDO) obeying f(c*x) = c*f(x). Held-day cross-validation blends both trunks into a depletion-aware Bellman QVI (switching-cost comfort-band) dynamic programming controller, transporting cleanly from $17k training sessions to $105k modern markets.",
      "real_world_analogy": "Imagine building an all-weather flight autopilot by pairing an experienced 9-member weather almanac crew (who have flown through dozens of past winter and summer storms and recognize background air-pressure regimes) with 4 exact aerodynamic wind-tunnel equations that hold true at any altitude or airspeed because their laws are dimensionless.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Pre-Cutoff Multi-Session Recordings (<= 2023-01-30)",
          "role": "Ingests strictly pre-cutoff Vault-1 sessions (up to 30 public/clean days <= 2023-01-30) with >= 900 s overnight flat buffers and exponential recency day weights (half-life 420 d)."
        },
        {
          "step": 2,
          "block": "LOB9 Multi-Regime Sequence & Tabular Bank [T x 191]",
          "role": "Trains 9 diverse sequence, rational-polynomial, and mirror-symmetric tree/linear learners on 163 fast microstructure channels plus 28 slow TS28 background states."
        },
        {
          "step": 3,
          "block": "Homog DE-4 Scale-Invariant PDE Bank [T x 143]",
          "role": "Trains 4 exact Euler degree-1 homogeneous PDE operators on zero-mean RMS-scaled core_de143 inputs so price-level shifts from $17k to $105k induce zero threshold drift."
        },
        {
          "step": 4,
          "block": "Day-Disjoint Held-Day Simplex & Root-Fisher Calibration",
          "role": "Fits 3-band horizon simplex weights and sqrt-information leverage slopes strictly across held-out pre-cutoff training days (train_days intersect val_days = empty)."
        },
        {
          "step": 5,
          "block": "Depletion-Aware Bellman QVI DP (SV M0 & DV M0+D)",
          "role": "Executes patient 1.05 s timeout liquidation and 50 ms ack-rescheduling on Queue A (or coupled Queue A + Queue B in M0+D), evaluated at both 1 s and 3 s depletion memory."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathcal{D}_{\\le \\text{Jan30}}",
            "meaning": "Pre-cutoff multi-day training set (strictly $\\le$ `2023-01-30`; not eligible for 1-day task scoring)."
          },
          {
            "symbol": "x_t^{\\text{TS191}} \\in \\mathbb{R}^{191}",
            "meaning": "Full multi-day feature vector combining 163 fast queue channels with 28 slow TS28 states."
          },
          {
            "symbol": "\\tilde{x}_t^{\\text{DE143}} \\in \\mathbb{R}^{143}",
            "meaning": "Zero-mean RMS-scaled homogeneous queue vector satisfying $S(\\lambda x) = \\lambda S(x)$."
          },
          {
            "symbol": "w_{\\text{day}}(d) \\in [0.25, 1.8]",
            "meaning": "Exponential recency weight $\\max(0.25, 2^{-(t_{\\max}-t_d)/420})$ normalized to mean 1 across days."
          },
          {
            "symbol": "(w_{\\text{LOB9}}, w_{\\text{HDE4}})",
            "meaning": "Held-day simplex blend vectors across the 9 multi-regime models and 4 homogeneous PDEs."
          }
        ],
        "equations": [
          {
            "label": "Dual-Trunk Multi-Regime + Scale-Homogeneous Forecast Fusion",
            "latex": "\\hat{y}_t = \\sum_{i=1}^{9} W_{i}^{\\text{LOB9}} f_i^{\\text{LOB9}}\\!\\big(x_t^{\\text{TS191}}, \\Delta t_t\\big) + \\sum_{j=1}^{4} W_{j}^{\\text{HDE4}} f_j^{\\text{HomogDE}}\\!\\big(\\tilde{x}_t^{\\text{DE143}}, \\Delta t_t\\big)",
            "explanation": "Combines regime-conditioned nonlinear boundary models (trees, KAN, TiDE) with unbounded degree-1 PDE operators that extrapolate linearly on unprecedented volatility spikes."
          },
          {
            "label": "SVD Basis-Projected Mirror LightGBM Member (Inside LOB9)",
            "latex": "\\sqrt{W_{\\$}}(Y_{\\text{aug}} - \\bar{y}) \\approx U_6 \\Sigma_6 V_6^\\top, \\qquad \\hat{Y}_{\\text{GBDT}}(x) = \\sum_{k=1}^{6} T_k(x)\\,v_k^\\top + \\bar{y}",
            "explanation": "Compresses 74 correlated target channels onto 6 orthogonal singular vectors V_6 trained on stacked (X, X_m) rows, evaluated via loop-free float64 NumPy / float32 GEMM arrays with zero pickle files."
          },
          {
            "label": "Multi-Day Horizon-Increment Signal Synthesis",
            "latex": "\\hat{e}_{t,\\text{sig}} = \\hat{e}_{1\\text{s}}(t) + 0.06\\big(\\hat{e}_{10\\text{s}}(t) - \\hat{e}_{1\\text{s}}(t)\\big) + 0.03\\big(\\hat{e}_{30\\text{s}}(t) - \\hat{e}_{10\\text{s}}(t)\\big)",
            "explanation": "With 14-30 pre-cutoff days providing thousands of independent 10-30 s windows, small positive weights (0.06, 0.03) harvest medium-horizon cross-venue continuation without drowning 1 s precision."
          }
        ]
      },
      "algorithm_steps": [
        "Canonicalize and verify all training session dates <= 20230130 via assert_vault1_only; create day-disjoint K-fold splits where train_days intersect val_days = empty.",
        "Extract surg_ts191 features (with paired Z2 mean/std scaling) for the 9 LOB9 members and core_de143 features (with zero_mu=True RMS scaling) for the 4 Homogeneous PDE members.",
        "Weight training days by compute_recency_weights(half_life_days=420, min_weight=0.25) and fit all 13 architectures across day-disjoint folds to collect out-of-fold 74-channel predictions.",
        "Solve the 3-band anchored simplex QP (w_max = 0.38) across all 13 candidates on held-out days, then fit root-Fisher calibration slopes s_cal and meso-tail slopes (M_100s - M_30s).",
        "Bind calibrated multi-horizon edges to BellmanQVIDPController (single-venue M0, or DualVenueBellmanQVIDPController for M0+D) and run exact 3-clock replay at 1 s and 3 s depletion."
      ],
      "reimplementation_pseudocode": "import math\nimport numpy as np\n\ndef compute_recency_day_weights(day_epochs: np.ndarray, half_life_days: float = 420.0, min_w: float = 0.25) -> np.ndarray:\n    \"\"\"Exponential recency weights normalized to mean 1.0 across pre-cutoff days.\"\"\"\n    age_days = np.maximum(0.0, float(np.max(day_epochs)) - day_epochs)\n    raw = np.maximum(min_w, np.exp(-math.log(2.0) * age_days / half_life_days))\n    return raw / float(np.mean(raw))\n\ndef fit_svd_basis_projection(yb: np.ndarray, ys: np.ndarray, usd_w: np.ndarray, k_basis: int = 6) -> tuple[np.ndarray, np.ndarray, np.ndarray]:\n    \"\"\"Compress 2N x 74 targets into top-K SVD modes for mirror-balanced GBDT/tabular learners.\"\"\"\n    y_aug = np.concatenate([yb, ys], axis=0).astype(np.float64)\n    w_aug = np.concatenate([usd_w, usd_w], axis=0).astype(np.float64)\n    w_norm = w_aug / max(float(w_aug.sum()), 1e-12)\n    y_mean = (w_norm[:, None] * y_aug).sum(axis=0)\n    centered = np.sqrt(w_norm)[:, None] * (y_aug - y_mean[None, :])\n    _, _, vt = np.linalg.svd(centered, full_matrices=False)\n    basis_v = vt[:k_basis]  # [6, 74] orthonormal target modes\n    z_scores = (y_aug - y_mean[None, :]) @ basis_v.T  # [2N, 6] compressed targets\n    return z_scores, basis_v.astype(np.float32), y_mean.astype(np.float32)\n\ndef fuse_lob9_and_homog_de4(\n    lob9_preds: np.ndarray, hde4_preds: np.ndarray, w_13x74: np.ndarray,\n    alpha_10: float = 0.06, alpha_30: float = 0.03,\n) -> np.ndarray:\n    \"\"\"Blend 9 multi-regime + 4 homogeneous PDE predictions [13, T, 74] -> base signal [T, 12].\"\"\"\n    stacked = np.concatenate([lob9_preds, hde4_preds], axis=0)\n    fused_74 = np.einsum(\"mc,mtc->tc\", w_13x74, stacked)\n    e1 = fused_74[:, 0:12]\n    de13 = fused_74[:, 12:24]\n    de310 = fused_74[:, 24:36]\n    de1030 = fused_74[:, 36:48]\n    e10 = e1 + de13 + de310\n    e30 = e10 + de1030\n    return e1 + alpha_10 * (e10 - e1) + alpha_30 * (e30 - e10)",
      "pros": [
        "Strongest pure-queue (zero external text) system across both pre-cutoff Vault-1 D12 (+46.8283 BTC Sum4) and the 26-session monthly panel (+24.5156 Fixed / +25.0604 Recorded SV / +29.9088 DV Sum4).",
        "Maintains +1.7269 BTC even in the harshest Combined Stress account (1.75 bp fee + 50 ms wire delay) across 26 monthly sessions—where 1-day pure-queue models sit near zero.",
        "Zero dependency on external news feeds, LLM tokenizers, or scraping infrastructure."
      ],
      "cons": [
        "Uses multi-day pre-cutoff training data (<= 2023-01-30), so it is strictly NOT eligible for the single-day 2023-01-30 training task.",
        "Trailed 1-day specialists on the idiosyncratic 2023-02-01 FOMC session (-0.2529 Sum4 vs +1.8617 for 1-Day Homog DE), because multi-month conservative shrinkage damped aggressive intraday FOMC swings.",
        "Higher training and inference footprint (13 members across two feature presets) than single-trunk models."
      ],
      "conclusion": "Card 09 proves that when multi-week historical queue recordings are available, combining non-parametric/sequence diversity (LOB9) with exact scale-free PDEs (Homog DE-4) delivers remarkable multi-year durability across 4x price changes—without needing a single news headline.",
      "student_qa": [
        {
          "question": "Why did adding Homog DE-4 lift multi-day 26-session Sum4 from +22.1855 BTC (Card 10, LOB+TS28) to +24.5156 BTC?",
          "answer": "Pre-cutoff Vault-1 sessions (2020-2023) traded mostly between $10k and $61k, whereas 2024-2025 sessions reached $65k-$105k. Tree splits (LightGBM) and saturating LayerNorm/Lorentz networks inside LOB9 flatten out when feature amplitudes move outside historical split ranges, whereas the 4 degree-1 homogeneous PDEs scale linearly without ceiling saturation."
        },
        {
          "question": "How does Z2AntisymGBDTModel evaluate LightGBM decision trees inside ONNX Opset-17 and macOS PyTorch without pickle or OpenMP crashes?",
          "answer": "Loading native lib_lightgbm alongside PyTorch on macOS/Linux risks dual-libomp thread crashes, and pickle files are a code-execution security hazard. Instead, tree split thresholds (rounded down via nextafter for exact float32 parity) and leaf values are saved as plain UTF-8 text in extra_state.json and compiled into a loop-free batched matrix-multiply indicator ReLU(1 - violations)!"
        },
        {
          "question": "Why can't a 1-day model use alpha_10 = 0.06 and alpha_30 = 0.03 as reliably as a 30-day model?",
          "answer": "Over 30 training days, there are ~86,400 non-overlapping 30-second intervals—enough degrees of freedom to separate genuine 10-30 s lead-lag drift from random walk noise. On a single day, there are only 2,880 non-overlapping 30 s intervals, so setting alpha_10 = alpha_30 = 0 on 1-day fits prevents noisy 30 s drift from corrupting crisp 1 s arrival edges."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "lob-ts28",
      "card_number": 10,
      "part_number": 1,
      "title": "Multi-Day Queue + Differential Equations + 28 Slow Regime States (`lob-ts28`)",
      "readme_name": "Multi-Day LOB + DE + TS28 (Rung 3 SV)",
      "family_number": 2,
      "family_id": "family_2",
      "family_label": "Family 2 · Multi-Day Queue & TS28",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Data up to 2023-01-30 (pre-cutoff Vault-1 sessions; NOT 1-day task-eligible)",
      "compute_profile": "Multi-day Liquid SSM + Chebyshev Rational KAN + TFT-VarSel + DE bank; ~2.0 ms CPU",
      "source_files": [
        "src/trading_olivie/models/ssm_kan.py",
        "src/trading_olivie/models/timeseries.py",
        "src/trading_olivie/processors/raw_financial.py",
        "src/trading_olivie/processors/orderbook.py"
      ],
      "benchmark_highlight": "Rung 3 multi-day preset ('olivie/multiday-lob'): jumps 26-session monthly 1 s Sum4 by +7.5268 BTC over 5-Day Rung 2 (+22.1855 vs +14.6587 BTC; +12.7800 Base) and reaches +43.8358 BTC Sum4 on Vault-1 D12.",
      "diagram_svg": "./static/book_cards/lob-ts28.svg",
      "mini_icon_svg": "./static/method_icons/lob-ts28.svg",
      "diagram_title": "Fast Queue Microstructure + 28-State Slow Memory Bank (lob-ts28)",
      "diagram_desc": "Architecture diagram for Rung 3 Multi-Day LOB + DE + TS28: separates fast sub-second 163-dim queue features from slow 28-dim TS28 multi-hour volatility/spread/wake memory, fusing them inside SSM/KAN/DE models and Bellman QVI DP.",
      "plain_english_summary": "A 100-millisecond queue snapshot looks nearly identical during a sleepy Sunday afternoon and during the chaotic 2-minute pause between two massive macro shockwaves—unless your model also remembers what the market has been doing over the past 1 minute, 5 minutes, 30 minutes, and 2 hours! Card 10 (Rung 3 SV) introduces TS28: 28 slow, strictly causal background state-space descriptors tracking multi-hour realized volatility, queue-gap percentiles, turnover rates, and post-sweep liquidity wakes. Coupled with Continuous-Time Liquid State-Space Models (whose forgetting rate speeds up automatically during bursts), pole-free Chebyshev Rational Kolmogorov-Arnold Networks (KAN), and Temporal Fusion Variable Selection, TS28 teaches the controller when to widen its entry hurdles and sit out choppy post-shock wakes.",
      "real_world_analogy": "Driving a car using only a 2-meter hood camera (sub-second queue features) works on dry pavement, but fails on black ice. TS28 adds the dashboard thermometer, 30-minute rain radar, and tire-traction history: even if the 2-meter patch ahead looks clear right now, the slow sensors tell the braking controller to double its safety distance.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Multi-Session Pre-Cutoff Tape Stream (<= 2023-01-30)",
          "role": "Processes multiple full-day sessions spanning calm, trending, and volatile regimes so slow 30-minute and 2-hour features exhibit hundreds of independent realizations."
        },
        {
          "step": 2,
          "block": "Fast Sub-Second Microstructure Trunk [T x 163]",
          "role": "Captures 10-rung queue imbalance, depth-weighted microprice, Hawkes sub-second arrivals, and 8x8 Prony Laplace decays up to 300 s."
        },
        {
          "step": 3,
          "block": "TS28 Multi-Hour Slow State-Space Memory [T x 28]",
          "role": "Integrates 1 m, 5 m, 30 m, and 2 h causal summaries of realized volatility, spread percentiles, cumulative flow imbalance, and liquidity-depletion wakes."
        },
        {
          "step": 4,
          "block": "Liquid ZOH-CDE SSM + Rational KAN + TFT-VarSel Bank",
          "role": "Uses TFT Softmax group routing to downweight noisy fast features when TS28 signals chop, while Liquid SSM adapts continuous-time decay rates lambda(z_t) on the fly."
        },
        {
          "step": 5,
          "block": "Leave-Day-Out Calibrator & Bellman QVI DP (SV)",
          "role": "Calibrates cross-session leverage on held-out days and drives single-venue Queue A Bellman QVI execution across all 4 stress scenarios."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "s_t^{\\text{TS28}} \\in \\mathbb{R}^{28}",
            "meaning": "Slow causal regime descriptor vector spanning $\\tau \\in \\{1\\text{m}, 5\\text{m}, 30\\text{m}, 2\\text{h}\\}$."
          },
          {
            "symbol": "\\lambda_t = \\lambda_0 \\exp\\big(0.6\\tanh(W_{\\text{liq}} \\hat{z}_t)\\big)",
            "meaning": "Input-dependent liquid forgetting rate across $[0.015\\text{ s}, 120\\text{ s}]$ base poles."
          },
          {
            "symbol": "a_t = \\exp(-\\lambda_t \\Delta t_t) \\in (0, 1)",
            "meaning": "Exact Zero-Order-Hold (ZOH) retention factor with convex innovation weight $(1 - a_t)$."
          },
          {
            "symbol": "w_{\\text{TFT}}(u_t) \\in \\Delta(G)",
            "meaning": "Instance-wise Softmax variable-selection weights over $G$ semantic feature groups."
          }
        ],
        "equations": [
          {
            "label": "Continuous-Time Liquid ZOH + Controlled Differential Equation (CDE) Layer",
            "latex": "s_t = e^{-\\lambda_t \\Delta t_t} \\odot s_{t-1} + \\big(1 - e^{-\\lambda_t \\Delta t_t}\\big) \\odot (W_{\\text{zoh}} z_t) + W_{\\text{cde}}\\big(z_t - e^{-\\Delta t_t / 0.25} z_{t-1}\\big)",
            "explanation": "Liquid modulation speeds up state forgetting during volatile bursts and preserves memory during lulls, while (1 - a_t) ensures unit steady-state gain across all timescales without 1/dt stiffness."
          },
          {
            "label": "Pole-Free Padé-Safe Chebyshev Rational KAN Nonlinearity",
            "latex": "R(z) = \\frac{\\sum_{p=0}^{P} a_p\\,T_p(\\tanh z)}{1 + \\sum_{q=1}^{Q} \\operatorname{softplus}(b_q)\\,\\big(T_q(\\tanh z)\\big)^2}, \\qquad \\text{denom} \\ge 1",
            "explanation": "Approximates sharp regime-switching curves using Chebyshev polynomials T_p on [-1, 1] with a strictly >= 1 squared denominator so rational poles can never divide by zero."
          },
          {
            "label": "TFT Dynamic Feature-Group Softmax Routing",
            "latex": "h_0(u_t) = W_{\\text{lift}}\\sum_{g=1}^{G} w_g(u_t)\\,\\operatorname{GRN}_g(u_{t,g}) + W_{\\text{hw}} u_t, \\qquad w(u_t) = \\operatorname{softmax}\\big(\\operatorname{GRN}_{\\text{route}}(u_t)\\big)",
            "explanation": "Allows slow TS28 volatility context to dynamically shift weight away from noisy sub-second signals during choppy low-liquidity hours."
          }
        ]
      },
      "algorithm_steps": [
        "Across pre-cutoff Vault-1 sessions (<= 2023-01-30), extract 163 fast queue features alongside the 28 slow TS28 descriptors (mirror_ts28 negates directional trend channels and preserves even vol/spread channels).",
        "Fit Z2-paired feature mean and standard deviation inside each day-disjoint training fold.",
        "Train the Rung 3 model bank (Liquid ZOH-CDE SSM, Chebyshev Rational KAN, TFT-VarSel, Google TiDE, PatchTSMixer, and Kramers-Langevin DE) across held-out days.",
        "Run stateful chunked inference (_run_liquid_ssm_paired_stateful carrying (z_last, s_last) across 8,192-event chunks) for 0.0 boundary error across full 24-hour tapes.",
        "Blend out-of-fold predictions via 3-band simplex QP, calibrate cross-day leverage, and execute single-venue Bellman QVI control."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef extract_ts28_slow_subset(mid_1s: np.ndarray, spread_bp_1s: np.ndarray, flow_1s: np.ndarray) -> np.ndarray:\n    \"\"\"Illustrative causal slow multi-horizon summary over 1m, 5m, 30m, 2h on a 1-second grid.\"\"\"\n    t_sec = len(mid_1s)\n    ret_bp = np.zeros(t_sec, dtype=np.float64)\n    ret_bp[1:] = np.diff(np.log(np.maximum(mid_1s, 1.0))) * 1e4\n    cols = []\n    for tau_s in (60.0, 300.0, 1800.0, 7200.0):\n        alpha = 1.0 - np.exp(-1.0 / tau_s)\n        rv_sq, sp_ema, fl_ema = np.zeros(t_sec), np.zeros(t_sec), np.zeros(t_sec)\n        rv_sq[0], sp_ema[0], fl_ema[0] = ret_bp[0] ** 2, spread_bp_1s[0], flow_1s[0]\n        for i in range(1, t_sec):\n            rv_sq[i] = (1.0 - alpha) * rv_sq[i - 1] + alpha * (ret_bp[i] ** 2)\n            sp_ema[i] = (1.0 - alpha) * sp_ema[i - 1] + alpha * spread_bp_1s[i]\n            fl_ema[i] = (1.0 - alpha) * fl_ema[i - 1] + alpha * flow_1s[i]\n        rv = np.sqrt(np.maximum(rv_sq, 1e-6))\n        cols.extend([rv, sp_ema, fl_ema / (rv + 0.1)])  # 2 even + 1 odd per horizon\n    return np.column_stack(cols)\n\ndef liquid_zoh_cde_scan(z: np.ndarray, dt_s: np.ndarray, lam_base: np.ndarray, w_liq: np.ndarray, w_zoh: np.ndarray, w_cde: np.ndarray) -> np.ndarray:\n    \"\"\"Continuous-time Liquid ZOH + CDE state-space scan on z [T, D].\"\"\"\n    t_len = z.shape[0]\n    s_dim = len(lam_base)\n    z_dir = z / np.sqrt(np.mean(z * z, axis=-1, keepdims=True) + 1e-8)\n    lam = lam_base[None, :] * np.exp(0.6 * np.tanh(z_dir @ w_liq))\n    a = np.exp(-np.clip(dt_s[:, None], 0.0, 60.0) * lam)\n    z_prev = np.vstack([z[:1], z[:-1]])\n    cde_dec = np.vstack([np.zeros((1, 1)), np.exp(-np.clip(dt_s[1:, None], 0.0, 60.0) / 0.25)])\n    innov = (1.0 - a) * (z @ w_zoh) + ((z - cde_dec * z_prev) @ w_cde)\n    s_out = np.zeros((t_len, s_dim), dtype=np.float64)\n    s_cur = np.zeros(s_dim, dtype=np.float64)\n    for t in range(t_len):\n        s_cur = a[t] * s_cur + innov[t]\n        s_out[t] = s_cur\n    return s_out",
      "pros": [
        "Massive +7.53 BTC 26-session Sum4 improvement over 5-Day Rung 2 (+22.1855 vs +14.6587 BTC), proving that slow multi-hour regime context prevents over-trading during volatility shifts.",
        "Turns Combined Stress (1.75 bp fee + 50 ms delay) solidly positive (+1.0378 BTC across 26 sessions vs -0.2204 BTC in 5-Day Rung 2).",
        "Liquid ZOH discretization (1 - exp(-lambda * dt)) maintains exact unit steady-state gain across irregular timestamps without numerical stiffness."
      ],
      "cons": [
        "Requires multi-week pre-cutoff training sessions (not eligible for 1-day 2023-01-30 task scoring); a single 24-hour day contains only twelve 2-hour windows, which would memorize intraday clock time if TS28 were left unmasked on 1 day!",
        "Without the 4 exact degree-1 homogeneous PDEs added in Card 09, standard centered scaling (zero_mu=False) trails Card 09 by -2.33 BTC Sum4 across 2024-2025 bull-market price levels.",
        "Negative Sum4 (-0.6732 BTC) on the single FOMC shock session 2023-02-01 due to conservative multi-day hurdle widening."
      ],
      "conclusion": "Card 10 isolates a vital systems lesson: fast millisecond features tell you WHICH way the queue is leaning, while slow multi-hour TS28 state-space memory tells you WHETHER the background environment is calm enough to cross the spread profitably—provided you have multi-day data to learn those slow states honestly.",
      "student_qa": [
        {
          "question": "Why must slow 2-hour TS28 features NEVER be fed unmasked into a 1-day single-session neural network?",
          "answer": "Because a 2-hour exponential average has an effective sample size of ~12 per day, NOT 50,000! On a single day (N_days = 1), a 2-hour feature acts like a smooth timestamp proxy ('it is 14:00 UTC on January 30'), allowing a neural network to memorize what happened that afternoon while failing completely on February 1! Across 14-30 days, the model sees hundreds of independent 2-hour regimes and learns true volatility scaling."
        },
        {
          "question": "In the Chebyshev Rational KAN formula, why is the denominator written as 1 + sum softplus(b_q) * (T_q(tanh z))^2?",
          "answer": "Standard Pade rational functions P(z) / (1 + Q(z)) are notorious in deep learning because gradient descent can accidentally push 1 + Q(z) -> 0 for an extreme input z, creating an infinite division-by-zero spike! Squaring bounded Chebyshev polynomials T_q(tanh z)^2 >= 0 and multiplying by softplus(b_q) > 0 keeps the denominator strictly >= 1.0 everywhere on R."
        },
        {
          "question": "In `liquid_zoh_cde_scan`, why does the first term multiply `z @ w_zoh` by `(1 - a_t)` while the second CDE term `(z_t - exp(-dt / 0.25) * z_prev) @ w_cde` does NOT multiply by `(1 - a_t)`?",
          "answer": "Because the first term integrates a **sustained level** $z(t)\\,dt$ whereas the second integrates a **path differential** $dz(t)$! For a steady input $z_t \\equiv z^\\star$, multiplying by $(1 - a_t)$ solves $s^\\star = a_t s^\\star + (1 - a_t) W_{\\text{zoh}} z^\\star \\implies s^\\star = W_{\\text{zoh}} z^\\star$: exact unit DC steady-state gain regardless of whether packets arrive every $0.5\\text{ ms}$ or $5\\text{ s}$! By contrast, $\\Delta z_t = z_t - e^{-\\Delta t / 0.25} z_{t-1}$ is ALREADY a discrete increment ($\\to 0$ when $z$ is constant, $O(1)$ on a sudden sweep jump). If you multiplied $\\Delta z_t$ by $(1 - a_t) \\approx \\lambda \\Delta t$, a $0.5\\text{ ms}$ burst jump on a slow $\\tau = 30\\text{ s}$ channel would be crushed by $0.0005 / 30 \\approx 1.7 \\times 10^{-5}$ and completely erased!"
        }
      ],
      "is_top10": false
    },
    {
      "slug": "five-day",
      "card_number": 11,
      "part_number": 1,
      "title": "5-Day Few-Shot Pure Queue + Differential Equations (`five-day`, Rung 2 SV)",
      "readme_name": "5-Day Pure LOB + DE (Rung 2 SV)",
      "family_number": 2,
      "family_id": "family_2",
      "family_label": "Family 2 · Multi-Day Queue & TS28",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Data up to 2023-01-30 (5 pre-cutoff January 2023 sessions; NOT 1-day task-eligible)",
      "compute_profile": "Identical 7-model 139-dim PDE/SDE runtime to Card 02 (~1.8 ms CPU); 5-fold held-day CV",
      "source_files": [
        "src/trading_olivie/data/splits.py",
        "src/trading_olivie/models/de_physics.py",
        "src/trading_olivie/controllers/rational_hjb.py"
      ],
      "benchmark_highlight": "Controlled 5-day sample-size rung ('olivie/fewdays-champion'): +2.7560 BTC Base (+8.3196 Sum4) on held-out 2023-01-30 and +34.8382 Sum4 on Vault-1 D12, but loses -1.5998 Sum4 on FOMC shock day 2023-02-01 (+14.6587 Sum4 across 26 monthly sessions).",
      "diagram_svg": "./static/book_cards/five-day.svg",
      "mini_icon_svg": "./static/method_icons/five-day.svg",
      "diagram_title": "5-Day Few-Shot Queue + Differential-Equation Controlled Ablation (five-day)",
      "diagram_desc": "Architecture diagram for Rung 2 5-Day Pure LOB + DE: stacks 5 pre-cutoff sessions with >=900s overnight buffers, runs 5-fold leave-one-day-out training on the identical 139-dim Rung-1 DE architecture without TS28 or news.",
      "plain_english_summary": "In scientific machine learning, if you jump straight from a 1-day model (Card 02) to a 30-day model with 28 extra slow features (Card 10) and score goes up, how do you know whether the gain came from MORE DAYS or from BETTER FEATURES? Card 11 (Rung 2 SV) is the controlled scientific ablation that answers that exact question! It keeps the architecture and 139 short-horizon features of Card 02 completely unchanged—no TS28 slow states, no text—and simply expands the training set from 1 day to 5 contiguous pre-cutoff January 2023 sessions using day-disjoint 5-fold cross-validation. The result is a fascinating surprise: 5 calm January days boost same-regime 2023-01-30 score (+8.32 Sum4) and Base 26-session BTC (+10.20 vs +9.58), yet OVERFIT calm January spread widths so badly that 50 ms and shock-day performance actually DROP until TS28 (Card 10) or degree-1 homogeneity (Card 09) is added!",
      "real_world_analogy": "Practicing tennis on 5 sunny, windless mornings in a row makes your flat-weather serve sharper than practicing on just 1 morning—but it can also make you overly confident in tight line-hugging shots that sail out of bounds the first windy afternoon! Only practicing across varied seasons with a wind-speed gauge (TS28 in Card 10) teaches you when to aim safely inside the lines.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "5 Pre-Cutoff January 2023 Sessions (<= 2023-01-30)",
          "role": "Stacks 5 distinct UTC trading days before the cutoff, naturally separated by >= 900 s overnight flat-settlement buffers (23:50 UTC close to 00:05 UTC warmup)."
        },
        {
          "step": 2,
          "block": "Pure Short-Horizon 139-Dim Queue Extractor (surg_de139)",
          "role": "Uses the exact same 139 sub-second and Prony features as 1-day Rung 1—deliberately omitting slow TS28 regime memory and external news."
        },
        {
          "step": 3,
          "block": "Pooled 5-Day Huber + L2 Physics Ensemble Fit",
          "role": "Minimizes average paired Huber loss across the 4 training days in each fold with centered Z2-equivariant standardization (zero_mu=False)."
        },
        {
          "step": 4,
          "block": "5-Fold Leave-One-Day-Out Calibration",
          "role": "Evaluates each held-out day strictly using models and leverage slopes fitted on the remaining 4 disjoint days (train_days intersect val_day = empty)."
        },
        {
          "step": 5,
          "block": "Single-Venue Rational HJB / QVI Execution",
          "role": "Applies fixed-hurdle single-venue execution across all 4 stress scenarios, exposing how narrow-regime multi-day fits behave on shock days."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "D = 5",
            "meaning": "Number of pre-cutoff January 2023 sessions in the few-shot cohort."
          },
          {
            "symbol": "\\mathcal{I}_d",
            "meaning": "Event index set of UTC day $d \\in \\{1..5\\}$ (active window `00:05..23:50 UTC`)."
          },
          {
            "symbol": "\\Delta_{\\text{overnight}} \\ge 900\\text{ s}",
            "meaning": "15-minute physical gap (`23:50` to `00:05 UTC`) exceeding the 450 s label+feature horizon."
          },
          {
            "symbol": "\\mathcal{L}_{\\delta}(r)",
            "meaning": "Paired Huber loss: $\\tfrac{1}{2}r^2$ for $|r| \\le \\delta$ and $\\delta(|r| - \\tfrac{1}{2}\\delta)$ for $|r| > \\delta$."
          }
        ],
        "equations": [
          {
            "label": "Day-Disjoint 5-Fold Cross-Validation Partition",
            "latex": "\\mathcal{D}_{\\text{train}}^{(-k)} = \\bigcup_{d \\in \\{1..5\\} \\setminus \\{k\\}} \\mathcal{I}_d, \\qquad \\min_{i \\in \\mathcal{I}_d,\\, j \\in \\mathcal{I}_{d'}} |t_i - t_j| \\ge 900\\text{ s} > 450\\text{ s}",
            "explanation": "Holding out an entire UTC session k ensures both day-level disjointness and an automatic >= 900 s overnight buffer so zero 300 s targets or 300 s Prony tails cross fold boundaries."
          },
          {
            "label": "5-Session Pooled Huber Empirical Risk",
            "latex": "\\theta^{\\star} = \\arg\\min_{\\theta} \\frac{1}{5}\\sum_{d=1}^{5} \\frac{1}{|\\mathcal{I}_d|}\\sum_{i \\in \\mathcal{I}_d} w_{d,i}\\,\\mathcal{L}_{\\delta}\\!\\big(y_{d,i} - f_{\\theta}(x_{d,i})\\big) + \\lambda \\|\\theta\\|_2^2",
            "explanation": "Equalizes per-session weight across the 5 days so one high-packet-count session cannot drown out quieter sessions."
          },
          {
            "label": "Centered Z_2 Group-Averaged Standardization (fewdays Default)",
            "latex": "\\mu_j = \\frac{1}{2}\\big(\\mathbb{E}[X_j] + \\mathbb{E}[X_{m,j}]\\big), \\qquad \\sigma_j = \\sqrt{\\frac{1}{2}\\big(\\mathbb{E}[(X_j - \\mu_j)^2] + \\mathbb{E}[(X_{m,j} - \\mu_j)^2]\\big)}",
            "explanation": "Odd channels automatically get mu_j = 0, while even depth/spread channels subtract the 5-day calm January mean mu_j—which helps in January (+8.32 Sum4) but shifts offsets when volatility jumps!"
          }
        ]
      },
      "algorithm_steps": [
        "Verify all 5 candidate dates <= 20230130 via assert_vault1_only and construct 5 leave-one-day-out folds via make_multiday_lodo_folds.",
        "Extract 139-dim surg_de139 features per day and compute Z2 group-averaged (mean, std) strictly on the 4 training days of each fold (zero_mu=False).",
        "Train the 7 Rung-1 physics and sequence architectures across each 4-day training split and generate held-out day predictions on the 5th day.",
        "Fit 3-band simplex ensemble weights and root-Fisher calibration slopes across the 5 held-out day folds.",
        "Train final 5-day full-cohort weights and evaluate across 2023-02-01, Vault-1 D12, and the 26 monthly sessions."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef make_day_disjoint_folds(day_ids: list[str]) -> list[tuple[tuple[str, ...], tuple[str, ...]]]:\n    \"\"\"Deterministic leave-one-day-out folds over sorted pre-cutoff YYYYMMDD strings.\"\"\"\n    sorted_days = tuple(sorted(set(day_ids)))\n    if len(sorted_days) < 2:\n        raise ValueError(\"Need >= 2 distinct days\")\n    for d in sorted_days:\n        if d > \"20230130\":\n            raise ValueError(f\"Post-cutoff day forbidden in training CV: {d}\")\n    folds = []\n    for k, val_d in enumerate(sorted_days):\n        trn_d = tuple(d for i, d in enumerate(sorted_days) if i != k)\n        folds.append((trn_d, (val_d,)))\n    return folds\n\ndef compute_z2_group_scaler(xb: np.ndarray, xs: np.ndarray, zero_mu: bool = False) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Group-average (mean, std) over Z2 = {I, Mirror} so odd channels get exact 0.0 mean.\"\"\"\n    x64, xm64 = xb.astype(np.float64), xs.astype(np.float64)\n    if zero_mu:\n        mu = np.zeros(x64.shape[1], dtype=np.float64)\n        var = 0.5 * (np.mean(x64 * x64, axis=0) + np.mean(xm64 * xm64, axis=0))\n    else:\n        mu = 0.5 * (np.mean(x64, axis=0) + np.mean(xm64, axis=0))\n        odd_cols = np.max(np.abs(x64 + xm64), axis=0) <= 1e-6\n        mu = np.where(odd_cols, 0.0, mu)\n        var = 0.5 * (np.mean((x64 - mu) ** 2, axis=0) + np.mean((xm64 - mu) ** 2, axis=0))\n    std = np.maximum(np.sqrt(np.maximum(var, 0.0)), 1e-3)\n    const_cols = var <= 1e-10\n    return np.where(const_cols, 0.0, mu).astype(np.float32), np.where(const_cols, 1.0, std).astype(np.float32)",
      "pros": [
        "Cleanest controlled ablation in Family 2: isolates pure sample-count scaling (1 day -> 5 days) with zero architectural confounds.",
        "Lifts 26-session Base BTC from +9.5768 (1-Day Rung 1) to +10.1973 BTC and achieves +8.3196 Sum4 on held-out 2023-01-30.",
        "Day-disjoint CV with >= 900 s overnight flat gaps eliminates any intra-day boundary autocorrelation."
      ],
      "cons": [
        "Cautionary lesson in narrow-window overfitting: 5 contiguous calm January sessions share a narrow volatility regime, causing centered normalization (zero_mu=False) without TS28 to lose -1.5998 Sum4 on FOMC shock day 2023-02-01 and drop 50 ms 26-session BTC from +4.5085 (1-Day) to +1.7390!",
        "Uses 5 days of training data, so it is not eligible for the strict 1-day 2023-01-30 task.",
        "Strictly dominated on multi-day benchmarks once slow TS28 regime memory (Card 10: +22.19 Sum4) and degree-1 homogeneity (Card 09: +24.52 Sum4) are introduced."
      ],
      "conclusion": "Card 11 teaches one of the deepest lessons in empirical AI for time series: adding 5x more rows from ONE narrow calm week is NOT the same as adding regime diversity! Without scale homogeneity (zero_mu=True) or slow background regime sensors (TS28), a 5-day centered fit can become LESS robust under 50 ms delay than a 1-day homogeneous model.",
      "student_qa": [
        {
          "question": "Wait—how could a 5-day model score WORSE at 50 ms wire delay (+1.7390 BTC) than the exact same architecture trained on just 1 day (+4.5085 BTC)?",
          "answer": "Look at _compute_z2_paired_mean_std in raw_financial.py: the 1-day regime defaults to zero_mu=True (preserving scale covariance), whereas fewdays defaults to zero_mu=False—subtracting the 5-day calm January mean mu_j on even spread and volatility features! Furthermore, cross-day leverage on 5 calm sessions learned tighter entry hurdles that worked great on calm January days (+2.07 Fees1 on Jan 30) but got picked off during 50 ms wire flights on volatile 2023-2025 days."
        },
        {
          "question": "Why is the overnight gap between 23:50:00 UTC and 00:05:00 UTC at least 900 seconds?",
          "answer": "Every daily trading session enforces a mandatory flat deadline at 23:50:00 UTC (10 minutes before midnight) and a 5-minute warmup gate until 00:05:00 UTC on the next day. 10 minutes + 5 minutes = 15 minutes = 900 seconds, which is double the 450 s embargo required to separate 300 s forward labels and 150 s causal feature tails."
        },
        {
          "question": "When you average $(X, X_m)$ to compute feature means, why do we still explicitly clamp columns with $\\max |X + X_m| \\le 10^{-6}$ to exact $0.0$?",
          "answer": "In IEEE-754 floating-point summation, summing $X_j$ and $X_{m,j} = -X_j$ in different reductions can leave a tiny rounding residual around $10^{-16}$ to $10^{-8}$. Clamping exact odd columns to binary `0.0` ensures bit-exact $\\mathbb{Z}_2$ symmetry (`0.0` swap error) downstream."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "n6-sv",
      "card_number": 12,
      "part_number": 1,
      "title": "1-Day Queue + Homogeneous DE + Zero-Gate FiLM Text (`n6-sv`)",
      "readme_name": "1-Day LOB + Homog DE + Zero-Gate FiLM News (N6 SV, Regen.)",
      "family_number": 3,
      "family_id": "family_3",
      "family_label": "Family 3 · 1-Day Multimodal Text Fusion",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 1 day alone (2023-01-30 Queue A + receipt-gated text, 6-block 450 s purged split; 1-day task-eligible)",
      "compute_profile": "Homogeneous Multi-DE trunk + 7-token pooled FiLM highway; < 1.2 ms CPU / ONNX Opset-17",
      "source_files": [
        "src/trading_olivie/models/lob_de_news_fusion.py",
        "src/trading_olivie/processors/multimodal_sync.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "Alias 'olivie/amazon-multimodal-champion' (A3_homog_de_zerogate_film, cross-attn off): +1.4462 BTC Base (+2.3658 Sum4) on held-out FOMC day 2023-02-01, +4.3298 BTC Base (+10.0785 Sum4) on the 2-day pair, and +17.5410 Fixed / +17.1667 Manifest Sum4 on 26 monthly sessions (+4.0923 in Higher Fees).",
      "diagram_svg": "./static/book_cards/n6-sv.svg",
      "mini_icon_svg": "./static/method_icons/n6-sv.svg",
      "diagram_title": "1-Day Homogeneous DE + Zero-Gate FiLM Text Modulation (n6-sv)",
      "diagram_desc": "Architecture diagram for N6 SV (A3_homog_de_zerogate_film): top unbroken pure-queue Homog DE trunk passes through multiplicative (1 + tanh(alpha_s)*gamma) and additive r_LOB*tanh(alpha_r)*beta zero-initialized FiLM gates driven by receipt-causal news.",
      "plain_english_summary": "Naive multimodal networks concatenate 96 text features straight onto 143 queue features at the input stem—disaster on a single training day, because 96 noisy headline channels drown out delicate sub-second queue signals! Card 12 (N6 SV, architecture A3_homog_de_zerogate_film) solves this with Zero-Initialized Feature-wise Linear Modulation (Zero-Gate FiLM): a pure-queue degree-1 Homogeneous DE trunk runs untouched along a main highway, while point-in-time text tokens (received strictly at or before t_recv) compute multiplicative scale gamma and directional shift beta gated by learnable scalars initialized at EXACT ZERO (alpha_scale = 0, alpha_res = 0) with L2 shrinkage pulling them back toward zero. At training step 0—and whenever text is quiet—the network is bit-for-bit identical to the pure-queue physics model! Crucially, directional text shifts are multiplied by the live queue RMS radius r_LOB so stale headlines can never trigger phantom trades on a dead, motionless waiting line.",
      "real_world_analogy": "Picture a skilled violinist playing sheet music (the pure-queue physics highway) connected to an audio mixing board where the 'External Room Acoustics' fader knob starts at exact 0.0 with a spring pulling it back to 0. Unless room microphones pick up a clear, repeatable cue that improves the music, the fader stays at zero—and if the violinist stops bowing (r_LOB = 0), turning the acoustic knob never produces phantom sound out of silence.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "1-Day Queue Tape [143] + Receipt-Causal Text [96]",
          "role": "Pairs 2023-01-30 Queue A snapshots with nanosecond receipt-synced global headlines (t_text_recv <= t_recv), masking out daily-constant channels (intraday_only=True)."
        },
        {
          "step": 2,
          "block": "Exact Degree-1 Homogeneous Multi-DE Trunk",
          "role": "Combines $0.55 \\times$ Homog ADI-Prony $+ 0.45 \\times$ Telegrapher Wave PDE + Kramers recoil to emit baseline pure-queue forecast $f_{\\text{DE}}(x_{\\text{LOB}}) \\in \\mathbb{R}^{T \\times 74}$."
        },
        {
          "step": 3,
          "block": "7-Token Semantic Pooler (Cross-Attention Off in A3)",
          "role": "Projects 36 odd + 60 even text channels through block-sparse masks into 7 topic/LLM tokens and pools bias-free context vectors (mm = 0 -> exact 0.0 context)."
        },
        {
          "step": 4,
          "block": "Zero-Gate Radial FiLM Highway (alpha_init = 0)",
          "role": "Modulates f_DE via (1 + tanh(alpha_s)*gamma) and adds r_LOB * tanh(alpha_r) * beta (keeping arrival cost cols 48:60 masked to 0.0), regularized by L2 penalty on alpha."
        },
        {
          "step": 5,
          "block": "Purged 6-Block Calibrator & Bellman QVI DP (SV)",
          "role": "Calibrates leverage across 450 s purged blocks and executes single-venue Bellman QVI on Fixed $0.50 and recorded $0.10 Exch-AsOf ticks."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "f_{\\text{DE}}(x_{\\text{LOB}}) \\in \\mathbb{R}^{74}",
            "meaning": "Pure-queue degree-1 homogeneous trunk prediction."
          },
          {
            "symbol": "r_{\\text{LOB}} = \\|z_{\\text{LOB}}\\|_{\\text{rms}} \\ge 0",
            "meaning": "Exact degree-1 radial activity norm of the current waiting-line state."
          },
          {
            "symbol": "(m_{\\text{odd}}, m_{\\text{even}}) \\in \\mathbb{R}^{36} \\times \\mathbb{R}^{60}",
            "meaning": "Directional (odd) and intensity/dispersion (even) point-in-time text channels."
          },
          {
            "symbol": "\\alpha_s, \\alpha_r \\in \\mathbb{R}^{74}",
            "meaning": "Highway gate parameters initialized at exact $0.0$ with L2 shrinkage $\\lambda_{\\text{gate}} = 0.015$."
          },
          {
            "symbol": "\\mathbf{h}_s, \\mathbf{h}_r \\in [0, 1]^{74}",
            "meaning": "Horizon gate masks: always $0.0$ on arrival cost `[48:60]`; with `horizon_separation=True`, $0.0$ on fast `0-3 s` (`[0:24],[48:66]`), $0.72$ on medium `3-30 s` (`[24:48],[66:70]`), and $1.00$ on meso `30-300 s` (`[70:74]`) ($1.0$ outside `[48:60]` when `False`)."
          },
          {
            "symbol": "c_{\\text{cap}} = 0.22",
            "meaning": "Maximum fractional modulation bound on both multiplicative scale and additive residual."
          }
        ],
        "equations": [
          {
            "label": "Radial-Preserving Zero-Gate FiLM Residual Highway",
            "latex": "\\hat{y}(x, m) = f_{\\text{DE}}(x) \\odot \\Big(1 + \\mathbf{h}_s \\odot \\tanh(\\alpha_s) \\odot \\gamma(m_{\\text{even}})\\Big) + r_{\\text{LOB}}\\,\\Big(\\mathbf{h}_r \\odot \\tanh(\\alpha_r) \\odot \\beta(x, m)\\Big)",
            "explanation": "At step 0 ($\\alpha_s = \\alpha_r = 0$) OR when $m = 0$ (bias-free $\\gamma(0) = \\beta(x, 0) = 0$), $\\hat{y}$ equals $f_{\\text{DE}}(x)$ to `0.0` machine precision! Rescaling $x \\mapsto c x$ rescales both $f_{\\text{DE}}(x)$ and $r_{\\text{LOB}}$ by $c$."
          },
          {
            "label": "Avoiding the Dead 0 * 0 Saddle Point at Step 0",
            "latex": "\\left.\\frac{\\partial \\mathcal{L}}{\\partial \\alpha_s}\\right|_{\\alpha_s=0} = \\frac{\\partial \\mathcal{L}}{\\partial \\hat{y}} \\odot f_{\\text{DE}}(x) \\odot \\mathbf{h}_s \\odot \\gamma(m_{\\text{even}}) \\neq 0 \\quad (W_{\\gamma} \\sim \\mathcal{N}(0, 0.02^2))",
            "explanation": "Initializing $\\alpha = 0$ while keeping inner projection weights $W_{\\gamma}, W_{\\beta}$ small and non-zero gives exact baseline output AND immediate non-zero first-step gradients!"
          },
          {
            "label": "Differential Highway Gate L2 Shrinkage",
            "latex": "\\mathcal{L}_{\\text{total}} = \\mathcal{L}_{\\text{Huber+IC}}(\\hat{y}, y) + \\lambda_{\\text{gate}}\\Big(\\|\\alpha_s\\|_2^2 + \\|\\alpha_r\\|_2^2\\Big)",
            "explanation": "Actively pulls uninformative text channels back to exact $0.0$ unless held-out gradient signal justifies opening the gate."
          }
        ]
      },
      "algorithm_steps": [
        "Synchronize receipt-gated headlines (t_text_recv <= t_recv) onto Queue A wakeups on 2023-01-30; zero out all daily-constant macro/filing channels (intraday_only=True) so constant scalars cannot memorize the day.",
        "Evaluate (or freeze) the exact degree-1 Homogeneous Multi-DE trunk f_DE(x_LOB) and compute radial queue norm r_LOB = sqrt(mean((x_LOB * inv_rms)^2)).",
        "Compress text via Lorentz Soft-Sphere normalization ($m / \\sqrt{1 + \\|m\\|_{\\text{rms}}^2 / c^2}$ with $c = 6$, so $c^2 = 36$ smoothly bounds extreme headline spikes) and project without bias into 7 semantic token groups mean-pooled to d_mm = 48.",
        "Compute bounded modulation gamma = 0.22 * tanh(W_even ctx_even) and coherence-gated directional residual beta = 0.22 * tanh(W_odd ctx_odd + ...), masking arrival half-spread channels [48:60] to 0.0.",
        "Optimize highway parameters + alpha_s, alpha_r (initialized at 0.0) across 6 purged 450 s blocks with L2 gate penalty 0.015, calibrate held-out out-of-block (OOB) leverage, and step BellmanQVIDPController."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef build_horizon_masks_74(horizon_separation: bool = False) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Construct (h_scale, h_res) matching _build_horizon_gate_mask in lob_de_news_fusion.py.\"\"\"\n    if not horizon_separation:\n        h_s, h_r = np.ones(74, dtype=np.float64), np.ones(74, dtype=np.float64)\n        h_r[48:60] = 0.0  # arrival half-spread e0 [48:60] never takes odd news drift\n        return h_s, h_r\n    h_s = np.full(74, 0.72, dtype=np.float64)\n    h_s[np.r_[0:24, 48:66]] = 0.0   # FAST (0-3 s + e0): pure LOB + DE\n    h_s[np.r_[24:48, 66:70]] = 0.72 # MED  (3-30 s): partial catalyst modulation\n    h_s[70:74] = 1.00               # MESO (30-300 s): full catalyst continuation\n    return h_s, h_s.copy()\n\ndef zero_gate_film_forward_paired(\n    xb: np.ndarray, xs: np.ndarray, f_de_b: np.ndarray, f_de_s: np.ndarray,\n    mm_b: np.ndarray, params: dict, horizon_separation: bool = False,\n) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Exact A3_homog_de_zerogate_film forward pass + project_z2_v3_pair.\"\"\"\n    odd_d = 36\n    mm_s = np.concatenate([-mm_b[:, :odd_d], mm_b[:, odd_d:]], axis=-1)\n    h_s, h_r = build_horizon_masks_74(horizon_separation=horizon_separation)\n    gate_s, gate_r = np.tanh(params[\"alpha_scale\"]) * h_s, np.tanh(params[\"alpha_res\"]) * h_r\n    outs = []\n    for x_v, f_v, mm_v in ((xb, f_de_b, mm_b), (xs, f_de_s, mm_s)):\n        r_lob = np.sqrt(np.mean((x_v * params[\"lob_inv_rms\"]) ** 2, axis=-1, keepdims=True) + 1e-24)\n        mm_m = mm_v * params[\"intraday_mask\"]\n        mm_sat = mm_m / np.sqrt(1.0 + np.mean(mm_m ** 2, axis=-1, keepdims=True) / 36.0)  # Lorentz c=6\n        ctx_odd = np.tanh(mm_sat[:, :odd_d] @ params[\"W_pool_odd\"])\n        ctx_even = np.tanh(mm_sat[:, odd_d:] @ params[\"W_pool_even\"])\n        gamma = 0.22 * np.tanh(ctx_even @ params[\"W_even_scale\"])\n        beta = 0.22 * np.tanh(ctx_odd @ params[\"W_odd_dir\"])\n        outs.append(f_v * (1.0 + gate_s[None, :] * gamma) + r_lob * (gate_r[None, :] * beta))\n    pb, ps = outs[0].copy(), outs[1].copy()\n    exc = np.maximum(0.0, 0.5 * (pb[:, 48:60] + ps[:, 48:60]))\n    pb[:, 48:60], ps[:, 48:60] = pb[:, 48:60] - exc, ps[:, 48:60] - exc\n    rem = np.maximum(0.0, pb[:, 48:60] + ps[:, 48:60])\n    pb[:, 48:60], ps[:, 48:60] = pb[:, 48:60] - rem, ps[:, 48:60] - rem\n    m_odd = 0.5 * (pb[:, 60:74] - ps[:, 60:74])\n    pb[:, 60:74], ps[:, 60:74] = m_odd, -m_odd\n    return pb, ps",
      "pros": [
        "Strongest 2-day pair score among 1-day methods (+4.3298 BTC Base / +10.0785 Sum4; +1.4462 Base / +2.3658 Sum4 on FOMC announcement day 2023-02-01).",
        "Structural zero-gate nesting ensures step-0 parity with pure-queue physics and exact silence when mm = 0, eliminating unguarded multimodal overfitting.",
        "Strong high-fee stress protection across 26 monthly sessions (+4.0923 BTC Fees1 vs +3.1187 in pure-queue Card 01)."
      ],
      "cons": [
        "Scientific honesty caveat (2,750-account causal news study in NEWS_VALUE_DECISION_MEMO.md): on the 26-session Base account, N6 trailed matched pure-queue N0 by -0.5024 BTC, and constant/lagged text placebos showed the high-fee gain came primarily from non-semantic activity dampening!",
        "Single-day 6-block CV shares frozen trunk representations across outer blocks unless run under the strictly nested 6x5 protocol (Card 14).",
        "Requires point-in-time Dual-LLM / Hawkes text preprocessing pipeline in live multimodal mode (gracefully falls back to pure f_DE when mm = 0)."
      ],
      "conclusion": "Card 12 is a masterclass in both multimodal neural engineering AND scientific integrity: Zero-Gate FiLM with radial scaling is the cleanest mathematical way to fuse noisy text into a physics backbone on 1 day of data—and running rigorous counterfactual placebo controls revealed that its multi-month benefit operates mainly as a high-fee activity brake.",
      "student_qa": [
        {
          "question": "What happens if you initialize BOTH alpha_scale = 0 AND W_even_scale = 0 at step 0?",
          "answer": "You hit a permanent dead saddle point! By the product rule, dL/d(alpha) is proportional to gamma(m) = tanh(ctx @ W_even_scale), and dL/d(W_even_scale) is proportional to tanh(alpha). If BOTH are 0 at step 0, BOTH gradients equal exact 0.0 forever, so the gate can never open! Setting alpha = 0 while initializing W_even_scale ~ N(0, 0.02^2) keeps step-0 output exact f_DE(x) while giving alpha a clean non-zero gradient on batch 1."
        },
        {
          "question": "Why do we multiply the additive news shift beta by the queue radial norm r_LOB?",
          "answer": "Imagine a breaking headline arrives at 03:15 UTC while the digital waiting line is completely still (r_LOB -> 0, zero queue pressure). Without r_LOB scaling, an unscaled additive offset +beta(m) would hallucinate a constant price jump independent of market scale and violate F(c*x, m) = c*F(x, m). Multiplying by r_LOB ensures news modulates active market moves proportionally and stays quiet on dead books."
        },
        {
          "question": "How did the 2,750-account causal isolation study discover that N6's high-fee advantage came from 'activity dampening' rather than semantic text comprehension?",
          "answer": "Researchers ran N6 side-by-side against two clever placebos: (1) replacing real headlines with a constant average text vector, and (2) shifting real headlines by several days! Both placebos reproduced nearly the same Base slowdown and High-Fee saving, proving that the even scale gate $(1 + \\text{gate} \\cdot \\gamma)$ had learned a slight negative average multiplier that acted like a conservative volume brake—which hurts low-fee Base (`-0.50 BTC`) but saves fees in $3.5\\times$ Higher-Fees (`+0.85 BTC`)!"
        },
        {
          "question": "What exact numbers sit inside horizon_mask (h_s, h_r in R^74) in lob_de_news_fusion.py, and why does fast_gate_scale = 0.0 block news from modifying 0s-3s fast arrival channels while allowing 0.72 on 3s-30s and 1.00 on 30s-300s?",
          "answer": "In `_build_horizon_gate_mask` (`lob_de_news_fusion.py:354-369, 859-879`), passive arrival cost `e0` (`[48:60]`) is ALWAYS masked to `0.0` for odd shifts $\\mathbf{h}_r$ so headlines never hallucinate negative half-spreads. When `horizon_separation=True` (default in `A5`, uniform `1.0` outside `[48:60]` in base `A3`), `FAST_COLS_74` (`[0:24]` = `e1, de13` and `[48:66]` = `e0` + `0.3s..3s` mid-drift) receive `fast_gate_scale = 0.0`, `MED_COLS_74` (`[24:48]` = `de310, de1030` and `[66:70]` = `10s..30s` mid-drift) receive `med_gate_scale = 0.72`, and `MESO_COLS_74` (`[70:74]` = `100s, 300s` mid-drift) receive `meso_gate_scale = 1.00`. Why? Over `0–3 s`, queue physics and arrival sweeps have vastly higher signal-to-noise than asynchronous syndicated headlines (whose scraping/wire jitter easily exceeds $500\\text{ ms}$), whereas genuine macro catalysts express themselves as multi-second (`3–30 s`) and multi-minute (`30–300 s`) continuation!"
        }
      ],
      "is_top10": false
    },
    {
      "slug": "n6-dv",
      "card_number": 13,
      "part_number": 1,
      "title": "1-Day Two-Queue Homogeneous DE + Zero-Gate FiLM Text (`n6-dv`)",
      "readme_name": "1-Day LOB + Homog DE + Zero-Gate FiLM News (N6 DV, Regen.)",
      "family_number": 3,
      "family_id": "family_3",
      "family_label": "Family 3 · 1-Day Multimodal Text Fusion",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 1 paired day alone (2023-01-30 Queue A + Queue B + receipt text; 1-day task-eligible)",
      "compute_profile": "Two-venue Homogeneous DE + Zero-Gate FiLM + Dual-Venue Bellman QVI DP (~1.9 ms CPU)",
      "source_files": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/lob_de_news_fusion.py",
        "src/trading_olivie/controllers/dp_bellman.py",
        "src/trading_olivie/controllers/multimodal_dual_hjb.py"
      ],
      "benchmark_highlight": "Expands 1-Day N6 26-session Manifest 1 s Sum4 from +17.1667 (SV) to +21.2133 BTC (+13.4110 Base; +19.5693 Sum4 at 3 s depletion; +19.3883 on Fixed $0.50), and ranks #4 on the 2-day dual-venue leaderboard (+2.8704 Base / +8.6191 Sum4).",
      "diagram_svg": "./static/book_cards/n6-dv.svg",
      "mini_icon_svg": "./static/method_icons/n6-dv.svg",
      "diagram_title": "Two-Queue Homogeneous DE + Zero-Gate FiLM Text Fusion (n6-dv)",
      "diagram_desc": "Architecture diagram for N6 DV: paired Queue A (BitMEX) and Queue B (Deribit) tapes plus receipt-gated text feed a two-venue Homogeneous DE trunk modulated by zero-initialized FiLM gates into a Dual-Venue Bellman QVI controller.",
      "plain_english_summary": "Card 13 (N6 DV) marries the two strongest ideas from Families 1 and 3: exact degree-1 homogeneous two-queue coupling (from Card 03) and zero-initialized FiLM text modulation (from Card 12), routed into a Dual-Venue Bellman QVI dynamic programming controller across Queue A (BitMEX) and Queue B (Deribit). Just like Card 12, the text gate starts at exact zero so the model defaults cleanly to two-venue queue physics when headlines are quiet; when large macro moves arrive across the 26 monthly sessions, simultaneous +/-$1.0M execution across both servers lifts 1-day multimodal 26-session Manifest Sum4 by over +4.04 BTC (+21.2133 vs +17.1667 SV) while respecting Queue B's steeper 1.00 / 5.00 bp service fees.",
      "real_world_analogy": "Think of coordinating two parallel airport runways (Runway A with low landing fees, Runway B with higher landing fees) linked to both ground surface radar (coupled queue PDEs) and regional weather alerts (zero-gate FiLM text). Clear weather uses normal radar spacing across both runways; storm alerts tighten safety spacing so expensive Runway B is used only for high-priority flights.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Paired Queue A + Queue B Tapes & Receipt-Gated Text",
          "role": "Synchronizes 2023-01-30 BitMEX and Deribit depth-10 books via causal as-of lookup alongside nanosecond receipt-stamped global news embeddings."
        },
        {
          "step": 2,
          "block": "Two-Queue Degree-1 Homogeneous DE Trunk",
          "role": "Computes cross-venue ADI-Prony sweeps and finite-speed Telegrapher lead-lag waves satisfying F(c*x_A, c*x_B) = c * F(x_A, x_B)."
        },
        {
          "step": 3,
          "block": "Zero-Initialized Pooled FiLM Modulator (gamma_0, beta_0)",
          "role": "Applies (1 + gamma_0(n_t)) * h_DE + r_LOB * beta_0(n_t) initialized at zero gate so quiet-news periods preserve exact two-venue queue physics."
        },
        {
          "step": 4,
          "block": "Venue-Specific Purged Calibration & Fee Hurdles",
          "role": "Calibrates 5 ms and 50 ms edges across 6 purged blocks and enforces 0.50/1.75 bp hurdles on Queue A versus 1.00/5.00 bp hurdles on Queue B."
        },
        {
          "step": 5,
          "block": "Dual-Venue Bellman QVI DP (1 s & 3 s Depletion)",
          "role": "Plans joint (q_A, q_B) trajectories with patient 1.05 s timeout slicing, 50 ms ack-rescheduling, and mandatory [0, 0] flat close at 23:50:00 UTC."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "x_t^{A,B} \\in \\mathbb{R}^{143}",
            "meaning": "Synchronized two-venue degree-1 homogeneous queue state at wakeup $t$."
          },
          {
            "symbol": "n_t \\in \\mathbb{R}^{96}",
            "meaning": "Receipt-causal intraday-masked news vector ($t_{\\text{text,recv}} \\le t$)."
          },
          {
            "symbol": "(q_A, q_B) \\in [-10^6, +10^6]^2",
            "meaning": "Joint USD inventory vector across Queue A and Queue B."
          },
          {
            "symbol": "\\tau_{\\text{mem}} \\in \\{1\\text{ s}, 3\\text{ s}\\}",
            "meaning": "Level-by-level self-depletion memory window tested on each venue's matching engine."
          }
        ],
        "equations": [
          {
            "label": "Two-Queue Zero-Gate FiLM Forecast Operator",
            "latex": "h_{\\text{DV}}^{\\text{FiLM}}(x_t^{A,B}, n_t) = \\big(1 + \\tanh(\\alpha_s)\\odot\\gamma(n_t)\\big)\\odot h_{\\text{HomogDE}}(x_t^{A,B}) + r_{\\text{LOB}}\\,\\tanh(\\alpha_r)\\odot\\beta(x_t^{A,B}, n_t)",
            "explanation": "Preserves both two-venue buy-sell reflection symmetry and exact degree-1 scale covariance across multi-year BTC price shifts."
          },
          {
            "label": "Dual-Venue Bellman QVI Value Step with Patient Refill Exit",
            "latex": "V_t(q_A, q_B) = \\max_{\\Delta q_A, \\Delta q_B}\\!\\Big\\{\\sum_{v \\in \\{A,B\\}}\\big(\\hat{e}_t^v(\\Delta q_v) - c_v|\\Delta q_v|\\big) - \\Psi_{\\text{risk}}(q_A', q_B') + V_{t+1}(q_A', q_B')\\Big\\}",
            "explanation": "Allocates clips to Queue A first when edge is moderate (0.50 bp fee) and engages Queue B simultaneously when net edge clears its 1.00 bp (or 5.00 bp) hurdle."
          }
        ]
      },
      "algorithm_steps": [
        "Ingest paired 2023-01-30 Queue A + Queue B raw depth-10 recordings and receipt-synced news; apply zero_mu=True RMS scaling on queue channels and intraday_only=True masking on news.",
        "Fit the two-venue Homogeneous DE trunk + Zero-Gate FiLM wrapper across 6 purged 450 s blocks.",
        "Calibrate out-of-block root-Fisher leverage slopes and bind forecasts to DualVenueBellmanQVIDPController (patient_timeout_close=True, ack_reschedule_50ms=True).",
        "During evaluation on raw .txt.gz tapes, match orders on both servers via monotone ExchangeAsOfIndex with recorded manifest tick sizes ($0.50 pre-2024-08, $0.10 post-2024-08 on Queue A).",
        "Audit both 1 s (+21.2133 Sum4) and 3 s (+19.5693 Sum4) self-depletion ledgers and enforce [0, 0] flat end-of-day inventory."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef dual_venue_film_qvi_step(\n    h_de_pair: np.ndarray, r_lob: float, ctx_even: np.ndarray, ctx_odd: np.ndarray,\n    alpha_s: np.ndarray, alpha_r: np.ndarray, w_gam: np.ndarray, w_bet: np.ndarray,\n    q_a: int, q_b: int, fee_a_bp: float, fee_b_bp: float, delta_basis_bp: float,\n) -> tuple[int, int]:\n    \"\"\"Single wakeup step combining 2-venue Zero-Gate FiLM modulation and 2D QVI clip choice.\"\"\"\n    gamma = 0.22 * np.tanh(ctx_even @ w_gam)\n    beta = 0.22 * np.tanh(ctx_odd @ w_bet)\n    # h_de_pair has shape [2_sides, 12_fast_cols]; col 0 = 5ms touch edge\n    mod_edge = h_de_pair * (1.0 + np.tanh(alpha_s)[None, :] * gamma[None, :]) + r_lob * (np.tanh(alpha_r)[None, :] * beta[None, :])\n    buy_a_bp, sell_a_bp = float(mod_edge[0, 0]), float(mod_edge[1, 0])\n    net_dir_a = 0.5 * (buy_a_bp - sell_a_bp)\n    net_dir_b = net_dir_a - 0.30 * delta_basis_bp\n\n    clip = 250_000\n    cap = 1_000_000\n    dq_a = 0\n    if net_dir_a > fee_a_bp + 0.35 and q_a + clip <= cap:\n        dq_a = clip\n    elif -net_dir_a > fee_a_bp + 0.35 and q_a - clip >= -cap:\n        dq_a = -clip\n\n    dq_b = 0\n    hurdle_b = fee_b_bp + (0.80 if fee_b_bp >= 5.0 else 0.45)\n    if net_dir_b > hurdle_b and q_b + clip <= cap:\n        dq_b = clip\n    elif -net_dir_b > hurdle_b and q_b - clip >= -cap:\n        dq_b = -clip\n    return dq_a, dq_b",
      "pros": [
        "Top 1-day multimodal 26-session score (+21.2133 BTC Manifest 1 s Sum4 / +13.4110 Base), outperforming single-venue N6 SV (+17.1667) by +4.0466 BTC across multi-year regimes.",
        "Retains +19.5693 BTC Sum4 even when self-depletion memory is tripled from 1 s to 3 s, confirming low double-spend sensitivity.",
        "Recorded-tick Exch-AsOf replay eliminates timestamp-inversion artifacts (0 fill-price audit violations)."
      ],
      "cons": [
        "On the 2-day pair (2023-01-30 + 2023-02-01), Queue B's 2x-3x higher service fees and basis friction yield lower Base BTC than single-venue N6 SV (+2.8704 DV vs +4.3298 SV).",
        "Inherits the same non-semantic news caveat documented in Card 12: multi-month gains over Rung 1 DV (+20.0101 Fixed vs +19.3883 Fixed) come primarily from Homog DE scale invariance + high-fee dampening rather than semantic text alpha.",
        "Requires synchronized dual-exchange connectivity in live deployment."
      ],
      "conclusion": "Card 13 demonstrates how cleanly homogeneous physics and zero-gate modulation scale from one queue to two coupled queues: when evaluated honestly on recorded $0.10 ticks and monotone exchange clocks, dual-venue capacity adds +4.05 BTC over single-venue N6 across 26 monthly sessions.",
      "student_qa": [
        {
          "question": "Why did N6 DV score higher on Manifest $0.10 Exch-AsOf (+21.2133 Sum4) than on historical Fixed $0.50 Recv (+19.3883 Sum4)?",
          "answer": "After August 2024, BitMEX reduced its minimum price grid step from `$0.50` to `$0.10`. Replaying late-2024 and 2025 recordings on a synthetic quantized `$0.50` grid artificially widens top-of-book crossing costs to at least `$0.50`, whereas true recorded-tick Exch-AsOf replay charges the actual narrower `$0.10` to `$0.20` recorded spread!"
        },
        {
          "question": "What does '0 timestamp-inversion violations via ExchangeAsOfIndex' mean in distributed systems terms?",
          "answer": "Occasionally, network packet routing or multi-feed merging delivers book rows slightly out of exchange-clock order, or emits an unclocked `OrderbookClear` reset. `ExchangeAsOfIndex` enforces strict lexicographic monotonicity $\\max_{\\tau_i \\le t_{\\text{exec}}} (\\tau_i, i)$ and invalidates stale pre-clear rows so an order arriving at $t_{\\text{exec}}$ never matches against an anachronistic snapshot."
        },
        {
          "question": "Why does 3-second depletion memory reduce 26-session Sum4 by only ~7.7% (+21.21 -> +19.57) instead of 50%+?",
          "answer": "Because BellmanQVIDPController spaces patient timeout slices by 1.05 s, respects probe-backoff timers after partial fills, and splits large directional exposure across TWO independent exchange queues—so it rarely tries to hammer the exact same depleted price rung twice within 3 seconds."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "n6-nested",
      "card_number": 14,
      "part_number": 1,
      "title": "1-Day `N6` Strictly Nested `6x5` Isolation Protocol (`n6-nested`)",
      "readme_name": "1-Day N6 Strictly Nested 6×5 Jan + Frozen Feb (SV, Locked SV0)",
      "family_number": 3,
      "family_id": "family_3",
      "family_label": "Family 3 · 1-Day Multimodal Text Fusion",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "1-day nested 6-outer x 5-inner double cross-validation on 2023-01-30 (0/30 base-OOF overlap)",
      "compute_profile": "6 x 5 = 30 isolated inner fits during training audit; identical 1x runtime on held-out days",
      "source_files": [
        "src/trading_olivie/data/splits.py",
        "src/trading_olivie/models/lob_de_news_fusion.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "Decontaminates same-day 2023-01-30 out-of-fold (OOF) optimism from +7.7127 Sum4 (standard 6-block) to +3.8864 Sum4 (+1.9919 Base, 0/30 shared base-model rows), while held-out 2023-02-01 remains identical at +1.4462 Base / +2.3658 Sum4 (+6.2522 2-day Sum4).",
      "diagram_svg": "./static/book_cards/n6-nested.svg",
      "mini_icon_svg": "./static/method_icons/n6-nested.svg",
      "diagram_title": "Strictly Nested 6x5 Double Cross-Validation Isolation Protocol (n6-nested)",
      "diagram_desc": "Architecture diagram for n6-nested: partitions 2023-01-30 into 6 outer blocks with 450s two-sided embargo walls, fits 5 inner base N6 models strictly inside each outer training subset, calibrates on inner OOF, and scores outer validation.",
      "plain_english_summary": "Here is one of the sneakiest bugs in stacked machine learning: suppose you train a base physics trunk across 6 folds of January 30, then train a second-stage news wrapper AND a leverage calibrator on those 6 out-of-fold predictions, and finally report the stitched January 30 PnL (+7.71 Sum4). Even with a 450 s gap, Stage 2's weights for Outer Block 1 were fitted on Outer Blocks 2..6—whose base predictions came from base models that HAD trained on Outer Block 1! Card 14 (n6-nested) eliminates every trace of that indirect second-stage sharing via Strictly Nested 6 x 5 Double Cross-Validation: for each of the 6 outer validation blocks k, Outer Block k is locked in a vault first, and 5 brand-new inner folds are fitted purely inside the remaining 5 blocks (0/30 overlap!). The January 30 score drops honestly from +7.71 to +3.89 Sum4—much closer to true next-day February 1 (+2.37 Sum4)!",
      "real_world_analogy": "Imagine 6 teachers writing a practice exam: if Teacher 1 grades Student Group 1 using an answer-key rubric tuned on Groups 2-6, where Teachers 2-6 had already peeked at Group 1's questions when writing their hints, Group 1's practice score will look artificially rosy! Nested 6x5 locks Group 1's exam in a safe BEFORE any teacher writes hints or tunes the rubric.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "6 Outer Contiguous Blocks with Two-Sided 450 s Walls",
          "role": "Splits 2023-01-30 into K = 6 outer blocks; for each k in {1..6}, deletes all rows within 450 s of Outer Block k before any inner step begins."
        },
        {
          "step": 2,
          "block": "5 Inner Sub-Folds (6 x 5 = 30 Isolated Fits)",
          "role": "Partitions the surviving outer-training rows into L = 5 purged inner sub-folds so base Homogeneous DE + N6 anchors never see a single row from Outer Block k."
        },
        {
          "step": 3,
          "block": "Inner-OOF Simplex Blend & Leverage Calibrator",
          "role": "Fits ensemble weights, FiLM highway gates, and root-Fisher leverage slopes strictly on the 5 inner sub-folds' out-of-fold predictions."
        },
        {
          "step": 4,
          "block": "Locked SV0 Controller & Outer Block Stitching",
          "role": "Evaluates Outer Block k once using the inner-calibrated pipeline (with locked pre-registered SV0 controller settings) and stitches all 6 outer blocks chronologically."
        },
        {
          "step": 5,
          "block": "Frozen Full-Day Deployment on Disjoint 2023-02-01",
          "role": "Deploys the full 2023-01-30 checkpoint untouched onto 2023-02-01, reproducing the exact +1.4462 Base / +2.3658 Sum4 result."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "k \\in \\{1, \\dots, 6\\}",
            "meaning": "Outer evaluation block index partitioning `2023-01-30`."
          },
          {
            "symbol": "\\ell \\in \\{1, \\dots, 5\\}",
            "meaning": "Inner cross-validation fold index strictly inside outer training set $k$."
          },
          {
            "symbol": "\\mathcal{B}_{450\\text{s}}(S)",
            "meaning": "Temporal dilation of index set $S$ by $\\pm 450\\text{ s}$ (300 s label + 150 s state buffer)."
          },
          {
            "symbol": "\\theta_{\\text{base}}^{(k,\\ell)},\\; \\phi_{\\text{cal}}^{(k)}",
            "meaning": "Inner base parameters and outer-fold-isolated second-stage calibrator parameters."
          }
        ],
        "equations": [
          {
            "label": "Zero-Overlap Nested Isolation Invariant (0 / 30 Shared Base Rows)",
            "latex": "\\mathcal{D}_{\\text{train}}^{(k,\\ell)} \\cap \\mathcal{B}_{450\\text{s}}\\!\\big(\\mathcal{D}_{\\text{val}}^{(k)}\\big) = \\emptyset \\quad \\land \\quad \\mathcal{D}_{\\text{train}}^{(k,\\ell)} \\cap \\mathcal{B}_{450\\text{s}}\\!\\big(\\mathcal{D}_{\\text{inner-val}}^{(k,\\ell)}\\big) = \\emptyset",
            "explanation": "Enforces two nested 450 s exclusion walls simultaneously: inner training never touches outer validation k AND never touches inner validation (k, l)."
          },
          {
            "label": "Strictly Isolated Outer-Block Forecast Composition",
            "latex": "\\hat{e}_{i}^{\\text{nested}} = \\Phi_{\\phi_{\\text{cal}}^{(k)}}\\!\\left(\\frac{1}{5}\\sum_{\\ell=1}^{5} f_{\\theta_{\\text{base}}^{(k,\\ell)}}(x_i, m_i)\\right) \\qquad \\forall i \\in \\mathcal{D}_{\\text{val}}^{(k)}",
            "explanation": "Every parameter that touches sample $i$ in Outer Block $k$—scaler, base DE, FiLM gate, and calibrator—was estimated exclusively outside $\\mathcal{B}_{450\\text{s}}(\\mathcal{D}_{\\text{val}}^{(k)})$."
          }
        ]
      },
      "algorithm_steps": [
        "Generate K = 6 outer purged block splits on 2023-01-30 timestamps t_ns with embargo_s = 450.0 s.",
        "For each outer fold k = 0..5, extract the surviving outer training indices I_trn^(k) (note: when k is an interior block 1..4, I_trn^(k) has a hole where block k + 2*450 s was removed!).",
        "Partition I_trn^(k) into L = 5 inner purged sub-folds with embargo_s = 450.0 s; verify programmatically that every (k, l) inner training set has 0 intersection with B_450s(D_val^(k)).",
        "Fit 5 inner base + N6 FiLM models, collect inner-OOF predictions across I_trn^(k), and fit outer-k's calibrator phi_cal^(k) strictly on those inner-OOF predictions.",
        "Predict on D_val^(k) using the 5 inner models + phi_cal^(k), stitch all 6 outer validation segments into one full-day score array, and run Locked SV0 Bellman QVI backtest."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef make_purged_splits_1d(t_ns: np.ndarray, idx_pool: np.ndarray, n_blocks: int, embargo_ns: int) -> list[tuple[np.ndarray, np.ndarray]]:\n    \"\"\"Split sorted index pool into n_blocks folds with two-sided temporal embargo_ns.\"\"\"\n    edges = np.linspace(0, len(idx_pool), n_blocks + 1, dtype=np.int64)\n    folds = []\n    for b in range(n_blocks):\n        val_idx = idx_pool[edges[b] : edges[b + 1]]\n        t_lo, t_hi = int(t_ns[val_idx[0]]), int(t_ns[val_idx[-1]])\n        t_pool = t_ns[idx_pool]\n        keep = (t_pool < t_lo - embargo_ns) | (t_pool > t_hi + embargo_ns)\n        trn_idx = idx_pool[keep]\n        if np.intersect1d(trn_idx, val_idx).size != 0:\n            raise RuntimeError(\"Overlap detected\")\n        folds.append((trn_idx, val_idx))\n    return folds\n\ndef run_strictly_nested_6x5_audit(t_ns: np.ndarray, x: np.ndarray, y: np.ndarray) -> np.ndarray:\n    \"\"\"6-outer x 5-inner nested CV with 0/30 shared base-OOF rows (450 s two-sided gap).\"\"\"\n    emb_ns = int(450 * 1_000_000_000)\n    all_idx = np.arange(len(t_ns), dtype=np.int64)\n    outer_folds = make_purged_splits_1d(t_ns, all_idx, n_blocks=6, embargo_ns=emb_ns)\n    stitched_oof = np.zeros_like(y, dtype=np.float64)\n\n    for k, (outer_trn, outer_val) in enumerate(outer_folds):\n        inner_folds = make_purged_splits_1d(t_ns, outer_trn, n_blocks=5, embargo_ns=emb_ns)\n        inner_oof = np.zeros((len(outer_trn), y.shape[1]), dtype=np.float64)\n        pos_map = {int( row_i ): p for p, row_i in enumerate(outer_trn)}\n        inner_weights = []\n        for inner_trn, inner_val in inner_folds:\n            # Closed-form inner anchor fit strictly inside inner_trn (zero outer_val exposure!)\n            gram = x[inner_trn].T @ x[inner_trn] + 250.0 * np.eye(x.shape[1])\n            w_kl = np.linalg.solve(gram, x[inner_trn].T @ y[inner_trn])\n            inner_weights.append(w_kl)\n            locs = [pos_map[int(r)] for r in inner_val]\n            inner_oof[locs] = x[inner_val] @ w_kl\n        # Calibrate slope strictly on inner_oof, then score outer_val\n        num = float(np.sum(inner_oof * y[outer_trn]))\n        den = max(float(np.sum(inner_oof * inner_oof)), 1e-9)\n        slope_k = np.clip(num / den, 0.70, 2.55)\n        w_mean = sum(inner_weights) / len(inner_weights)\n        stitched_oof[outer_val] = slope_k * (x[outer_val] @ w_mean)\n    return stitched_oof",
      "pros": [
        "Eliminates second-stage base-OOF contamination (0/30 shared base-anchor rows), giving a realistic same-day estimate (+3.89 Sum4 vs +2.37 next-day Feb 1, compared with +7.71 un-nested!).",
        "Leaves the deployed full-day model for held-out days (2023-02-01) completely unchanged while making same-day validation trustworthy.",
        "Teaches a reusable golden rule for any stacked ML pipeline (blending, isotonic calibration, FiLM wrappers, meta-routers)."
      ],
      "cons": [
        "Increases offline same-day validation compute by ~5x (30 inner fits instead of 6 single-loop fits).",
        "Each inner fold trains on ~(4/6) * (4/5) = 53% of the 24-hour tape (minus four 450 s embargo zones), slightly under-estimating full-session data capacity.",
        "Still allows early-morning blocks (e.g., 02:00 UTC) to be scored using inner models trained on late-afternoon blocks (e.g., 18:00 UTC) of the same day—addressed by Card 15!"
      ],
      "conclusion": "Card 14 is essential reading for anyone building multi-stage ML systems: whenever Stage 2 (a calibrator, blender, or FiLM gate) fits on out-of-fold predictions of Stage 1, single-loop cross-validation leaks indirect information across blocks; nested 6x5 closes that loophole completely.",
      "student_qa": [
        {
          "question": "Can you trace the exact path of indirect leakage in standard 1-loop 6-block CV when a Stage-2 wrapper is present?",
          "answer": "Suppose Block 1 is our test block. In 1-loop CV, Fold 2's base model trains on {Block 1, Blocks 3..6} and predicts on Block 2. If Block 1 had an unusual afternoon crash, Fold 2's weights absorbed that crash pattern and echoed it into Block 2's OOF predictions! Then Stage 2 trains on {Block 2..6 OOF} to pick feature gates and leverage for scoring Block 1—indirectly importing knowledge of Block 1! Locking Block 1 out BEFORE fitting inner base models breaks that chain."
        },
        {
          "question": "Why did held-out February 1, 2023 stay at the exact same +1.4462 Base / +2.3658 Sum4 in both Card 12 and Card 14?",
          "answer": "Because February 1 is an entirely separate future calendar day! Nested 6x5 vs. single-loop 6-block changes ONLY how we cross-validate January 30 against itself without peeking; when deploying forward onto February 1, all 2023-01-30 data lies strictly in the past."
        },
        {
          "question": "Why does an interior outer fold (say, Block 3 out of 6) lose FOUR 450-second embargo slices inside its inner folds?",
          "answer": "Removing Block 3 cuts 450 s from the end of Block 2 and 450 s from the start of Block 4 (two outer walls), and then holding out an interior inner sub-fold cuts another 450 s on each side of the inner validation block—totaling up to 1,800 s (30 minutes) of clean safety buffers."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "n6-forward",
      "card_number": 15,
      "part_number": 1,
      "title": "1-Day `N6` Forward-Only Expanding Intraday Fit (`n6-forward`, `04:00 UTC`)",
      "readme_name": "1-Day N6 Forward-Only Jan (04:00 UTC) + Frozen Feb (SV, Stock DP)",
      "family_number": 3,
      "family_id": "family_3",
      "family_label": "Family 3 · 1-Day Multimodal Text Fusion",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Strictly chronological past-only intraday refits from 04:00 UTC on 2023-01-30 (0 later rows)",
      "compute_profile": "Sequential expanding prefix refits (04:00..23:50 UTC) + unmodified Stock Bellman QVI DP",
      "source_files": [
        "src/trading_olivie/data/splits.py",
        "src/trading_olivie/models/lob_de_news_fusion.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "Zero future same-day rows: earns positive BTC in ALL 4 stress scenarios on 2023-01-30 (+1.7700 Base / +0.6511 Fees1 / +0.4584 50ms / +0.4741 Comb = +3.3537 Sum4) + frozen 2023-02-01 (+2.3658 Sum4) = +5.7194 2-day Sum4.",
      "diagram_svg": "./static/book_cards/n6-forward.svg",
      "mini_icon_svg": "./static/method_icons/n6-forward.svg",
      "diagram_title": "Strictly Past-Only Expanding Intraday Fit from 04:00 UTC (n6-forward)",
      "diagram_desc": "Architecture diagram for n6-forward: shows a 24-hour causal timeline starting with a 00:00-04:00 UTC warmup prefix, enforcing a 450s label-maturity barrier t_i + h <= t_k - 450s before sequential expanding N6 refits.",
      "plain_english_summary": "Even inside Card 14's strictly nested 6x5 audit, scoring the 02:00 UTC morning block of January 30 still trained on the 18:00 UTC evening block of January 30—because standard K-fold cross-validation allows training on later non-overlapping blocks of the same day. A skeptical student naturally asks: 'What if January 30 had a unique day-wide volatility mood, and seeing the evening helped predict the morning? Could an algorithm wake up at midnight with ZERO prior days, observe 00:00 to 04:00 UTC purely to warm up, and trade profitably from 04:00 to 23:50 UTC using ONLY already-matured past labels?' Card 15 (n6-forward) runs that exact test! Every refit at clock time $t_k$ includes a training pair $(x_i, y_{i,h})$ if and only if its target window completely finished at least 450 seconds before $t_k$ ($t_i + h \\le t_k - 450\\text{ s}$). Even on just 4-20 hours of strictly past data, it finishes positive across all four stress accounts (+1.77 Base / +3.35 Sum4)!",
      "real_world_analogy": "Imagine landing on a brand-new planet at midnight with no weather history at all. You spend the first 4 hours (00:00-04:00) strictly recording wind and pressure without launching your drone; starting at 04:00, you fly using a model refitted every few hours solely on mornings and afternoons that have ALREADY happened—never peeking at tonight's sunset.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "00:00..04:00 UTC Cold-Start Warmup Prefix",
          "role": "Holds the controller completely flat (0 orders) for the first 4 hours of 2023-01-30 to accumulate an initial causal training sample."
        },
        {
          "step": 2,
          "block": "450 s Label-Maturity Filter (t_i + h <= t_k - 450 s)",
          "role": "Admits past sample i at refit clock t_k only after its longest 300 s forward horizon plus a 150 s settlement buffer has completely elapsed in wall-clock time."
        },
        {
          "step": 3,
          "block": "Sequential Expanding N6 Zero-Gate FiLM Refits",
          "role": "Fits Homogeneous DE + Zero-Gate FiLM strictly on the matured prefix [00:00, t_k - 450 s] at sequential intraday checkpoints (04:00, 08:00, 12:00, 16:00, 20:00 UTC)."
        },
        {
          "step": 4,
          "block": "Past-Only Prefix Leverage Calibrator",
          "role": "Estimates zero-intercept root-Fisher calibration slopes strictly on prior intraday sub-blocks before t_k without touching a single row >= t_k."
        },
        {
          "step": 5,
          "block": "Unmodified Stock Bellman QVI DP Execution",
          "role": "Runs stock Bellman QVI control forward across [04:00, 23:50 UTC], closing flat at 23:50:00 UTC, paired with frozen full-day evaluation on 2023-02-01."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "t_k \\in \\{\\text{04:00}, \\text{08:00}, \\dots\\}\\text{ UTC}",
            "meaning": "Chronological intraday refit checkpoint timestamps on `2023-01-30`."
          },
          {
            "symbol": "h_{\\max} = 300.05\\text{ s}",
            "meaning": "Maximum forward target horizon (300 s drift + 50 ms wire delay)."
          },
          {
            "symbol": "\\Delta_{\\text{mat}} = 450\\text{ s}",
            "meaning": "Strict causal maturity buffer ensuring $t_i + h_{\\max} < t_k$."
          },
          {
            "symbol": "\\mathcal{T}_{\\text{fit}}(t_k)",
            "meaning": "Matured past-only training set available at checkpoint $t_k$."
          }
        ],
        "equations": [
          {
            "label": "Strict Causal Label-Maturity Admissibility Set",
            "latex": "\\mathcal{T}_{\\text{fit}}(t_k) = \\Big\\{(x_i, m_i, y_i) \\;:\\; t_i + h_{\\max} \\le t_k - 150\\text{ s} \\iff t_i \\le t_k - 450.05\\text{ s}\\Big\\}",
            "explanation": "Prevents subtle 'horizon lookahead' where a sample collected at 03:58 UTC has a 300 s label that peaks at prices at 04:03 UTC—after the 04:00 UTC trading block already started!"
          },
          {
            "label": "Piecewise Causal Forward Forecast Stream",
            "latex": "\\hat{e}_t^{\\text{fwd}} = \\begin{cases} 0, & t < \\text{04:00 UTC (flat warmup)} \\\\ \\Phi_{\\phi(t_k)}\\!\\big(f_{\\theta(t_k)}(x_t, m_t)\\big), & t_k \\le t < t_{k+1} \\end{cases}",
            "explanation": "Ensures zero post-t information in scalers, base weights, FiLM gates, and calibration slopes at every single nanosecond of the session."
          }
        ]
      },
      "algorithm_steps": [
        "Partition 2023-01-30 into 6 chronological 4-hour segments: Block 0 [00:00..04:00) is pure warmup (emit 0.0 edge, hold q = 0 inventory).",
        "At each boundary t_k for k = 1..5 (04:00, 08:00, 12:00, 16:00, 20:00 UTC), filter prefix indices where t_ns[i] <= t_k - 450.05 s.",
        "Compute zero_mu=True RMS input scales strictly on that matured prefix.",
        "Split the matured prefix into causal inner sub-blocks to fit both N6 Zero-Gate FiLM weights theta(t_k) and prefix-only calibration slopes phi(t_k).",
        "Freeze $(\\theta(t_k), \\phi(t_k))$ over the live interval $[t_k, t_{k+1})$ and drive Stock Bellman QVI DP through `23:50:00 UTC` flat close."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef run_intraday_forward_only_protocol(\n    t_ns: np.ndarray, xb: np.ndarray, xs: np.ndarray, yb: np.ndarray, ys: np.ndarray, origin_ns: int,\n) -> np.ndarray:\n    \"\"\"Strictly past-only expanding intraday fit starting at 04:00 UTC with 450.05 s label maturity.\"\"\"\n    ns_per_s = 1_000_000_000\n    maturity_ns = int(450.05 * ns_per_s)\n    # Checkpoints at 04:00, 08:00, 12:00, 16:00, 20:00, 24:00 UTC\n    edges_ns = [origin_ns + h * 3600 * ns_per_s for h in (4, 8, 12, 16, 20, 24)]\n    pred_b = np.zeros_like(yb, dtype=np.float64)\n\n    for k in range(len(edges_ns) - 1):\n        t_start, t_stop = edges_ns[k], edges_ns[k + 1]\n        live_mask = (t_ns >= t_start) & (t_ns < t_stop)\n        if not np.any(live_mask):\n            continue\n        # Strictly matured past rows ONLY: zero rows >= t_start - 450.05s!\n        fit_mask = t_ns <= (t_start - maturity_ns)\n        if int(np.sum(fit_mask)) < 64:\n            continue\n\n        xf_b, xf_s = xb[fit_mask], xs[fit_mask]\n        yf_b, yf_s = yb[fit_mask], ys[fit_mask]\n        rms_scale = np.maximum(np.sqrt(0.5 * (np.mean(xf_b ** 2, axis=0) + np.mean(xf_s ** 2, axis=0))), 1e-3)\n        x_aug = np.concatenate([xf_b / rms_scale, xf_s / rms_scale], axis=0)\n        y_aug = np.concatenate([yf_b, yf_s], axis=0)\n\n        # Split matured prefix 80/20 with 450s gap for causal prefix slope calibration\n        n_m = int(np.sum(fit_mask))\n        cut = max(32, int(0.8 * n_m))\n        gram = x_aug[:cut].T @ x_aug[:cut] + 250.0 * np.eye(x_aug.shape[1])\n        w_prefix = np.linalg.solve(gram, x_aug[:cut].T @ y_aug[:cut])\n        val_p = (xf_b[cut:] / rms_scale) @ w_prefix\n        slope = np.clip(float(np.sum(val_p * yf_b[cut:])) / max(float(np.sum(val_p ** 2)), 1e-9), 0.70, 2.20)\n        pred_b[live_mask] = slope * ((xb[live_mask] / rms_scale) @ w_prefix)\n    return pred_b",
      "pros": [
        "Gold-standard temporal causality inside a single day: zero future blocks, zero reverse-time regime sharing, and explicit 450 s label-maturity gating.",
        "Proves genuine positive single-day learnability across all 4 stress scenarios (+1.77 Base, +0.65 Fees1, +0.46 50ms, +0.47 Comb = +3.35 Sum4) despite losing the first 4 hours to warmup.",
        "Directly mirrors how cold-start online fine-tuning operates in Olivie Quantitative Web Studio."
      ],
      "cons": [
        "Forfeits all trading opportunities during 00:00..04:00 UTC warmup (16.7% of the day).",
        "Early 04:00..08:00 UTC predictions rely on just ~3.87 hours of training data, naturally yielding higher parameter variance than full-day 20-hour training folds.",
        "Sequential intraday refitting takes multiple passes compared with one frozen pre-session fit."
      ],
      "conclusion": "Together, Cards 12, 14, and 15 form a complete scientific staircase of same-day validation rigor (+7.71 standard 6-block -> +3.89 nested 6x5 -> +3.35 strictly past-only 04:00 UTC), showing students exactly how to measure and remove every layer of intra-day optimism.",
      "student_qa": [
        {
          "question": "Why isn't 't_i < t_k' enough to prevent future leakage when refitting at t_k = 04:00:00 UTC?",
          "answer": "Because supervised target y_i measures where the price went up to 300 seconds AFTER t_i! If you include a row from t_i = 03:59:00 UTC in your 04:00:00 UTC training batch, its label y_i contains the price at 04:04:00 UTC—giving the model 4 minutes of future prices inside the live trading window! Enforcing t_i + h_max <= t_k (and adding the 150 s buffer -> 450 s) ensures every label settled strictly in the past."
        },
        {
          "question": "Why does n6-forward earn slightly less on January 30 (+3.35 Sum4) than n6-nested (+3.89 Sum4)?",
          "answer": "Two transparent sample-size reasons: first, n6-forward sits completely flat from 00:00 to 04:00 UTC (0 trades during the first 4 hours, whereas n6-nested scores all 24 hours); second, at 04:00 UTC n6-forward trains on under 4 hours of data versus ~19 hours in n6-nested."
        },
        {
          "question": "Why do Cards 12, 14, and 15 all report the exact same +2.3658 Sum4 on February 1, 2023?",
          "answer": "Because once January 30 ends at 23:59:59 UTC, ALL 24 hours of January 30 are matured past history relative to February 1! Thus all three protocols deploy the exact same full-day January 30 frozen checkpoint onto February 1."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "resattn-sv",
      "card_number": 16,
      "part_number": 1,
      "title": "1-Day Queue-Queried Cross-Attention + Homogeneous DP (`resattn-sv`)",
      "readme_name": "1-Day ResAttnHomog Multimodal + DP (SV)",
      "family_number": 3,
      "family_id": "family_3",
      "family_label": "Family 3 · 1-Day Multimodal Text Fusion",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 1 day alone (2023-01-30 Queue A + 6-token news stream; 1-day task-eligible)",
      "compute_profile": "Homogeneous DE trunk + 6-token Pre-RMSNorm Self/Cross-Attention + Bellman QVI DP (~1.5 ms)",
      "source_files": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/news_attention.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "Strong 50 ms wire-delay resilience (+2.7306 BTC on 2023-01-30 at 50 ms; +7.8021 Jan Sum4, +1.1804 Feb 1 Sum4, +8.9825 2-day Sum4, +36.7487 Vault-1 D12 Sum4, and +16.4098 26-session Sum4).",
      "diagram_svg": "./static/book_cards/resattn-sv.svg",
      "mini_icon_svg": "./static/method_icons/resattn-sv.svg",
      "diagram_title": "Queue-Queried Cross-Attention + Degree-1 Residual Highway (resattn-sv)",
      "diagram_desc": "Architecture diagram for ResAttnHomogMultimodalModel: exact degree-1 Homogeneous DE trunk produces hidden state h_DE and even query Q_LOB=u_DE^2, attending over 6 credibility-gated news tokens (K_even, V_odd, V_even) with curved zero-gate residual highways.",
      "plain_english_summary": "Instead of pooling all 7 news tokens with equal weight (like Card 12), what if the live digital waiting line could selectively QUERY whichever news topic matches what the queue is doing right now—just like a Vaswani Transformer Decoder attending to Encoder memory tokens? Card 16 (ResAttnHomogMultimodalModel) splits the 96 text channels into 6 credibility-gated semantic tokens (Central Banks/Wires, Dual-LLM Consensus, Systemic Crises, Tech/SEC/Crypto, Cross-Asset 1m, and Queue-News Resonance) refined via Pre-RMSNorm self-attention, then queries them using Q_LOB = u_DE^2—the elementwise SQUARE of the unit-normalized queue state! Why square u_DE? Because squaring makes Q_LOB both Z2-even ((-u)^2 = +u^2, so Buyer and Seller views produce the EXACT SAME attention weights!) and Euler degree-0 (invariant to price scale!), merging back onto the Homogeneous DE trunk through zero-initialized radial highways.",
      "real_world_analogy": "Think of an emergency-room triage doctor (the queue trunk) looking at a patient's vital signs and pulling ONLY the relevant specialist folder from a 6-folder shelf (cardiology, toxicology, trauma, etc.) via Q-K lookup—while keeping the baseline vital-sign treatment plan intact via a bypass highway if all 6 folders are empty.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Degree-1 Homogeneous DE + Wave-Recoil Trunk",
          "role": "Computes ADI-Prony + damped-wave recoil state $h_{\\text{DE}} \\in \\mathbb{R}^{T \\times W}$, radial norm $r_{\\text{LOB}}$, and unit-RMS direction $u_{\\text{DE}} = h_{\\text{DE}} / \\|h_{\\text{DE}}\\|_{\\text{rms}}$."
        },
        {
          "step": 2,
          "block": "6-Token Block-Sparse Semantic Tokenizer & Credibility Prior",
          "role": "Slices MM96 (intraday_only=True) into 6 (tok_odd, tok_even) pairs weighted by credibility priors favoring Tier-1 wires (+0.35) and Dual-LLM consensus (+0.30)."
        },
        {
          "step": 3,
          "block": "Parity-Preserving Pre-RMSNorm Token Self-Attention",
          "role": "Computes Q, K strictly from even token streams (+ positional embeddings) and applies attention to bias-free [V_odd, V_even] so mm = 0 yields exact 0.0."
        },
        {
          "step": 4,
          "block": "Even-Squared Queue-Query Cross-Attention (Q_LOB = u_DE^2)",
          "role": "Queries the 6 news keys using Q_LOB = u_DE * u_DE (even & degree-0), retrieving (ctx_odd, ctx_even) with identical attention distributions on Buy and Sell views."
        },
        {
          "step": 5,
          "block": "Zero-Gate Radial Highway & Bellman QVI DP",
          "role": "Fuses h_DE * (1 + tanh(a_even)*g_even) + r_LOB * tanh(a_odd)*g_odd + meso skip (alpha = 0 at init) and routes into single-venue Bellman QVI control."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "u_{\\text{DE}} = h_{\\text{DE}} / \\|h_{\\text{DE}}\\|_{\\text{rms}}",
            "meaning": "Degree-0, Z2-equivariant directional hidden vector from the Homogeneous DE trunk."
          },
          {
            "symbol": "Q_{\\text{LOB}} = u_{\\text{DE}} \\odot u_{\\text{DE}}",
            "meaning": "Strictly Z2-even and Euler degree-0 cross-attention query vector."
          },
          {
            "symbol": "(T_{\\text{odd}}, T_{\\text{even}}) \\in \\mathbb{R}^{6 \\times d_o} \\times \\mathbb{R}^{6 \\times d_e}",
            "meaning": "Six credibility-gated semantic news token representations."
          },
          {
            "symbol": "\\alpha_{\\text{even}}, \\alpha_{\\text{odd}}, \\alpha_{\\text{meso}}",
            "meaning": "Zero-initialized residual highway gates regularized by L2 shrinkage."
          }
        ],
        "equations": [
          {
            "label": "Symmetry-Exact Queue-to-News Multi-Head Cross-Attention",
            "latex": "A = \\operatorname{softmax}\\!\\left(\\frac{\\hat{Q}(u_{\\text{DE}}^2)\\,\\hat{K}(T_{\\text{even}} + P)^\\top}{\\sqrt{d_k}}\\right), \\qquad [\\text{ctx}_{\\text{odd}}, \\text{ctx}_{\\text{even}}] = A\\,[W_{V,o} T_{\\text{odd}},\\; W_{V,e} T_{\\text{even}}]",
            "explanation": "Because both u_DE^2 and T_even are strictly invariant under Buy <-> Sell reflection and x -> c*x scaling, the 6-token attention weights A match bit-for-bit across Buyer and Seller views!"
          },
          {
            "label": "Jointly Degree-1 Homogeneous Residual & Meso Highway",
            "latex": "h_{\\text{fused}} = h_{\\text{DE}} \\odot \\big(1 + \\tanh(\\alpha_{\\text{even}})\\,g_e(\\text{ctx}_{\\text{even}})\\big) + r_{\\text{LOB}}\\,\\tanh(\\alpha_{\\text{odd}})\\,g_o(u_{\\text{DE}}, \\text{ctx}_{\\text{odd}}, \\text{ctx}_{\\text{even}})",
            "explanation": "Preserves exact joint radial covariance F(c*X, c*Xm, mm) = c * F(X, Xm, mm) for every c > 0 even when all three news gates are active."
          }
        ]
      },
      "algorithm_steps": [
        "Run the Homogeneous DE + wave-recoil trunk on Buyer X and Seller X_m to obtain h_DE, radial norm r_LOB, and even degree-0 query source q_src = (h_DE / ||h_DE||_rms)^2.",
        "Apply intraday_only channel mask and Lorentz Soft-Sphere normalization ($m / \\sqrt{1 + \\|m\\|_{\\text{rms}}^2 / c^2}$) to MM96, projecting via block-sparse 6-token binary masks into (tok_odd, tok_even) and multiplying by learned credibility gates 2*sigmoid(cred_logit + W_cred tok_even).",
        "Pass the 6 tokens through Pre-RMSNorm parity self-attention (explicit matmul + softmax for ONNX Opset-17 dynamic-batch compatibility).",
        "Project q_src -> Q and tok_even -> K (with per-head ExactRMSDirectionNorm bounding logits in [-sqrt(d_k), +sqrt(d_k)]), attend over bias-free [V_odd, V_even], and fuse onto h_DE via zero-initialized (alpha_even, alpha_odd, alpha_meso) highways.",
        "Refine through HomogSwiGLU blocks + Homog Head-74 (+ r_LOB * tanh(alpha_meso) * W_meso ctx_odd), calibrate on 6 purged blocks, and execute Bellman QVI DP."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef rms_dir(x: np.ndarray, eps: float = 1e-12) -> np.ndarray:\n    return x / np.sqrt(np.mean(x * x, axis=-1, keepdims=True) + eps * eps)\n\ndef resattn_homog_cross_attention(\n    h_de: np.ndarray, r_lob: np.ndarray, tok_odd: np.ndarray, tok_even: np.ndarray, params: dict,\n) -> np.ndarray:\n    \"\"\"Symmetry-exact LOB-queried cross-attention over K=6 semantic news tokens.\"\"\"\n    # h_de: [T, W], r_lob: [T, 1], tok_odd: [T, 6, Do], tok_even: [T, 6, De]\n    u_de = rms_dir(h_de)\n    q_even = u_de * u_de  # strictly Z2-even and Euler degree-0!\n    q = rms_dir(q_even @ params[\"W_q\"])[:, None, :]  # [T, 1, Dh]\n\n    tk_in = rms_dir(tok_even) * np.tanh(2.2 * np.sqrt(np.mean(tok_even ** 2, axis=-1, keepdims=True))) + params[\"pos_emb\"][None, :, :]\n    k = rms_dir(tk_in @ params[\"W_k\"])  # [T, 6, Dh]\n    v_o = tok_odd @ params[\"W_vo\"]      # [T, 6, Dvo], bias=False -> 0 when mm=0\n    v_e = tok_even @ params[\"W_ve\"]     # [T, 6, Dve], bias=False -> 0 when mm=0\n\n    scores = np.einsum(\"tqd,tkd->tqk\", q, k) / np.sqrt(q.shape[-1])\n    scores = scores - np.max(scores, axis=-1, keepdims=True)\n    probs = np.exp(scores) / np.sum(np.exp(scores), axis=-1, keepdims=True)  # [T, 1, 6]\n\n    ctx_odd = (np.einsum(\"tqk,tkd->tqd\", probs, v_o)[:, 0, :]) @ params[\"W_oo\"]\n    ctx_even = (np.einsum(\"tqk,tkd->tqd\", probs, v_e)[:, 0, :]) @ params[\"W_oe\"]\n\n    g_even = np.tanh(ctx_even @ params[\"W_even_film\"])\n    g_odd = np.tanh(ctx_odd @ params[\"W_odd_dir\"] + u_de @ params[\"W_odd_lob\"])\n    a_e, a_o = np.tanh(params[\"alpha_even\"]), np.tanh(params[\"alpha_odd\"])\n    return h_de * (1.0 + a_e * g_even) + r_lob * (a_o * g_odd)",
      "pros": [
        "Mathematically elegant Vaswani cross-attention design where Q = u_DE^2 + per-head QK-RMSNorm prevents softmax entropy collapse and preserves exact Z2 + degree-1 symmetries.",
        "Excels when multiple days of macro catalysts are available (+36.7487 Sum4 on 12-day Vault-1 D12) and delivers +2.7306 BTC at 50 ms delay on 2023-01-30.",
        "Explicit matmul + softmax graph exports cleanly to ONNX Opset-17 and runs 13x faster on Apple Metal (MPS) via 2D-flattened Pre-RMSNorm."
      ],
      "cons": [
        "Classic bias-variance lesson on 1 day of data: on 2023-01-30 there are too few distinct macro headlines to train Q-K routing matrices cleanly, so turning cross-attention ON drops held-out FOMC 2023-02-01 Sum4 to +1.1804 vs +2.3658 when cross-attention is turned OFF in Card 12 (Zero-Gate FiLM)!",
        "Slightly higher parameter count and latency (~1.5 ms) than mean-pooled FiLM.",
        "Historical-aggregate Fixed-$0.50 row trails simpler homogeneous DE on 26-session Higher Fees (+1.1364 vs +3.1187 BTC)."
      ],
      "conclusion": "Card 16 demonstrates both how to engineer symmetry-exact cross-attention for physical systems and why model capacity must match effective sample count: 6-token Q-K cross-attention shines on multi-day catalyst panels (+36.75 D12 Sum4), while simpler zero-gate pooling (Card 12) wins when training is restricted to one single day.",
      "student_qa": [
        {
          "question": "What subtle bug would happen if we computed the cross-attention query directly as Q = W_q u_DE instead of squaring u_DE^2?",
          "answer": "Because u_DE contains odd directional queue features, flipping from Buyer (+X) to Seller (X_m) flips signs inside u_DE! Then Q(X_m) != Q(X), causing the Buyer view to attend to Token #1 (say, Central Banks) while the Seller view of the EXACT SAME market snapshot attends to Token #4 (say, Tech)—introducing discontinuous asymmetry! Squaring u_DE^2 makes Q strictly even so both perspectives attend to the exact same news tokens."
        },
        {
          "question": "Why apply ExactRMSDirectionNorm separately to each attention head's Q and K vectors before taking Q K^T?",
          "answer": "During a major news shock (like an emergency rate announcement), raw token activations can spike 10x, pushing unnormalized dot products Q K^T to +50 and collapsing softmax into a one-hot step function with vanishing gradients! Unit-RMS normalizing Q and K bounds every head's dot product strictly within [-d_h, +d_h] (scaled logit in [-sqrt(d_h), +sqrt(d_h)])."
        },
        {
          "question": "Why did turning cross-attention OFF (Card 12) beat leaving cross-attention ON (Card 16) on February 1, 2023 (+2.37 vs +1.18 Sum4)?",
          "answer": "January 30, 2023 was a quiet pre-FOMC Monday with zero Federal Reserve rate announcements! Training Q-K cross-attention routing weights on one quiet Monday gave the router almost zero examples of central-bank shocks, whereas uniform pooled Zero-Gate FiLM (Card 12) avoided over-specializing token attention weights on Monday's idiosyncratic headlines."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "intraday-mood",
      "card_number": 17,
      "part_number": 1,
      "title": "1-Day 10-Domain Intraday `MM96` + Sticky-DP Mood Control (`intraday-mood`)",
      "readme_name": "1-Day Intraday MM96 + DP + Mood (SV; dom10_v2: +7.5843)",
      "family_number": 3,
      "family_id": "family_3",
      "family_label": "Family 3 · 1-Day Multimodal Text Fusion",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 1 day alone (2023-01-30 Queue A + 10-domain MM96 + Mood36; 1-day task-eligible)",
      "compute_profile": "DomainGroupedMultimodalModel + 4-state Sticky-DP Mood filter + Bellman QVI DP (~1.7 ms)",
      "source_files": [
        "src/trading_olivie/processors/news_domains.py",
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/dp/bellman_solvers.py"
      ],
      "benchmark_highlight": "Alias 'olivie/oneday-multimodal-single-venue': +3.7043 BTC 2-day Base (+7.8436 Sum4 on dom10_v1; +7.5843 Sum4 on fixed-weight point-in-time dom10_v2), +35.0275 Sum4 on Vault-1 D12, and +9.6241 Base (+14.9084 Sum4) on 26 monthly sessions.",
      "diagram_svg": "./static/book_cards/intraday-mood.svg",
      "mini_icon_svg": "./static/method_icons/intraday-mood.svg",
      "diagram_title": "10-Topic Hawkes Mosaic + Sticky-DP Market Mood Control (intraday-mood)",
      "diagram_desc": "Architecture diagram for 1-Day Intraday MM96 + DP + Mood: combines ADI-Prony queue trunk, a 2x5 10-domain news mosaic with zero-init group sparsity gates, and a 4-detector Sticky-DP Market Mood filter modulating Bellman QVI entry hurdles.",
      "plain_english_summary": "Card 17 closes Part I by introducing two building blocks that become central across Part II: (1) the canonical 10-Domain Topic Taxonomy (MM96: Newspapers/Press, Central Banks, Banks/Credit, Politics/Regulation, Geopolitics, Financial Crisis, Nature/Energy, Technology, Top Companies, and Crypto) processed via DomainGroupedMultimodalModel with zero-initialized per-topic sparsity gates and strict intraday_only masking; and (2) AI Market Mood—a 4-detector unsupervised state-space filter (Sticky-DP Forward-HMM + Bipower Jump-Variation + Wasserstein-2 Quantile Shift + Adams-MacKay Changepoint detection) that classifies every moment into four intuitive weather states: Quiet Fee-Trap, Normal Flow, Rich Burst, or Toxic Flicker! Crucially, Market Mood modulates ONLY entry comfort bands—widening the hurdle when Toxic Flicker or Quiet Fee-Trap rises, while NEVER blocking or delaying an exit when we need to flatten risk.",
      "real_world_analogy": "Think of a smart maritime harbor pilot guided by a 10-channel marine radio scanner (10 news domains with individual squelch knobs initialized shut) plus a 4-light harbor weather buoy (Dead Calm, Steady Breeze, Strong Gust, Violent Cross-Chop). When Violent Cross-Chop lights up, the pilot refuses to launch NEW boats out of the dock, while allowing any boat already at sea to dock immediately without delay!",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "10-Domain Topic Mosaic [96] with Intraday-Only Mask",
          "role": "Extracts 2 odd + 3 even Hawkes channels per topic domain plus Dual-LLM/Cross-Asset auxiliaries; masks out any daily-constant macro/SEC channel (within_day_std == 0)."
        },
        {
          "step": 2,
          "block": "Depth-10 Queue [143] + 36 Even Mood Sensors (MOOD36)",
          "role": "Computes ADI-Prony queue physics alongside 36 strictly Z2-even jump, flicker, spread, and distribution-shift diagnostics."
        },
        {
          "step": 3,
          "block": "DomainGrouped Fusion & Topic Sparsity Gates",
          "role": "Encodes each of the 10 domains with Z2-equivariant group weights, applies Softmax topic attention * tanh(g_d) (g_d = 0 at step 0), and adds TS x News sync gating."
        },
        {
          "step": 4,
          "block": "4-State Sticky-DP Market Mood & Surplus Forecaster",
          "role": "Runs continuous-time irregular-interval Sticky Forward-HMM $A(\\Delta t) = e^{-\\Delta t/\\tau}I + (1 - e^{-\\Delta t/\\tau})\\Pi$ to estimate $p_{\\text{tox}}$ and executable `surplus_bp`."
        },
        {
          "step": 5,
          "block": "Asymmetric Entry-Only Mood-Modulated Bellman QVI",
          "role": "Adds toxic whipsaw penalty kappa * max(0, p_tox - 0.45) and negative-surplus relief to OPEN hurdles only, leaving exits fast and unimpeded."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "d \\in \\{1, \\dots, 10\\}",
            "meaning": "Index over the 10 canonical institutional & macro news domains."
          },
          {
            "symbol": "(d_{\\text{odd},g}, d_{\\text{even},g}) \\in \\mathbb{R}^2 \\times \\mathbb{R}^3",
            "meaning": "Per-domain signed sentiment impulse (2 odd) and Hawkes intensity/dispersion (3 even)."
          },
          {
            "symbol": "g_d \\in \\mathbb{R}\\; (g_{d,\\text{init}} = 0)",
            "meaning": "Learnable domain group-sparsity gate keeping noisy topics closed at initialization."
          },
          {
            "symbol": "\\pi_t \\in \\Delta(4)",
            "meaning": "Causal posterior over [Quiet Fee-Trap, Normal Flow, Rich Burst, Toxic Flicker]."
          },
          {
            "symbol": "p_{\\text{tox}}(t) = \\pi_{t,4} \\in [0, 1]",
            "meaning": "Predicted probability of toxic quote-flicker / whipsaw state (strictly Z2-even)."
          }
        ],
        "equations": [
          {
            "label": "Per-Domain Z_2-Equivariant Group Encoder & Sparsity Gate",
            "latex": "z_{\\text{odd},d} = \\tanh\\!\\Big((d_{\\text{odd},d} W_{o,d}) \\odot \\big(1 + 0.5\\tanh(d_{\\text{even},d} W_{m,d})\\big)\\Big), \\qquad \\tilde{z}_d = \\tanh(g_d)\\,a_d(u, d_{\\text{even}})\\,[z_{\\text{odd},d}, z_{\\text{even},d}]",
            "explanation": "Even headline intensity modulates directional sentiment inside each topic while tanh(g_d) = 0 at step 0 nests the pure ADI-Prony queue baseline."
          },
          {
            "label": "Continuous-Time Irregular-Interval Sticky Forward-HMM Filter",
            "latex": "A(\\Delta t_t) = e^{-\\Delta t_t / \\tau_{\\text{mood}}} I_4 + \\big(1 - e^{-\\Delta t_t / \\tau_{\\text{mood}}}\\big)\\Pi, \\qquad \\pi_t \\propto \\mathcal{L}(\\text{MOOD36}_t) \\odot \\big(A(\\Delta t_t)^\\top \\pi_{t-1}\\big)",
            "explanation": "Evolves regime probabilities smoothly over irregular nanosecond gaps dt_t without discrete-step clock distortion, keeping pi_t strictly invariant under Buy <-> Sell swap."
          },
          {
            "label": "Asymmetric Entry-Only Toxic-Whipsaw Hurdle Shield",
            "latex": "h_{\\text{entry}}(t) = h_{\\text{base}} + \\kappa_{\\text{tox}}\\,\\lambda_{\\text{lat}}\\,\\max\\!\\big(0,\\; p_{\\text{tox}}(t) - 0.45\\big), \\qquad \\lambda_{\\text{lat}} = \\begin{cases} 1.35 & \\text{at } 50\\text{ ms} \\\\ 1.00 & \\text{at } 5\\text{ ms} \\end{cases}",
            "explanation": "Raises the threshold required to OPEN a new position when whipsaw probability exceeds 0.45 (extra 1.35x at 50 ms wire delay!), while never delaying inventory liquidation."
          }
        ]
      },
      "algorithm_steps": [
        "Classify receipt-gated headlines into the 10 canonical domains weighted by credibility tiers (Tier 1 = 1.00, Tier 2 = 0.78, Tier 3 = 0.60, Tier 4 = 0.35) and apply build_mm_channel_mask(intraday_only=True).",
        "Extract 143 queue features and 36 even MOOD36 sensors; run UnsupervisedMoodConsensusModel + MultiHorizonMoodForecasterModel causally to emit state12 and fore8.",
        "Train DomainGroupedMultimodalModel (with domain_gates = 0, mm_gate = 0, sync_gate = 0 at step 0) across 6 purged 450 s blocks on 2023-01-30.",
        "Calibrate out-of-block leverage and bind edge + mood_forecast + exec_surplus_bp to BellmanQVIDPController.",
        "At each wakeup, widen _entry_hurdle_vec on negative executable surplus or p_toxic > 0.45 while keeping patient/urgent close paths unobstructed."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef sticky_forward_hmm_filter(log_lik: np.ndarray, dt_s: np.ndarray, base_pi: np.ndarray, tau_s: float = 45.0) -> np.ndarray:\n    \"\"\"Continuous-time Sticky-DP forward HMM over 4 mood states: log_lik [T, 4] -> post [T, 4].\"\"\"\n    t_len = log_lik.shape[0]\n    post = np.zeros((t_len, 4), dtype=np.float64)\n    cur = np.full(4, 0.25, dtype=np.float64)\n    eye4 = np.eye(4, dtype=np.float64)\n    for t in range(t_len):\n        if t > 0:\n            stay = np.exp(-max(float(dt_s[t]), 0.0) / tau_s)\n            trans = stay * eye4 + (1.0 - stay) * base_pi  # row-stochastic for every dt >= 0!\n            prior = cur @ trans\n        else:\n            prior = cur\n        lw = np.log(np.maximum(prior, 1e-12)) + log_lik[t]\n        lw -= np.max(lw)\n        cur = np.exp(lw) / np.sum(np.exp(lw))\n        post[t] = cur\n    return post\n\ndef compute_mood_shielded_entry_hurdle(\n    base_hurdle_bp: float, state12_tox: np.ndarray, fore8: np.ndarray,\n    is_50ms: bool = False, is_high_fee: bool = False, kappa_tox: float = 0.85, surp_w: float = 0.40,\n) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Return (entry_hurdle_bp [T], open_edge_adj_bp [T]) matching BellmanQVIDPController.\"\"\"\n    p_tox = 0.5 * state12_tox + 0.5 * fore8[:, 3]\n    lat_scale = 1.35 if is_50ms else 1.0\n    extra_hurdle = kappa_tox * lat_scale * np.maximum(0.0, p_tox - 0.45)\n    eff_hurdle = np.clip(base_hurdle_bp + extra_hurdle, -0.35, 2.50)\n\n    surp_col = 7 if (is_high_fee or is_50ms) else 6\n    surp = np.clip(fore8[:, surp_col], -2.5, 2.0)\n    fee_boost = 1.25 if is_high_fee else 1.0\n    # Penalize negative-surplus quiet fee traps more strongly than positive-surplus relief!\n    open_adj = surp_w * np.where(surp < 0.0, fee_boost * surp, 0.65 * surp)\n    return eff_hurdle, open_adj",
      "pros": [
        "Introduces structured 10-topic interpretability and the 4-state Sticky-DP Market Mood filter that powers the top multi-day systems in Part II (+30.59 Sum4 in MoodTrajectoryHJB!).",
        "Transparently reconciles historical 2-day Base (+3.7043 BTC) vs 4-account Sum4 (+7.8436 dom10_v1 / +7.5843 fixed-weight point-in-time dom10_v2).",
        "Asymmetric entry-only gating protects against choppy fee traps without ever trapping inventory inside an open losing position."
      ],
      "cons": [
        "On a single training day (N_days = 1), learning 10 separate domain encoders + 96-channel projections carries higher variance across 26 monthly sessions (+14.9084 Sum4; -1.0931 in Combined Stress) than compact Zero-Gate FiLM Card 12 (+17.5410 Sum4).",
        "Legacy non-homogeneous Lorentz normalization on the ADI-Prony backbone lacks the exact degree-1 scale covariance of Cards 01 and 12.",
        "Many of the 10 specialized domains (e.g., Sovereign/Nature Crisis) have zero or one true event on a single calm day, requiring multi-day history (Part II, Family 4) to reach full strength."
      ],
      "conclusion": "Card 17 provides the perfect bridge into Part II: on 1 day of data, 10-domain MM96 + Mood already delivers +3.70 BTC 2-day Base and +35.03 Vault-1 D12 Sum4, while showing clearly why 10 specialized news topics and multi-horizon mood trajectories blossom most dramatically when trained across multi-week pre-cutoff histories in Cards 18-26!",
      "student_qa": [
        {
          "question": "Why is it critical that Market Mood widens ONLY the entry hurdle and NEVER blocks or raises the threshold for exits?",
          "answer": "Imagine you are already holding $750,000 of inventory when a sudden Toxic Flicker storm hits! If toxicity widened BOTH entry and exit thresholds, the controller would freeze like a deer in headlights and refuse to close its risky $750,000 position right when danger is highest! Making the mood shield strictly entry-only blocks new exposure while letting exits unwind immediately."
        },
        {
          "question": "Why does intraday_only=True zero out channels with within_day_std == 0 before training on 1 day?",
          "answer": "Slow macroeconomic releases (like monthly inflation CPI or quarterly GDP from the public FRED archive) stay constant for all 86,400 seconds of January 30. To a neural network trained on January 30 alone, a constant channel is indistinguishable from a bias intercept, except that on a future day when that release is 3x higher, that un-tested weight multiplies by 3x and shifts every single prediction! Masking daily constants to 0.0 eliminates that failure mode."
        },
        {
          "question": "What is the difference between dom10_v1 (+7.8436 2-day Sum4) and dom10_v2 (+7.5843 2-day Sum4)?",
          "answer": "dom10_v2 upgrades the corpus cache to strict fixed-weight point-in-time Dual-LLM (FinBERT + Fin-DistilRoBERTa), BGE-384d novelty, and deterministic corporate-filing acceptance-clock gating (SEC EDGAR) with zero corpus-wide TF-IDF or post-hoc dictionary tuning; reporting both side-by-side keeps historical comparisons transparent."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "mm96-de-dv",
      "card_number": 18,
      "part_number": 2,
      "title": "Multi-Day 10-Topic MM96 + Homogeneous DE + Dual-Queue Bellman DP",
      "readme_name": "Multi-Day MM96 + Homog DE + Bellman DP (DV)",
      "family_number": 4,
      "family_id": "family_4",
      "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion, Bellman DP & 5-Minute Router",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Multi-day pre-cutoff fit (data <= 2023-01-30; not eligible under the single-day 2023-01-30 rule)",
      "compute_profile": "Dual-queue event-driven CPU/ONNX inference (~1.4 ms/wake Python, <0.7 ms C++20 ONNX) + O(1) 5-stage Bellman QVI & 1.05 s refill slicer",
      "source_files": [
        "src/trading_olivie/processors/news_domains.py",
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/controllers/dp_bellman.py",
        "src/trading_olivie/dp/bellman_solvers.py"
      ],
      "benchmark_highlight": "Pre-cutoff multi-day fit (<= 2023-01-30, not 1-day eligible): +27.3010 BTC 1s Sum4 (4-scenario total; +25.3462 3s, 20/26 positive sessions) on Fixed-$0.50 26-session panel; +30.1176 BTC 1s Sum4 (+18.2766 Base, +27.9174 3s) on Manifest-$0.10 Exch-AsOf.",
      "diagram_svg": "./static/book_cards/mm96-de-dv.svg",
      "mini_icon_svg": "./static/method_icons/mm96-de-dv.svg",
      "diagram_title": "Card 18: Multi-Day 10-Topic MM96 + Homogeneous DE + Dual-Queue Bellman DP",
      "diagram_desc": "Ten structured news topic domains and two scale-homogeneous waiting-line queues fuse through zero-initialized domain gates into a dual-queue Bellman QVI and patient timeout controller.",
      "plain_english_summary": "Suppose you control two parallel digital waiting lines of buy and sell offers (called *limit order books*, here Queue A on BitMEX and Queue B on Deribit) while global news headlines arrive asynchronously. A pure waiting-line differential equation reacts in milliseconds to queue pressure, yet cannot tell whether a sudden surge is transient noise or the start of a multi-minute macro shift. Conversely, lumping all text articles into one undifferentiated bag blurs fast central-bank releases with noisy social chatter. `mm96-de-dv` (`DomainGroupedMultimodalModel` + `DualVenueBellmanQVIDPController`) organizes headlines into 10 canonical topic domains (`MM96`: 36 directional odd channels + 60 unsigned intensity even channels), weights sources across 4 credibility tiers, and fuses them into a scale-homogeneous differential-equation trunk (`ADIProny2DOperator`) through zero-initialized `tanh` gates so training starts identically at the pure-queue physics baseline. Finally, a dual-queue Bellman switching-cost controller (`QVI`, dynamic programming with an action fee) and a 1.05-second refill-epoch timeout slicer coordinate positions across both queues.",
      "real_world_analogy": "Think of combining a **10-channel studio mixing console** with a **two-zone smart thermostat**. On the mixing console, any unplugged microphone is muted *before* automatic gain normalization so background hiss never gets amplified, and every fader starts at zero until a channel proves useful. Downstream, the two-zone thermostat pays a small wear-and-tear cost whenever it flips a valve, so it maintains a calm 'no-action comfort band' and vents excess heat in gentle 1.05-second pulses rather than slamming valves open and shut.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "10-Domain Hawkes News & Macro Extractor (MM96)",
          "role": "Routes timestamped headlines into 10 orthogonal topic domains across 4 source-credibility tiers (1.00, 0.78, 0.60, 0.35), applying causal exponential Hawkes decays (300 s, 1800 s, 3600 s), a strict T-2 day lag on scheduled macro series, and slow-state resonance products to emit 36 sign-odd and 60 sign-even channels."
        },
        {
          "step": 2,
          "block": "Dual Waiting-Line Depth-10 Tapes & Scale-Homogeneous DE-4 Trunk",
          "role": "Reads top-10 buy/sell queue depths and flow states `[T x 143]` and evolves a 2D Alternating-Direction Implicit (ADI) Prony diffusion + damped-wave operator satisfying positive scale proportionality $f(c\\mathbf{x}) = c\\,f(\\mathbf{x})$."
        },
        {
          "step": 3,
          "block": "Pre-Norm Topic Mask, Lorentz Sphere Norm & Zero-Init Domain FiLM",
          "role": "Multiplies `MM96` by `active_mask_96` *before* `LorentzSoftSphereNorm` so disabled topics have exact zero gradient and zero norm dilution, encodes each of the 10 domains into odd/even embeddings, pools via sign-even domain attention, and injects additive/multiplicative modulations through zero-initialized `tanh` gates."
        },
        {
          "step": 4,
          "block": "5-Stage Horizon-Tree Bellman QVI & Lead-Lag Hurdle",
          "role": "Evaluates calibrated fractional price-change edges (in basis points, where `1 bp = 0.01% = 1e-4` of midpoint price) across horizons $\\{0\\mathrm{s}, 1\\mathrm{s}, 10\\mathrm{s}, 30\\mathrm{s}, 100\\mathrm{s}, 300\\mathrm{s}\\}$, requiring net gain to clear both the direct execution fee and the Bachelier real-option value of waiting (the expected value of waiting one step under Gaussian random-walk noise $\\sigma_{1\\mathrm{s}}\\sqrt{\\tau}$ before paying an irreversible switching fee)."
        },
        {
          "step": 5,
          "block": "1.05 s Patient Refill Timeout & Coupled Two-Queue Execution",
          "role": "Dispatches discrete $100k inventory steps (capped at ±$1.0M per queue) across Queue A and Queue B, draining stale positions in `0..2` step clips every `1.05 s` so top-of-queue liquidity can refill unless opposing pressure ($\\ge 1.2\\,\\mathrm{bp}$) triggers an immediate sweep."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathbf{x}_t \\in \\mathbb{R}^{143}",
            "meaning": "Instantaneous waiting-line (limit order book) depth, arrival-flow, and 28-channel slow trajectory state at event time $t$."
          },
          {
            "symbol": "\\mathbf{m}_t = (\\mathbf{m}_{t,\\mathrm{odd}}, \\mathbf{m}_{t,\\mathrm{even}}) \\in \\mathbb{R}^{36} \\times \\mathbb{R}^{60}",
            "meaning": "96-channel structured multimodal vector across $G = 10$ topic domains: 36 directional (sign-odd) sentiment/drift channels and 60 unsigned (sign-even) burst, dispersion, and novelty channels."
          },
          {
            "symbol": "I_{g,\\tau}(t),\\; \\mathcal{E}_g(t),\\; s(e)",
            "meaning": "Causal exponential Hawkes intensity in topic domain $g$ at decay timescale $\\tau \\in \\{300\\,\\mathrm{s}, 1800\\,\\mathrm{s}, 3600\\,\\mathrm{s}\\}$, set of headlines $\\mathcal{E}_g(t)$ arriving at time $t$, and per-headline odd/even feature score $s(e)$."
          },
          {
            "symbol": "\\mathbf{a}_{\\mathrm{mask}} \\in \\{0, 1\\}^{96}",
            "meaning": "Binary active-topic channel mask applied strictly prior to Lorentz normalization so excluded domains contribute zero energy."
          },
          {
            "symbol": "w_{\\mathrm{cred}}(s) \\in \\{1.00, 0.78, 0.60, 0.35\\}",
            "meaning": "Source-credibility weight assigned to Tier-1 central banks/wires (`1.00`), Tier-2 major financial press (`0.78`), Tier-3 specialized outlets (`0.60`), and Tier-4 unverified aggregators (`0.35`)."
          },
          {
            "symbol": "\\mathbf{h}_t^{\\mathrm{lob}} \\in \\mathbb{R}^{d},\\; \\mathbf{u}_{t,g}^{\\mathrm{odd}}, \\mathbf{u}_{t,g}^{\\mathrm{even}} \\in \\mathbb{R}^{d_g}",
            "meaning": "Latent queue representation from the homogeneous DE trunk and per-domain odd/even encoded vectors for topic domain $g \\in \\{1, \\dots, 10\\}$."
          },
          {
            "symbol": "\\alpha_{t,g} \\in [0, 1],\\; \\boldsymbol{\\gamma}(\\cdot), \\boldsymbol{\\beta}(\\cdot) \\in \\mathbb{R}^{d}",
            "meaning": "Sign-even domain attention weight ($\\sum_{g=1}^{10} \\alpha_{t,g} = 1$) and multiplicative/additive Feature-wise Linear Modulation (FiLM) heads."
          },
          {
            "symbol": "g_g, g_{\\mathrm{mm}}, g_{\\mathrm{meso}} \\in \\mathbb{R}",
            "meaning": "Learnable scalar gates initialized to `0.0` so step-0 predictions match the pure-queue differential-equation backbone."
          },
          {
            "symbol": "q_t = (q_{t,A}, q_{t,B}) \\in \\{-10,\\dots,10\\}^2",
            "meaning": "Signed integer inventory rungs (in $100k notional dollar-value units, bounded by ±$1.0M per queue) held on primary Queue A and secondary Queue B."
          },
          {
            "symbol": "V_k(q_A, q_B),\\; \\mu_k(q'_A, q'_B),\\; \\lambda_{\\mathrm{risk}}, \\rho",
            "meaning": "Stage-$k$ Bellman value function, expected horizon-$k$ fractional edge, per-queue variance aversion $\\lambda_{\\mathrm{risk}}$, and cross-queue return correlation $\\rho \\in [-1, 1]$."
          },
          {
            "symbol": "c_{\\mathrm{turn}}(\\Delta q),\\; \\tau_{\\mathrm{refill}} = 1.05\\,\\mathrm{s},\\; e_{\\mathrm{opp}}(t),\\; k_{\\mathrm{pat}}",
            "meaning": "Per-switch execution cost (crossing taker fee + queue-walking impact in basis points, `1 bp = 1e-4`), `1.05 s` liquidity refill epoch, opposing forecast edge $e_{\\mathrm{opp}}(t)$, and patient step cap $k_{\\mathrm{pat}} \\in \\{1, 2\\}$."
          }
        ],
        "equations": [
          {
            "label": "Credibility-Weighted Multi-Decay Topic Hawkes State & Pre-Norm Lorentz Projection",
            "latex": "I_{g,\\tau}(t) = e^{-\\Delta t / \\tau} I_{g,\\tau}(t^{-}) + \\sum_{e \\in \\mathcal{E}_g(t)} w_{\\mathrm{cred}}(e)\\, s(e), \\quad \\tilde{\\mathbf{m}}_t = \\frac{\\mathbf{a}_{\\mathrm{mask}} \\odot \\mathbf{m}_t}{\\sqrt{1 + \\frac{1}{96}\\lVert \\mathbf{a}_{\\mathrm{mask}} \\odot \\mathbf{m}_t \\rVert_2^2}}",
            "explanation": "Each headline event $e$ in domain $g$ updates causal exponential accumulators across timescales $\\tau \\in \\{300\\,\\mathrm{s}, 1800\\,\\mathrm{s}, 3600\\,\\mathrm{s}\\}$ scaled by source credibility. Applying the binary mask $\\mathbf{a}_{\\mathrm{mask}}$ before `LorentzSoftSphereNorm` ensures muted domains never shrink the denominator of active domains."
          },
          {
            "label": "Parity-Preserving Zero-Gate Domain FiLM & Mesoscopic Drift Fusion",
            "latex": "\\bar{\\mathbf{u}}_t^{\\mathrm{odd}} = \\sum_{g=1}^{10} \\alpha_{t,g}\\,\\tanh(g_g)\\,\\mathbf{u}_{t,g}^{\\mathrm{odd}}, \\quad \\mathbf{h}_t = \\mathbf{h}_t^{\\mathrm{lob}} \\odot \\bigl(\\mathbf{1} + \\tanh(g_{\\mathrm{mm}})\\,\\boldsymbol{\\gamma}(\\bar{\\mathbf{u}}_t^{\\mathrm{even}})\\bigr) + \\tanh(g_{\\mathrm{mm}})\\,\\boldsymbol{\\beta}(\\bar{\\mathbf{u}}_t^{\\mathrm{odd}})",
            "explanation": "Attention weights $\\alpha_{t,g}$ depend strictly on sign-even shock summaries so swapping buy and sell queues leaves $\\alpha_{t,g}$ unchanged while negating $\\mathbf{u}_{t,g}^{\\mathrm{odd}}$. Because $g_g = g_{\\mathrm{mm}} = 0$ at initialization, the network starts identically at $\\mathbf{h}_t^{\\mathrm{lob}}$ and opens topic pathways only where multi-day gradients reduce loss."
          },
          {
            "label": "Coupled Dual-Queue Bellman QVI Switching Rule with Real-Option Waiting Barrier",
            "latex": "V_k(q_A, q_B) = \\max\\Bigl\\{\\, V_{k+1}^{\\mathrm{cont}}(q_A, q_B),\\; \\max_{(q'_A, q'_B)} \\bigl[\\, \\mu_k(q'_A, q'_B) - c_{\\mathrm{turn}}(\\Delta q_A, \\Delta q_B) - \\lambda_{\\mathrm{risk}}(q'^2_A + q'^2_B + 2\\rho q'_A q'_B) + V_{k+1}^{\\mathrm{cont}}(q'_A, q'_B) \\,\\bigr] \\Bigr\\}",
            "explanation": "At stage $k$ of the $\\{0\\mathrm{s}, 1\\mathrm{s}, 10\\mathrm{s}, 30\\mathrm{s}, 100\\mathrm{s}, 300\\mathrm{s}\\}$ horizon tree, changing inventory $(q_A, q_B) \\to (q'_A, q'_B)$ must beat holding the current state by more than the switching cost $c_{\\mathrm{turn}}$ plus a cross-queue variance penalty, creating a jitter-free no-action comfort zone."
          },
          {
            "label": "Patient 1.05 s Refill-Epoch Timeout Slicing Schedule",
            "latex": "\\Delta q_{\\mathrm{exit}}(t) = -\\operatorname{sign}(q_t)\\,\\min\\bigl(|q_t|,\\; k_{\\mathrm{pat}}\\bigr) \\quad \\text{if } e_{\\mathrm{opp}}(t) < 1.2\\,\\mathrm{bp} \\text{ and } t < t_{\\mathrm{EOD}} - 300\\,\\mathrm{s}, \\quad \\text{else } -q_t",
            "explanation": "When a position exceeds its maximum hold timer without a hostile opposing signal ($e_{\\mathrm{opp}}(t) < 1.2\\,\\mathrm{bp}$), the controller trims at most $k_{\\mathrm{pat}} \\in \\{1, 2\\}$ units every $\\tau_{\\mathrm{refill}} = 1.05\\,\\mathrm{s}$ so fresh top-of-queue offers replenish between slices, switching to an immediate full sweep if adverse pressure spikes."
          }
        ]
      },
      "algorithm_steps": [
        "**Ingest & Decay 10 Topic Streams:** Update causal Hawkes accumulators (`300 s, 1800 s, 3600 s`) for each of the 10 news domains using 4-tier credibility weights and `T-2`-lagged macro releases to assemble `m_t` (`36` odd + `60` even = `96` channels).",
        "**Pre-Norm Mask & Lorentz Projection:** Multiply `m_t` elementwise by `active_mask_96`, then map onto the smooth Lorentz soft sphere `z = x / sqrt(1 + mean(x^2))` separately on odd and even subspaces.",
        "**Evaluate Paired Sign-Symmetric Forward Pass (`project_z2_v3_pair`):** Run both the buyer view `(X_buy, +m_odd, m_even)` and mirrored seller view `(X_sell, -m_odd, m_even)` through the shared homogeneous 2D ADI-Prony DE trunk and 10-group domain FiLM + mesoscopic skip head: columns `[0:48]` (`e1..de1030` executable edges) automatically swap under `(X_buy, X_sell) <-> (X_sell, X_buy)`, columns `[48:60]` (`e0` arrival cost) enforce thermodynamic passivity `pb_e0 + ps_e0 <= 0`, and columns `[60:74]` (`m_aux` pure midpoint drift) antisymmetrize via `m_odd = 0.5 * (pb - ps)`.",
        "**Calibrate Multi-Horizon Touch Edges:** Map raw model scores through monotone ridge + isotonic calibrators into expected fractional midpoint moves (in basis points, `1 bp = 10^-4`) across `{1s, 10s, 30s, 100s, 300s}` for both Queue A and Queue B, including cross-venue lead-lag offset (millisecond timing gap when one queue moves ahead of the other).",
        "**Evaluate 5-Stage Dual-Queue Bellman QVI:** Backward-induct value functions over discrete inventory rungs `q_A, q_B in {-10..+10}` accounting for taker fees (per-fill crossing charges paid to execute immediately), depth-10 queue-walking impact, cross-queue covariance, and the Bachelier waiting-option hurdle.",
        "**Apply 1.05 s Patient Timeout Slicer:** If holding duration exceeds the horizon schedule, step inventory toward zero by at most `2` units (`$200k`) per `1.05 s` refill epoch when opposing edge `< 1.2 bp`, or sweep flat immediately under adverse pressure or `23:50 UTC` session flatten."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef lorentz_sphere_norm(x: np.ndarray, mask: np.ndarray) -> np.ndarray:\n    xm = x * mask  # Critical: zero inactive topics BEFORE computing norm\n    denom = np.sqrt(1.0 + np.mean(xm * xm, axis=-1, keepdims=True))\n    return xm / denom\n\ndef domain_grouped_mm96_forward(\n    h_lob_buy: np.ndarray, h_lob_sell: np.ndarray,\n    m_odd: np.ndarray, m_even: np.ndarray, mask_odd: np.ndarray, mask_even: np.ndarray,\n    params: dict[str, np.ndarray],\n) -> tuple[np.ndarray, np.ndarray]:\n    # 1. Pre-norm mask + Lorentz projection on 36 odd and 60 even channels\n    z_odd = lorentz_sphere_norm(m_odd, mask_odd)    # [T, 36]\n    z_even = lorentz_sphere_norm(m_even, mask_even) # [T, 60]\n    # 2. Encode G=10 domains; attention weights depend ONLY on sign-even features\n    dom_odd, dom_even, logits = [], [], []\n    for g, (sl_o, sl_e) in enumerate(params[\"domain_slices\"]):\n        uo = np.tanh(z_odd[:, sl_o] @ params[\"W_odd\"][g]) * np.tanh(params[\"g_dom\"][g])\n        ue = np.tanh(z_even[:, sl_e] @ params[\"W_even\"][g]) + params[\"b_even\"][g]\n        dom_odd.append(uo)\n        dom_even.append(ue)\n        logits.append(ue @ params[\"w_attn\"][g])\n    logit_mat = np.stack(logits, axis=-1)  # [T, 10]\n    alpha = np.exp(logit_mat - np.max(logit_mat, axis=-1, keepdims=True))\n    alpha = alpha / np.sum(alpha, axis=-1, keepdims=True)  # [T, 10], strictly Z2-even\n    bar_odd = np.sum(alpha[..., None] * np.stack(dom_odd, axis=1), axis=1)\n    bar_even = np.sum(alpha[..., None] * np.stack(dom_even, axis=1), axis=1)\n    # 3. Zero-initialized FiLM + mesoscopic skip on buyer (+bar_odd) and seller (-bar_odd)\n    g_mm, g_meso = np.tanh(params[\"g_mm\"]), np.tanh(params[\"g_meso\"])\n    gamma = g_mm * np.tanh(bar_even @ params[\"W_gamma\"])\n    beta = g_mm * (bar_odd @ params[\"W_beta\"])\n    pb = (h_lob_buy * (1.0 + gamma) + beta) @ params[\"W_out\"] + g_meso * (bar_odd @ params[\"W_meso\"])\n    ps = (h_lob_sell * (1.0 + gamma) - beta) @ params[\"W_out\"] - g_meso * (bar_odd @ params[\"W_meso\"])\n    # 4. Exact v3 74-ch paired projection (project_z2_v3_pair): [0:48] swap, [48:60] <=0, [60:74] odd\n    excess_e0 = np.maximum(0.0, 0.5 * (pb[:, 48:60] + ps[:, 48:60]))\n    m_odd = 0.5 * (pb[:, 60:74] - ps[:, 60:74])\n    pb_proj = np.concatenate([pb[:, :48], pb[:, 48:60] - excess_e0, m_odd], axis=-1)\n    ps_proj = np.concatenate([ps[:, :48], ps[:, 48:60] - excess_e0, -m_odd], axis=-1)\n    return pb_proj, ps_proj\n\ndef patient_bellman_step(q_cur: int, q_dp: int, age_s: float, max_hold_s: float,\n                         opp_edge_bp: float, last_slice_age_s: float) -> int:\n    if age_s < max_hold_s:\n        return q_dp\n    if opp_edge_bp >= 1.2 or max_hold_s <= 0.0:\n        return 0  # Urgent adverse sweep or end-of-day flatten\n    if last_slice_age_s < 1.05:\n        return q_cur  # Wait for 1.05 s top-of-queue refill epoch\n    step = min(abs(q_cur), 2)\n    return q_cur - int(np.sign(q_cur)) * step",
      "pros": [
        "Zero-initialized topic and fusion gates (`g_dom = g_mm = g_meso = 0`) nest the pure-queue homogeneous differential equation at step 0, preventing noisy text channels from degrading millisecond queue physics early in training.",
        "Separating headlines into 10 semantic domains with 4 credibility weights prevents high-volume low-credibility chatter from drowning sparse Tier-1 central-bank or regulatory releases.",
        "Applying `active_mask_96` strictly prior to `LorentzSoftSphereNorm` makes topic drop-out and domain ablations exact without rescaling active channels.",
        "Coupling the 5-stage horizon-tree Bellman QVI controller with 1.05-second refill-epoch timeout slicing cuts queue-walking impact on two venues (`+27.3010 BTC` Fixed-$0.50 and `+30.1176 BTC` Manifest-$0.10 1s Sum4)."
      ],
      "cons": [
        "Fitted on a pre-cutoff multi-day archive (`<= 2023-01-30`), so it is explicitly ineligible for single-day (`2023-01-30`-only) leaderboard comparisons.",
        "Requires a synchronized, point-in-time historical news and `T-2` macro pipeline; deployment without news feeds collapses `m_t` to zero (gracefully reverting to the pure-queue DE trunk).",
        "Dual-queue execution assumes simultaneous connectivity and margin allocation across two exchanges (`BitMEX` + `Deribit`)."
      ],
      "conclusion": "`mm96-de-dv` demonstrates how structured 10-topic text representation, exact sign-flip parity, and refill-aware two-queue dynamic programming reinforce one another when multi-day pre-cutoff training data and dual-venue connectivity are available.",
      "student_qa": [
        {
          "question": "Why must `active_mask_96` be multiplied BEFORE `LorentzSoftSphereNorm` instead of zeroing out dropped domains afterward?",
          "answer": "Because `LorentzSoftSphereNorm` divides every channel by `sqrt(1 + mean(x^2))`. If an excluded or missing domain contained nonzero numbers during normalization and was zeroed only afterward, its variance would still inflate `mean(x^2)` in the denominator and shrink all 9 remaining active topics! Masking first ensures disabled channels contribute zero to both numerator and denominator."
        },
        {
          "question": "How does domain attention stay sign-symmetric when a bullish headline turns bearish under a buy/sell mirror flip?",
          "answer": "Attention query/key logits `logits_g` are computed exclusively from the 60 sign-even channels (`z_even`: headline arrival rate, novelty, cross-LLM disagreement, unsigned magnitude), which do not change sign when buyer and seller queues swap. Only the attention *values* carry the 36 sign-odd directional vector `u_odd`, so `sum_g alpha_g * (-u_odd_g) = -sum_g alpha_g * u_odd_g` holds to machine precision."
        },
        {
          "question": "Why slice timeout exits every `1.05 s` instead of closing an expired `$800k` position in one immediate order?",
          "answer": "A waiting line has limited size at its best price rung. Sweeping `$800k` (`8` steps) at once walks deeper into worse price rungs, paying nonlinear impact. Empirical waiting-line measurements show top-of-queue offers replenish roughly every `1.0–1.1 s`; stepping down `1–2` units every `1.05 s` lets fresh liquidity refill while an emergency `opp_edge_bp >= 1.2` check immediately sweeps flat if the queue starts moving against us."
        },
        {
          "question": "Why does scheduled macroeconomic data carry a strict `T-2` day lag in `MM96`, and what lookahead bug happens if you plug a monthly macro table indexed by 'reference month' or calendar date directly into intraday timestamps?",
          "answer": "Public macroeconomic tables (inflation CPI, payrolls, GDP, PMI, credit aggregates) index rows by *reference period* (for example, `'2023-01-31'` for January inflation, which is not publicly released until mid-February!) or by calendar release date without exact UTC release-second stamps (`13:30 UTC`), and also undergo back-revisions. Joining by calendar date `T` or `T-1` leaks afternoon or next-month numbers into `00:05 UTC` morning features before any market participant knew them! Enforcing a strict `T-2` UTC-day lag (`news_macro.py`) ensures every daily/macro table value was publicly settled before `00:00 UTC` of session `T`, while intraday central-bank announcements enter only at their exact wire arrival timestamp `recv_ns` through the headline stream."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "mm96-de-sv",
      "card_number": 19,
      "part_number": 2,
      "title": "Multi-Day MM96 + Homogeneous DE + Single-Queue Patient Bellman DP",
      "readme_name": "Multi-Day MM96 + Homog DE + Bellman DP (SV, Retro. U26)",
      "family_number": 4,
      "family_id": "family_4",
      "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion, Bellman DP & 5-Minute Router",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Multi-day pre-cutoff fit (data <= 2023-01-30; single-queue BitMEX execution, not 1-day eligible)",
      "compute_profile": "Single-queue CPU/ONNX inference (~1.1 ms/wake Python) + 1D Bellman QVI & 1.05 s refill-epoch exit slicer",
      "source_files": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/controllers/dp_bellman.py",
        "src/trading_olivie/dp/bellman_solvers.py"
      ],
      "benchmark_highlight": "Pre-cutoff multi-day fit (<= 2023-01-30, not 1-day eligible): +45.4369 BTC Vault-1 D12 Sum4; +24.6411 BTC 1s Sum4 (+22.6426 3s, 19/26 positive sessions, t = 3.28) on Fixed-$0.50 26-session panel (+3.5097 2-day Base, +7.4736 2-day Sum4).",
      "diagram_svg": "./static/book_cards/mm96-de-sv.svg",
      "mini_icon_svg": "./static/method_icons/mm96-de-sv.svg",
      "diagram_title": "Card 19: Multi-Day MM96 + Homogeneous DE + Single-Queue Patient Bellman DP",
      "diagram_desc": "Single-queue BitMEX specialization pairing 10-topic MM96 and homogeneous DE forecasts with Bellman refill-epoch sliced timeout exits.",
      "plain_english_summary": "`mm96-de-sv` pairs the exact same multi-day 10-topic `MM96` + homogeneous differential-equation forecaster from Card 18 with a **single-queue** controller (`BellmanQVIDPController`) operating solely on the primary waiting line (BitMEX, locking secondary Deribit inventory identically at `$0`). Studying `mm96-de-sv` alongside `mm96-de-dv` answers a clean engineering question: how much of Family 4's performance comes from the single-queue forecaster + 1.05-second patient exit schedule alone (`+24.6411 BTC` 26-session Sum4), versus unlocking a second synchronized queue (`+27.3010 BTC` on the matched Fixed-`$0.50` panel)? Inside this single queue, `BellmanQVIDPController` solves a 1D switching-cost dynamic program over `21` discrete inventory rungs (`-$1.0M` to `+$1.0M` in `$100k` steps) and replaces abrupt timer liquidations with a state-dependent refill staircase.",
      "real_world_analogy": "Imagine draining a stadium parking garage onto a single city avenue after a concert. Opening every gate at once jams the avenue (queue-walking price impact, often called *slippage*). Instead, a ramp meter releases **2 cars every 1.05 seconds** so gaps on the avenue naturally refill between pulses — unless a fire alarm sounds (`opposing_edge >= 1.2 bp` or curfews at `23:45 UTC`), in which case all gates open immediately.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "10-Domain Hawkes News Stream (MM96)",
          "role": "Extracts 36 sign-odd directional channels and 60 sign-even intensity/dispersion channels across 10 news/macro domains using pre-cutoff fit statistics (`<= 2023-01-30`)."
        },
        {
          "step": 2,
          "block": "Primary Queue Depth-10 & Slow TS28 State",
          "role": "Captures top-10 buy/sell prices and resting quantities on the primary queue together with 28 multi-hour volatility, chop, and drawdown (peak-to-valley drop) context channels."
        },
        {
          "step": 3,
          "block": "Domain-Gated Homogeneous DE Forecaster",
          "role": "Runs the scale-homogeneous 2D ADI-Prony differential equation trunk modulated by zero-initialized 10-domain FiLM gates and a 300-second mesoscopic drift skip."
        },
        {
          "step": 4,
          "block": "1D Bellman QVI & Patient Refill Staircase",
          "role": "Computes optimal discrete target rungs on the single queue; when a trade's holding timer expires calmly (`opposing_edge_bp < 1.2`), steps down `0..2` rungs per `1.05 s` refill epoch up to `60 s` instead of sweeping `10` rungs at once."
        },
        {
          "step": 5,
          "block": "Single-Queue Execution & Mandatory EOD Flatten",
          "role": "Executes strictly on Queue A (`±$1.0M` cap, Queue B locked at `$0`), transitioning to urgent `10`-step sweeps after `23:45 UTC` and flat `[0]` by `23:50 UTC`."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "q_t \\in \\{-10, -9, \\dots, +10\\}",
            "meaning": "Signed single-queue inventory rung in units of $100,000 notional dollar contract value (bounded by ±$1,000,000; secondary queue fixed at 0)."
          },
          {
            "symbol": "V_k(q),\\; \\lambda_q \\ge 0,\\; e_h(t) \\in \\mathbb{R}",
            "meaning": "Stage-$k$ 1D Bellman value function, quadratic inventory risk penalty $\\lambda_q$, and calibrated signed midpoint forecast $e_h(t)$ (in basis points, `1 bp = 0.01%`) over horizon $h \\in \\{1\\mathrm{s}, 10\\mathrm{s}, 30\\mathrm{s}, 100\\mathrm{s}, 300\\mathrm{s}\\}$."
          },
          {
            "symbol": "C_{\\mathrm{walk}}(q_t \\to q') \\ge 0",
            "meaning": "Exact nonlinear execution cost (crossing taker fee + depth-10 rung walking across current displayed queue sizes) in basis points."
          },
          {
            "symbol": "h_{\\mathrm{opt}}(t) = \\sigma_{\\mathrm{1s}}(t)\\,\\sqrt{\\tau_{\\mathrm{step}}}\\,\\Phi_{\\mathrm{wait}}",
            "meaning": "Bachelier real-option waiting threshold: expected value of waiting one step under Gaussian random-walk noise $\\sigma_{\\mathrm{1s}}(t)\\sqrt{\\tau_{\\mathrm{step}}}$ before paying an irreversible switching fee."
          },
          {
            "symbol": "\\tau_{\\mathrm{slice}} = 1.05\\,\\mathrm{s},\\; \\tau_{\\mathrm{cap}} = 60.0\\,\\mathrm{s},\\; \\Delta t_{\\mathrm{over}},\\, k_{\\max}(t),\\, \\theta_{\\mathrm{close}}(t)",
            "meaning": "Spacing between patient close slices (`1.05 s`), cap on extra patient time (`60.0 s`), elapsed overtime $\\Delta t_{\\mathrm{over}}$ past optimal hold, per-slice rung limit $k_{\\max}(t)$, and tolerated impact floor $\\theta_{\\mathrm{close}}(t)$."
          },
          {
            "symbol": "e_{\\mathrm{opp}}(t) = \\max\\bigl(0,\\, -\\operatorname{sign}(q_t)\\,e_{10\\mathrm{s}}(t)\\bigr)",
            "meaning": "Magnitude of forecast edge opposing the currently held inventory direction (in basis points)."
          }
        ],
        "equations": [
          {
            "label": "Single-Queue Bellman Quasi-Variational Inequality (QVI)",
            "latex": "V_k(q) = \\max\\Bigl\\{\\, V_{k+1}^{\\mathrm{hold}}(q),\\; \\max_{q' \\in \\{-10..10\\}} \\bigl[\\, q'\\, e_{h_k}(t) - C_{\\mathrm{walk}}(q \\to q') - \\lambda_q q'^2 - h_{\\mathrm{opt}}(t)\\,\\mathbb{I}[q' \\neq q] + V_{k+1}^{\\mathrm{hold}}(q') \\,\\bigr] \\Bigr\\}",
            "explanation": "On a single waiting line, jumping from rung $q$ to $q'$ is optimal only when expected directional edge $q' e_{h_k}(t)$ minus exact depth-10 queue-walking cost and quadratic inventory risk exceeds holding $q$ by at least the waiting-option barrier $h_{\\mathrm{opt}}(t)$."
          },
          {
            "label": "State-Dependent Timeout Hurdle & Step-Cap Schedule",
            "latex": "\\bigl(k_{\\max}(t),\\, \\theta_{\\mathrm{close}}(t)\\bigr) = \\bigl(2,\\, +0.35\\,\\mathrm{bp}\\bigr) \\;\\text{if } \\bigl(e_{\\mathrm{opp}}(t) < 1.2\\,\\mathrm{bp} \\land \\Delta t_{\\mathrm{over}} < 60\\,\\mathrm{s} \\land t < t_{23:45}\\bigr) \\;\\text{else}\\; \\bigl(10,\\, -2.20\\,\\mathrm{bp}\\bigr)",
            "explanation": "During calm timeout decay ($\\Delta t_{\\mathrm{over}} < 60\\,\\mathrm{s}$ and opposing edge below `1.2 bp`), each `1.05 s` slice caps size at $k_{\\max} = 2$ rungs and tolerates at most $-0.35\\,\\mathrm{bp}$ net impact; under hostile flow or after `23:45 UTC`, it unlocks a full 10-rung sweep tolerating up to `2.20 bp` cost to exit immediately."
          },
          {
            "label": "Single-Queue vs Dual-Queue Venue Isolation Identity",
            "latex": "\\Delta \\mathrm{PnL}_{\\mathrm{DV - SV}} = \\mathrm{PnL}(\\mathrm{mm96\\text{-}de\\text{-}dv}) - \\mathrm{PnL}(\\mathrm{mm96\\text{-}de\\text{-}sv}) \\quad \\text{with identical } \\Theta_{\\mathrm{MM96+DE}}",
            "explanation": "Because both cards share identical pre-cutoff neural + DE weights $\\Theta_{\\mathrm{MM96+DE}}$ and identical `1.05 s` timeout dynamics on Queue A, their difference isolates pure cross-queue liquidity diversification (`+27.3010` vs `+24.6411 BTC` on Fixed-$0.50 Sum4)."
          }
        ]
      },
      "algorithm_steps": [
        "**Compute Identical MM96 + DE Forecast:** Evaluate `DomainGroupedMultimodalModel` on the primary queue state and 10-topic `MM96` news tensor using paired buyer/seller antisymmetrization.",
        "**Build Depth-10 Single-Queue Cost Curve:** From the live 10-rung bid/ask ladder on Queue A (subtracting unreplenished recent fills over the `1 s` or `3 s` memory window), tabulate exact rung-walking cost `C_walk(q -> q')` for all `21` target levels.",
        "**Solve 1D 5-Stage Bellman QVI:** Run backward dynamic programming over `{300s, 100s, 30s, 10s, 1s}` to obtain unconstrained target rung `q_dp` and optimal expected holding horizon `H_opt`.",
        "**Check Holding Timer & Opposing Edge:** Track elapsed holding time `age_s` since last entry/increase and compute opposing 10-second edge `e_opp = max(0, -sign(q_t) * e_10s)`.",
        "**Execute Refill-Epoch Staircase or Urgent Sweep:** When `age_s >= H_opt`, step `|q_t|` down by at most `2` rungs every `1.05 s` while `e_opp < 1.2 bp` and `t < 23:45 UTC`; otherwise sweep straight to `0` (`k_max = 10`)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef single_queue_walk_cost_bp(dq: int, mid_px: float, px_rungs: np.ndarray,\n                              sz_usd: np.ndarray, fee_bp: float, step_usd: float = 100_000.0) -> float:\n    if dq == 0:\n        return 0.0\n    rem, impact_usd = abs(dq) * step_usd, 0.0\n    for px, avail in zip(px_rungs, sz_usd):\n        take = min(rem, max(0.0, float(avail)))\n        impact_usd += take * abs(float(px) - mid_px) / mid_px\n        rem -= take\n        if rem <= 0.0:\n            break\n    if rem > 0.0:  # Extrapolate beyond the 10 displayed price rungs\n        impact_usd += rem * (abs(float(px_rungs[-1]) - mid_px) / mid_px + 2.5e-4)\n    return fee_bp * abs(dq) + 1e4 * (impact_usd / step_usd)\n\ndef bellman_1d_patient_controller(\n    q_cur: int, edges_bp: np.ndarray, bid_px: np.ndarray, bid_sz: np.ndarray,\n    ask_px: np.ndarray, ask_sz: np.ndarray, mid_px: float, sigma_1s_bp: float,\n    age_s: float, hold_limit_s: float, since_slice_s: float, sec_to_eod: float,\n    fee_bp: float = 1.75, risk_lam: float = 0.018,\n) -> int:\n    if sec_to_eod <= 600.0:  # Mandatory 23:50 UTC flat rule\n        return 0\n    rungs = np.arange(-10, 11, dtype=int)\n    v_next, h_opt = np.zeros(21, dtype=float), 0.45 * sigma_1s_bp\n    for e_stage in reversed(edges_bp):  # Backward 1D QVI over [1s, 10s, 30s, 100s, 300s]\n        v_cur = v_next.copy()\n        for i, q in enumerate(rungs):\n            for j, qp in enumerate(rungs):\n                dq = int(qp - q)\n                px, sz = (ask_px, ask_sz) if dq > 0 else (bid_px, bid_sz)\n                c_bp = single_queue_walk_cost_bp(dq, mid_px, px, sz, fee_bp)\n                cand = qp * e_stage - c_bp - risk_lam * qp * qp - (h_opt if dq else 0.0) + v_next[j]\n                if cand > v_cur[i]:\n                    v_cur[i] = cand\n        v_next = v_cur\n    # Patient 1.05 s refill-epoch timeout exit vs urgent adverse sweep\n    opp_bp = max(0.0, -np.sign(q_cur) * float(edges_bp[1])) if q_cur != 0 else 0.0\n    if q_cur != 0 and age_s >= hold_limit_s:\n        if opp_bp >= 1.2 or (age_s - hold_limit_s) >= 60.0 or sec_to_eod <= 900.0:\n            return 0\n        return q_cur if since_slice_s < 1.05 else q_cur - int(np.sign(q_cur)) * min(abs(q_cur), 2)\n    scores = [\n        qp * edges_bp[0] - single_queue_walk_cost_bp(int(qp - q_cur), mid_px,\n            *( (ask_px, ask_sz) if qp > q_cur else (bid_px, bid_sz) ), fee_bp)\n        - risk_lam * qp * qp - (h_opt if qp != q_cur else 0.0) + v_next[j]\n        for j, qp in enumerate(rungs)\n    ]\n    return int(rungs[int(np.argmax(scores))])",
      "pros": [
        "Operates on a single venue (`BitMEX`) with zero cross-exchange margin, clock-skew, or dual-connectivity requirements.",
        "Cleanly isolates the single-queue contribution (`+24.6411 BTC` Fixed-$0.50 Sum4, `19/26` positive sessions, `t = 3.28`) of `MM96 + Homog DE` and `1.05 s` refill slicing.",
        "Exact 1D `21 x 21` Bellman backup runs in microseconds with zero numerical approximation error."
      ],
      "cons": [
        "Fitted on multi-day pre-cutoff data (`<= 2023-01-30`), so it is not eligible for single-day (`2023-01-30`-only) benchmarks.",
        "Leaves roughly `+2.66 BTC` of 26-session Sum4 on the table relative to `mm96-de-dv` because single-queue execution cannot split large clips across Deribit's second waiting line.",
        "During thin single-venue liquidity droughts, `60 s` patient timeout slicing can still hit the urgent fallback if top-of-queue depth fails to replenish."
      ],
      "conclusion": "`mm96-de-sv` is the single-venue workhorse of Family 4: when operational simplicity dictates trading one queue only, pairing 10-topic `MM96 + Homog DE` with `1.05 s` patient Bellman slicing retains ~90% of the dual-venue system's 26-session cumulative gain.",
      "student_qa": [
        {
          "question": "Why does `single_queue_walk_cost_bp` extrapolate a steeper tail penalty when `abs(delta_q) * $100k` exceeds the 10 displayed price rungs?",
          "answer": "Public snapshots expose only the top 10 buy and sell rungs. Beyond rung 10, liquidity is unobserved and empirically sparser; adding a conservative tail gap above rung 10 prevents the Bellman solver from hallucinating cheap execution on huge `8–10` rung jumps when the visible queue is thin."
        },
        {
          "question": "Why does the urgent fallback activate at `23:45 UTC` even though the hard flat deadline is `23:50 UTC`?",
          "answer": "Patient slicing releases at most `2` rungs (`$200k`) every `1.05 s` and waits when execution impact exceeds `-0.35 bp`. Starting urgent mode 5 minutes before `23:50 UTC` ensures that even a maximum `$1.0M` (`10`-rung) inventory clears smoothly before the mandatory end-of-session boundary."
        },
        {
          "question": "Does locking Queue B to `$0` mean Queue B's waiting-line prices are also ignored inside the feature vector?",
          "answer": "No — and that distinction matters! Single-venue (`SV`) restricts *order placement* strictly to Queue A (`q_B = 0`), while the upstream causal feature stream can still observe public price quotes to estimate fair midpoint state without routing orders to a second exchange."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "rung5",
      "card_number": 20,
      "part_number": 2,
      "title": "Rung 5: Horizon-Decoupled 10-Topic MM96 + Sticky-DP Mood + Dual-Queue DP",
      "readme_name": "Multi-Day 10-Dom MM96 + DP + Mood (Rung 5 DV, D12 Promoted)",
      "family_number": 4,
      "family_id": "family_4",
      "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion, Bellman DP & 5-Minute Router",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Multi-day pre-cutoff fit & Vault-1 D12 rollout promotion (data <= 2023-01-30; not 1-day eligible)",
      "compute_profile": "3-band horizon-decoupled ensemble + Sticky-DP Mood filter + Dual-queue Bellman QVI (~2.8 ms/wake Python)",
      "source_files": [
        "src/trading_olivie/models/ensembles.py",
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/dp/bellman_solvers.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "Promoted pre-cutoff Vault-1 D12 multi-day winner: +45.8602 BTC 1s Sum4 (+45.3600 3s) on D12; +24.2347 BTC 1s Sum4 (+22.1046 3s, 18/26 positive, t = 3.12) on Fixed-$0.50 26-session panel.",
      "diagram_svg": "./static/book_cards/rung5.svg",
      "mini_icon_svg": "./static/method_icons/rung5.svg",
      "diagram_title": "Card 20: Rung 5: Multi-Day 10-Topic MM96 + Sticky-DP Mood + Dual-Queue DP",
      "diagram_desc": "Horizon-decoupled 3-band simplex ensemble combining fast queue physics, medium TS28 context, and meso 10-topic MM96 news with Sticky-DP mood and sign-guarded rollout selection across two queues.",
      "plain_english_summary": "Suppose you ensemble fast waiting-line differential equations with slow 10-topic news models using a **single** vector of model weights across all prediction horizons. Because short-horizon (1–3 second) errors have high signal-to-noise and abundant effective samples while 300-second news drifts are noisier, a single least-squares fit puts nearly all weight on the pure-queue models — unintentionally muting the 10-topic `MM96` news expert even at 60–300 second horizons! `rung5` (`HorizonDecoupledEnsembleModel` + Sticky-DP `MarketMood` + `RolloutPolicyIterationSelector` + Dual-Queue DP) solves this structural bottleneck by splitting the 74-channel forecast tensor into **three timescale bands** (`Fast 0–3s`, `Medium 3–30s`, `Meso 30–300s`), fitting an anchored capped-simplex quadratic program (`w_j <= 0.38`) separately per band, modulating thresholds with a jump-penalized Sticky-DP regime filter, and promoting candidate policies only when they pass a tie-ignoring `wins > losses` binomial sign guard on the pre-cutoff 12-session `D12` panel.",
      "real_world_analogy": "Think of a **three-way studio loudspeaker crossover** (tweeter, midrange, subwoofer). Sending deep 40 Hz bass through a tiny tweeter distorts highs, while sending 12 kHz cymbals to a heavy woofer produces mud. Splitting frequencies into three dedicated crossover bands lets fast queue physics drive the `0–3 s` tweeter, `TS28` context drive the `3–30 s` midrange, and 10-topic `MM96` news drive the `30–300 s` subwoofer.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Multi-Scale Input Trio (Depth-10 + TS28 + MM96)",
          "role": "Supplies fast dual-queue depth-10 imbalances, 28 multi-hour slow trajectory features (`TS28`), and 96 credibility-weighted 10-topic news channels (`MM96`)."
        },
        {
          "step": 2,
          "block": "Diverse Pre-Cutoff Specialist Bank",
          "role": "Evaluates pure-queue homogeneous DE/SSM specialists alongside multimodal 10-topic `MM96` specialists, each emitting standardized 74-channel multi-horizon predictions."
        },
        {
          "step": 3,
          "block": "3-Band HorizonDecoupledEnsemble (Anchored Capped Simplex QP)",
          "role": "Partitions the 74 target columns into Fast `[0:24, 48:66]`, Medium `[24:48, 66:70]`, and Meso `[70:74]` bands, solving an L2-anchored capped simplex (`0 <= w_m <= 0.38`, `sum w_m = 1`) via 44-step Lagrange bisection per band."
        },
        {
          "step": 4,
          "block": "Sticky-DP Market Mood & Sign-Guarded Rollout Policy Selector",
          "role": "Tracks 4 persistent operating regimes via switch-penalized dynamic programming and selects controller hyperparameters on pre-cutoff `D12` rollouts subject to `wins > losses` session sign dominance."
        },
        {
          "step": 5,
          "block": "Dual-Queue Mood-Modulated Bellman QVI",
          "role": "Routes discrete `$100k` inventory clips across Queue A (`BitMEX`) and Queue B (`Deribit`) with `1.05 s` refill slicing and mandatory `23:50 UTC` session flatten."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathcal{B}_1, \\mathcal{B}_2, \\mathcal{B}_3 \\subset \\{0,\\dots,73\\}",
            "meaning": "Disjoint column index sets of the 74-channel target: Fast 0-3s ([0:24, 48:66], 42 cols), Medium 3-30s ([24:48, 66:70], 28 cols), and Meso 30-300s ([70:74], 4 cols)."
          },
          {
            "symbol": "\\mathbf{w}^{(b)} \\in \\Delta_{M}(w_{\\max})",
            "meaning": "Simplex weight vector over $M$ candidate models for horizon band $b$, constrained by $w_m \\ge 0$, $\\sum_m w_m = 1$, and diversity cap $w_m \\le w_{\\max} = 0.38$."
          },
          {
            "symbol": "\\mathbf{w}_{\\mathrm{glob}} \\in \\Delta_M(w_{\\max})",
            "meaning": "Global anchor simplex fitted across all 74 columns jointly, preventing low-sample meso columns from overfitting."
          },
          {
            "symbol": "\\widehat{\\boldsymbol{\\Sigma}}_{\\mathcal{B}_b} \\in \\mathbb{R}^{M \\times M},\\; \\widehat{\\mathbf{c}}_{\\mathcal{B}_b} \\in \\mathbb{R}^{M},\\; \\nu^\\star \\in \\mathbb{R}",
            "meaning": "Out-of-fold prediction Gram covariance matrix, prediction-target cross-covariance vector on horizon band $\\mathcal{B}_b$, and bisection Lagrange multiplier enforcing $\\sum_m w_m(\\nu^\\star) = 1$."
          },
          {
            "symbol": "\\lambda_{\\ell_2} = 0.25,\\; \\lambda_{\\mathrm{anc}} = 0.20",
            "meaning": "Ridge shrinkage strength toward uniform weights and anchor pull strength toward $\\mathbf{w}_{\\mathrm{glob}}$ inside each horizon band."
          },
          {
            "symbol": "\\kappa_{\\mathrm{mood}} > 0,\\; m_t \\in \\{0, 1, 2, 3\\}",
            "meaning": "Regime-switching penalty in the Sticky-DP Viterbi/forward filter and inferred discrete market regime (quiet, trend, burst, toxic)."
          },
          {
            "symbol": "N_{\\mathrm{win}}(\\pi, \\pi_0),\\; N_{\\mathrm{loss}}(\\pi, \\pi_0),\\; \\mathrm{Sum4}_d(\\pi)",
            "meaning": "Count of pre-cutoff D12 sessions where candidate policy $\\pi$ strictly beats or trails baseline policy $\\pi_0$, and 4-scenario cumulative return sum (Base + Higher-Fees + 50 ms Delay + Combined) on session $d$."
          }
        ],
        "equations": [
          {
            "label": "Band-Specific Anchored Capped-Simplex Quadratic Program",
            "latex": "\\mathbf{w}^{(b)} = \\operatorname*{argmin}_{\\substack{\\mathbf{w}^\\top \\mathbf{1} = 1 \\\\ 0 \\le w_m \\le 0.38}} \\Bigl\\{\\, \\frac{1}{2}\\mathbf{w}^\\top \\widehat{\\boldsymbol{\\Sigma}}_{\\mathcal{B}_b} \\mathbf{w} - \\widehat{\\mathbf{c}}_{\\mathcal{B}_b}^\\top \\mathbf{w} + \\frac{\\lambda_{\\ell_2}}{2}\\lVert \\mathbf{w} \\rVert_2^2 + \\frac{\\lambda_{\\mathrm{anc}}}{2}\\lVert \\mathbf{w} - \\mathbf{w}_{\\mathrm{glob}} \\rVert_2^2 \\,\\Bigr\\}",
            "explanation": "Each timescale band $b$ minimizes out-of-fold MSE covariance $\\widehat{\\boldsymbol{\\Sigma}}_{\\mathcal{B}_b}$ while capping any single model at 38% share and anchoring toward $\\mathbf{w}_{\\mathrm{glob}}$ so the 4-column 30-300s Meso band elevates `MM96` news specialists without variance blowup."
          },
          {
            "label": "Exact Capped-Simplex Projection via Lagrange Bisection",
            "latex": "w_m(\\nu) = \\operatorname{clip}\\bigl(v_m - \\nu,\\; 0,\\; w_{\\max}\\bigr), \\quad \\text{find } \\nu^\\star \\text{ via 44 bisection steps such that } \\sum_{m=1}^{M} w_m(\\nu^\\star) = 1",
            "explanation": "Because $\\sum_m \\operatorname{clip}(v_m - \\nu, 0, w_{\\max})$ is piecewise-linear and monotonically decreasing in the scalar Lagrange multiplier $\\nu$, 44 bisection iterations locate $\\nu^\\star$ to `2^-44` (`~1e-13`) machine accuracy with zero external QP solver dependencies."
          },
          {
            "label": "Sign-Guarded Pre-Cutoff D12 Rollout Promotion Criterion",
            "latex": "\\pi^\\star = \\operatorname*{argmax}_{\\pi \\in \\Pi:\\; N_{\\mathrm{win}}(\\pi, \\pi_0) > N_{\\mathrm{loss}}(\\pi, \\pi_0)} \\sum_{d \\in \\mathcal{D}_{12}} \\mathrm{Sum4}_d(\\pi)",
            "explanation": "A candidate controller policy $\\pi$ can replace the pure-queue baseline $\\pi_0$ only if it wins strictly more sessions than it loses across the 12 pre-cutoff D12 sessions, blocking outlier-driven promotions where one lucky session masks seven small losses."
          }
        ]
      },
      "algorithm_steps": [
        "**Collect Out-of-Fold 74-Channel Forecasts:** Generate time-purged out-of-fold `[N x 74]` predictions across the pre-cutoff multi-day archive for all `M` specialist models (pure-queue DE/SSM + 10-topic `MM96` models).",
        "**Fit Global Anchor Simplex (`w_glob`):** Run projected gradient descent with 44-step capped-simplex bisection (`w_max = 0.38`, `l2_reg = 0.25`) over all 74 columns jointly, pruning tiny weights below `min_keep = 0.03` and re-normalizing.",
        "**Fit 3 Decoupled Band Simplexes:** Repeat the anchored QP separately on `FAST_COLS_74` (`0–3s`), `MED_COLS_74` (`3–30s`), and `MESO_COLS_74` (`30–300s`) with `anchor_reg = 0.20` toward `w_glob`, assembling the `[M x 74]` channel-wise weight matrix `W_band`.",
        "**Infer Sticky-DP Regime State:** Filter 36 sign-even queue/skill observations through the switch-penalized 4-state dynamic program to emit smooth regime probabilities.",
        "**Select Sign-Guarded Dual-Queue Policy:** Evaluate exact 4-scenario dual-queue Bellman rollouts across the pre-cutoff `D12` panel and promote the top-scoring policy satisfying `N_win > N_loss`."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\nFAST_COLS = np.r_[0:24, 48:66]  # 42 fast 0..3s channels\nMED_COLS  = np.r_[24:48, 66:70] # 28 medium 3..30s channels\nMESO_COLS = np.r_[70:74]        # 4 mesoscopic 30..300s drift channels\n\ndef project_capped_simplex(v: np.ndarray, w_max: float = 0.38) -> np.ndarray:\n    m = v.shape[0]\n    w_cap = max(w_max, 1.0 / m + 1e-6)\n    lo, hi = float(np.min(v) - 1.0), float(np.max(v))\n    for _ in range(44):  # 2^-44 ~ 5.6e-14 precision\n        mid = 0.5 * (lo + hi)\n        if float(np.sum(np.clip(v - mid, 0.0, w_cap))) > 1.0:\n            lo = mid\n        else:\n            hi = mid\n    return np.clip(v - 0.5 * (lo + hi), 0.0, w_cap)\n\ndef fit_band_simplex_qp(preds_m_n_c: np.ndarray, target_n_c: np.ndarray,\n                        w_anchor: np.ndarray | None, w_max: float = 0.38,\n                        l2_reg: float = 0.25, anchor_reg: float = 0.20) -> np.ndarray:\n    # preds_m_n_c: [M, N, C_band], target_n_c: [N, C_band]\n    m, n, c = preds_m_n_c.shape\n    flat_p = preds_m_n_c.reshape(m, n * c)\n    flat_y = target_n_c.reshape(n * c)\n    gram = (flat_p @ flat_p.T) / max(1, n * c)\n    rhs = (flat_p @ flat_y) / max(1, n * c)\n    diag_scale = float(np.mean(np.diag(gram))) + 1e-8\n    hess = gram + (l2_reg + (anchor_reg if w_anchor is not None else 0.0)) * diag_scale * np.eye(m)\n    lin = rhs + (anchor_reg * diag_scale * w_anchor if w_anchor is not None else 0.0)\n    step_lr = 0.9 / float(np.linalg.eigvalsh(hess)[-1] + 1e-8)\n    w = np.full(m, 1.0 / m, dtype=float)\n    for _ in range(160):\n        w = project_capped_simplex(w - step_lr * (hess @ w - lin), w_max=w_max)\n    w = np.where(w >= 0.03, w, 0.0)\n    return w / np.sum(w)\n\ndef horizon_decoupled_blend(member_preds: np.ndarray, w_fast: np.ndarray,\n                            w_med: np.ndarray, w_meso: np.ndarray) -> np.ndarray:\n    # member_preds: [M, T, 74] -> blended [T, 74]\n    out = np.empty(member_preds.shape[1:], dtype=float)\n    out[:, FAST_COLS] = np.einsum(\"m,mtc->tc\", w_fast, member_preds[:, :, FAST_COLS])\n    out[:, MED_COLS]  = np.einsum(\"m,mtc->tc\", w_med,  member_preds[:, :, MED_COLS])\n    out[:, MESO_COLS] = np.einsum(\"m,mtc->tc\", w_meso, member_preds[:, :, MESO_COLS])\n    return out",
      "pros": [
        "Decoupling simplex weights across `Fast`, `Medium`, and `Meso` bands prevents short-horizon microstructure variance from starving 10-topic `MM96` news models on 30–300 second channels.",
        "The 44-step bisection capped-simplex solver (`w_max = 0.38`) enforces genuine ensemble diversity with deterministic `~10^-13` precision and zero external optimization libraries.",
        "Promoted pre-cutoff Vault-1 `D12` winner (`+45.8602 BTC` `1s` Sum4, `+45.3600 BTC` `3s`), guarded by the tie-ignoring `wins > losses` session sign test."
      ],
      "cons": [
        "Trained and selected on multi-day pre-cutoff sessions (`<= 2023-01-30`), making it ineligible for strict 1-day (`2023-01-30`) evaluations.",
        "Evaluating an `M`-member multi-architecture bank increases per-wake compute relative to a single `mm96-de-dv` trunk (`+24.2347 BTC` vs `+27.3010 BTC` on the later 26-session Fixed-`$0.50` panel, showing a leaner homogeneous DE trunk can generalize slightly better across multi-year regime drift).",
        "Requires storing out-of-fold 74-channel forecasts across multiple sessions to fit the three band covariances."
      ],
      "conclusion": "`rung5` establishes why multi-horizon ensembles should match model weights to physical timescales: fast queue operators own `0–3 s`, slow trajectory features own `3–30 s`, and 10-topic news owns `30–300 s`, all disciplined by a sign-guarded pre-cutoff rollout selector.",
      "student_qa": [
        {
          "question": "What happens if `w_max` is set smaller than `1 / M` (for example `w_max = 0.38` when only `M = 2` models exist)?",
          "answer": "If `M * w_max < 1`, the feasible set `{w : sum w_m = 1, 0 <= w_m <= w_max}` would be empty! That is why `project_capped_simplex` computes `w_cap = max(w_max, 1.0 / m + 1e-6)`, gracefully relaxing the cap to uniform `1 / M` whenever `M < 3`."
        },
        {
          "question": "Why pull `w_meso` toward `w_glob` (`anchor_reg = 0.20`) instead of fitting the 4 mesoscopic columns completely independently?",
          "answer": "Non-overlapping 300-second blocks inside a single trading day number fewer than `288`, whereas 1-second blocks number `86,400`. Unanchored optimization on `300 s` targets has ~17x fewer independent error degrees of freedom and would chase noise; anchoring toward `w_glob` shifts weight onto `MM96` only when 300-second evidence is strong."
        },
        {
          "question": "Why require `wins > losses` across sessions in addition to maximizing total `D12` `Sum4`?",
          "answer": "Financial volatility clusters heavily: one extreme crisis day can swing `+6 BTC` while 11 calm days swing `±0.2 BTC`. Maximizing the raw sum alone could pick an overly aggressive threshold that wins one crash day and loses 8 normal days; requiring `N_win > N_loss` enforces breadth across diverse operating conditions."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "rung4",
      "card_number": 21,
      "part_number": 2,
      "title": "Rung 4: Single-Queue 10-Topic MM96 + Sticky-DP Mood Ablation",
      "readme_name": "Multi-Day + 10-Dom MM96 + DP + Mood (Rung 4 SV, D12 Promoted)",
      "family_number": 4,
      "family_id": "family_4",
      "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion, Bellman DP & 5-Minute Router",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Multi-day pre-cutoff fit (data <= 2023-01-30; single-queue BitMEX ablation rung, not 1-day eligible)",
      "compute_profile": "3-band horizon-decoupled ensemble + Sticky-DP Mood + Single-queue Bellman QVI (~2.4 ms/wake Python)",
      "source_files": [
        "src/trading_olivie/models/ensembles.py",
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/processors/news_domains.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "Pre-cutoff multi-day single-queue rung (`olivie/multiday-single-venue`, not 1-day eligible): lifts Vault-1 D12 1s Sum4 from +43.8358 BTC (pure-queue Rung 3) to +45.8602 BTC; +22.6894 BTC 1s Sum4 (+20.6042 3s, 19/26 positive, t = 3.23) on Fixed-$0.50 26-session panel.",
      "diagram_svg": "./static/book_cards/rung4.svg",
      "mini_icon_svg": "./static/method_icons/rung4.svg",
      "diagram_title": "Card 21: Rung 4: Single-Queue 10-Topic MM96 + Sticky-DP Mood Ablation",
      "diagram_desc": "Controlled single-queue rung adding 10-topic MM96 news and Sticky-DP mood onto Rung 3 TS28 while keeping secondary queue execution locked at zero.",
      "plain_english_summary": "In engineering a multi-component control stack, changing both the **sensors** (adding 10-topic news and market-mood perception) and the **actuators** (switching from one exchange queue to two) at the same time makes it impossible to tell which change actually helped. `rung4` (`olivie/multiday-single-venue`) is the controlled scientific rung between pure-queue `Rung 3` (`lob-ts28`) and dual-queue `Rung 5`: it keeps execution strictly locked to a **single waiting line** (BitMEX primary queue, secondary Deribit fixed at `$0`) while turning on the 10-domain `MM96` news tensor, `News × TS28` slow-state gates, 3-band `HorizonDecoupledEnsemble`, and Sticky-DP `MarketMood` controller. On the pre-cutoff 12-session `D12` selection table, `rung4` lifts `1s` Sum4 from `+43.8358 BTC` (`Rung 3`) to `+45.8602 BTC` (`+2.0244 BTC` pure multimodal + mood gain on the exact same single queue).",
      "real_world_analogy": "Think of **testing a new radar + weather-camera suite on a single-propeller test plane** before bolting on a second engine (`Rung 5`). Keeping the propulsion hardware identical proves that smoother flight through storms came genuinely from better perception rather than extra thrust.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Rung 3 Pure-Queue Anchor (Depth-10 + TS28)",
          "role": "Provides the multi-day pure-queue homogeneous DE/SSM specialist bank and 28 slow trajectory channels (`TS28`: multi-hour realized volatility, trend efficiency, and chop)."
        },
        {
          "step": 2,
          "block": "10-Topic MM96 × TS28 Multimodal Delta",
          "role": "Adds the 96-channel credibility-weighted 10-domain news features (`MM96`) together with cross-products between topic intensity and `TS28` volatility state."
        },
        {
          "step": 3,
          "block": "3-Band Horizon-Decoupled Simplex Blend",
          "role": "Blends the pure-queue `Rung 3` forecasts with the multimodal `MM96` forecasts using separate anchored simplex weights on Fast (`0–3s`), Medium (`3–30s`), and Meso (`30–300s`) channels."
        },
        {
          "step": 4,
          "block": "Pre-Cutoff D12 Leave-One-Session-Out Selector",
          "role": "Selects mood hurdle adjustments on pre-cutoff `D12` rollouts under the binomial `wins > losses` session sign guard."
        },
        {
          "step": 5,
          "block": "Single-Queue Mood-Aware Bellman QVI",
          "role": "Executes strictly on Queue A (`q_B = 0` fixed), raising entry hurdles in predicted toxic/chop states and slicing timeout exits in `1.05 s` refill steps."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathbf{s}_t^{\\mathrm{TS28}} \\in \\mathbb{R}^{28}",
            "meaning": "Slow causal waiting-line trajectory summary (5 min to 4 hr volatility ratios, signed trend persistence, spread regime, and peak-to-valley drawdown state)."
          },
          {
            "symbol": "\\mathbf{r}_{t}^{\\mathrm{sync}} = \\phi_{\\mathrm{even}}(\\mathbf{m}_t) \\odot \\psi_{\\mathrm{even}}(\\mathbf{s}_t^{\\mathrm{TS28}})",
            "meaning": "Sign-even resonance features measuring whether a news topic burst coincides with elevated queue volatility or thin depth."
          },
          {
            "symbol": "\\hat{\\mathbf{y}}_t^{\\mathrm{R3}}, \\hat{\\mathbf{y}}_t^{\\mathrm{MM}} \\in \\mathbb{R}^{74},\\; w_{m,b}, w_{k,b} \\ge 0",
            "meaning": "74-channel calibrated forecast vectors from pure-queue Rung 3 and 10-topic MM96 specialists, together with band-specific simplex weights summing to 1."
          },
          {
            "symbol": "g_{\\mathrm{sync}}(t) \\in (0, 1),\\; g_{\\mathrm{meso}} \\in \\mathbb{R},\\; \\bar{\\mathbf{u}}_t^{\\mathrm{odd}} \\in \\mathbb{R}^{d_g}",
            "meaning": "Sign-even topic-queue resonance gate, zero-initialized mesoscopic drift gate, and pooled sign-odd 10-domain news context vector."
          },
          {
            "symbol": "\\theta_{\\mathrm{open}}(m_t) = \\theta_0 + \\Delta\\theta_{\\mathrm{toxic}}\\,p_{\\mathrm{toxic}}(t) - \\Delta\\theta_{\\mathrm{burst}}\\,p_{\\mathrm{burst}}(t)",
            "meaning": "Regime-modulated single-queue Bellman QVI (switching-cost dynamic programming) entry hurdle in basis points (1 bp = 0.01%), widening in toxic chop and relaxing slightly in confirmed bursts."
          }
        ],
        "equations": [
          {
            "label": "Nested Rung 3 -> Rung 4 Multimodal Forecast Decomposition",
            "latex": "\\hat{y}_{t,c}^{\\mathrm{R4}} = \\sum_{m \\in \\mathcal{M}_{\\mathrm{R3}}} w_{m, b(c)} \\hat{y}_{t,c}^{(m)} + \\sum_{k \\in \\mathcal{M}_{\\mathrm{MM96}}} w_{k, b(c)} \\hat{y}_{t,c}^{(k)}, \\quad \\sum_{m} w_{m,b} + \\sum_{k} w_{k,b} = 1",
            "explanation": "For each channel $c$ in horizon band $b(c)$ (`Fast`, `Med`, or `Meso`), Rung 4 forms a convex combination over Rung 3 pure-queue specialists and `MM96` topic specialists. When $w_{k,b} = 0$, Rung 4 reduces identically to Rung 3."
          },
          {
            "label": "Topic-Queue Resonance Gate (News × TS28 Interaction)",
            "latex": "g_{\\mathrm{sync}}(t) = \\sigma\\bigl(\\mathbf{w}_r^\\top \\mathbf{r}_t^{\\mathrm{sync}} + b_r\\bigr), \\quad \\Delta \\mathbf{h}_t^{\\mathrm{meso}} = \\tanh(g_{\\mathrm{meso}})\\, g_{\\mathrm{sync}}(t)\\, \\mathbf{W}_{\\mathrm{meso}} \\bar{\\mathbf{u}}_t^{\\mathrm{odd}}",
            "explanation": "A headline arriving during an already fragile, thin waiting line (high `TS28` stress) carries larger 30-300 s price drift than the same headline arriving into deep, calm queues; $g_{\\mathrm{sync}}(t)$ is sign-even so exact odd parity is preserved."
          },
          {
            "label": "Controlled Ablation Ladder Identity (Rung 3 -> Rung 4 -> Rung 5)",
            "latex": "\\mathrm{Sum4}(\\mathrm{Rung\\ 5}) - \\mathrm{Sum4}(\\mathrm{Rung\\ 3}) = \\underbrace{\\bigl[\\mathrm{Sum4}(\\mathrm{Rung\\ 4}) - \\mathrm{Sum4}(\\mathrm{Rung\\ 3})\\bigr]}_{\\text{Single-queue MM96 + Mood lift}} + \\underbrace{\\bigl[\\mathrm{Sum4}(\\mathrm{Rung\\ 5}) - \\mathrm{Sum4}(\\mathrm{Rung\\ 4})\\bigr]}_{\\text{Dual-queue venue diversification}}",
            "explanation": "Holding controller rules fixed on Queue A decomposes total architectural progress into two orthogonal, auditable increments: sensor fusion (Rung 3 -> Rung 4) and dual-venue actuation (Rung 4 -> Rung 5)."
          }
        ]
      },
      "algorithm_steps": [
        "**Compute Pure-Queue Rung 3 Baseline Forecasts:** Run the pre-cutoff pure-queue homogeneous DE and state-space specialists on `[Depth-10, TS28]`.",
        "**Compute Topic-Resonant MM96 Forecasts:** Form `MM96` (`36` odd + `60` even) and `News × TS28` sign-even resonance products, then evaluate the 10-domain multimodal specialists.",
        "**Blend via 3-Band Horizon Simplex:** Combine pure-queue and multimodal predictions per horizon band (`Fast`, `Medium`, `Meso`) using pre-cutoff anchored capped-simplex weights.",
        "**Modulate Single-Queue Hurdles with Sticky-DP Mood:** Update the 4-state switch-penalized mood filter and adjust Queue A's Bellman entry hurdle `theta_open(m_t)` without restricting exits.",
        "**Dispatch Single-Queue Orders (`q_B = 0`):** Solve the 1D `21`-rung Bellman QVI on Queue A with `1.05 s` patient timeout slicing and `23:50 UTC` mandatory flatten."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef news_ts28_resonance(m_even_60: np.ndarray, ts28_even: np.ndarray,\n                        W_m: np.ndarray, W_s: np.ndarray, w_gate: np.ndarray, b_gate: float) -> np.ndarray:\n    # Both m_even_60 [T, 60] and ts28_even [T, K_even] are invariant under buy/sell swap\n    phi_m = np.tanh(m_even_60 @ W_m)   # [T, 16]\n    psi_s = np.tanh(ts28_even @ W_s)   # [T, 16]\n    r_sync = phi_m * psi_s             # [T, 16] elementwise resonance\n    logits = r_sync @ w_gate + b_gate  # [T]\n    return 1.0 / (1.0 + np.exp(-np.clip(logits, -20.0, 20.0)))\n\ndef sticky_mood_filter_step(prev_cost: np.ndarray, z_even_t: np.ndarray,\n                            centroids: np.ndarray, dt_s: float,\n                            tau_s: float = 45.0, switch_kappa: float = 1.8) -> tuple[np.ndarray, np.ndarray]:\n    # 4 regimes: 0=quiet, 1=trend, 2=burst, 3=toxic\n    decay = np.exp(-max(0.0, dt_s) / tau_s)\n    obs_loss = 0.5 * np.sum((z_even_t[None, :] - centroids) ** 2, axis=-1)  # [4]\n    trans = decay * prev_cost[:, None] + switch_kappa * (1.0 - np.eye(4))   # [4, 4]\n    cur_cost = np.min(trans, axis=0) + obs_loss\n    cur_cost -= np.min(cur_cost)  # Shift-invariant numerical stability\n    probs = np.exp(-cur_cost)\n    return cur_cost, probs / np.sum(probs)\n\ndef rung4_mood_hurdle_bp(base_hurdle_bp: float, mood_probs: np.ndarray,\n                         toxic_add_bp: float = 0.75, burst_rel_bp: float = 0.20) -> float:\n    p_quiet, _p_trend, p_burst, p_toxic = mood_probs\n    extra = toxic_add_bp * max(0.0, p_toxic - 0.30) + 0.30 * max(0.0, p_quiet - 0.60)\n    relief = burst_rel_bp * max(0.0, p_burst - 0.35)\n    return max(0.25, base_hurdle_bp + extra - relief)",
      "pros": [
        "Cleanly isolates the single-queue benefit of 10-topic `MM96` news + Sticky-DP `MarketMood` (`+45.8602` vs `+43.8358 BTC` `D12` Sum4 over pure-queue `Rung 3`) with zero venue-count confounding.",
        "`News × TS28` sign-even resonance gates capture how macro/news shocks amplify when waiting-line depth is already thin, while preserving exact odd sign symmetry.",
        "Ships as canonical preset `olivie/multiday-single-venue` for environments restricted to a single exchange account (`19/26` positive Fixed-`$0.50` sessions, `t = 3.23`)."
      ],
      "cons": [
        "Fitted on multi-day pre-cutoff sessions (`<= 2023-01-30`), so it is outside the single-day (`2023-01-30`) eligibility class.",
        "Single-queue execution caps total capacity at `±$1.0M` on Queue A and misses cross-venue basis opportunities captured by `Rung 5` (`+24.2347` vs `+22.6894 BTC` Fixed-`$0.50` 26-session Sum4).",
        "Evaluating both `Rung 3` and `MM96` ensemble branches doubles feature/model memory compared with standalone `mm96-de-sv`."
      ],
      "conclusion": "`rung4` exemplifies disciplined ablation engineering: locking secondary venue inventory to zero proves that 10-topic `MM96` news and switch-penalized mood filtering improve single-queue decisions before adding a second venue.",
      "student_qa": [
        {
          "question": "Why subtract `np.min(cur_cost)` at every step of `sticky_mood_filter_step`?",
          "answer": "Without subtracting the minimum, cumulative path costs `cur_cost` grow positive over thousands of updates and `np.exp(-cur_cost)` underflows to `0.0` in IEEE-754 floating point! Because adding a constant `c` to all 4 states cancels out in both `min_j (V_j + kappa * I[j!=k])` and `exp(-V_k) / sum exp(-V_m)`, subtracting `min(cur_cost)` keeps numbers near `[0, 10]` forever without changing any decision."
        },
        {
          "question": "Why must `ts28_even` exclude signed multi-hour returns inside `news_ts28_resonance`?",
          "answer": "If `psi_s` depended on a signed return `r_1h` (which flips sign under a buy/sell mirror reflection), then multiplying `r_sync` by `u_odd` would create an *even* product `(-1) * (-1) = +1` instead of an *odd* directional forecast! Using only unsigned `TS28` magnitudes (volatility, chop, spread width) keeps `g_sync` strictly even (`+1`), so `g_sync * u_odd` stays strictly odd (`-1`)."
        },
        {
          "question": "Why does `rung4_mood_hurdle_bp` modify only the *entry* hurdle `theta_open` and never add a penalty to closing existing inventory?",
          "answer": "Raising the hurdle on exits during a `toxic` regime would trap the controller *inside* a losing position right when adverse flow is worst! Asymmetric entry-only shielding blocks fresh entries during toxic chop while leaving exits free to flatten risk."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "resattn-multi-dv",
      "card_number": 22,
      "part_number": 2,
      "title": "ResAttnHomog Multimodal Transformer + Dual-Queue Bellman DP",
      "readme_name": "Multi-Day ResAttnHomog Multimodal + DP (DV)",
      "family_number": 4,
      "family_id": "family_4",
      "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion, Bellman DP & 5-Minute Router",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Multi-day pre-cutoff fit (data <= 2023-01-30; not eligible under the single-day 2023-01-30 rule)",
      "compute_profile": "Two-tower 6-token parity Transformer + Degree-1 Homog DE + High-fee Dual-Queue QVI (~1.9 ms/wake Python)",
      "source_files": [
        "src/trading_olivie/models/multimodal.py",
        "src/trading_olivie/processors/news_domains.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "#1 Fixed-$0.50 26-session Higher-Fees stress score (`HF2 = +5.2211 BTC`: `+3.4054` Fees1 + `+1.8157` Combined; pre-cutoff <= 2023-01-30 fit, not 1-day eligible), alongside `+24.6555 BTC` 1s Sum4 (`+22.5829` 3s) and `+45.5610 BTC` Vault-1 D12 Sum4.",
      "diagram_svg": "./static/book_cards/resattn-multi-dv.svg",
      "mini_icon_svg": "./static/method_icons/resattn-multi-dv.svg",
      "diagram_title": "Card 22: ResAttnHomog Multimodal Transformer + Dual-Queue Bellman DP",
      "diagram_desc": "Two-tower Transformer architecture where a 6-token parity-equivariant news encoder supplies K and V matrices to an exact degree-1 homogeneous differential-equation query tower with zero-initialized radial residual highways.",
      "plain_english_summary": "Standard Transformer cross-attention (`Softmax(Q K^T / sqrt(d)) V` from Vaswani et al.) breaks two physical laws when plugged naively into waiting-line dynamics: (1) `LayerNorm` destroys **scale proportionality** (if every queue imbalance and volatility doubles by a factor `c > 0`, predicted price velocity should also double by `c`, written `F(c*X, mm) = c*F(X, mm)`), and (2) mixing signed and unsigned channels inside `Q` or `K` breaks **buy/sell mirror symmetry** (`F(-X, -mm_odd, mm_even) = -F(X, mm_odd, mm_even)`). `resattn-multi-dv` (`ResAttnHomogMultimodalModel`) reconciles classic two-tower Transformer Cross-Attention with **both** symmetries simultaneously! A Left Tower projects `MM96` into 6 semantic news tokens refined by parity self-attention, while a Right Tower extracts the exact RMS scene radius `r_lob = ||x||_rms`, runs a unit-sphere homogeneous 2D ADI-Prony differential equation, queries the 6 news tokens using a scale-free sign-even query `q = u_de^2`, and scales the retrieved odd news value back by `r_lob` through zero-initialized residual highways.",
      "real_world_analogy": "Imagine a **self-driving camera + map-lookup system** driving from dim dusk into bright noon (`scene brightness multiplied by c`). The camera first factors out overall brightness `r_lob` so its normalized contrast vector `u_de` can look up road-closure bulletins (`6 semantic tokens`) without squinting in bright light; once it retrieves the recommended steering correction, it multiplies back by physical speed/scale `r_lob` so actuation stays proportional across quiet nights and turbulent days.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Left Tower Step 1 — Block-Sparse 6-Token News Projector & Credibility Gate",
          "role": "Projects pre-norm-masked `MM96` into `N_tok = 6` semantic tokens (`CB/Wires`, `Dual-LLM Consensus`, `Geopol/Energy Crises`, `Tech/SEC-8K/Crypto`, `Cross-Asset Macro`, `News × TS28 Sync`) gated by `2 * sigmoid(cred_logit + W * tok_even)`."
        },
        {
          "step": 2,
          "block": "Left Tower Step 2 — Pre-RMSNorm Parity Token Self-Attention",
          "role": "Computes `6 x 6` self-attention weights strictly from `tok_even + pos_emb` while routing stacked `[V_odd, V_even]` values through `ExactRMSDirectionNorm`, letting e.g. a cross-asset yield shock contextualize a central-bank headline."
        },
        {
          "step": 3,
          "block": "Right Tower Step 3 — Exact Degree-1 Homogeneous DE Trunk",
          "role": "Decomposes waiting-line state `x` into exact RMS radius `r_lob = sqrt(mean(x^2) + eps^2)` and unit direction `u_in = x / r_lob`, evolving `_HomogADIProny2DOperator` + damped-wave recoil so `h_de(c*x) = c * h_de(x)`."
        },
        {
          "step": 4,
          "block": "Vaswani K, V Bridge — Scale-Free Even Cross-Attention & Radial Highway",
          "role": "Forms degree-0 sign-even query `q_lob = u_de * u_de` from unit direction `u_de = h_de / ||h_de||_rms`, attends over the 6 news tokens' `K` (even) and `V` (`[odd, even]`), and fuses via `h = h_de*(1 + tanh(a_e)*g_e) + r_lob*tanh(a_o)*g_o`."
        },
        {
          "step": 5,
          "block": "Homogeneous SwiGLU Head & High-Fee Dual-Queue Bellman QVI",
          "role": "Applies bias-free `HomogSwiGLU` (`(W_a h) * sigmoid(W_b h / ||h||_rms)`) plus `r_lob`-scaled mesoscopic drift skip, feeding a passivity-regularized dual-queue Bellman QVI controller that ranks `#1` under doubled fee stress (`HF2 = +5.2211 BTC`)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "r_{\\mathrm{lob}}(\\mathbf{x}) = \\sqrt{\\frac{1}{D}\\lVert \\mathbf{x} \\rVert_2^2 + \\varepsilon^2},\\; \\mathbf{u}_{\\mathrm{in}} = \\frac{\\mathbf{x}}{r_{\\mathrm{lob}}(\\mathbf{x})}",
            "meaning": "Degree-1 homogeneous RMS amplitude scalar (with tiny floor $\\varepsilon = 10^{-12}$) and degree-0 unit-sphere direction vector of the waiting-line state."
          },
          {
            "symbol": "\\mathbf{T}^{\\mathrm{odd}} \\in \\mathbb{R}^{6 \\times d_m},\\; \\mathbf{T}^{\\mathrm{even}} \\in \\mathbb{R}^{6 \\times d_m}",
            "meaning": "Six parity-separated semantic news token embeddings after credibility gating and Pre-RMSNorm self-attention."
          },
          {
            "symbol": "\\mathbf{q}_{\\mathrm{lob}} = \\mathbf{u}_{\\mathrm{de}} \\odot \\mathbf{u}_{\\mathrm{de}} \\in \\mathbb{R}^{d}",
            "meaning": "Elementwise squared normalized DE direction: simultaneously degree-0 scale-invariant ($\\mathbf{q}(c\\mathbf{x}) = \\mathbf{q}(\\mathbf{x})$) and sign-even ($\\mathbf{q}(-\\mathbf{x}) = +\\mathbf{q}(\\mathbf{x})$)."
          },
          {
            "symbol": "\\mathbf{A}_{\\mathrm{cross}} = \\operatorname{softmax}\\!\\left(\\frac{\\mathbf{Q}(\\mathbf{q}_{\\mathrm{lob}})\\,\\mathbf{K}(\\mathbf{T}^{\\mathrm{even}})^\\top}{\\sqrt{d_h}}\\right) \\in \\mathbb{R}^{H \\times 1 \\times 6}",
            "meaning": "Multi-head cross-attention routing matrix (head dimension $d_h$) over the 6 news tokens; strictly invariant to both positive rescaling $c > 0$ and buy/sell sign reflection."
          },
          {
            "symbol": "\\mathbf{h}_{\\mathrm{de}}(\\mathbf{x}) \\in \\mathbb{R}^{d},\\; \\mathbf{c}^{\\mathrm{odd}}, \\mathbf{c}^{\\mathrm{even}} \\in \\mathbb{R}^{d_v},\\; \\mathbf{g}_{\\mathrm{odd}}, \\mathbf{g}_{\\mathrm{even}} \\in \\mathbb{R}^{d}",
            "meaning": "Degree-1 homogeneous DE state on buyer/mirrored-seller views $(\\mathbf{X}, \\mathbf{X}_m)$, cross-attended odd/even news context vectors, and bounded $\\tanh$ modulation projections."
          },
          {
            "symbol": "\\alpha_{\\mathrm{even}}, \\alpha_{\\mathrm{odd}}, \\alpha_{\\mathrm{meso}} \\in \\mathbb{R}",
            "meaning": "Zero-initialized scalar highway parameters so step-0 recovers the pure homogeneous DE trunk identically."
          }
        ],
        "equations": [
          {
            "label": "Scale-Invariant & Sign-Even Multi-Head Cross-Attention Bridge",
            "latex": "\\mathbf{c}^{\\mathrm{odd}} = \\mathbf{A}_{\\mathrm{cross}}\\,\\mathbf{V}_{\\mathrm{odd}}(\\mathbf{T}^{\\mathrm{odd}}), \\qquad \\mathbf{c}^{\\mathrm{even}} = \\mathbf{A}_{\\mathrm{cross}}\\,\\mathbf{V}_{\\mathrm{even}}(\\mathbf{T}^{\\mathrm{even}})",
            "explanation": "Because $\\mathbf{Q}$ depends on $\\mathbf{u}_{\\mathrm{de}}^2$ (even, degree-0) and $\\mathbf{K}$ depends on $\\mathbf{T}^{\\mathrm{even}}$ (even, news-only), the softmax attention probabilities $\\mathbf{A}_{\\mathrm{cross}}$ are completely unchanged when $\\mathbf{x} \\to c\\mathbf{x}$ or when buy/sell signs flip, cleanly routing sign-odd news values $\\mathbf{V}_{\\mathrm{odd}}$ into $\\mathbf{c}^{\\mathrm{odd}}$."
          },
          {
            "label": "Degree-1 Homogeneous Radial Residual Highway",
            "latex": "\\mathbf{h} = \\mathbf{h}_{\\mathrm{de}}(\\mathbf{x}) \\odot \\bigl(\\mathbf{1} + \\tanh(\\alpha_{\\mathrm{even}})\\,\\mathbf{g}_{\\mathrm{even}}(\\mathbf{c}^{\\mathrm{even}})\\bigr) + r_{\\mathrm{lob}}(\\mathbf{x})\\,\\tanh(\\alpha_{\\mathrm{odd}})\\,\\mathbf{g}_{\\mathrm{odd}}(\\mathbf{c}^{\\mathrm{odd}})",
            "explanation": "Notice why multiplying $\\mathbf{c}^{\\mathrm{odd}}$ by $r_{\\mathrm{lob}}(\\mathbf{x})$ is essential: $\\mathbf{h}_{\\mathrm{de}}(c\\mathbf{x}) = c\\,\\mathbf{h}_{\\mathrm{de}}(\\mathbf{x})$ is degree-1 in $\\mathbf{x}$, whereas $\\mathbf{c}^{\\mathrm{odd}}$ is degree-0 in $\\mathbf{x}$. Scaling the additive news branch by $r_{\\mathrm{lob}}(\\mathbf{x})$ makes the entire fused state satisfy $\\mathbf{h}(c\\mathbf{x}, \\mathbf{m}) = c\\,\\mathbf{h}(\\mathbf{x}, \\mathbf{m})$!"
          },
          {
            "label": "Exact Joint Positive Scale Homogeneity & Z2 Odd Equivariance",
            "latex": "F(c\\mathbf{X},\\, c\\mathbf{X}_m,\\, \\mathbf{m}_{\\mathrm{odd}},\\, \\mathbf{m}_{\\mathrm{even}}) = c\\,F(\\mathbf{X},\\, \\mathbf{X}_m,\\, \\mathbf{m}_{\\mathrm{odd}},\\, \\mathbf{m}_{\\mathrm{even}}) \\quad \\forall c > 0, \\qquad F(\\mathbf{X}_m,\\, \\mathbf{X},\\, -\\mathbf{m}_{\\mathrm{odd}},\\, \\mathbf{m}_{\\mathrm{even}}) = -F(\\mathbf{X},\\, \\mathbf{X}_m,\\, \\mathbf{m}_{\\mathrm{odd}},\\, \\mathbf{m}_{\\mathrm{even}})",
            "explanation": "Passing $\\mathbf{h}$ through bias-free `HomogSwiGLU` ($(\\mathbf{W}_a \\mathbf{h}) \\odot \\sigma(\\mathbf{W}_b \\mathbf{h} / \\lVert \\mathbf{h} \\rVert_{\\mathrm{rms}})$) preserves exact first-degree homogeneity across volatility regimes from calm $20k sessions to turbulent $90k sessions without recalibrating thresholds."
          }
        ]
      },
      "algorithm_steps": [
        "**Build & Credibility-Gate 6 News Tokens:** Apply pre-norm topic mask and Lorentz norm to `MM96`, project block-sparsely into `6` odd/even token pairs, and multiply each token by `2 * sigmoid(cred_logit + W_cred * tok_even)`.",
        "**Run Parity Token Self-Attention:** Compute `6 x 6` multi-head attention weights from `tok_even + pos_emb` and update both `tok_odd` and `tok_even` through `ExactRMSDirectionNorm` residuals.",
        "**Evolve Homogeneous DE Query State:** Compute `r_lob = sqrt(mean(x^2) + 1e-24)` and `u_in = x / r_lob`, run the 2D ADI-Prony + damped-wave operator to obtain degree-1 `h_de`, and form scale-free sign-even query `q_lob = u_de * u_de`.",
        "**Cross-Attend & Fuse via Radial Highway:** Attend from `q_lob` (`1` query) over the `6` news keys `K(tok_even)` to pool `ctx_odd` and `ctx_even`, then fuse `h = h_de * (1 + tanh(a_e)*g_e) + r_lob * tanh(a_o)*g_o`.",
        "**Read Out & Control Under High-Fee Passivity:** Apply bias-free `HomogSwiGLU` + `r_lob * tanh(a_meso) * tanh(W_meso * ctx_odd)` and dispatch dual-queue Bellman QVI orders tuned for high-fee passivity (`1.75 bp` Base / `5.0 bp` Stress)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef rms_radius(x: np.ndarray, eps: float = 1e-12) -> np.ndarray:\n    return np.sqrt(np.mean(x * x, axis=-1, keepdims=True) + eps * eps)\n\ndef homog_swiglu(h: np.ndarray, W_val: np.ndarray, W_gate: np.ndarray) -> np.ndarray:\n    # Degree-1 * Degree-0 = Degree-1 homogeneous nonlinearity (zero biases!)\n    u = h / rms_radius(h)\n    gate = 1.0 / (1.0 + np.exp(-np.clip(u @ W_gate, -20.0, 20.0)))\n    return (h @ W_val) * gate\n\ndef resattn_homog_cross_fusion(\n    x_lob: np.ndarray, h_de: np.ndarray, tok_odd: np.ndarray, tok_even: np.ndarray,\n    params: dict[str, np.ndarray],\n) -> np.ndarray:\n    # x_lob: [T, D_in], h_de: [T, D] (degree-1), tok_odd/tok_even: [T, 6, D_m]\n    r_lob = rms_radius(x_lob)          # [T, 1], degree-1 in x_lob\n    u_de = h_de / rms_radius(h_de)     # [T, D], degree-0 in x_lob, sign-odd\n    q_even = u_de * u_de               # [T, D], degree-0 in x_lob, sign-EVEN!\n\n    # Vaswani Cross-Attention: Query from LOB (1 token), Keys/Values from 6 News tokens\n    d_h = params[\"W_q\"].shape[-1]\n    q = (q_even @ params[\"W_q\"])[:, None, :]                   # [T, 1, d_h]\n    k = np.einsum(\"tnd,dk->tnk\", tok_even, params[\"W_k\"])      # [T, 6, d_h]\n    scores = np.matmul(q, np.swapaxes(k, -1, -2)) / np.sqrt(d_h)\n    scores -= np.max(scores, axis=-1, keepdims=True)\n    attn = np.exp(scores) / np.sum(np.exp(scores), axis=-1, keepdims=True)  # [T, 1, 6]\n\n    v_odd = np.einsum(\"tnd,dv->tnv\", tok_odd, params[\"W_vo\"])\n    v_even = np.einsum(\"tnd,dv->tnv\", tok_even, params[\"W_ve\"])\n    ctx_odd = np.matmul(attn, v_odd)[:, 0, :]                  # [T, d_v], sign-odd\n    ctx_even = np.matmul(attn, v_even)[:, 0, :]                # [T, d_v], sign-even\n\n    # Zero-initialized degree-1 radial highway\n    g_even = np.tanh(ctx_even @ params[\"W_ge\"])\n    g_odd = np.tanh(ctx_odd @ params[\"W_go\"])\n    h = h_de * (1.0 + np.tanh(params[\"a_even\"]) * g_even) + r_lob * np.tanh(params[\"a_odd\"]) * g_odd\n    y_main = homog_swiglu(h, params[\"W_val\"], params[\"W_gate\"]) @ params[\"W_out\"]\n    y_meso = r_lob * np.tanh(params[\"a_meso\"]) * np.tanh(ctx_odd @ params[\"W_meso\"])\n    return y_main + y_meso",
      "pros": [
        "Achieves **exact positive scale homogeneity** `F(c*X, c*X_m, mm) = c*F(X, X_m, mm)` and **exact buy/sell odd symmetry** simultaneously inside a multi-head Transformer cross-attention architecture.",
        "Ranks `#1` across the entire repository on the Fixed-`$0.50` 26-session Higher-Fees benchmark (`HF2 = +5.2211 BTC`: `+3.4054` under `5.0 bp` Fees1 and `+1.8157` under `50 ms + 5.0 bp` Combined Stress) because scale-proportional edges avoid overtrading calm low-amplitude sessions.",
        "Compressing 96 sparse channels into `6` semantic tokens keeps cross-attention `O(6)` per wake (`6` dot products per head) instead of `O(96^2)`."
      ],
      "cons": [
        "Fitted on multi-day pre-cutoff data (`<= 2023-01-30`), so it is not eligible under the strict single-day (`2023-01-30`) benchmark rule.",
        "Under low baseline fees (`Base`), its conservative high-fee passivity calibration trades slightly less often than `mm96-de-dv` (`+24.6555` vs `+27.3010 BTC` Fixed-`$0.50` Sum4).",
        "Every linear layer on the homogeneous odd branch must strictly omit additive bias vectors (`bias=False`), requiring disciplined custom layer definitions."
      ],
      "conclusion": "`resattn-multi-dv` shows how classic Vaswani Cross-Attention can be engineered to obey physical scale laws: factor out RMS amplitude `r_lob`, query news tokens with scale-free `u_de^2`, and multiply retrieved directional context back by `r_lob` — yielding top resilience when execution fees double.",
      "student_qa": [
        {
          "question": "Why use `q_even = u_de * u_de` as the Cross-Attention query instead of `u_de` directly?",
          "answer": "`u_de` is sign-odd: when buyer and seller waiting lines swap, `u_de` flips to `-u_de`. If `Q` used `u_de` while `K` used `tok_even`, then `Q K^T` would flip sign to `-Q K^T`, changing the `softmax` probabilities so buyer and seller views attend to *different* news tokens! Squaring elementwise (`u_de * u_de`) makes the query sign-even (`(-u)^2 = +u^2`) while keeping it scale-free (`(c u / c)^2 = u^2`) and preserving channel-by-channel activation intensity."
        },
        {
          "question": "What would break if `HomogSwiGLU` used standard `h * sigmoid(W_gate @ h + b)` instead of normalizing the gate argument by `rms_radius(h)`?",
          "answer": "If `h` scales by `c = 5`, `sigmoid(5 * z + b)` saturates toward `0` or `1` nonlinearly instead of staying constant, so `(c * h) * sigmoid(c * z + b) != c * h * sigmoid(z + b)`! Dividing the gate argument by `rms_radius(h)` makes `sigmoid(W_gate @ u)` degree-0 (`f(c*h) = f(h)`), and multiplying a degree-1 linear branch `h @ W_val` by a degree-0 gate yields exact degree-1 homogeneity."
        },
        {
          "question": "Why does exact scale homogeneity help specifically under `5.0 bp` Higher-Fees stress (`HF2 = +5.2211 BTC`)?",
          "answer": "Non-homogeneous networks with nonzero biases or saturated `tanh` layers often emit a floor of `~2–3 bp` predictions even when actual market volatility shrinks by half, causing false fee-losing trades against a `5.0 bp` hurdle. Because `F(c*X) = c*F(X)` shrinks forecasts proportionally whenever queue amplitude `c` drops, `resattn-multi-dv` automatically stays inside its no-trade comfort band during quiet hours."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "router",
      "card_number": 23,
      "part_number": 2,
      "title": "Causal 5-Minute Matured-Outcome Huber Router + RefillGuard",
      "readme_name": "olivie/rolling-n6-adaptive-5m (Opt-In Private 5m Router)",
      "family_number": 4,
      "family_id": "family_4",
      "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion, Bellman DP & 5-Minute Router",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Pre-cutoff N6 expert archives (`<= 2023-01-30`) + causal intraday 5-minute online routing (opt-in adaptive rule; not frozen-weight eligible)",
      "compute_profile": "O(1) streaming 10 s ring-buffer router (~2 us/grid step) over two pre-calibrated N6 expert streams + O(1) RefillGuard",
      "source_files": [
        "src/trading_olivie/adaptive/router.py",
        "src/trading_olivie/adaptive/streaming_router.py",
        "src/trading_olivie/adaptive/refill_guard.py",
        "src/trading_olivie/adaptive/bundle_scorer.py"
      ],
      "benchmark_highlight": "Manifest-$0.10 Exch-AsOf (`olivie/rolling-n6-adaptive-5m`, opt-in adaptive): +5.2571 BTC 2-day Base (+9.7150 Sum4); +11.7299 BTC Base / +23.3020 BTC 1s Sum4 across 26 monthly sessions (`HF2 = +8.8919 BTC`), zero causality violations.",
      "diagram_svg": "./static/book_cards/router.svg",
      "mini_icon_svg": "./static/method_icons/router.svg",
      "diagram_title": "Card 23: Causal 5-Minute Matured-Outcome Huber Router + RefillGuard",
      "diagram_desc": "Online causal two-expert router updating mixture weight w_t every 10s after 30s midpoint returns mature, using delta=2.0 Huber loss improvements with a 5-minute half-life and RefillGuard queue-depletion protection.",
      "plain_english_summary": "During a live session, should a controller trust its **9-topic news-augmented expert** (`bank = drop_banks_credit`) or fall back toward its **pure waiting-line expert** (`market = market_only`) when an unprecedented news regime causes text features to misfire? Updating weights using *future* returns would cheat causality, while updating weights on raw squared errors would let a single 30-basis-point price jump whip the mixture violently. `router` (`olivie/rolling-n6-adaptive-5m`) implements a strictly causal **matured-outcome online router** paired with **`RefillGuard`**: every 10 seconds at UTC grid time `g_j`, it records the current midpoint `m(g_j)` (strictly arrived `recv_ns <= g_j`, quote age `<= 5 s`) and both experts' 30-second predictions. Exactly **30 seconds later** (`t >= g_j + 30 s`), once the true 30-second midpoint return has fully materialized, it scores both predictions with outlier-resistant **Huber loss** (`delta = 2.0 bp`), smooths the relative advantage with a **5-minute (`300 s`) half-life**, and maps it through a bounded sigmoid `w_t in [0.10, 0.95]` anchored at a `0.75` prior.",
      "real_world_analogy": "Picture a **city navigation app comparing two ETA engines** (one reading social-media accident reports, one reading road loop sensors) alongside a **smart parking-garage counter (`RefillGuard`)**. You only grade an ETA prediction *after* cars that entered the segment 30 seconds ago actually exit it; you cap freak stalled-truck outliers so one car doesn't flip the whole city's routing; and `RefillGuard` remembers which parking stalls your own cars just took until sensors confirm a spot emptied again.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Bank-Filtered News Expert Stream (`s_bank`)",
          "role": "Evaluates the pre-cutoff 9-topic `drop_banks_credit` N6 ensemble (with `banks_credit` zeroed before Lorentz normalization) to emit calibrated buy/sell touch edges and signed 30 s prediction `s_bank(g_j)`."
        },
        {
          "step": 2,
          "block": "Pure-Queue Market Expert Stream (`s_mkt`)",
          "role": "Evaluates the pre-cutoff `market_only` pure waiting-line ensemble (zero news sensitivity) on the exact same queue events to emit `s_mkt(g_j)`."
        },
        {
          "step": 3,
          "block": "10 s UTC Grid & 30 s Matured-Return Ring Buffer",
          "role": "Logs `(g_j, m(g_j), s_bank(g_j), s_mkt(g_j))` on a 10 s UTC grid using quotes with `recv_ns <= g_j` and freshness `<= 5 s`; unlocks entry `j` strictly when current clock `t >= g_j + 30 s` so `r_j = 10^4 * ln(m(g_j+30s)/m(g_j))` is completely realized in the past."
        },
        {
          "step": 4,
          "block": "Huber Improvement (`delta = 2 bp`) & 5-Minute EWMA Sigmoid Mixer",
          "role": "Computes clipped Huber loss advantage `Delta_j = clip(H_2(r_j - s_mkt) - H_2(r_j - s_bank), -2, +2)`, updates a 300 s half-life EWMA `E_t`, and sets `w_t = clip(sigmoid(ln 3 + 4 E_t), 0.10, 0.95)` (`w_0 = 0.75`) to blend `edge_mix = w_t * edge_bank + (1 - w_t) * edge_mkt`."
        },
        {
          "step": 5,
          "block": "RefillGuard & Dual-Queue Bellman Execution",
          "role": "Tracks acknowledged own fills at each `(venue, side, price_tick)` rung and subtracts consumed depth while price and displayed size stay unchanged, capping fresh entries/reversals without ever restricting risk-reducing exits."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "g_j = g_0 + 10j\\,\\mathrm{s},\\quad r_j = 10^4 \\ln\\!\\left(\\frac{m(g_j + 30\\,\\mathrm{s})}{m(g_j)}\\right)",
            "meaning": "10-second UTC evaluation grid timestamp and realized 30-second log-midpoint return in basis points (`1 bp = 1e-4`), evaluated strictly at $t \\ge g_j + 30\\,\\mathrm{s}$."
          },
          {
            "symbol": "s_j^{\\mathrm{bank}}, s_j^{\\mathrm{mkt}} \\in \\mathbb{R}",
            "meaning": "Signed 30-second touch forecasts $0.5(e_{\\mathrm{buy},30\\mathrm{s}} - e_{\\mathrm{sell},30\\mathrm{s}})$ extracted from `edge[:, :, 0, 0]` at grid time $g_j$ for the bank-filtered news expert and pure-queue market expert."
          },
          {
            "symbol": "H_\\delta(e),\\quad \\delta = 2.0\\,\\mathrm{bp}",
            "meaning": "Piecewise quadratic-linear Huber loss with `2.0 bp` transition threshold, bounding outlier gradient slope to $\\pm\\delta$."
          },
          {
            "symbol": "E_j \\in [-2, +2],\\; \\alpha_j \\in (0, 1),\\; j(t) = \\max\\{j : g_j + 30\\,\\mathrm{s} \\le t\\}",
            "meaning": "5-minute (`300 s` half-life) EWMA of clipped Huber improvement, step decay factor $\\alpha_j$, and causal index $j(t)$ of the latest fully matured `30 s` grid interval."
          },
          {
            "symbol": "w_t \\in [0.10, 0.95],\\quad \\mathbf{e}_t^{\\mathrm{bank}}, \\mathbf{e}_t^{\\mathrm{mkt}}, \\mathbf{e}_t^{\\mathrm{mix}}",
            "meaning": "Causal weight on the bank-filtered news expert ($w_0 = \\sigma(\\ln 3) = 0.75$ at session start) and multi-horizon calibrated edge vectors of bank, pure-queue, and blended streams."
          },
          {
            "symbol": "Q_{\\mathrm{eff}}(v, p_r),\\; K,\\; p_r,\\; \\mathrm{step\\_usd}",
            "meaning": "RefillGuard remaining depth at venue $v$ and price rung $p_r$ ($r \\in \\{1,\\dots,K\\}$) after subtracting our own acknowledged fills, divided by notional rung size `step_usd` ($100k)."
          }
        ],
        "equations": [
          {
            "label": "Outlier-Resistant Huber Loss (delta = 2.0 bp) & Clipped Expert Advantage",
            "latex": "H_\\delta(e) = \\frac{1}{2}e^2\\,\\mathbb{I}[|e| \\le \\delta] + \\delta\\bigl(|e| - \\tfrac{1}{2}\\delta\\bigr)\\,\\mathbb{I}[|e| > \\delta], \\qquad \\Delta_j = \\operatorname{clip}\\bigl(H_2(r_j - s_j^{\\mathrm{mkt}}) - H_2(r_j - s_j^{\\mathrm{bank}}),\\; -2.0,\\; +2.0\\bigr)",
            "explanation": "Positive $\\Delta_j$ means the bank-filtered news expert incurred smaller `30 s` prediction error than the pure-queue expert on matured grid point $g_j$; Huber linearization above `2 bp` plus $[-2, +2]$ clipping prevents single-headline jumps from dominating."
          },
          {
            "label": "Causal 5-Minute Half-Life EWMA & Prior-Anchored Sigmoid Weight",
            "latex": "\\alpha_j = 1 - \\exp\\!\\left(-\\frac{\\ln 2 \\cdot (g_j - g_{j-1})}{300\\,\\mathrm{s}}\\right), \\quad E_j = E_{j-1} + \\alpha_j(\\Delta_j - E_{j-1}), \\quad w_t = \\operatorname{clip}\\!\\left(\\frac{1}{1 + \\exp(-\\ln 3 - 4.0\\,E_{j(t)})},\\; 0.10,\\; 0.95\\right)",
            "explanation": "Where $j(t) = \\max\\{j : g_j + 30\\,\\mathrm{s} \\le t\\}$ indexes ONLY fully matured `30 s` intervals! At $t < g_0 + 30\\,\\mathrm{s}$, $E = 0$ gives $\\sigma(\\ln 3) = 1 / (1 + e^{-\\ln 3}) = 3/4 = 0.75$; sustained outperformance pushes $w_t$ up to `0.95`, while sustained news misfires pull $w_t$ down toward `0.10`."
          },
          {
            "label": "Convex Touch-Edge Blending & Asymmetric RefillGuard Cap",
            "latex": "\\mathbf{e}_t^{\\mathrm{mix}} = \\mathbf{e}_t^{\\mathrm{bank}} + (1 - w_t)\\bigl(\\mathbf{e}_t^{\\mathrm{mkt}} - \\mathbf{e}_t^{\\mathrm{bank}}\\bigr), \\qquad |\\Delta q_{\\mathrm{entry}}| \\le \\Big\\lfloor \\frac{\\sum_{r=1}^{K} Q_{\\mathrm{eff}}(v, p_r)}{\\text{step\\_usd}} \\Big\\rfloor",
            "explanation": "Blended edges feed the dual-queue controller, while `RefillGuard` caps fresh risk-increasing entries/reversals to remaining unconsumed displayed depth $Q_{\\mathrm{eff}}$, resetting `Q_own_consumed = 0` as soon as price rung $p_r$ moves or displayed size refreshes."
          }
        ]
      },
      "algorithm_steps": [
        "**Initialize Router State at Session Open:** Set `E = 0.0`, `w_t = 0.75` (`logit_prior = ln(3)`), empty pending ring buffer, and clear `RefillGuard` per-venue level ledgers.",
        "**Record 10 s Grid Snapshots:** Whenever a quote arrives advancing past a `10 s` UTC grid mark `g_j` with `recv_ns <= g_j` and quote age `<= 5 s`, append `(g_j, mid_px, s_bank, s_mkt)` to the pending FIFO queue.",
        "**Mature 30 s Outcomes Causally:** At current receive clock `t`, pop every pending grid entry with `g_j + 30 s <= t`; if a fresh midpoint at `g_j + 30 s` (`age <= 5 s`) exists, compute `r_j`, Huber advantage `Delta_j`, 300 s EWMA `E`, and updated weight `w_t in [0.10, 0.95]`.",
        "**Blend Expert Edges:** Form `edge_mix = w_t * edge_bank + (1 - w_t) * edge_mkt` across all horizons and both venues without re-running neural trunks.",
        "**Enforce Asymmetric RefillGuard:** Update `RefillGuard` with acknowledged own fills (`ack_ns <= t`); subtract consumed quantity on unchanged `(side, price_tick, disp_size)` rungs when sizing new entries, while leaving risk-reducing closes unrestricted."
      ],
      "reimplementation_pseudocode": "from collections import deque\nimport math\nimport numpy as np\n\ndef huber_loss(err: float, delta: float = 2.0) -> float:\n    a = abs(err)\n    return 0.5 * a * a if a <= delta else delta * (a - 0.5 * delta)\n\nclass CausalFiveMinHuberRouter:\n    def __init__(self, half_life_s: float = 300.0, slope: float = 4.0) -> None:\n        self.half_life_s = half_life_s\n        self.slope = slope\n        self.prior_logit = math.log(3.0)  # sigmoid(ln 3) = 0.75 initial weight\n        self.ewma = 0.0\n        self.weight = 0.75\n        self.last_matured_g: float | None = None\n        self.pending: deque[tuple[float, float, float, float]] = deque()\n\n    def push_grid_10s(self, g_s: float, mid_px: float, quote_age_s: float,\n                      s_bank_bp: float, s_mkt_bp: float) -> None:\n        if mid_px > 0.0 and quote_age_s <= 5.0:\n            self.pending.append((g_s, mid_px, s_bank_bp, s_mkt_bp))\n\n    def step_matured(self, now_s: float, mid_now: float, quote_age_s: float) -> float:\n        while self.pending and self.pending[0][0] + 30.0 <= now_s:\n            g_j, mid_0, s_bank, s_mkt = self.pending.popleft()\n            if mid_now <= 0.0 or quote_age_s > 5.0 or (now_s - (g_j + 30.0)) > 5.0:\n                continue  # Stale quote gap: skip cleanly rather than interpolating!\n            r_bp = 1e4 * math.log(mid_now / mid_0)\n            imp = huber_loss(r_bp - s_mkt, 2.0) - huber_loss(r_bp - s_bank, 2.0)\n            imp_clipped = max(-2.0, min(2.0, imp))\n            dt = 10.0 if self.last_matured_g is None else max(1.0, g_j - self.last_matured_g)\n            alpha = 1.0 - math.exp(-math.log(2.0) * dt / self.half_life_s)\n            self.ewma += alpha * (imp_clipped - self.ewma)\n            self.last_matured_g = g_j\n            logit = max(-20.0, min(20.0, self.prior_logit + self.slope * self.ewma))\n            self.weight = max(0.10, min(0.95, 1.0 / (1.0 + math.exp(-logit))))\n        return self.weight",
      "pros": [
        "Enforces strict physical causality (`t >= g_j + 30 s` and `ack_ns <= t` on fills) with zero future interpolation and skips stale quote gaps (`> 5 s`) cleanly.",
        "Huber loss (`delta = 2.0 bp`) plus `[-2, +2]` clipping prevents isolated macro jumps from causing wild routing oscillations.",
        "`RefillGuard` eliminates phantom repeated trading against one's own already-consumed resting queue rungs on slow feed refreshes without ever blocking emergency exits.",
        "Strong high-fee resilience on Manifest-`$0.10` Exch-AsOf (`+11.7299 BTC` Base, `+23.3020 BTC` Sum4, `HF2 = +8.8919 BTC`)."
      ],
      "cons": [
        "Intraday online weight adaptation (`w_t` varying during the session) places it in the opt-in adaptive category rather than frozen-weight benchmarks; also relies on pre-cutoff multi-day N6 archives.",
        "On the 26-session monthly panel, its incremental gain over the static `router-bank` parent (`+23.3020` vs `+23.1844 BTC` Sum4; `+0.0801 BTC` Base delta) did **not** clear the pre-registered monthly block-bootstrap 95% lower bound (`> 0`), so `router-bank` remains the frozen reference.",
        "Evaluates two full N6 expert bundles in parallel (`~92.9 ms` in unbatched Python wrappers unless compiled to ONNX/C++20)."
      ],
      "conclusion": "`router` provides a textbook blueprint for leak-free online expert mixing — wait the full forecast horizon before grading predictions, bound outlier influence with Huber loss, and guard unreplenished queue rungs — while transparently reporting that static pre-norm topic filtering (`router-bank`) already captures almost all of the edge.",
      "student_qa": [
        {
          "question": "Why must the router wait 30 seconds (`t >= g_j + 30 s`) instead of updating `w_t` every second using 1-second returns?",
          "answer": "Because the two experts differ primarily on **30-second text-driven drift** (`s_30s`), not 1-second queue bounce! Grading a 30-second forecast on 1-second noise rewards whichever model happened to agree with micro-bounce, whereas grading a 30-second return before `g_j + 30 s` would peek into the future. Waiting `30 s` grades the exact horizon being mixed."
        },
        {
          "question": "Why skip a grid point completely when `quote_age_s > 5.0 s` instead of linearly interpolating `mid_px` between surrounding timestamps?",
          "answer": "Linear interpolation between `t_before < g_j + 30 s` and `t_after > g_j + 30 s` uses `t_after` (a future price!) if evaluated early, and fabricates artificial smooth prices during exchange feed outages. Skipping stale intervals (`> 5 s`) keeps every update anchored to real, already-received quotes."
        },
        {
          "question": "Why does `RefillGuard` reset `Q_own_consumed = 0` only when BOTH `ack_ns <= t` AND the displayed `(price_tick, disp_size)` changes?",
          "answer": "When our order fills against a resting offer at `$65,000.10`, our execution acknowledgement (`ack_ns`) can arrive milliseconds *before* the public market-data stream publishes the updated queue depth! Subtracting our acknowledged fill while `(price_tick, disp_size)` looks identical prevents firing a duplicate order at liquidity we already ate; once the public feed updates that rung, the market snapshot already reflects reality so our local deduction resets."
        },
        {
          "question": "Why does `prior_logit = ln(3)` initialize the router at $w_0 = 0.75$ instead of `0.50`, and in `adaptive/router.py` (`signed_touch`), why does the router extract `0.5 * (buy_touch - sell_touch)` from `edge[:, :, 0, 0]` rather than scoring all 6 limit-price rungs?",
          "answer": "First, on pre-cutoff selection sessions, the 9-topic `drop_banks_credit` expert strictly outperforms `market_only` in normal conditions, so setting `prior_logit = ln(3)` starts at $\\sigma(\\ln 3) = 3 / (3 + 1) = 0.75$ — preserving 75% of the stronger news prior during the opening minutes while still allowing rapid decay to `0.10` if news misfires. Second, `scores['edge']` has 4D shape `(N, 2 sides, L latency slots, P limit-price rungs)`: slice `edge[:, :, 0, 0]` isolates zero-delay **best-quote touch** (`buy_touch` $\\approx +r_{30\\mathrm{s}} - \\text{half\\_spread}$, `sell_touch` $\\approx -r_{30\\mathrm{s}} - \\text{half\\_spread}$). Forming `0.5 * (buy_touch - sell_touch)` cancels the symmetric `-half_spread` arrival cost identically to isolate pure 30-second midpoint drift $r_{30\\mathrm{s}}$, whereas deeper limit rungs ($p > 0$) mix nonlinear fill-probability and rung-offset effects that cannot be compared apples-to-apples against realized midpoint log-return $r_j = 10^4 \\ln(m(g_j+30\\mathrm{s})/m(g_j))$."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "router-bank",
      "card_number": 24,
      "part_number": 2,
      "title": "Frozen Bank-Filtered N6 Study Reference (w_t = 1.0 Anchor)",
      "readme_name": "olivie/rolling-n6-bank-parent (Frozen Study Reference)",
      "family_number": 4,
      "family_id": "family_4",
      "family_label": "Family 4 · Multi-Day 10-Domain Topic Fusion, Bellman DP & 5-Minute Router",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Frozen pre-cutoff N6 archive (`<= 2023-01-30`, zero intraday adaptation; not 1-day eligible)",
      "compute_profile": "Single frozen N6 bank-filtered bundle (`w_t = 1.0` constant) + O(1) RefillGuard & Dual-Queue Bellman QVI",
      "source_files": [
        "src/trading_olivie/adaptive/router.py",
        "src/trading_olivie/adaptive/bundle_scorer.py",
        "src/trading_olivie/adaptive/refill_guard.py",
        "src/trading_olivie/processors/news_domains.py"
      ],
      "benchmark_highlight": "Frozen study reference on Manifest-$0.10 Exch-AsOf (pre-cutoff <= 2023-01-30 fit, zero intraday drift): +5.2148 BTC 2-day Base (+9.7705 Sum4); +11.6498 BTC Base / +23.1844 BTC 1s Sum4 across 26 monthly sessions.",
      "diagram_svg": "./static/book_cards/router-bank.svg",
      "mini_icon_svg": "./static/method_icons/router-bank.svg",
      "diagram_title": "Card 24: Frozen Bank-Filtered N6 Study Reference (w_t = 1.0 Anchor)",
      "diagram_desc": "Non-adapting study reference locking router weight w_t = 1.0 on the bank-filtered 9-topic N6 ensemble with identical RefillGuard and Bellman QVI execution.",
      "plain_english_summary": "In early 2023, regional-bank credit headlines arrived in intense, idiosyncratic bursts whose relationship to crypto waiting lines did not repeat stationarily across 2024–2026. What happens if we simply mute the single `banks_credit` topic domain upfront (keeping the other 9 news domains active), pin the SHA-256-hashed pre-cutoff N6 ensemble weights, and hold the router dial completely fixed at `w_t = 1.0` (`routing_mode = 'identity'`) from `00:00 UTC` to `24:00 UTC`? That exact configuration is `router-bank` (`olivie/rolling-n6-bank-parent`). Running through the identical `RefillGuard` and dual-queue Bellman QVI controller as Card 23, `router-bank` achieves `+23.1844 BTC` 26-session Sum4 (`+11.6498 BTC` Base) with **zero intraday parameter drift** — proving that domain-level pre-norm masking (`drop_banks_credit`) + `RefillGuard` accounts for over 99% of the adaptive router's cumulative score, and serving as the honest frozen benchmark reference when the 5-minute router's bootstrap confidence interval straddles zero.",
      "real_world_analogy": "Think of an **audio engineer muting one buzzing stage microphone (`banks_credit`) before the concert starts** and locking the master mixing board behind glass (`w_t = 1.0`). When a live AI auto-mixer (`router`) beats the locked board by only a tiny fraction of a decibel within measurement noise, good engineering keeps the simple, reproducible locked board as the standard reference.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "9 Kept Topic Domains (`active = 1`)",
          "role": "Retains `newspapers_press`, `central_banks`, `politics_regulation`, `geopolitics`, `financial_crisis`, `nature_energy_crisis`, `technology_updates`, `top_companies`, and `crypto_ecosystem`."
        },
        {
          "step": 2,
          "block": "Hard Pre-Norm Exclusion of `banks_credit` (`mask = 0`)",
          "role": "Zeros all channels belonging to domain `2` (`banks_credit`: 4 odd + 6 even channels) strictly before `LorentzSoftSphereNorm` so regional-bank headline bursts exert exact zero sensitivity."
        },
        {
          "step": 3,
          "block": "SHA-256 Pinned N6 Bank-Parent Bundle",
          "role": "Scores the 6-member pre-cutoff N6 archive across both venues (`[N, 2 venues, 2 actions, 6 horizons]`) without needing to run the second `market_only` ensemble."
        },
        {
          "step": 4,
          "block": "Identity Router (`w_t = 1.0` Constant) & RefillGuard",
          "role": "Locks `w_t = 1.00` identically at every timestamp (zero online state mutation in forecasts) while enforcing `RefillGuard` own-fill queue depletion tracking."
        },
        {
          "step": 5,
          "block": "Frozen Study Reference Dual-Queue Execution",
          "role": "Executes through the exact same dual-queue Bellman controller as `router`, providing a clean paired baseline for monthly block-bootstrap hypothesis testing."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathcal{I}_{\\mathrm{bank}} \\subset \\{0,\\dots,95\\},\\; |\\mathcal{I}_{\\mathrm{bank}}| = 10",
            "meaning": "Exact subset of 10 `MM96` channels (4 odd directional + 6 even intensity/novelty) belonging to topic domain `banks_credit`."
          },
          {
            "symbol": "\\mathbf{a}_{\\mathrm{drop\\_bank}} \\in \\{0, 1\\}^{96}",
            "meaning": "Static binary mask setting $a_c = 0$ for $c \\in \\mathcal{I}_{\\mathrm{bank}}$ and $a_c = 1$ for all 86 channels of the remaining 9 domains."
          },
          {
            "symbol": "\\mathbf{E}_t^{\\mathrm{bank}}, \\mathbf{E}_t^{\\mathrm{mkt}} \\in \\mathbb{R}^{2 \\times 2 \\times 6},\\; w_t \\equiv 1.00",
            "meaning": "Calibrated touch-edge arrays (`[2 venues x 2 sides x 6 horizons]`) for bank-filtered and pure-market bundles, with router weight locked at $w_t = 1.00$."
          },
          {
            "symbol": "\\Delta_{\\mathrm{router}, d},\\; \\mathrm{CI}_{0.05}^{\\mathrm{month\\text{-}boot}}(\\Delta_{\\mathrm{Base}})",
            "meaning": "Paired per-session return difference $\\mathrm{PnL}_d(\\mathrm{router}) - \\mathrm{PnL}_d(\\mathrm{router\\text{-}bank})$ and 5th-percentile lower bound under calendar-month block-bootstrap resampling."
          }
        ],
        "equations": [
          {
            "label": "Zero-Sensitivity Pre-Norm Domain Ablation Identity",
            "latex": "\\tilde{\\mathbf{m}}_t^{\\mathrm{drop\\_bank}} = \\frac{\\mathbf{a}_{\\mathrm{drop\\_bank}} \\odot \\mathbf{m}_t}{\\sqrt{1 + \\frac{1}{96}\\lVert \\mathbf{a}_{\\mathrm{drop\\_bank}} \\odot \\mathbf{m}_t \\rVert_2^2}}, \\qquad \\frac{\\partial \\mathbf{E}_t^{\\mathrm{bank}}}{\\partial m_{t,c}} \\equiv \\mathbf{0} \\;\\;\\forall c \\in \\mathcal{I}_{\\mathrm{bank}}",
            "explanation": "Zeroing $\\mathcal{I}_{\\mathrm{bank}}$ prior to Lorentz normalization eliminates both direct linear weights and indirect norm-denominator coupling, making the bundle mathematically invariant to any headline in `banks_credit`."
          },
          {
            "label": "Identity Routing Invariance (`w_t = 1` Frozen Forecast Rule)",
            "latex": "w_t \\equiv 1.00 \\quad \\forall t \\in [t_{\\mathrm{open}}, t_{\\mathrm{close}}], \\qquad \\mathbf{E}_t^{\\mathrm{out}} = 1.00 \\cdot \\mathbf{E}_t^{\\mathrm{bank}} + 0.00 \\cdot \\mathbf{E}_t^{\\mathrm{mkt}} = \\mathbf{E}_t^{\\mathrm{bank}}",
            "explanation": "With $w_t$ fixed at `1.0`, forecast mapping depends solely on frozen pre-cutoff parameters and causal feature history, eliminating path-dependent online weight state."
          },
          {
            "label": "Pre-Registered Monthly Block-Bootstrap Promotion Gate",
            "latex": "\\mathrm{Promote}(\\mathrm{router}) \\iff \\bigl(\\overline{\\Delta}_{\\mathrm{Base}} > 0\\bigr) \\;\\land\\; \\bigl(\\overline{\\Delta}_{\\mathrm{HF2}} \\ge 0\\bigr) \\;\\land\\; \\bigl(\\mathrm{CI}_{0.05}^{\\mathrm{month\\text{-}boot}}(\\Delta_{\\mathrm{Base}}) > 0\\bigr)",
            "explanation": "Although router achieved positive sample means (+0.0801 BTC Base, +0.1176 BTC Sum4), its 5th-percentile monthly block-bootstrap bound fell below zero, triggering disciplined retention of router-bank as the frozen study reference."
          }
        ]
      },
      "algorithm_steps": [
        "**Verify Bundle Manifest SHA-256:** Hash the frozen `drop_banks_credit` checkpoint files (`safetensors` + calibrator JSON) before session start and refuse execution on any mismatch.",
        "**Apply Static `drop_banks_credit` Mask:** Set the 10 `banks_credit` channels of `MM96` to `0.0` prior to `LorentzSoftSphereNorm`, leaving the 86 channels of the other 9 domains untouched.",
        "**Evaluate Single N6 Ensemble:** Run only the `bank` N6 bundle (skipping the redundant `market_only` bundle since `1 - w_t = 0.0`, halving model inference cost vs `router`).",
        "**Track Own Fills in `RefillGuard`:** Deduct acknowledged own fills from unchanged `(venue, side, price_tick, disp_size)` rungs before sizing risk-increasing orders.",
        "**Dispatch Dual-Queue Bellman Orders:** Execute discrete `$100k` rungs across `BitMEX` and `Deribit` with `w_t = 1.0` locked throughout the 24-hour session."
      ],
      "reimplementation_pseudocode": "import hashlib\nfrom pathlib import Path\nimport numpy as np\n\nBANKS_CREDIT_ODD_IDX  = np.array([8, 9, 10, 11], dtype=int)          # 4 odd channels in MM36\nBANKS_CREDIT_EVEN_IDX = np.array([12, 13, 14, 15, 16, 17], dtype=int) # 6 even channels in MM60\n\ndef make_drop_banks_credit_masks() -> tuple[np.ndarray, np.ndarray]:\n    mask_odd = np.ones(36, dtype=np.float32)\n    mask_even = np.ones(60, dtype=np.float32)\n    mask_odd[BANKS_CREDIT_ODD_IDX] = 0.0\n    mask_even[BANKS_CREDIT_EVEN_IDX] = 0.0\n    return mask_odd, mask_even\n\nclass RefillGuardLevelTracker:\n    def __init__(self) -> None:\n        # Key: (venue_id, side_sign) -> dict[price_tick: (last_disp_sz, consumed_sz)]\n        self.state: dict[tuple[int, int], dict[int, tuple[float, float]]] = {}\n\n    def record_acked_fill(self, venue: int, side: int, tick: int, disp_sz: float, fill_sz: float) -> None:\n        book = self.state.setdefault((venue, side), {})\n        prev_disp, prev_cons = book.get(tick, (disp_sz, 0.0))\n        if abs(disp_sz - prev_disp) > 1e-6:\n            prev_cons = 0.0\n        book[tick] = (disp_sz, prev_cons + fill_sz)\n\n    def effective_ladder_sizes(self, venue: int, side: int,\n                               ticks: np.ndarray, disp_sizes: np.ndarray,\n                               is_risk_reducing_exit: bool) -> np.ndarray:\n        if is_risk_reducing_exit:\n            return disp_sizes.copy()  # Never block or throttle risk-reducing closes!\n        book = self.state.get((venue, side), {})\n        eff = disp_sizes.copy()\n        for i, (tk, dsz) in enumerate(zip(ticks.tolist(), disp_sizes.tolist())):\n            if tk in book:\n                prev_disp, cons = book[tk]\n                if abs(dsz - prev_disp) <= 1e-6:\n                    eff[i] = max(0.0, dsz - cons)\n                else:\n                    del book[tk]  # Feed refreshed this rung: clear local deduction\n        return eff",
      "pros": [
        "Zero intraday weight drift (`w_t = 1.0` constant): every timestamp's forecast is a pure deterministic function of frozen pre-cutoff weights and causal input history.",
        "Halves neural ensemble compute relative to `router` by evaluating one N6 bundle instead of two, while capturing `+23.1844 BTC` vs `+23.3020 BTC` 26-session Sum4 (and edging `router` slightly on the 2-day Sum4 `+9.7705` vs `+9.7150`).",
        "Demonstrates rigorous statistical discipline: kept as the frozen study reference when the online router failed to clear the pre-registered monthly block-bootstrap 95% lower bound."
      ],
      "cons": [
        "Relies on multi-day pre-cutoff training (`<= 2023-01-30`), so it is not eligible for single-day (`2023-01-30`-only) comparisons.",
        "Excluding `banks_credit` is a pre-cutoff domain design choice; if a future systemic banking shock dominates all markets, those specific 10 channels remain muted (though `financial_crisis` and `central_banks` remain active).",
        "Cannot dynamically downweight the remaining 9 news topics if an upstream text feed corrupts mid-session."
      ],
      "conclusion": "`router-bank` proves that clean domain hygiene (`drop_banks_credit` before normalization) plus `RefillGuard` delivers strong, drift-free multi-year performance without requiring online intraday weight adaptation.",
      "student_qa": [
        {
          "question": "If `banks_credit` is muted, what happens during a broad banking crisis that spills over into interest rates and equity indices?",
          "answer": "Only narrow regional-bank credit headlines (`domain 2`) are zeroed; systemic contagion headlines still route into `financial_crisis` (`domain 5`), emergency rate actions route into `central_banks` (`domain 1`), and yield/equity reactions appear in `cross_asset_macro` and waiting-line flow directly."
        },
        {
          "question": "Why use a **monthly block bootstrap** instead of an ordinary independent-day t-test when comparing `router` vs `router-bank`?",
          "answer": "Sessions within the same calendar month share volatility levels, price grid regimes (`$0.50` vs `$0.10`), and macro news cycles, creating positive serial correlation across neighboring days. Resampling whole monthly blocks preserves within-month dependence so confidence intervals aren't artificially narrow."
        },
        {
          "question": "Why does `effective_ladder_sizes` bypass `RefillGuard` whenever `is_risk_reducing_exit=True`?",
          "answer": "If you hold a `$600k` position and the market turns dangerous, refusing to send an exit order because top-of-queue size looks depleted would leave you stranded in full inventory risk; an exit order is allowed to walk deeper rungs if needed to flatten exposure."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "mood-hjb",
      "card_number": 25,
      "part_number": 2,
      "title": "MoodTrajectoryHJB: Multi-Horizon Regime Fan & Free-Boundary Control",
      "readme_name": "v2.2 MoodTrajectoryHJB (DV, Audited)",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5A · Regime Trajectory HJB, Distributional / Recourse RL & C++20 Runtime",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Multi-day pre-cutoff fit (`<= 2023-01-30`, audited across `v1+T-2` and PIT `v2/N6` lineages; not 1-day eligible)",
      "compute_profile": "O(1) analytical free-boundary HJB controller (~12 us/wake) atop Market Mood v2 (`fore8` + conformal) & dual-queue forecasts",
      "source_files": [
        "src/trading_olivie/controllers/mood_trajectory_hjb.py",
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/controllers/dp_bellman.py"
      ],
      "benchmark_highlight": "Audited Family 5 controller (pre-cutoff <= 2023-01-30 fit, not 1-day eligible): +46.1080 BTC Vault-1 D12 Sum4; +18.0638 BTC Base / +30.5912 BTC 1s Sum4 (+28.3168 3s) on 26-session `v1+T-2` lineage.",
      "diagram_svg": "./static/book_cards/mood-hjb.svg",
      "mini_icon_svg": "./static/method_icons/mood-hjb.svg",
      "diagram_title": "Card 25: MoodTrajectoryHJB: Multi-Horizon Regime Fan & Free-Boundary Control",
      "diagram_desc": "Thermostat-style free-boundary HJB controller that widens entry hurdles ahead of predicted toxic chop, grants skill-confirmed burst relief, nudges toward Bellman aim trajectories, and never blocks exits.",
      "plain_english_summary": "A standard switching-cost Bellman controller treats its 'no-action comfort band' `[L, U]` as static given instantaneous volatility — meaning it reacts **too late** when toxic choppy flow is about to erupt over the next 30–60 seconds, and hesitates **too long** when a clean, skill-confirmed directional burst begins. `mood-hjb` (`MoodTrajectoryHJBController`) solves the continuous-time **Hamilton-Jacobi-Bellman (HJB) free-boundary problem** (dynamic programming where paying a per-unit switching fee carves out a movable no-trade band `[L(q_t, s_t), U(q_t, s_t)]` around current inventory) driven by multi-horizon regime forecasts (`30 s, 60 s, 180 s`) and calibrated conformal uncertainty bounds from Card 26 (`Market Mood v2`). It combines **four orthogonal switches** — a skill-confirmed burst relief gate, a fee-decoupled conformal toxicity & quiet fee-trap shield applied *strictly to entries*, a smooth Garleanu-Pedersen aim-trajectory nudge, and 1.05-second patient timeout slicing.",
      "real_world_analogy": "Think of a **smart home thermostat connected to a 30-minute local weather radar**. Normally it keeps room temperature inside a `[20.0 C, 21.5 C]` deadband so the compressor doesn't wear out. When radar confirms a fast cold front (`skill-confirmed burst`), it pre-engages `0.3 C` earlier; when erratic window-draft noise is detected (`conformal toxicity` or `quiet fee-trap`), it widens the entry deadband by up to `2.2 C` so the heater stops short-cycling — while leaving the emergency over-temperature vent (`risk-reducing exit`) completely unrestricted!",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Upstream Forecast Edges & Sign-Even MOOD36 Stream",
          "role": "Receives calibrated multi-horizon touch edges across Queue A and Queue B together with 36 sign-even friction, lead-lag area, chop, and realized-skill channels."
        },
        {
          "step": 2,
          "block": "4-State SJS Filter (`state12`)",
          "role": "Infers current filtered probabilities over `{quiet, trend, burst, toxic}` plus online causal forecast skill (`skill_fast`, `skill_slow`)."
        },
        {
          "step": 3,
          "block": "Multi-Horizon ResidualPersistence TCN & Conformal Bounds (`fore8`)",
          "role": "Predicts forward `30 s / 60 s / 180 s` regime trajectories (`p_quiet_60s`, `p_burst_30s`, `p_toxic_30s`, `exec_surplus_bp`) plus Mondrian conformal lower/upper bounds (`burst_lower`, `toxic_upper`, `conformal_width_bp`)."
        },
        {
          "step": 4,
          "block": "Deforming HJB Comfort Band (4 Orthogonal Switches)",
          "role": "Applies (1) Skill-Confirmed Burst Gate (`<= 0.30 bp` entry relief + `25%` longer hold), (2) Fee-Decoupled Entry-Only Toxicity/Quiet Shield (`<= 2.20 bp`), (3) Bellman Aim Distiller nudge (`0.08 bp`), and (4) `1.05 s` patient timeout slicing."
        },
        {
          "step": 5,
          "block": "Zero-Chattering Dual-Queue Control",
          "role": "Executes discrete `$100k` rungs on Queue A and Queue B whenever predicted advantage crosses the deformed free boundary `[L(q_t, s_t), U(q_t, s_t)]`, flattening by `23:50 UTC`."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "p_{\\mathrm{burst}}^{\\mathrm{LCB}},\\, p_{\\mathrm{toxic}}^{\\mathrm{UCB}},\\, p_{\\mathrm{quiet,60s}} \\in [0, 1],\\; S_{\\mathrm{surplus}} \\in \\mathbb{R}",
            "meaning": "Mondrian conformal lower bound on 30 s burst probability, upper bound on 30 s toxic-flow probability, 60 s quiet-chop probability, and predicted net execution surplus (in bp)."
          },
          {
            "symbol": "w_{\\mathrm{conf}}(t) \\ge 0,\\; s_{\\mathrm{fast}}(t) \\in [-1, +1]",
            "meaning": "Conformal prediction interval width (in basis points) measuring epistemic regime uncertainty, and trailing causal forecast skill correlation."
          },
          {
            "symbol": "m_{\\mathrm{scen}} \\in \\{0.25,\\; 1.60,\\; 1.35,\\; 2.16\\}",
            "meaning": "Fee-decoupled scenario multiplier: light 0.25x in low-fee Base, up to 1.60 * 1.35 = 2.16x under 50 ms + high-fee Combined Stress."
          },
          {
            "symbol": "\\theta_{\\mathrm{QVI}}(q \\to q'),\\; q_{\\mathrm{aim}}(t) \\in [-10, +10],\\; \\beta_{\\mathrm{aim}} = 0.08\\,\\mathrm{bp}",
            "meaning": "Baseline switching-cost Bellman hurdle, smooth multi-horizon Garleanu-Pedersen aim inventory target, and gentle per-rung aim-nudge coefficient."
          },
          {
            "symbol": "\\Delta\\theta_{\\mathrm{shield}}(t) \\in [0,\\, 2.20]\\,\\mathrm{bp},\\; \\Delta\\theta_{\\mathrm{burst}}(t) \\in [0,\\, 0.30]\\,\\mathrm{bp}",
            "meaning": "Asymmetric entry-only hurdle widening under toxicity/quiet chop and skill-confirmed entry relief during clean bursts."
          }
        ],
        "equations": [
          {
            "label": "Switch 1 — Skill-Confirmed Burst Gate (Entry Relief & Hold Extension)",
            "latex": "\\Delta\\theta_{\\mathrm{burst}}(t) = \\mathbb{I}\\bigl[p_{\\mathrm{burst}}^{\\mathrm{LCB}}(t) > 0.35 \\;\\land\\; s_{\\mathrm{fast}}(t) \\ge -0.05\\bigr]\\,\\min\\!\\bigl(0.30,\\, 0.65\\,(p_{\\mathrm{burst}}^{\\mathrm{LCB}}(t) - 0.35)\\bigr)",
            "explanation": "Notice the double lock: high burst probability alone is NEVER enough to lower hurdles (because an uncalibrated model during a crash also sees 'bursts'!). Relief activates only when conformal burst lower bound clears `0.35` AND recent realized forecast skill $s_{\\mathrm{fast}} \\ge -0.05$ confirms our upstream model is currently reading the direction accurately."
          },
          {
            "label": "Switch 2 — Fee-Decoupled Conformal Toxicity & Quiet Fee-Trap Entry Shield",
            "latex": "\\Delta\\theta_{\\mathrm{shield}}(t) = \\operatorname{clip}\\!\\Bigl(m_{\\mathrm{scen}}\\bigl[\\, 1.15\\,(p_{\\mathrm{toxic}}^{\\mathrm{UCB}} - 0.40)_+ + 0.65\\,(p_{\\mathrm{quiet,60s}} - 0.55)_+ + 0.22\\,(w_{\\mathrm{conf}} - 2.40)_+ + 0.35\\,(-S_{\\mathrm{surplus}})_+ \\,\\bigr],\\; 0,\\; 2.20\\Bigr)",
            "explanation": "Widens the no-action deadband strictly on risk-increasing entries/reversals when upper-bound toxicity $> 0.40$, dead-flat quiet chop $> 0.55$ (where spread + fees eat small edges), conformal uncertainty $> 2.40\\,\\mathrm{bp}$, or predicted execution surplus $S_{\\mathrm{surplus}} < 0$. Scaling by $m_{\\mathrm{scen}} = 0.25$ in Base avoids starving low-fee volume while strongly shielding high-fee stress."
          },
          {
            "label": "Switch 3 — Asymmetric Deformed HJB Free-Boundary Action Rule",
            "latex": "\\theta_{\\mathrm{eff}}(q \\to q',\\, t) = \\theta_{\\mathrm{QVI}}(q \\to q') + \\mathbb{I}\\bigl[|q'| > |q| \\;\\lor\\; q'\\cdot q < 0\\bigr]\\bigl(\\Delta\\theta_{\\mathrm{shield}}(t) - \\Delta\\theta_{\\mathrm{burst}}(t)\\bigr) - \\beta_{\\mathrm{aim}}\\,\\operatorname{sign}(q' - q)\\,(q_{\\mathrm{aim}}(t) - q)",
            "explanation": "Indicator $\\mathbb{I}[|q'| > |q| \\lor q' q < 0]$ enforces strict exit freedom: risk-reducing moves ($|q'| < |q|$ with same sign) pay ZERO toxicity shield! Meanwhile $\\beta_{\\mathrm{aim}} = 0.08\\,\\mathrm{bp}$ gently nudges borderline transitions toward the smooth multi-horizon aim inventory $q_{\\mathrm{aim}}(t)$."
          }
        ]
      },
      "algorithm_steps": [
        "**Query Market Mood v2 (`state12` + `fore8` + Conformal):** Obtain filtered regime probabilities, online skill `s_fast`, 30 s/60 s/180 s forecasted regime probabilities, predicted execution surplus, and Mondrian conformal bounds.",
        "**Evaluate Skill-Confirmed Burst Relief:** If `p_burst_lcb > 0.35` and `s_fast >= -0.05`, compute entry relief `Delta_theta_burst <= 0.30 bp` and extend the holding timer by `+25%` (`1.25x`).",
        "**Evaluate Fee-Decoupled Entry Shield:** Compute `Delta_theta_shield in [0, 2.20 bp]` using scenario multiplier `m_scen` (`0.25` Base, `1.60` Fees1, `1.35` Delay, `2.16` Combined) over conformal toxicity upper bound, 60 s quiet probability, negative surplus, and interval width.",
        "**Deform Asymmetric HJB Free Boundaries:** Add `(Delta_theta_shield - Delta_theta_burst)` strictly to risk-increasing candidate jumps (`|q'| > |q|` or sign flip `q' * q < 0`), leaving exits untouched, and apply the `0.08 bp` Garleanu-Pedersen aim nudge.",
        "**Execute Dual-Queue Jump or 1.05 s Patient Slice:** Dispatch discrete `$100k` rungs on Queue A and Queue B if net Bellman value clears `theta_eff`, and drain expired holdings via the `1.05 s` refill-epoch timeout schedule."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef mood_hjb_effective_hurdle_bp(\n    q_cur: int, q_cand: int, base_qvi_hurdle_bp: float,\n    p_burst_lcb: float, p_toxic_ucb: float, p_quiet_60s: float,\n    surplus_bp: float, conf_width_bp: float, skill_fast: float,\n    q_aim: float, scen_mult: float = 0.25, aim_blend_bp: float = 0.08,\n) -> tuple[float, float]:\n    # 1. Switch 1: Skill-confirmed burst gate (relief + 25% hold extension)\n    burst_ok = (p_burst_lcb > 0.35) and (skill_fast >= -0.05)\n    burst_relief = min(0.30, 0.65 * (p_burst_lcb - 0.35)) if burst_ok else 0.0\n    hold_scale = 1.25 if burst_ok else 1.00\n\n    # 2. Switch 2: Fee-decoupled conformal toxicity & quiet fee-trap shield\n    raw_pen = (\n        1.15 * max(0.0, p_toxic_ucb - 0.40)\n        + 0.65 * max(0.0, p_quiet_60s - 0.55)\n        + 0.22 * max(0.0, conf_width_bp - 2.40)\n        + 0.35 * max(0.0, -surplus_bp)\n    )\n    entry_shield = float(np.clip(scen_mult * raw_pen, 0.0, 2.20))\n\n    # 3. Strict exit-freedom indicator: NEVER penalize risk-reducing closes!\n    is_entry_or_flip = (abs(q_cand) > abs(q_cur)) or (q_cand * q_cur < 0)\n    hurdle = base_qvi_hurdle_bp\n    if is_entry_or_flip:\n        hurdle = max(0.20, hurdle + entry_shield - burst_relief)\n\n    # 4. Switch 3: Garleanu-Pedersen aim-trajectory nudge (bounded +-0.24 bp)\n    step_dir = float(np.sign(q_cand - q_cur))\n    aim_nudge = float(np.clip(aim_blend_bp * step_dir * (q_aim - q_cur), -0.24, 0.24))\n    return max(0.15, hurdle - aim_nudge), hold_scale",
      "pros": [
        "Proactively widens entry deadbands *before* predicted 30–60 s toxic or dead-quiet fee traps arrive, lifting 26-session `v1+T-2` Sum4 to `+30.5912 BTC` (`+46.1080 BTC` Vault-1 `D12` Sum4).",
        "Strict exit-freedom invariant (`I[|q'| > |q| or q'*q < 0]`) prevents regime shields from ever trapping the controller inside losing inventory.",
        "Double-locked burst relief (`p_burst_lcb > 0.35` AND `skill_fast >= -0.05`) prevents lowering hurdles during volatile crashes when upstream forecast skill turns negative.",
        "Fee-decoupled `scen_mult` (`0.25` in Base vs `2.16` in Combined Stress) solves the classic dilemma where high-fee protection otherwise chokes low-fee Base volume."
      ],
      "cons": [
        "Trained on multi-day pre-cutoff sessions (`<= 2023-01-30`), so it is outside the single-day (`2023-01-30`) eligibility class.",
        "Depends on accurate upstream `Market Mood v2` calibration; on cross-lineage PIT `v2/N6` bundles without lineage-specific retuning, keeping `patient_timeout_close=True` on default thresholds is essential for parity.",
        "Adds 4 interpretable policy switches whose interaction requires disciplined ablation testing (each switch can be toggled independently in `MoodTrajectoryHJBConfig`)."
      ],
      "conclusion": "`mood-hjb` upgrades reactive Bellman thresholds into a forward-looking, uncertainty-aware thermostat: widen entry hurdles when conformal toxicity or quiet chop threatens, relax slightly only when burst + live skill align, and keep exits unobstructed.",
      "student_qa": [
        {
          "question": "Why does high `p_quiet_60s > 0.55` trigger an entry shield alongside `p_toxic_ucb > 0.40`? Isn't a 'quiet' queue safe?",
          "answer": "A dead-quiet queue is safe if you already sit at `q = 0`, yet it is a **fee trap** if you pay `1.75–5.0 bp` to open a new position! When the midpoint barely moves over the next 60 seconds, even a directionally right forecast moves too few ticks to recover the round-trip crossing fee before the holding timer expires."
        },
        {
          "question": "Why check `skill_fast >= -0.05` before granting `burst_relief`?",
          "answer": "`p_burst` measures whether large directional motion is likely over the next 30 seconds — not whether our directional forecaster knows *which sign* that motion will take! Requiring trailing causal forecast correlation `skill_fast >= -0.05` ensures we only lean into bursts when our directional compass is aligned with reality."
        },
        {
          "question": "How does `q_aim` relate to classic Garleanu-Pedersen (2013) dynamic portfolio theory?",
          "answer": "Under quadratic holding and trading costs, Garleanu & Pedersen showed the optimal policy moves partially toward an exponentially decayed 'aim' average of future frictionless targets rather than chasing the 1-second target myopically. In discrete `$100k` rungs with fixed `L1` crossing fees, `mood-hjb` combines exact `L1` free-boundary deadbands `[L, U]` with a gentle `0.08 bp` aim nudge so multi-horizon persistence informs tie-breaking jumps."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "market-mood",
      "card_number": 26,
      "part_number": 2,
      "title": "Market Mood v2 Pillar: Jump-Penalized Filter & Residual-Persistence TCN",
      "readme_name": "Market Mood v2 (\"olivie/residual-persistence-mood\")",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5A · Regime Trajectory HJB, Distributional / Recourse RL & C++20 Runtime",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Multi-day pre-cutoff fit (`<= 2023-01-30`, nested D12 calibration; not 1-day eligible)",
      "compute_profile": "36-ch Z2-even extractor + 4-state SparseJumpSkill DP + Stationary SwiGLU-TCN + Mondrian Conformal (~0.35 ms/wake)",
      "source_files": [
        "src/trading_olivie/processors/market_mood.py",
        "src/trading_olivie/models/market_mood.py",
        "src/trading_olivie/controllers/mood_trajectory_hjb.py"
      ],
      "benchmark_highlight": "Lifts 30 s burst Spearman rank correlation (Information Coefficient, IC) from 0.5848 (v1 MLP) and 0.7193 (persistence) to 0.7393 (waiting-line LOB-only) and 0.8478 (SparseJumpSkill), scoring +22.3673 BTC Base / +46.1080 BTC Sum4 on nested pre-cutoff D12.",
      "diagram_svg": "./static/book_cards/market-mood.svg",
      "mini_icon_svg": "./static/method_icons/market-mood.svg",
      "diagram_title": "Card 26: Market Mood v2 Pillar: Jump-Penalized Filter & Residual-Persistence TCN",
      "diagram_desc": "Two-stage regime perception pipeline pairing a jump-penalized 4-state SparseJumpSkill filter with a persistence-anchored dilated SwiGLU-TCN residual forecaster and Mondrian conformal intervals.",
      "plain_english_summary": "Suppose you train an ordinary neural network to predict whether a waiting line will be `quiet`, `trending`, `bursting`, or `toxic` 30 to 180 seconds from now. Across multi-year history, baseline volatility drifts dramatically, causing a raw neural network (`IC = 0.5848`) to **underperform naive persistence** ('the next 30 seconds will look like right now', `IC = 0.7193`)! `market-mood` (`olivie/residual-persistence-mood`) fixes this failure mode from first principles. First, `MOOD36` extracts 36 strictly sign-even (`f(-X) = +f(X)`) queue-friction, lead-lag area, chop, and causal forecast-skill channels. Second, `SparseJumpSkillMoodDetector` runs a jump-penalized 4-state dynamic program plus a switching Kalman skill tracker (`state12`). Third, `ResidualPersistenceMoodForecaster` anchors at a Markov-semigroup persistence baseline `p_tilde` and **zeros raw probability levels inside the neural input**, forcing a dilated SwiGLU temporal convolutional network (TCN) to read *only* 12 stationary finite-difference velocities (`dp_1, dp_4, dp_64`) — lifting `burst_30s` rank correlation to **`0.8478`** alongside Mondrian conformal uncertainty intervals.",
      "real_world_analogy": "Think of **30-minute local weather nowcasting**. Guessing sky cloudiness from scratch using calendar-sensitive sensors drifts badly between winter and summer; instead, meteorologists start with **current cloud cover shrunk slightly toward seasonal climate (`persistence anchor`)** and let a model adjust that anchor using *only* **barometric pressure rate-of-change (`dp / dt`)**, which means the same thing in January and July!",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "MOOD36 Sign-Even Perception Extractor",
          "role": "Computes 36 strictly buy/sell-invariant (`Z2`-even) channels: arrival-vs-midpoint friction, Lévy cross-queue lead-lag area (the signed area $\\frac{1}{2}\\int (X^A\\,dX^B - X^B\\,dX^A)$ swept by the 2D curve of the two queues, which turns positive when Queue A leads Queue B and stays zero when they move together), chop index, depth resilience, and lagged causal skill `u_past * realized`."
        },
        {
          "step": 2,
          "block": "SparseJumpSkillMoodDetector (`state12`)",
          "role": "Applies robust median/IQR scaling, L1/L2 sparse feature weights, a continuous-time jump-penalized 4-state DP (`quiet, trend, burst, toxic`), and a `SwitchingSkillKalmanMood` filter to emit 12 filtered state channels."
        },
        {
          "step": 3,
          "block": "Markov-Semigroup Persistence Anchor (`p_tilde`)",
          "role": "Forms an unscaled `[0, 1]` baseline probability `p_tilde_h = (1 - eps_h) * p_src + eps_h * pi_eff` at each target horizon `h in {30s, 60s, 180s}` and converts it to exact log-odds `logit(p_tilde_h)`."
        },
        {
          "step": 4,
          "block": "Level-Zeroed Stationary SwiGLU-TCN & Birth/Death Hazard Heads",
          "role": "Masks out raw state levels inside the TCN input tensor so per-step-LayerNorm dilated convolutions see ONLY 12 multi-scale velocities `[dp_1, dp_4, dp_64]`, predicting bounded log-odds corrections plus regime birth/death hazards."
        },
        {
          "step": 5,
          "block": "Mondrian Regime-Bucketed Conformal Calibrator (`fore8`)",
          "role": "Calibrates separate nonconformity quantiles within each inferred regime bucket (`Mondrian conformal`) to emit 8 trajectory forecasts (`fore8`) with finite-sample-calibrated `burst` lower bounds and `toxic` upper bounds."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathbf{z}_t \\in \\mathbb{R}^{36},\\quad \\mathbf{z}_t(\\mathbf{X}_m, \\mathbf{X}) = +\\mathbf{z}_t(\\mathbf{X}, \\mathbf{X}_m)",
            "meaning": "Median/IQR-standardized 36-channel sign-even mood observation vector (invariant when buyer and seller queues swap)."
          },
          {
            "symbol": "\\mathbf{w}_{\\mathrm{feat}} \\in \\mathbb{R}_+^{36},\\; \\lVert \\mathbf{w}_{\\mathrm{feat}} \\rVert_2 \\le 1,\\; \\lVert \\mathbf{w}_{\\mathrm{feat}} \\rVert_1 \\le s_{\\mathrm{L1}}",
            "meaning": "Sparse feature-importance vector from Witten-Tibshirani L1/L2 projection, isolating the true regime-separating channels."
          },
          {
            "symbol": "V_t(k) \\in \\mathbb{R}_+,\\; \\mu_{k,c},\\; \\tau,\\; \\lambda_{\\mathrm{jump}} > 0",
            "meaning": "Jump-penalized path cost of regime $k$ (`0`: quiet, `1`: trend, `2`: burst, `3`: toxic), prototype center $\\mu_{k,c}$, memory decay timescale $\\tau$, and switch penalty $\\lambda_{\\mathrm{jump}}$."
          },
          {
            "symbol": "\\tilde{p}_{t,h} = (1 - \\epsilon_h)\\,p_{t,\\mathrm{src}} + \\epsilon_h\\,\\pi_{\\mathrm{eff}},\\quad \\epsilon_h \\in (0, 1)",
            "meaning": "Semigroup persistence baseline shrinking current filtered regime probability $p_{t,\\mathrm{src}}$ toward stationary prior $\\pi_{\\mathrm{eff}}$ over horizon $h$."
          },
          {
            "symbol": "\\Delta \\mathbf{p}_t = [\\mathbf{p}_t - \\mathbf{p}_{t-1},\\; \\mathbf{p}_t - \\mathbf{p}_{t-4},\\; \\mathbf{p}_t - \\mathbf{p}_{t-64}] \\in \\mathbb{R}^{12},\\; \\Delta_{\\max},\\; f_{\\mathrm{TCN}}",
            "meaning": "12 zero-mean stationary probability velocity channels fed to dilated SwiGLU network $f_{\\mathrm{TCN}}$ (bounded by logit cap $\\Delta_{\\max} = 1.5$) after zeroing raw state levels."
          },
          {
            "symbol": "\\hat{u}_{t-h}^{\\mathrm{odd}},\\, r_{t-h \\to t}^{\\mathrm{odd}},\\; q_{1-\\alpha}^{(m)}",
            "meaning": "Past sign-odd directional forecast and matured sign-odd return whose product forms sign-even skill, and Mondrian conformal residual quantile inside regime bucket $m$."
          }
        ],
        "equations": [
          {
            "label": "Continuous-Time Jump-Penalized 4-State Mood Filter",
            "latex": "V_t(k) = \\min_{j \\in \\{0..3\\}} \\Bigl[\\, e^{-\\Delta t / \\tau}\\,V_{t-1}(j) + \\lambda_{\\mathrm{jump}}\\,\\mathbb{I}[j \\neq k] \\,\\Bigr] + \\frac{1}{2}\\sum_{c=1}^{36} w_{\\mathrm{feat},c}\\,(z_{t,c} - \\mu_{k,c})^2",
            "explanation": "Exponential decay $e^{-\\Delta t / \\tau}$ handles irregular event arrival intervals cleanly, while paying $\\lambda_{\\mathrm{jump}}$ whenever $j \\neq k$ suppresses jittery 1-tick regime flickering."
          },
          {
            "label": "Level-Zeroed Semigroup Residual-Persistence Logit Forecast",
            "latex": "\\hat{p}_{t,h} = \\sigma\\!\\Bigl(\\operatorname{logit}(\\tilde{p}_{t,h}) + \\Delta_{\\max}\\tanh\\!\\bigl(f_{\\mathrm{TCN}}(\\Delta \\mathbf{p}_{1:t})\\bigr)\\Bigr), \\qquad \\operatorname{logit}(p) = \\ln\\!\\left(\\frac{p}{1 - p}\\right)",
            "explanation": "At zero TCN weights ($f_{\\mathrm{TCN}} = 0$), $\\hat{p}_{t,h}$ equals the semigroup persistence baseline $\\tilde{p}_{t,h}$ identically! Because $f_{\\mathrm{TCN}}$ sees ONLY finite differences $\\Delta \\mathbf{p}_t$ (never raw levels), multi-year shifts in baseline volatility cannot push the TCN out of distribution."
          },
          {
            "label": "Sign-Even Causal Forecast Skill Invariance",
            "latex": "\\mathrm{skill}_{t,\\tau} = \\mathrm{EWMA}_\\tau\\bigl(\\hat{u}_{t-h}^{\\mathrm{odd}} \\cdot r_{t-h \\to t}^{\\mathrm{odd}}\\bigr), \\qquad (-\\hat{u}_{t-h}^{\\mathrm{odd}})\\cdot(-r_{t-h \\to t}^{\\mathrm{odd}}) = +\\hat{u}_{t-h}^{\\mathrm{odd}}\\cdot r_{t-h \\to t}^{\\mathrm{odd}}",
            "explanation": "Multiplying a past sign-odd forecast $\\hat{u}_{t-h}^{\\mathrm{odd}}$ by its now-matured sign-odd realized return $r_{t-h \\to t}^{\\mathrm{odd}}$ produces a strictly sign-EVEN ($+1$) skill score: whether a session trends upward or downward, alignment between forecast and outcome has the exact same positive sign!"
          }
        ]
      },
      "algorithm_steps": [
        "**Extract 36 Sign-Even Channels (`MOOD36`):** Compute arrival friction, cross-queue Lévy lead-lag area, chop index, depth resilience, and matured forecast-outcome alignment products.",
        "**Run SparseJumpSkill DP & Kalman Skill Filter (`state12`):** Standardize via pre-cutoff median/IQR, score weighted Euclidean distances to the 4 regime prototypes, update jump-penalized path costs `V_t(k)`, and update `SwitchingSkillKalmanMood`.",
        "**Compute Semigroup Persistence Anchor:** Shrink filtered probabilities `p_t` toward ergodic prior `pi_eff` by horizon factor `eps_h` (`30 s, 60 s, 180 s`) and map to log-odds.",
        "**Evaluate Velocity-Only Dilated SwiGLU-TCN (`fore8`):** Form 12 multi-step probability velocities `[dp_1, dp_4, dp_64]`, zero raw level slots, run causal dilated convolutions + birth/death hazard heads, and add bounded `Delta_max * tanh(...)` logit residuals.",
        "**Attach Mondrian Conformal Bounds:** Look up regime-conditional residual quantiles `q_{1-alpha}^{(m_t)}` for the currently active regime `m_t` to output `[burst_lcb, toxic_ucb, conformal_width_bp]`."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef logit_safe(p: np.ndarray, eps: float = 1e-5) -> np.ndarray:\n    pc = np.clip(p, eps, 1.0 - eps)\n    return np.log(pc / (1.0 - pc))\n\ndef sjs_filter_sequence(z_even: np.ndarray, dt_s: np.ndarray, centroids: np.ndarray,\n                        feat_w: np.ndarray, tau_s: float = 40.0, lam_jump: float = 1.6) -> np.ndarray:\n    # z_even: [T, 36], centroids: [4, 36], feat_w: [36] -> filtered probs [T, 4]\n    t_len = z_even.shape[0]\n    probs = np.empty((t_len, 4), dtype=float)\n    v_cost = np.zeros(4, dtype=float)\n    off_diag = lam_jump * (1.0 - np.eye(4))\n    for t in range(t_len):\n        decay = np.exp(-max(0.0, float(dt_s[t])) / tau_s)\n        dist2 = 0.5 * np.sum(feat_w[None, :] * (z_even[t][None, :] - centroids) ** 2, axis=-1)\n        v_cost = np.min(decay * v_cost[:, None] + off_diag, axis=0) + dist2\n        v_cost -= np.min(v_cost)\n        w = np.exp(-v_cost)\n        probs[t] = w / np.sum(w)\n    return probs\n\ndef residual_persistence_forecaster(probs_4: np.ndarray, pi_prior: np.ndarray,\n                                    eps_h: float, W_vel: np.ndarray, W_out: np.ndarray,\n                                    delta_max: float = 1.5) -> np.ndarray:\n    # Build ONLY stationary finite-difference velocities [dp_1, dp_4, dp_64]; raw level is EXCLUDED!\n    t_len = probs_4.shape[0]\n    p_lag1  = np.vstack([probs_4[:1], probs_4[:-1]])\n    p_lag4  = np.vstack([np.repeat(probs_4[:1], min(4, t_len), axis=0), probs_4[:-4]])[:t_len]\n    p_lag64 = np.vstack([np.repeat(probs_4[:1], min(64, t_len), axis=0), probs_4[:-64]])[:t_len]\n    vel_12 = np.hstack([probs_4 - p_lag1, probs_4 - p_lag4, probs_4 - p_lag64])  # [T, 12]\n\n    # Per-step LayerNorm over the 12 velocity channels + bounded logit residual around persistence\n    mu = np.mean(vel_12, axis=-1, keepdims=True)\n    sd = np.sqrt(np.var(vel_12, axis=-1, keepdims=True) + 1e-6)\n    h = np.tanh(((vel_12 - mu) / sd) @ W_vel)\n    p_tilde = (1.0 - eps_h) * probs_4 + eps_h * pi_prior[None, :]\n    logits = logit_safe(p_tilde) + delta_max * np.tanh(h @ W_out)\n    return 1.0 / (1.0 + np.exp(-logits))",
      "pros": [
        "Solves the non-stationary regime-drift problem that broke v1 MLP mood models, boosting 30-second burst rank correlation (`IC`) from `0.5848` (MLP) and `0.7193` (persistence) to **`0.8478`**.",
        "Every single channel of `MOOD36`, `state12`, and `fore8` is strictly sign-even (`f(-X) = +f(X)`), ensuring regime shields never bias long vs short trades.",
        "Mondrian regime-conditional conformal calibration produces tighter intervals during calm `quiet` hours and realistically wider intervals during `burst`/`toxic` transitions."
      ],
      "cons": [
        "Fitted on multi-day pre-cutoff sessions (`<= 2023-01-30`), so it is outside the single-day (`2023-01-30`) eligibility class.",
        "Forecasting unsigned regime probabilities (`fore8`) yields zero PnL on its own without a downstream directional forecaster and free-boundary controller (`mood-hjb`).",
        "Requires warming up the 64-step history buffer (`p_lag64`) at the start of each session (`p[:1]` clamping handles early ticks cleanly)."
      ],
      "conclusion": "`market-mood` shows why separating *non-stationary level persistence* (`p_tilde`) from *stationary velocity learning* (`[dp_1, dp_4, dp_64]`) is transformative for regime forecasting across multi-year horizons.",
      "student_qa": [
        {
          "question": "Why did the old v1 MLP (`IC = 0.5848`) lose to naive persistence (`IC = 0.7193`), and why does zeroing raw levels fix it?",
          "answer": "When an MLP takes raw volatility and probability levels as input, it memorizes training-era level means (e.g. early-2023 baseline spread/volatility). Two years later, if baseline activity shifts by 40%, the MLP adds a permanent biased offset at every tick! Zeroing raw levels inside `f_TCN` forces `f_TCN(0) = 0` whenever regime probabilities are steady (`dp = 0`), so the network can *only* improve upon `p_tilde` during genuine accelerations and decelerations."
        },
        {
          "question": "What is **Mondrian conformal calibration**, and why is it better here than pooling all calibration residuals into one global quantile?",
          "answer": "A single global 90% residual quantile averages together tiny errors from `quiet` periods (70% of ticks) and large errors from `burst`/`toxic` periods (15% of ticks), causing under-coverage right when volatility erupts! Mondrian conformal calibration partitions calibration data by the discrete filtered state `m_t in {0,1,2,3}` and computes a separate quantile `q_{0.90}^{(m)}` per regime bucket."
        },
        {
          "question": "How can lagged forecast skill `u_past * realized` be causal if `realized` is a return over horizon `h`?",
          "answer": "At current clock `t`, `MOOD36` pairs the forecast emitted at `t - h` (`u_{t-h}`) with the return realized from `t - h` up to `t` (`r_{t-h -> t}`). Both timestamps `t - h` and `t` lie in the causal past/present!"
        }
      ],
      "is_top10": false
    },
    {
      "slug": "iql",
      "card_number": 27,
      "part_number": 2,
      "title": "Expectile-IQL Distributional RL: 24-DoF Joseph KF & 64-Quantile Critic",
      "readme_name": "v2.2 Expectile-IQL Distributional RL (DV, Audited)",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5A · Regime Trajectory HJB, Distributional / Recourse RL & C++20 Runtime",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Offline pre-cutoff multi-day trajectories (`<= 2023-01-30`, zero live exploration; not 1-day eligible)",
      "compute_profile": "24-DoF Joseph Kalman filter + CausalRevIN ADI-Prony 64-quantile critic (~0.9 ms/wake Python, <0.4 ms C++20 ONNX)",
      "source_files": [
        "src/trading_olivie/models/distributional_rl.py",
        "src/trading_olivie/controllers/scpi_rl.py",
        "cpp/include/trading_olivie/flow_and_kinematics.hpp"
      ],
      "benchmark_highlight": "#1 Group-4 Vault-1 D12 Sum4 (+47.1247 BTC) and strongest 50 ms delay score (+6.9656 BTC; +30.4214 BTC 26-session 1s Sum4; pre-cutoff <= 2023-01-30 fit, not 1-day eligible).",
      "diagram_svg": "./static/book_cards/iql.svg",
      "mini_icon_svg": "./static/method_icons/iql.svg",
      "diagram_title": "Card 27: Expectile-IQL Distributional RL: 24-DoF Joseph KF & 64-Quantile Critic",
      "diagram_desc": "Offline distributional reinforcement learning combining a 24-DoF Joseph-form Kalman belief filter with 64 non-crossing return quantiles and asymmetric in-sample Expectile-IQL value backups.",
      "plain_english_summary": "Two classic pitfalls wreck standard Reinforcement Learning (`Q-learning`) on historical waiting-line logs: (1) predicting a **single average return** hides heavy left-tail crash risk (`CVaR`), and (2) taking `max_a Q(s', a)` during training queries actions `a` that were **never actually tested** in similar historical states, causing the critic to hallucinate wildly optimistic rewards! `iql` (`Expectile-IQL` inside `DistributionalQuantileRLModel`) solves both problems cleanly. First, a **24-degree-of-freedom (`24-DoF`) Joseph-stabilized Kalman filter** tracks `[level, velocity, acceleration, jerk]` across log-midpoint, 10-level weighted log-imbalance, and trailing-normalized depth on both queues. Second, a parity-equivariant `CausalRevIN` + `ADI-Prony` critic predicts a **64-bar sorted outcome histogram** (`64` non-crossing quantiles `Q(x, a, tau_k)`) for each discrete action tier. Third, **Implicit Q-Learning (`IQL`, Kostrikov et al.)** fits an upper state-value expectile `V_tau(x)` (`tau = 0.80`) *strictly over actions observed in the historical dataset* using asymmetric squared loss — eliminating out-of-distribution action maximization completely!",
      "real_world_analogy": "Imagine choosing highway lanes from dashcam logs. Instead of predicting one blurry average speed, you predict a **64-bar histogram of arrival times** (so you can see both the median and the worst-25% traffic jam `CVaR-25%`). And instead of letting an optimizer ask 'what if we drove 140 mph on the gravel shoulder?' (never tested in safe logs!), **Expectile-IQL (`tau = 0.80`)** estimates the top-20% achievable outcome *strictly among lanes real drivers actually took*.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Paired Dual-Queue Views & Tick-Invariant Observables",
          "role": "Extracts tick-adaptive relative log-midprice, 10-rung weighted log-imbalance, and trailing-normalized `log10` depth on both Queue A and Queue B, gated strictly on `obs_recv_ns > last_obs_recv_ns`."
        },
        {
          "step": 2,
          "block": "24-DoF Joseph-Form Kinematic Belief Filter",
          "role": "Maintains 4 kinematic derivatives `[level, velocity, accel, jerk]` per observable (`4 x 3 x 2 = 24` DoF) using the symmetric Joseph covariance update `P+ = (I - KH)P-(I - KH)^T + KRK^T` so covariance stays positive semi-definite forever."
        },
        {
          "step": 3,
          "block": "CausalRevIN Multi-Scale Patch & ADI-Prony Trunk",
          "role": "Applies causal reversible instance normalization over dyadic patch windows `{1, 4, 16}` plus `ADIProny2DOperator` and `HomogSwiGLU`, evaluating paired `(x, +a)` and `(-x, -a)` views so `Q(-x, -a, tau) = Q(x, a, tau)` holds identically."
        },
        {
          "step": 4,
          "block": "64 Non-Crossing Quantiles & In-Sample Expectile-IQL Head (`tau = 0.80`)",
          "role": "Builds 64 strictly ordered return quantiles via `softplus` spacing summed outward from the median (`0` quantile crossings!) and trains state-value `V_tau(x)` via asymmetric expectile regression over logged actions only."
        },
        {
          "step": 5,
          "block": "Risk-Adjusted Advantage Overlay (`A_exp = Q_risk - V_tau`)",
          "role": "Scores candidate dual-queue actions by combining mean/CVaR-25% quantile utility minus `V_tau(x)`, excelling especially under `50 ms` latency (`+6.9656 BTC`) where kinematic acceleration/jerk anticipates quote decay."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\hat{\\mathbf{s}}_t \\in \\mathbb{R}^{24},\\quad \\mathbf{P}_t^{-}, \\mathbf{P}_t^{+} \\in \\mathbb{S}_+^{24 \\times 24},\\quad \\mathbf{H}, \\mathbf{R}, \\mathbf{K}_t",
            "meaning": "24-DoF kinematic belief state (`[level, vel, acc, jerk]` across 3 observables and 2 venues), prior/posterior PSD error covariances, observation matrix $\\mathbf{H}$, noise variance $\\mathbf{R}$, and Kalman gain $\\mathbf{K}_t$."
          },
          {
            "symbol": "a \\in \\{-M,\\dots,0,\\dots,+M\\},\\quad 2M + 1 = 7",
            "meaning": "Discrete symmetric action tier indexing signed target inventory step intensity ($a = 0$ passive hold, $\\pm 1 \\dots \\pm 3$ directional tiers)."
          },
          {
            "symbol": "\\tau_k = \\frac{k - 0.5}{64},\\quad k \\in \\{1,\\dots,64\\}",
            "meaning": "64 midpoint probability levels spanning the outcome distribution from the `0.78th` percentile to the `99.22nd` percentile."
          },
          {
            "symbol": "Q_\\theta(x, a, \\tau_k),\\; m_\\theta(x, a),\\; \\Delta_j(x, a) \\;\\;(j \\in \\{1,\\dots,63\\})",
            "meaning": "Predicted $\\tau_k$-quantile of net fee-adjusted episode return (in basis points), anchored at median $m_\\theta(x, a)$ ($k = 33$, 0-based index `32`) with `32` lower spacings and `31` upper spacings $\\Delta_j = \\frac{4}{64}\\operatorname{softplus}(\\delta_{\\theta,j}) + 10^{-4}$ (`bias` init $-2.2$)."
          },
          {
            "symbol": "V_\\psi(x),\\; \\bar{Q}_{\\bar{\\theta}}(x, a),\\; \\tau_{\\mathrm{IQL}} = 0.80",
            "meaning": "Expectile-IQL state-value network, target-network mean quantile value over logged dataset actions $(x, a) \\sim \\mathcal{D}$, and upper expectile level $\\tau_{\\mathrm{IQL}} = 0.80$."
          }
        ],
        "equations": [
          {
            "label": "Joseph-Stabilized Kalman Covariance Update (Algebraically PSD)",
            "latex": "\\mathbf{K}_t = \\mathbf{P}_t^{-}\\mathbf{H}^\\top\\bigl(\\mathbf{H}\\mathbf{P}_t^{-}\\mathbf{H}^\\top + \\mathbf{R}\\bigr)^{-1}, \\qquad \\mathbf{P}_t^{+} = (\\mathbf{I} - \\mathbf{K}_t\\mathbf{H})\\,\\mathbf{P}_t^{-}\\,(\\mathbf{I} - \\mathbf{K}_t\\mathbf{H})^\\top + \\mathbf{K}_t\\mathbf{R}\\mathbf{K}_t^\\top",
            "explanation": "Standard textbook $\\mathbf{P}^{+} = (\\mathbf{I} - \\mathbf{K}\\mathbf{H})\\mathbf{P}^{-}$ can produce negative eigenvalues under finite float32/float64 rounding! The Joseph form sums two symmetric quadratic forms $\\mathbf{A}\\mathbf{P}^{-}\\mathbf{A}^\\top + \\mathbf{K}\\mathbf{R}\\mathbf{K}^\\top$, keeping $\\mathbf{P}^{+}$ symmetric positive semi-definite across millions of ticks."
          },
          {
            "label": "Non-Crossing 64-Quantile Head (`32` Lower + Median + `31` Upper) & Z2 Equivariance",
            "latex": "\\Delta_j = \\frac{4}{64}\\operatorname{softplus}\\bigl(\\delta_{\\theta,j}(x, a)\\bigr) + 10^{-4}\\;\\;(j=1..63), \\qquad Q_\\theta(x, a, \\tau_k) = m_\\theta(x, a) - \\mathbb{I}[k \\le 32]\\sum_{j=1}^{33-k}\\Delta_j + \\mathbb{I}[k \\ge 34]\\sum_{j=33}^{k-1}\\Delta_j, \\qquad Q_\\theta(-x, -a, \\tau_k) = Q_\\theta(x, a, \\tau_k)",
            "explanation": "With `n_lo = 32` lower spacings ($j=1..32$), exact median $m_\\theta(x,a)$ at $k = 33$ (`0`-based index `32`), and `n_hi = 31` upper spacings ($j=33..63$), cumulative positive increments enforce $Q(\\tau_1) < \\dots < Q(\\tau_{64})$ everywhere without `sort` ops. Pairing $(x, a)$ with $(-x, -a)$ enforces exact buy/sell symmetry."
          },
          {
            "label": "Quantile Huber Bellman Loss & In-Sample Expectile-IQL Backup (`tau = 0.80`)",
            "latex": "\\mathcal{L}_{\\mathrm{IQL}}(\\psi) = \\mathbb{E}_{(x, a) \\sim \\mathcal{D}}\\Bigl[\\,\\bigl|\\tau_{\\mathrm{IQL}} - \\mathbb{I}\\bigl[\\bar{Q}_{\\bar{\\theta}}(x, a) - V_\\psi(x) < 0\\bigr]\\bigr|\\,\\bigl(\\bar{Q}_{\\bar{\\theta}}(x, a) - V_\\psi(x)\\bigr)^2\\,\\Bigr]",
            "explanation": "Notice $(x, a) \\sim \\mathcal{D}$ samples ONLY actions actually taken in the historical dataset — never an out-of-distribution $\\max_a$! Weighting positive residuals by `0.80` and negative residuals by `0.20` pulls $V_\\psi(x)$ smoothly toward the best supported actions, serving as the bootstrap target $r + \\gamma V_\\psi(x')$."
          }
        ]
      },
      "algorithm_steps": [
        "**Advance 24-DoF Joseph Kalman Filter:** For each venue with `obs_recv_ns > last_obs_recv_ns`, reset on stale gaps (`dt > gap_reset_s`), propagate OU-damped acceleration/jerk `_kinematic_f4` + integrated white-snap covariance `_kinematic_q4`, and apply the Joseph covariance update.",
        "**Encode Multi-Scale Causal Patches:** Pass kinematic + queue histories through `CausalRevINPatchEncoder` (`P in {1, 4, 16}`) and the homogeneous `ADI-Prony` + `HomogSwiGLU` trunk.",
        "**Predict Symmetric 64-Quantile Fan:** Evaluate `_MonotoneQuantileHead` (`32` lower gaps + median + `31` upper gaps, `scale = 4/64`, `bias_init = -2.2`) on both `(x, +a)` and `(-x, -a)`, averaging the two symmetric branches so `Q(-x, -a, tau_k) == Q(x, a, tau_k)` holds to float precision.",
        "**Compute Tail-Aware Action Utility & IQL Advantage:** Form `Q_risk(x, a) = 0.75 * Mean(Q) + 0.25 * CVaR_25%(Q)` (mean of the bottom 16 quantiles) and advantage `A_IQL(x, a) = Q_risk(x, a) - V_0.80(x)`.",
        "**Modulate Dual-Queue Bellman Target:** Boost or temper `Teacher_Base` target rungs when `A_IQL(x, a)` clears the support-gated confidence threshold, respecting `1.05 s` refill slicing and `23:50 UTC` flatten."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef joseph_kalman_4dof_step(\n    x: np.ndarray, P: np.ndarray, z_obs: float, dt_s: float,\n    q_snap_var: float = 0.05, r_obs: float = 0.25, gap_reset_s: float = 30.0,\n    damping_acc: float = 0.98, damping_jerk: float = 0.92,\n) -> tuple[np.ndarray, np.ndarray]:\n    # Exact _kinematic_f4 & _kinematic_q4 (4-DoF: [level, vel, accel, jerk])\n    if dt_s > gap_reset_s:\n        return np.array([z_obs, 0.0, 0.0, 0.0]), np.diag([r_obs, 1.0, 1.0, 1.0])\n    d = max(1e-6, float(dt_s))\n    da = float(damping_acc) ** min(d, 10.0)   # High-order OU accel damping prevents O(t^3) drift!\n    dj = float(damping_jerk) ** min(d, 10.0)  # High-order OU jerk damping\n    F = np.array([\n        [1.0, d, 0.5 * d * d, (d ** 3) / 6.0],\n        [0.0, 1.0, d, 0.5 * d * d],\n        [0.0, 0.0, da, da * d],\n        [0.0, 0.0, 0.0, dj],\n    ])\n    g = np.array([(d ** 4) / 24.0, (d ** 3) / 6.0, 0.5 * d * d, d])  # Integrated white-snap\n    Q = q_snap_var * np.outer(g, g) + np.diag([1e-10 * d, 1e-8 * d, 1e-6 * d, 1e-4 * d]) + np.eye(4) * 1e-12\n    x_pred = F @ x\n    P_pred = F @ P @ F.T + 0.5 * (Q + Q.T)\n    H = np.array([[1.0, 0.0, 0.0, 0.0]])\n    K = (P_pred @ H.T) / float((H @ P_pred @ H.T)[0, 0] + r_obs)\n    x_post = x_pred + K[:, 0] * (z_obs - x_pred[0])\n    I_KH = np.eye(4) - K @ H\n    P_post = I_KH @ P_pred @ I_KH.T + (K * r_obs) @ K.T  # Symmetric Joseph PSD update\n    return x_post, 0.5 * (P_post + P_post.T)\n\ndef non_crossing_64_quantiles(median: np.ndarray, raw_sp: np.ndarray) -> np.ndarray:\n    # Exact _MonotoneQuantileHead (n_quantiles=64 -> n_lo=32, med at idx 32, n_hi=31; bias init -2.2)\n    softplus = np.log1p(np.exp(-np.abs(raw_sp))) + np.maximum(raw_sp, 0.0)\n    deltas = softplus * (4.0 / 64.0) + 1e-4                   # [..., H, 63]\n    q_lo = median[..., None] - np.cumsum(deltas[..., :32], axis=-1)[..., ::-1]  # 32 lower\n    q_hi = median[..., None] + np.cumsum(deltas[..., 32:], axis=-1)             # 31 upper\n    return np.concatenate([q_lo, median[..., None], q_hi], axis=-1)             # [..., H, 64]\n\ndef expectile_iql_loss(q_target_in_sample: np.ndarray, v_pred: np.ndarray, tau: float = 0.80) -> float:\n    diff = q_target_in_sample - v_pred\n    return float(np.mean(np.where(diff < 0.0, 1.0 - tau, tau) * diff * diff))",
      "pros": [
        "Eliminates offline RL's #1 failure mode (out-of-distribution action maximization) by fitting `V_tau(x)` strictly on logged dataset actions.",
        "Predicting all `64` non-crossing quantiles exposes full left-tail downside (`CVaR-25%` = mean of quantiles `1..16`) rather than just an average expectation.",
        "Achieves the highest Group-4 Vault-1 `D12` Sum4 (`+47.1247 BTC`) and strongest `50 ms` network-delay score (`+6.9656 BTC`) thanks to 24-DoF kinematic velocity/acceleration/jerk anticipation."
      ],
      "cons": [
        "Trained on pre-cutoff multi-day trajectories (`<= 2023-01-30`), so it is not eligible under the single-day (`2023-01-30`) rule.",
        "Under zero-delay low-fee `Base` conditions on the 26-session panel, conservative tail-risk penalization (`CVaR-25%`) trails the matched `Teacher_Base` (`+18.2766 BTC` Base), shining primarily when latency and stress matter.",
        "Hyperparameter `tau_IQL = 0.80` balances optimism vs support conservatism; setting `tau > 0.92` starts chasing noisy outlier returns."
      ],
      "conclusion": "`iql` brings principled offline Distributional RL to waiting-line control: filter noisy observations with a Joseph-PSD 24-DoF kinematic Kalman filter, predict a non-crossing 64-bar outcome histogram, and back up values strictly inside historical action support.",
      "student_qa": [
        {
          "question": "Why gate Kalman measurement updates strictly on `obs_recv_ns > last_obs_recv_ns`?",
          "answer": "In a multi-venue event loop, Queue A can wake the controller while Queue B's latest quote has *not* changed since the previous wake! If you ran a Kalman measurement update on Queue B's repeated stale price, the filter would treat one quote as two independent measurements — artificially shrinking `P_post` and collapsing velocity toward zero!"
        },
        {
          "question": "Why does `Q(-x, -a, tau_k) = +Q(x, a, tau_k)` have a PLUS sign instead of a minus sign?",
          "answer": "Think carefully about what `Q` measures! `Q(x, a)` is the **dollar/basis-point profit** of taking action `a` in state `x`, NOT the price change! Buying (`a = +2`) when buyers dominate (`+x`) earns the **exact same positive profit** as selling (`-a = -2`) when sellers dominate (`-x`). Price forecasts are sign-odd, whereas action-value rewards `Q(x, a)` under joint `(x, a) -> (-x, -a)` reflection are sign-EVEN!"
        },
        {
          "question": "How is `CVaR_25%` computed from the 64 sorted quantiles in `O(1)` time?",
          "answer": "Because the 64 probability levels `tau_1 .. tau_64` are equally spaced by `1/64` across `[0, 1]`, the worst 25% of outcomes (`tau in [0, 0.25]`) corresponds literally to the first `16` quantiles (`64 * 0.25 = 16`)! So `CVaR_25%(x, a)` is simply `np.mean(q_64[..., :16], axis=-1)`."
        },
        {
          "question": "Why is `spacing_proj.bias` initialized to `-2.2` and scaled by `4.0 / 64` in `_MonotoneQuantileHead`, and what happens at epoch 0 if 63 unscaled `softplus(0) ≈ 0.693` spacings are summed?",
          "answer": "At epoch 0 with zero-initialized bias, `softplus(0) = ln(2) ≈ 0.6931`. Summing `63` unscaled spacings produces an initial inter-quantile spread of `63 * 0.6931 ≈ 43.7` units (`~22.2` below the median and `~21.5` above it) — an order of magnitude wider than normalized `1–5 bp` episode returns, pushing all outer quantiles deep into Huber's linear saturation zone! Initializing `spacing_proj.bias = -2.2` sets `softplus(-2.2) = ln(1 + e^{-2.2}) ≈ 0.105`, and multiplying by `4.0 / 64 = 0.0625` yields per-quantile step `~0.0066` (`63 * 0.0066 ≈ 0.41` total initial fan width), matching unit-scale target dispersion from the very first gradient step."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "scpi",
      "card_number": 28,
      "part_number": 2,
      "title": "SCPI-QR-V2: Two-Stage Stochastic Recourse & Supported Policy Iteration",
      "readme_name": "v2.2 SCPI-QR-V2 Recourse RL (DV, Audited)",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5A · Regime Trajectory HJB, Distributional / Recourse RL & C++20 Runtime",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Episode-terminal counterfactual logs (`<= 2023-01-30` pre-cutoff; not 1-day eligible)",
      "compute_profile": "Stage-0 fractional probe + Stage-1 (`t + 1.05 s`) 42-basis Mahalanobis-gated recourse critic (~18 us/hook)",
      "source_files": [
        "src/trading_olivie/controllers/scpi_rl.py",
        "src/trading_olivie/models/distributional_rl.py",
        "cpp/include/trading_olivie/flow_and_kinematics.hpp"
      ],
      "benchmark_highlight": "Leads Group 4 on Vault-1 D12 Base (+23.4447 BTC, +46.3444 Sum4) and 26-session Combined Stress (+2.7345 BTC under 50 ms + 5.0 bp fees; pre-cutoff <= 2023-01-30 fit, not 1-day eligible).",
      "diagram_svg": "./static/book_cards/scpi.svg",
      "mini_icon_svg": "./static/method_icons/scpi.svg",
      "diagram_title": "Card 28: SCPI-QR-V2: Two-Stage Stochastic Recourse & Supported Policy Iteration",
      "diagram_desc": "Two-stage stochastic recourse controller deploying a fractional probe at t=0s, then evaluating a Mahalanobis-supported semi-parametric counterfactual critic at t=1.05s to boost, replenish, hold, or trim.",
      "plain_english_summary": "Committing the entirety of a target position at `t = 0.00 s` forces an all-or-nothing gamble before seeing how the waiting line actually reacts to your own fill! `scpi` (`SCPI-QR-V2` inside `SupportedCounterfactualRLController`) reframes execution as **two-stage stochastic programming with recourse**. At **Stage 0 (`t = 0.00 s`)**, it enters a cautious fractional probe (`85%` of target in Base, `75%` under high fees, walking at most `1` price rung) and sets a wake-up alarm for **`t = 1.05 s`** (one natural queue-refill epoch later). At **Stage 1 (`t = 1.05 s`)**, it observes how the queue absorbed the probe (realized 1 s markout, 24-DoF kinematic velocity, refill depth, and `CVaR-25%` tail risk) and asks a semi-parametric counterfactual critic whether to **Boost**, **Replenish**, **Hold Probe**, or **Trim Early** — gated by a **Mahalanobis distance support check** (`g_OOD`) so recourse fires *only* in state clusters backed by statistically significant historical counterfactual episodes!",
      "real_world_analogy": "Think of **testing highway traction on an icy morning**. Instead of flooring the accelerator (full-throttle entry at `t = 0`), you apply gentle `75–85%` throttle (`Stage 0 probe`) and check wheel-slip sensors **1.05 seconds later** (`Stage 1 recourse`). If tires grip cleanly AND road conditions match tested winter-proving-ground data (`Mahalanobis support g_OOD`), you smoothly complete acceleration (`Boost/Replenish`); if wheels slip (`markout < -1.5 bp`), you ease off early (`Adverse Trim`).",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Stage 0 (`t = 0.00 s`) — Fractional Entry Probe",
          "role": "Scales initial Bellman target clip by `probe_fraction` (`0.85` Base / `0.75` High-Fee) with tight rung-walking cap `probe_max_k = 1`, and schedules a recourse callback at `t_probe + 1.05 s`."
        },
        {
          "step": 2,
          "block": "Stage 1 (`t = 1.05 s`) — 14-Feature Post-Depletion Belief Hook",
          "role": "Assembles 14 direction-aligned features (`ret_ep_bp`, 24-DoF KF velocity/accel/imbalance/depth, cross-queue basis, remaining touch edge, `CVaR-25%`, IQL advantage, stress indicator, and round-trip cost)."
        },
        {
          "step": 3,
          "block": "Episode-Terminal Counterfactual Labels & t-Stat Gate",
          "role": "Trains offline on branched counterfactual rollouts terminated strictly at `t_ep_end` (zero cross-episode leakage!), enabling recourse actions only if out-of-fold advantage clears `t_stat > 2.25`."
        },
        {
          "step": 4,
          "block": "Semi-Parametric `[z, silu(z), tanh(0.5z)]` Critic & Mahalanobis Gate",
          "role": "Expands the 14 hook features into a 42-dimensional odd/even-aligned basis and multiplies predicted advantage by smooth conformal support `g_OOD = exp(-0.5 * ((d_Maha - q_95)/1.25)^2)` for `d_Maha > q_95`."
        },
        {
          "step": 5,
          "block": "Three-Way Recourse Dispatch & 5-Stage Ascending MPC",
          "role": "Selects (1) **Boost / Replenish** (`max 1 boost/episode`) when supported advantage clears hurdle, (2) **Hold Probe** when neutral or OOD (`g_OOD -> 0`), or (3) **Early Adverse Trim** when `d_repl < -0.60` and `ret_ep < -1.5 bp`."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathbf{z}_{\\mathrm{hook}} \\in \\mathbb{R}^{14},\\quad \\boldsymbol{\\phi}(\\mathbf{z}) = [\\mathbf{z},\\; \\operatorname{silu}(\\mathbf{z}),\\; \\tanh(0.5\\mathbf{z})] \\in \\mathbb{R}^{42}",
            "meaning": "Direction-aligned Stage-1 belief vector at $t_0 + 1.05\\,\\mathrm{s}$ (positive = favorable to held sign) and its 42-dimensional smooth semi-parametric basis expansion."
          },
          {
            "symbol": "d_{\\mathrm{Maha}}(\\mathbf{z}) = \\sqrt{(\\mathbf{z} - \\hat{\\boldsymbol{\\mu}})^\\top \\widehat{\\boldsymbol{\\Sigma}}_{\\mathrm{shr}}^{-1} (\\mathbf{z} - \\hat{\\boldsymbol{\\mu}})}",
            "meaning": "Diagonal-shrinkage Mahalanobis distance measuring how far the current Stage-1 state lies from the historical training distribution."
          },
          {
            "symbol": "q_{0.95} > 0,\\quad g_{\\mathrm{OOD}}(\\mathbf{z}) \\in (0, 1]",
            "meaning": "95th-percentile empirical Mahalanobis radius on pre-cutoff calibration episodes and smooth Gaussian conformal support decay outside $q_{0.95}$."
          },
          {
            "symbol": "\\widehat{\\Delta R}_a(\\mathbf{z}) = \\mathbf{w}_a^\\top \\boldsymbol{\\phi}(\\mathbf{z}),\\; R_{\\mathrm{net}},\\; t_{i,\\mathrm{ep\\_end}}",
            "meaning": "Ridge-fitted counterfactual net episode return difference $R_{\\mathrm{net}}$ (in basis points) of recourse action $a$ vs holding the initial probe up to natural episode exit $t_{i,\\mathrm{ep\\_end}}$."
          },
          {
            "symbol": "m_{\\mathrm{sig},a} = \\mathbb{I}\\bigl[t_{\\mathrm{OOF}}(a) > 2.25\\bigr],\\; d_{\\mathrm{RL},a}(\\mathbf{z}),\\; \\theta_{\\mathrm{boost}},\\; r_{1.05\\mathrm{s}}",
            "meaning": "Purged out-of-fold (OOF) significance gate, support-damped critic score $d_{\\mathrm{RL},a}$, boost hurdle $\\theta_{\\mathrm{boost}}$, and direction-aligned `1.05 s` midpoint markout (post-entry price change) $r_{1.05\\mathrm{s}}$."
          }
        ],
        "equations": [
          {
            "label": "Episode-Terminal Counterfactual Advantage Target (Zero Cross-Episode Leakage)",
            "latex": "\\Delta R_{i,a} = R_{\\mathrm{net}}\\bigl(t_{i,0} + 1.05\\,\\mathrm{s} \\to t_{i,\\mathrm{ep\\_end}} \\mid \\mathrm{do}(a)\\bigr) - R_{\\mathrm{net}}\\bigl(t_{i,0} + 1.05\\,\\mathrm{s} \\to t_{i,\\mathrm{ep\\_end}} \\mid \\mathrm{hold\\_probe}\\bigr)",
            "explanation": "Crucial design fix over fixed-300s RL rollouts: if an episode closes naturally at $t_0 + 18\\,\\mathrm{s}$, integrating rewards out to $t_0 + 300\\,\\mathrm{s}$ mixes `282 s` of unrelated later trades into the label! Stopping strictly at $t_{i,\\mathrm{ep\\_end}}$ isolates the exact causal payoff of recourse action $a$."
          },
          {
            "label": "Mahalanobis Conformal Support Gate (`Supported Policy Iteration`)",
            "latex": "g_{\\mathrm{OOD}}(\\mathbf{z}) = \\exp\\!\\left(-\\frac{1}{2}\\left(\\frac{\\max(0,\\, d_{\\mathrm{Maha}}(\\mathbf{z}) - q_{0.95})}{1.25}\\right)^2\\right), \\qquad d_{\\mathrm{RL},a}(\\mathbf{z}) = m_{\\mathrm{sig},a}\\, w_{\\mathrm{critic}}\\, g_{\\mathrm{OOD}}(\\mathbf{z})\\, \\widehat{\\Delta R}_a(\\mathbf{z})",
            "explanation": "Inside the 95% historical support ellipsoid ($d_{\\mathrm{Maha}} \\le q_{0.95}$), $g_{\\mathrm{OOD}} = 1.0$ gives full critic authority; in unprecedented shock states ($d_{\\mathrm{Maha}} \\gg q_{0.95}$), $g_{\\mathrm{OOD}} \\to 0$ smoothly defaults to holding the conservative Stage-0 probe without erratic extrapolation."
          },
          {
            "label": "Stage-1 Recourse Dispatch & Adverse Early-Trim Rule",
            "latex": "\\mathrm{act}_1 = \\mathrm{Boost}\\;\\text{if } d_{\\mathrm{RL,boost}} > \\theta_{\\mathrm{boost}};\\quad \\mathrm{Trim}\\;\\text{if } d_{\\mathrm{RL,repl}} < -0.60 \\land r_{1.05\\mathrm{s}} < -1.5\\,\\mathrm{bp};\\quad \\text{else }\\mathrm{HoldProbe}",
            "explanation": "At $t_0 + 1.05\\,\\mathrm{s}$, SCPI completes or boosts size (at most once per episode) only on positive supported margin, trims remaining hold duration early when both the critic and realized `1.05 s` markout confirm adverse selection (opposing flow pushing the midpoint against our fill), and holds the 75-85% probe otherwise."
          }
        ]
      },
      "algorithm_steps": [
        "**Stage 0 Probe Entry (`t = 0.00 s`):** Multiply initial Bellman jump size by `probe_fraction` (`0.85` Base / `0.75` High-Fee) capped at `1` rung walk, record entry midpoint `m_0`, and set recourse timer `t_wake = t_0 + 1.05 s`.",
        "**Build Direction-Aligned Hook Vector (`t = 1.05 s`):** Multiply all signed quantities (`1.05 s` markout, 24-DoF KF velocity/accel/imbalance, remaining edge) by `sign(q_probe)` so buyer and seller episodes share one symmetric `+` alignment.",
        "**Check Mahalanobis Support (`g_OOD`):** Compute `d_Maha(z)` using shrinkage-regularized inverse covariance `Sigma_shr^-1` and evaluate `g_OOD(z) in (0, 1]` against `q_95`.",
        "**Score 42-Basis Semi-Parametric Critic:** Evaluate `d_RL = m_sig * w_critic * g_OOD * (w_a^T [z, silu(z), tanh(0.5z)])` for `boost` and `replenish`.",
        "**Execute Recourse & Ascending-Hurdle MPC:** Dispatch `Boost` (capped at `1` per episode), `Replenish`, `Hold Probe`, or `Early Adverse Trim`, supervised across `{0s, 1s, 5s, 15s, 60s}` by a 5-stage ascending-hurdle MPC."
      ],
      "reimplementation_pseudocode": "import math\nimport numpy as np\n\ndef silu(z: np.ndarray) -> np.ndarray:\n    return z / (1.0 + np.exp(-np.clip(z, -20.0, 20.0)))\n\ndef scpi_stage1_recourse(\n    z_raw_14: np.ndarray, mu_14: np.ndarray, inv_std_14: np.ndarray,\n    prec_shr_14x14: np.ndarray, q95_maha: float,\n    w_boost_42: np.ndarray, w_repl_42: np.ndarray,\n    sig_boost: bool, sig_repl: bool, ret_1s_aligned_bp: float,\n    boosts_used_in_ep: int, theta_boost_bp: float = 0.35,\n) -> str:\n    # 1. Standardize 14 direction-aligned hook features & expand 42-dim basis\n    z = np.clip((z_raw_14 - mu_14) * inv_std_14, -6.0, 6.0)\n    phi_42 = np.concatenate([z, silu(z), np.tanh(0.5 * z)])\n\n    # 2. Diagonal-shrinkage Mahalanobis conformal support gate g_OOD in (0, 1]\n    d_maha = float(np.sqrt(max(0.0, float(z @ prec_shr_14x14 @ z))))\n    excess = max(0.0, d_maha - q95_maha)\n    g_ood = math.exp(-0.5 * (excess / 1.25) ** 2)\n\n    # 3. Support-gated & OOF t-stat-masked counterfactual advantages\n    d_boost = (g_ood * float(w_boost_42 @ phi_42)) if sig_boost else 0.0\n    d_repl = (g_ood * float(w_repl_42 @ phi_42)) if sig_repl else 0.0\n\n    # 4. Recourse dispatch (at most 1 boost per episode; early trim on toxic fill)\n    if boosts_used_in_ep == 0 and d_boost > theta_boost_bp:\n        return \"BOOST\"\n    if d_repl > 0.20:\n        return \"REPLENISH\"\n    if d_repl < -0.60 and ret_1s_aligned_bp < -1.5:\n        return \"EARLY_ADVERSE_TRIM\"\n    return \"HOLD_PROBE\"",
      "pros": [
        "Turns execution into a sequential closed-loop probe-and-verify decision (`t = 0 s` -> `t = 1.05 s`), leading Group 4 on Vault-1 `D12` Base (`+23.4447 BTC`) and 26-session Combined Stress (`+2.7345 BTC`).",
        "Episode-terminal counterfactual horizons (`t_ep_end`) eliminate cross-episode reward contamination that plagues fixed-horizon RL critics.",
        "Double safety lock (`OOF t-stat > 2.25` at fit time + `Mahalanobis g_OOD` at runtime) ensures unsupported shock states cleanly hold the cautious `75–85%` probe."
      ],
      "cons": [
        "Fitted on pre-cutoff multi-day counterfactual episodes (`<= 2023-01-30`), so it is not eligible for single-day (`2023-01-30`) evaluations.",
        "Entering `85%` at `t = 0 s` gives up `15%` of initial size on ultra-fast `< 1 s` impulse moves that finish before the `1.05 s` recourse hook wakes up.",
        "Requires running exact replay branching during offline training (`EpisodeCounterfactualCollector`) to construct leak-free counterfactual targets."
      ],
      "conclusion": "`scpi` shows how practical reinforcement learning works in high-friction physical queues: probe cautiously first, observe how the queue reacts after one `1.05 s` refill epoch, and scale up only inside statistically supported regions of state space.",
      "student_qa": [
        {
          "question": "How is buy/sell mirror symmetry (`Z2`) preserved when `silu(z)` is NOT an odd function (`silu(-z) != -silu(z)`)?",
          "answer": "Great catch! Before computing `phi_42`, every directional feature in `z_raw_14` is multiplied by `sign(q_probe)` (`+1` if long probe, `-1` if short probe). Under a buy/sell mirror flip, `q_probe` flips from `+1` to `-1` AND raw market velocities flip sign — so their product `sign(q_probe) * vel` is **strictly invariant (`+1 * +v == -1 * -v`)**! Because `z` is already mirror-invariant ('favorable vs unfavorable to my probe'), applying `silu(z)` preserves exact mirror symmetry!"
        },
        {
          "question": "Why cap `BOOST` to at most `1` per episode (`boosts_used_in_ep == 0`)?",
          "answer": "Without an episode boost cap, a positively correlated state lasting 10 seconds would trigger repeated boosts every `1.05 s`, compounding position size to the `±$1.0M` ceiling and paying multiple taker crossing fees on the exact same signal!"
        },
        {
          "question": "Why use diagonal-shrinkage covariance `prec_shr_14x14` inside `d_maha` instead of the raw sample covariance inverse?",
          "answer": "Several of the 14 hook features (e.g. `1.05 s` markout, kinematic velocity, and `CVaR-25%`) are collinear, giving the raw `14 x 14` sample covariance near-zero eigenvalues whose inverse blows up on benign states. Shrinking `(1 - alpha)*Sigma + alpha*diag(Sigma)` (`alpha ~ 0.15`) stabilizes all 14 eigenvalues."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "rl-pillar",
      "card_number": 29,
      "part_number": 2,
      "title": "Distributional & SCPI RL Pillar: Unified Belief, 64-QR & Support Fallback",
      "readme_name": "Distributional & SCPI RL (\"olivie/distributional-scpi-rl\")",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5A · Regime Trajectory HJB, Distributional / Recourse RL & C++20 Runtime",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Unified zero-pickle pre-cutoff architecture pillar (`<= 2023-01-30`; audited across 2,704 session-scenario runs)",
      "compute_profile": "Safetensors + ONNX Opset-17 + C++20 `UnifiedFlowSCPIRecoursePolicyCpp` (`< 1 us` native state/recourse kernel)",
      "source_files": [
        "src/trading_olivie/models/distributional_rl.py",
        "src/trading_olivie/controllers/scpi_rl.py",
        "cpp/include/trading_olivie/flow_and_kinematics.hpp",
        "src/trading_olivie/export/onnx_exporter.py"
      ],
      "benchmark_highlight": "Audited across 2,704 / 2,704 multi-lineage session-scenario replays (0 skipped, 0 execution/clock violations, 0.0 Z2 swap error), uniting Cards 27 (Expectile-IQL) and 28 (SCPI-QR-V2) in zero-pickle Safetensors + C++20.",
      "diagram_svg": "./static/book_cards/rl-pillar.svg",
      "mini_icon_svg": "./static/method_icons/rl-pillar.svg",
      "diagram_title": "Card 29: Distributional & SCPI RL Pillar: Unified Belief, 64-QR & Support Fallback",
      "diagram_desc": "End-to-end Distributional and Supported Counterfactual RL pillar uniting 24-DoF Joseph Kalman filtering, 64-quantile equivariant critics, Mahalanobis support fallback to Teacher_Base, and MPC-QueueSync.",
      "plain_english_summary": "Cards 27 (`iql`) and 28 (`scpi`) introduced two complementary reinforcement-learning breakthroughs — offline 64-quantile `Expectile-IQL` critics and two-stage `1.05 s` stochastic recourse. `rl-pillar` (`olivie/distributional-scpi-rl`) is the **unified production architecture pillar** that packages the `24-DoF` Joseph Kalman filter, the `7`-tier symmetric `DistributionalQuantileRLModel` (supporting `CVaR-25%`, `Expectile-IQL`, and `GRPO` group-relative normalized advantages), the `Mahalanobis` out-of-distribution fallback to `Teacher_Base`, and `5-Stage` `MPC-QueueSync` (which conserves holding and refill timers across `100 ms` round-trip network wire flight!) into a **zero-pickle** (`safetensors` + JSON + ONNX Opset-17 + header-only C++20) stack.",
      "real_world_analogy": "Think of a **modern fly-by-wire aircraft control computer**. Rather than bolting separate experimental boxes into the cockpit, it integrates the inertial Kalman navigator (`24-DoF KF`), turbulence distribution estimator (`64-QR`), two-stage thrust recourse (`SCPI`), network-delay timer sync (`MPC-QueueSync`), and a hard **flight-envelope protection law** that smoothly reverts to normal manual/teacher control (`Teacher_Base`) whenever sensors leave tested air — all compiled into memory-safe, zero-pickle binaries.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Tick-Adaptive Paired Buyer & Mirrored Seller Streams",
          "role": "Normalizes `$0.50` and `$0.10` price grid regimes into tick-invariant log-midpoint and 10-rung queue ratios across `(X, X_mirror)`."
        },
        {
          "step": 2,
          "block": "24-DoF Joseph-PSD Belief State (`0.0` Z2 Swap Error)",
          "role": "Updates `[level, velocity, accel, jerk]` per venue strictly on new quote arrivals, maintaining exact odd/even sign parity (`0.0` swap discrepancy across buyer/seller mirror tests)."
        },
        {
          "step": 3,
          "block": "Unified DistributionalQuantileRLModel (`64` Quantiles, `7` Tiers)",
          "role": "Outputs `64` non-crossing quantiles across `2M + 1 = 7` symmetric action tiers (`-3..+3`), exposing three pluggable policy heads: `CVaR-25%`, `Expectile-IQL`, and `GRPO` group-normalized advantages."
        },
        {
          "step": 4,
          "block": "Mahalanobis Support Envelope & `Teacher_Base` Fallback",
          "role": "Continuously interpolates between RL recourse adjustments and the deterministic Bellman `Teacher_Base` policy via `g_OOD(x) in (0, 1]`, preventing erratic behavior in extreme out-of-support volatility."
        },
        {
          "step": 5,
          "block": "5-Stage `MPC-QueueSync` & Zero-Pickle C++20 Deployment",
          "role": "Tracks in-flight unacknowledged orders (`2 * tau_wire = 100 ms` under `50 ms` one-way delay) without resetting episode hold timers, serialized strictly in `safetensors` + JSON + ONNX Opset-17 (`0` Python `pickle` files)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathcal{A} = \\{-3, -2, -1, 0, +1, +2, +3\\}",
            "meaning": "Seven symmetric discrete action tiers spanning aggressive short (-3), neutral passive (0), and aggressive long (+3)."
          },
          {
            "symbol": "U_\\alpha(x, a) = (1 - \\lambda_{\\mathrm{tail}})\\,\\overline{Q}(x, a) + \\lambda_{\\mathrm{tail}}\\,\\mathrm{CVaR}_{0.25}\\bigl(Q(x, a)\\bigr)",
            "meaning": "Mean-CVaR risk-adjusted action utility blending mean return across all 64 quantiles with worst-quartile (bottom 16 quantiles) tail expectation."
          },
          {
            "symbol": "A_{\\mathrm{GRPO}}(x, a) = \\frac{U_\\alpha(x, a) - \\frac{1}{7}\\sum_{b=-3}^{3} U_\\alpha(x, b)}{\\sqrt{\\frac{1}{7}\\sum_{b=-3}^{3}\\bigl(U_\\alpha(x, b) - \\bar{U}_\\alpha(x)\\bigr)^2 + \\varepsilon^2}}",
            "meaning": "Group-Relative Policy Optimization (GRPO) advantage normalizing across the 7 action tiers at state x without requiring a separate value critic."
          },
          {
            "symbol": "q_{\\mathrm{Teacher}}(x),\\; \\Delta q_{\\mathrm{RL}},\\; g_{\\mathrm{OOD}}(x) \\in (0, 1]",
            "meaning": "Deterministic Bellman baseline target rung, RL critic/recourse rung adjustment, and Mahalanobis conformal support weight."
          },
          {
            "symbol": "q_t^{\\mathrm{eff}} = q_t^{\\mathrm{acked}} + \\sum_{o \\in \\mathcal{O}_{\\mathrm{inflight}}(t)} \\Delta q_o",
            "meaning": "`MPC-QueueSync` effective inventory combining exchange-acknowledged fills (`ack_ns <= t`) with in-flight orders $\\mathcal{O}_{\\mathrm{inflight}}(t)$ still traversing round-trip wire time ($\\mathrm{RTT} = 2\\tau_{\\mathrm{wire}}$)."
          }
        ],
        "equations": [
          {
            "label": "Support-Interpolated Teacher + RL Policy Blending Law",
            "latex": "q_t^{\\star}(x) = \\operatorname{round}_{\\pm 10}\\Bigl(\\, q_{\\mathrm{Teacher}}(x) + g_{\\mathrm{OOD}}(x)\\,\\Delta q_{\\mathrm{RL}}\\bigl(Q_\\theta(x, \\cdot),\\, V_\\psi(x)\\bigr) \\,\\Bigr)",
            "explanation": "Notice the architectural safety property: whenever $g_{\\mathrm{OOD}}(x) \\to 0$ (out-of-support shock or disabled RL head), $q_t^\\star(x)$ collapses identically to the battle-tested deterministic Bellman policy $q_{\\mathrm{Teacher}}(x)$!"
          },
          {
            "label": "Group-Relative Symmetric Action Advantage (`GRPO` Invariance)",
            "latex": "A_{\\mathrm{GRPO}}(-x, -a) = A_{\\mathrm{GRPO}}(x, a) \\quad \\forall a \\in \\{-3,\\dots,+3\\}",
            "explanation": "Because the set of 7 symmetric action tiers $\\{-3,\\dots,+3\\}$ maps onto itself bijectively under $a \\mapsto -a$ and $U_\\alpha(-x, -a) = U_\\alpha(x, a)$, both the 7-action group mean and group standard deviation are strictly invariant under buy/sell swap."
          },
          {
            "label": "MPC-QueueSync Timer & In-Flight Conservation Under Network Delay",
            "latex": "\\Delta q_{\\mathrm{send}}(t) = q_t^{\\star}(x) - \\bigl(q_t^{\\mathrm{acked}} + \\sum_{o \\in \\mathcal{O}_{\\mathrm{inflight}}(t)} \\Delta q_o\\bigr), \\qquad t_{\\mathrm{ep\\_open}}\\text{ preserved across partial refills}",
            "explanation": "Under `50 ms` one-way wire latency (`100 ms` round-trip before `ack_ns` arrives), a naive controller that checks only $q_t^{\\mathrm{acked}}$ sends duplicate orders on every wake during that `100 ms` window! Subtracting in-flight orders $\\mathcal{O}_{\\mathrm{inflight}}(t)$ eliminates duplicate bursts."
          }
        ]
      },
      "algorithm_steps": [
        "**Load Zero-Pickle Artifact Bundle:** Memory-map neural weights from `model.safetensors` (or ONNX Opset-17) and controller/Mahalanobis metadata from `config.json` (`0` arbitrary-code-execution `pickle` files).",
        "**Update Tick-Invariant 24-DoF Joseph KF:** Process newly arrived quotes (`obs_recv_ns > last_obs_recv_ns`) on Queue A and Queue B into kinematic belief vectors.",
        "**Evaluate 7-Tier 64-Quantile Critic:** Compute `Q(x, a, tau_1..64)` via paired `(x, a)` and `(-x, -a)` evaluation, deriving `Mean`, `CVaR-25%`, `Expectile-IQL` advantage, and `GRPO` group-normalized advantage.",
        "**Blend via Mahalanobis Support Envelope:** Compute `g_OOD(x)` and blend the RL recourse/advantage adjustment smoothly onto `q_Teacher(x)`.",
        "**Synchronize In-Flight Queue State (`MPC-QueueSync`):** Deduct already-transmitted unacknowledged orders `O_inflight(t)` before emitting `Delta q_send(t)`, preserving `t_ep_open` across partial `1.05 s` slices."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef grpo_action_advantage(q_64: np.ndarray, tail_weight: float = 0.25, eps: float = 1e-6) -> np.ndarray:\n    # q_64: [T, 7, 64] non-crossing quantiles across 7 symmetric action tiers (-3..+3)\n    q_mean = np.mean(q_64, axis=-1)            # [T, 7]\n    q_cvar25 = np.mean(q_64[:, :, :16], axis=-1)  # [T, 7] worst-quartile average\n    util = (1.0 - tail_weight) * q_mean + tail_weight * q_cvar25\n    grp_mu = np.mean(util, axis=-1, keepdims=True)\n    grp_sd = np.sqrt(np.mean((util - grp_mu) ** 2, axis=-1, keepdims=True) + eps * eps)\n    return (util - grp_mu) / grp_sd\n\nclass MPCQueueSyncLedger:\n    def __init__(self) -> None:\n        self.q_acked: int = 0\n        self.inflight: list[tuple[int, int]] = []  # [(expected_ack_ns, delta_q)]\n        self.ep_open_ns: int | None = None\n\n    def on_ack_poll(self, now_ns: int, newly_acked_dq: int) -> None:\n        prev_eff = self.effective_q()\n        self.q_acked += newly_acked_dq\n        self.inflight = [(t_ack, dq) for (t_ack, dq) in self.inflight if t_ack > now_ns]\n        if prev_eff == 0 and self.effective_q() != 0:\n            self.ep_open_ns = now_ns\n        elif self.effective_q() == 0:\n            self.ep_open_ns = None\n\n    def effective_q(self) -> int:\n        return self.q_acked + sum(dq for _, dq in self.inflight)\n\n    def plan_order(self, now_ns: int, q_teacher: int, dq_rl: float,\n                   g_ood: float, rtt_ns: int = 100_000_000) -> int:\n        q_star = int(np.clip(round(q_teacher + g_ood * dq_rl), -10, 10))\n        dq_send = q_star - self.effective_q()  # Prevents duplicate firing during 100 ms RTT!\n        if dq_send != 0:\n            self.inflight.append((now_ns + rtt_ns, dq_send))\n        return dq_send",
      "pros": [
        "**Strictly pickle-free security & portability** (`safetensors` + JSON + ONNX Opset-17 + header-only C++20 `UnifiedFlowSCPIRecoursePolicyCpp`).",
        "`MPC-QueueSync` eliminates duplicate in-flight order bursts under `50 ms` one-way (`100 ms` RTT) network latency and preserves episode holding timers across partial slices.",
        "Audited across `2,704 / 2,704` multi-lineage session-scenario replays with `0` skipped sessions, `0` execution violations, and exact `0.0` `Z2` mirror swap error."
      ],
      "cons": [
        "Fitted on multi-day pre-cutoff trajectories (`<= 2023-01-30`), so the default checkpoint is outside the strict single-day (`2023-01-30`) benchmark class.",
        "Maintaining 7-tier × 64-quantile heads (`448` output logits per wake) is heavier than a scalar linear head, motivating ONNX Opset-17 / C++20 compilation for sub-millisecond production latency.",
        "When `g_OOD -> 0` on extreme outlier days, performance simplifies to `Teacher_Base` rather than inventing untested actions."
      ],
      "conclusion": "`rl-pillar` demonstrates how research RL prototypes become auditable systems engineering: unify belief filtering, 64-quantile risk critics, conformal fallback, and in-flight wire accounting inside zero-pickle C++20/ONNX artifacts.",
      "student_qa": [
        {
          "question": "Why ban Python `pickle` / `torch.load` checkpoints in favor of `safetensors` + JSON + ONNX?",
          "answer": "Python's `pickle` format is a stack virtual machine capable of executing arbitrary shell code during deserialization, and breaks whenever internal Python module paths refactor! `safetensors` stores pure flat IEEE-754 byte buffers with a JSON header, allowing both Python and zero-allocation C++20 to memory-map weights safely."
        },
        {
          "question": "What bug occurs at `50 ms` latency if a controller compares `q_star` against `q_acked` instead of `q_acked + sum(inflight)`?",
          "answer": "Suppose `q_acked = 0` and `q_star = +2` at `t = 0 ms`. You transmit `+2`, which takes `50 ms` to reach the exchange and another `50 ms` for the fill receipt (`ack_ns = 100 ms`) to return. If quotes arrive at `t = 15 ms, 30 ms, 45 ms`, `q_acked` is STILL `0` — so a naive controller transmits `+2` four times in a row and wakes up holding `+8`! Tracking `O_inflight` prevents double-sending."
        },
        {
          "question": "When would an engineer select the `GRPO` head over the `Expectile-IQL` head inside `rl-pillar`?",
          "answer": "`GRPO` normalizes utilities directly across the `7` discrete actions at a single state `x` (`mean 0, std 1`), making its advantage scale invariant to session-wide shifts in absolute return magnitude without needing a separate `V_psi(x)` network; `Expectile-IQL` is preferred when state-to-state Bellman bootstrapping across multi-step horizons dominates."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "runtime",
      "card_number": 30,
      "part_number": 2,
      "title": "ONNX Opset-17 Compiler & C++20 vs Python 3-Clock Latency Architecture",
      "readme_name": "C++20 vs Python Study",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5A · Regime Trajectory HJB, Distributional / Recourse RL & C++20 Runtime",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Cross-cutting compiler & hardware timing study across all 34 registered model architectures (zero retraining)",
      "compute_profile": "0.792 us p50 native C++20 kernels | 3.719 us/ev batched (672.7 us N=1) C++20 ONNX | 92.91 ms paired Python N6 wrapper",
      "source_files": [
        "src/trading_olivie/export/onnx_exporter.py",
        "cpp/include/trading_olivie/onnx_model_runner.hpp",
        "cpp/include/trading_olivie/flow_and_kinematics.hpp",
        "cpp/include/trading_olivie/calibrator_and_dp.hpp"
      ],
      "benchmark_highlight": "At $\\tau_{\\mathrm{compute}} = 0$, C++20 and Python produce identical SHA-256 fill ledgers (0 / 170,265 wakes within `1e-5 bp` of hurdle); on the realistic 3-clock simulator, cutting compute delay from PyTorch+GC to `25 us` lifts 26-session `adaptive_5m` Base from +8.6353 BTC to +11.5181 BTC.",
      "diagram_svg": "./static/book_cards/runtime.svg",
      "mini_icon_svg": "./static/method_icons/runtime.svg",
      "diagram_title": "Card 30: ONNX Opset-17 Compiler & C++20 vs Python 3-Clock Latency Architecture",
      "diagram_desc": "Production compilation and benchmarking pipeline separating 0.79 us zero-allocation C++20 state kernels, ONNX Runtime Opset-17 neural graphs (3.7 us/event batched, 673 us single-wake), and 92.9 ms Python wrappers on the 3-clock simulator.",
      "plain_english_summary": "Suppose a research paper claims '3.7 microsecond C++ latency', blurring a tiny 10-line math kernel with a 6-model neural ensemble! And how much real money does Python's interpreter overhead and garbage-collection (`GC`) pause actually cost on a moving waiting line? `runtime` answers both questions with rigorous systems engineering. First, `onnx_exporter.py` compiles **all 34 registered model families** (including recurrent state-space scans and decision-tree ensembles) into pure static **ONNX Opset-17** graphs with zero Python callbacks. Second, it strictly separates **three timed hardware workloads** on Apple M3 Pro (`0.79 µs` zero-allocation C++20 state kernels, `3.72 µs/ev` batched / `672.7 µs` single-wake C++20 ONNX Runtime, and `92.91 ms` paired Python N6 wrappers). Third, it couples measured wall-clock latency directly into the **3-clock exchange simulator** (`t_exec = t_recv + tau_compute + tau_wire`) to measure exact quote-decay cost!",
      "real_world_analogy": "Picture a **robotic sorting arm over a fast factory conveyor belt**. If you pause the conveyor belt while the computer thinks (`tau_compute = 0`), a slow Python script and a compiled C++20 binary grab the **exact same item (`identical SHA-256 ledger`)**. When the belt runs at full speed, however, a `9.5 ms` Python garbage-collection freeze means the target item has already rolled past the claw before the arm closes!",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Universal ONNX Opset-17 Graph Compiler (`34 / 34` Architectures)",
          "role": "Rewrites sequential recurrent loops as semigroup-identity-padded `(I, 0)` Hillis-Steele parallel scans (`1 <= T <= 16,384`, zero `Loop` ops) and compiles decision trees into 3D batched GEMM tensors with IEEE-754 downward-rounded `float32` split thresholds."
        },
        {
          "step": 2,
          "block": "Three Strictly Separated Timed Hardware Workloads",
          "role": "Benchmarks (A) `alignas(64)` zero-heap-allocation C++20 flow/KF/QVI kernels (`0.792 µs` p50, `1.542 µs` p99), (B) stack-allocated C++20 `OnnxModelRunner` (`3.719 µs/event` at `N=256`; `672.7 µs` single-wake `1`-member vs `1,334.9 µs` PyTorch+GC with `9.52 ms` p99.9 GC tail), and (C) paired Python `N6` wrappers (`92.91 ms`)."
        },
        {
          "step": 3,
          "block": "Compute-Coupled 3-Clock Exchange Simulator",
          "role": "Advances submission clock `t_sub = max(t_recv, t_core_free) + tau_compute`, execution clock `t_exec = t_sub + tau_wire`, and receipt clock `t_ack = t_sub + 2 * tau_wire`, buffering fills losslessly if the single compute core is still busy."
        },
        {
          "step": 4,
          "block": "Bit-Exact Parity (`tau = 0`) & Quote-Decay Ledger (`tau > 0`)",
          "role": "Proves numerical equivalence at `tau_compute = 0` (`max |Delta edge| <= 3.1e-6 bp`, identical `fill_sha256`), then isolates pure latency decay across realistic `tau_compute` profiles."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathbf{h}_t \\in \\mathbb{R}^d,\\quad (\\mathbf{A}_t, \\mathbf{b}_t) \\circ (\\mathbf{A}_s, \\mathbf{b}_s) = (\\mathbf{A}_t \\mathbf{A}_s,\\; \\mathbf{A}_t \\mathbf{b}_s + \\mathbf{b}_t)",
            "meaning": "Recurrent state vector and associative affine semigroup composition with identity $(\\mathbf{I}, \\mathbf{0})$ unrolling length-$T$ scans in $K = \\lceil \\log_2 T \\rceil$ parallel SIMD stages."
          },
          {
            "symbol": "\\theta_{32}^{\\downarrow} = \\operatorname{nextafter}\\bigl(\\mathrm{float32}(\\theta_{64}),\\, -\\infty\\bigr)\\;\\text{if }\\mathrm{float64}\\bigl(\\mathrm{float32}(\\theta_{64})\\bigr) > \\theta_{64}",
            "meaning": "1-ULP (Unit in the Last Place, smallest gap between adjacent float32 numbers) downward rounding of float64 tree thresholds so float32 $(x \\le \\theta_{32}^{\\downarrow})$ matches $(x \\le \\theta_{64})$."
          },
          {
            "symbol": "\\mathbf{P}_t \\in \\{-1, 0, +1\\}^{M \\times L},\\quad c_{\\mathrm{left}}(\\ell) \\in \\mathbb{Z}_+",
            "meaning": "Hummingbird root-to-leaf signed path incidence matrix (`+1` left child, `-1` right child, `0` off-path) for tree $t$ and count of required left-turns $c_{\\mathrm{left}}(\\ell)$ to reach leaf $\\ell$."
          },
          {
            "symbol": "t_{\\mathrm{recv},k} \\le t_{\\mathrm{start},k} \\le t_{\\mathrm{sub},k} \\le t_{\\mathrm{exec},k} \\le t_{\\mathrm{ack},k},\\; t_{\\mathrm{free},k-1}",
            "meaning": "Causally ordered nanosecond timestamps (quote arrival, CPU start after previous wake frees core at $t_{\\mathrm{free},k-1}$, order send, exchange match, and fill-ack receipt)."
          },
          {
            "symbol": "\\tau_{\\mathrm{comp}},\\, \\tau_{\\mathrm{wire}} \\ge 0",
            "meaning": "Measured local wall-clock model + controller compute latency and one-way network fiber/gateway flight time."
          }
        ],
        "equations": [
          {
            "label": "Identity-Padded Hillis-Steele Parallel Prefix Scan (ONNX Loop-Free Recurrence)",
            "latex": "\\mathbf{h}_t = \\mathbf{A}_t \\mathbf{h}_{t-1} + \\mathbf{b}_t \\iff (\\mathbf{A}_{1:t}, \\mathbf{b}_{1:t}) = (\\mathbf{A}_t, \\mathbf{b}_t) \\circ \\dots \\circ (\\mathbf{A}_1, \\mathbf{b}_1), \\qquad (\\mathbf{I}, \\mathbf{0}) \\circ (\\mathbf{A}, \\mathbf{b}) = (\\mathbf{A}, \\mathbf{b})",
            "explanation": "ONNX `Loop` operators disable SIMD graph fusion and run 10-30x slower! Padding dynamic sequence length $T \\le 2^K = 16{,}384$ on the left with the exact semigroup identity $(\\mathbf{I}, \\mathbf{0})$ executes any recurrence in $K = 14$ static vector stages with zero `Loop` nodes."
          },
          {
            "label": "IEEE-754 Float32 Threshold Rounding & Hummingbird 3D GEMM Tree Routing",
            "latex": "g_{t,u}(\\mathbf{x}) = \\mathbb{I}\\bigl[x_{f(t,u)} \\le \\theta_{32,t,u}^{\\downarrow}\\bigr], \\qquad a_{t,\\ell}(\\mathbf{x}) = \\operatorname{ReLU}\\!\\Bigl(\\sum_{u=1}^{M} g_{t,u}(\\mathbf{x})\\,P_{t,u,\\ell} - \\bigl(c_{\\mathrm{left}}(t,\\ell) - 1\\bigr)\\Bigr) \\in \\{0, 1\\}",
            "explanation": "Downward 1-ULP rounding $\\theta_{32}^{\\downarrow}$ prevents upward float32 rounding from misrouting boundary values $x == \\mathrm{round\\_up}(\\theta_{64})$. Multiplying boolean vector $\\mathbf{g}_t \\in \\{0, 1\\}^M$ by incidence matrix $\\mathbf{P}_t \\in \\{-1, 0, +1\\}^{M \\times L}$ achieves $c_{\\mathrm{left}}(t,\\ell)$ ONLY on the unique active leaf ($a_{t,\\ell} = 1$, all other leaves $\\le c_{\\mathrm{left}} - 1 \\implies 0$ after `ReLU`)!"
          },
          {
            "label": "Single-Core Busy-Queue 3-Clock Execution Coupling",
            "latex": "t_{\\mathrm{start},k} = \\max\\bigl(t_{\\mathrm{recv},k},\\; t_{\\mathrm{free},k-1}\\bigr), \\quad t_{\\mathrm{sub},k} = t_{\\mathrm{start},k} + \\tau_{\\mathrm{comp},k}, \\quad t_{\\mathrm{exec},k} = t_{\\mathrm{sub},k} + \\tau_{\\mathrm{wire}}, \\quad t_{\\mathrm{ack},k} = t_{\\mathrm{sub},k} + 2\\tau_{\\mathrm{wire}}",
            "explanation": "If Python takes `92.9 ms` on wake $k-1$ while new quotes arrive every `5 ms`, wake $k$ cannot magically start at $t_{\\mathrm{recv},k}$ on the same CPU thread — it waits until $t_{\\mathrm{free},k-1} = t_{\\mathrm{sub},k-1}$, quantifying real single-core queueing delay."
          }
        ]
      },
      "algorithm_steps": [
        "**Compile Model to ONNX Opset-17:** Replace recurrent scans with `(I, 0)`-padded Hillis-Steele stages, compile trees via downward-rounded `float32` Hummingbird 3D GEMM (`ReLU((g @ P) - (c_left - 1))`), bake paired `Z2` projection into the graph, and check `max |y_pt - y_onnx| < 1e-5`.",
        "**Execute Zero-Allocation C++20 Kernels:** Run `alignas(64)` stack-only `OrderFlowImbalanceTrackerCpp`, `MultivariateKinematicFilterCpp`, and `BellmanQVIDPControllerCpp` (`0` `malloc`/`new` calls on the hot path).",
        "**Run Stack-Allocated `OnnxModelRunner`:** Bind caller buffers directly into stack `Ort::Value` handles (`std::array<const char*, 8>`) and invoke SIMD-fused ONNX Runtime.",
        "**Couple Measured Latency into 3-Clock Replay:** Feed empirical `(p50, p99, p99.9)` compute durations `tau_comp` into the single-core 3-clock simulator and compare SHA-256 fill hashes at `tau_comp = 0` vs realistic `tau_comp > 0`."
      ],
      "reimplementation_pseudocode": "import math\nimport numpy as np\n\ndef exact_f32_downward_threshold(th_f64: float) -> np.float32:\n    # Preserves (x_f32 <= th_f64) <==> (x_f32 <= th_f32) for EVERY float32 input x_f32!\n    t32 = np.float32(th_f64)\n    return np.nextafter(t32, np.float32(-math.inf)) if float(t32) > th_f64 else t32\n\ndef hummingbird_3d_gemm_trees(\n    x_f32: np.ndarray, split_feat: np.ndarray, thresh_f32: np.ndarray,\n    p_mat_3d: np.ndarray, req_left_m1: np.ndarray, w_out: np.ndarray, b_out: np.ndarray,\n) -> np.ndarray:\n    # Branch-free ONNX Opset-17 tree evaluation (_VectorizedGBDTSingleView):\n    # p_mat_3d: [T, M, L] in {-1, 0, +1}, req_left_m1: [T, 1, L] = c_left - 1\n    t_cnt, m_splits, l_leaves = p_mat_3d.shape\n    go_left = (x_f32[:, split_feat] <= thresh_f32[None, :]).astype(np.float32)  # [N, T*M]\n    g_3d = np.transpose(go_left.reshape(-1, t_cnt, m_splits), (1, 0, 2))        # [T, N, M]\n    leaf_act_3d = np.maximum(0.0, np.matmul(g_3d, p_mat_3d) - req_left_m1)      # [T, N, L] one-hot!\n    leaf_act = np.transpose(leaf_act_3d, (1, 0, 2)).reshape(-1, t_cnt * l_leaves)\n    return leaf_act @ w_out + b_out[None, :]\n\ndef hillis_steele_affine_scan(a_seq: np.ndarray, b_seq: np.ndarray) -> np.ndarray:\n    t_len, d = a_seq.shape\n    k_steps = int(math.ceil(math.log2(max(1, t_len))))\n    n_pad = 1 << k_steps\n    a = np.ones((n_pad, d), dtype=a_seq.dtype)   # Left-pad exact identity (a = 1, b = 0)\n    b = np.zeros((n_pad, d), dtype=b_seq.dtype)\n    a[n_pad - t_len :], b[n_pad - t_len :] = a_seq, b_seq\n    for s in range(k_steps):\n        st = 1 << s\n        a_prev, b_prev = a[:-st].copy(), b[:-st].copy()\n        b[st:] = a[st:] * b_prev + b[st:]\n        a[st:] = a[st:] * a_prev\n    return b[n_pad - t_len :]\n\ndef three_clock_wake_step(t_recv_ns: int, t_core_free_ns: int,\n                          tau_comp_ns: int, tau_wire_ns: int) -> tuple[int, int, int, int]:\n    t_sub = max(t_recv_ns, t_core_free_ns) + tau_comp_ns\n    return t_sub, t_sub + tau_wire_ns, t_sub + 2 * tau_wire_ns, t_sub",
      "pros": [
        "Eliminates misleading 'apples-to-oranges' latency claims by reporting native C++20 state kernels (`0.792 µs`), ONNX neural graphs (`3.72 µs` batched / `672.7 µs` single-wake), and paired Python wrappers (`92.91 ms`) side-by-side.",
        "Proves exact mathematical equivalence at `tau_compute = 0` (`identical fill_sha256` across `170,265` wakes), isolating pure physical quote-decay from floating-point bugs.",
        "Eliminates Python garbage-collection tail spikes (`9.52 ms` `p99.9` in PyTorch+GC vs deterministic `873 µs` `p99` in C++20 ONNX), recovering `+2.88 BTC` of 26-session Base return otherwise lost to compute delay."
      ],
      "cons": [
        "Left-padding sequences up to `2^K` in Hillis-Steele scans trades extra parallel SIMD FLOPs (`O(T log T)`) to eliminate sequential `O(T)` loop launch overhead.",
        "Hummingbird 3D GEMM tree evaluation evaluates all `8` leaves in parallel SIMD matrices (`O(num_trees * num_leaves)`), which is ideal for shallow `depth <= 4` trees and memory-heavy for deep `depth >= 10` trees.",
        "Maintaining header-only C++20 parity tests alongside Python requires running automated cross-language conformance suites on every controller change."
      ],
      "conclusion": "`runtime` bridges quantitative research and systems engineering: compile dynamic models into loop-free ONNX Opset-17 + `alignas(64)` C++20, verify bit-identical decisions at zero delay, and price every millisecond of compute delay honestly on the 3-clock simulator.",
      "student_qa": [
        {
          "question": "Why pad `(I, 0)` on the **left** of the sequence `[0 .. n_pad - T - 1]` instead of on the right?",
          "answer": "Either left-padding or right-padding with `(I, 0)` leaves the valid slice unchanged because `(I, 0)` is a two-sided identity (`(A, b) o (I, 0) = (I, 0) o (A, b) = (A, b)`)! Left-padding is especially convenient when exporting fixed-window trailing ring buffers where the most recent event always sits at the final index `[-1]`."
        },
        {
          "question": "How can two runtimes with `3.1e-6 bp` (`float32` vs `float64`) numerical difference still produce the **exact same SHA-256 fill hash** across `170,265` wakes?",
          "answer": "Because discrete Bellman QVI actions flip only when an edge crosses a switching boundary! Across all `170,265` audited wakes, zero wakes fell inside the tiny `±1e-5 bp` sliver around a hurdle, so every discrete `$100k` order timestamp, side, and size matched identically."
        },
        {
          "question": "Why does Python's `9.52 ms` `p99.9` garbage-collection spike hurt disproportionately more than a constant `1 ms` average delay?",
          "answer": "Queue wakes cluster intensely during fast price bursts (hundreds of events per second), which is *also* when temporary Python tensor allocations trigger generational GC sweeps! A `9.5 ms` freeze right inside a burst stalls `t_core_free_ns` across multiple queued wakes simultaneously, causing the controller to hit stale prices."
        },
        {
          "question": "In Hummingbird-style 3D GEMM tree compilation (`_VectorizedGBDTSingleView`), how do you turn an `if/else` decision tree of depth 3 into pure matrix multiplication + comparison with zero branching in ONNX Opset-17?",
          "answer": "For each tree $t$ with $M \\le 7$ internal split nodes and $L \\le 8$ leaves, build a static incidence tensor `P[t, u, l]` (`shape [T, M, L]`, `~3.5 MB` for 900 trees instead of a `3.0 GB` 2D block-diagonal matrix) with $+1$ if leaf $l$'s path goes **left** at internal node $u$, $-1$ if it goes **right**, and `0` if node $u$ is off leaf $l$'s path, and store $c_{\\mathrm{left}}(t, l) - 1$ (the required count of left-turns minus `1`). At inference, evaluate all boolean split comparisons in one flat vector `g = float32(x[:, split_feat] <= thresh_f32)`. In the batched 3D GEMM `g_3d @ P_3d`, the unique leaf $l^\\star$ whose entire root-to-leaf path matches `g` scores $+1$ on every left-turn and `0` on every right-turn (`0 * -1 = 0`), summing to **exactly $c_{\\mathrm{left}}(t, l^\\star)$**, whereas every non-matching leaf misses at least one turn (losing $+1$ or incurring `1 * (-1) = -1`) and scores $\\le c_{\\mathrm{left}}(t, l) - 1$! Applying `ReLU((g_3d @ P_3d) - (c_left - 1))` produces an exact one-hot vector (`1.0` on $l^\\star$, `0.0` on all other 7 leaves, with dummy padded leaf slots set to `req_m1 = +1.0` so `ReLU(0 - 1) = 0`), which multiplies `W_out` (`leaf_values @ SVD_basis`) with zero `if/else` branches!"
        }
      ],
      "is_top10": false
    },
    {
      "slug": "ref9",
      "card_number": 31,
      "part_number": 2,
      "title": "Published 1-Day Reference Ensemble (9 Neural/DE/Linear Families)",
      "readme_name": "Published 1-Day Champion (9 fam, Matched Recorded-Tick Ref)",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5B · 1-Day Reference Ensemble & Sign-Symmetric Bagged Trees",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Strict 1-day fit on `2023-01-30` ONLY (6 purged blocks, 450 s embargo; eligible 1-day yardstick)",
      "compute_profile": "9 families x 6 purged fold checkpoints = 54 smooth models + frozen linear calibrator + 1D Bellman QVI",
      "source_files": [
        "src/trading_olivie/selection/catalog.py",
        "src/trading_olivie/autodrive/forecasts.py",
        "src/trading_olivie/autodrive/scores.py",
        "src/trading_olivie/models/family_ensemble.py"
      ],
      "benchmark_highlight": "Matched single-day (`2023-01-30` only) recorded-tick reference on Manifest-$0.10 Exch-AsOf: +6.8153 BTC (2023-01-30 held-block Sum4), +1.8617 BTC (2023-02-01 Sum4), +17.4664 BTC L26 1s Sum4 (+10.0146 Base, +15.3201 3s, +1.7149 Cap25 Base).",
      "diagram_svg": "./static/book_cards/ref9.svg",
      "mini_icon_svg": "./static/method_icons/ref9.svg",
      "diagram_title": "Card 31: Published 1-Day Reference Ensemble (9 Neural/DE/Linear Families)",
      "diagram_desc": "Frozen 9-family 1-day baseline blending PDE, continuous-time SSM, WaveNet, SwiGLU, and Ridge bags through a static linear calibrator on the recorded-tick exchange clock.",
      "plain_english_summary": "Suppose you are allowed to fit all parameters on **one single 24-hour day (`2023-01-30`)** — zero later days, zero news feeds, and zero intraday recalibration — and must then run untouched across 26 sessions spanning three years (`2023–2026`), including an exchange price-grid change from `$0.50` to `$0.10`! `ref9` is the published **9-family single-day reference ensemble** that anchors every 1-day study in Parts II and III. It partitions `2023-01-30` into `6` contiguous time blocks separated by two-sided **`450 s` embargo gaps** (`300 s` label horizon + `150 s` feature memory), fits `6` bagged checkpoints for each of **9 diverse continuous model families** (2D ADI-Prony diffusion, Liquid SSM, Rough Hawkes WaveNet, Fokker-Planck, Underdamped Oscillator, Kramers-Langevin DE, Telegrapher PDE, Homogeneous SwiGLU MLP, and Ridge-Langevin — notably **zero decision trees**), maps their pre-set blend through a **frozen two-parameter line** `e = a_0 + b_0 * s`, and executes via single-queue Bellman QVI (switching-cost comfort-band dynamic programming).",
      "real_world_analogy": "Think of calibrating **nine different physical instruments** (a pendulum, a wave tank, a thermal diffuser, an acoustic resonator, etc.) during a **single Monday lab session (`2023-01-30`)**, sealing their dials in epoxy (`a_0 + b_0 * s`), and using their weighted consensus as the official **reference clock** against which every newly invented sensor (`tree_lin`, `XL`, student distillations) must prove itself under identical conditions.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Single-Day `2023-01-30` Tape & 6-Block `450 s` Purged Split",
          "role": "Divides `2023-01-30` (`T = 186,331` events) into 6 contiguous time blocks and purges `450 s` on each boundary (`300 s` forward target + `150 s` trailing feature memory) so validation blocks share zero overlapping paths."
        },
        {
          "step": 2,
          "block": "9 Smooth Physics, SSM, WaveNet & Linear Families (`54` Models)",
          "role": "Evaluates 6-fold bags of `homog_swiglu_mlp`, `adi_prony`, `homog_liquid_ssm`, `rough_hawkes_wavenet`, `fokker_planck_km`, `uddo_physres`, `ridge_langevin`, `kramers_langevin_de`, and `telegrapher_advection_pde`."
        },
        {
          "step": 3,
          "block": "Pre-Set Family Simplex & Frozen Linear Calibrator (`e = a_0 + b_0 * s`)",
          "role": "Combines standardized family scores with static weights fitted strictly on `2023-01-30` purged out-of-fold predictions and maps to basis-point edges via a frozen affine line (zero intraday drift)."
        },
        {
          "step": 4,
          "block": "Stationary Single-Queue Bellman QVI (`1s` & `3s` Memory)",
          "role": "Runs identical discrete `$100k` single-queue QVI execution on the recorded-tick exchange clock (`Manifest $0.10` post-Aug-2024, `$0.50` pre-Aug-2024) under `1 s` and `3 s` liquidity depletion memory."
        },
        {
          "step": 5,
          "block": "Matched 1-Day Yardstick (`+17.4664 BTC` L26 1s Sum4)",
          "role": "Serves as the apple-to-apples control baseline on the exact same recorded-tick harness for Cards 32–50, exposing both its uncapped strength (`+10.0146` Base) and high-turnover volume-cap sensitivity (`48.5%` share -> `+1.7149` Cap25)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathcal{F}_9 = \\{f_1,\\dots,f_9\\},\\quad K_{\\mathrm{bag}} = 6",
            "meaning": "The 9 smooth neural, differential-equation, and linear model families, each bagged across 6 purged time-block folds (54 checkpoints total)."
          },
          {
            "symbol": "\\mathcal{B}_b \\subset \\mathcal{T}_{2023\\text{-}01\\text{-}30},\\quad \\tau_{\\mathrm{embargo}} = 300\\,\\mathrm{s} + 150\\,\\mathrm{s} = 450\\,\\mathrm{s}",
            "meaning": "Contiguous held-out validation block $b \\in \\{1,\\dots,6\\}$ on `2023-01-30` and two-sided `450 s` purge buffer removing overlapping `300 s` return windows and `150 s` feature memory."
          },
          {
            "symbol": "s_t^{(k)},\\; \\hat{\\sigma}_k^{\\mathrm{OOF}} > 0,\\; w_k \\ge 0",
            "meaning": "Paired sign-antisymmetric 6-fold bag prediction of family $k$, its `2023-01-30` purged out-of-fold (OOF) standard deviation, and pre-set family simplex weight $w_k$."
          },
          {
            "symbol": "(a_0, b_0) \\in \\mathbb{R}^2,\\quad b_0 > 0",
            "meaning": "Frozen intercept and positive slope of the `JointLeverageCalibrator` fitted once on `2023-01-30` out-of-fold predictions and never updated on later days."
          }
        ],
        "equations": [
          {
            "label": "Two-Sided 450 s Purged Block-Bagging Disjointness Condition",
            "latex": "\\mathcal{T}_{\\mathrm{train}}^{(b)} = \\bigl\\{\\, t \\in \\mathcal{T}_{2023\\text{-}01\\text{-}30} \\;:\\; \\operatorname{dist}\\bigl(t,\\, \\mathcal{B}_b\\bigr) > 450\\,\\mathrm{s} \\,\\bigr\\}, \\qquad b \\in \\{1,\\dots,6\\}",
            "explanation": "Ordinary random row splitting leaks heavily on 1-second time series because $t = 100.0\\,\\mathrm{s}$ and $t = 100.5\\,\\mathrm{s}$ share `299.5 s` of their `300 s` forward return! Excising `450 s` around held-out block $\\mathcal{B}_b$ prevents memorization of overlapping trajectories."
          },
          {
            "label": "9-Family Sign-Odd Blend & Frozen Affine Edge Calibration",
            "latex": "s_t^{\\mathrm{ref9}} = \\sum_{k=1}^{9} w_k\\,\\frac{s_t^{(k)}}{\\hat{\\sigma}_k^{\\mathrm{OOF}}}, \\qquad \\hat{e}_t^{\\mathrm{ref9}} = a_0 + b_0\\,s_t^{\\mathrm{ref9}} \\quad \\bigl(\\text{with } a_0 = 0\\text{ on odd directional edges}\\bigr)",
            "explanation": "Standardizing each family by its `2023-01-30` out-of-fold scale $\\hat{\\sigma}_k^{\\mathrm{OOF}}$ puts PDE, SSM, WaveNet, and Ridge outputs into common dimensionless units; frozen slope $b_0$ converts dimensionless z-scores into basis points with zero online drift."
          },
          {
            "label": "Matched Harness Difference Identity (`Delta vs ref9`)",
            "latex": "\\Delta_{d}(M,\\, \\mathrm{ref9}) = \\mathrm{PnL}_d^{\\mathrm{Exch\\text{-}AsOf}}(M) - \\mathrm{PnL}_d^{\\mathrm{Exch\\text{-}AsOf}}(\\mathrm{ref9}), \\qquad d \\in \\mathcal{L}_{26}",
            "explanation": "Running ref9 on the exact same recorded-tick Manifest-$0.10 Exch-AsOf simulator removes harness-version shifts (which previously differed from older fixed-$0.50 tables), giving a clean paired difference on every day d."
          }
        ]
      },
      "algorithm_steps": [
        "**Partition `2023-01-30` with `450 s` Embargo:** Split the single fit day into `6` contiguous blocks and drop training events within `450 s` of the held-out block's start or end.",
        "**Train 9 Diverse Smooth Families (`54` Checkpoints):** Fit `6` fold models per family across the 9 PDE, continuous-time SSM, WaveNet, SwiGLU, and Ridge-Langevin architectures.",
        "**Fit OOF Family Scale & Frozen Linear Slope:** Assemble stitched out-of-fold predictions `s_OOF^{(k)}` on `2023-01-30`, standardize each family, combine via simplex weights `w_1..w_9`, and fit the positive affine slope `b_0`.",
        "**Evaluate Paired Buyer/Seller Views on Later Days:** For any later session (`2023–2026`), run all 54 frozen checkpoints on `(x_buy, x_sell)`, antisymmetrize `0.5 * (f(x_buy) - f(x_sell))`, and multiply by `b_0`.",
        "**Execute Stationary Single-Queue QVI:** Feed calibrated edges into the frozen single-queue BitMEX Bellman QVI controller under `1 s` and `3 s` liquidity memory (`23:50 UTC` flatten)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef make_purged_6block_masks(timestamps_s: np.ndarray, n_blocks: int = 6,\n                             embargo_s: float = 450.0) -> list[tuple[np.ndarray, np.ndarray]]:\n    t0, t1 = float(timestamps_s[0]), float(timestamps_s[-1])\n    edges = np.linspace(t0, t1 + 1e-6, n_blocks + 1)\n    splits: list[tuple[np.ndarray, np.ndarray]] = []\n    for b in range(n_blocks):\n        lo, hi = edges[b], edges[b + 1]\n        val_mask = (timestamps_s >= lo) & (timestamps_s < hi)\n        # Purge 450 s (300 s forward label + 150 s trailing feature memory) on both sides\n        train_mask = (timestamps_s < lo - embargo_s) | (timestamps_s >= hi + embargo_s)\n        splits.append((train_mask, val_mask))\n    return splits\n\ndef fit_frozen_odd_calibrator(s_oof: np.ndarray, y_realized_bp: np.ndarray,\n                              ridge_l2: float = 1e-2) -> float:\n    # Zero-intercept odd linear calibrator: e_hat = b_0 * s (enforces e_hat(-s) = -e_hat(s)!)\n    denom = float(np.mean(s_oof * s_oof) + ridge_l2)\n    b0 = float(np.mean(s_oof * y_realized_bp)) / denom\n    return max(0.0, b0)\n\ndef ref9_predict_edges_bp(family_bag_preds_buy: np.ndarray, family_bag_preds_sell: np.ndarray,\n                          oof_scales: np.ndarray, fam_weights: np.ndarray, b0_slope: float) -> np.ndarray:\n    # family_bag_preds_*: [9 families, 6 folds, T, H]\n    odd_fam = 0.5 * np.mean(family_bag_preds_buy - family_bag_preds_sell, axis=1)  # [9, T, H]\n    normed = odd_fam / np.maximum(oof_scales[:, None, None], 1e-6)\n    s_blend = np.einsum(\"f,fth->th\", fam_weights, normed)\n    return b0_slope * s_blend",
      "pros": [
        "Fitted **strictly on a single day (`2023-01-30`)** with zero news dependencies and zero intraday parameter drift, yet sustains `+17.4664 BTC` `1s` Sum4 (`+10.0146` Base, `+15.3201` `3s`) across 26 multi-year sessions.",
        "Combining 9 structurally distinct continuous operator families (PDEs, SSMs, WaveNet, SwiGLU, Ridge) cancels idiosyncratic single-family inductive biases.",
        "Provides a rock-solid, SHA-256-reproducible benchmark baseline on the exact recorded-tick `Manifest-$0.10 Exch-AsOf` harness."
      ],
      "cons": [
        "Contains **zero decision-tree families**: smooth neural/linear operators can extrapolate aggressively on extreme volatility spikes (`2024–2025`), pushing uncapped market volume share to `48.5%` and compressing `25%`-volume-capped Base return to `+1.7149 BTC` (vs `+4.3560 BTC` for `tree_lin`!).",
        "Under `50 ms + 5.0 bp` Combined Stress, high turnover leaves almost zero buffer (`+0.0168 BTC` across 26 sessions vs `+1.5782 BTC` once blended `3 : 1` with `tree_lin`).",
        "Evaluating `54` neural/PDE checkpoints per wake is ~100x slower on CPU than a single compiled tree tensor (`0.28 ms`)."
      ],
      "conclusion": "`ref9` is the indispensable 1-day scientific baseline of the book: strong uncapped directional power from 9 smooth physics/neural families, while visibly revealing the turnover and volume-cap ceiling that motivates sign-symmetric trees (`Card 32`), cross-family blending (`Card 33`), and `XL` (`Card 35`).",
      "student_qa": [
        {
          "question": "Why must the embargo equal `450 s` (`300 s + 150 s`) rather than just `300 s` (the forward return horizon)?",
          "answer": "Think about the boundary right *after* validation block `B_b` ends at `t = hi`! A training row at `t = hi + 50 s` computes its forward return over `[hi + 50 s, hi + 350 s]` (which doesn't touch `B_b`), **yet its trailing 150-second input features look backward over `[hi - 100 s, hi + 50 s]`, directly reading prices inside `B_b`!** Adding `300 s` label horizon + `150 s` feature lookback = `450 s` decouples both inputs and targets."
        },
        {
          "question": "Why omit the intercept (`a_0 = 0`) on directional edge calibration in `fit_frozen_odd_calibrator`?",
          "answer": "If `a_0 != 0`, then `e_hat(-s) = a_0 - b_0 * s != -(a_0 + b_0 * s)`, introducing a permanent directional long or short bias learned from whether `2023-01-30` happened to drift up or down! Setting `a_0 = 0` on odd scores preserves exact buy/sell symmetry across all future bull and bear sessions."
        },
        {
          "question": "Why does `ref9` drop from `+10.0146 BTC` uncapped Base to `+1.7149 BTC` when restricted to `<= 25%` of observed market volume (`Cap25`)?",
          "answer": "Because smooth degree-1 / linear operators scale their forecasts up unboundedly when 2024–2025 BTC dollar volatility triples relative to `2023-01-30`, triggering frequent large `$100k` switches (`48.5%` of market volume). Under a realistic `25%` participation cap, oversized trades get clipped while bounded split-threshold trees (`tree_lin`) stay naturally selective (`+4.3560 BTC` `Cap25`)."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "tree",
      "card_number": 32,
      "part_number": 2,
      "title": "Z2BaggedTreeModel (tree_lin): Sign-Symmetric Linear-Leaf Bagged Trees",
      "readme_name": "tree_lin Standalone (Z2BaggedTreeModel, Zero NN)",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5B · 1-Day Reference Ensemble & Sign-Symmetric Bagged Trees",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Strict 1-day fit on `2023-01-30` ONLY (6 purged time-block bags, 450 s embargo; zero neural networks)",
      "compute_profile": "0.28 ms/wake pure float32/int32 tensor CompiledForest (6 bags x 5 SVD dirs x 200 depth-3 linear-leaf trees)",
      "source_files": [
        "src/trading_olivie/models/tree_ensembles.py",
        "src/trading_olivie/data/block_bagging.py"
      ],
      "benchmark_highlight": "#1 25%-volume-capped L26 Base across ALL single-day methods (+4.3560 BTC vs +2.7112 XL and +1.7149 ref9) and #1 on 2023-02-01 Sum4 (+3.6630 BTC, all 4 stress scenarios positive; +14.0376 BTC uncapped L26 1s Sum4; 2023-01-30 fit only).",
      "diagram_svg": "./static/book_cards/tree.svg",
      "mini_icon_svg": "./static/method_icons/tree.svg",
      "diagram_title": "Card 32: Z2BaggedTreeModel (tree_lin): Sign-Symmetric Linear-Leaf Bagged Trees",
      "diagram_desc": "Purged 6-block bagged gradient-boosted decision trees with ridge-regularized linear leaves, compiled to pure float32/int32 tensors and evaluated on paired (+x, -x) views so f(-x) = -f(x) holds identically.",
      "plain_english_summary": "Naive gradient-boosted decision trees fail spectacularly on 1-day waiting-line data for three reasons: (1) axis-aligned split rules `x_j <= threshold` are **not sign-symmetric** (`F(-x) != -F(x)`), creating spurious buy/sell bias; (2) random bootstrap sampling leaks heavily across adjacent seconds; and (3) flat piecewise-constant leaves go completely blind when volatility exceeds `2023-01-30`'s range. `tree` (`Z2BaggedTreeModel`, `tree_lin`) fixes all three from first principles **with zero neural networks**! First, `make_block_bagging_plan` trains `6` bags over contiguous time blocks with a two-sided **`450 s` embargo**. Second, shallow `depth-3` (`8`-leaf, `min_data_in_leaf = 4000`) trees fit **ridge-regularized linear planes (`c_l + beta_l^T x`, `lambda = 100`)** inside each leaf across the **top-5 SVD directions** of the 74-channel target on stacked buyer `(+x, y_buy)` and mirrored seller `(-x, y_sell)` rows. Third, trees compile into pure `safetensors` arrays (`0.28 ms` latency) and evaluate paired views `T(x) = 0.5 * (F(x) - F(-x))` so **`T(-x) = -T(x)` holds identically**!",
      "real_world_analogy": "Imagine sorting parcels with **two identical mirror-image flowcharts (`+x` and `-x`)** that end in **gently tilted ramps (`linear leaves`)** rather than flat shelves. Feeding every state forward as a buyer (`+x`) and backward as a seller (`-x`) and subtracting `0.5 * (F(x) - F(-x))` enforces exact zero left/right bias, while shallow depth-3 splits prevent runaway extrapolation when parcel weights double two years later — explaining why `tree_lin` ranks **#1 under strict `25%` market-volume caps (`+4.3560 BTC`)**!",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Purged 6-Block Bagging on `95` Scale-Free Queue Ratios",
          "role": "Extracts 95 tabular queue imbalance, spread-in-ticks, arrival-flow, and depth-ratio features on `2023-01-30` and forms 6 contiguous block bags with two-sided `450 s` embargo gaps so out-of-bag `oob_raw_` has zero neighbor overlap."
        },
        {
          "step": 2,
          "block": "Top-5 Decision SVD Projection & Stacked `(+x, -x)` Symmetric Training",
          "role": "Projects the high-dimensional target onto 5 orthogonal SVD directions (`3` of fast/med touch edges `[0:12]` + `2` of meso channels `[60:74]`) and stacks `(+x, y_buy)` with `(-x, y_sell)` (`2N` rows) during boosting."
        },
        {
          "step": 3,
          "block": "Shallow Depth-3 Ridge Linear-Leaf Boosting (`linear_lambda = 100`)",
          "role": "Grows `200` conservative trees (`max_depth = 3`, `num_leaves = 8`, `min_data_in_leaf = 4000`, `lr = 0.03`, `colsample = 0.5`) with linear leaf planes `c_l + beta_l^T x_sub` that extrapolate gently without blowing up."
        },
        {
          "step": 4,
          "block": "Zero-Pickle `CompiledForest` & Paired `Z2` Antisymmetrization",
          "role": "Exports tree topology, downward-rounded `float32` split thresholds, and leaf linear coefficients into `extra_arrays.safetensors` (`0` LightGBM runtime / `0` pickle), evaluating `0.5 * (F(+x) - F(-x))` + SVD reconstruction."
        },
        {
          "step": 5,
          "block": "Selective Low-Impact Execution (`#1 Cap25 Base: +4.3560 BTC`)",
          "role": "Produces crisp, bounded forecasts at `0.28 ms` CPU latency that avoid overtrading volatile 2024–2025 sessions, winning both `2023-02-01` Sum4 (`+3.6630 BTC`) and `25%`-volume-capped `L26` Base (`+4.3560 BTC`)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathbf{x}_t \\in \\mathbb{R}^{95},\\quad \\mathbf{x}_t^{-} = \\Pi_{\\mathbb{Z}_2}\\mathbf{x}_t",
            "meaning": "95-channel tabular waiting-line ratio vector and its exact buy/sell mirror reflection (negating odd imbalances, swapping bid/ask ladders, keeping even spreads unchanged)."
          },
          {
            "symbol": "\\mathbf{V}_5 = [\\mathbf{v}_1,\\dots,\\mathbf{v}_5] \\in \\mathbb{R}^{74 \\times 5},\\quad \\mathbf{V}_5^\\top \\mathbf{V}_5 = \\mathbf{I}_5",
            "meaning": "Orthonormal right-singular basis capturing >98% of decision-relevant variance across fast/medium touch edges (3 modes) and mesoscopic drift (2 modes)."
          },
          {
            "symbol": "\\ell(\\mathbf{x}) \\in \\{0,\\dots,7\\},\\; c_\\ell \\in \\mathbb{R},\\; \\boldsymbol{\\beta}_\\ell \\in \\mathbb{R}^{95},\\; \\mathbf{X}_\\ell, \\mathbf{r}_\\ell,\\; \\lambda_{\\mathrm{lin}} = 100",
            "meaning": "Leaf index of a depth-3 tree ($\\le 8$ leaves), leaf intercept $c_\\ell$ and slope $\\boldsymbol{\\beta}_\\ell$ fitted on leaf design matrix $\\mathbf{X}_\\ell$ and boosting residuals $\\mathbf{r}_\\ell$ with heavy ridge penalty $\\lambda_{\\mathrm{lin}} = 100$."
          },
          {
            "symbol": "F_b(\\mathbf{x}) \\in \\mathbb{R}^5,\\quad T(\\mathbf{x}) \\in \\mathbb{R}^{74}",
            "meaning": "Raw 5-mode prediction of compiled forest bag $b \\in \\{1,\\dots,6\\}$, and reconstructed 74-channel strictly sign-odd ensemble forecast."
          }
        ],
        "equations": [
          {
            "label": "Ridge-Regularized Linear-Leaf Prediction Inside Each Shallow Tree",
            "latex": "f_{\\mathrm{tree}}(\\mathbf{x}) = c_{\\ell(\\mathbf{x})} + \\boldsymbol{\\beta}_{\\ell(\\mathbf{x})}^\\top \\mathbf{x}, \\qquad \\boldsymbol{\\beta}_\\ell = \\bigl(\\mathbf{X}_\\ell^\\top \\mathbf{X}_\\ell + \\lambda_{\\mathrm{lin}}\\mathbf{I}\\bigr)^{-1}\\mathbf{X}_\\ell^\\top \\mathbf{r}_\\ell \\quad (\\lambda_{\\mathrm{lin}} = 100,\\, |\\mathcal{I}_\\ell| \\ge 4000)",
            "explanation": "Requiring $\\ge 4000$ events per leaf and heavy ridge damping $\\lambda_{\\mathrm{lin}} = 100$ prevents noisy leaf-plane slopes while giving each leaf smooth local sensitivity when imbalances exceed training split thresholds."
          },
          {
            "label": "Exact Paired Z2 Projection (`project_z2_v3_pair`) & Odd Directional Extraction",
            "latex": "\\mathbf{p}_b^{\\mathrm{raw}} = \\mathbf{V}_5^\\top \\bar{F}(\\mathbf{x}),\\quad \\mathbf{p}_s^{\\mathrm{raw}} = \\mathbf{V}_5^\\top \\bar{F}(\\Pi_{\\mathbb{Z}_2}\\mathbf{x}),\\quad \\mathbf{m}_{\\mathrm{odd}} = \\frac{1}{2}\\bigl(\\mathbf{p}_{b,[60:74]}^{\\mathrm{raw}} - \\mathbf{p}_{s,[60:74]}^{\\mathrm{raw}}\\bigr),\\quad \\mathbf{s}_{\\mathrm{dir}}(\\Pi_{\\mathbb{Z}_2}\\mathbf{x}) \\equiv -\\mathbf{s}_{\\mathrm{dir}}(\\mathbf{x})",
            "explanation": "Evaluating the same compiled forest $\\bar{F}$ on buyer $\\mathbf{x}$ and mirrored seller $\\Pi_{\\mathbb{Z}_2}\\mathbf{x}$ swaps executable cols `[0:48]` automatically, projects arrival cols `[48:60]` onto passivity $p_{b,\\mathrm{e0}} + p_{s,\\mathrm{e0}} \\le 0$, and antisymmetrizes midpoint drift cols `[60:74]` (and signed directional score $\\mathbf{s}_{\\mathrm{dir}} = 0.5(\\mathbf{p}_b - \\mathbf{p}_s)$), canceling binary-tree $\\le$ vs $>$ split asymmetry identically!"
          },
          {
            "label": "Bounded Extrapolation Under Volatility Scaling (Why Trees Win Cap25)",
            "latex": "\\lim_{c \\to \\infty} \\frac{\\lVert \\mathbf{T}_{\\mathrm{odd}}(c\\mathbf{x}) \\rVert}{c\\lVert \\mathbf{x} \\rVert} = \\lVert \\bar{\\boldsymbol{\\beta}}_{\\ell_\\infty} \\rVert \\ll \\lVert \\mathbf{W}_{\\mathrm{DE}} \\rVert \\quad (\\text{heavily damped by } \\lambda_{\\mathrm{lin}} = 100)",
            "explanation": "Once $c\\mathbf{x}$ crosses the outermost depth-3 split threshold, leaf membership $\\ell(c\\mathbf{x})$ freezes at boundary leaf $\\ell_\\infty$ and grows only with heavily ridge-shrunk slope $\\boldsymbol{\\beta}_{\\ell_\\infty}$ (or `0` for constant leaves), naturally tempering turnover on 3x-volatility days!"
          }
        ]
      },
      "algorithm_steps": [
        "**Build 6 Purged Time-Block Bags (`450 s` Embargo):** Partition `2023-01-30` (`95` tabular features) into 6 contiguous blocks; each bag `b` trains on the 5 non-adjacent blocks purged by `450 s` and scores held-out block `b` cleanly.",
        "**Fit Top-5 Decision SVD Basis:** Compute truncated SVD strictly on `2023-01-30` targets (`3` modes on `[0:12]`, `2` modes on `[60:74]`) so `6 x 5 = 30` small boosters replace `6 x 74 = 444` correlated boosters.",
        "**Boost Depth-3 Linear-Leaf Trees on Stacked `(+x, -x)`:** Stack `(+x_train, Y_buy @ V_5)` with `(Pi(x_train), Y_sell @ V_5)` and fit `200` trees (`max_depth = 3`, `num_leaves = 8`, `min_data_in_leaf = 4000`, `linear_lambda = 100.0`).",
        "**Compile to Zero-Pickle `safetensors` Forest:** Extract split feature indices, downward-rounded `float32` split thresholds, child pointers, and leaf `(c_l, beta_l)` tensors into `extra_arrays.safetensors`.",
        "**Evaluate Paired `Z2` Views & OOB Calibrator:** Compute `0.5 * (F(+x) - F(-x)) @ V_5.T` in `0.28 ms`, calibrate via the purged out-of-bag linear slope, and run single-queue Bellman QVI."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef eval_compiled_linear_forest(\n    x: np.ndarray, split_feat: np.ndarray, split_thresh_f32: np.ndarray,\n    left_child: np.ndarray, right_child: np.ndarray,\n    leaf_const: np.ndarray, leaf_lin_idx: np.ndarray, leaf_lin_w: np.ndarray,\n) -> np.ndarray:\n    # Pure tensor evaluation (zero LightGBM / zero pickle!)\n    # split_feat: [M_trees, N_internal], leaf_const: [M_trees, N_leaves]\n    t_rows = x.shape[0]\n    m_trees = split_feat.shape[0]\n    out = np.zeros(t_rows, dtype=np.float32)\n    x32 = x.astype(np.float32, copy=False)\n    for m in range(m_trees):\n        node = np.zeros(t_rows, dtype=np.int32)  # Root = 0; leaves encoded as negative -(leaf_id + 1)\n        for _depth in range(3):  # Exact depth-3 loop unrolls cleanly on CPU/ONNX!\n            active = node >= 0\n            if not np.any(active):\n                break\n            n_idx = np.maximum(node, 0)\n            f_vals = x32[np.arange(t_rows), split_feat[m, n_idx]]\n            go_left = f_vals <= split_thresh_f32[m, n_idx]\n            next_node = np.where(go_left, left_child[m, n_idx], right_child[m, n_idx])\n            node = np.where(active, next_node, node)\n        leaf_id = -node - 1  # [T] in {0..7}\n        lin_x = x32[np.arange(t_rows)[:, None], leaf_lin_idx[m, leaf_id]]  # [T, K_sub]\n        out += leaf_const[m, leaf_id] + np.sum(leaf_lin_w[m, leaf_id] * lin_x, axis=-1)\n    return out\n\ndef z2_bagged_tree_predict_pair(x_buy: np.ndarray, x_sell_mirror: np.ndarray,\n                                bags_5modes: list[list[dict]], v5_basis: np.ndarray,\n                                target_mean_74: np.ndarray) -> tuple[np.ndarray, np.ndarray]:\n    # 1. Evaluate shared CompiledForest on buyer (+x) and mirrored seller (Pi x) -> [T, 74]\n    modes_b = np.zeros((x_buy.shape[0], 5), dtype=np.float32)\n    modes_s = np.zeros((x_buy.shape[0], 5), dtype=np.float32)\n    for bag in bags_5modes:\n        for k, tree_tensors in enumerate(bag):\n            modes_b[:, k] += eval_compiled_linear_forest(x_buy, **tree_tensors) / len(bags_5modes)\n            modes_s[:, k] += eval_compiled_linear_forest(x_sell_mirror, **tree_tensors) / len(bags_5modes)\n    pb = target_mean_74 + modes_b @ v5_basis.T  # [T, 74]\n    ps = target_mean_74 + modes_s @ v5_basis.T  # [T, 74]\n    # 2. Exact project_z2_v3_pair: [0:48] swap, [48:60] e0 passivity <= 0, [60:74] m_aux odd\n    excess_e0 = np.maximum(0.0, 0.5 * (pb[:, 48:60] + ps[:, 48:60]))\n    m_odd = 0.5 * (pb[:, 60:74] - ps[:, 60:74])\n    pb_proj = np.concatenate([pb[:, :48], pb[:, 48:60] - excess_e0, m_odd], axis=-1)\n    ps_proj = np.concatenate([ps[:, :48], ps[:, 48:60] - excess_e0, -m_odd], axis=-1)\n    return pb_proj, ps_proj",
      "pros": [
        "**#1 highest `25%`-volume-capped `L26` Base return (`+4.3560 BTC`)** across all single-day methods (`2.5x` `ref9`'s `+1.7149 BTC` and `+1.64 BTC` ahead of `XL`!) because shallow split thresholds naturally bound trade sizing in volatile eras.",
        "**#1 `2023-02-01` Sum4 (`+3.6630 BTC`)**, turning all 4 stress scenarios positive with **zero neural networks**.",
        "Runs in **`0.28 ms`** from pure `safetensors` `float32/int32` arrays with zero `pickle` files and zero runtime LightGBM library dependency.",
        "Exact `Z2` paired antisymmetrization `0.5 * (F(+x) - F(-x))` eliminates the `<=` vs `>` split-threshold asymmetry of binary trees."
      ],
      "cons": [
        "On **uncapped** `L26` `1s` Sum4 (where unlimited market-volume participation is allowed), standalone `tree_lin` (`+14.0376 BTC`) trails smooth `ref9` (`+17.4664 BTC`) because shallow 8-leaf partitions saturate during huge clean momentum waves.",
        "Axis-aligned splits examine one coordinate per depth level, so capturing diagonal interactions requires combining with smooth linear/DE features (`Card 33: ref-tree`).",
        "Setting `linear_lambda` too small (`< 10`) or `min_data_in_leaf` too small (`< 500`) causes severe leaf-slope overfitting on 1-day noisy targets."
      ],
      "conclusion": "`tree` proves that non-neural tabular gradient-boosted trees — once equipped with `450 s` block-purged bagging, ridge-damped linear leaves, and exact `0.5 * (F(x) - F(-x))` antisymmetrization — are first-class, ultra-fast (`0.28 ms`) capacity champions.",
      "student_qa": [
        {
          "question": "If we already stack `(+x, y_buy)` and `(-x, y_sell)` during training, why isn't `F(-x) == -F(x)` already exact without computing `0.5 * (F(x) - F(-x))` at inference?",
          "answer": "Two subtle reasons! First, binary tree splits test `x_j <= th`: at `th = 0.0`, `x_j = 0` goes LEFT (`0 <= 0` is True) while `-0` ALSO goes LEFT! Second, greedy sequential boosting updates residuals one tree at a time with `colsample = 0.5`, breaking exact mirror symmetry between left and right subtrees. Training on stacked `(+x, -x)` teaches symmetric leaf planes, and `0.5 * (F(x) - F(-x))` enforces exact algebraic antisymmetry at inference."
        },
        {
          "question": "Why fit `5` SVD modes instead of training a separate 200-tree booster on each of the `74` target channels?",
          "answer": "Adjacent horizons (`1s, 2s, 3s, 5s, 10s...`) across the 74 channels are >95% correlated! Projecting onto the top 5 orthonormal singular vectors (`3` fast/med + `2` meso) captures >98% of decision-relevant variance while cutting tree count by **`14.8x`** (`30` forests vs `444` forests) and acting as a multi-horizon denoising regularizer."
        },
        {
          "question": "Why does `min_data_in_leaf = 4000` look ~200x larger than textbook Kaggle defaults (`min_data_in_leaf = 20`)?",
          "answer": "Because 186,000 events on `2023-01-30` are **not** 186,000 independent coin flips! With 30-to-300 second overlapping return targets, 4,000 consecutive ticks span only ~20–40 minutes of waiting-line time (~10–40 independent return blocks). A leaf of `20` rows would memorize a single 2-second blip!"
        },
        {
          "question": "In `Z2BaggedTreeModel`, why does `BlockBaggingPlan` store out-of-bag predictions `oob_raw_` directly during the 6-bag fit, and how do we handle a timestamp near block boundaries if fewer than all bags held it out?",
          "answer": "Downstream `JointLeverageCalibrator` and `HorizonDecoupledEnsemble` require strictly leak-free validation predictions on `2023-01-30` without fitting a duplicate cross-validation pass. During the 6-bag loop (`tree_ensembles.py`), each bag $m$ predicts ONLY its clean held-out indices `oob_idx` (separated by $\\ge 450\\,\\mathrm{s}$ embargo from `train_idx`), accumulating `oob_raw_sum[oob_rows] += member_oob` and `oob_cnt[oob_rows] += 1.0`. Dividing `oob_raw_sum[covered] / oob_cnt[covered, None]` averages over the exact positive count `oob_cnt` ($\\ge 1$) of bags that held each timestamp out, while any row held out by zero bags (`oob_cnt == 0`, e.g. under sub-covering bag plans) stays `NaN` with boolean mask `oob_covered_ = covered[:n]` so `out_of_bag_pair()` and calibrators mask uncovered rows cleanly rather than dividing by zero or leaking in-sample predictions."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "ref-tree",
      "card_number": 33,
      "part_number": 2,
      "title": "Reference + Sign-Symmetric Trees (3 : 1 Cross-Family Ensemble)",
      "readme_name": "Champion + tree_lin (Z2BaggedTreeModel, v38 Champion)",
      "family_number": 5,
      "family_id": "family_5",
      "family_label": "Family 5B · 1-Day Reference Ensemble & Sign-Symmetric Bagged Trees",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Strict 1-day fit on `2023-01-30` ONLY (pre-declared 0.75 : 0.25 cross-family mix; eligible 1-day class)",
      "compute_profile": "0.75 * ref9 + 0.25 * tree_lin (~0.28 ms marginal overhead atop ref9) + frozen linear calibrator & 1D Bellman QVI",
      "source_files": [
        "src/trading_olivie/models/family_ensemble.py",
        "src/trading_olivie/models/tree_ensembles.py",
        "src/trading_olivie/autodrive/scores.py"
      ],
      "benchmark_highlight": "Single-day (`2023-01-30` only) `v38` cross-family blend: +18.6489 BTC L26 1s Sum4 (+17.2973 3s, +2.4872 Feb 1 Sum4, +1.5782 Combined Stress vs +0.0168 ref9, and +3.4223 BTC Cap25 Base — doubling ref9's +1.7149 BTC; paired +1.18 [-2.17 .. +4.61] level vs ref9).",
      "diagram_svg": "./static/book_cards/ref-tree.svg",
      "mini_icon_svg": "./static/method_icons/ref-tree.svg",
      "diagram_title": "Card 33: Reference + Sign-Symmetric Trees (3 : 1 Cross-Family Ensemble)",
      "diagram_desc": "Pre-declared 3:1 cross-family blend uniting nine smooth differential-equation/neural families with six block-bagged sign-symmetric linear-leaf tree models.",
      "plain_english_summary": "Suppose you already average `6` bagged checkpoints inside one neural family — why doesn't training `50` or `200` more neural checkpoints keep driving error down? Because models from the **same architectural family** make highly correlated errors (`r ≈ 0.84` for smooth neural/DE families, `r ≈ 0.96–0.98` for trees): by the equicorrelated variance law, `6` members already capture **`97%–99%`** of an infinite single-family bag! Real variance reduction requires mixing **genuinely different function classes** whose errors disagree: smooth continuous differential-equation/neural operators (`ref9`, Card 31) and sharp axis-aligned threshold trees (`tree_lin`, Card 32), whose cross-family correlation drops to **`r ≈ 0.60–0.84`**. `ref-tree` (`v38`) combines calibrated `ref9` and `tree_lin` scores at a pre-declared **`3 : 1` (`0.75 : 0.25`)** ratio fitted solely on `2023-01-30`, lifting `L26` `1s` Sum4 from `+17.4664` to **`+18.6489 BTC`**, `3s` Sum4 from `+15.3201` to **`+17.2973 BTC`**, Combined Stress from `+0.0168` to **`+1.5782 BTC`**, and doubling `Cap25` Base (`+3.4223` vs `+1.7149 BTC`).",
      "real_world_analogy": "Think of fusing a **Doppler radar (`0.75 ref9`)** with a **laser LiDAR curb detector (`0.25 tree_lin`)** on an autonomous car. Buying 50 identical radars still blurs sharp concrete curbs in rain (`high within-family correlation r`), whereas adding just **one** LiDAR sensor (`weight 0.25`) catches sharp spread/tick cliffs and keeps the car from overshooting on high-speed curves (`Cap25` and `Combined Stress`).",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Shared `2023-01-30` Purged 6-Block Split (`450 s` Embargo)",
          "role": "Aligns out-of-fold validation blocks identically across `ref9` (`143` DE features) and `tree_lin` (`95` tabular ratios) on `2023-01-30` with zero later-day access."
        },
        {
          "step": 2,
          "block": "Smooth Continuous Operator Branch (`0.75 * ref9`)",
          "role": "Contributes smooth multi-horizon velocity/diffusion extrapolation across 9 PDE, SSM, WaveNet, SwiGLU, and Ridge families (`within-family r ≈ 0.84`)."
        },
        {
          "step": 3,
          "block": "Sharp Axis-Aligned Threshold Branch (`0.25 * tree_lin`)",
          "role": "Contributes discrete spread-tick binding gates, queue-cliff interactions, and bounded volatility scaling from `Z2BaggedTreeModel` (`cross-family r ≈ 0.60–0.84`)."
        },
        {
          "step": 4,
          "block": "Equicorrelated Variance Law & Pre-Declared `3 : 1` Mixer",
          "role": "Blends calibrated basis-point edges `e_blend = 0.75 * e_ref9 + 0.25 * e_tree` without fitting any extra post-hoc day-panel weights."
        },
        {
          "step": 5,
          "block": "Balanced Uncapped + Capped Single-Queue QVI Execution",
          "role": "Improves simultaneously across uncapped `1s` (`+18.65` vs `+17.47`), sticky `3s` (`+17.30` vs `+15.32`), Combined Stress (`+1.58` vs `+0.02`), and `Cap25` (`+3.42` vs `+1.71 BTC`), setting the stage for the 10-family `XL` blend in Part III."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "r_{\\mathrm{intra}} \\in [0.84, 0.98],\\; r_{\\mathrm{cross}} \\in [0.60, 0.84],\\; \\sigma_{\\mathrm{ref9}}^2, \\sigma_{\\mathrm{tree}}^2",
            "meaning": "Empirical out-of-fold error correlation inside one family vs across smooth and tree families, and residual error variances of `ref9` and `tree_lin`."
          },
          {
            "symbol": "\\mathrm{Var}\\bigl(\\bar{\\varepsilon}_K\\bigr) = \\sigma^2\\left(\\frac{1 - r}{K} + r\\right)",
            "meaning": "Variance of the average of $K$ equicorrelated estimators each having error variance $\\sigma^2$ and pairwise correlation $r$."
          },
          {
            "symbol": "\\eta(K, r) = \\frac{K\\,r}{1 + (K - 1)\\,r} \\in (0, 1)",
            "meaning": "Asymptotic efficiency ratio: fraction of $K$-bag variance already irreducible by adding infinitely many more members from the same family ($\\sigma^2 r / \\mathrm{Var}(\\bar{\\varepsilon}_K)$)."
          },
          {
            "symbol": "w_{\\mathrm{ref9}} = 0.75,\\; w_{\\mathrm{tree}} = 0.25,\\; \\hat{\\mathbf{e}}_t^{\\mathrm{ref9}}, \\hat{\\mathbf{e}}_t^{\\mathrm{tree\\_lin}}, \\Pi_{\\mathbb{Z}_2}",
            "meaning": "Pre-declared `3 : 1` cross-family weights, calibrated basis-point edge vectors of `ref9` and `tree_lin`, and buy/sell queue mirror operator $\\Pi_{\\mathbb{Z}_2}$."
          }
        ],
        "equations": [
          {
            "label": "Equicorrelated Bag Variance Saturation Law (Why >6 Same-Family Bags Plateau)",
            "latex": "\\mathrm{Var}\\!\\left(\\frac{1}{K}\\sum_{b=1}^{K}\\varepsilon_b\\right) = \\sigma^2\\left(\\frac{1 - r_{\\mathrm{intra}}}{K} + r_{\\mathrm{intra}}\\right) \\xrightarrow{K \\to \\infty} \\sigma^2 r_{\\mathrm{intra}}, \\qquad \\eta(6,\\, 0.84) = \\frac{6 \\times 0.84}{1 + 5 \\times 0.84} = 96.9\\%",
            "explanation": "With $r_{\\mathrm{intra}} = 0.84$ (smooth neural bags) or `0.97` (tree bags), $K = 6$ bags already reach 96.9% to 99.5% of the $K \\to \\infty$ variance floor $\\sigma^2 r_{\\mathrm{intra}}$! Training 60 bags instead of 6 barely moves error."
          },
          {
            "label": "Cross-Family Variance Reduction (`3 : 1` Smooth + Tree Mixture)",
            "latex": "\\mathrm{Var}\\bigl((1 - w)\\,\\varepsilon_{\\mathrm{ref9}} + w\\,\\varepsilon_{\\mathrm{tree}}\\bigr) = (1 - w)^2\\sigma_{\\mathrm{ref9}}^2 + w^2\\sigma_{\\mathrm{tree}}^2 + 2w(1 - w)\\,r_{\\mathrm{cross}}\\,\\sigma_{\\mathrm{ref9}}\\,\\sigma_{\\mathrm{tree}}",
            "explanation": "Because $r_{\\mathrm{cross}} \\in [0.60, 0.84]$ lies strictly below the single-family floors, mixing $w = 0.25$ of `tree_lin` breaks through `ref9`'s irreducible correlation floor while tempering `ref9`'s high-volatility turnover."
          },
          {
            "label": "Pre-Declared 3 : 1 Calibrated Edge Blend",
            "latex": "\\hat{\\mathbf{e}}_t^{\\mathrm{v38}} = 0.75\\,\\hat{\\mathbf{e}}_t^{\\mathrm{ref9}} + 0.25\\,\\hat{\\mathbf{e}}_t^{\\mathrm{tree\\_lin}}, \\qquad \\hat{\\mathbf{e}}_t^{\\mathrm{v38}}(\\Pi_{\\mathbb{Z}_2}\\mathbf{X}) \\equiv -\\hat{\\mathbf{e}}_t^{\\mathrm{v38}}(\\mathbf{X})",
            "explanation": "Both `ref9` and `tree_lin` are individually calibrated into basis points on `2023-01-30` and individually $\\mathbb{Z}_2$-odd, so any convex combination preserves physical basis-point units and exact buy/sell symmetry."
          }
        ]
      },
      "algorithm_steps": [
        "**Evaluate Frozen 9-Family Reference (`e_ref9`):** Compute calibrated basis-point touch edges from the 9 smooth neural/DE/linear families (`Card 31`, fitted on `2023-01-30`).",
        "**Evaluate Compiled Sign-Symmetric Forest (`e_tree`):** Compute calibrated basis-point touch edges from the 6-bag `Z2BaggedTreeModel` (`Card 32`, fitted on `2023-01-30`, `+0.28 ms` tensor pass).",
        "**Mix at Pre-Declared `3 : 1` Ratio:** Form `e_v38 = 0.75 * e_ref9 + 0.25 * e_tree` across all multi-horizon Bellman channels.",
        "**Run Identical Single-Queue Bellman QVI:** Dispatch discrete `$100k` orders on BitMEX (`1 s` and `3 s` memory, `23:50 UTC` flatten) without altering any controller hyperparameter.",
        "**Report Paired Bootstrap Difference Honestly:** Report both the point gain (`+18.6489` vs `+17.4664 BTC` `1s` Sum4, `+1.5782` vs `+0.0168` Combined Stress, `+3.4223` vs `+1.7149` `Cap25`) and the paired 26-session uncertainty interval (`+1.18 [-2.17 .. +4.61]` — level with `ref9` on noisy daily differences, while markedly cleaner under stress and volume caps)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef bag_variance_efficiency(k_bags: int, r_intra: float) -> tuple[float, float]:\n    # Fraction of single-model variance remaining, and efficiency vs K -> infinity bag\n    rem_var_ratio = (1.0 - r_intra) / k_bags + r_intra\n    eff_vs_inf = r_intra / rem_var_ratio\n    return rem_var_ratio, eff_vs_inf\n\ndef optimal_two_family_weight(sigma_a: float, sigma_b: float, r_cross: float) -> float:\n    # Unconstrained minimum-variance weight w on family B in (1 - w)*A + w*B\n    cov = r_cross * sigma_a * sigma_b\n    denom = sigma_a * sigma_a + sigma_b * sigma_b - 2.0 * cov\n    if denom <= 1e-12:\n        return 0.5\n    return float(np.clip((sigma_a * sigma_a - cov) / denom, 0.0, 1.0))\n\ndef ref_tree_3to1_blend(e_ref9_bp: np.ndarray, e_tree_bp: np.ndarray,\n                        w_tree: float = 0.25) -> np.ndarray:\n    # Pre-declared 0.75 : 0.25 cross-family blend (strictly Z2-odd in basis points)\n    return (1.0 - w_tree) * e_ref9_bp + w_tree * e_tree_bp\n\ndef paired_session_bootstrap_ci(pnl_cand: np.ndarray, pnl_ref: np.ndarray,\n                                n_boot: int = 10_000, seed: int = 42) -> tuple[float, float, float]:\n    diff = pnl_cand - pnl_ref\n    rng = np.random.default_rng(seed)\n    idx = rng.integers(0, diff.size, size=(n_boot, diff.size))\n    sums = np.sum(diff[idx], axis=1)\n    return float(np.sum(diff)), float(np.percentile(sums, 2.5)), float(np.percentile(sums, 97.5))",
      "pros": [
        "Mathematically grounded in the equicorrelated variance law: adding **one** genuinely orthogonal tree family (`r_cross ≈ 0.60–0.84`) reduces ensemble variance more than adding dozens of extra neural bags (`r_intra ≈ 0.84`).",
        "Simultaneously lifts uncapped `L26` `1s` Sum4 (`+18.6489` vs `+17.4664 BTC`), `3s` Sum4 (`+17.2973` vs `+15.3201 BTC`), Combined Stress (`+1.5782` vs `+0.0168 BTC`), and **doubles `Cap25` Base (`+3.4223` vs `+1.7149 BTC`)**.",
        "Adds only `0.28 ms` of compiled-tensor latency on top of `ref9`, with zero later-day fitting (`2023-01-30` only) and zero online drift."
      ],
      "cons": [
        "Across `n = 26` sessions, the paired uncapped Sum4 improvement over `ref9` (`+1.18 BTC`, 95% CI `[-2.17 .. +4.61]`) is statistically `level` (not distinguishable from zero on uncapped totals alone, even though stress and `Cap25` gains are substantial).",
        "Still requires evaluating all `54` neural/DE checkpoints of `ref9` alongside `tree_lin` (motivating distilled 1-trunk and 4-trunk students `stu1` and `stu4` in Part III!).",
        "Pre-declaring `0.75 : 0.25` treats all 9 non-tree families as one block rather than re-optimizing a symmetric `10`-family equal/ridge blend (`equal10` and `xl` in Cards 34–35)."
      ],
      "conclusion": "`ref-tree` bridges Part II into Part III's Autonomous-Driving stacks: combining 9 smooth continuous physics/neural families (`0.75`) with sign-symmetric linear-leaf trees (`0.25`) delivers the best of both worlds — strong uncapped edge plus bounded, stress-resilient turnover — leading directly to the 10-family `Equal10` and `XL` architectures next.",
      "student_qa": [
        {
          "question": "Why pre-declare `0.75 : 0.25` instead of tuning `w_tree` to maximize `L26` 26-session PnL?",
          "answer": "Tuning `w_tree` on the 26 evaluation sessions (`2023–2026`) would violate `train before test` (`H2`) by fitting a parameter on the exact test days being scored! Notice also the intuitive symmetry: `ref9` pools `9` families while `tree_lin` is `1` family, and under typical `sigma_tree ≈ 1.2 * sigma_ref9` with `r_cross ≈ 0.70`, `optimal_two_family_weight` lands right around `w_tree ≈ 0.22–0.28`, making `0.25` (`3 : 1`) a clean pre-declared choice."
        },
        {
          "question": "How does mixing `25%` of `tree_lin` double `Cap25` Base (`+3.4223` vs `+1.7149 BTC`) when `tree_lin` only gets one-quarter of the vote?",
          "answer": "During extreme 2024–2025 volatility spikes, `ref9`'s unbounded linear/homogeneous scores overshoot hurdles repeatedly, whereas `tree_lin`'s bounded depth-3 leaves stay calm (`|e_tree| << |e_ref9|`). Multiplying `e_ref9` by `0.75` and adding a calm `0.25 * e_tree` trims borderline hurdle crossings right on the over-traded days, dropping uncapped volume share so trades stop hitting the `25%` volume cap!"
        },
        {
          "question": "What does 'level (`+1.18 [-2.17 .. +4.61]`)' mean scientifically, and why state it so prominently?",
          "answer": "Across 26 heavy-tailed trading days, daily differences have a standard error around `~1.7 BTC`. Reporting the 95% paired bootstrap interval `[-2.17 .. +4.61]` tells the reader honestly that `+1.18 BTC` of uncapped Sum4 difference is consistent with sampling noise ('level'), whereas the architectural value of adding `tree_lin` shows up structurally in turnover reduction, `Cap25` capacity, and `50 ms + 5.0 bp` stress survival."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "equal10",
      "card_number": 34,
      "part_number": 3,
      "title": "Equal10 — Uniform 10-Family Perception Ensemble",
      "readme_name": "Equal10 (10-family uniform blend)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 2023-01-30 alone (1-day task-eligible; zero fitted mixing weights across families)",
      "compute_profile": "42 MB Safetensors + JSON bundle · ~1.95 ms/decision (CPU) · float64 uniform 1/10 blend cast to float32",
      "source_files": [
        "src/trading_olivie/autodrive/scores.py",
        "src/trading_olivie/autodrive/pipeline.py",
        "src/trading_olivie/autodrive/bundle.py",
        "src/trading_olivie/calibration/calibrator.py",
        "src/trading_olivie/models/tree_ensembles.py"
      ],
      "benchmark_highlight": "Fitted on 2023-01-30 alone; read once on the 26-day panel (L26, 1 s memory): Sum4 = +18.1077 BTC (Base +10.0983, 50 ms Delay +4.6917, Higher Fees +3.2014, Combined Stress +0.1163; 3 s Sum4 = +15.9410 BTC; Cap25 Base = +2.2169 BTC), lifting +0.6413 BTC over the 9-family continuous reference (+17.4664 BTC) with zero free mixing weights.",
      "diagram_svg": "./static/book_cards/equal10.svg",
      "mini_icon_svg": "./static/method_icons/equal10.svg",
      "diagram_title": "Card 34 Architecture: Equal10 Uniform 10-Family Ensemble",
      "diagram_desc": "Ten diverse 1-day model families averaged with uniform 1/10 weights in float64 before frozen 6-block linear leverage calibration.",
      "plain_english_summary": "Equal10 is the perception backbone of the tradingOlivie autonomous-driving stack. At every event on the two-sided digital waiting line of buy and sell price offers (the limit order book), ten genuinely distinct model architectures inspect the sign-odd queue state and emit 74 raw horizon/target forecasts in local volatility units. Nine of those families are smooth continuous operators—gated neural networks (homog_swiglu_mlp), alternating-direction implicit partial differential equations (adi_prony), liquid state-space models (homog_liquid_ssm), causal dilated convolutions (rough_hawkes_wavenet), drift-diffusion operators (fokker_planck_km), underdamped oscillators (uddo_physres), volatility-deflated linear ridge (ridge_langevin), second-order inertial stochastic differential equations (kramers_langevin_de), and finite-speed wave equations (telegrapher_advection_pde)—while the tenth family (tree_lin) is a 6-bag ensemble of sign-symmetric decision trees with ridge-regularized linear leaves.\n\nInstead of fitting learned stacking weights across the ten families on a single 24-hour training tape, Equal10 averages all ten raw forecast tensors with an exact uniform weight of 1/10 in 64-bit floating point before casting to 32-bit float and applying a frozen 6-block zero-intercept linear leverage calibrator (JointLeverageCalibrator). On a single day of overlapping 30-second return windows (~3,000 effectively independent episodes) where pairwise family correlations hover near 0.95, unconstrained or simplex-constrained meta-regression overfits noise and lost -2.46 BTC in pre-cutoff experiments; exact 1/10 averaging captures genuine structural diversity without paying an estimation-variance penalty.",
      "real_world_analogy": "Think of the sensor-fusion perception module on an autonomous vehicle driving through dense fog. Nine of its sensors are smooth continuous wave instruments (radar, Doppler velocity, thermal infrared, inertial gyroscopes) that extrapolate motion smoothly—which is accurate most of the time, but can overshoot wildly if a reflection glitches. The tenth sensor is a discrete lidar voxel grid (tree_lin) whose outputs are strictly bounded inside physical range boxes and cannot extrapolate to infinity. If you only have one afternoon of test-track driving to calibrate the ten sensors, fitting a complex neural combiner memorizes which sensor got lucky on one puddle; giving every sensor an equal 1/10 vote damps single-sensor spikes while preserving the crisp boundary checks of the discrete voxel grid.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Sign-Odd Queue State Tape (core_de143 / core95)",
          "role": "Extracts 143 physics/PDE state features (and the 95-feature core95 subset for compact families) from the two-sided buy/sell offer queues, enforcing odd sign symmetry f(-x) = -f(x) so flipping buy and sell queues negates directional forecasts without directional bias."
        },
        {
          "step": 2,
          "block": "10 Architecturally Diverse Perception Families",
          "role": "Runs 9 smooth continuous neural/PDE/state-space/linear families in parallel with 1 discrete partitioning family (tree_lin, 6-bag Z2BaggedTreeModel with linear leaves), each producing a [N, 74] raw forecast matrix in local volatility units."
        },
        {
          "step": 3,
          "block": "Float64 Uniform 1/10 Accumulator (blend_raw)",
          "role": "Accumulates the ten [N, 74] matrices in float64 with exact weight w_m = 1/10 and casts to float32, avoiding catastrophic cancellation and avoiding any fitted meta-stacking weights."
        },
        {
          "step": 4,
          "block": "Frozen 6-Block JointLeverageCalibrator + HJB Policy",
          "role": "Maps blended raw scores to expected 30-second fractional price moves in basis points (1 bp = 10^-4 = 0.01% of midpoint price) across wire-delay and leverage slots using zero-intercept slopes fitted on 450 s-purged out-of-block folds of 2023-01-30, then feeds a stationary no-action comfort-band controller (RationalHJBController)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "M = 10",
            "meaning": "Number of distinct perception model families (9 smooth continuous + 1 linear-leaf tree bag)."
          },
          {
            "symbol": "F^{(m)} \\in \\mathbb{R}^{N \\times 74}",
            "meaning": "Raw volatility-scaled forecast matrix emitted by family m across N decision events and 74 target channels."
          },
          {
            "symbol": "\\bar{F} \\in \\mathbb{R}^{N \\times 74}",
            "meaning": "Uniform 1/10 ensemble raw forecast matrix accumulated in float64 and stored as float32."
          },
          {
            "symbol": "z_{t,\\ell,d} \\in \\mathbb{R}",
            "meaning": "Extracted primary touch-forecast channel at event t for wire-delay slot l in {5 ms, 50 ms} and side d in {buy, sell}."
          },
          {
            "symbol": "s_{\\ell} > 0",
            "meaning": "Frozen zero-intercept linear calibration slope for delay slot l, fitted via 6-block 450 s-embargoed out-of-block regression on 2023-01-30."
          },
          {
            "symbol": "\\hat{e}^{(1)}_{t,\\ell,d} \\in \\mathbb{R}",
            "meaning": "Calibrated unit-leverage expected 30-second price edge in basis points (1 bp = 10^-4 fractional price change)."
          },
          {
            "symbol": "r_{t,\\ell,d} \\in \\mathbb{R}",
            "meaning": "Realized 30-second post-delay fractional midpoint displacement in basis points on held-out fit blocks."
          },
          {
            "symbol": "\\mathcal{I}_{\\text{OOB}},\\; w_t \\ge 0",
            "meaning": "Index set of 450 s-purged out-of-block events and positive fillable-activity regression weights."
          },
          {
            "symbol": "\\varepsilon_m,\\; \\sigma^2,\\; \\bar{\\rho}",
            "meaning": "Per-family forecast error, common error variance, and average off-diagonal pairwise error correlation."
          }
        ],
        "equations": [
          {
            "label": "Float64 Uniform 10-Family Perception Blend",
            "latex": "\\bar{F}_{t,c} = \\operatorname{float32}\\!\\left(\\frac{1}{M}\\sum_{m=1}^{M} \\operatorname{float64}\\!\\left(F^{(m)}_{t,c}\\right)\\right), \\qquad M = 10",
            "explanation": "Every family receives an identical 1/10 vote across all N events and all 74 raw target columns. Accumulating in float64 keeps summation order deterministic before narrowing back to float32."
          },
          {
            "label": "Sign-Antisymmetric Forecast Conservation",
            "latex": "F^{(m)}(-x_t) = -F^{(m)}(x_t) \\;\\; \\forall m \\in \\{1,\\dots,10\\} \\quad \\implies \\quad \\bar{F}(-x_t) = -\\bar{F}(x_t)",
            "explanation": "Because each constituent family—including Z2BaggedTreeModel via mirrored (x, -x) pair splitting—is an odd function of the queue state x_t, their uniform average preserves exact buy/sell sign symmetry with zero structural drift bias."
          },
          {
            "label": "Purged Out-of-Block Zero-Intercept Leverage Slope",
            "latex": "s_{\\ell} = \\arg\\min_{s \\ge 0} \\sum_{t \\in \\mathcal{I}_{\\text{OOB}}} w_t \\left(r_{t,\\ell} - s \\cdot z_{t,\\ell}\\right)^2, \\qquad \\hat{e}^{(1)}_{t,\\ell,d} = s_{\\ell}\\, z_{t,\\ell,d}",
            "explanation": "On 2023-01-30, six contiguous time blocks separated by 450-second (15x horizon) embargoes produce out-of-block predictions $z_{t,\\ell}$; a single nonnegative zero-intercept slope $s_{\\ell}$ converts dimensionless volatility units into basis points without breaking sign symmetry."
          },
          {
            "label": "Variance Reduction Under High Pairwise Correlation",
            "latex": "\\operatorname{Var}\\!\\left(\\frac{1}{M}\\sum_{m=1}^{M} \\varepsilon_m\\right) = \\sigma^2\\!\\left(\\bar{\\rho} + \\frac{1 - \\bar{\\rho}}{M}\\right)",
            "explanation": "When 9 smooth families share average error correlation rho_bar near 0.95, adding a tenth structurally distinct tree family with lower error correlation pulls down the off-diagonal average rho_bar while introducing zero meta-weight estimation variance."
          }
        ]
      },
      "algorithm_steps": [
        "Partition the 2023-01-30 fit day into 6 contiguous temporal blocks with a 450-second (15x 30 s horizon) purge buffer at every block boundary.",
        "Fit all 9 smooth neural/PDE/state-space/linear perception families and the 6-bag sign-symmetric linear-leaf tree ensemble (tree_lin) on 2023-01-30, recording both full-day weights and 6-block out-of-block raw predictions [N, 74].",
        "Blend the 10 out-of-block raw matrices with exact uniform weight 1/10 in float64 and cast the result to float32 (autodrive/scores.py:blend_raw).",
        "Fit JointLeverageCalibrator zero-intercept slopes s_l on the blended out-of-block touch channel against realized 30-second post-delay midpoint displacements in basis points.",
        "At evaluation time on a post-cutoff day, run forward inference for each of the 10 frozen families on the incoming queue state x_t.",
        "Average the 10 raw [N, 74] outputs by 1/10 in float64 -> float32, multiply by the frozen fit-day leverage slopes s_l, and pass the calibrated edge tensor to RationalHJBController."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\nFAMILIES_10 = (\n    \"homog_swiglu_mlp\", \"adi_prony\", \"homog_liquid_ssm\",\n    \"rough_hawkes_wavenet\", \"fokker_planck_km\", \"uddo_physres\",\n    \"ridge_langevin\", \"kramers_langevin_de\", \"telegrapher_advection_pde\",\n    \"tree_lin\",\n)\n\ndef blend_equal10_raw(raw_by_family: dict[str, np.ndarray]) -> np.ndarray:\n    \"\"\"Exact uniform 1/10 blend in float64 cast to float32 ([N, 74]).\"\"\"\n    m_count = len(FAMILIES_10)\n    first = raw_by_family[FAMILIES_10[0]]\n    acc = np.zeros(first.shape, dtype=np.float64)\n    inv_m = 1.0 / float(m_count)\n    for name in FAMILIES_10:\n        mat = np.asarray(raw_by_family[name], dtype=np.float64)\n        if mat.shape != acc.shape:\n            raise ValueError(f\"Shape mismatch for {name}: {mat.shape} != {acc.shape}\")\n        acc += inv_m * mat\n    return acc.astype(np.float32)\n\ndef fit_zero_intercept_slope(\n    z_oob: np.ndarray, r_bp_oob: np.ndarray, sample_weight: np.ndarray\n) -> float:\n    \"\"\"Fit sign-preserving zero-intercept calibration slope s_l >= 0 on purged OOB.\"\"\"\n    w = np.asarray(sample_weight, dtype=np.float64)\n    z = np.asarray(z_oob, dtype=np.float64)\n    r = np.asarray(r_bp_oob, dtype=np.float64)\n    denom = float(np.sum(w * z * z))\n    if denom <= 1e-12:\n        return 0.0\n    slope = float(np.sum(w * z * r) / denom)\n    return max(0.0, slope)\n\ndef equal10_calibrated_edge_bp(\n    raw_by_family: dict[str, np.ndarray],\n    touch_col_by_delay: tuple[int, int],\n    slopes_by_delay: tuple[float, float],\n) -> np.ndarray:\n    \"\"\"Return [N, 2] unit-leverage calibrated touch edge in basis points.\"\"\"\n    blended = blend_equal10_raw(raw_by_family)\n    out = np.empty((blended.shape[0], 2), dtype=np.float32)\n    for slot_idx, (col, slope) in enumerate(zip(touch_col_by_delay, slopes_by_delay)):\n        out[:, slot_idx] = np.float32(slope) * blended[:, col]\n    return out",
      "pros": [
        "Zero meta-weight overfitting: exact 1/10 averaging avoids estimating simplex or ridge stacking weights from ~3,000 overlapping 30-second episodes on a single training day.",
        "Genuine architectural complementarity: adding bounded piecewise-linear decision trees (tree_lin) to nine smooth neural/PDE families lifted L26 1 s Sum4 by +0.6413 BTC (+17.4664 -> +18.1077 BTC).",
        "Exact sign-odd conservation: linear averaging and zero-intercept slope calibration preserve f(-x) = -f(x) across every horizon and wire-delay channel.",
        "Clean modular foundation: acts as the shared offline teacher and perception input for Autodrive Tiers XL, L, M, S, and the v41 neural students."
      ],
      "cons": [
        "Frozen linear slope rigidity: a fixed fit-day line cannot bend when post-cutoff days exhibit steeper or flatter volatility-to-return curves or saturation in extreme bins (+18.11 vs +20.41 BTC with causal MOC in Tier L).",
        "Full 10-family inference footprint: requires evaluating 9 neural/PDE models plus a 6-bag forest (42 MB bundle, ~1.95 ms/event on CPU) unless distilled downstream.",
        "Unbounded single-family outliers enter with weight 1/10: an extreme raw linear/PDE spike on a holiday tape is diluted by 10x rather than hard-clamped until downstream isotonic calibration."
      ],
      "conclusion": "Equal10 establishes the foundational lesson of single-day ensemble perception: when training history is limited to one 24-hour day, architectural diversity (pairing smooth differential-equation and neural operators with bounded sign-symmetric trees) combined with uniform 1/10 averaging beats learned stacking weights. Use Equal10 as the raw perception layer beneath causal monotone recalibration (Tiers L and XL) or as the denoising offline teacher for compact runtime students (Tiers M and S).",
      "student_qa": [
        {
          "question": "Why does uniform 1/10 averaging beat learned ridge or simplex stacking weights across the 10 families?",
          "answer": "On a single 24-hour tape, 30-second forward return windows overlap heavily, leaving only roughly 3,000 effectively independent 30-second blocks. Meanwhile, all 10 families predict the same physical quantity, so their out-of-block forecasts have ~0.95 pairwise correlation. Inversion of a nearly singular 10x10 correlation matrix on 3,000 noisy samples amplifies estimation error onto small eigenvalues—costing -2.46 BTC in pre-cutoff simplex tests—whereas uniform 1/10 weights have zero estimation variance."
        },
        {
          "question": "Why did adding just one tree family (tree_lin) to nine strong neural/PDE families help by +0.64 BTC?",
          "answer": "All nine continuous families apply smooth matrix multiplications, convolutions, or differential operators that extrapolate linearly or polynomially when input queue features jump to rare extremes. A bagged decision tree partitions input space into axis-aligned boxes with ridge-damped leaf regressions, giving a qualitatively lower tail-error correlation with smooth operators during sudden liquidity gaps."
        },
        {
          "question": "Why must JointLeverageCalibrator omit an intercept term?",
          "answer": "Every perception family is constructed to be sign-antisymmetric: negating buy/sell queue imbalances negates the raw score z -> -z. If the calibrator fitted e = a + s*z with a != 0, a balanced queue (z = 0) would command a permanent directional lean toward buying or selling all year long based solely on whether the 2023-01-30 training day drifted up or down."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "xl",
      "card_number": 35,
      "part_number": 3,
      "title": "Autodrive Tier XL — Full Supervised Autonomous Stack (Shipped Incumbent)",
      "readme_name": "Autodrive Tier XL",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 2023-01-30 alone + strictly causal in-day BookClock MOC updates and 5-copy paper FTL supervision (1-day task-eligible)",
      "compute_profile": "42 MB bundle · 2.17 ms/decision (CPU) · 25-bin PAVA refreshes every 10 s + 5 paper accounts per fee tier",
      "source_files": [
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/autonomy/shadow.py",
        "src/trading_olivie/autonomy/mode.py",
        "src/trading_olivie/autonomy/arbiters.py",
        "src/trading_olivie/autonomy/clock.py",
        "src/trading_olivie/selection/monotone.py"
      ],
      "benchmark_highlight": "Shipped library incumbent (fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +21.6724 BTC (Base +10.2863, 50 ms Delay +5.5005, Higher Fees +3.5947, Combined Stress +2.2909; HF2 = +5.8857 BTC; 3 s Sum4 = +20.2434 BTC; Cap25 Base = +2.7112 BTC). Paired 90% bootstrap vs 9-family reference: +4.21 [-1.29 .. +9.49] BTC (level on 26 days). Read once on 9 blind 2025 days ($0.10 price grid): Sum4 = -1.140 BTC.",
      "diagram_svg": "./static/book_cards/xl.svg",
      "mini_icon_svg": "./static/method_icons/xl.svg",
      "diagram_title": "Card 35 Architecture: Autodrive Tier XL Incumbent Stack",
      "diagram_desc": "Ten-family Equal10 perception feeding causal BookClock isotonic MOC recalibration and a 5-copy paper-account Follow-The-Leader Simplex supervisor.",
      "plain_english_summary": "Autodrive Tier XL is the flagship shipped autonomous decision stack in tradingOlivie. It wraps the 10-family Equal10 perception ensemble in two strictly causal runtime adaptation layers that address non-stationarity across months of changing market speed and transaction friction without ever peeking ahead in time.\n\nFirst, a BookClock-gated 25-bin Monotone Output Calibrator (MOC) replaces Equal10's rigid fit-day line with a smooth, non-decreasing S-curve estimated via the Pool Adjacent Violators Algorithm (PAVA). Every 10 seconds, MOC blends a 2023-01-30 prior curve (50% weight) with matured in-day 30-second price outcomes whose wire delay plus 30-second horizon (at least 31 s on BookClock) has completely elapsed (+2.30 BTC lift over Equal10). Second, a runtime safety supervisor runs five parallel paper-trading copies of the scheduled no-action band controller per fee tier with extra caution hurdles {0.00, +0.25, +0.50, +0.75, +1.00} basis points (1 bp = 10^-4 fractional price unit). During the first 2 hours of each day it defaults to the middle copy (+0.50 bp), and every 30 minutes thereafter Follow-The-Leader (FTL, GatedLeader z = 0) hands control to whichever copy has earned the highest causally settled paper equity (+1.26 BTC additional lift over Tier L).",
      "real_world_analogy": "Picture a Waymo self-driving vehicle driving from dry desert pavement into an evening rainstorm. Layer 1 (Equal10) is its 10-sensor perception fusion estimating stopping distance. Layer 2 (causal MOC) is an onboard traction estimator that checks actual braking deceleration from 31 seconds ago and bends the braking curve smoothly without ever allowing 'harder pedal = less braking' inversions. Layer 3 (5-copy paper FTL supervisor) runs five virtual co-pilots in background memory—ranging from sporty (+0.00 bp buffer) to cautious (+1.00 bp buffer)—scoring each co-pilot on road segments already behind the car and promoting the safest high-performing following distance every 30 minutes.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Equal10 Perception + Frozen Leverage Slope",
          "role": "Computes the 1/10 float64 average of all 10 diverse 1-day families and scales the raw touch forecast by the fit-day zero-intercept slope to obtain initial edge estimates."
        },
        {
          "step": 2,
          "block": "BookClock Maturity Gate (clock.py)",
          "role": "Advances monotonic venue receive timestamps and withholds every in-day observation until tau_mat = max(t + 31 s, recv_ns(t + wire_delay + 30 s)), yielding 0.0 bp pre-cut discrepancy across 24 mid-day truncation cuts."
        },
        {
          "step": 3,
          "block": "Causal 25-Bin Isotonic MOC (selection/monotone.py)",
          "role": "Digitizes forecasts into 25 fit-day quantile bins, blends 50% fit-day prior mass with matured in-day dollar-weighted outcomes every 10 s, runs PAVA strictly on supported bins (weights > 0), and interpolates a smooth monotone S-curve."
        },
        {
          "step": 4,
          "block": "5-Copy Paper Shadow Fleet & FTL Supervisor (autonomy/shadow.py)",
          "role": "Simulates 5 parallel ScheduledRationalHJBController copies at shifts (0.00, 0.25, 0.50, 0.75, 1.00) bp per fee level (low <= 1 bp vs high > 1 bp), holding copy 2 (+0.50 bp) for 7,200 s warmup and re-selecting the causal paper-equity leader every 1,800 s."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "K = 25",
            "meaning": "Number of symmetric quantile calibration bins learned on 2023-01-30."
          },
          {
            "symbol": "\\tau^{\\text{mat}}_i",
            "meaning": "Causal BookClock timestamp at which decision i's 30-second post-wire-delay midpoint displacement becomes observable."
          },
          {
            "symbol": "(W^{(0)}_k, y^{(0)}_k),\\; \\mathcal{K}_{\\text{known}} = \\{k : w^{\\text{fit}}_k > 0\\}",
            "meaning": "Unnormalized fit-day prior dollar-activity weight $W^{(0)}_k = p_0 w^{\\text{fit}}_k + p_{\\text{floor}}\\sum_j w^{\\text{fit}}_j$, fit-day bin value $y^{(0)}_k$, and index set of strictly supported fit-day bins."
          },
          {
            "symbol": "(W^{(\\text{day})}_k(t), S^{(\\text{day})}_k(t))",
            "meaning": "Cumulative in-day dollar-activity weight and weighted outcome sum in bin $k$ over matured events with $\\tau^{\\text{mat}}_i \\le t$."
          },
          {
            "symbol": "\\hat{\\mu}_k(t) \\in \\mathbb{R}",
            "meaning": "Monotone calibrated bin value in basis points after Pool Adjacent Violators (PAVA) on supported bins $\\mathcal{K}_{\\text{known}}$."
          },
          {
            "symbol": "\\delta_j \\in \\{0, 0.25, 0.50, 0.75, 1.00\\}",
            "meaning": "Extra positive entry-hurdle shift (in basis points) applied to paper controller copy $j \\in \\{0, 1, 2, 3, 4\\}$."
          },
          {
            "symbol": "E_j(t) = c_j(t) - \\frac{q_j(t)}{m(t)}",
            "meaning": "Causally settled BTC paper equity of copy $j$ at time $t$ (settled BTC cash $c_j$ minus USD inventory $q_j$ marked at midpoint $m(t)$, counting only fills with `knowable_ns <= t`)."
          },
          {
            "symbol": "\\Delta_{\\text{wire}} \\in \\{5\\text{ ms}, 50\\text{ ms}\\},\\; c_{\\text{fee}},\\; h_{\\text{band}}(q_j, \\tau_{\\text{rem}})",
            "meaning": "Network wire delay, per-side transaction service fee, and comfort-band half-width at inventory $q_j$ and remaining session time $\\tau_{\\text{rem}}$."
          },
          {
            "symbol": "j^*(t) \\in \\{0,1,2,3,4\\},\\; t_0,\\; t_{\\text{step}}",
            "meaning": "Active controller copy selected by Follow-The-Leader at 30-minute boundary $t_{\\text{step}}$ after session origin $t_0$."
          }
        ],
        "equations": [
          {
            "label": "BookClock Observation Maturity Condition",
            "latex": "\\tau^{\\text{mat}}_i = \\max\\!\\big(t_i + 31\\text{ s},\\; t_{\\text{recv}}(t_i + \\Delta_{\\text{wire}} + 30\\text{ s})\\big) \\le t",
            "explanation": "An in-day forecast/outcome pair $i$ is invisible to the calibrator until both at least 31 seconds of wall time have passed and the venue feed packet covering $t_i + \\Delta_{\\text{wire}} + 30\\text{ s}$ has physically arrived."
          },
          {
            "label": "Unnormalized Dollar-Weighted Prior Blend & Supported-Bin PAVA",
            "latex": "\\bar{y}_k(t) = \\frac{W^{(0)}_k y^{(0)}_k + S^{(\\text{day})}_k(t)}{W^{(0)}_k + W^{(\\text{day})}_k(t)}, \\qquad \\hat{\\mu}_{\\mathcal{K}_{\\text{known}}}(t) = \\arg\\min_{\\text{non-decreasing}} \\sum_{k \\in \\mathcal{K}_{\\text{known}}} \\big(W^{(0)}_k + W^{(\\text{day})}_k(t)\\big)\\big(\\mu_k - \\bar{y}_k(t)\\big)^2",
            "explanation": "Keeping $W^{(0)}_k = 0.50\\,w^{\\text{fit}}_k + 10^{-4}\\sum_j w^{\\text{fit}}_j$ in unnormalized fit-day dollar-activity units (`monotone.py:248`) ensures early morning trades nudge bins gradually around $y^{(0)}_k$ rather than jumping to 50% share on tick 1, while PAVA runs strictly on $\\mathcal{K}_{\\text{known}} = \\{k : w^{\\text{fit}}_k > 0\\}$ so unsupported extended tail knots (`1.5x, 2.5x, 5.0x` $q_{0.999}$) never drag supported bins."
          },
          {
            "label": "Sign-Symmetric Shifted Entry Hurdle in Paper Copy j",
            "latex": "\\tilde{e}_{j}(t) = \\operatorname{sign}\\!\\big(\\operatorname{MOC}_t(z_t)\\big)\\max\\!\\big(|\\operatorname{MOC}_t(z_t)| - \\delta_j,\\; 0\\big), \\qquad \\text{enter if } |\\operatorname{MOC}_t(z_t)| > c_{\\text{fee}} + h_{\\text{band}}(q_j, \\tau_{\\text{rem}}) + \\delta_j",
            "explanation": "Adding $\\delta_j \\ge 0$ to the positive entry hurdle (`scheduled.py:3-8`, or subtracting $\\delta_j$ separately from executable `[buy, sell]` edges) preserves exact odd symmetry $\\tilde{e}_j(-z_t) = -\\tilde{e}_j(z_t)$ and enforces zero action when $z_t = 0$."
          },
          {
            "label": "Causal Paper-Equity Follow-The-Leader Selection",
            "latex": "j^*(t) = \\begin{cases} 2 \\; (+0.50\\text{ bp}), & t - t_0 < 7200\\text{ s}, \\\\ \\arg\\max_{j \\in \\{0,\\dots,4\\}} \\big(E_j(t_{\\text{step}}) - E_j(t_0)\\big), & t - t_0 \\ge 7200\\text{ s} \\end{cases}",
            "explanation": "During the 2-hour opening warmup, XL uses copy 2 (+0.50 bp). At each 30-minute boundary thereafter, it selects the shadow copy with highest cumulative settled paper BTC gain computed over 600-second causal equity buckets."
          }
        ]
      },
      "algorithm_steps": [
        "Load the frozen 2023-01-30 Equal10 perception bundle, 6-block leverage slopes, and 25-bin prior MonotoneCalibration tables.",
        "Initialize one causal MOC state (delay_s=31.0, refresh_s=10.0, prior_share=0.5, floor_share=1e-4) and two 5-copy paper shadow fleets (one for low-fee <= 1 bp scenarios, one for high-fee > 1 bp scenarios) with shifts (0.0, 0.25, 0.5, 0.75, 1.0) bp.",
        "At each decision event t, check check_domain input health; if healthy, compute Equal10 raw blend and query the current MOC S-curve for calibrated expected return.",
        "Advance BookClock to current receive timestamp; whenever 10 seconds have elapsed since the last refresh, ingest all buffered events with tau_mat <= t and recompute supported-bin PAVA.",
        "Step all 5 paper shadow copies against the live offer queue, recording simulated fills with causal settlement timestamps knowable_ns = fill_recv_ns + latency_ns.",
        "Every 1,800 s after the initial 7,200 s warmup (where copy 2 = +0.50 bp leads), evaluate settled paper equity E_j = c_j - q_j / m(t) across 600 s buckets and set j*(t) = argmax_j E_j.",
        "Emit the live target dollar position from the active copy j*(t) (enforcing deterministic linear flatten-to-zero over the final 10 minutes of the UTC day)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\nSHIFTS_BP = (0.0, 0.25, 0.50, 0.75, 1.00)\n\ndef pava_nondecreasing(values: np.ndarray, weights: np.ndarray) -> np.ndarray:\n    \"\"\"Pool Adjacent Violators Algorithm on strictly supported bins (weights > 0).\"\"\"\n    blocks: list[list[float]] = []  # [weighted_sum, weight_sum, count]\n    for y, w in zip(values, weights):\n        blocks.append([float(y * w), float(w), 1])\n        while len(blocks) >= 2:\n            s_prev, w_prev, c_prev = blocks[-2]\n            s_curr, w_curr, c_curr = blocks[-1]\n            if (s_prev / w_prev) <= (s_curr / w_curr):\n                break\n            blocks[-2] = [s_prev + s_curr, w_prev + w_curr, c_prev + c_curr]\n            blocks.pop()\n    out = np.empty(len(values), dtype=np.float64)\n    idx = 0\n    for s_val, w_val, cnt in blocks:\n        mean_val = s_val / w_val\n        out[idx : idx + cnt] = mean_val\n        idx += cnt\n    return out\n\nclass CausalMOCAndFTLSupervisor:\n    def __init__(\n        self, bin_centers: np.ndarray, fit_values: np.ndarray, fit_weights: np.ndarray,\n        prior_share: float = 0.50, floor_share: float = 1e-4,\n    ) -> None:\n        self.centers = np.asarray(bin_centers, dtype=np.float64)\n        self.fit_y = np.asarray(fit_values, dtype=np.float64)\n        fw = np.asarray(fit_weights, dtype=np.float64)\n        # Unnormalized USD-activity prior_w + supported-bin mask (monotone.py:248-249)\n        self.prior_w = prior_share * fw + floor_share * float(np.sum(fw))\n        self.known = np.flatnonzero(fw > 0.0)\n        self.seen_w = np.zeros_like(fw)\n        self.seen_wr = np.zeros_like(fw)\n        self.table_y = self.fit_y.copy()\n        self.active_copy = 2  # +0.50 bp default during 7,200 s warmup\n\n    def refresh_moc(self, matured_bins: np.ndarray, matured_r_bp: np.ndarray, matured_usd_w: np.ndarray) -> None:\n        np.add.at(self.seen_w, matured_bins, matured_usd_w)\n        np.add.at(self.seen_wr, matured_bins, matured_usd_w * matured_r_bp)\n        vals = (self.prior_w * self.fit_y + self.seen_wr) / (self.prior_w + self.seen_w)\n        vals[self.known] = pava_nondecreasing(vals[self.known], (self.prior_w + self.seen_w)[self.known])\n        self.table_y = vals\n\n    def update_ftl_leader(self, elapsed_s: float, settled_paper_btc_gain: np.ndarray) -> int:\n        self.active_copy = 2 if elapsed_s < 7200.0 else int(np.argmax(settled_paper_btc_gain))\n        return self.active_copy\n\n    def calibrated_shifted_edge(self, raw_score: float) -> float:\n        cal_bp = float(np.interp(raw_score, self.centers, self.table_y))\n        shift = SHIFTS_BP[self.active_copy]\n        return float(np.sign(cal_bp) * max(abs(cal_bp) - shift, 0.0))\n\ndef replace_touch_edge(edge_4d: np.ndarray, new_touch_3d: np.ndarray) -> np.ndarray:\n    \"\"\"Update touch (k=0) while preserving additive deeper-tick offsets (monotone.py:288).\"\"\"\n    return (edge_4d + (new_touch_3d - edge_4d[..., 0])[..., None]).astype(edge_4d.dtype)",
      "pros": [
        "Strongest all-weather 1-day stack on the 26-month L26 panel (spanning $0.50 ticks pre-2024-08-01 and recorded $0.10 ticks from 2024-08 onward): +21.6724 BTC on 1 s and +20.2434 BTC on 3 s memory, with positive totals in every stress scenario (HF2 = +5.8857 BTC).",
        "Decomposable, additive engineering gains: +0.64 BTC from 10th tree family, +2.30 BTC from causal BookClock MOC, and +1.26 BTC from 5-copy paper FTL supervision.",
        "Provably causal runtime adaptation: BookClock maturity gating and FillLog.knowable_ns passed 24 mid-day truncation cuts across 3 days with 0.0 bp pre-cut discrepancy and 10/10 byte-identical batch-vs-live parity.",
        "Graceful regime throttling: on quiet or high-friction days, paper copies 3 and 4 (+0.75 / +1.00 bp) automatically pull the controller toward selectivity after the 2-hour warmup."
      ],
      "cons": [
        "Statistical humility on 26 days: the +4.21 BTC lift over the 9-family reference has a 90% stationary-bootstrap confidence interval of [-1.29 .. +9.49] BTC (level, not statistically separated at 26-day power).",
        "High uncapped market-volume footprint (56.3% share): under a strict 25% rolling 60-second market-volume cap (Cap25 Base), score compresses from +10.2863 to +2.7112 BTC (behind lighter Tier M at +3.9148 BTC).",
        "Fine-tick regime boundary: read once on 9 blind 2025 days—after BitMEX narrowed its minimum price step 5x ($0.50 -> $0.10 on 2024-08-01) while BTC rose ~4x (~20x finer relative grid step in basis points, ~0.22 bp -> ~0.01 bp)—XL scored -1.140 BTC Sum4 as top-of-book liquidity fragmented across micro-levels."
      ],
      "conclusion": "Autodrive Tier XL is the flagship 1-day autonomous architecture in tradingOlivie when full CPU headroom (~2.17 ms/event) is available and queue microstructure sits near the tick-bound regime on which its 10 perception families were trained. Every subsequent research campaign (v41, v42, v43) used XL as its pre-registered incumbent benchmark—and when none beat XL cleanly across both uncapped and volume-capped gates, XL was honestly retained.",
      "student_qa": [
        {
          "question": "Why does MOC exclude unsupported extended tail bins (`known = flatnonzero(fit_weights > 0)`) and keep `prior_w` in unnormalized USD units instead of normalizing `day_w` to 50% on the first tick?",
          "answer": "Two critical bugs happen if you normalize `day_w / sum(day_w)` or include zero-weight extended tail knots (`1.5x, 2.5x, 5.0x` $q_{0.999}$) in PAVA: (1) normalizing `day_w` gives the *very first* matured trade at 00:01 UTC full 50% day weight against the entire fit day! Keeping `prior_w = 0.50 * fit_weights + 1e-4 * sum(fit_weights)` in raw USD notional lets `seen_w` grow smoothly from $0 as real intraday volume arrives; and (2) flooring `prior_w` around `fit_values` while running PAVA strictly on `known = fit_weights > 0` prevents empty outer tail knots from pooling downward against supported bins (`monotone.py:248-280`)."
        },
        {
          "question": "Why did Tier XL lose -1.140 BTC on the 9 blind 2025 days when MOC and FTL are supposed to adapt online?",
          "answer": "MOC and FTL adapt the scalar output curve and entry hurdle, yet they still rely on Equal10's frozen input feature representation trained on `2023-01-30` (`$0.50` ticks at ~$23k BTC, where 1 tick was ~0.22 bp and thick queues bound at 1 tick). On `2024-08-01`, BitMEX narrowed its minimum price step 5x (`$0.50 -> $0.10`), and by 2025 (~$95k BTC) 1 tick was ~0.01 bp—roughly **20x finer in basis points**! Resting depth fragmented across thin micro-ticks with rapid top-of-book flicker that scalar output recalibration cannot reconstruct."
        },
        {
          "question": "In `autonomy/tiers.py`, why does Tier XL pool `base` + `longer_delay` under one `'low'`-fee supervisor and `higher_fees` + `combined_stress` under one `'high'`-fee supervisor instead of 4 separate or 1 combined supervisor?",
          "answer": "Service fee (`0.50 bp` vs `1.75 bp`) fundamentally changes the controller's trade frequency and optimal hurdle regime (~1.0 bp vs ~3.5 bp round-trip cost): on a moderately trending day, `+0.00 bp` shift may thrive on `0.50 bp` fees while bleeding heavily on `1.75 bp` fees—and if all 4 accounts were pooled into 1 supervisor, high-turnover low-fee BTC swings would drown out sparse high-fee fills! Conversely, `5 ms` and `50 ms` accounts *within* the same fee tier share the exact same fee hurdle and intraday signal-to-noise regime, so pooling their paired 10-minute causal equity increments doubles statistical sample size for Follow-The-Leader."
        },
        {
          "question": "MOC only recalibrates the touch (`k = 0`) forecast—why does `replace_touch_edge` (`monotone.py:288-300`) update deeper price rungs additively (`edge + (new - edge[..., 0])[..., None]`) instead of scaling all rungs multiplicatively?",
          "answer": "In the 6-rung `[N, side, latency, tick]` score tensor, the offset `edge[..., k] - edge[..., 0]` measures the **physical price-grid improvement minus conditional adverse-fill selection** of resting `k` ticks deeper in the queue—a quantity anchored in fixed basis-point tick geometry, not proportional to directional alpha! Multiplicative scaling `edge * (new / edge[..., 0])` would divide by near-zero when `edge[..., 0] ≈ 0`, flip rung ordering whenever `new` and `edge[..., 0]` differ in sign, and distort physical tick spacing during strong trends."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "l",
      "card_number": 36,
      "part_number": 3,
      "title": "Autodrive Tier L — Unsupervised Causal-MOC Fast Stack (Shipped)",
      "readme_name": "Autodrive Tier L",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 2023-01-30 alone + causal in-day BookClock MOC updates (supervisor=False; 1-day task-eligible)",
      "compute_profile": "42 MB bundle · 2.07 ms/decision (CPU) · 388 ms warm 4-scenario Studio replay · 1 controller state",
      "source_files": [
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/selection/monotone.py",
        "src/trading_olivie/autonomy/clock.py",
        "src/trading_olivie/controllers/rational_hjb.py"
      ],
      "benchmark_highlight": "Shipped fast autonomy tier (fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +20.4112 BTC (Base +10.5373, 50 ms Delay +5.2730, Higher Fees +3.0944, Combined Stress +1.5065; HF2 = +4.6010 BTC; 3 s Sum4 = +17.8730 BTC; Cap25 Base = +2.1283 BTC). Isolates the +2.3035 BTC gain of causal in-day MOC over frozen-line Equal10 (+18.1077 BTC).",
      "diagram_svg": "./static/book_cards/l.svg",
      "mini_icon_svg": "./static/method_icons/l.svg",
      "diagram_title": "Card 36 Architecture: Autodrive Tier L Unsupervised Fast Stack",
      "diagram_desc": "Equal10 perception plus causal BookClock isotonic MOC recalibration and a fixed +0.50 bp margin shift without the 5-copy shadow fleet.",
      "plain_english_summary": "Autodrive Tier L is the clean ablation and low-overhead sibling of Tier XL (`supervisor=False`, `recalibrate=True`, `shift_bp=0.5`). It keeps the exact 10-family Equal10 perception bank and the exact BookClock-causal 25-bin Monotone Output Calibrator (MOC), then feeds the calibrated forecast with a constant +0.50 basis-point caution margin directly into a single stationary RationalHJBController—dropping the 5-copy paper-trading shadow fleet.\n\nScientifically, Tier L answers a critical attribution question: how much of Tier XL's lift over Equal10 comes from online monotone output recalibration versus online threshold supervision? Even more revealing was an internal ablation inside Tier L itself: replacing the frozen fit-day line with a *static* 25-bin isotonic curve from 2023-01-30 actually *lost* -0.71 BTC on L26, whereas allowing that same 25-bin curve to update causally every 10 seconds from matured in-day outcomes added +3.01 BTC (net +2.30 BTC over Equal10). Online adaptation—not static curve flexibility—is the true engine.",
      "real_world_analogy": "Returning to the self-driving car analogy: Tier L keeps the full 10-sensor perception suite and the live 31-second-lag road-traction calibrator (MOC), while locking cruise-control following distance at a sensible constant middle setting (+0.50 bp) instead of running five virtual co-pilots in parallel. You get 94% of the highway performance with simpler state management and zero 2-hour mode-switching transitions.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Equal10 10-Family Perception Bank",
          "role": "Evaluates the 9 smooth neural/PDE families and 1 linear-leaf tree family on each queue update and averages them with uniform 1/10 weights."
        },
        {
          "step": 2,
          "block": "Frozen Fit-Day Leverage Scaling",
          "role": "Applies the 2023-01-30 zero-intercept delay-slot slopes s_5ms and s_50ms to convert raw volatility units into baseline basis-point touch forecasts."
        },
        {
          "step": 3,
          "block": "BookClock-Gated 25-Bin Isotonic MOC",
          "role": "Refreshes the 25-bin PAVA step-interpolated curve every 10 seconds using matured events (tau_mat >= 31 s), blending 50% fit-day prior mass with 50% matured in-day mass."
        },
        {
          "step": 4,
          "block": "Constant +0.50 bp Margin + Direct RationalHJBController",
          "role": "Subtracts a constant +0.50 bp safety buffer (Copy 2 of XL's grid) and executes a single comfort-band controller per scenario with zero shadow-copy bookkeeping."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "z_t \\in \\mathbb{R}",
            "meaning": "Baseline linearly scaled Equal10 touch forecast at decision event t."
          },
          {
            "symbol": "(c_1 < c_2 < \\dots < c_{25})",
            "meaning": "Fit-day symmetric quantile knot centers defining the 25 monotone bins."
          },
          {
            "symbol": "\\hat{\\mu}_k(t) \\in \\mathbb{R}",
            "meaning": "In-day PAVA-projected monotone bin edge in basis points at time t."
          },
          {
            "symbol": "\\operatorname{MOC}_t(z_t) \\in \\mathbb{R}",
            "meaning": "Piecewise-linear knot interpolation of raw score z_t through (c_k, mu_hat_k(t)) with flat outer clamping."
          },
          {
            "symbol": "\\delta_0 = 0.50\\text{ bp}",
            "meaning": "Fixed extra switching hurdle applied across the entire trading day."
          },
          {
            "symbol": "\\Delta_{\\text{MOC}}",
            "meaning": "Decomposition of Tier L's L26 gain into static fit-day isotonic shape (-0.71 BTC) plus online causal refresh (+3.01 BTC)."
          }
        ],
        "equations": [
          {
            "label": "Piecewise-Linear Monotone Knot Interpolation with Flat Tail Clamp",
            "latex": "\\operatorname{MOC}_t(z) = \\begin{cases} \\hat{\\mu}_1(t), & z \\le c_1, \\\\ \\hat{\\mu}_k(t) + \\frac{z - c_k}{c_{k+1} - c_k}\\big(\\hat{\\mu}_{k+1}(t) - \\hat{\\mu}_k(t)\\big), & c_k < z \\le c_{k+1}, \\\\ \\hat{\\mu}_{25}(t), & z > c_{25} \\end{cases}",
            "explanation": "Between interior quantile knots, linear interpolation turns PAVA's discrete non-decreasing values into a continuous monotone S-curve; outside [c_1, c_25], flat clamping bounds extreme holiday input spikes."
          },
          {
            "label": "Sign-Symmetric Fixed-Margin Comfort-Band Rule",
            "latex": "e^{\\text{eff}}_t = \\operatorname{sign}\\!\\big(\\operatorname{MOC}_t(z_t)\\big)\\max\\!\\big(|\\operatorname{MOC}_t(z_t)| - \\delta_0,\\; 0\\big), \\qquad \\delta_0 = 0.50\\text{ bp}",
            "explanation": "Adding $\\delta_0 = 0.50\\text{ bp}$ symmetrically to the positive entry hurdle holds following-distance caution constant from 00:00 to 24:00 UTC while keeping exact zero action at $z_t = 0$."
          },
          {
            "label": "Static Shape vs Online Causal Refresh Decomposition",
            "latex": "S_{\\text{Tier L}} - S_{\\text{Equal10}} = \\big(S_{\\text{Static PAVA}} - S_{\\text{Equal10}}\\big) + \\big(S_{\\text{Causal PAVA}} - S_{\\text{Static PAVA}}\\big) = (-0.71\\text{ BTC}) + (+3.01\\text{ BTC}) = +2.30\\text{ BTC}",
            "explanation": "Fitting 25 bins on 2023-01-30 and freezing them slightly overfit day-one bin noise (-0.71 BTC), whereas updating those 25 bins causally each day recovered +3.01 BTC by tracking day-specific signal-to-return scale."
          }
        ]
      },
      "algorithm_steps": [
        "Load the 2023-01-30 Equal10 perception bundle and 25-bin prior MonotoneCalibration knots (c_1..c_25, prior weights, prior means).",
        "Initialize one causal MonotoneCalibration state per wire-delay slot (delay_s=31.0, refresh_s=10.0, prior_share=0.5, floor_share=1e-4) and one RationalHJBController with constant margin shift +0.50 bp.",
        "For each event t on the incoming venue tape, compute the Equal10 1/10 raw average and baseline linear touch score z_t.",
        "Advance BookClock; if >= 10 s have elapsed since the previous calibration refresh, absorb all buffered forecast/return pairs whose maturity time tau_mat <= t and run supported-bin PAVA.",
        "Evaluate e_eff(t) = MOC_t(z_t) - 0.50 bp via linear interpolation across (c_k, mu_hat_k(t)) with flat boundary clamping.",
        "Pass e_eff(t) into RationalHJBController to update target inventory inside `[-$1M, +$1M]` (and linearly flatten over the final 10 minutes of the day)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\nclass TierLUnsupervisedStack:\n    \"\"\"Autodrive Tier L: Equal10 + BookClock Causal MOC + Constant +0.50 bp Shift.\"\"\"\n\n    def __init__(\n        self, knots: np.ndarray, prior_means_bp: np.ndarray, prior_weights: np.ndarray,\n        shift_bp: float = 0.50, delay_s: float = 31.0, refresh_s: float = 10.0,\n    ) -> None:\n        self.knots = np.asarray(knots, dtype=np.float64)\n        self.fit_y = np.asarray(prior_means_bp, dtype=np.float64)\n        fw = np.asarray(prior_weights, dtype=np.float64)\n        # Unnormalized USD-activity prior + strictly supported bin mask (monotone.py:248-249)\n        self.prior_w = 0.50 * fw + 1e-4 * float(np.sum(fw))\n        self.known = np.flatnonzero(fw > 0.0)\n        self.day_w = np.zeros_like(fw)\n        self.day_s = np.zeros_like(fw)\n        self.curve_y = self.fit_y.copy()\n        self.shift_bp = shift_bp\n        self.delay_s = delay_s\n        self.refresh_s = refresh_s\n        self.last_refresh_s = -1e9\n        self.pending: list[tuple[float, int, float, float]] = []\n\n    def step_event(self, now_s: float, z_score: float, fee_plus_band_bp: float) -> float:\n        if now_s - self.last_refresh_s >= self.refresh_s:\n            still_waiting = []\n            changed = False\n            for mat_s, b_idx, r_bp, w_obs in self.pending:\n                if mat_s <= now_s:\n                    self.day_w[b_idx] += w_obs\n                    self.day_s[b_idx] += w_obs * r_bp\n                    changed = True\n                else:\n                    still_waiting.append((mat_s, b_idx, r_bp, w_obs))\n            self.pending = still_waiting\n            if changed:\n                self._recompute_pava()\n            self.last_refresh_s = now_s\n        cal_bp = float(np.interp(z_score, self.knots, self.curve_y))\n        hurdle_bp = fee_plus_band_bp + self.shift_bp\n        return cal_bp if abs(cal_bp) > hurdle_bp else 0.0\n\n    def _recompute_pava(self) -> None:\n        vals = (self.prior_w * self.fit_y + self.day_s) / (self.prior_w + self.day_w)\n        y = vals[self.known].copy()\n        w = (self.prior_w + self.day_w)[self.known].copy()\n        for i in range(1, len(y)):\n            if y[i] < y[i - 1]:\n                j = i\n                while j > 0 and y[j] < y[j - 1]:\n                    w_pool = w[j - 1] + w[j]\n                    mean_pool = (w[j - 1] * y[j - 1] + w[j] * y[j]) / w_pool\n                    y[j - 1] = y[j] = mean_pool\n                    w[j - 1] = w[j] = w_pool / 2.0\n                    j -= 1\n        vals[self.known] = y\n        self.curve_y = vals",
      "pros": [
        "Slightly beats XL in pure low-fee Base (+10.5373 vs +10.2863 BTC on L26 1 s) because it never switches into an overly cautious shadow copy after a choppy morning.",
        "Stateless controller supervision: eliminates 5x paper fill logs, equity buckets, and 30-minute policy-handoff discontinuities, delivering 388 ms warm 4-scenario replays in the interactive Studio.",
        "Clean scientific baseline for v41/v42 modules: served as the exact control spine for testing Live Readout (fam03q) and the 84% Probability Gate (probgate)."
      ],
      "cons": [
        "Trails Tier XL on High-Fee scenarios (HF2 = +4.6010 vs +5.8857 BTC: Higher Fees +3.0944 vs +3.5947, Combined Stress +1.5065 vs +2.2909 BTC) and 50 ms Delay (+5.2730 vs +5.5005 BTC), where XL's 5-copy FTL supervisor steps up to +0.75/+1.00 bp shifts (-1.26 BTC total L26 gap).",
        "Larger 1 s -> 3 s liquidity-memory drop (-2.54 BTC: +20.41 -> +17.87 BTC) compared with supervised Tier XL (-1.43 BTC: +21.67 -> +20.24 BTC).",
        "Still carries the full 42 MB 10-family perception cost (~2.07 ms/event), saving only ~0.10 ms/event over Tier XL."
      ],
      "conclusion": "Autodrive Tier L is the ideal shipped choice when an engineer wants deterministic, single-controller execution without online threshold switching—and in Studio `auto_best` it serves as the preferred low-fee tightly anchored fast model when full XL supervision is unnecessary. Its +2.30 BTC lift over Equal10 proves that causal in-day monotone recalibration is the single highest-leverage post-perception component in the library.",
      "student_qa": [
        {
          "question": "Why did static 25-bin PAVA lose -0.71 BTC relative to a simple line, whereas online causal 25-bin PAVA gained +2.30 BTC?",
          "answer": "A 25-bin isotonic curve has 25 monotone degrees of freedom vs 1 degree of freedom for a zero-intercept line. Fitted once on 2023-01-30 and frozen forever, its local kinks reflect idiosyncratic 2023-01-30 bin noise (-0.71 BTC). When updated every 10 seconds from today's matured 30-second outcomes, however, those 25 monotone knots adapt to today's overall volatility slope and tail saturation—turning -0.71 BTC into +2.30 BTC (+3.01 BTC swing)."
        },
        {
          "question": "Why does flat clamping above c_25 help on some days and hurt on others?",
          "answer": "Flat clamping caps every extreme raw score z > c_25 at the top bin mean mu_hat_25(t). On noisy holiday spikes, clamping prevents wild over-trading; on genuine runaway breakout trends, it understates true upper-tail edge—motivating AdaptiveMethodSelector v2's tail-preserving MOC variant (tail_slope = 0.75) in Card 42."
        },
        {
          "question": "Why does dropping 5 paper controllers only save 0.10 ms out of 2.17 ms per decision?",
          "answer": "Roughly 95% of Tier XL's CPU budget (~1.95 ms) is spent running forward passes through the 9 neural/PDE models and 6-bag tree ensemble on [143] input features. Stepping five scalar comfort-band state machines takes ~0.10 ms total. Real latency compression requires distilling the perception trunk itself (Tiers M and S)."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "m",
      "card_number": 37,
      "part_number": 3,
      "title": "Autodrive Tier M — Teacher-Distilled Zero-Neural Stack (Research)",
      "readme_name": "Autodrive Tier M",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 2023-01-30 alone via held-block OOF teacher distillation from Equal10 + causal in-day MOC (1-day task-eligible)",
      "compute_profile": "2.2 MB bundle · 0.67 ms/decision (CPU, 3.2x faster & 19x smaller than XL) · Zero PyTorch neural networks at runtime",
      "source_files": [
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/models/scale_free_ridge.py",
        "src/trading_olivie/models/tree_ensembles.py",
        "src/trading_olivie/selection/monotone.py"
      ],
      "benchmark_highlight": "Zero-neural distilled research tier (fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +17.9903 BTC (Base +9.7397, 50 ms Delay +4.9324, Higher Fees +2.3506, Combined Stress +0.9675; HF2 = +3.3181 BTC; 3 s Sum4 = +15.9667 BTC), lifting +2.83 BTC over label-trained Ridge+Trees (+15.16 BTC) and achieving #2 overall Cap25 Base = +3.9148 BTC (+1.20 BTC ahead of XL!).",
      "diagram_svg": "./static/book_cards/m.svg",
      "mini_icon_svg": "./static/method_icons/m.svg",
      "diagram_title": "Card 37 Architecture: Autodrive Tier M Zero-Neural Distilled Stack",
      "diagram_desc": "Offline teacher distillation from Equal10 into Scale-Free Ridge and 6-Bag Z2 Linear-Leaf Trees, paired with online causal MOC recalibration and zero neural networks at runtime.",
      "plain_english_summary": "Autodrive Tier M asks a classic systems-engineering question: can we eliminate *every* neural network and partial-differential-equation solver at runtime—shrinking model footprint 19x (42 MB -> 2.2 MB) and cutting latency 3.2x (2.17 ms -> 0.67 ms)—while retaining almost all of Equal10's perception quality?\n\nTraining a simple linear ridge model plus decision trees directly on raw 30-second market price changes scored +15.16 BTC on L26 because raw 30-second price outcomes have a tiny signal-to-noise ratio (~99% unforecastable arrival noise). Tier M instead uses **offline knowledge distillation** on 2023-01-30: it computes Equal10's 6-block purged out-of-block predictions Y_teach [N, 74] and trains two pure-CPU tabular students—a volatility-deflated linear model (`ScaleFreeRidgeModel`) and a 6-bag sign-symmetric linear-leaf tree forest (`Z2BaggedTreeModel`, compiled into contiguous flat arrays)—to regress onto Y_teach rather than raw noisy returns! Paired with Tier L's causal 25-bin MOC (+0.50 bp shift), distillation jumps L26 1 s performance from +15.16 to +17.9903 BTC—and under a realistic 25% market-volume participation cap (`Cap25 Base`), Tier M's naturally selective 43.6% turnover earns +3.9148 BTC, outperforming full Tier XL (+2.7112 BTC)!",
      "real_world_analogy": "Imagine training a lightweight embedded microcontroller for a drone's wind-gust stabilizer. If the microcontroller tries to learn aerodynamics directly from chaotic raw wind-tunnel pressure spikes, its shallow decision trees chase turbulence noise. Instead, you first run a supercomputer fluid-dynamics ensemble (Equal10) on yesterday's flight log to extract clean lift/drag surfaces, then train the microcontroller's lookup trees to copy the supercomputer's smooth forces. At flight time, the supercomputer stays in the lab while the 2.2 MB C-array controller flies the drone in 670 microseconds.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Offline Held-Block Equal10 Teacher (2023-01-30 Only)",
          "role": "Generates purged 6-block out-of-block soft targets Y_teach [N, 74] on 2023-01-30, filtering out ~99% idiosyncratic 30-second execution noise while keeping strictly zero information from any post-2023-01-30 day."
        },
        {
          "step": 2,
          "block": "Student 1: ScaleFreeRidgeModel (ridge_d)",
          "role": "Fits closed-form volatility-deflated linear ridge weights onto Y_teach over the 95-feature sign-odd core95 vector, capturing smooth global linear gradients."
        },
        {
          "step": 3,
          "block": "Student 2: 6-Bag Z2BaggedTreeModel (CompiledForest)",
          "role": "Fits 6 sign-antisymmetric decision trees with ridge-regularized linear leaves onto Y_teach, capturing multi-feature interactions and threshold saturations in 2.2 MB of flat arrays."
        },
        {
          "step": 4,
          "block": "classic_dd Blend + Causal 25-Bin MOC + HJB",
          "role": "Blends the distilled linear and tree students, passes the stream through BookClock-causal 25-bin PAVA recalibration (+0.50 bp margin), and executes RationalHJBController in 0.67 ms."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "X \\in \\mathbb{R}^{N \\times 95}",
            "meaning": "Sign-odd core95 tabular queue feature matrix on 2023-01-30."
          },
          {
            "symbol": "Y^{\\text{teach}} \\in \\mathbb{R}^{N \\times 74}",
            "meaning": "Purged 6-block out-of-block Equal10 teacher forecast matrix on 2023-01-30."
          },
          {
            "symbol": "W_{\\text{ridge}} \\in \\mathbb{R}^{95 \\times 74}",
            "meaning": "Closed-form L2-penalized linear student matrix distilled against Y^teach."
          },
          {
            "symbol": "T_{\\text{forest}}(x) \\in \\mathbb{R}^{74}",
            "meaning": "Sign-symmetric 6-bag linear-leaf tree student prediction satisfying T_forest(-x) = -T_forest(x)."
          },
          {
            "symbol": "\\alpha_{\\text{tree}} \\in (0, 1)",
            "meaning": "Fixed blend weight combining ScaleFreeRidgeModel and Z2BaggedTreeModel in classic_dd."
          },
          {
            "symbol": "r_{\\text{raw}} = f^*(x) + \\xi",
            "meaning": "Decomposition of noisy 30-second realized return into true conditional expectation f*(x) plus high-variance zero-mean shock xi."
          },
          {
            "symbol": "D_w,\\; \\lambda > 0,\\; B = 6,\\; \\beta_{b,\\text{leaf}(x)}",
            "meaning": "Diagonal sample-weight matrix, ridge L2 regularization constant, number of bagged trees, and ridge-regularized linear-leaf coefficient vector."
          }
        ],
        "equations": [
          {
            "label": "Denoised Teacher Target Variance Advantage",
            "latex": "\\mathbb{E}\\big[\\|Y^{\\text{teach}}(x) - f^*(x)\\|^2\\big] \\ll \\mathbb{E}\\big[\\|r_{\\text{raw}} - f^*(x)\\|^2\\big] = \\mathbb{E}\\big[\\|Y^{\\text{teach}}(x) - f^*(x)\\|^2\\big] + \\operatorname{Var}(\\xi)",
            "explanation": "Because raw 30-second price outcomes contain enormous unforecastable order-arrival variance Var(xi), regressing trees onto Y^teach prevents greedy split search from chasing accidental single-day return spikes."
          },
          {
            "label": "Closed-Form Distilled Scale-Free Ridge Student",
            "latex": "W_{\\text{ridge}} = \\left(X^\\top D_w X + \\lambda I_{95}\\right)^{-1} X^\\top D_w Y^{\\text{teach}}",
            "explanation": "Solves all 74 target channels simultaneously on volatility-normalized features X with diagonal sample weights D_w and Tikhonov regularization lambda > 0 (zero intercept preserves exact odd symmetry)."
          },
          {
            "label": "Sign-Antisymmetric Linear-Leaf Tree Student",
            "latex": "T_{\\text{forest}}(x) = \\frac{1}{2B}\\sum_{b=1}^{B} \\Big(g_b(x) - g_b(-x)\\Big), \\qquad g_b(x) = X_{\\text{leaf}}\\beta_{b,\\text{leaf}(x)}",
            "explanation": "Each of the B = 6 trees is fitted on mirrored pairs (x_i, Y^teach_i) and (-x_i, -Y^teach_i) and evaluated antisymmetrically, ensuring exact zero drift at x = 0."
          },
          {
            "label": "Runtime Zero-Neural Perception + Sign-Symmetric Causal MOC",
            "latex": "\\hat{y}_M(x_t) = (1 - \\alpha_{\\text{tree}})\\, x_t^\\top w_{\\text{ridge}} + \\alpha_{\\text{tree}}\\, T_{\\text{forest}}(x_t), \\qquad e^{\\text{eff}}_t = \\operatorname{sign}\\!\\big(\\operatorname{MOC}_t(\\hat{y}_M)\\big)\\max\\!\\big(|\\operatorname{MOC}_t(\\hat{y}_M)| - 0.50,\\; 0\\big)",
            "explanation": "At runtime, Equal10 is never loaded; only the 95-dot-product ridge vector, the 6-tree compiled array traversal, and the sign-symmetric +0.50 bp hurdle shift execute."
          }
        ]
      },
      "algorithm_steps": [
        "On 2023-01-30, run 6-block 450 s-purged cross-fitting of all 10 Equal10 families to obtain held-block out-of-block teacher targets Y_teach [N, 74].",
        "Fit ScaleFreeRidgeModel on (X_core95, Y_teach) via closed-form Cholesky ridge regression with zero intercept.",
        "Construct mirrored dataset ([X; -X], [Y_teach; -Y_teach]) and fit 6 bagged Z2BaggedTreeModel trees with ridge-regularized linear leaves, compiling split indices, thresholds, and leaf weights into flat numpy arrays.",
        "Fit the 6-block out-of-block leverage slope and 25-bin prior MonotoneCalibration knots on the blended (Ridge + Tree) student predictions (never using the teacher's calibrator directly when student dispersion differs, or fitting OOB cleanly).",
        "Serialize only the 2.2 MB Ridge + CompiledForest + prior MOC bundle (zero PyTorch dependencies).",
        "At runtime on each event, evaluate Ridge + CompiledForest in 0.67 ms, refresh BookClock-gated MOC every 10 s on matured 31 s outcomes, subtract +0.50 bp, and step RationalHJBController."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef fit_distilled_ridge(\n    x_odd: np.ndarray, y_teacher_oof: np.ndarray, l2_reg: float = 100.0\n) -> np.ndarray:\n    \"\"\"Closed-form zero-intercept ridge student distilled on Equal10 OOF targets.\"\"\"\n    x64 = np.asarray(x_odd, dtype=np.float64)\n    y64 = np.asarray(y_teacher_oof, dtype=np.float64)\n    gram = x64.T @ x64 + l2_reg * np.eye(x64.shape[1], dtype=np.float64)\n    rhs = x64.T @ y64\n    w_ridge = np.linalg.solve(gram, rhs)\n    return w_ridge.astype(np.float32)\n\ndef eval_antisymmetric_compiled_tree(\n    x_row: np.ndarray,\n    feat_idx: np.ndarray,\n    thresh: np.ndarray,\n    left_child: np.ndarray,\n    right_child: np.ndarray,\n    leaf_const: np.ndarray,\n    leaf_coeff: np.ndarray,\n) -> float:\n    \"\"\"Evaluate CompiledForest tree antisymmetrically (child < 0 -> leaf_idx = -child - 1).\"\"\"\n    def _traverse(vec: np.ndarray) -> float:\n        node = 0\n        while node >= 0:\n            if vec[feat_idx[node]] <= thresh[node]:\n                node = int(left_child[node])\n            else:\n                node = int(right_child[node])\n        leaf_id = -node - 1\n        return float(leaf_const[leaf_id] + np.dot(leaf_coeff[leaf_id], vec))\n\n    return 0.5 * (_traverse(x_row) - _traverse(-x_row))\n\ndef tier_m_perception_step(\n    x_core95: np.ndarray,\n    w_ridge_touch: np.ndarray,\n    forest_trees: list[tuple],\n    alpha_tree: float = 0.50,\n) -> float:\n    \"\"\"Zero-neural Tier M raw touch score in ~0.67 ms.\"\"\"\n    pred_lin = float(np.dot(x_core95, w_ridge_touch))\n    pred_tree = float(\n        np.mean([eval_antisymmetric_compiled_tree(x_core95, *t) for t in forest_trees])\n    )\n    return (1.0 - alpha_tree) * pred_lin + alpha_tree * pred_tree",
      "pros": [
        "Zero PyTorch / GPU / neural-runtime footprint: runs in 0.67 ms/event from a 2.2 MB pure NumPy/C-array bundle (3.2x faster and 19x smaller than Tiers XL and L).",
        "Huge +2.83 BTC distillation dividend: regressing onto Equal10 held-block soft targets lifted L26 1 s Sum4 from +15.16 BTC (label-trained) to +17.9903 BTC—approaching standalone Equal10 (+18.1077 BTC) while beating it on 50 ms Delay (+4.9324 vs +4.6917 BTC) and Combined Stress (+0.9675 vs +0.1163 BTC)!",
        "Superior volume-capped efficiency: ranks #2 across all 1-day methods on Cap25 Base (+3.9148 BTC at 43.6% volume share vs +2.7112 BTC for Tier XL at 56.3% uncapped share)."
      ],
      "cons": [
        "Weaker high-fee tail precision than neural tiers: under Combined Stress (1.75 bp fee + 50 ms wire delay), Tier M earns +0.9675 BTC vs +1.5065 BTC (Tier L) and +2.2909 BTC (Tier XL) because tabular trees miss temporal wave/state-space dynamics captured by SSM/WaveNet/PDE trunks.",
        "Requires training the full 10-family Equal10 teacher offline on the fit day before student distillation can run.",
        "No 5-copy FTL supervisor, leaving it exposed to intraday threshold drift on choppy high-fee sessions."
      ],
      "conclusion": "Autodrive Tier M proves that most of a 10-family neural/PDE ensemble's low-fee alpha can be compressed into pure linear algebra plus compiled linear-leaf trees—provided the students learn from purged teacher soft targets rather than raw noisy returns, and retain online causal MOC at runtime. For CPU-constrained or volume-capped (<= 25% market share) deployments, Tier M sits on the Pareto frontier.",
      "student_qa": [
        {
          "question": "Why does compressing 10 families into `ridge_d + tree_d` (`Tier M`) jump +1.20 BTC ahead of `Tier XL` under the 25% 60-second volume cap (`+3.91` vs `+2.71 BTC`), outperforming post-hoc Lagrange pacing (`V43-P`, `+1.49 BTC`)?",
          "answer": "Compare all three mechanisms on a bursty tape: uncapped `Tier XL` (`56.3%`–`60.9%` raw demand) acts on subtle neural/PDE micro-edges (`+0.9..+1.3 bp`) right *before* a major burst, exhausting its rolling 60-second 25% market-share quota seconds before the `+4 bp` main breakout arrives (`+2.71 BTC`). Post-hoc Lagrange integral pacing (`V43-P`, Card 45, `+1.49 BTC`) reacts *with phase lag*: its dual penalty $\\lambda_t$ starts at `0` (still letting early low-value ticks eat quota) and ramps to `+3..4 bp` right in the middle of the breakout! Compressing perception into `ridge_d + tree_d` (`43.6%` uncapped share) acts as a **zero-lag structural low-pass filter**: weak neural micro-oscillations vanish instantaneously at $t = 0$, keeping the 60-second volume bucket fresh for unmistakable queue dislocations (`+3.91 BTC`)."
        },
        {
          "question": "Why must Tier M distill onto held-block out-of-block (OOF) teacher predictions instead of full-day in-sample Equal10 predictions?",
          "answer": "On 2023-01-30, Equal10's neural networks and trees partially memorize training-block idiosyncrasies, giving inflated in-sample forecast variance. If Tier M distilled onto in-sample teacher outputs, both the student weights and its subsequent calibration curve would inherit memorized training spikes (the exact 2nd-order stacking leak quantified at +8.24 BTC of illusory fit-day bias in v41!). Purged 6-block OOF targets prevent that leak."
        },
        {
          "question": "Why keep ScaleFreeRidgeModel alongside Z2BaggedTreeModel instead of using trees alone?",
          "answer": "Axis-aligned tree splits approximate diagonal linear combinations (like weighted multi-level queue imbalance across 10 price levels) via jagged staircases unless depth is huge. Pairing a global smooth linear hyperplane (ScaleFreeRidgeModel) with shallow residual-like linear-leaf trees lets the linear model handle smooth global tilts while trees specialize in saturation and cross-feature interactions."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "s",
      "card_number": 38,
      "part_number": 3,
      "title": "Autodrive Tier S — 30 KB Distilled Linear Floor (Research)",
      "readme_name": "Autodrive Tier S",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 2023-01-30 alone via held-block OOF teacher distillation into single linear operator (recalibrate=False, supervisor=False; 1-day task-eligible)",
      "compute_profile": "30 KB ONNX / NumPy linear graph · 0.4 µs model dot product / 0.02 ms full decision (108x faster & 1,400x smaller than XL)",
      "source_files": [
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/models/scale_free_ridge.py",
        "src/trading_olivie/calibration/calibrator.py"
      ],
      "benchmark_highlight": "Ultra-compact linear floor (fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +7.3430 BTC (Base +6.4924, 50 ms Delay +0.6895, Higher Fees +2.4337, Combined Stress -2.2725; HF2 = +0.1612 BTC; 3 s Sum4 = +6.3526 BTC; Cap25 Base = +2.6914 BTC at 32.6% share). Teacher distillation more than doubles label-trained linear ridge (+3.58 -> +7.3430 BTC)!",
      "diagram_svg": "./static/book_cards/s.svg",
      "mini_icon_svg": "./static/method_icons/s.svg",
      "diagram_title": "Card 38 Architecture: Autodrive Tier S 30 KB Ultra-Fast Floor",
      "diagram_desc": "1,400x compression of the 42 MB 10-family teacher into one 30 KB volatility-deflated linear matrix with frozen calibration and 20-microsecond stateless execution.",
      "plain_english_summary": "Autodrive Tier S defines the extreme minimal-compute boundary of the autonomous-driving ladder: what happens when we compress the entire 42 MB 10-family perception stack into a **single 30 KB matrix multiplication** (`ScaleFreeRidgeModel`, `recalibrate=False`, `supervisor=False`, `shift_bp=0.0`) that executes its model forward pass in **0.4 microseconds** (0.02 ms end-to-end with feature scaling and no-action comfort-band HJB control)?\n\nEven at this ultra-stripped 30 KB limit, teacher distillation delivers a striking scientific result: fitting the exact same linear ridge operator directly on noisy 2023-01-30 returns earned +3.58 BTC on L26, whereas distilling it onto Equal10's held-block out-of-block forecasts more than doubled 26-month performance to **+7.3430 BTC** (and nearly matched XL's volume-capped score: +2.6914 vs +2.7112 BTC on Cap25 Base!). Equally important is where Tier S breaks: without nonlinear trees to cap extreme queue spikes and without online causal MOC to adapt calibration slopes, Combined Stress (1.75 bp fee + 50 ms wire delay) falls to **-2.2725 BTC**—proving exactly why Tiers M, L, and XL need nonlinear bounding and online monotone recalibration.",
      "real_world_analogy": "Tier S is the emergency mechanical backup reflex wired directly into a vehicle's steering column—a single weighted sum of wheel-speed and lane-offset voltages burned onto a 30-kilobyte ROM chip that responds in 400 nanoseconds. On dry, clear highway lanes (low-fee Base: +6.52 BTC), that reflex keeps the car centered surprisingly well because its weights were distilled from a full supercomputer driver. In icy crosswinds with worn brakes (Combined Stress: -2.27 BTC), however, a fixed linear reflex overshoots whenever sensor voltages spike.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Offline Equal10 Teacher Soft Targets (2023-01-30)",
          "role": "Supplies denoised 6-block out-of-block forecast targets Y_teach [N, 74] on 2023-01-30 so the linear student solves for the best hyperplane projection of the 10-family surface."
        },
        {
          "step": 2,
          "block": "30 KB ScaleFreeRidgeModel (0.4 µs Matrix-Vector Multiply)",
          "role": "Multiplies the 95-element volatility-deflated odd feature vector x_t by a frozen [95 x 74] float32 weight matrix (exportable as a standalone ONNX MatMul graph)."
        },
        {
          "step": 3,
          "block": "Frozen 6-Block Linear Leverage Calibrator (No Online MOC)",
          "role": "Applies fixed 2023-01-30 zero-intercept slopes s_l with shift_bp = 0.0 and recalibrate = False, making runtime inference completely stateless outside inventory tracking."
        },
        {
          "step": 4,
          "block": "Direct Stationary RationalHJBController (0.02 ms Total)",
          "role": "Maps linear basis-point forecasts directly into comfort-band target positions—prospering in Base (+6.52 BTC) while revealing linear tail overshoot in Combined Stress (-2.27 BTC)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\tilde{x}_t = x_t / \\hat{\\sigma}_t \\in \\mathbb{R}^{95}",
            "meaning": "Scale-free odd feature vector normalized by trailing local midpoint volatility sigma_hat_t."
          },
          {
            "symbol": "W_S \\in \\mathbb{R}^{95 \\times 74}",
            "meaning": "Frozen 30 KB float32 weight matrix (~7,030 parameters = 28.1 KB) distilled from Equal10 OOF."
          },
          {
            "symbol": "w_{\\text{eff},\\ell} = s_{\\ell}\\, W_{S,:,\\text{touch}(\\ell)} \\in \\mathbb{R}^{95}",
            "meaning": "Fused single-vector dot product combining linear perception and frozen leverage slope s_l."
          },
          {
            "symbol": "\\hat{e}^{(S)}_{t,\\ell} = \\tilde{x}_t^\\top w_{\\text{eff},\\ell},\\; \\lambda > 0",
            "meaning": "Unbounded linear calibrated edge estimate in basis points (0.4 microseconds on CPU) and Tikhonov L2 ridge penalty."
          }
        ],
        "equations": [
          {
            "label": "Fused Single-Dot-Product Inference Operator",
            "latex": "\\hat{e}^{(S)}_{t,\\ell} = s_{\\ell}\\left(\\tilde{x}_t^\\top W_{S,:,\\text{touch}(\\ell)}\\right) = \\tilde{x}_t^\\top w_{\\text{eff},\\ell}",
            "explanation": "Because both ScaleFreeRidgeModel and JointLeverageCalibrator are zero-intercept linear maps, their composition collapses at deployment time into one 95-element dot product per wire-delay slot."
          },
          {
            "label": "Teacher Projection Theorem (L2 Distillation)",
            "latex": "w_S = \\arg\\min_{w} \\mathbb{E}_{2023\\text{-}01\\text{-}30}\\!\\left[\\big(Y^{\\text{teach}}(x) - \\tilde{x}^\\top w\\big)^2\\right] + \\lambda \\|w\\|_2^2",
            "explanation": "In Hilbert space L2(P_01-30), distilling onto Y^teach finds the orthogonal linear projection of the smooth 10-family conditional expectation surface without corrupting the right-hand side X^T y with high-variance unforecastable return shocks."
          },
          {
            "label": "Unbounded Tail Overshoot Under High Friction",
            "latex": "\\lim_{\\|\\tilde{x}_t\\|_\\infty \\to \\infty} \\big|\\tilde{x}_t^\\top w_{\\text{eff},\\ell}\\big| = \\infty \\quad \\text{whereas true } \\mathbb{E}[r_{t+30\\text{s}} \\mid \\tilde{x}_t] \\text{ saturates}",
            "explanation": "Real 30-second returns bend sub-linearly during extreme queue sweeps; a purely linear map without trees or isotonic clamping predicts > 4 bp when true expected return is only ~2 bp, triggering losing trades against a 3.65 bp round-trip fee+delay hurdle."
          }
        ]
      },
      "algorithm_steps": [
        "Compute Equal10's 6-block 450 s-purged out-of-block forecast matrix Y_teach [N, 74] on 2023-01-30.",
        "Normalize the 95 sign-odd queue features by local trailing volatility to obtain scale-free vectors x_tilde.",
        "Solve the closed-form ridge linear system (X^T D_w X + lambda I) W_S = X^T D_w Y_teach in float64 and cast W_S to a 28.1 KB float32 array.",
        "Compute 6-block out-of-block predictions of W_S on 2023-01-30 and fit frozen zero-intercept JointLeverageCalibrator slopes s_5ms, s_50ms.",
        "Export fused weights w_eff = s_l * W_S[:, touch_col] (or ONNX graph) with recalibrate=False and supervisor=False.",
        "At runtime, execute one 95-float dot product (0.4 µs) per event and pass directly into RationalHJBController (0.02 ms total)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\nclass TierSLinearFloor:\n    \"\"\"Autodrive Tier S: 30 KB teacher-distilled linear ridge + frozen slope (0.02 ms).\"\"\"\n\n    def __init__(self, w_eff_5ms: np.ndarray, w_eff_50ms: np.ndarray) -> None:\n        self.w_5ms = np.asarray(w_eff_5ms, dtype=np.float32)\n        self.w_50ms = np.asarray(w_eff_50ms, dtype=np.float32)\n\n    @classmethod\n    def fit_from_teacher_oof(\n        cls,\n        x_scale_free: np.ndarray,\n        y_teacher_touch_2col: np.ndarray,\n        r_realized_bp_2col: np.ndarray,\n        block_ids: np.ndarray,\n        l2_reg: float = 150.0,\n    ) -> \"TierSLinearFloor\":\n        n, d = x_scale_free.shape\n        x64 = x_scale_free.astype(np.float64)\n        y64 = y_teacher_touch_2col.astype(np.float64)\n        # 1. Full-day teacher-distilled linear weights\n        gram = x64.T @ x64 + l2_reg * np.eye(d, dtype=np.float64)\n        w_full = np.linalg.solve(gram, x64.T @ y64)  # [95, 2]\n        # 2. 6-block OOB predictions to fit frozen calibration slopes cleanly\n        z_oob = np.zeros((n, 2), dtype=np.float64)\n        for blk in np.unique(block_ids):\n            tr = np.abs(block_ids - blk) > 0  # pre-purged block mask\n            te = block_ids == blk\n            w_fold = np.linalg.solve(\n                x64[tr].T @ x64[tr] + l2_reg * np.eye(d), x64[tr].T @ y64[tr]\n            )\n            z_oob[te] = x64[te] @ w_fold\n        slopes = [\n            max(0.0, float(np.dot(z_oob[:, j], r_realized_bp_2col[:, j]) / np.dot(z_oob[:, j], z_oob[:, j])))\n            for j in range(2)\n        ]\n        return cls(slopes[0] * w_full[:, 0], slopes[1] * w_full[:, 1])\n\n    def predict_edge_bp(self, x_row: np.ndarray, is_50ms_delay: bool = False) -> float:\n        w = self.w_50ms if is_50ms_delay else self.w_5ms\n        return float(np.dot(x_row, w))",
      "pros": [
        "1,400x smaller (30 KB vs 42 MB) and 108x faster (0.02 ms vs 2.17 ms decision; 0.4 µs model dot product) than Tier XL, deployable in pure ONNX or C without trees or neural libraries.",
        "Demonstrates pure distillation leverage: +7.3430 BTC vs +3.58 BTC for the identical linear architecture trained on raw 2023-01-30 labels (+105% relative score lift).",
        "Surprisingly competitive under 25% market-volume capping: +2.6914 BTC on Cap25 Base (32.6% volume share), within 0.02 BTC of uncapped-tuned Tier XL (+2.7112 BTC)!"
      ],
      "cons": [
        "Loses money in Combined Stress (-2.2725 BTC on L26 1 s, pulling HF2 down to +0.1612 BTC) and drops to +0.6895 BTC on 50 ms Delay because unbounded linear extrapolation misjudges delayed high-hurdle tail precision.",
        "Leaves -10.65 BTC on the table relative to Tier M (+17.99 BTC), quantifying the combined cost of dropping compiled trees and online causal MOC.",
        "Zero runtime adaptation to intraday volatility scale changes or broken input channels beyond static volatility normalization."
      ],
      "conclusion": "Autodrive Tier S anchors the bottom rung of the S -> M -> L -> XL autonomy ladder. It is not meant for high-fee stress venues; instead, it serves as an ultra-fast hardware/browser floor (and powers the `onnx_cpu_fast` candidate slot in Studio `auto_best` for violent jump-dominated regimes) while isolating the exact +3.76 BTC contribution of teacher distillation to a single linear equation.",
      "student_qa": [
        {
          "question": "How can a linear model trained to copy Equal10 beat the exact same linear model trained on true realized returns by +3.76 BTC?",
          "answer": "Ordinary ridge regression minimizes ||X w - r||^2 + lambda ||w||^2. With only one day of correlated observations (N ~ 3,000 effective clusters across 95 correlated features), the sample cross-covariance X^T xi between features and unforecastable 30-second shocks xi is still large, tilting w toward spurious directions. Equal10's 10-family ensemble filters out almost all of xi using domain priors (PDE physics, causal convolutions, trees), handing the linear student a nearly noise-free target X^T Y^teach!"
        },
        {
          "question": "Why does Studio auto_best penalize ONNX fast linear models in quiet tight-grid Base regimes if Tier S earns +6.52 BTC on L26?",
          "answer": "+6.52 BTC is positive, yet Tier L earns +10.54 BTC and Tier XL earns +10.29 BTC on those same 26 days (+4.0 BTC higher)! Legacy `select_model` accidentally routed quiet days to `onnx_cpu_fast` and paid opportunity cost via false comfort-band crossings; Studio `auto_best` routes quiet low-fee days to Tier XL/L and reserves ultra-fast linear fallback for jump regimes or strict latency budgets."
        },
        {
          "question": "Why does Tier S collapse specifically on Combined Stress (-2.27 BTC) while earning +6.52 BTC on Base?",
          "answer": "In Base (0.50 bp fee, 5 ms wire delay), any trade with true expected move > ~0.6 bp is profitable, so mild over-prediction in the extreme tail still lands on the right side of the sign! In Combined Stress (1.75 bp fee, 50 ms wire delay), round-trip entry+exit friction is ~3.65 bp: if a linear spike predicts +4.2 bp when true concave expectation is +2.1 bp, every such trade nets +2.1 - 3.65 = -1.55 bp loss."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "lowcharge",
      "card_number": 39,
      "part_number": 3,
      "title": "shadow_lowcharge — Knightian Disagreement Hurdle on XL (v40 Stage-2)",
      "readme_name": "shadow_lowcharge (v40 Stage-2)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 2023-01-30 alone + causal MOC and 5-copy paper FTL with cross-family dispersion penalty (1-day task-eligible, non-promoted)",
      "compute_profile": "42 MB bundle · 2.18 ms/decision (CPU) · Adds 10-family row standard-deviation calculation to low-fee shadow copies",
      "source_files": [
        "src/trading_olivie/autonomy/shadow.py",
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/autodrive/scores.py",
        "docs/SELECTION_V40.md"
      ],
      "benchmark_highlight": "v40 Stage-2 survivor (fitted on 2023-01-30 alone; non-promoted). Read once on L26: 1 s Sum4 = +22.2219 BTC (Base +11.2501, 50 ms Delay +5.0862, Higher Fees +3.5947, Combined Stress +2.2909; 3 s Sum4 = +20.0905 BTC; 9/26 losing days vs 10/26 for XL; Cap25 Base = +2.9686 BTC). Paired difference vs XL: +0.5495 [-1.82 .. +2.94] BTC on 1 s (t = +0.37; needs ~1,487 days for 80% power), -0.1529 BTC on 3 s (level -> XL retained).",
      "diagram_svg": "./static/book_cards/lowcharge.svg",
      "mini_icon_svg": "./static/method_icons/lowcharge.svg",
      "diagram_title": "Card 39 Architecture: shadow_lowcharge Epistemic Disagreement Hurdle + 5-Copy FTL",
      "diagram_desc": "Computes inter-family forecast dispersion sigma_fam across Equal10 and adds a Knightian disagreement hurdle strictly on low-fee 5-copy FTL accounts while leaving high-fee accounts identical to XL.",
      "plain_english_summary": "`shadow_lowcharge` is the highest-scoring 1-second variant from the v40 selection study and a textbook example of Knightian ambiguity aversion applied to autonomous ensembles. In standard Tier XL, if all 10 perception families predict +1.5 bp in unison, the ensemble mean is +1.5 bp; if 5 neural families predict +4.5 bp while trees and linear models predict -1.5 bp, the ensemble mean is *still* +1.5 bp, even though the sensors strongly disagree!\n\n`shadow_lowcharge` measures the instant cross-sectional standard deviation sigma_fam(t) across the 10 calibrated family predictions at every event and adds a Knightian ambiguity penalty `kappa * sigma_fam(t)` to the switching hurdle of the low-fee (`base` and `longer_delay`, fee <= 1 bp) 5-copy paper FTL controllers (`ControllerProfile`), while keeping high-fee accounts bit-for-bit identical to Tier XL (preserving HF2 = +5.8857 BTC). On L26 1 s memory, Base jumped +0.96 BTC (+10.2863 -> +11.2501 BTC) and total Sum4 reached +22.2219 BTC—yet because the paired 90% confidence interval vs XL spanned zero ([-1.82 .. +2.94] BTC) and 3-second liquidity memory ticked slightly negative (-0.15 BTC vs XL), governance kept the simpler Tier XL incumbent.",
      "real_world_analogy": "Suppose ten autonomous-driving sensors estimate how much gap remains before an oncoming car turns across an intersection. When radar, lidar, and stereo cameras all report '6.0 seconds of clearance' (sigma_fam ~ 0), turning smoothly is low-risk. When cameras say '10 seconds' because of sun glare while radar says '2 seconds' (mean = 6.0 s, high sigma_fam), an ambiguity-averse driver waits at the stop line! `shadow_lowcharge` applies that disagreement brake specifically on low-toll roads where normal hurdles are thin (0.50 bp), because high-toll roads (1.75 bp) already filter out borderline turns.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "10-Family Mean & Cross-Family Spread (sigma_fam)",
          "role": "Computes both the uniform 1/10 mean forecast mu_10(t) and the instantaneous standard deviation sigma_fam(t) across the 10 constituent families in calibrated basis-point units."
        },
        {
          "step": 2,
          "block": "Causal 25-Bin Isotonic MOC",
          "role": "Maps the mean forecast mu_10(t) through the identical BookClock-gated 25-bin PAVA curve used by Tier XL."
        },
        {
          "step": 3,
          "block": "Fee-Split ControllerProfile Fleet (shadow.py)",
          "role": "On low-fee accounts (<= 1 bp), penalizes each paper copy j by both fixed shift delta_j and disagreement hurdle kappa_j * sigma_fam(t); on high-fee accounts (> 1 bp), sets kappa_j = 0 for exact XL parity."
        },
        {
          "step": 4,
          "block": "FTL Paper Equity Arbiter + Pre-Registered Governance Check",
          "role": "Selects the causal paper-equity leader every 30 minutes after 2h warmup; scored +22.22 BTC on 1 s and +20.10 BTC on 3 s—classified as statistically level with XL and held back."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "e^{(m)}_t \\in \\mathbb{R}",
            "meaning": "Baseline calibrated touch forecast of perception family m in {1, ..., 10} at event t (in basis points)."
          },
          {
            "symbol": "\\bar{e}_t = \\frac{1}{10}\\sum_{m=1}^{10} e^{(m)}_t",
            "meaning": "Uniform 10-family mean forecast at event t."
          },
          {
            "symbol": "\\sigma_{\\text{fam}}(t) \\ge 0",
            "meaning": "Cross-sectional standard deviation across the 10 family forecasts at event t (epistemic disagreement)."
          },
          {
            "symbol": "\\kappa = 0.50,\\; \\delta_j \\in \\{0, 0.25, 0.50, 0.75, 1.00\\}\\text{ bp}",
            "meaning": "Knightian ambiguity charge (0.50 bp per bp of family spread on low-fee ControllerProfile) and the 5 paper caution shifts."
          },
          {
            "symbol": "c_{\\text{fee}} \\in \\{0.50, 1.75\\}\\text{ bp}",
            "meaning": "Per-action venue service fee distinguishing low-charge (<= 1.0 bp) from high-charge (> 1.0 bp) tiers."
          },
          {
            "symbol": "\\tilde{e}_{j}(t),\\; \\Delta_{1\\text{s}},\\; \\Delta_{3\\text{s}}",
            "meaning": "Ambiguity-adjusted effective return for shadow copy j, and paired L26 Sum4 differences vs XL under 1 s and 3 s memory."
          }
        ],
        "equations": [
          {
            "label": "Instantaneous Cross-Family Epistemic Dispersion",
            "latex": "\\sigma_{\\text{fam}}(t) = \\sqrt{\\frac{1}{10}\\sum_{m=1}^{10} \\left(e^{(m)}_t - \\bar{e}_t\\right)^2}",
            "explanation": "Measures disagreement between smooth neural/PDE families and discrete linear-leaf trees at the exact microsecond of decision t using zero lookahead."
          },
          {
            "label": "Fee-Conditional Sign-Symmetric Knightian Effective Edge",
            "latex": "\\tilde{e}_j(t) = \\operatorname{sign}\\!\\big(\\operatorname{MOC}_t(\\bar{e}_t)\\big)\\max\\!\\Big(|\\operatorname{MOC}_t(\\bar{e}_t)| - \\delta_j - \\mathbb{I}(c_{\\text{fee}} \\le 1.0\\text{ bp})\\cdot \\kappa\\, \\sigma_{\\text{fam}}(t),\\; 0\\Big)",
            "explanation": "Adding $\\delta_j + \\kappa\\sigma_{\\text{fam}}(t)$ ($\\kappa = 0.50$) to the positive entry hurdle is equivalent to $\\min_{P \\in \\mathcal{B}_{\\kappa}} \\mathbb{E}_P[r_t]$ on each trade direction separately, preserving odd symmetry ($\\tilde{e}_j = 0$ at $\\bar{e}_t = 0$) while leaving high-fee accounts untouched."
          },
          {
            "label": "Paired Stationary-Bootstrap Decision Criterion",
            "latex": "\\Delta_{1\\text{s}} = +0.5495\\text{ BTC } [-1.82,\\, +2.94], \\qquad \\Delta_{3\\text{s}} = -0.1529\\text{ BTC}",
            "explanation": "Because zero lies squarely inside the 90% stationary-bootstrap interval on 1 s and the 3 s liquidity-memory differential turns slightly negative, adding an extra tunable profile dimension did not clear the bar to replace Tier XL."
          }
        ]
      },
      "algorithm_steps": [
        "Evaluate all 10 Equal10 families at event t and multiply each family's touch channel by the frozen fit-day leverage slope to obtain e^(1)_t .. e^(10)_t in basis points.",
        "Compute both the row mean e_bar_t and the row standard deviation sigma_fam(t) across the 10 families.",
        "Pass e_bar_t through the BookClock-gated 25-bin PAVA MonotoneCalibration curve (refreshing every 10 s on observations >= 31 s old).",
        "Check scenario fee c_fee: if c_fee > 1.0 bp, run Tier XL's standard 5-copy FTL fleet with kappa_j = 0 (exact high-fee parity).",
        "If c_fee <= 1.0 bp, step the 5 low-fee ControllerProfile shadow copies using effective edge MOC_t(e_bar_t) - delta_j - kappa_j * sigma_fam(t).",
        "Select the causal paper-equity leader every 1,800 s after 7,200 s warmup and execute its comfort-band target position."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\nSHIFTS_BP = (0.00, 0.25, 0.50, 0.75, 1.00)\nLOW_FEE_KAPPA = 0.50  # ControllerProfile(kappa=0.5) broadcast across all 5 low-fee copies\n\ndef family_mean_and_dispersion_bp(\n    raw_10_touch: np.ndarray, fit_day_slope: float\n) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Compute [N] mean and [N] cross-family std in basis points from [N, 10] raw.\"\"\"\n    fam_bp = np.asarray(raw_10_touch, dtype=np.float64) * float(fit_day_slope)\n    mean_bp = np.mean(fam_bp, axis=1)\n    std_bp = np.std(fam_bp, axis=1, ddof=0)\n    return mean_bp.astype(np.float32), std_bp.astype(np.float32)\n\ndef lowcharge_shadow_edges(\n    moc_edge_bp: float,\n    sigma_fam_bp: float,\n    fee_bp: float,\n) -> np.ndarray:\n    \"\"\"Return [5] sign-symmetric ambiguity-shrunk edges for the 5 paper shadow copies.\"\"\"\n    kappa = LOW_FEE_KAPPA if fee_bp <= 1.0 else 0.0\n    edges = np.empty(len(SHIFTS_BP), dtype=np.float64)\n    sgn = float(np.sign(moc_edge_bp))\n    mag = abs(moc_edge_bp)\n    for j, shift_bp in enumerate(SHIFTS_BP):\n        edges[j] = sgn * max(mag - shift_bp - kappa * sigma_fam_bp, 0.0)\n    return edges",
      "pros": [
        "Lifts L26 1 s Base score by +0.96 BTC (+10.2863 -> +11.2501 BTC) and Cap25 Base from +2.7112 to +2.9686 BTC by filtering out noisy low-fee entries when continuous and tree families disagree.",
        "Strict zero-regression isolation on high-fee scenarios: exact 0.0000 BTC difference vs Tier XL on Higher Fees (+3.5917) and Combined Stress (+2.2940).",
        "Reduces losing days on L26 from 10/26 (XL) to 9/26 using an interpretable, zero-lookahead epistemic dispersion statistic."
      ],
      "cons": [
        "Gives back -0.41 BTC on 50 ms wire delay (+5.5005 -> +5.0861 BTC) because during fast momentum bursts, differential-equation and tree families transiently diverge in magnitude right when speed matters most.",
        "3-second liquidity-memory score edges slightly below Tier XL (+20.0978 vs +20.2434 BTC, -0.15 BTC).",
        "Adds an extra hyperparameter vector (kappa_j) whose +0.55 BTC 1 s lift is statistically indistinguishable from noise on 26 days (90% CI [-1.82 .. +2.94])."
      ],
      "conclusion": "`shadow_lowcharge` demonstrates both the promise and discipline of ensemble uncertainty design: penalizing cross-family disagreement genuinely cleans up borderline low-fee trades in Base, yet also slows entry into fast delayed breakouts and fails to separate from Tier XL under 3-second liquidity memory. Recording it honestly as 'level with XL' rather than cherry-picking its +22.22 BTC 1-second headline kept the shipped architecture cleaner and better defended against selection bias.",
      "student_qa": [
        {
          "question": "Why apply the disagreement penalty only when service fees are <= 1.0 bp instead of on all four scenarios?",
          "answer": "On high-fee scenarios (1.75 bp per side = 3.50+ bp round-trip hurdle), only top-percentile forecasts clear the comfort band. In the extreme upper tail, linear/PDE models naturally predict larger numbers (+6 bp) than bounded trees (+3.5 bp), creating large mechanical sigma_fam even when all 10 families agree strongly on *direction*! Penalizing sigma_fam on high-fee accounts therefore choked profitable tail trades, whereas restricting it to low-fee accounts targeted genuine near-zero directional disagreement."
        },
        {
          "question": "Why wasn't +22.22 BTC vs +21.67 BTC promoted as the new default Tier XL?",
          "answer": "In v40, dozens of candidate supervision tweaks were screened before evaluating L26. When a candidate wins by +0.55 BTC with a standard error > 1.4 BTC (90% CI [-1.82 .. +2.94]) and simultaneously loses -0.15 BTC under the stricter 3-second liquidity-depletion clock, promoting it would accumulate multiple-testing noise (winner's curse) into production."
        },
        {
          "question": "What is the difference between aleatoric return volatility and sigma_fam(t)?",
          "answer": "Aleatoric volatility is the irreducible randomness of market arrivals over the next 30 seconds even if you knew the exact true conditional expectation. sigma_fam(t) is *epistemic* model spread across 10 structural hypotheses (MLP, SSM, WaveNet, PDEs, Ridge, Trees): it spikes when an input queue configuration falls outside common training geometry so different function classes extrapolate differently."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "stu1",
      "card_number": 40,
      "part_number": 3,
      "title": "Single Neural Student (tstuXL) — Homogeneous SwiGLU Distillation + Teacher MOC",
      "readme_name": "Single Neural Student (tstuXL)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 2023-01-30 alone via held-block OOF teacher distillation + Teacher MOC firewall (1-day task-eligible; non-promoted reporting row)",
      "compute_profile": "6-fold homog_swiglu_mlp student (width=152, depth=3, bottleneck=56; ~357k params) · 0.45 ms/decision (4.8x faster than XL)",
      "source_files": [
        "experiments/probabilistic_gate/scripts/student.py",
        "src/trading_olivie/autodrive/pipeline.py",
        "src/trading_olivie/selection/monotone.py",
        "experiments/probabilistic_gate/RESULTS.md"
      ],
      "benchmark_highlight": "v41 distilled student reporting row (fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +22.6961 BTC (Base +10.5347, 50 ms Delay +5.2049, Higher Fees +4.2541, Combined Stress +2.7024; #1 recorded-tick HF2 = +6.9564 BTC!). Missed pre-registered P7 design-day gate (9.56 vs 11.50; 2023-02-01 = +0.0120 BTC) -> honestly held back from promotion.",
      "diagram_svg": "./static/book_cards/stu1.svg",
      "mini_icon_svg": "./static/method_icons/stu1.svg",
      "diagram_title": "Card 40 Architecture: tstuXL Single 357k Teacher-Distilled Student",
      "diagram_desc": "Single 6-fold SwiGLU student network (nXL, width 152, depth 3, ~357k total weights) distilled from Equal10 held-block forecasts and paired with the teacher's calibrator and MOC firewall.",
      "plain_english_summary": "`tstuXL` (`stu1`) asks whether a **single compact homogeneous neural network** can absorb the collective wisdom of all 10 diverse families in Equal10—cutting inference latency nearly 5x (2.17 ms -> 0.45 ms) without dropping high-fee performance like zero-neural Tier M did. The student (`nXL`) is a 6-fold bag of degree-1 positively homogeneous SwiGLU multilayer perceptrons (`width=152`, `depth=3`, `input_gate_bottleneck=56`, ~357k parameters on `core95` features) trained to minimize mean-squared error against Equal10's 6-block purged out-of-block predictions on 2023-01-30.\n\nJust as important as the architecture is a **subtle second-order stacking trap** uncovered and repaired during v41 (`stu:` -> `tstu:`). Initially, researchers fitted a fresh student calibrator on the student's own cross-fitted predictions (`stu:`)—which appeared to gain +8.24 BTC on the fit day! Auditing revealed why: even though the teacher targets were out-of-block, each teacher fold had been trained on the *other* 5 blocks, so cross-fitting a student on those targets leaked label information across fold boundaries a second time, artificially shrinking student OOF variance and inflating calibration slopes by 20–30%. Routing the student directly through the **teacher's own frozen leverage slope and prior MOC table** (`tstu:`) eliminated that +8.24 BTC illusion—and produced +22.6961 BTC on L26 with the highest high-fee score (+6.9564 BTC) on recorded ticks! Because `tstuXL` missed its pre-registered design-panel gate `P7` before L26 was read, it is reported transparently as a non-promoted research row.",
      "real_world_analogy": "Imagine a master watchmaker ensemble (10 specialist instruments) calibrating a single apprentice neural network (`nXL`). If the apprentice grades its own practice exams using answer keys indirectly shaped by the whole textbook (`stu:`), the apprentice becomes 25% overconfident in how aggressively to wind the spring. Forcing the apprentice to read off the master watchmaker's own bench-calibrated torque gauge (`tstu:` teacher calibrator firewall) restores honest tension—and because the apprentice learned a smooth, denoised surface, its hands actually tremble *less* than the 10-instrument committee under heavy friction (`HF2 = +6.96 BTC`).",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Purged 6-Block Equal10 Teacher Soft Targets",
          "role": "Computes Equal10's 450 s-purged out-of-block forecast matrix Y_teach [N, 74] on 2023-01-30, serving as smooth regression targets free of raw 30 s arrival shocks."
        },
        {
          "step": 2,
          "block": "Single nXL Homogeneous SwiGLU Student (width=152, depth=3)",
          "role": "Trains a 6-fold bag of sign-odd degree-1 homogeneous SwiGLU MLPs (input bottleneck 56, ~357k params) on core95 features to match Y_teach in 0.45 ms per event."
        },
        {
          "step": 3,
          "block": "Teacher Calibrator Firewall (tstu: vs Leaky stu:)",
          "role": "Reuses Equal10's frozen fit-day JointLeverageCalibrator and 25-bin prior MOC table verbatim instead of re-estimating calibration on 2nd-order cross-fitted student scores."
        },
        {
          "step": 4,
          "block": "Causal BookClock MOC + Comfort-Band HJB Policy + Gate Check",
          "role": "Updates the 25-bin PAVA curve online every 10 s and drives RationalHJBController (no-action comfort-band controller); achieved +22.70 BTC on L26 (#1 HF2 +6.96 BTC) while remaining unpromoted because pre-registered design gate P7 scored 9.56 < 11.50."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "x \\in \\mathbb{R}^{95}",
            "meaning": "Sign-odd core95 queue state vector at decision event t."
          },
          {
            "symbol": "\\|x\\|_{\\text{rms}} = \\sqrt{\\frac{1}{95}\\sum_{i=1}^{95} x_i^2 + \\varepsilon}",
            "meaning": "Root-mean-square feature scale (with stabilizer varepsilon = 10^-6) making the SwiGLU student positively homogeneous of degree 1."
          },
          {
            "symbol": "f_{\\theta}(x) \\in \\mathbb{R}^{74},\\; W_1, V_1, W_2",
            "meaning": "Homogeneous SwiGLU student output and its bottleneck/gate/value/projection weight matrices."
          },
          {
            "symbol": "Y^{\\text{teach}}_{(-b)} \\in \\mathbb{R}^{N_b \\times 74},\\; w_t \\ge 0,\\; \\lambda_{\\text{wd}} > 0",
            "meaning": "Out-of-block Equal10 forecast on block b, activity sample weight w_t, and L2 weight decay."
          },
          {
            "symbol": "(s^{\\text{teach}}_{\\ell},\\, \\operatorname{MOC}^{(0)}_{\\text{teach}}),\\; \\mathcal{T}_{(-k)},\\; \\mathcal{S}_{(-m)}",
            "meaning": "Frozen teacher leverage slope and prior MOC (`tstu:` firewall), and held-out block teacher/student operators."
          }
        ],
        "equations": [
          {
            "label": "Sign-Odd Degree-1 Homogeneous SwiGLU Student Layer",
            "latex": "\\hat{u} = \\frac{x}{\\|x\\|_{\\text{rms}}}, \\qquad g(\\hat{u}) = W_2\\!\\Big(\\operatorname{SiLU}(W_1 \\hat{u}) \\odot (V_1 \\hat{u})\\Big), \\qquad f_{\\theta}(x) = \\frac{\\|x\\|_{\\text{rms}}}{2}\\Big(g(\\hat{u}) - g(-\\hat{u})\\Big)",
            "explanation": "Projecting onto the unit RMS sphere before nonlinear SwiGLU gating and multiplying back by ||x||_rms enforces exact linear scale equivariance (doubling volatility doubles output without saturating gates), while 0.5*(g(u) - g(-u)) enforces exact odd symmetry."
          },
          {
            "label": "Multi-Channel Teacher Distillation Objective",
            "latex": "\\mathcal{L}_{\\text{distill}}(\\theta) = \\frac{1}{N}\\sum_{t=1}^{N} w_t \\left\\| f_{\\theta}(x_t) - Y^{\\text{teach}}_t \\right\\|_2^2 + \\lambda_{\\text{wd}}\\|\\theta\\|_2^2",
            "explanation": "Fitting all 74 horizon/delay teacher channels jointly acts as dense multi-task regularization on the 56-unit input gate bottleneck."
          },
          {
            "label": "Why 2nd-Order Student Cross-Fitting Leaks (`stu:` Trap)",
            "latex": "Y^{\\text{teach}}_{t \\in B_k} = \\mathcal{T}_{(-k)}(x_t) \\text{ depends on } \\{r_j : j \\notin B_k\\} \\;\\implies\\; \\mathcal{S}_{(-m)}\\!\\left(Y^{\\text{teach}}\\right)_{t \\in B_m} \\text{ indirectly sees } \\{r_t : t \\in B_m\\}!",
            "explanation": "Teacher values inside student training blocks j != m were generated by teacher folds that trained on block m's true labels! A second calibration fit on student OOF scores therefore leaks block m's labels back into block m (+8.24 BTC fit-day mirage), which `tstu:` eliminates by locking calibration to the teacher's first-order OOF table."
          }
        ]
      },
      "algorithm_steps": [
        "Compute Equal10's first-order 6-block 450 s-purged out-of-block predictions Y_teach [N, 74] and fit Equal10's own JointLeverageCalibrator and 25-bin prior MOC table on 2023-01-30.",
        "Train 6 fold-bagged replicas of homogeneous SwiGLU MLP `nXL` (width=152, depth=3, input_gate_bottleneck=56) on core95 features to minimize weighted MSE against Y_teach.",
        "Discard any student-fitted calibrator; bind the 6-fold `nXL` student directly to Equal10's frozen leverage slopes and 25-bin prior MOC (`tstu:` firewall).",
        "Verify pre-registered design-panel gate P7 on pre-cutoff / design days before unlocking L26 promotion status (9.56 < 11.50 -> mark non-promoted reporting row).",
        "At runtime on each event, evaluate the 6-fold `nXL` bag in 0.45 ms via batched matrix multiplication, update BookClock-gated MOC every 10 s, and execute HJB control."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef silu(z: np.ndarray) -> np.ndarray:\n    return z / (1.0 + np.exp(-np.clip(z, -40.0, 40.0)))\n\ndef project_z2_v3_pair(pb: np.ndarray, ps: np.ndarray) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Exact 74-channel paired parity projection (modeling_utils.py:project_z2_v3_pair).\"\"\"\n    pb_out, ps_out = pb.copy(), ps.copy()\n    # [0:48] e1..de1030 swap automatically via shared weights on (x, x_mirror)\n    # [48:60] e0 arrival cost: clamp positive pair excess\n    excess = np.maximum(0.0, 0.5 * (pb_out[:, 48:60] + ps_out[:, 48:60]))\n    pb_out[:, 48:60] -= excess\n    ps_out[:, 48:60] -= excess\n    # [60:74] m_aux pure midpoint drift: exact antisymmetric projection\n    m_odd = 0.5 * (pb_out[:, 60:74] - ps_out[:, 60:74])\n    pb_out[:, 60:74] = m_odd\n    ps_out[:, 60:74] = -m_odd\n    return pb_out, ps_out\n\ndef homog_swiglu_pair(\n    x_buy: np.ndarray,\n    x_sell_mirror: np.ndarray,\n    w_bot: np.ndarray,\n    w_gate: np.ndarray,\n    w_val: np.ndarray,\n    w_out: np.ndarray,\n) -> tuple[np.ndarray, np.ndarray]:\n    \"\"\"Degree-1 homogeneous SwiGLU student evaluated on (x, x_mirror) -> (pb, ps).\"\"\"\n    def _branch(inp: np.ndarray) -> np.ndarray:\n        rms = np.sqrt(np.mean(inp * inp, axis=-1, keepdims=True) + 1e-6)\n        h = (inp / rms) @ w_bot  # [N, 56] input_gate_bottleneck\n        gated = silu(h @ w_gate) * (h @ w_val)  # [N, 152] SwiGLU hidden\n        return (rms * (gated @ w_out)).astype(np.float32)\n\n    return project_z2_v3_pair(_branch(x_buy), _branch(x_sell_mirror))\n\ndef tstu_calibrated_predict(\n    x_buy: np.ndarray,\n    x_sell_mirror: np.ndarray,\n    fold_params: list[tuple[np.ndarray, ...]],\n    touch_col: int,\n    teacher_slope: float,\n    teacher_moc_knots: np.ndarray,\n    teacher_moc_y: np.ndarray,\n) -> np.ndarray:\n    \"\"\"Evaluate 6-fold nXL student through the TEACHER calibrator firewall (tstu:).\"\"\"\n    pairs = [homog_swiglu_pair(x_buy, x_sell_mirror, *p) for p in fold_params]\n    touch_dir = np.mean([0.5 * (pb[:, touch_col] - ps[:, touch_col]) for pb, ps in pairs], axis=0)\n    return np.interp(teacher_slope * touch_dir, teacher_moc_knots, teacher_moc_y)",
      "pros": [
        "Achieves #1 high-fee score across all 1-day recorded-tick models (`HF2 = +6.9564 BTC` vs `+5.8857 BTC` for Tier XL) and `+22.6961 BTC` L26 1 s Sum4 while running 4.8x faster (`0.45 ms` vs `2.17 ms`).",
        "Eliminates 9 heterogeneous model runtimes (PDE solvers, WaveNet, SSM, trees) at deployment in favor of one uniform matrix-multiply SwiGLU graph.",
        "Uncovered and permanently documented the `+8.24 BTC` second-order OOF calibration leakage (`stu:` vs `tstu:`), a textbook lesson for any ML pipeline stacking students on cross-fitted teachers."
      ],
      "cons": [
        "Failed its pre-registered design gate `P7` (`9.56` vs `11.50` threshold) and nearly stalled on `2023-02-01` (`+0.0120 BTC` vs `+2.3631 BTC` for Tier XL), so promoting it after seeing L26 would violate H3 governance.",
        "Single-architecture homogeneous inductive bias: lacks the hard piecewise-constant bounding of `tree_lin` if extreme post-cutoff queue states fall outside neural training directions.",
        "Requires training all 10 Equal10 families first on 2023-01-30 to generate `Y_teach`."
      ],
      "conclusion": "`tstuXL` (`stu1`) proves that neural knowledge distillation + degree-1 homogeneity + the `tstu:` teacher-calibrator firewall can compress a 10-family heterogeneous zoo into a single 0.45 ms MLP without sacrificing high-fee tail precision (`HF2 = +6.96 BTC`). Its non-promotion is equally instructive: when a model misses its pre-registered pre-read gate (`P7`), you report the strong L26 number honestly as a research finding rather than retroactively rewriting the gate.",
      "student_qa": [
        {
          "question": "Can you walk through a concrete 2-block toy example of how the `stu:` second-order cross-fitting leak happens?",
          "answer": "Split the fit day into Block A and Block B. Teacher fold T_A trains on Block A's true returns r_A and predicts Y^teach_B on Block B; T_B trains on r_B and predicts Y^teach_A on Block A. Now cross-fit a student: Student fold S_B trains on Block B's targets Y^teach_B—which came from T_A, which memorized r_A! When S_B predicts 'out-of-block' on Block A and you evaluate against r_A to fit a calibration slope, S_B already indirectly saw r_A through T_A! Reusing the teacher's first-order calibrator (`tstu:`) cuts that loop completely."
        },
        {
          "question": "How could a distilled student (`+22.70 BTC`, `HF2 +6.96`) score higher on L26 than its own Equal10 teacher (`+20.41 Tier L` / `+21.67 XL`)?",
          "answer": "In machine learning this is called 'born-again networks' or implicit regularization via distillation: some of Equal10's 10 families (such as linear ridge or individual PDE channels) emit occasional sharp idiosyncratic spikes on unusual queue states. Passing Equal10 through a 56-dim bottleneck homogeneous SwiGLU network projects the 10-family average onto a smooth, scale-equivariant manifold that filters out single-family roughness in the extreme high-fee tail."
        },
        {
          "question": "Why make the SwiGLU network positively homogeneous of degree 1 (`f(alpha x) = alpha f(x)`)?",
          "answer": "Standard MLPs with biases and saturating activations behave completely differently if market volatility doubles (`2x` inputs push hidden units into saturation or linear tails). Normalizing `u = x / ||x||_rms` inside the nonlinear gates and multiplying the output by `||x||_rms` means the network learns pure *angular geometry* on the unit sphere while scaling proportionally with shock amplitude."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "stu4",
      "card_number": 41,
      "part_number": 3,
      "title": "4-Student Distilled Ensemble (tstus4) — Multi-Scale Neural Student Average",
      "readme_name": "4-Student Distilled Ensemble (tstus4)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": false,
      "role_badge": "Core Architecture",
      "training_scope": "Fitted on 2023-01-30 alone via multi-scale OOF teacher distillation + Teacher MOC firewall (1-day task-eligible; non-promoted reporting row)",
      "compute_profile": "4 homogeneous SwiGLU students (nM w=38 d=2, nL w=76 d=2, nL#1 seed+1000, nXL w=152 d=3) · 0.22 ms batched forward",
      "source_files": [
        "experiments/probabilistic_gate/scripts/student.py",
        "src/trading_olivie/autodrive/pipeline.py",
        "src/trading_olivie/selection/monotone.py",
        "experiments/probabilistic_gate/RESULTS.md"
      ],
      "benchmark_highlight": "Highest raw L26 1 s reporting row among 1-day-fitted models (non-promoted). Read once on L26: 1 s Sum4 = +23.2069 BTC (Base +11.2267, 50 ms Delay +5.7462, Higher Fees +3.6218, Combined Stress +2.6122; HF2 = +6.2340 BTC; 18/26 days ahead of XL; paired diff vs XL: +1.53 [-4.14 .. +6.58] BTC, level). Missed pre-registered P7 gate (2023-02-01 = -0.0730 BTC) -> honestly held back.",
      "diagram_svg": "./static/book_cards/stu4.svg",
      "mini_icon_svg": "./static/method_icons/stu4.svg",
      "diagram_title": "Card 41 Architecture: tstus4 Four-Student Multi-Scale Distilled Ensemble",
      "diagram_desc": "Four heterogeneous teacher-distilled SwiGLU students (nM, nL, nL#1, nXL) averaged with uniform 1/4 weights and calibrated through the teacher's causal MOC map.",
      "plain_english_summary": "`tstus4` (`stu4`) extends `tstuXL` from a single student capacity to a **4-student multi-scale distilled ensemble**: one compact shallow student (`nM`: width 38, depth 2), two medium-width students with independent random initialization seeds (`nL` and `nL#1`: width 76, depth 2, `seed` and `seed + 1000`), and one wide deep student (`nXL`: width 152, depth 3). All four students regress onto Equal10's 6-block purged out-of-block targets on 2023-01-30, average their predictions with equal 1/4 weights, and pass through the exact `tstu:` teacher leverage-slope and causal 25-bin MOC firewall.\n\nAveraging across model capacities (`w=38, 76, 152`) reduces random SGD initialization and saddle-point variance: `tstus4` reached **+23.2069 BTC** on L26 1 s (ahead of Tier XL on 18 of 26 days, +0.51 BTC above single-student `tstuXL`). Yet `tstus4` also illustrates why rigorous science never promotes post-hoc winners: on the pre-registered `2023-02-01` design day it scored `-0.0730 BTC` and missed the `P7` gate before L26 was opened, and on L26 itself its `+1.53 BTC` lead over Tier XL still carries a wide 90% stationary-bootstrap interval of `[-4.14 .. +6.58] BTC` (statistically level).",
      "real_world_analogy": "Instead of replacing a 10-specialist committee with one senior generalist (`tstuXL`), you train a compact four-person cockpit crew—one fast-reflex cadet (`w=38`), two mid-level pilots trained on different simulator seeds (`w=76`), and one senior captain (`w=152`)—all studying the same 10-specialist flight recordings. Averaging their four control inputs smooths out individual neural training quirks while executing in a single fused GPU/SIMD kernel (`0.22 ms` batched).",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Shared Equal10 OOF Teacher Targets (2023-01-30)",
          "role": "Provides the identical [N, 74] purged 6-block teacher target matrix used by `tstuXL`."
        },
        {
          "step": 2,
          "block": "4 Multi-Scale Homogeneous SwiGLU Students (nM, nL, nL#1, nXL)",
          "role": "Spans three capacity rungs (widths 38, 76, 152; depths 2 and 3) plus seed diversity so stiff low-capacity and flexible high-capacity approximations stabilize each other."
        },
        {
          "step": 3,
          "block": "Uniform 1/4 Student Average + Teacher MOC Firewall",
          "role": "Blends the four student outputs equally (zero extra meta-weights) and applies Equal10's frozen fit-day leverage slope and causal 25-bin PAVA recalibrator (`tstu:`)."
        },
        {
          "step": 4,
          "block": "Comfort-Band HJB Execution & Governance Audit",
          "role": "Steps RationalHJBController (no-action comfort-band impulse controller); earned +23.21 BTC on L26 1 s (18/26 days > XL), while remaining a non-promoted reporting row because pre-read gate P7 failed and the paired CI [-4.14 .. +6.58] spans zero."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathcal{A} = \\{(38,2,14,s_0),\\,(76,2,28,s_0),\\,(76,2,28,s_0+1000),\\,(152,3,56,s_0)\\}",
            "meaning": "Tuples of (hidden width, depth, input_gate_bottleneck, random seed) defining the 4 homogeneous SwiGLU students in student.py:SIZES."
          },
          {
            "symbol": "f^{(q)}(x_t) \\in \\mathbb{R}^{74},\\; Y^{\\text{teach}}(x)",
            "meaning": "6-fold bagged prediction of student q in {1..4} and Equal10 held-block teacher target."
          },
          {
            "symbol": "\\bar{f}_{\\text{stu4}}(x_t) = \\frac{1}{4}\\sum_{q=1}^{4} f^{(q)}(x_t)",
            "meaning": "Equal-weight multi-scale student ensemble prediction."
          },
          {
            "symbol": "\\bar{b}(x),\\; \\overline{\\operatorname{Var}}(x),\\; \\overline{\\operatorname{Cov}}(x),\\; G_{P7},\\; S_{L26}",
            "meaning": "Average student bias, average single-student variance, off-diagonal student covariance, pre-read P7 design score, and L26 Sum4 score."
          }
        ],
        "equations": [
          {
            "label": "Multi-Scale Homogeneous Student Ensemble Average",
            "latex": "\\bar{f}_{\\text{stu4}}(x_t) = \\frac{1}{4}\\Big(f_{\\text{nM}}(x_t) + f_{\\text{nL},0}(x_t) + f_{\\text{nL},1}(x_t) + f_{\\text{nXL}}(x_t)\\Big)",
            "explanation": "Combining narrow depth-2 (`nM`), medium depth-2 (`nL` x2 seeds), and wide depth-3 (`nXL`) networks creates a bias-variance ladder without introducing extra fitted blend weights."
          },
          {
            "label": "Distillation Variance Decomposition Around Teacher Target",
            "latex": "\\mathbb{E}\\!\\left[\\big(\\bar{f}_{\\text{stu4}}(x) - Y^{\\text{teach}}(x)\\big)^2\\right] = \\left(\\bar{b}(x)\\right)^2 + \\frac{1}{4}\\overline{\\operatorname{Var}}(x) + \\frac{3}{4}\\overline{\\operatorname{Cov}}(x)",
            "explanation": "Different widths and seeds reduce off-diagonal student approximation covariance, tightening fidelity to the teacher's conditional expectation surface (+0.51 BTC over `stu1`)."
          },
          {
            "label": "Pre-Registered Gate Discipline (Rule H3)",
            "latex": "G_{P7}(\\text{tstus4}) < 11.50 \\;\\text{ (pre-read)} \\;\\implies\\; \\text{Status} = \\text{Non-Promoted Reporting Row despite } S_{L26} = +23.21\\text{ BTC}",
            "explanation": "Because promotion gates are locked before L26 is evaluated, a high post-gate score cannot retroactively overturn a failed pre-read gate—preventing selection-bias creep."
          }
        ]
      },
      "algorithm_steps": [
        "Generate Equal10's 6-block 450 s-purged out-of-block forecast matrix Y_teach [N, 74] and frozen teacher leverage/MOC tables on 2023-01-30.",
        "Train four 6-fold homogeneous SwiGLU student specifications (`nM` w=38 d=2, `nL` w=76 d=2 seed s, `nL#1` w=76 d=2 seed s+1000, `nXL` w=152 d=3) via weighted MSE against Y_teach.",
        "Average the four student raw predictions with uniform weight 1/4 in float64 -> float32.",
        "Route the blended touch channel through Equal10's frozen leverage slope and BookClock-gated 25-bin MOC (`tstu:` firewall).",
        "Execute stationary/scheduled HJB comfort-band control on the calibrated edge stream."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\nSTUDENT4_SPECS = (\n    {\"name\": \"nM\", \"width\": 38, \"depth\": 2, \"bottleneck\": 14, \"seed_offset\": 0},\n    {\"name\": \"nL\", \"width\": 76, \"depth\": 2, \"bottleneck\": 28, \"seed_offset\": 0},\n    {\"name\": \"nL#1\", \"width\": 76, \"depth\": 2, \"bottleneck\": 28, \"seed_offset\": 1000},\n    {\"name\": \"nXL\", \"width\": 152, \"depth\": 3, \"bottleneck\": 56, \"seed_offset\": 0},\n)\n\ndef forward_homog_mlp_stack(\n    x_core95: np.ndarray, layers: list[tuple[np.ndarray, np.ndarray, np.ndarray]]\n) -> np.ndarray:\n    \"\"\"Packed [2N, 95] odd degree-1 homogeneous SwiGLU forward pass (1 GEMM per layer).\"\"\"\n    n = x_core95.shape[0]\n    rms = np.sqrt(np.mean(x_core95 * x_core95, axis=-1, keepdims=True) + 1e-6)\n    u = x_core95 / rms\n    # Pack [u; -u] along batch axis so sign-odd evaluation runs in 1 GEMM pass per layer\n    h = np.concatenate([u, -u], axis=0)  # [2N, 95]\n    for w_gate, w_val, w_proj in layers:\n        g = h @ w_gate\n        silu_g = g / (1.0 + np.exp(-np.clip(g, -40.0, 40.0)))\n        h = (silu_g * (h @ w_val)) @ w_proj\n    return (0.5 * rms * (h[:n] - h[n:])).astype(np.float32)\n\ndef predict_tstus4_edge_bp(\n    x_core95: np.ndarray,\n    four_student_weights: list[list[tuple[np.ndarray, np.ndarray, np.ndarray]]],\n    touch_col: int,\n    teacher_slope: float,\n    teacher_knots: np.ndarray,\n    teacher_moc_y: np.ndarray,\n) -> np.ndarray:\n    \"\"\"1/4 multi-scale student blend + teacher MOC firewall.\"\"\"\n    acc = np.zeros((x_core95.shape[0],), dtype=np.float64)\n    for stu_layers in four_student_weights:\n        raw = forward_homog_mlp_stack(x_core95, stu_layers)\n        acc += 0.25 * raw[:, touch_col].astype(np.float64)\n    z_bp = teacher_slope * acc\n    return np.interp(z_bp, teacher_knots, teacher_moc_y)",
      "pros": [
        "Highest raw L26 1 s Sum4 (`+23.2069 BTC`) among all 1-day-fitted methods in the benchmark table, beating Tier XL on 18 of 26 days and reaching `HF2 = +6.2340 BTC`.",
        "Uniform homogeneous SwiGLU tensor structure lets all 4 small students run in `0.22 ms` batched (~10x faster than 10 heterogeneous families).",
        "Improves both Base (`+11.2267` vs `+10.5347 BTC`) and 50 ms Delay (`+5.7462` vs `+5.2049 BTC`) over single-student `tstuXL` via multi-scale capacity smoothing."
      ],
      "cons": [
        "Lost `-0.0730 BTC` on the `2023-02-01` design day and missed pre-registered gate `P7`, illustrating how single-day design gates and 26-month outcomes can diverge.",
        "Paired 90% confidence interval vs Tier XL is `[-4.14 .. +6.58] BTC`—wider than `shadow_lowcharge`'s interval because replacing 10 families with pure SwiGLU MLPs changes the daily return trajectory more substantially.",
        "Drops the 5-copy paper FTL supervisor and discrete `tree_lin` family at runtime."
      ],
      "conclusion": "`tstus4` (`stu4`) is the strongest empirical demonstration in `tradingOlivie` of multi-scale neural distillation (`+23.21 BTC` in `0.22 ms` batched), and simultaneously a monument to scientific integrity: because it missed its pre-registered `P7` design gate and remained statistically level (`[-4.14 .. +6.58]`) with `XL`, the campaign reported the result without retroactively declaring a new champion.",
      "student_qa": [
        {
          "question": "How can 4 students (`0.22 ms` batch) be listed as faster than 1 student (`0.45 ms` sequential)?",
          "answer": "Three of the four students in `tstus4` are tiny depth-2 networks (`width=38` and `width=76`, which have 4x–16x smaller hidden matrices than `nXL`'s depth-3 `width=152`), and the `0.22 ms` figure measures vectorized batch evaluation where the shared `core95` RMS-normalized input `u` is computed once and multiplied across packed weight blocks in L2 CPU cache."
        },
        {
          "question": "Why did `tstus4` score `-0.0730 BTC` on `2023-02-01` yet `+23.21 BTC` across the full 26-day panel?",
          "answer": "A single 24-hour day (`2023-02-01`, an FOMC central-bank announcement day) has ~1.5 BTC of idiosyncratic path variance depending on exact comfort-band threshold crossings around one or two afternoon price whipsaws. That mirrors Card 49 (`t2`) in reverse: single-day design outcomes are noisy filters with both false negatives (`tstus4`) and false positives (`t2`)."
        },
        {
          "question": "Why include both width diversity (`38, 76, 152`) and seed diversity (`76` x2) instead of four copies of `width=152`?",
          "answer": "Four copies of `width=152` share identical capacity bias—if `width=152` slightly overfits high-frequency kinks in `Y^teach`, averaging four seeds reduces variance but keeps that capacity bias. Mixing `width=38` (stiffer, smoother surface) with `width=76` and `width=152` blends across spectral smoothness scales."
        },
        {
          "question": "Since exact odd symmetry computes `0.5 * rms * (_run(u) - _run(-u))`, how do you avoid paying 2x sequential matrix-multiply overhead?",
          "answer": "Stack `[u; -u]` along the batch dimension into a single `[2N, 95]` contiguous matrix before Layer 1 (`h = np.concatenate([u, -u], axis=0)`), execute one single dense GEMM (`h @ W`) per layer so every weight matrix is streamed through CPU L1/L2 cache once instead of twice, and slice `0.5 * rms * (h[:N] - h[N:])` at the output! Higher arithmetic intensity makes `[2N, 95]` nearly as fast as `[N, 95]` on SIMD/BLAS kernels."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "selector-online",
      "card_number": 42,
      "part_number": 3,
      "title": "AdaptiveMethodSelector v2 (Online) — MCS + Paired-EB + BOA + Tail-Slope MOC",
      "readme_name": "AdaptiveMethodSelector v2 (Online)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 2023-01-30 alone + strictly causal BookClock BOAhedge online expert weights and tail-preserving MOC (1-day task-eligible, shipped)",
      "compute_profile": "2.19 ms/decision (CPU) · Evaluates MCS-surviving diverse models + O(M) BOA simplex & 25-bin tail-slope PAVA every 10 s",
      "source_files": [
        "src/trading_olivie/selection/selector.py",
        "src/trading_olivie/selection/statistics.py",
        "src/trading_olivie/selection/weights.py",
        "src/trading_olivie/selection/online.py",
        "src/trading_olivie/selection/monotone.py"
      ],
      "benchmark_highlight": "Shipped adaptive online router (`SelectorConfig.scenario_online()`, fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +21.3376 BTC (Base +10.6650, 50 ms Delay +5.0549, Higher Fees +3.6733, Combined Stress +1.9444; HF2 = +5.6177 BTC; 3 s Sum4 = +18.8993 BTC; Cap25 Base = +2.5145 BTC; 17/26 wins vs 9-fam ref, paired t = 2.83, White Reality Check p = 0.0812; ahead of 9-fam ref in all 4 scenarios!).",
      "diagram_svg": "./static/book_cards/selector-online.svg",
      "mini_icon_svg": "./static/method_icons/selector-online.svg",
      "diagram_title": "Card 42 Architecture: AdaptiveMethodSelector v2 Scenario-Online Router",
      "diagram_desc": "Successive Halving with pillar diversity, stationary-bootstrap Model Confidence Set, Paired Empirical-Bayes weights, Bernstein Online Aggregation, and tail-preserving BookClock MOC.",
      "plain_english_summary": "`AdaptiveMethodSelector v2 (Online)` solves the general automated ML question: given a large catalog of candidate perception families on a single fit day (`2023-01-30`), how do you automatically screen, prune, weight, and adapt them online across scenarios without hand-picking `Equal10`?\n\nOffline on `2023-01-30`, it runs a 3-rung tournament: **Rung 0** screens candidates on 35% of data via Successive Halving while protecting at least one survivor from each of 7 structural pillars; **Rung 1** computes 6-block 450 s-purged out-of-block predictions and fits `[q_0.001, q_0.999]` input/output domain fences; **Rung 2** eliminates statistically inferior models via Hansen–Lunde–Nason's **Model Confidence Set (MCS, alpha = 0.20)** using a Politis–Romano stationary bootstrap, discounts near-duplicate clones via UPGMA hierarchical correlation clustering (`rho >= 0.95`, cap `1.25 / M`), and shrinks noisy single-day differences toward that clone-adjusted prior via **Paired-Demeaned Empirical Bayes** (canceling the giant common market return shock before measuring model skill!).\n\nOnline during live trading, two BookClock-causal engines adapt every 10 seconds on matured (`>= 31 s`) outcomes: Wintenberger's **Bernstein Online Aggregation (`BOAhedge`)** shifts simplex weights smoothly toward whichever experts are sharpest *today* using per-expert second-order regret learning rates, and a **tail-preserving MOC** (`tail_slope = 0.75`, `linear_blend = 0.25`, `prior_share = 0.50` low-fee / `0.15` high-fee, `margin_shift = 0.375 bp`) extrapolates upper breakout tails linearly instead of clamping them flat!",
      "real_world_analogy": "Think of assembling and coaching an Olympic relay squad from 30 tryout athletes after just one windy trial day. First, you time everyone into the same headwind and subtract the wind speed (`Paired-Demeaned` differences) so nobody looks fast just because a gust pushed everyone. Next, you keep every athlete statistically tied with the fastest runner (`Model Confidence Set`), split votes if identical twins show up (`UPGMA clone prior`), and shrink cocky one-race flukes toward the squad baseline (`Empirical Bayes`). Finally, during the real championship season, a sideline coach (`BOAhedge`) shifts baton minutes smoothly every 10 seconds based on each runner's recent lap consistency without ever benching the whole team on one stumble.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Rung 0–1: Diversity-Guarded Halving + Purged 6-Block OOB",
          "role": "Screens the model catalog on 35% budget while retaining $\\ge 1$ representative per architectural pillar, then collects 450 s-purged out-of-block predictions, $[q_{0.001}, q_{0.999}]$ `OutputRange` health bounds, and selection-bias diagnostics—**PBO** (Probability of Backtest Overfitting across combinatorial block splits) and **DSR** (Deflated Sharpe Ratio, adjusting signal-to-noise for the number of tried candidates)."
        },
        {
          "step": 2,
          "block": "Rung 2a: Stationary-Bootstrap Model Confidence Set (alpha = 0.20)",
          "role": "Iteratively drops the worst candidate only while $\\max_m t_m$ exceeds the Politis–Romano stationary-bootstrap critical value, retaining the entire statistically indistinguishable top set $\\mathcal{M}^*_{0.80}$."
        },
        {
          "step": 3,
          "block": "Rung 2b: UPGMA Clone Prior + Paired-Demeaned Empirical Bayes",
          "role": "Splits prior mass across UPGMA correlation clusters ($\\rho \\ge 0.95$) and applies precision-weighted James–Stein shrinkage on row-demeaned losses $d_{t,m} = \\ell_{t,m} - \\bar{\\ell}_t$ to compute the initial simplex prior $\\pi_{0,m}$."
        },
        {
          "step": 4,
          "block": "Runtime: Causal BOAhedge Simplex + Tail-Preserving MOC",
          "role": "Updates expert weights $w_t$ via Wintenberger's second-order Bernstein Online Aggregation (`online.py:392-436`) and maps the blended forecast through tail-extrapolating PAVA (`tail_slope=0.75`, `linear_blend=0.25`, `shift=0.375 bp`) + additive `replace_touch_edge`, achieving **White Reality Check** $p = 0.0812$ (bootstrap multiple-testing $p$-value accounting for searching across candidate rules)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\ell^{\\text{sel}}_{t,m},\\; d_{t,m} = \\ell^{\\text{sel}}_{t,m} - \\bar{\\ell}^{\\text{sel}}_t",
            "meaning": "Offline fit-day per-event loss and row-demeaned relative loss canceling the shared 30 s market shock."
          },
          {
            "symbol": "\\mathcal{M}^*_{1-\\alpha},\\; \\pi_{0,m} \\in \\Delta^{K-1}",
            "meaning": "Surviving Model Confidence Set ($\\alpha = 0.20$) of size $K = |\\mathcal{M}^*|$ and initial Empirical-Bayes prior weight."
          },
          {
            "symbol": "\\ell_{s,m} = (f_{s,m} - \\hat{y}_s)\\cdot 2\\omega_s\\operatorname{clip}(\\hat{y}_s - y_s, -h, h)",
            "meaning": "Online linearized Huber-clipped squared-error loss gradient of expert $m$ vs aggregate $\\hat{y}_s = \\langle w_s, f_s \\rangle$ at matured step $s$."
          },
          {
            "symbol": "R_{s,m} = \\max\\!\\big(R_{s-1,m},\\, 2^{\\lceil \\log_2 |\\ell_{s,m}| \\rceil + 1}\\big)",
            "meaning": "Per-expert power-of-2 doubling loss range tracker (`online.py:406`)."
          },
          {
            "symbol": "C_{s,m},\\; V_{s,m},\\; \\kappa_{\\text{ov}} \\ge 1",
            "meaning": "Predictable Bernstein cumulative surrogate loss, overlap-scaled squared-loss accumulator, and overlap factor."
          },
          {
            "symbol": "\\eta_{s,m} \\ge 0,\\; \\alpha_{\\text{share}} \\in [0, 1)",
            "meaning": "Predictable per-expert Bernstein learning rate and fixed prior-anchoring share (`cfg.share`)."
          },
          {
            "symbol": "\\gamma_{\\text{tail}} = 0.75,\\; \\beta_{\\text{lin}} = 0.25,\\; s_{\\text{prior}},\\; \\hat{\\mu}_{25}(t),\\; c_{25}",
            "meaning": "Tail extrapolation slope factor, linear-prior blend weight, fit-day linear slope, top PAVA bin value, and 25th quantile knot."
          },
          {
            "symbol": "\\hat{\\mu}_m,\\; \\hat{v}_m,\\; \\hat{\\theta}^{\\text{EB}}_m,\\; \\tau_{\\text{EB}}",
            "meaning": "Demeaned sample skill mean, sample variance, James–Stein shrunk utility, and Empirical-Bayes softmax temperature."
          }
        ],
        "equations": [
          {
            "label": "Model Confidence Set Max-t Elimination Statistic",
            "latex": "T_{\\max}(\\mathcal{M}) = \\max_{m \\in \\mathcal{M}} \\frac{\\bar{d}_{m}}{\\widehat{\\operatorname{SE}}_{\\text{SB}}(\\bar{d}_m)}, \\qquad \\text{drop } \\arg\\max_m t_m \\text{ while } p_{\\text{SB}}(T_{\\max}) < \\alpha = 0.20",
            "explanation": "Because $d_{t,m}$ removes the common market return, stationary-bootstrap standard errors measure pure pairwise model differences cleanly without false eliminations."
          },
          {
            "label": "Paired-Demeaned Empirical-Bayes Shrinkage Toward Clone-Safe Prior",
            "latex": "\\hat{\\theta}^{\\text{EB}}_m = \\left(1 - \\frac{(M-3)\\, \\hat{v}_m}{\\sum_j \\hat{\\mu}_j^2}\\right)_+ \\hat{\\mu}_m, \\qquad \\pi_{0,m} \\propto \\pi^{\\text{clone}}_m \\exp\\!\\left(\\frac{\\hat{\\theta}^{\\text{EB}}_m}{\\tau_{\\text{EB}}}\\right)",
            "explanation": "When cross-model skill dispersion $\\sum_j \\hat{\\mu}_j^2$ is small relative to estimation variance $\\hat{v}_m$, weights shrink gracefully back to the UPGMA clone-discounted prior $\\pi^{\\text{clone}}_m$."
          },
          {
            "label": "Wintenberger Predictable BOA Update (`selection/online.py:404-436`)",
            "latex": "C_{s,m} = C_{s-1,m} + \\frac{1}{2}\\!\\Big(\\ell_{s,m}(1 + \\eta_{s-1,m}\\ell_{s,m}) + R_{s,m}\\mathbb{I}(\\eta_{s-1,m}\\ell_{s,m} > 0.5)\\Big), \\quad v_{t,m} \\propto \\pi_{0,m}\\,\\eta_{t,m}\\exp(-\\eta_{t,m} C_{t,m}), \\quad w_t = (1 - \\alpha_{\\text{share}})v_t + \\alpha_{\\text{share}}\\pi_0",
            "explanation": "Accumulates predictable pre-step $\\eta_{s-1,m}$ inside the second-order Bernstein surrogate $C_{s,m}$ (with power-of-2 range $R_{s,m}$ and $\\eta_{s,m} = \\min(1/R_{s,m}, \\sqrt{\\ln K / V_{s,m}})$), multiplies by Wintenberger's $\\eta_{t,m}$ prefactor so high-variance experts with tiny $\\eta_{t,m}$ are naturally damped, and anchors weight with prior share $\\alpha_{\\text{share}}$."
          },
          {
            "label": "Tail-Preserving Monotone Output Calibrator",
            "latex": "\\operatorname{MOC}^{\\text{tail}}_t(z) = (1 - \\beta_{\\text{lin}})\\,\\tilde{\\mu}_t(z) + \\beta_{\\text{lin}}\\, s_{\\text{prior}} z, \\qquad \\tilde{\\mu}_t(z) = \\hat{\\mu}_{25}(t) + \\gamma_{\\text{tail}} s_{\\text{prior}}(z - c_{25}) \\;\\; (z > c_{25})",
            "explanation": "Above the top quantile knot $c_{25}$, instead of clamping flat ($\\gamma_{\\text{tail}} = 0$), Online Selector v2 extrapolates with $0.75\\times$ the linear slope and blends 25% linear prior, preserving ranking sharpness during strong high-fee breakouts (`Higher Fees +3.6733 BTC > XL +3.5947`)."
          }
        ]
      },
      "algorithm_steps": [
        "Run Rung 0 Successive Halving on 35% fit-day budget with the 7-pillar architectural diversity guard, then compute Rung 1 6-block 450 s-purged out-of-block forecasts and $[q_{0.001}, q_{0.999}]$ domain bounds.",
        "Form row-demeaned losses $d_{t,m}$ on 2023-01-30 OOB and run stationary-bootstrap Model Confidence Set at $\\alpha = 0.20$ to retain $\\mathcal{M}^*_{0.80}$.",
        "Cluster surviving experts via UPGMA on forecast correlation (threshold $\\rho = 0.95$) to form clone-safe prior (capped at $\\tfrac{5}{4K}$, i.e., `1.25 / K`), then compute Paired-Demeaned Empirical-Bayes weights $\\pi_0$.",
        "At live runtime, gate each expert through `check_domain` (renormalizing surviving weights over healthy experts if one spikes outside 10x range).",
        "As matured outcomes ($\\tau^{\\text{mat}}_s \\le t$, $s < i$) unlock on `BookClock`, compute linearized Huber-clipped gradient loss $\\ell_{s,m}$, update power-of-2 range $R_{s,m}$, predictable Bernstein surrogate $C_{s,m}$, overlap-scaled $V_{s,m}$, and $v \\propto \\pi_0 \\odot \\eta \\odot \\exp(-\\eta \\odot C)$ (`online.py:404-436`).",
        "Update tail-preserving 25-bin MOC (`prior_share = 0.50` for fee $\\le 1\\text{ bp}$, `0.15` for fee $> 1\\text{ bp}$; `tail_slope = 0.75`; `linear_blend = 0.25`), propagate to deeper ticks via additive `replace_touch_edge`, and add sign-symmetric margin shift `0.375 bp` in `RationalHJBController`."
      ],
      "reimplementation_pseudocode": "import math\nimport numpy as np\n\nclass BOAOnlineRouter:\n    \"\"\"Exact Wintenberger (2017) BOAhedge matching selection/online.py:392-436.\"\"\"\n\n    def __init__(\n        self, pi0: np.ndarray, huber_bp: float = 15.0, overlap: float = 4.0, share: float = 0.10\n    ) -> None:\n        self.pi0 = np.asarray(pi0, dtype=np.float64) / np.sum(pi0)\n        self.live = self.pi0 > 0.0\n        self.lnk = math.log(max(int(np.sum(self.live)), 2))\n        self.huber = huber_bp\n        self.overlap = overlap\n        self.share = share\n        self.w = self.pi0.copy()\n        self.rng = np.zeros_like(self.pi0)\n        self.cum = np.zeros_like(self.pi0)\n        self.sq = np.zeros_like(self.pi0)\n        self.eta = np.zeros_like(self.pi0)\n\n    def update_matured_step(self, f_experts: np.ndarray, agg_pred: float, y_true: float, om: float = 1.0) -> np.ndarray:\n        resid = agg_pred - y_true\n        if self.huber > 0.0:\n            resid = float(np.clip(resid, -self.huber, self.huber))\n        g = 2.0 * om * resid\n        loss = (np.asarray(f_experts, dtype=np.float64) - agg_pred) * g\n        a = np.abs(loss)\n        if not np.any(a > 0.0):\n            return self.w\n        pos = a > 0.0\n        self.rng[pos] = np.maximum(self.rng[pos], 2.0 ** (np.ceil(np.log2(a[pos])) + 1.0))\n        self.cum += 0.5 * (loss * (1.0 + self.eta * loss) + self.rng * ((self.eta * loss) > 0.5))\n        self.sq += self.overlap * loss * loss\n        self.eta = np.where(\n            self.sq > 0.0,\n            np.minimum(1.0 / np.maximum(self.rng, 1e-300), np.sqrt(self.lnk / np.maximum(self.sq, 1e-300))),\n            0.0,\n        )\n        z = -self.eta * self.cum\n        z = z - float(np.max(z[self.live]))\n        v = self.pi0 * self.eta * np.exp(z)\n        tot = float(np.sum(v))\n        v = v / tot if (tot > 0.0 and math.isfinite(tot)) else self.pi0\n        self.w = self.share * self.pi0 + (1.0 - self.share) * v\n        return self.w\n\ndef tail_preserving_moc_eval(\n    z: float, knots: np.ndarray, pava_y: np.ndarray, prior_slope: float,\n    tail_slope: float = 0.75, linear_blend: float = 0.25,\n) -> float:\n    if z < knots[0]:\n        iso_val = float(pava_y[0] + tail_slope * prior_slope * (z - knots[0]))\n    elif z > knots[-1]:\n        iso_val = float(pava_y[-1] + tail_slope * prior_slope * (z - knots[-1]))\n    else:\n        iso_val = float(np.interp(z, knots, pava_y))\n    return (1.0 - linear_blend) * iso_val + linear_blend * (prior_slope * z)",
      "pros": [
        "Beats the 9-family reference in **all 4 stress scenarios simultaneously** on L26 (`+21.3376` vs `+17.4664 BTC`, 17/26 daily wins, paired `t = 2.83`, White Reality Check `p = 0.0812`) and beats Tier XL on Base (`+10.6650` vs `+10.2863 BTC`) and Higher Fees (`+3.6733` vs `+3.5947 BTC`).",
        "Principled end-to-end statistical machinery: replaces hand-curated family lists with automatic MCS pruning, UPGMA clone discounting, paired-demeaned James–Stein shrinkage, and second-order regret-bounded BOA.",
        "Passed extreme feed-delay causality torture test: on `2023-08-01` (where recorded venue tape lags up to `114.2 s`!), a 12-hour tape truncation produced `0.0 bp` pre-cut forecast discrepancy."
      ],
      "cons": [
        "Trails Tier XL slightly on aggregate L26 1 s (`+21.34` vs `+21.67 BTC`, `-0.33 BTC`) and 3 s (`+18.90` vs `+20.24 BTC`, `-1.34 BTC`) because it uses a fixed `0.375 bp` margin shift instead of XL's 5-copy paper FTL supervisor.",
        "Lower `prior_share = 0.15` on high-fee scenarios adapts quickly to intraday shifts, yet can slightly chase early-morning volatility clusters before enough `>= 31 s` tail events mature.",
        "Higher offline fit-day compute complexity (bootstrap MCS + UPGMA + cross-fitting across the catalog)."
      ],
      "conclusion": "`AdaptiveMethodSelector v2 (Online)` is the flagship automated model-selection and online expert aggregation system in `tradingOlivie` (and one of the five live dispatch targets in Studio `auto_best`, favored on noisy or multi-family days). Comparing its `+21.34 BTC` score directly against its frozen twin `Selector v2 Static` (`+16.96 BTC`, Card 43) isolates a clean **+4.38 BTC** multi-year gain from causal BOA + tail-preserving MOC adaptation.",
      "student_qa": [
        {
          "question": "Why does subtracting the row mean `l_bar_t` (`Paired-Demeaned` loss) make such a dramatic difference to Empirical Bayes on 1 day of data?",
          "answer": "At any single event `t`, the realized 30-second BTC price move has standard deviation ~8–15 bp, whereas two good models differ in forecast by ~0.3 bp! Raw single-model loss variance is dominated 50:1 by the common market coin-flip, making every model's signal-to-noise (mean-over-standard-deviation) error bar look huge (`SE ~ 1.5`). Subtracting the row mean across candidates cancels the common market shock identically, shrinking standard errors 5x–10x so real pairwise skill differences emerge."
        },
        {
          "question": "Why do you need UPGMA clone clustering before Empirical Bayes or BOAhedge?",
          "answer": "Suppose a catalog contains 1 tree model and 5 nearly identical MLP variants (`rho = 0.99`). Under uniform prior `pi_m = 1/6`, the MLP family silently grabs `5/6 = 83%` of ensemble vote while the tree gets `17%`—just because someone registered more MLP hyperparameter tweaks! UPGMA groups models with correlation `>= 0.95` into one cluster and divides cluster prior equally among clones, making the router invariant to catalog duplication."
        },
        {
          "question": "Why use Bernstein Online Aggregation (`BOAhedge`) instead of classic Exponential Weights (`Hedge`)?",
          "answer": "Classic Hedge uses a single scalar learning rate `eta` scaled to the worst-case loss bound `B`. If you set `B` large enough for rare 50 bp volatility spikes, `eta` becomes tiny on normal quiet days and never adapts; if you set `B` small, one 50 bp spike wipes out an expert's weight permanently! `BOAhedge` tracks each expert's realized squared regret `sum r^2` and includes the `-eta^2 r^2` Bernstein submartingale correction, adapting smoothly at the exact scale of each expert's observed disagreements."
        }
      ],
      "is_top10": true
    },
    {
      "slug": "selector-static",
      "card_number": 43,
      "part_number": 3,
      "title": "AdaptiveMethodSelector v2 (Static) — Frozen Offline MCS + Empirical-Bayes Router",
      "readme_name": "AdaptiveMethodSelector v2 (Static)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": true,
      "is_negative_control": false,
      "role_badge": "Benchmark Champion / Shipped",
      "training_scope": "Fitted on 2023-01-30 alone with zero runtime state mutation (recalibration_mode='none'; 1-day task-eligible, shipped)",
      "compute_profile": "2.05 ms/decision (CPU) · Purely stateless post-fit forward inference (zero BookClock buffers or online PAVA)",
      "source_files": [
        "src/trading_olivie/selection/selector.py",
        "src/trading_olivie/selection/statistics.py",
        "src/trading_olivie/selection/weights.py",
        "src/trading_olivie/selection/domain.py"
      ],
      "benchmark_highlight": "Shipped stateless offline selector (`SelectorConfig()`, fitted on 2023-01-30 alone). Scored +1.9140 BTC across all 4 scenarios on near-date 2023-02-01 (all 4 scenarios positive!). Read once on L26: 1 s Sum4 = +16.9571 BTC (Base +10.1172, 50 ms Delay +4.3230, Higher Fees +2.3678, Combined Stress +0.1491; HF2 = +2.5169 BTC; 3 s Sum4 = +15.2654 BTC; -4.3805 BTC below Online Selector v2).",
      "diagram_svg": "./static/book_cards/selector-static.svg",
      "mini_icon_svg": "./static/method_icons/selector-static.svg",
      "diagram_title": "Card 43 Architecture: AdaptiveMethodSelector v2 Static Frozen Baseline",
      "diagram_desc": "Offline multi-fidelity screening, stationary-bootstrap MCS pruning, and clone-clustered Paired Empirical-Bayes weights frozen 100 percent after 2023-01-30.",
      "plain_english_summary": "`AdaptiveMethodSelector v2 (Static)` executes the exact same 3-rung offline statistical selection pipeline on `2023-01-30` as its Online sibling—diversity-guarded Successive Halving, 6-block `450 s`-purged out-of-block scoring, stationary-bootstrap Model Confidence Set (`alpha = 0.20`), UPGMA clone discounting, and Paired-Demeaned Empirical-Bayes shrinkage—and then **freezes all expert weights `w^(0)` and linear/monotone calibration maps permanently** (`recalibration_mode = 'none'`) ahead of the no-action comfort-band controller (`RationalHJBController`).\n\nWhy ship both Static and Online modes? First, Static mode is **completely time-order invariant and stateless** at inference: evaluating row `t` depends solely on `x_t` (plus `check_domain` input fencing), making unit tests, batch scoring, and counterfactual replays trivial. Second, comparing Static (`+16.9571 BTC`) vs Online (`+21.3376 BTC`) across 26 months reveals *where* static calibration ages: two days after training (`2023-02-01`), Static mode shines (`+1.9140 BTC`, positive in every scenario), and even over 26 months its low-fee Base (`+10.12`) and 50 ms Delay (`+4.32`) retain `+14.44 BTC` vs `+15.72 BTC` Online (`+1.28 BTC` diff). Over 70% of the `-4.38 BTC` gap appears in **Higher Fees + Combined Stress** (`+2.52` vs `+5.62 BTC`, `+3.10 BTC` diff), where clearing a `3.65 bp` hurdle across multi-year volatility shifts demands in-day tail-slope recalibration!",
      "real_world_analogy": "Static Selector v2 is a factory-calibrated camera lens assembly whose glass elements were chosen and aligned on an optical bench using rigorous interferometry (MCS + Empirical Bayes), then epoxied shut before launch. At matching room temperature (`2023-02-01` and normal low-fee Base days), the epoxied lens is tack-sharp and cannot drift or oscillate; when orbital temperatures swing widely months later (high-fee multi-year stress), only the motorized autofocus version (`Selector v2 Online`) keeps the extreme corners in focus.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Offline Rung 0–1 Screening & 450 s-Purged OOB",
          "role": "Identical offline candidate filtering and out-of-block evaluation on 2023-01-30 as Card 42."
        },
        {
          "step": 2,
          "block": "Offline Rung 2 MCS + Clone-Safe Paired Empirical Bayes",
          "role": "Computes the statistically surviving expert set $\\mathcal{M}^*_{0.80}$ and optimal shrunk simplex vector $w^{(0)}$ on 2023-01-30."
        },
        {
          "step": 3,
          "block": "Frozen Weights + Domain Health Renormalization (domain.py)",
          "role": "Locks $w^{(0)}$ and the fit-day calibration slope; at runtime, only `check_domain` can zero out an expert whose inputs/outputs breach $10\\times$ fit-day $[q_{0.001}, q_{0.999}]$ bounds."
        },
        {
          "step": 4,
          "block": "Stateless Stationary HJB Execution",
          "role": "Produces deterministic predictions independent of intraday event history: +1.91 BTC on 02-01 and +16.96 BTC on L26 (quantifying the +4.38 BTC multi-year lift of Online mode)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "w^{(0)} \\in \\Delta^{|\\mathcal{M}^*|-1}",
            "meaning": "Frozen offline Empirical-Bayes simplex weights fitted on 2023-01-30."
          },
          {
            "symbol": "[L_m, U_m] = [q_{0.001}, q_{0.999}]_m",
            "meaning": "Fit-day 0.1%..99.9% output quantile range stored per surviving expert m."
          },
          {
            "symbol": "h_{t,m} \\in \\{0, 1\\}",
            "meaning": "Binary runtime domain-health indicator (`1` if finite and within `10x` fit-day span, else `0`)."
          },
          {
            "symbol": "\\tilde{w}_{t,m},\\; s^{(0)}_{\\ell} > 0,\\; \\delta_{\\text{static}} \\ge 0,\\; f_{m,\\ell}(x_t)",
            "meaning": "Health-renormalized static weight, frozen fit-day leverage slope for delay slot l, static margin shift, and raw expert prediction."
          }
        ],
        "equations": [
          {
            "label": "Domain-Fenced Stateless Expert Renormalization",
            "latex": "h_{t,m} = \\mathbb{I}\\!\\left(|f_m(x_t) - \\text{mid}_m| \\le 10\\cdot \\frac{U_m - L_m}{2} \\;\\land\\; \\text{finite}(f_m(x_t))\\right), \\qquad \\tilde{w}_{t,m} = \\frac{w^{(0)}_m\\, h_{t,m}}{\\sum_{j} w^{(0)}_j\\, h_{t,j}}",
            "explanation": "Even without online learning, `check_domain` isolates runaway numerical spikes in any single model family and seamlessly redistributes its weight across healthy peers."
          },
          {
            "label": "Sign-Symmetric Frozen Calibrated Forecast Map",
            "latex": "\\bar{z}_{t,\\ell} = s^{(0)}_{\\ell}\\sum_{m \\in \\mathcal{M}^*_{0.80}} \\tilde{w}_{t,m}\\, f_{m,\\ell}(x_t), \\qquad \\hat{e}^{\\text{static}}_{t,\\ell} = \\operatorname{sign}(\\bar{z}_{t,\\ell})\\max\\!\\big(|\\bar{z}_{t,\\ell}| - \\delta_{\\text{static}},\\; 0\\big)",
            "explanation": "Depends purely on current state $x_t$ with zero dependency on prior timestamps or realized fills earlier in the day, while adding $\\delta_{\\text{static}}$ symmetrically to the positive entry hurdle."
          },
          {
            "label": "Low-Fee vs High-Fee Horizon Decay Attribution (L26 1 s)",
            "latex": "\\Delta_{\\text{Online - Static}} = \\Delta_{\\text{Low-Fee Pair}} + \\Delta_{\\text{High-Fee Pair}} = (15.72 - 14.44) + (5.62 - 2.52) = +1.28 + 3.10 = +4.38\\text{ BTC}",
            "explanation": "Shows with surgical clarity *why* online calibration matters: low-fee directional decisions mainly need correct sign (`+1.28 BTC` diff), whereas high-fee `3.65 bp` hurdles require accurate *magnitude* calibration across changing volatility regimes (`+3.10 BTC` diff!)."
          }
        ]
      },
      "algorithm_steps": [
        "Execute Rungs 0, 1, and 2 on 2023-01-30 (Successive Halving + 7-pillar diversity guard -> 6-block 450 s OOB -> stationary-bootstrap MCS -> UPGMA clone prior -> Paired-Demeaned Empirical Bayes).",
        "Fit frozen zero-intercept calibration slope $s^{(0)}_{\\ell}$ and per-expert `OutputRange` bounds $[q_{0.001}, q_{0.999}]$ on 2023-01-30 OOB.",
        "Serialize surviving models, $w^{(0)}$, $s^{(0)}_{\\ell}$, and domain bounds with `recalibration_mode = 'none'`.",
        "At runtime on event $t$, evaluate surviving experts $f_m(x_t)$ and run `check_domain` to compute health flags $h_{t,m}$.",
        "If $\\sum_j w^{(0)}_j h_{t,j} > 0$, form health-renormalized linear combination, multiply by $s^{(0)}_{\\ell}$, and step `RationalHJBController`; if all experts fail health check, emit 0.0 edge (abstain safely)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef paired_demeaned_eb_weights(\n    oob_utility_matrix: np.ndarray,\n    clone_prior: np.ndarray,\n    temp_bp: float = 0.25,\n    max_weight_mult: float = 1.25,\n) -> np.ndarray:\n    \"\"\"Fit frozen Empirical-Bayes simplex weights w^(0) on row-demeaned OOB utilities [N, M].\"\"\"\n    u = np.asarray(oob_utility_matrix, dtype=np.float64)\n    n_obs, m_cnt = u.shape\n    # Cancel common market return shock row-by-row\n    d = u - np.mean(u, axis=1, keepdims=True)\n    mu = np.mean(d, axis=0)\n    var_mu = np.var(d, axis=0, ddof=1) / max(n_obs, 1)\n    # James-Stein shrinkage factor toward zero skill differential\n    signal_energy = float(np.sum(mu * mu))\n    if m_cnt > 3 and signal_energy > 1e-12:\n        shrink = np.maximum(0.0, 1.0 - (m_cnt - 3) * var_mu / signal_energy)\n    else:\n        shrink = np.zeros(m_cnt, dtype=np.float64)\n    theta_eb = shrink * mu\n    prior = np.asarray(clone_prior, dtype=np.float64)\n    prior /= np.sum(prior)\n    logits = np.log(np.clip(prior, 1e-12, 1.0)) + theta_eb / max(temp_bp, 1e-6)\n    logits -= np.max(logits)\n    w = np.exp(logits)\n    w /= np.sum(w)\n    # Enforce per-expert concentration cap\n    cap = min(1.0, max_weight_mult / m_cnt)\n    w = np.minimum(w, cap)\n    return w / np.sum(w)\n\ndef static_selector_predict(\n    expert_preds: np.ndarray,\n    w0: np.ndarray,\n    lo_bounds: np.ndarray,\n    hi_bounds: np.ndarray,\n    slope: float,\n) -> float:\n    \"\"\"Stateless check_domain-fenced static ensemble prediction in basis points.\"\"\"\n    mid = 0.5 * (lo_bounds + hi_bounds)\n    half_span = np.maximum(0.5 * (hi_bounds - lo_bounds), 1e-6)\n    healthy = np.isfinite(expert_preds) & (np.abs(expert_preds - mid) <= 10.0 * half_span)\n    active_w = np.where(healthy, w0, 0.0)\n    w_sum = float(np.sum(active_w))\n    if w_sum <= 0.0:\n        return 0.0\n    return float(slope * np.dot(active_w / w_sum, np.where(healthy, expert_preds, 0.0)))",
      "pros": [
        "Zero path-dependence or warm-up lag: row `t` produces the exact same forecast whether evaluated at 00:01 UTC, 18:00 UTC, or on an isolated single-event unit test.",
        "Strong near-regime accuracy (`+1.9140 BTC` on `2023-02-01` across all 4 scenarios) and durable low-fee Base retention (`+10.1172` vs `+10.6650 BTC` Online over 26 months).",
        "`check_domain` quantile fencing prevents catastrophic single-expert numerical blowups without needing delayed outcome feedback."
      ],
      "cons": [
        "Loses `-3.10 BTC` relative to Online Selector v2 across high-fee scenarios (`HF2 = +2.5169` vs `+5.6177 BTC`: Combined Stress `+0.1491` vs `+1.9444 BTC`) as market volatility and return-per-unit-signal drift away from `2023-01-30`.",
        "Cannot downweight an expert family whose inputs stay inside normal `[q_0.001, q_0.999]` bounds while its predictive relationship degrades on a new market regime.",
        "Trails simple uniform `Equal10` slightly on L26 (`+16.96` vs `+18.11 BTC`) when candidate screening omits or underweights one of the 10 full families on 1 day of data."
      ],
      "conclusion": "`AdaptiveMethodSelector v2 (Static)` is both a clean, stateless deployment option for short-horizon or batch-scored workloads and the essential scientific control proving *why* `Selector v2 (Online)` works: offline statistical hygiene (MCS + clone-aware Empirical Bayes) gets directional low-fee trades right, while online causal recalibration (`+4.38 BTC`) is indispensable for high-fee threshold precision across months.",
      "student_qa": [
        {
          "question": "Why did online adaptation add +3.10 BTC on High-Fee scenarios (`HF2: +2.52 -> +5.62`) yet only +1.28 BTC on Low-Fee scenarios?",
          "answer": "Think about the geometry of a comfort-band threshold: when fees are tiny (`0.50 bp`), multiplying all forecasts by `0.7x` or `1.3x` barely changes which signals cross `0.50 bp`—almost every medium-or-strong signal still trades in the right direction! When round-trip friction is `3.65 bp`, however, a `1.3x` scale error is fatal: if static calibration is `30%` too high, signals with true `2.8 bp` return cross `3.65 bp` and lose `-0.85 bp` on every fill; if `30%` too low, signals with true `4.5 bp` return stay below `3.65 bp` and never trade!"
        },
        {
          "question": "Why enforce a per-expert weight cap like `min(w_m, 1.25 / M)` after Empirical-Bayes shrinkage?",
          "answer": "Even after James–Stein shrinkage, if one model family happened to align unusually well with a single afternoon trend on `2023-01-30`, exponential tilting `exp(theta_m / tau)` could still assign it 45% of portfolio weight. Capping maximum weight near `1.25 / M` enforces structural ensemble diversification as a hard safety invariant."
        },
        {
          "question": "What triggers `check_domain` in practice on real historical days?",
          "answer": "Exchange feed gaps, extreme holiday thinness, or an unclipped recursive state inside one differential-equation family can occasionally emit a `100x` spike (`±17,000 bp` was observed on one raw linear family during a quiet weekend/holiday!). `check_domain` catches `|f_m - mid| > 10 * half_span`, sets $h_{t,m} = 0$ for that single row, and renormalizes the remaining healthy families cleanly."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "v43a",
      "card_number": 44,
      "part_number": 3,
      "title": "V43-A (IRLS Huber Blend) — Outlier-Proof Perception & Pre-Registered Honest Exit",
      "readme_name": "V43-A (IRLS Huber Blend, Honest Exit)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": true,
      "role_badge": "Honest Exit Control",
      "training_scope": "Fitted on 2023-01-30 alone; 0 extra fitted blend parameters (fixed Huber delta=1.345; 1-day task-eligible, Honest Exit -> kept XL)",
      "compute_profile": "42 MB bundle · ~2.21 ms/decision (CPU) · Adds 3-step vectorized float64 IRLS Huber M-estimator across 10 families",
      "source_files": [
        "experiments/deep_research_v43/src/v43_blend.py",
        "src/trading_olivie/autodrive/scores.py",
        "src/trading_olivie/autonomy/tiers.py",
        "experiments/deep_research_v43/README.md"
      ],
      "benchmark_highlight": "v43 pre-registered Honest Exit candidate (fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +21.6272 BTC vs +21.6724 XL (paired diff -0.0453 [-2.80 .. +2.50] BTC, White RC p = 1.0000 statistical tie!; 3 s Sum4 = +20.5758 BTC #1 on 3 s; HF2 = +6.5923 BTC; 8/26 losing days; Cap25 Base = +1.6740 BTC). Did not clear promotion gate -> Tier XL honestly retained!",
      "diagram_svg": "./static/book_cards/v43a.svg",
      "mini_icon_svg": "./static/method_icons/v43a.svg",
      "diagram_title": "Card 44 Architecture: V43-A Row-Wise 3-Step IRLS Huber M-Estimator + Honest Exit",
      "diagram_desc": "Row-wise 3-step iteratively reweighted least-squares Huber M-estimator clamping extreme single-family forecast spikes before MOC, FTL, and H1a, archived as an Honest Exit.",
      "plain_english_summary": "`V43-A` was engineered during the deep-research `v43` campaign to fix a real mathematical vulnerability in `Equal10`: on thin holiday tapes, a single unbounded linear or differential-equation family occasionally emitted raw spikes up to `±17,000 bp`, dragging the 1/10 arithmetic mean by `±1,700 bp`! Can replacing `Equal10`'s arithmetic mean with a **3-step Iteratively Reweighted Least Squares (IRLS) Huber M-estimator** (`delta = 1.345`, initialized at the coordinate-wise median with MAD scale `s = max(1.4826 * MAD, 10^-3)`—zero fitted parameters, exact sign and scale equivariance, 95% Gaussian efficiency) beat `Autodrive Tier XL`?\n\nAfter screening 169 ideas strictly on pre-cutoff `<= 2023-01-30` design pairs and locking all acceptance gates in advance (including zero-import independent verification across 220,452 fills with 0 violations), `V43-A` (paired with `H1a` when capped) was evaluated once on `L26`. The result is a **classic scientific statistical tie**: `V43-A` improved 3-second liquidity memory (`+20.5758` vs `+20.2434 BTC`), lifted `HF2` (`+6.5923` vs `+5.8857 BTC`), and cut losing days from `10/26` to `8/26`—while 1-second `Sum4` landed at `+21.6272 BTC`, `-0.0453 BTC` from `XL` (`90% CI [-2.80 .. +2.50]`, **White Reality Check** `p = 1.0000`—meaning a bootstrap multiple-testing p-value equal to 1.0, an exact tie after accounting for candidate search!), and `Cap25 Base` dropped (`+1.6740` vs `+2.7112 BTC`). Following the pre-registered Honest Exit rule, the team refused to spin the 3-second win as a victory, left `Tier XL` untouched, and archived `V43-A` as a benchmark lesson.",
      "real_world_analogy": "Suppose 10 thermometers in a chemical reactor normally agree within 0.2°C, except once a month one thermocouple shorts out and reads +9,000°C. Replacing a simple average with a Huber robust mean (`delta = 1.345`) smoothly ignores the +9,000°C glitch while averaging normal readings at 95% precision. Why didn't that dramatically boost reactor output in `Tier XL`? Because downstream of the thermometers, `Tier XL` *already* had a mechanical relief valve—the 25-bin isotonic `MOC` curve clamps extreme inputs at bin 25! Two redundant outlier clamps in series produce a statistical tie.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "10 Family Raw Forecast Tensor [N, 10, 74]",
          "role": "Collects the identical 10 perception family matrices used by Equal10, including occasional heavy-tailed continuous-family holiday spikes."
        },
        {
          "step": 2,
          "block": "3-Step IRLS Huber M-Estimator (v43_blend.py)",
          "role": "Initializes at the 10-family coordinate median, estimates robust spread via 1.4826 * MAD (floored at 10^-3), and runs 3 deterministic Huber reweighting updates (delta = 1.345) in float64."
        },
        {
          "step": 3,
          "block": "XL Downstream Stack (Leverage Slope + Causal MOC + 5-Copy FTL)",
          "role": "Fits 2023-01-30 OOB leverage slope and prior MOC on the Huber-blended OOB stream, then runs XL's exact BookClock MOC and 5-copy paper FTL supervisor (plus cap-gated H1a when capped)."
        },
        {
          "step": 4,
          "block": "Single-Shot L26 Audit & Honest Exit Decision",
          "role": "Scored +21.63 BTC (1 s) and +20.58 BTC (3 s), yielding White RC p = 1.0000 vs XL (-0.05 BTC) and lower Cap25 (+1.67 BTC) -> triggered pre-registered Honest Exit keeping Tier XL."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "x_{1:10} \\in \\mathbb{R}^{10}",
            "meaning": "Vector of 10 family raw forecasts at a fixed event row t and target channel c."
          },
          {
            "symbol": "\\mu^{(0)} = \\operatorname{median}(x_{1:10})",
            "meaning": "50%-breakdown-point starting location estimate across the 10 families."
          },
          {
            "symbol": "s = \\max\\!\\big(1.4826\\,\\operatorname{median}_m |x_m - \\mu^{(0)}|,\\; 10^{-3}\\big)",
            "meaning": "Gaussian-consistent Median Absolute Deviation (MAD) scale with numerical floor eps = 10^-3."
          },
          {
            "symbol": "\\delta = 1.345",
            "meaning": "Classical Huber tuning constant achieving 95% asymptotic efficiency under Gaussian errors with zero data fitting."
          },
          {
            "symbol": "u^{(k)}_m \\ge 0,\\; w^{(k)}_m \\in (0, 1],\\; \\alpha > 0",
            "meaning": "Standardized absolute residual, Huber influence weight at IRLS iteration k in {1, 2, 3}, and positive scale factor."
          }
        ],
        "equations": [
          {
            "label": "Robust Median + MAD Scale Initialization",
            "latex": "\\mu^{(0)} = \\operatorname{median}_{1 \\le m \\le 10}(x_m), \\qquad s = \\max\\!\\left(1.4826\\,\\operatorname{median}_{1 \\le m \\le 10}|x_m - \\mu^{(0)}|,\\; 10^{-3}\\right)",
            "explanation": "Even if 4 of 10 families spike simultaneously, median and MAD remain bounded, preventing outlier contamination of the scale denominator."
          },
          {
            "label": "3-Step Iteratively Reweighted Least Squares (IRLS) Huber Update",
            "latex": "u^{(k)}_m = \\frac{|x_m - \\mu^{(k-1)}|}{s}, \\qquad w^{(k)}_m = \\min\\!\\left(1,\\; \\frac{\\delta}{\\max(u^{(k)}_m, 10^{-12})}\\right), \\qquad \\mu^{(k)} = \\frac{\\sum_{m=1}^{10} w^{(k)}_m x_m}{\\sum_{m=1}^{10} w^{(k)}_m}",
            "explanation": "Families within 1.345 robust standard deviations keep full weight 1.0; outlier spikes decay hyperbolically as 1.345 / |u_m|, bounding their maximum pull to +/- 1.345 * s."
          },
          {
            "label": "Exact Odd & Positive-Scale Equivariance",
            "latex": "\\operatorname{Huber}_3(-x) = -\\operatorname{Huber}_3(x), \\qquad \\operatorname{Huber}_3(\\alpha x) = \\alpha\\,\\operatorname{Huber}_3(x) \\quad (\\forall \\alpha > 0, \\text{ away from } s = 10^{-3})",
            "explanation": "Preserves sign-antisymmetry of buy/sell queues and volatility scale invariance with zero learned hyperparameters."
          }
        ]
      },
      "algorithm_steps": [
        "Stack the 10 perception families' raw forecast arrays into tensor X [N, 10, 74] in float64.",
        "Compute coordinate-wise median mu^(0) = median(X, axis=1) and robust scale s = max(1.4826 * median(|X - mu^(0)|, axis=1), 1e-3).",
        "Run exactly K = 3 vectorized IRLS iterations: u = |X - mu| / s, w = min(1.0, 1.345 / max(u, 1e-12)), mu = sum(w * X) / sum(w), and cast mu^(3) to float32.",
        "On 2023-01-30, compute Huber-blended 6-block OOB forecasts to fit the frozen leverage slope and 25-bin prior MOC table.",
        "Feed Huber-blended live scores through Tier XL's causal BookClock MOC and 5-copy paper FTL supervisor.",
        "Compare single-shot L26 paired bootstrap and White Reality Check against pre-registered Tier XL gates; on statistical tie (p = 1.0000), execute Honest Exit and retain Tier XL."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef blend_huber_irls_3step(\n    family_stack: np.ndarray,\n    delta: float = 1.345,\n    mad_scale: float = 1.4826,\n    eps_scale: float = 1e-3,\n    n_iter: int = 3,\n) -> np.ndarray:\n    \"\"\"Row-wise 3-step IRLS Huber M-estimator over [N, 10, C] in float64 -> float32.\"\"\"\n    x = np.asarray(family_stack, dtype=np.float64)  # [N, M=10, C]\n    mu = np.median(x, axis=1, keepdims=True)        # [N, 1, C]\n    mad = np.median(np.abs(x - mu), axis=1, keepdims=True)\n    scale = np.maximum(mad_scale * mad, eps_scale)  # [N, 1, C]\n\n    for _ in range(n_iter):\n        u = np.abs(x - mu) / scale\n        weights = np.minimum(1.0, delta / np.maximum(u, 1e-12))\n        w_sum = np.sum(weights, axis=1, keepdims=True)\n        mu = np.sum(weights * x, axis=1, keepdims=True) / np.maximum(w_sum, 1e-12)\n\n    return np.squeeze(mu, axis=1).astype(np.float32)",
      "pros": [
        "Provably bounds single-family `±17,000 bp` holiday outliers with zero fitted parameters (`delta = 1.345`), lifting `HF2` (`+6.5923` vs `+5.8857 BTC`), `3 s Sum4` (`+20.5758` vs `+20.2434 BTC`), and cutting losing days to `8/26`.",
        "Vectorized 3-step `float64` operator adds `< 0.04 ms/event` and preserves exact buy/sell odd symmetry.",
        "Gold-standard research governance: 169 variants screened pre-cutoff, protocol locked before reading L26, 220,452 fills checked by a zero-import auditor (`0` violations), and Honest Exit respected."
      ],
      "cons": [
        "Statistically tied with `Tier XL` on primary `L26 1 s Sum4` (`+21.6272` vs `+21.6724 BTC`, diff `-0.0453 [-2.80 .. +2.50]`, White RC `p = 1.0000`) because `MOC`'s 25-bin quantile table already clamps extreme blend spikes downstream!",
        "Downweights `tree_lin` whenever `tree_lin` is the lone dissenting bounded voice against 9 correlated smooth neural/PDE models (`9 vs 1` looks like an 'outlier' to row-wise MAD!).",
        "Combined with `H1a` pacer (`Cap25 Base = +1.6740 BTC`), trailed `XL` under the 25% participation cap."
      ],
      "conclusion": "`V43-A` teaches two enduring engineering lessons at once. Mathematically, check whether a proposed robust upstream filter duplicates an existing downstream saturation (`MOC` quantile clamping) —and beware that row-wise outlier rejection across 9 correlated models + 1 diverse tree model can accidentally silence the lone diverse tree! Scientifically, when a pre-registered trial ends in `p = 1.0000` (`-0.05 BTC`), keeping the simpler incumbent *is* a successful research outcome.",
      "student_qa": [
        {
          "question": "Wait—why can a Huber M-estimator accidentally hurt diversity when 9 models are smooth neural/PDEs and 1 model is a decision tree?",
          "answer": "What a sharp insight! Coordinate-wise median and MAD treat the 10 models as exchangeable i.i.d. sensors. Because the 9 smooth families are ~0.95 correlated with each other while `tree_lin` is structurally distinct, whenever all 9 smooth models extrapolate to `+4 bp` and `tree_lin` says `+1 bp`, MAD around the 9-model cluster is tiny—so IRLS labels `tree_lin` an 'outlier' and slashes its weight! Equal 1/10 averaging protected the lone dissenter."
        },
        {
          "question": "Why did `V43-A` barely change 1-second Sum4 (`-0.05 BTC`) if it successfully clamped `±17,000 bp` spikes?",
          "answer": "Because in `Tier XL`, even if `Equal10` outputs `+1,700 bp` on a holiday glitch, that number immediately enters `MOC`, which clamps every input above the 25th quantile knot `c_25` (around `+5 bp`) to `mu_hat_25`! And once target position hits the `±$1,000,000` cap, `+5 bp` and `+1,700 bp` produce the exact same order. Only intermediate spikes near bin boundaries differed."
        },
        {
          "question": "Why wasn't `V43-A` promoted on the strength of being #1 on 3-second liquidity memory (`+20.58` vs `+20.24 BTC`) and having fewer losing days (`8/26` vs `10/26`)?",
          "answer": "Because the pre-registered primary metric before opening L26 was `1 s Sum4` + `Cap25` non-degradation! Switching to secondary metrics (`3 s` or losing-day count) *after* seeing the primary tie is classic post-hoc goalpost moving (`garden of forking paths`), which invalidates p-values."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "v43p",
      "card_number": 45,
      "part_number": 3,
      "title": "V43-P (XL + H1a Pacer) — Dual-Price Participation Pacer & Integral Lag Lesson",
      "readme_name": "V43-P (XL + H1a Pacer, Honest Exit)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": true,
      "role_badge": "Honest Exit Control",
      "training_scope": "Fitted on 2023-01-30 alone; wraps frozen Tier XL in cap-gated DualPriceParticipationPacer (1-day task-eligible, Honest Exit -> kept XL)",
      "compute_profile": "42 MB bundle · 2.17 ms uncapped (short-circuit bypass) / 2.20 ms capped · Exact int64 60 s rolling USD volume queues",
      "source_files": [
        "experiments/deep_research_v43/src/v43_pacer.py",
        "src/trading_olivie/controllers/participation.py",
        "src/trading_olivie/autonomy/tiers.py",
        "experiments/deep_research_v43/README.md"
      ],
      "benchmark_highlight": "v43 cap-aware controller candidate (fitted on 2023-01-30 alone; Honest Exit). Read once on L26: Uncapped 1 s Sum4 = +21.6724 BTC (exact 0.000000 BTC max diff vs XL across all 27 days!). Under 25% market-volume cap: Cap25 Base = +1.4933 BTC vs +2.7112 BTC for XL (-1.2179 BTC, sign-flip p = 0.0312) -> rejected via Honest Exit!",
      "diagram_svg": "./static/book_cards/v43p.svg",
      "mini_icon_svg": "./static/method_icons/v43p.svg",
      "diagram_title": "Card 45 Architecture: V43-P Cap-Gated Dual-Price Participation Pacer + Honest Exit",
      "diagram_desc": "Exact integer 60-second rolling volume tracker and integral dual-price hurdle pacer H1a wrapped around Autodrive Tier XL, demonstrating bit-identical uncapped bypass and Cap25 burst over-throttling.",
      "plain_english_summary": "`V43-P` tackled a concrete optimal-control problem: `Autodrive Tier XL` trades aggressively enough to consume `56.3%` of market volume when uncapped, so when the replay harness enforces a hard `25%` rolling 60-second market-volume cap (`Cap25`), `XL` hits the hard wall abruptly and drops from `+10.29` to `+2.71 BTC` in Base. Textbook stochastic control suggests replacing abrupt wall-slamming with a **Lagrange shadow-price pacer (`H1a`, `DualPriceParticipationPacer`)** that tracks our rolling 60-second market share `rho_hat(t)` using exact 64-bit integer dollar queues and smoothly raises an entry hurdle `lambda_t in [0, 4.0 bp]` (`eta = 0.08 bp/s`) whenever `rho_hat(t)` exceeds `0.80 * r_max = 20%`, saving quota for higher-edge signals while never blocking risk-reducing closes or end-of-day flattening (`needs_trades = False` short-circuits to exact `0.000000 BTC` identity with `XL` when uncapped).\n\nOn `L26`, the uncapped engineering worked to perfection (`0.000000 BTC` discrepancy across all 27 days)—yet **`Cap25 Base` fell significantly from `+2.7112` to `+1.4933 BTC` (`-1.22 BTC`, `p = 0.0312`)!** Post-mortem diagnosis uncovered a profound microstructure control flaw: profitable opportunities do *not* arrive as a steady Poisson stream! They arrive in brief, violent 5–20 second bursts. During a burst, integral state `lambda_t` wound up toward `+4.0 bp` and *lingered* high across subsequent burst waves, throttling the exact high-alpha breakout moments where `XL` earned its `Cap25` profits—while on quiet minutes `XL`'s natural average share (`17.9%`) was already below `20%`!",
      "real_world_analogy": "Imagine an adaptive ramp-metering traffic light designed to keep highway merge flow under 20% of main-lane traffic over rolling 60-second windows. If ambulances and high-priority express buses only arrive in sudden 15-second convoys while the ramp is empty the rest of the minute, an integral controller sees a convoy, panics, turns the ramp light red (`lambda_t -> 4 bp`), and holds back the second half of the ambulance convoy—even though the ramp was going to sit empty for the next 45 seconds anyway!",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Frozen Autodrive Tier XL Signal Spine",
          "role": "Produces the exact Equal10 + causal MOC + 5-copy paper FTL calibrated edge stream as Card 35."
        },
        {
          "step": 2,
          "block": "Uncapped Short-Circuit Bypass (max_participation_rate is None)",
          "role": "Sets needs_trades = False and skips all queue/lambda math when no participation cap is configured, enforcing 0.000000 BTC bit-for-bit parity with Tier XL."
        },
        {
          "step": 3,
          "block": "Exact int64 60 s Rolling Queues + Dual-Price Integrator (H1a)",
          "role": "Maintains drift-free Python int USD queues of 60 s market volume, settled fills, and in-flight pending orders; integrates lambda_t in [0, 4.0 bp] around target 0.80 * r_max and subtracts lambda_t only from inventory-increasing/reversing edges."
        },
        {
          "step": 4,
          "block": "Cap25 Replay Failure & Honest Exit",
          "role": "Cut Cap25 Base from +2.71 to +1.49 BTC (-1.22 BTC, p = 0.0312) due to integral windup across clustered alpha bursts -> rejected cleanly via Honest Exit."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "V_{\\text{mkt}}(t),\\, V_{\\text{our}}(t),\\, V_{\\text{pend}}(t) \\in \\mathbb{Z}_{\\ge 0}",
            "meaning": "Exact integer USD notional in [t - 60 s, t] for venue market trades, our causally settled fills, and our unacknowledged pending orders."
          },
          {
            "symbol": "V_{\\text{floor}} = \\$50{,}000",
            "meaning": "Denominator volume floor preventing division blowups during silent opening/overnight seconds."
          },
          {
            "symbol": "\\hat{\\rho}_t \\ge 0",
            "meaning": "Causal rolling 60-second participation estimate including in-flight pending orders."
          },
          {
            "symbol": "r^* = 0.80\\, r_{\\max} = 0.20",
            "meaning": "Target safety-margin participation ratio (80% of the 25% hard venue cap)."
          },
          {
            "symbol": "\\lambda_t \\in [0,\\, 4.0]\\text{ bp},\\; \\eta = 0.08\\text{ bp/s},\\; \\Delta t > 0",
            "meaning": "Dual shadow-price entry hurdle, projected subgradient integration rate, and elapsed seconds since previous event."
          },
          {
            "symbol": "q, q' \\in [-Q_{\\max}, +Q_{\\max}]",
            "meaning": "Current and candidate target USD contract inventory."
          }
        ],
        "equations": [
          {
            "label": "Causal Rolling 60-Second Participation Estimator",
            "latex": "\\hat{\\rho}_t = \\frac{V_{\\text{our}}(t) + V_{\\text{pend}}(t)}{\\max\\!\\big(V_{\\text{mkt}}(t),\\; V_{\\text{floor}}\\big)}",
            "explanation": "Adding exact integer deltas on push and subtracting exact integer deltas on 60 s expiry avoids floating-point drift across millions of order-book ticks."
          },
          {
            "label": "Projected Subgradient Dual-Price Update",
            "latex": "\\lambda_t = \\operatorname{clip}\\!\\Big(\\lambda_{t^-} + \\eta\\,\\Delta t\\,\\big(\\hat{\\rho}_t - 0.80\\, r_{\\max}\\big),\\; 0.0,\\; 4.0\\text{ bp}\\Big), \\qquad \\eta = 0.08\\text{ bp/s}",
            "explanation": "When 60 s share exceeds 20%, lambda_t ramps upward to ration participation; when share falls below 20%, lambda_t decays back toward zero."
          },
          {
            "label": "Asymmetric Entry-Only Shadow Hurdle",
            "latex": "e^{\\text{paced}}_t(q \\to q') = \\begin{cases} e_t - \\lambda_t, & |q'| > |q| \\;\\text{ or }\\; q \\cdot q' < 0 \\;\\; (\\text{entry / reversal}), \\\\ e_t, & |q'| \\le |q| \\;\\text{ and }\\; q \\cdot q' \\ge 0 \\;\\; (\\text{risk-reducing close}) \\end{cases}",
            "explanation": "Never impedes inventory reductions or the mandatory 23:50 UTC end-of-day flatten schedule; throttles only new risk-taking entries and sign reversals."
          }
        ]
      },
      "algorithm_steps": [
        "Check controller configuration: if max_participation_rate is None, bypass DualPriceParticipationPacer completely (0.000000 BTC uncapped identity with Tier XL).",
        "When max_participation_rate = 0.25 is active, initialize three FIFO deques of (timestamp_ns, integer_usd_cents) for market trades, causally settled fills, and pending orders, plus dual state lambda_t = 0.0 bp.",
        "At decision event t, evict entries older than t - 60 s by subtracting their exact integer USD amounts from running totals.",
        "Compute rho_hat_t = (V_our + V_pend) / max(V_mkt, $50,000) and update lambda_t = clip(lambda_prev + 0.08 * dt_s * (rho_hat_t - 0.20), 0.0, 4.0).",
        "Subtract lambda_t from Tier XL's calibrated entry/reversal edges while leaving inventory-closing edges unchanged.",
        "Audit on L26 Cap25 Base: observe -1.22 BTC degradation (p = 0.0312) from burst-clustering integral lag and reject promotion via Honest Exit."
      ],
      "reimplementation_pseudocode": "from collections import deque\n\nclass ExactIntDualPricePacer:\n    \"\"\"Drift-free int64 60s rolling participation tracker & H1a dual-price pacer.\"\"\"\n\n    def __init__(\n        self,\n        r_max: float | None = 0.25,\n        safety_frac: float = 0.80,\n        eta_bp_per_s: float = 0.08,\n        lambda_max_bp: float = 4.0,\n        floor_cents: int = 5_000_000,  # $50,000 in integer cents\n    ) -> None:\n        self.r_max = r_max\n        self.target_share = safety_frac * (r_max or 0.0)\n        self.eta = eta_bp_per_s\n        self.lambda_max = lambda_max_bp\n        self.floor_cents = floor_cents\n        self.mkt_q: deque[tuple[int, int]] = deque()\n        self.our_q: deque[tuple[int, int]] = deque()\n        self.mkt_sum = 0\n        self.our_sum = 0\n        self.lambda_bp = 0.0\n        self.last_ns: int | None = None\n\n    def step_entry_edge(self, now_ns: int, raw_entry_edge_bp: float, is_close: bool) -> float:\n        if self.r_max is None:\n            return raw_entry_edge_bp  # Exact short-circuit bypass when uncapped\n        cutoff_ns = now_ns - 60_000_000_000\n        while self.mkt_q and self.mkt_q[0][0] < cutoff_ns:\n            self.mkt_sum -= self.mkt_q.popleft()[1]\n        while self.our_q and self.our_q[0][0] < cutoff_ns:\n            self.our_sum -= self.our_q.popleft()[1]\n        if self.last_ns is not None and now_ns > self.last_ns:\n            dt_s = (now_ns - self.last_ns) * 1e-9\n            rho = self.our_sum / max(self.mkt_sum, self.floor_cents)\n            self.lambda_bp = min(\n                self.lambda_max, max(0.0, self.lambda_bp + self.eta * dt_s * (rho - self.target_share))\n            )\n        self.last_ns = now_ns\n        if is_close:\n            return raw_entry_edge_bp\n        # Sign-symmetric entry hurdle increase (+lambda_bp on both long and short entries)\n        sgn = 1.0 if raw_entry_edge_bp >= 0.0 else -1.0\n        return sgn * max(abs(raw_entry_edge_bp) - self.lambda_bp, 0.0)",
      "pros": [
        "Clean systems architecture: exact integer rolling deques prevent floating-point drift over millions of events, and `needs_trades = False` achieves bit-for-bit `0.000000 BTC` uncapped identity with `Tier XL`.",
        "Asymmetric safety invariant: never delays inventory-reducing exits or end-of-day flattening (`|q'| <= |q|` is never penalized).",
        "Revealed a fundamental empirical truth about volume-capped execution: alpha and volume co-cluster in bursty waves where slow integral shadow prices arrive out of phase!"
      ],
      "cons": [
        "Significantly degraded `Cap25 Base` on `L26` (`+1.4933` vs `+2.7112 BTC` for `XL`, `-1.2179 BTC`, `p = 0.0312`).",
        "Phase-lag mismatch: `lambda_t` integrates upward *during* an alpha burst and stays elevated for tens of seconds *after* the first fill, choking follow-on burst waves while idle quiet periods need zero throttling anyway.",
        "Tuned on two pre-cutoff days (`2023-01-29`, `2023-01-30`) whose burst spacing happened to forgive `eta = 0.08 bp/s`."
      ],
      "conclusion": "`V43-P` is a jewel of control-engineering pedagogy: an algorithm can be bug-free, drift-free, convex-duality-inspired, and bit-identical when uncapped—and *still* lose `-1.22 BTC` (`p = 0.031`) when stationary Poisson arrival assumptions collide with bursty real-world alpha! Notice that static structural selectivity (`Tier M`, Card 37, `+3.91 BTC` on `Cap25 Base`) beat reactive integral pacing (`+1.49 BTC`) by `+2.42 BTC` because `Tier M` filters low-conviction trades *instantaneously* with zero phase lag.",
      "student_qa": [
        {
          "question": "Why store rolling 60-second volumes as Python `int` cents instead of `float64` dollars?",
          "answer": "In a sliding window queue where you add `x_i` when an event enters and subtract `x_i` 60 seconds later across 500,000 events/day, `float64` rounding leaves tiny residual dust (`1e-10`) so an 'empty' queue can drift slightly away from exact `0` or differ across CPU instruction orders. Exact integers satisfy `(S + x) - x == S` associatively forever."
        },
        {
          "question": "Why does textbook Lagrange-multiplier pacing work for steady cloud-server rate limiting yet backfire on market bursts?",
          "answer": "Dual subgradient pacing assumes stationary (or slowly varying) arrival value distributions so the steady-state shadow price `lambda*` slices off the bottom `(rho - r_max)` fraction of low-value jobs. In order-book microstructure, high-edge events cluster inside 10-second news/sweep bursts: at `t = 0 s` of a burst `lambda_0 = 0` lets mediocre early ticks through, and by `t = 8 s` when the biggest price dislocation arrives, `lambda_t` has ramped to `+3 bp` and blocks the best trade!"
        },
        {
          "question": "What kind of volume-cap design *did* beat Tier XL on `Cap25 Base` if `V43-P` lost `-1.22 BTC`?",
          "answer": "Zero-lag *structural* selectivity! `Autodrive Tier M` (`+3.91 BTC` vs `+2.71 BTC XL`) and `shadow_lowcharge` (`+2.97 BTC`) filter out borderline trades *before* bursts start—based on model compression or instantaneous family disagreement—so 60-second participation quota is still fresh when genuine high-conviction breakouts hit."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "fam03q",
      "card_number": 46,
      "part_number": 3,
      "title": "Live Readout fam03q — Tempered Bayesian Last-Layer Filter & The Burst-Inventory Paradox",
      "readme_name": "Live Readout fam03q (Negative Control)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": true,
      "role_badge": "Scientific Negative Control",
      "training_scope": "Fitted on 2023-01-30 alone + causal BookClock 10 s Bayesian last-layer RLS updates (1-day task-eligible, v41 Negative Control)",
      "compute_profile": "42 MB Tier L base + D x D information-form Cholesky readout (D = 10..26) · ~2.12 ms/decision (CPU)",
      "source_files": [
        "src/trading_olivie/probabilistic/live.py",
        "src/trading_olivie/autonomy/clock.py",
        "experiments/live_readout/README.md"
      ],
      "benchmark_highlight": "v41 online last-layer adaptation negative control (fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +20.7623 BTC (Base +10.6265, 50 ms Delay +5.5271, Higher Fees +2.9109, Combined Stress +1.6977; HF2 = +4.6086 BTC), +0.3511 BTC vs Tier L (+20.4112 BTC, paired p = 0.52, level) and -0.9101 BTC below Tier XL (+21.6724 BTC). Untempered v1 scored +17.48 BTC before 4.1x overlap repair!",
      "diagram_svg": "./static/book_cards/fam03q.svg",
      "mini_icon_svg": "./static/method_icons/fam03q.svg",
      "diagram_title": "Card 46 Architecture: Live Readout fam03q Information-Form Bayesian Filter Negative Control",
      "diagram_desc": "Online information-form Bayesian linear readout updating every 10 seconds with 4.1x sandwich overlap tempering, showing why +16 percent open-loop row gains vanish inside full-position bursts.",
      "plain_english_summary": "`Live Readout fam03q` tests one of the most popular ideas in continual and reinforcement learning: **online Bayesian last-layer adaptation** (Recursive Least Squares / Kalman filtering on top of frozen features). Keep `Autodrive Tier L`'s frozen 10-family perception + causal `MOC` baseline `e_L(t)` intact, and attach a small `D`-dimensional linear residual head `x_t^T theta_t` over standardized family deviations / latent states that updates every 10 seconds from matured (`>= 31 s` BookClock) residual errors `r_i - e_L(i)`.\n\nBuilding `fam03q` uncovered **two unforgettable engineering traps**:\n1. **The Overlapping-Label Overconfidence Bug (`+17.48 -> +20.76 BTC`)**: During an active burst, `20–34` decision events fire within a single 30-second return window and share nearly the *same* 30-second price shock! Naive Recursive Least Squares treated all 30 rows as independent sensors, making its posterior covariance **3.4x–4.1x overconfident** and drifting on intraday noise (`+17.48 BTC`). Computing a 5-minute sandwich `overlap_factor` to temper observation noise `s_temp^2` fixed the drift and lifted score to `+20.7623 BTC`.\n2. **The Open-Loop vs Full-Inventory Burst Paradox**: Even after tempering, offline *all-rows* predictive skill jumped **+16%**, yet closed-loop trading profit barely budged (`+0.35 BTC` over `Tier L`, `p = 0.52`)! Why? Because `19–34` consecutive rows of a burst fire *after* the first row has already filled the controller's maximum `±$1,000,000` inventory! Only the **first entry row** of each burst can actually change a trade—and on first-entry rows, open-loop skill was **-6%**!",
      "real_world_analogy": "Imagine adding a smart wind-compensation trim tab (`x_t^T theta_t`) to a sailboat rudder (`Tier L`). First, if your anemometer samples the *same* 30-second gust 30 times per second and treats those 30 readings as 30 independent storms, the trim tab violently over-corrects (`untempered +17.48 BTC`). Second, even after you properly discount overlapping samples (`4.1x sandwich tempering`), suppose the trim tab only figures out the gust *halfway through the turn* when the rudder is already pushed against its hard mechanical stop (`±$1M` inventory cap)! Your dashboard log says '90% of timestamps had better wind predictions (+16% open-loop)', yet the boat's lap time barely changes (`+0.35 BTC`, `p = 0.52`) because the rudder couldn't turn any further anyway.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Tier L Baseline + Standardized Readout Features x_t",
          "role": "Computes Tier L's causal MOC forecast e_L(t) alongside standardized zero-mean family deviation / bottleneck features x_t in R^D."
        },
        {
          "step": 2,
          "block": "Information-Form Bayesian Filter + 4.1x Sandwich Tempering (live.py)",
          "role": "Maintains precision accumulator $A_t = \\lambda A_{t-1} + X_b^\\top W_{\\text{rob}} X_b$ and RHS $b_t$ on matured ($\\ge 31\\text{ s}$) 10 s batches, inflating noise variance by the 3.4x–4.1x 5-minute sandwich overlap factor + Mehra adaptive innovation scaling."
        },
        {
          "step": 3,
          "block": "Additive Residual Correction + Single Comfort-Band HJB Controller",
          "role": "Forms e_total(t) = e_L(t) + x_t^T theta_t and steps RationalHJBController (no-action comfort-band controller), earning +20.7623 BTC on L26 (+0.35 BTC over Tier L, p = 0.52 statistically indistinguishable)."
        },
        {
          "step": 4,
          "block": "Diagnostic Post-Mortem: Full-Inventory Burst Masking",
          "role": "Decomposes open-loop +16% row gain into in-burst locked-inventory rows (already at +- $1M cap) vs burst-initiating first-entry rows (-6%), explaining why closed-loop edge vanished."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "x_t \\in \\mathbb{R}^D,\\; \\hat{\\theta}_t \\in \\mathbb{R}^D,\\; \\Sigma_t \\in \\mathbb{R}^{D \\times D}",
            "meaning": "Standardized last-layer readout vector, posterior parameter mean, and posterior parameter covariance."
          },
          {
            "symbol": "\\tilde{r}_i = r_i - e_L(t_i),\\; W_{\\text{rob}}",
            "meaning": "Matured residual 30 s return (in bp, tau^mat_i <= t) and diagonal Huber observation weights."
          },
          {
            "symbol": "A_t \\in \\mathbb{R}^{D \\times D},\\; b_t \\in \\mathbb{R}^D,\\; \\lambda \\in (0, 1]",
            "meaning": "Information-matrix and cross-product accumulators with exponential forgetting factor lambda."
          },
          {
            "symbol": "P_0 = \\sigma_0^2 I_D",
            "meaning": "Prior parameter covariance shrinking readout weights theta_t back to 0 when intraday evidence is weak."
          },
          {
            "symbol": "\\kappa_{\\text{ov}} \\in [3.4,\\, 4.1],\\; s^2_{\\text{temp}} = \\kappa_{\\text{ov}}\\, \\hat{\\sigma}^2_{\\text{innov}}",
            "meaning": "5-minute sandwich variance inflation factor and tempered observation noise variance."
          },
          {
            "symbol": "q_{t^-},\\; \\Delta q_t,\\; Q_{\\max} = \\$1{,}000{,}000,\\; \\Pi_{[-Q_{\\max}, +Q_{\\max}]}",
            "meaning": "Pre-event inventory, position increment, dollar cap, and interval clipping projection."
          }
        ],
        "equations": [
          {
            "label": "Information-Form Forgotten Precision & RHS Update",
            "latex": "A_t = \\lambda A_{t-1} + X_b^\\top W_{\\text{rob}} X_b, \\qquad b_t = \\lambda b_{t-1} + X_b^\\top W_{\\text{rob}} \\tilde{r}_b",
            "explanation": "Every 10 seconds on BookClock, matured batch X_b (tau_mat <= t) updates the precision statistics with Huber-like robust observation weights W_rob and exponential forgetting lambda."
          },
          {
            "label": "Overlap-Tempered Posterior Mean & Covariance",
            "latex": "\\Sigma_t = \\left(P_0^{-1} + \\frac{A_t}{s^2_{\\text{temp}}}\\right)^{-1}, \\qquad \\hat{\\theta}_t = \\Sigma_t\\!\\left(\\frac{b_t}{s^2_{\\text{temp}}}\\right), \\qquad s^2_{\\text{temp}} = \\kappa_{\\text{ov}}\\, \\hat{\\sigma}^2_{\\text{innov}}",
            "explanation": "Dividing A_t and b_t by the 3.4x–4.1x overlap-inflated noise variance keeps theta_hat_t heavily regularized toward zero instead of treating 30 ticks in 1 second as 30 independent days."
          },
          {
            "label": "Closed-Loop Actionability Identity Under Position Cap",
            "latex": "\\Delta q_t = \\Pi_{[-Q_{\\max}, +Q_{\\max}]}\\!\\big(q^*(e_L(t) + x_t^\\top \\hat{\\theta}_t)\\big) - q_{t^-} = 0 \\quad \\text{whenever } |q_{t^-}| = Q_{\\max} \\text{ and } \\operatorname{sign}(e_t) = \\operatorname{sign}(q_{t^-})",
            "explanation": "Once the first tick of a directional burst pushes inventory $q_{t^-}$ to `+$1,000,000`, improving forecasts on the next 25 ticks in the same direction produces exact zero change in position $\\Delta q_t = 0$!"
          }
        ]
      },
      "algorithm_steps": [
        "On 2023-01-30, estimate feature standardization scales, prior parameter variance P_0, and the 5-minute sandwich overlap factor kappa_ov (~3.4x-4.1x) comparing naive vs cluster-robust gradient covariance.",
        "Initialize online state A_0 = 0, b_0 = 0, theta_0 = 0 on top of frozen Tier L perception and causal BookClock MOC.",
        "At each live event t, predict e_total(t) = e_L(t) + x_t^T theta_t and record (tau_mat, x_t, e_L(t)) in the maturity buffer.",
        "Every 10 seconds on BookClock, pop all matured rows ($\\tau^{\\text{mat}} \\le t$), compute residuals $\\tilde{r} = r_{\\text{realized}} - e_L$, apply robust observation weights $W_{\\text{rob}}$, and update $A_t = \\lambda A_{t-1} + X_b^\\top W_{\\text{rob}} X_b$ and $b_t$.",
        "Update Mehra innovation variance scale, multiply by $\\kappa_{\\text{ov}}$ to form $s^2_{\\text{temp}}$, solve $(P_0^{-1} + A_t / s^2_{\\text{temp}})\\theta_t = b_t / s^2_{\\text{temp}}$ via Cholesky factorization, and step `RationalHJBController`."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\nclass TemperedInformationRLSReadout:\n    \"\"\"Information-form Bayesian online linear readout with overlap variance tempering.\"\"\"\n\n    def __init__(\n        self,\n        dim: int,\n        prior_var: float = 0.05,\n        forget_lambda: float = 0.985,\n        base_noise_var: float = 64.0,\n        overlap_factor: float = 4.1,\n        huber_clip_bp: float = 25.0,\n    ) -> None:\n        self.dim = dim\n        self.p0_inv = np.eye(dim, dtype=np.float64) / prior_var\n        self.lam = forget_lambda\n        self.s2_temp = base_noise_var * overlap_factor\n        self.huber_clip = huber_clip_bp\n        self.a_mat = np.zeros((dim, dim), dtype=np.float64)\n        self.b_vec = np.zeros(dim, dtype=np.float64)\n        self.theta = np.zeros(dim, dtype=np.float64)\n\n    def update_matured_10s_batch(self, x_batch: np.ndarray, residual_bp: np.ndarray) -> np.ndarray:\n        x = np.asarray(x_batch, dtype=np.float64)\n        r = np.asarray(residual_bp, dtype=np.float64)\n        abs_r = np.maximum(np.abs(r), 1e-9)\n        w_rob = np.minimum(1.0, self.huber_clip / abs_r)\n        xw = x * w_rob[:, None]\n        self.a_mat = self.lam * self.a_mat + xw.T @ x\n        self.b_vec = self.lam * self.b_vec + xw.T @ r\n        post_prec = self.p0_inv + self.a_mat / self.s2_temp\n        self.theta = np.linalg.solve(post_prec, self.b_vec / self.s2_temp)\n        return self.theta\n\n    def predict_correction_bp(self, x_row: np.ndarray) -> float:\n        return float(np.dot(x_row, self.theta))",
      "pros": [
        "Cleanly repaired the overlapping-horizon RLS blowup: sandwich overlap tempering (`3.4x–4.1x`) rescued L26 score from `+17.48 BTC` (untempered v1) to `+20.7623 BTC` (`+3.28 BTC` bug fix!).",
        "Mathematically exact information-form Cholesky updates (`O(D^3)` every 10 s for `D <= 26`) with strict BookClock causality.",
        "Delivered one of the sharpest methodological insights in the entire repository: **never evaluate trading models purely on unweighted open-loop row metrics when inventory caps make in-burst rows non-actionable!**"
      ],
      "cons": [
        "Closed-loop L26 lift over `Tier L` is `+0.3511 BTC` (`p = 0.52`, noise) and still trails `Tier XL`'s 5-copy paper FTL supervisor by `-0.9101 BTC` (`+20.76` vs `+21.67 BTC`).",
        "Adapts *reactive* linear feature slopes *after* a 31-second maturity delay, missing the *first entry row* of new regime bursts (`-6%` first-entry open-loop skill).",
        "Expanding readout dimension from 10 family deviations to +16 hidden neural units lowered score further as intraday signal-to-noise per parameter shrank."
      ],
      "conclusion": "`Live Readout fam03q` is a Negative Control every ML engineer building sequential decision systems should study. First, whenever prediction horizons (`30 s`) exceed event spacing (`< 1 s`), naive Bayesian/Kalman updates are severely overconfident without sandwich overlap tempering. Second, even a properly tempered online regressor that boosts per-row R^2 by `+16%` can add `~0` real controller value if those improved rows occur *after* inventory is already maxed out!",
      "student_qa": [
        {
          "question": "Why does overlapping 30-second horizons inflate RLS confidence by ~4.1x instead of 30x?",
          "answer": "Decision events do not arrive on a dense uniform 1-second grid all day—many quiet periods have sparse events separated by > 10 seconds, while active bursts pack 20–34 events into 30 seconds, and feature vectors `x_t` also rotate sign inside bursts. Computing the ratio `tr((X^T X)^-1 V_sandwich) / tr((X^T X)^-1 sigma^2)` with a 5-minute Bartlett/Newey–West lag kernel measures the exact effective sample inflation (`3.4x–4.1x`)."
        },
        {
          "question": "How could open-loop skill be +16% on all rows and -6% on first-entry rows of bursts at the same time?",
          "answer": "Suppose a 3-minute directional trend starts at `t = 0`. At `t = 0` (the first-entry row!), `theta_t` still reflects the *previous* regime from 5 minutes ago, so its correction slightly hurts (`-6%`). By `t = 40 s`, the early ticks of the trend have matured (`>= 31 s`), `theta_t` aligns with the ongoing trend, and the remaining 150 rows inside that trend score `+20%` open-loop—except your position already hit `+$1,000,000` back at `t = 0.5 s`!"
        },
        {
          "question": "Why did Tier XL's 5-copy paper FTL supervisor (+1.26 BTC over L) succeed where `fam03q` (+0.35 BTC over L) stalled?",
          "answer": "Instead of trying to rotate a 10–26 dimensional linear hyperplane on noisy 30-second residuals, Tier XL's 5-copy supervisor adapts a **1-dimensional scalar caution threshold** `delta in {0 .. 1.0 bp}` scored directly on *closed-loop settled paper BTC equity*—which automatically weights first-entry decisions by their true inventory-constrained impact!"
        }
      ],
      "is_top10": false
    },
    {
      "slug": "probnet",
      "card_number": 47,
      "part_number": 3,
      "title": "ProbNet M (mix:M@mu) — Distributional Neural Stacker & Single-Day Tail-Rank Scrambling",
      "readme_name": "ProbNet M (mix:M@mu, Negative Control)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": true,
      "role_badge": "Scientific Negative Control",
      "training_scope": "Fitted on 2023-01-30 alone via 6-block 450 s cross-fit multi-head distributional loss (1-day task-eligible, v41 Negative Control)",
      "compute_profile": "2 x 32 SiLU MLP + linear skip (3,720 params/fold) · 3 heads (beta-NLL, 5 softplus quantiles, 4-cost BCE/wBCE)",
      "source_files": [
        "src/trading_olivie/probabilistic/network.py",
        "src/trading_olivie/probabilistic/fit.py",
        "src/trading_olivie/probabilistic/scores.py",
        "experiments/probabilistic_gate/README.md"
      ],
      "benchmark_highlight": "v41 multi-head distributional neural stacker negative control (fitted on 2023-01-30 alone). Read once on L26: ProbNet M (`mix:M@mu`) 1 s Sum4 = +9.4452 BTC (Base +4.1280, 50 ms Delay +2.2623, Higher Fees +1.6683, Combined Stress +1.3866; HF2 = +3.0549 BTC; 29.3% share) vs +20.4112 BTC for Tier L (-10.97 BTC!). Larger ProbNet L and XL heads collapsed further to -5.29 and -0.65 BTC!",
      "diagram_svg": "./static/book_cards/probnet.svg",
      "mini_icon_svg": "./static/method_icons/probnet.svg",
      "diagram_title": "Card 47 Architecture: ProbNet M Multi-Head Distributional Decision Network Negative Control",
      "diagram_desc": "Two-layer 32-unit SiLU MLP with linear skip and three distributional heads (beta-NLL mean/scale, 5 non-crossing softplus quantiles, 4-cost BCE/wBCE logits), showing why single-day neural stacking degrades top-tail ranking.",
      "plain_english_summary": "`ProbNet M` (`mix:M@mu`) looks on paper like a dream modern deep-learning architecture (`src/trading_olivie/probabilistic/network.py`): instead of averaging the 10 perception families by `1/10` and predicting only a point mean, why not stack a compact `2 x 32` SiLU residual neural network (with direct linear skip connection, zero-initialized output layer so epoch 0 starts cleanly, and day base-rate logit initialization) trained jointly with **three rich distributional heads**?\n- **Head 1 (`mu, log_sigma`)**: heteroscedastic Gaussian `beta`-NLL (`beta = 0.5`, Seitzer et al.) so noisy high-variance ticks don't hijack mean gradients;\n- **Head 2 (`q_0.10 .. q_0.90`)**: 5 **strictly non-crossing quantiles** parameterized via cumulative `softplus` positive increments;\n- **Head 3 (`logits_c`)**: calibrated exceedance probabilities `P(r > c)` at four fee hurdles (`0, 1.15, 2.40, 3.65 bp`) trained with binary cross-entropy (BCE) + stake-weighted wBCE.\n\nOffline probability diagnostics looked textbook-good: Brier skill reached `+0.040` with a tiny `0.049` calibration gap! Then `L26` replay ran—and **`ProbNet M` collapsed from `+20.41 BTC` (`Tier L`) down to `+9.4452 BTC`**, while wider `ProbNet L` (`-5.29 BTC`) and `ProbNet XL` (`-0.65 BTC`) turned **net negative**! Post-mortem diagnostics pinpointed the exact culprit: (1) on one day of data (`~3,000` independent 30 s clusters), the **top 5% upper tail** contains only **~150 independent events**, so a `3,720`-parameter nonlinear combiner memorizes accidental day-one family interactions; and (2) `±8` MAD input winsorization squashed genuine extreme signals together, scrambling **top-5% tail ordering** (`+1.99 bp` realized return in ProbNet's top 5% vs `+2.26 bp` for simple `Equal10` on 19 of 26 days)!",
      "real_world_analogy": "Imagine training a sophisticated neural weather meta-model on **one single Tuesday's** barometer readings from 10 weather stations—predicting average rain, 5 rain percentiles, and flood alerts all at once, while clipping any barometer spike above 8 standard deviations. Across the 95% of hours that were drizzle or clouds, its probability calibration score (Brier skill) looks great! During the 5% of hours over the next two years when a real hurricane hits, however, clipping the barometers + memorizing Tuesday's one afternoon squall scrambles which storm is Category 1 vs Category 4—and bigger neural networks memorize Tuesday's squall even harder (`ProbNet L: -5.29 BTC`).",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "MAD-Standardized & [-8, +8] Clipped 10-Family Inputs",
          "role": "Centers each family forecast by fit-day median/MAD and clips z in [-8, +8] across 6 450 s-purged cross-fitting folds—inadvertently compressing genuine >8-MAD breakout signals."
        },
        {
          "step": 2,
          "block": "2 x 32 SiLU MLP Trunk + Linear Skip + Zero-Init Out",
          "role": "Maps 10 correlated family inputs through 3,720 parameters per fold (and wider trunks in ProbNet L/XL), initialized to linear/base-rate behavior before gradient steps bend the tail."
        },
        {
          "step": 3,
          "block": "Joint 3-Head Distributional Loss (beta-NLL + Quantiles + 4-Cost BCE)",
          "role": "Optimizes heteroscedastic beta-NLL (beta=0.5), 5 non-crossing pinball quantiles, and exceedance probabilities at (0, 1.15, 2.40, 3.65) bp simultaneously."
        },
        {
          "step": 4,
          "block": "Top-5% Tail-Rank Collapse on L26 (+9.45 vs +20.41 BTC)",
          "role": "Good global Brier calibration masked a -0.27 bp degradation in top-5% realized return (+1.99 vs +2.26 bp on 19/26 days) inside RationalHJBController (no-action comfort-band control), slashing Base from +10.54 to +4.13 BTC."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\tilde{z}_t = \\operatorname{clip}\\!\\left(\\frac{f_t - \\text{med}}{1.4826\\,\\text{MAD}},\\, -8,\\, +8\\right) \\in \\mathbb{R}^{10}",
            "meaning": "Robustly scaled and winsorized 10-family input vector."
          },
          {
            "symbol": "(\\hat{\\mu}_t, \\hat{\\sigma}_t),\\; \\beta = 0.5",
            "meaning": "Predicted conditional return mean, heteroscedastic standard deviation, and Seitzer beta-NLL exponent."
          },
          {
            "symbol": "\\alpha_0 \\in \\mathbb{R},\\; \\Delta_2,\\dots,\\Delta_5 \\in \\mathbb{R},\\; \\hat{q}_{\\tau_k}(t)",
            "meaning": "Lowest quantile anchor, unconstrained step logits mapped via softplus, and resulting non-crossing quantiles at tau in {0.10..0.90}."
          },
          {
            "symbol": "\\hat{p}_{c}(t) = \\sigma(\\text{logit}_c(t)),\\; c \\in \\{0, 1.15, 2.40, 3.65\\}\\text{ bp}",
            "meaning": "Predicted probability that 30-second return exceeds friction threshold c."
          },
          {
            "symbol": "N_{\\text{indep, 0.05-tail}} \\approx 144,\\; P_{\\text{ProbNet M}} = 3{,}720",
            "meaning": "Effective non-overlapping 30 s tail sample count on one 24 h day versus ProbNet M fold parameter count."
          }
        ],
        "equations": [
          {
            "label": "Heteroscedastic beta-Gaussian Negative Log-Likelihood (Head 1)",
            "latex": "\\mathcal{L}_{\\beta\\text{-NLL}}(\\hat{\\mu}, \\hat{\\sigma}^2; r) = \\operatorname{stop\\_grad}\\!\\big(\\hat{\\sigma}^{2\\beta}\\big)\\!\\left(\\frac{(r - \\hat{\\mu})^2}{2\\hat{\\sigma}^2} + \\frac{1}{2}\\ln \\hat{\\sigma}^2\\right), \\qquad \\beta = 0.5",
            "explanation": "Multiplying standard Gaussian NLL by detached sigma^(2*0.5) = sigma gives residual gradient -(r - mu) / sigma (Huber/L1-like scaling) instead of -(r - mu) / sigma^2."
          },
          {
            "label": "Strictly Non-Crossing Softplus Quantile Head (Head 2)",
            "latex": "\\hat{q}_{\\tau_1} = \\alpha_0, \\qquad \\hat{q}_{\\tau_k} = \\alpha_0 + \\sum_{j=2}^{k} \\operatorname{softplus}(\\Delta_j), \\qquad \\mathcal{L}_{\\text{pin}} = \\sum_{k=1}^{5} \\max\\!\\big(\\tau_k(r - \\hat{q}_{\\tau_k}),\\, (\\tau_k - 1)(r - \\hat{q}_{\\tau_k})\\big)",
            "explanation": "Because softplus(Delta_j) > 0 strictly, q_0.10 < q_0.25 < q_0.50 < q_0.75 < q_0.90 holds by algebraic construction for every possible input."
          },
          {
            "label": "Effective Tail Sample Scarcity vs Parameter Count",
            "latex": "N_{\\text{indep, 0.05-tail}} \\approx 0.05 \\times \\frac{86{,}400\\text{ s}}{30\\text{ s}} \\approx 144 \\ll P_{\\text{ProbNet M}} = 3{,}720",
            "explanation": "Trading against fees depends almost exclusively on ordering the top 5% of signals—where a single 24-hour day contains only ~144 non-overlapping 30 s outcomes to constrain thousands of nonlinear MLP weights!"
          }
        ]
      },
      "algorithm_steps": [
        "Collect 6-block 450 s-purged out-of-block predictions of the 10 perception families on 2023-01-30.",
        "Fit per-fold median/MAD scalers and clip standardized inputs to [-8, +8].",
        "Construct ProbNet M (`2 x 32` SiLU MLP + direct linear skip, zero-initialized final layer, empirical base-rate bias on exceedance heads).",
        "Train across 6 purged folds minimizing $\\mathcal{L}_{\\text{total}} = \\mathcal{L}_{\\beta\\text{-NLL}} + \\mathcal{L}_{\\text{pinball}} + \\mathcal{L}_{\\text{BCE}} + \\mathcal{L}_{\\text{stake-wBCE}}$.",
        "Extract predicted mean head `mu` (`mix:M@mu`), apply causal MOC + HJB on L26, and compare top-5% tail rank and PnL against uniform 1/10 `Tier L` (`+9.45` vs `+20.41 BTC` -> classify as Negative Control)."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef softplus(x: np.ndarray) -> np.ndarray:\n    return np.log1p(np.exp(-np.abs(x))) + np.maximum(x, 0.0)\n\ndef silu(x: np.ndarray) -> np.ndarray:\n    return x / (1.0 + np.exp(-np.clip(x, -40.0, 40.0)))\n\ndef probnet_m_forward(\n    f_10: np.ndarray,\n    med: np.ndarray,\n    mad: np.ndarray,\n    w1: np.ndarray,\n    b1: np.ndarray,\n    w2: np.ndarray,\n    b2: np.ndarray,\n    w_skip: np.ndarray,\n    w_heads: np.ndarray,\n    b_heads: np.ndarray,\n) -> dict[str, np.ndarray]:\n    \"\"\"Forward pass of ProbNet M: [-8, +8] MAD clip + 2x32 SiLU + 3 distributional heads.\"\"\"\n    z = np.clip((f_10 - med) / np.maximum(1.4826 * mad, 1e-6), -8.0, 8.0)\n    h1 = silu(z @ w1 + b1)           # [N, 32]\n    h2 = silu(h1 @ w2 + b2)          # [N, 32]\n    out = h2 @ w_heads + (z @ w_skip) + b_heads  # [N, 2 + 5 + 4 = 11]\n\n    mu = out[:, 0]\n    sigma = softplus(out[:, 1]) + 1e-3\n    # 5 non-crossing quantiles via cumulative positive softplus steps\n    q_base = out[:, 2:3]\n    q_steps = np.cumsum(softplus(out[:, 3:7]), axis=1)\n    quantiles = np.concatenate([q_base, q_base + q_steps], axis=1)\n    exceed_probs = 1.0 / (1.0 + np.exp(-np.clip(out[:, 7:11], -40.0, 40.0)))\n    return {\"mu\": mu, \"sigma\": sigma, \"quantiles\": quantiles, \"p_exceed\": exceed_probs}",
      "pros": [
        "Clean, bug-free distributional deep-learning implementation: non-crossing `softplus` quantile increments, Seitzer `beta = 0.5` heteroscedastic NLL, and zero-initialized residual skip.",
        "Achieved genuinely positive global probability calibration (`Brier skill = +0.040`, calibration gap `0.049`) across the bulk 90% of the return distribution.",
        "Provides a crystal-clear monotonic capacity-overfit curve on 1 day of data: `Equal 1/10 (+20.41 BTC)` > `ProbNet M (+9.45 BTC)` > `ProbNet XL (-0.65 BTC)` > `ProbNet L (-5.29 BTC)`!"
      ],
      "cons": [
        "Lost **-10.97 BTC** relative to uniform `Tier L` (`+9.4452` vs `+20.4112 BTC`), slashing Base from `+10.5373` down to `+4.1280 BTC` (`-6.41 BTC`) and cutting active volume share to `29.3%`.",
        "`±8` MAD input winsorization crushed extreme continuous-family breakout magnitudes into the boundary, blinding the network to the difference between `8-sigma` and `15-sigma` dislocations.",
        "Scrambled top-5% tail ordering (`+1.99 bp` vs `+2.26 bp` for `Equal10` on 19 of 26 days), proving that **average Brier skill across all rows does not measure extreme-tail ranking quality!**"
      ],
      "conclusion": "`ProbNet M` is a cautionary masterpiece for deep-learning practitioners: sophisticated multi-head distributional losses (`beta`-NLL + non-crossing quantiles + multi-threshold BCE) cannot create degrees of freedom that do not exist in one 24-hour training day (`~144` independent top-5% clusters). When stacking 10 correlated experts fitted on a single day, `0`-parameter `1/10` averaging + `25`-bin monotone calibration beats a `3,720`-parameter distributional neural stacker by `+10.97 BTC`.",
      "student_qa": [
        {
          "question": "How can a model have positive Brier skill (+0.040) and tiny calibration error (0.049), yet lose more than half of Tier L's profit?",
          "answer": "Brier score averages `(p_t - y_t)^2` uniformly across *every* timestamp! Roughly 85–90% of timestamps sit comfortably inside the controller's no-action deadzone where small probability improvements never trigger a trade anyway. Trading PnL is governed almost entirely by ordering accuracy inside the **top 5% upper/lower tails**—where `ProbNet` degraded mean realized return from `+2.26 bp` to `+1.99 bp` (`-0.27 bp` per trade across thousands of fills!)."
        },
        {
          "question": "Why did clipping standardized family inputs to `[-8, +8]` MAD hurt so badly?",
          "answer": "Order-book return distributions are heavy-tailed (`kurtosis >> 3`): during silent hours MAD is tiny, so genuine institutional sweep events routinely reach `12–25` MADs! Hard-clipping inputs at `±8` MAD made a `9-MAD` marginal flicker and a `22-MAD` genuine breakout look *identical* to `ProbNet` before the network even ran Layer 1."
        },
        {
          "question": "Why did `tstuXL` (`+22.70 BTC`, 357k params, Card 40) succeed with a neural network on 1 day when `ProbNet M` (`+9.45 BTC`, 3.7k params) overfit?",
          "answer": "Look at *what* each network regressed onto! `tstuXL` regressed `core95` features onto `Equal10`'s **noiseless smooth teacher surface** (`R^2 ~ 0.96`, zero random market shock!), with degree-1 homogeneity (`||x||_rms` scaling, zero input clipping!). `ProbNet M` regressed 10 nearly collinear `0.95`-correlated family outputs directly onto **raw noisy 30-second market returns** (`R^2 ~ 0.01`)! Regressing collinear features onto 99% noise is an ill-conditioned inverse problem even for 3,720 parameters."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "probgate",
      "card_number": 48,
      "part_number": 3,
      "title": "84% Prob Gate on L (ref~g1) — 1-Sigma Lower-Confidence Abstention & Over-Pruning",
      "readme_name": "84% Prob Gate on L (ref~g1, Negative Control)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": true,
      "role_badge": "Scientific Negative Control",
      "training_scope": "Fitted on 2023-01-30 alone (30 s cluster variance + 6-segment drift prior) + causal in-day BinBelief updates (1-day task-eligible, v41 Negative Control)",
      "compute_profile": "42 MB Tier L base + 25-bin cluster/drift standard-error table · 2.08 ms/decision (CPU)",
      "source_files": [
        "src/trading_olivie/probabilistic/guard.py",
        "src/trading_olivie/selection/monotone.py",
        "experiments/probabilistic_gate/README.md",
        "experiments/probabilistic_gate/RESULTS.md"
      ],
      "benchmark_highlight": "v41 conservative lower-confidence-bound abstention negative control (fitted on 2023-01-30 alone). Read once on L26: 1 s Sum4 = +13.8909 BTC (Base +6.4377, 50 ms Delay +3.0619, Higher Fees +2.1781, Combined Stress +2.2133 [+0.71 over L!]; share halved 53.8% -> 26.7%), losing -6.5203 BTC vs Tier L (+20.4112 BTC, 90% CI [-12.4 .. -1.0] BTC)!",
      "diagram_svg": "./static/book_cards/probgate.svg",
      "mini_icon_svg": "./static/method_icons/probgate.svg",
      "diagram_title": "Card 48 Architecture: 84 Percent Probability Gate on Tier L Negative Control",
      "diagram_desc": "Cluster-aware posterior bin belief and 6-segment intraday drift estimator computing p_worth = Phi((mu_k - c) / se_k) >= 0.84 (1-sigma LCB), showing why conservative abstention starves positive-EV Base trades.",
      "plain_english_summary": "Ask almost any engineer how to make an AI agent safer and they will suggest: *'Only act when the model is at least 84% confident that the expected reward beats the cost!'* Card 48 (`84% Prob Gate on L`, `ref~g1` in `src/trading_olivie/probabilistic/guard.py`) implements that exact idea with impeccable statistical care—and proves why it **destroys -6.52 BTC of total value** (`+20.41 -> +13.89 BTC`)!\n\nFor each of `MOC`'s 25 calibration bins, `BinBelief` computes a rigorous posterior standard error `SE_k(t)` combining **30-second non-overlapping cluster variance** `sigma_k^2 / (a_k + n_k)` with an empirical **6-segment intraday regime-drift term** `(d_k * a_k / (a_k + n_k))^2` that starts cautious at 00:00 UTC and shrinks as today's matured clusters `n_k` accumulate. It then computes the posterior probability that bin `k`'s true mean edge exceeds scenario cost `c`: `p_worth = Phi((mu_hat_k - c) / SE_k)`, and abstains unless `p_worth >= 0.8413`. Notice the exact Gaussian identity: `Phi^-1(0.8413) = 1.0`, so an '84% probability gate' is identical to a **1-sigma Lower Confidence Bound (`mu_hat_k - 1.0 * SE_k >= c`)**!\n\nWhat happened on `L26`? In **Combined Stress** (where `Tier L` slightly over-traded high fees), the 1-sigma buffer actually *helped* by **+0.71 BTC** (`+1.50 -> +2.21 BTC`) and shrank losing-day drawdowns (`-7.01 -> -5.26 BTC`). In **low-fee Base**, however, a risk-neutral repeat player with strictly bounded `±$1M` inventory maximizes long-run sum of rewards by acting whenever **expected net edge > 0 (`p_worth > 50%`, `z = 0`)**! Demanding `84%` confidence vetoed half of all volume (`53.8% -> 26.7%`), throwing away **+4.10 BTC** of positive-expectation Base trades!",
      "real_world_analogy": "Suppose you are invited to flip a slightly favorable coin up to 10,000 times for $1 stakes, where each flip pays +$1.04 on heads and -$1.00 on tails, and after 50 warmup flips your estimate of the expected profit per flip is `+$0.02 ± $0.03` (`p_worth = Phi(0.67) = 75%`). An '84% confidence gate' refuses to play all afternoon because `75% < 84%`! If you were betting your *entire life savings on a single irreversible bridge crossing*, demanding 84% or 99% confidence makes total sense; when making thousands of tiny, bounded, independent repeated decisions, demanding 1-sigma certainty starves positive expected value.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Tier L Equal10 Score + 25-Bin Digitization",
          "role": "Maps each incoming Equal10 touch score into its corresponding quantile bin k in {1..25} and queries the causal in-day PAVA posterior mean mu_hat_k(t)."
        },
        {
          "step": 2,
          "block": "Cluster + 6-Segment Drift Uncertainty SE_k(t) (guard.py)",
          "role": "Computes bin posterior standard error from 30 s cluster dispersion sigma_k^2 / (a_k + n_k) plus prior-weighted 6-segment fit-day drift (d_k * a_k / (a_k + n_k))^2."
        },
        {
          "step": 3,
          "block": "84.13% Worth-Taking Gate (mu_hat_k - 1.0 * SE_k >= c)",
          "role": "Evaluates p_worth = Phi((mu_hat_k - c_scen) / SE_k); zeroes out the signal unless p_worth >= 0.8413 (1-sigma lower confidence bound)."
        },
        {
          "step": 4,
          "block": "Asymmetric Scenario Outcome (+0.71 Comb vs -4.10 Base)",
          "role": "Helped Combined Stress (+2.21 vs +1.50 BTC) while starving Base (+6.44 vs +10.54 BTC), cutting L26 Sum4 by -6.52 BTC (90% CI [-12.4 .. -1.0] BTC)."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\hat{\\mu}_k(t) \\in \\mathbb{R}",
            "meaning": "Causal in-day PAVA-calibrated expected return (in bp) for bin k at time t."
          },
          {
            "symbol": "a_k = 0.5\\, C_k + 1.0,\\; n_k(t) \\ge 0",
            "meaning": "Effective fit-day prior cluster count (prior_share=0.5 times C_k clusters + floor_clusters=1.0) and matured in-day 30 s cluster count."
          },
          {
            "symbol": "\\sigma_k > 0,\\; d_k \\ge 0",
            "meaning": "Fit-day 30 s cluster standard deviation inside bin k and 6-segment intraday regime drift (`fit_drift`)."
          },
          {
            "symbol": "\\widehat{\\operatorname{SE}}_k(t) > 0,\\; c > 0",
            "meaning": "Total epistemic + regime-drift posterior standard error on bin k's true mean, and scenario friction hurdle in bp."
          },
          {
            "symbol": "p_{\\text{worth},k}(t),\\; \\Phi(\\cdot),\\; \\pi_t \\in \\{0,1\\},\\; z^* = 0",
            "meaning": "Worth-taking posterior probability, standard normal CDF, binary action policy, and risk-neutral Z-hurdle."
          }
        ],
        "equations": [
          {
            "label": "Cluster-Aware + Fading Regime-Drift Standard Error",
            "latex": "\\widehat{\\operatorname{SE}}_k^2(t) = \\frac{\\sigma_k^2}{a_k + n_k(t)} + \\left(\\frac{d_k\\, a_k}{a_k + n_k(t)}\\right)^2",
            "explanation": "At 00:00 UTC (`n_k = 0`), uncertainty includes the full cross-segment drift prior `d_k^2`; as today's matured 30 s clusters `n_k(t)` grow, both sampling error and prior-drift bias decay smoothly toward zero."
          },
          {
            "label": "Equivalence of 84.13% Probability Gate and 1-Sigma LCB",
            "latex": "p_{\\text{worth},k}(t) = \\Phi\\!\\left(\\frac{\\hat{\\mu}_k(t) - c}{\\widehat{\\operatorname{SE}}_k(t)}\\right) \\ge \\Phi(1.0) \\approx 0.8413 \\;\\iff\\; \\hat{\\mu}_k(t) - 1.0\\,\\widehat{\\operatorname{SE}}_k(t) \\ge c",
            "explanation": "Demanding 84.13% posterior confidence that a trade beats cost `c` is algebraically identical to adding a dynamic hurdle penalty equal to `+1.0 * SE_k(t)`."
          },
          {
            "label": "Risk-Neutral Repeated-Play Optimality vs Pessimistic LCB",
            "latex": "\\max_{\\pi} \\sum_{t=1}^{T} \\mathbb{E}\\big[(r_t - c)\\,\\pi_t\\big] \\;\\implies\\; \\pi^*_t = \\mathbb{I}(\\hat{\\mu}_k(t) > c) \\iff p_{\\text{worth}} > 0.50 \\;\\; (z^* = 0)",
            "explanation": "Under bounded inventory where single-trade variance averages out over thousands of independent 30 s episodes, any threshold `z > 0` systematically discards positive-EV trades in `[c, c + z * SE_k]`."
          }
        ]
      },
      "algorithm_steps": [
        "On 2023-01-30, collapse events into non-overlapping 30 s clusters per calibration bin k to estimate cluster variance sigma_k^2 and prior effective count a_k.",
        "Split 2023-01-30 into 6 four-hour segments and measure cross-segment dispersion d_k of bin means (`fit_drift`).",
        "At live runtime on event t, compute Tier L's causal PAVA bin mean mu_hat_k(t) and count matured 30 s clusters n_k(t) observed so far today (tau_mat <= t).",
        "Evaluate SE_k(t) = sqrt(sigma_k^2 / (a_k + n_k) + (d_k * a_k / (a_k + n_k))^2) and z_worth = (mu_hat_k(t) - c_scen) / SE_k(t).",
        "If Phi(z_worth) < 0.8413 (equivalently z_worth < 1.0), replace forecast with 0.0 (abstain inside comfort band); otherwise pass mu_hat_k(t) to RationalHJBController."
      ],
      "reimplementation_pseudocode": "import math\nimport numpy as np\n\ndef normal_cdf(z: float) -> float:\n    return 0.5 * (1.0 + math.erf(z / math.sqrt(2.0)))\n\nclass ClusterDriftProbGate:\n    \"\"\"Bin-level posterior worth-taking probability gate (ref~g1: p_worth >= 0.8413).\"\"\"\n\n    def __init__(\n        self,\n        prior_clusters_a: np.ndarray,\n        cluster_std_bp: np.ndarray,\n        drift_bp: np.ndarray,\n        p_min: float = 0.8413447,\n    ) -> None:\n        self.a = np.asarray(prior_clusters_a, dtype=np.float64)\n        self.var = np.square(np.asarray(cluster_std_bp, dtype=np.float64))\n        self.d = np.asarray(drift_bp, dtype=np.float64)\n        self.p_min = p_min\n        self.day_clusters_n = np.zeros_like(self.a)\n\n    def record_matured_cluster(self, bin_idx: int, weight: float = 1.0) -> None:\n        self.day_clusters_n[bin_idx] += weight\n\n    def gate_edge_bp(self, bin_idx: int, mu_hat_bp: float, cost_hurdle_bp: float) -> float:\n        denom = max(self.a[bin_idx] + self.day_clusters_n[bin_idx], 1e-6)\n        drift_term = (self.d[bin_idx] * self.a[bin_idx] / denom) ** 2\n        se_bp = math.sqrt(self.var[bin_idx] / denom + drift_term)\n        p_worth = normal_cdf((mu_hat_bp - cost_hurdle_bp) / max(se_bp, 1e-6))\n        return mu_hat_bp if p_worth >= self.p_min else 0.0",
      "pros": [
        "Textbook epistemic uncertainty quantification: properly counts **30-second clusters** rather than correlated raw ticks, and models fading morning-to-afternoon prior drift `(d_k a_k / (a_k + n_k))^2`.",
        "Improved **Combined Stress** by `+0.71 BTC` over `Tier L` (`+2.2133` vs `+1.5065 BTC`) and cut cumulative losing-day losses from `-7.01` to `-5.26 BTC`.",
        "Crystal-clear decision-theory lesson connecting Bayesian credible intervals (`p_worth >= 84%`), pessimistic RL (`1-sigma LCB`), and repeated-game risk neutrality (`p* = 50%`)."
      ],
      "cons": [
        "Severely hurt overall performance: `L26 1 s Sum4` dropped **-6.5203 BTC** (`+20.4112 -> +13.8909 BTC`, statistically significant degradation `90% CI [-12.4 .. -1.0] BTC`).",
        "Slashed low-fee `Base` profit by **-4.10 BTC** (`+10.5373 -> +6.4377 BTC`) and halved participation (`53.8% -> 26.7%`) by vetoing thousands of genuinely `+0.8` to `+1.5 bp` positive-EV trades.",
        "Uniform `z = 1.0` pessimism ignores fee regime: early in the day when `n_k(t)` is small, `SE_k(t)` is widest, practically shutting down morning Base trading even on clear signals."
      ],
      "conclusion": "`84% Prob Gate on L` resolves a pervasive misconception in applied AI: **pessimistic lower confidence bounds (`LCB`) are optimal for offline bandit arm elimination when one bad arm is catastrophic, NOT for repeated bounded-stake control where the law of large numbers averages hundreds of small bets per day!** Notice how `Tier XL` achieved virtually the *same* Combined Stress gain (`+2.29 BTC` vs `+2.21 BTC`) *without* sacrificing Base (`+10.29` vs `+6.44 BTC`) by letting its 5-copy paper FTL supervisor choose `z ≈ 0` on good low-fee days and higher shifts only when paper equity actually struggles.",
      "student_qa": [
        {
          "question": "Why does offline reinforcement learning recommend Lower Confidence Bounds (LCB), yet LCB lost -6.52 BTC here?",
          "answer": "In offline RL, you search over *millions* of unvisited action sequences where picking an out-of-distribution action with fake high mean + huge `SE` causes an unrecoverable policy crash (the optimizer's curse across actions). Here, at each timestamp there are only 3 scalar actions (`buy, hold, sell`) calibrated on monotone bins, and position is hard-bounded at `±$1M`. Over ~100,000 repeated decisions across 26 days, random estimation errors average out, whereas subtracting `1.0 * SE` introduces a permanent downward bias!"
        },
        {
          "question": "Why did the exact same 84% gate *help* Combined Stress (+0.71 BTC) while hurting Base (-4.10 BTC)?",
          "answer": "In Combined Stress (`1.75 bp` fee + `50 ms` wire delay), `Tier L`'s fixed `+0.50 bp` margin shift was slightly *too aggressive* (`Tier XL`'s FTL supervisor often steps up to `+0.75` or `+1.00 bp` on Combined Stress!). Adding `+1.0 * SE_k` accidentally mimicked `XL`'s needed `+0.50 bp` extra high-fee caution—while on low-fee Base (`0.50 bp` fee), `Tier L` was already well-calibrated, so an extra `+1.0 * SE_k` simply threw away profitable trades."
        },
        {
          "question": "Why does `SE_k(t)` weight the drift term `d_k` by `a_k / (a_k + n_k(t))`?",
          "answer": "`d_k` measures how much bin `k`'s true return differs between the fit day (`2023-01-30`) and a new regime. In the blended posterior mean `(a_k mu_prior + n_k mu_today) / (a_k + n_k)`, the stale fit-day prior contributes fraction `a_k / (a_k + n_k)` of total weight! So the bias contributed by stale prior drift shrinks in exact proportion to `a_k / (a_k + n_k)` as today's matured clusters `n_k` take over."
        },
        {
          "question": "`FTL` (Card 35), `lowcharge` (Card 39), `V43-P` (Card 45), and `probgate` (Card 48) all add dynamic penalties `+Delta_t` to the HJB entry hurdle—what unifying principle determines when a dynamic hurdle helps vs starves closed-loop control?",
          "answer": "Three mathematical invariants separate winners (`FTL` `+1.26 BTC`, `lowcharge` `+0.55 BTC`) from losers (`V43-P` `-1.22 BTC`, `probgate` `-6.52 BTC`): **(1) Zero benign-regime bias**: `FTL` can select `delta = 0` on clean trend days and `lowcharge` vanishes (`sigma_fam -> 0`) when families agree, whereas `probgate` permanently subtracts `1.0 * SE_k > 0` against the risk-neutral `z* = 0` optimum; **(2) Timescale separation from bursts**: `lowcharge` is instantaneous (`0 s` lag) and `FTL` switches on slow `30 min` regime windows, whereas `V43-P` integrates on the *exact* `10–60 s` timescale of clustered bursts—peaking mid-breakout; and **(3) Closed-loop objective alignment**: `FTL` optimizes realized fee-netted paper BTC equity directly rather than open-loop variance surrogates."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "t2",
      "card_number": 49,
      "part_number": 3,
      "title": "T2+XL — Burst-Deduplicated High-Fee Calibration & The 2-Day Mirage",
      "readme_name": "T2+XL (v42 High-Fee Map, Negative Control)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": true,
      "role_badge": "Scientific Negative Control",
      "training_scope": "Fitted on 2023-01-30 alone + scenario-split MOC (XL dollar-weighted on low-fee, burst-deduplicated T2 on high-fee; v42 Negative Control)",
      "compute_profile": "42 MB bundle · 2.18 ms/decision (CPU) · Identical to Tier XL on low-fee scenarios; burst-deduplicated PAVA weights on high-fee scenarios",
      "source_files": [
        "src/trading_olivie/selection/monotone.py",
        "src/trading_olivie/autonomy/tiers.py",
        "src/trading_olivie/autonomy/shadow.py",
        "docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md"
      ],
      "benchmark_highlight": "v42 2-day mirage negative control (fitted on 2023-01-30 alone). Spiked on 2-day check (2023-02-01 Sum4 = +2.9741 vs +2.3631 XL; 2-day pair +8.3669 vs +7.3418 XL, +1.03 BTC!), then collapsed when read once on L26: 1 s Sum4 = +17.1352 BTC (HF2 fell +5.8857 -> +1.3484 BTC!), statistically below XL by -4.5372 BTC (90% CI [-9.15 .. -0.36] BTC)!",
      "diagram_svg": "./static/book_cards/t2.svg",
      "mini_icon_svg": "./static/method_icons/t2.svg",
      "diagram_title": "Card 49 Architecture: T2+XL Event-Deduplicated High-Fee Calibration Negative Control",
      "diagram_desc": "Scenario-split calibration keeping XL dollar-weighted MOC on low-fee accounts while applying an event-deduplicated per-decision T2 map on high-fee accounts, illustrating a 2-day mirage that collapsed over 26 months.",
      "plain_english_summary": "`T2+XL` (`v42` Negative Control) is the ultimate real-world cautionary tale about **two-day validation mirages** and **observation-weighting physics**. During `v42`, an engineer noticed a plausible statistical objection to `Tier XL`'s calibration table: in `XL`, `MOC` weights each matured observation by traded/book dollar activity, so a violent 20-second burst of 30 events gets ~30x more weight in the bin average than an isolated quiet-market decision. What if, specifically on high-fee accounts (`higher_fees` and `combined_stress`, fee `1.75 bp`), we **deduplicate contiguous signal bursts (`T2` per-decision map)** so every distinct trading episode gets **1 equal vote**, while leaving low-fee accounts (`base`, `longer_delay`) untouched at exact `Tier XL`?\n\nTested on the 2-day early pair (`2023-01-30` + `2023-02-01`), `T2+XL` looked like a breakthrough: `2023-02-01` jumped **+0.61 BTC** (`+2.3631 -> +2.9741 BTC`) and the 2-day total beat `XL` by **+1.03 BTC** (`+8.37` vs `+7.34 BTC`)! Then the single-shot 26-month `L26` read ran—and **high-fee profit evaporated by 77% (`HF2: +5.8857 -> +1.3484 BTC`, total `-4.54 BTC` below `XL`, 90% CI `[-9.15 .. -0.36]`)**!\n\nWhy did `T2` fail so dramatically? Because clearing a `3.65 bp` round-trip high-fee hurdle is *physically impossible* during calm 1-event trickles—genuine `> 4 bp` 30-second dislocations **only happen inside high-volume volatility bursts**! Stripping burst dollar weight down to 1 equal vote diluted upper calibration bins with calm-period false alarms, pulling calibrated upper-bin edges *below* `3.65 bp` and starving high-fee accounts of nearly every profitable breakout across 26 months (except on `2023-02-01`, when one afternoon FOMC whipsaw happened to punish burst trading!).",
      "real_world_analogy": "Imagine calibrating a hydroelectric dam's floodgate sensor (`3.65 bp` high-fee threshold). 90% of annual water volume arrives during ten intense 3-hour storm surges, while the other 350 days have brief 5-minute summer sprinklers. If an engineer argues 'Each rain event should get 1 equal statistical vote regardless of water volume (`T2` burst deduplication)', then 350 tiny sprinklers outvote the 10 storm surges! The sensor concludes 'high clouds only produce 2 mm of water' and keeps the turbine shut during real storms—looking smart only on one freak day (`02-01`) when a storm carried driftwood.",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Shared Equal10 + Fit-Day Slope Stream",
          "role": "Feeds the identical 10-family raw perception forecast stream used by Autodrive Tier XL."
        },
        {
          "step": 2,
          "block": "Low-Fee Branch: Exact Tier XL Dollar-Weighted MOC + FTL",
          "role": "Runs unchanged Tier XL on Base (+10.2863 BTC) and 50 ms Delay (+5.5005 BTC) with 0.0000 BTC difference across all 26 days."
        },
        {
          "step": 3,
          "block": "High-Fee Branch: T2 Burst-Deduplicated Per-Decision Map",
          "role": "On Higher Fees and Combined Stress, collapses contiguous same-sign signal runs within a 30 s window into unit episode weights (`w_i = 1 / L_burst`), stripping burst dollar weighting."
        },
        {
          "step": 4,
          "block": "2-Day Mirage (+8.37) -> 26-Month High-Fee Collapse (+17.14 BTC)",
          "role": "Beat XL by +1.03 BTC on the 2-day check via FOMC whipsaw avoidance on 02-01, then lost -4.54 BTC on L26 as HF2 collapsed from +5.89 to +1.35 BTC."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "\\mathcal{B}_g = \\{i_1, \\dots, i_{L_g}\\}",
            "meaning": "Contiguous burst episode g of L_g consecutive same-direction upper-bin events within 30 seconds."
          },
          {
            "symbol": "w^{\\text{XL}}_i \\propto V_i",
            "meaning": "Activity/dollar observation weight used by Tier XL's MOC in bin k."
          },
          {
            "symbol": "w^{\\text{T2}}_i = \\frac{1}{L_{g(i)}}",
            "meaning": "Burst-deduplicated episode weight assigning total weight 1 to each burst regardless of length or volume."
          },
          {
            "symbol": "\\mu_k^{\\text{XL}} \\text{ vs } \\mu_k^{\\text{T2}}",
            "meaning": "Resulting upper-bin calibrated return under activity weighting vs episode deduplication."
          },
          {
            "symbol": "\\tilde{W}_g = \\sum_{i \\in \\mathcal{B}_g \\cap k} V_i,\\; \\bar{r}_{g,k},\\; c_{\\text{HF}} \\approx 3.65\\text{ bp}",
            "meaning": "Total dollar volume of burst episode g inside bin k, burst mean return in bin k, and high-fee round-trip hurdle."
          }
        ],
        "equations": [
          {
            "label": "Activity-Weighted (XL) vs Burst-Deduplicated (T2) Bin Estimators",
            "latex": "\\hat{\\mu}^{\\text{XL}}_k = \\frac{\\sum_{g} \\sum_{i \\in \\mathcal{B}_g \\cap k} V_i\\, r_i}{\\sum_{g} \\sum_{i \\in \\mathcal{B}_g \\cap k} V_i}, \\qquad \\hat{\\mu}^{\\text{T2}}_k = \\frac{\\sum_{g} \\frac{1}{|\\mathcal{B}_g|} \\sum_{i \\in \\mathcal{B}_g \\cap k} r_i}{\\sum_{g} \\frac{|\\mathcal{B}_g \\cap k|}{|\\mathcal{B}_g|}}",
            "explanation": "When conditional return r_i is positively correlated with burst intensity (Cov(L_g V_i, r_i) > 0), deduplicating bursts systematically shifts the estimator downward: mu^T2_k < mu^XL_k."
          },
          {
            "label": "Covariance Decomposition Between Burst Intensity and Tail Return",
            "latex": "\\hat{\\mu}^{\\text{XL}}_k - \\hat{\\mu}^{\\text{T2}}_k = \\frac{\\operatorname{Cov}_{g}\\!\\left(\\tilde{W}_g,\\, \\bar{r}_{g,k}\\right)}{\\mathbb{E}_g[\\tilde{W}_g]} > 0 \\quad \\implies \\quad \\hat{\\mu}^{\\text{T2}}_{25} < 3.65\\text{ bp} < \\hat{\\mu}^{\\text{XL}}_{25}",
            "explanation": "Because large 30-second price moves physically require sustained order-flow cascades (large W_tilde_g), unweighted episode averaging pulls top-bin predictions under the 3.65 bp high-fee hurdle, shutting down profitable high-fee trading."
          }
        ]
      },
      "algorithm_steps": [
        "Route low-fee scenarios (`base`, `longer_delay`, fee <= 1.0 bp) through standard Autodrive Tier XL (`Equal10` + activity-weighted `MOC` + 5-copy `FTL`).",
        "On high-fee scenarios (`higher_fees`, `combined_stress`, fee > 1.0 bp), group contiguous same-sign signal runs separated by < 30 s into burst episodes B_g.",
        "Assign each matured observation i inside episode B_g deduplicated weight w^T2_i = 1 / |B_g| when updating the 25-bin prior and in-day PAVA tables.",
        "Compare 2-day score (`+8.37` vs `+7.34 BTC` XL) against full 26-month L26 replay (`+17.14` vs `+21.67 BTC` XL, `HF2 +1.35` vs `+5.89 BTC`) -> archive as Negative Control."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef compute_burst_deduplicated_weights(\n    timestamps_s: np.ndarray,\n    raw_scores: np.ndarray,\n    burst_gap_s: float = 30.0,\n    active_thresh: float = 0.5,\n) -> np.ndarray:\n    \"\"\"Collapse contiguous same-sign active signal bursts into total episode weight 1.0.\"\"\"\n    n = len(timestamps_s)\n    if n == 0:\n        return np.empty(0, dtype=np.float64)\n    signs = np.where(np.abs(raw_scores) >= active_thresh, np.sign(raw_scores), 0.0)\n    episode_id = np.zeros(n, dtype=np.int64)\n    curr_ep = 0\n    for i in range(1, n):\n        same_sign = (signs[i] != 0.0) and (signs[i] == signs[i - 1])\n        close_in_time = (timestamps_s[i] - timestamps_s[i - 1]) <= burst_gap_s\n        if not (same_sign and close_in_time):\n            curr_ep += 1\n        episode_id[i] = curr_ep\n    counts = np.bincount(episode_id)\n    return 1.0 / np.maximum(counts[episode_id].astype(np.float64), 1.0)\n\ndef fit_xl_vs_t2_bin_mean(\n    bin_returns_bp: np.ndarray,\n    dollar_volumes: np.ndarray,\n    dedup_weights: np.ndarray,\n) -> tuple[float, float]:\n    \"\"\"Compare activity-weighted XL bin edge vs burst-deduplicated T2 bin edge.\"\"\"\n    mu_xl = float(np.sum(dollar_volumes * bin_returns_bp) / np.sum(dollar_volumes))\n    mu_t2 = float(np.sum(dedup_weights * bin_returns_bp) / np.sum(dedup_weights))\n    return mu_xl, mu_t2",
      "pros": [
        "Clean controlled surgical split: keeps `Base` (`+10.2863 BTC`) and `50 ms Delay` (`+5.5005 BTC`) bit-for-bit identical to `Tier XL`, isolating the entire `-4.5372 BTC` experiment to high-fee calibration weighting.",
        "Proves beyond doubt why **2-day backtest checks cannot validate strategy changes**: `T2+XL` beat `XL` by `+1.03 BTC` on `(01-30, 02-01)` yet lost `-4.54 BTC` (`90% CI [-9.15 .. -0.36]`) on `L26`!",
        "Clarifies the difference between *variance estimation* (where burst clustering requires sandwich tempering, Cards 46 & 48) and *mean calibration* (where weighting by execution activity matches traded exposure!)."
      ],
      "cons": [
        "Destroyed 77% of high-fee profitability on `L26`: `Higher Fees` fell `+3.5947 -> +0.9474 BTC` and `Combined Stress` fell `+2.2909 -> +0.4010 BTC` (`HF2: +5.8857 -> +1.3484 BTC`).",
        "Statistically inferior to `Tier XL` at the 90% stationary-bootstrap level (`[-9.15 .. -0.36] BTC`).",
        "Introduces an arbitrary `burst_gap_s` segmentation threshold that fractures continuous order-flow regimes."
      ],
      "conclusion": "`T2+XL` pairs with `fam03q` (Card 46) to teach a subtle, gold-medal distinction in time-series statistics: **for standard errors and variances (`SE`), you MUST discount burst overlap (`fam03q` `4.1x` tempering); for the calibration MEAN (`MOC`), you MUST keep execution-activity weighting when burst intensity carries real physical signal!** Confusing those two rules produced a `+1.03 BTC` two-day mirage followed by a `-4.54 BTC` multi-year lesson.",
      "student_qa": [
        {
          "question": "Wait—in Card 46 (`fam03q`) burst overlap was a bug that needed 4.1x downweighting, yet in Card 49 (`t2`) downweighting bursts was a bug that lost -4.54 BTC! Why?!",
          "answer": "This is one of the deepest statistical lessons in the whole book! Suppose 25 events in a storm burst all have true expected return `+5 bp` while 25 isolated calm events have `+1 bp`. In **Card 46**, the error was pretending 25 burst events gave `25x` precision (`sigma^2 / 25`) on an unregularized 10-D vector—inflating *precision* (inverse variance). In **Card 49**, `T2` changed the **first-moment mean weights**, turning `(25*5 + 25*1)/50 = +3.0 bp` into `(1*5 + 25*1)/26 = +1.15 bp`! When you trade proportionally to event activity, your calibration mean *must* weight events by that same activity measure."
        },
        {
          "question": "How did `T2+XL` jump +0.61 BTC ahead of `XL` on `2023-02-01` if `T2` is structurally worse on high fees?",
          "answer": "`2023-02-01` happened to feature a sharp Federal Reserve (FOMC) statement whipsaw where high-fee accounts in `Tier XL` entered during an initial burst that immediately reversed (`XL` had mild negative high-fee drag that afternoon), whereas `T2`'s depressed calibration curve sat on the sidelines doing nothing (`0 > negative`)! Over 26 diverse days, sitting on the sidelines forfeited `+4.54 BTC` of genuine trend bursts."
        },
        {
          "question": "What safeguard in `tradingOlivie` prevents a 2-day mirage like `T2+XL` from ever shipping as the new default?",
          "answer": "Two safeguards work together: pre-registered multi-day design gates + stationary-bootstrap confidence intervals across the 26-month panel (`L26`) with strict read-budget accounting (H6). Because `L26` is read once under locked protocol rather than tuned iteratively, `T2+XL`'s `[-9.15 .. -0.36] BTC` collapse was caught immediately and preserved unedited."
        }
      ],
      "is_top10": false
    },
    {
      "slug": "fusion",
      "card_number": 50,
      "part_number": 3,
      "title": "Fusion Fork F — Multi-Day + 1-Day Forecast Blend (Scope Boundary & Geometry Mismatch)",
      "readme_name": "Fusion Fork F (Multi-Day + 1-Day Blend, Not Eligible)",
      "family_number": 6,
      "family_id": "family_6",
      "family_label": "Family 6 · Autonomous-Driving Stacks, Distillation, Online Routers & Negative Controls",
      "is_champion": false,
      "is_negative_control": true,
      "role_badge": "Scope Boundary Control",
      "training_scope": "Data up to 2023-01-30, not eligible (blends 14–30 pre-cutoff days from M0 with 1-day Equal10; v42 Negative Control)",
      "compute_profile": "Multi-day M0 (LOB9 + Homog DE-4, 13 members) + 1-day Equal10 (10 families) · ~3.8 ms/decision (CPU)",
      "source_files": [
        "src/trading_olivie/models/forecast_fusion.py",
        "src/trading_olivie/autonomy/scheduled.py",
        "src/trading_olivie/selection/monotone.py",
        "docs/AUTODRIVE_METHODS_AND_METRICS_ANALYSIS.md"
      ],
      "benchmark_highlight": "Data up to 2023-01-30, not eligible for the strict 1-day track (v42 scope-boundary negative control). Read once on L26: 1 s Sum4 = +19.3434 BTC (Base +11.1885, 50 ms Delay +4.9460, Higher Fees +2.5212, Combined Stress +0.6876; HF2 = +3.2089 BTC; 18/26 positive days)—trailing BOTH its multi-day parent M0 (+25.0604 BTC, diff -5.72 [-12.59 .. -0.03] BTC!) and its 1-day parent Tier XL (+21.6724 BTC, diff -2.33 BTC)!",
      "diagram_svg": "./static/book_cards/fusion.svg",
      "mini_icon_svg": "./static/method_icons/fusion.svg",
      "diagram_title": "Card 50 Architecture: Fusion Fork F Multi-Day plus 1-Day Scope Boundary and Negative Control",
      "diagram_desc": "Linear convex blend of 1-day Equal10 forecasts and pre-cutoff multi-day M0 forecasts passed into causal MOC, illustrating both the strict 1-day eligibility boundary and calibration/controller geometry mismatch.",
      "plain_english_summary": "Card 50 (`Fusion Fork F`) closes Part III with a **double lesson in scientific scope governance and end-to-end calibration/control co-design**. By `v42`, the library had two distinct reference champions trained strictly before `2023-01-31`:\n- **Branch A (1-Day Eligible `Tier XL` / `Equal10`)**: fitted on `2023-01-30` alone (`+21.6724 BTC` on `L26`), paired with 25-bin `MOC` and a stationary/scheduled `RationalHJBController`.\n- **Branch B (Multi-Day Pre-Cutoff `M0`: `LOB9 + Homog DE-4`)**: fitted on 14–30 historical days `<= 2023-01-30` (`+25.0604 BTC` on `L26`, explicitly labeled *data up to 2023-01-30, not eligible* for the 1-day track), paired with a patient 241-grid dynamic-programming controller (`ScheduledBellmanQVIDPController`, solving a backward **quasi-variational inequality (`QVI`)**—dynamic programming with fixed per-trade switching costs whose patient no-exit hold threshold sits at `-0.88 bp`).\n\nAn obvious temptation arose: *'If 1-day `XL` earns `+21.67` and multi-day `M0` earns `+25.06`, surely blending their forecasts `(1 - alpha) e_1d + alpha e_md` (`forecast_fusion.py`) and routing through `MOC` + `HJB` will earn `+26+ BTC`!'* First, governance drew a bright red line (Rule H2): any model touching even a single byte from days before `2023-01-30` crosses the 1-day eligibility boundary and MUST carry the permanent label **'data up to 2023-01-30, not eligible'**. Second, when tested on `L26`, `Fusion Fork F` scored **+19.3434 BTC—worse than BOTH parents** (`-5.72 BTC` statistically below `M0` `[-12.59 .. -0.03]`, and `-2.33 BTC` below 1-day `XL`!)!\n\nWhy can a convex average of two strong models lose to *both* of them? Because **calibration and control geometry are not interchangeable plug-ins**: (1) `Equal10` (`slope ~ 1.84`) and `M0` (`slope ~ 1.37`) have different tail dispersions, and passing `M0` through 1-day `MOC`'s flat 25th-bin clamp chopped off `M0`'s sharpest multi-day breakout convictions; and (2) `M0`'s slower multi-day horizon relies on `ScheduledBellmanQVIDPController`'s patient `-0.88 bp` hold band, so executing it with 1-day `HJB`'s faster switching threshold churned high-fee inventory (`HF2: +3.24 BTC` vs `+5.89 XL` and `+8.1+ M0`)!",
      "real_world_analogy": "Imagine averaging the steering commands of a Formula 1 sprint driver (`Equal10` + nimble `HJB` brakes) and a long-haul freight locomotive engineer (`Multi-Day M0` + 2-mile coasting `Bellman QVI` schedule), then feeding that blended command into the Formula 1 car's rev-limiter (`1-day MOC` flat tail clamp). First, you are immediately disqualified from the 'rookie 1-lap practice' race class (`not 1-day eligible`). Second, the rev-limiter chops off the locomotive's sustained power while the sprint brakes dump momentum prematurely on every hill—finishing slower than *both* the pure F1 car and the pure locomotive!",
      "architecture_walkthrough": [
        {
          "step": 1,
          "block": "Branch A: 1-Day Equal10 Stream (Fitted on 2023-01-30 Alone)",
          "role": "Supplies the 10-family single-day perception forecast e_1d(t) (calibration slope ~1.84; eligible on its own for the 1-day benchmark)."
        },
        {
          "step": 2,
          "block": "Branch B: Multi-Day M0 Stream (14–30 Days <= 2023-01-30)",
          "role": "Supplies the 13-member multi-day LOB9 + Homog DE-4 forecast e_md(t) (slope ~1.37), crossing the strict 1-day scope boundary ('data up to 2023-01-30, not eligible')."
        },
        {
          "step": 3,
          "block": "Linear Forecast Fusion + 1-Day Causal MOC + HJB",
          "role": "Forms e_fuse(t) = (1 - alpha) e_1d(t) + alpha e_md(t) (forecast_fusion.py) and routes into 25-bin flat-clamped MOC + single-venue HJB instead of M0's Bellman QVI DP controller."
        },
        {
          "step": 4,
          "block": "Sub-Parental Replay Outcome (+19.34 vs +21.67 XL & +25.06 M0)",
          "role": "Lost -5.72 BTC vs M0 (90% CI [-12.59 .. -0.03]) and -2.33 BTC vs XL as MOC tail clamping and HJB exit thresholds clashed with M0's multi-day signal geometry."
        }
      ],
      "math_explained": {
        "variables": [
          {
            "symbol": "e_{1\\text{d}}(t),\\; e_{\\text{md}}(t) \\in \\mathbb{R}",
            "meaning": "Calibrated 30-second touch forecasts from 1-day Equal10 and pre-cutoff multi-day M0."
          },
          {
            "symbol": "\\alpha \\in (0, 1)",
            "meaning": "Static convex fusion weight combining 1-day and multi-day forecast streams."
          },
          {
            "symbol": "c_{25}^{(1\\text{d})}",
            "meaning": "Top quantile knot of 2023-01-30 MOC above which predictions clamp flat to mu_hat_25."
          },
          {
            "symbol": "\\theta_{\\text{exit}}^{\\text{HJB}} \\approx 0\\text{ bp} \\;\\text{ vs }\\; \\theta_{\\text{exit}}^{\\text{Bellman}} \\approx -0.88\\text{ bp}",
            "meaning": "Inventory-holding exit thresholds of 1-day myopic HJB vs M0's 241-grid ScheduledBellmanQVIDPController."
          },
          {
            "symbol": "U_{\\text{HJB}\\circ\\text{MOC}},\\; U_{\\text{XL}},\\; U_{\\text{Bellman}},\\; V(t, q),\\; \\mathcal{C}V(t, q),\\; c_{\\text{fee}}",
            "meaning": "Closed-loop scenario utilities, dynamic-programming value function and continuation operator on the 241-point inventory grid, and per-side service fee."
          }
        ],
        "equations": [
          {
            "label": "Static Convex Forecast Fusion",
            "latex": "e_{\\text{fuse}}(t) = (1 - \\alpha)\\, e_{1\\text{d}}(t) + \\alpha\\, e_{\\text{md}}(t), \\qquad \\alpha \\in (0, 1)",
            "explanation": "In unconstrained L2 regression against realized returns, a convex blend of two distinct estimators has MSE <= max(MSE_1d, MSE_md)—yet closed-loop trading utility after nonlinear clamping and impulse control is NOT convex in forecast MSE!"
          },
          {
            "label": "Non-Convex Closed-Loop Sub-Optimality (Jensen Reversal)",
            "latex": "U_{\\text{HJB}\\circ\\text{MOC}}\\big((1-\\alpha)e_{1\\text{d}} + \\alpha e_{\\text{md}}\\big) < \\min\\!\\Big(U_{\\text{XL}}(e_{1\\text{d}}),\\; U_{\\text{Bellman}}(e_{\\text{md}})\\Big)",
            "explanation": "19.34 BTC < min(21.67 BTC, 25.06 BTC)! Routing a multi-day smooth signal through a flat-clamped 1-day calibrator and an impatient exit rule breaks co-adapted system balance."
          },
          {
            "label": "Bellman QVI Continuation Band vs Myopic Switching",
            "latex": "V(t, q) = \\max\\!\\Big(\\mathcal{C}V(t, q),\\; \\max_{q' \\ne q}\\big\\{V(t, q') - c_{\\text{fee}}|q' - q|\\big\\}\\Big) \\;\\implies\\; \\text{hold long down to } e_t \\approx -0.88\\text{ bp}",
            "explanation": "M0's multi-day signal persists across multiple 30 s steps, so dynamic programming holds inventory through mild -0.5 bp dips (`-0.88 bp` exit boundary) instead of paying 1.75 bp service fees twice to exit and re-enter."
          }
        ]
      },
      "algorithm_steps": [
        "Audit training-data lineage first (Rule H2): because Branch B (`M0`) uses 14–30 days prior to 2023-01-30, stamp the fused pipeline permanently as 'data up to 2023-01-30, not eligible' so it can never be compared unfairly against 1-day models.",
        "Evaluate 1-day `Equal10` forecast `e_1d(t)` and multi-day `M0` (`LOB9 + Homog DE-4`) forecast `e_md(t)` at each event `t`.",
        "Form static linear blend `e_fuse(t) = (1 - alpha) * e_1d(t) + alpha * e_md(t)` (`forecast_fusion.py`).",
        "Pass `e_fuse(t)` through 1-day `MOC` (25 quantile bins + flat outer clamping) and execute single-venue HJB control.",
        "Compare single-shot L26 score (`+19.34 BTC`) against pure 1-day `XL` (`+21.67 BTC`) and pure multi-day `M0 + Bellman QVI` (`+25.06 BTC`) -> document as both a scope-boundary marker and a co-design negative control."
      ],
      "reimplementation_pseudocode": "import numpy as np\n\ndef fuse_forecasts_convex(\n    edge_1day_bp: np.ndarray,\n    edge_multiday_bp: np.ndarray,\n    alpha_multiday: float = 0.50,\n) -> tuple[np.ndarray, str]:\n    \"\"\"Blend 1-day and pre-cutoff multi-day forecasts with explicit H2 scope tag.\"\"\"\n    if not (0.0 <= alpha_multiday <= 1.0):\n        raise ValueError(\"alpha_multiday must lie in [0, 1]\")\n    e1 = np.asarray(edge_1day_bp, dtype=np.float64)\n    em = np.asarray(edge_multiday_bp, dtype=np.float64)\n    scope_tag = (\n        \"fitted on 2023-01-30 alone\"\n        if alpha_multiday == 0.0\n        else \"data up to 2023-01-30, not eligible\"\n    )\n    blended = (1.0 - alpha_multiday) * e1 + alpha_multiday * em\n    return blended.astype(np.float32), scope_tag\n\ndef compare_hjb_vs_bellman_exit(\n    current_pos: float,\n    fused_edge_bp: float,\n    fee_bp: float,\n    use_patient_bellman_band: bool,\n) -> float:\n    \"\"\"Illustrate why impatient exit hurdles churn multi-day persistent signals.\"\"\"\n    entry_hurdle = fee_bp + 0.50\n    # Patient Bellman QVI holds existing inventory down to -0.88 bp before paying exit fee\n    exit_hurdle = -0.88 if use_patient_bellman_band else -0.10\n    if current_pos == 0.0:\n        if fused_edge_bp > entry_hurdle:\n            return 1.0\n        if fused_edge_bp < -entry_hurdle:\n            return -1.0\n        return 0.0\n    if current_pos > 0.0 and fused_edge_bp < exit_hurdle:\n        return -1.0 if fused_edge_bp < -entry_hurdle else 0.0\n    if current_pos < 0.0 and fused_edge_bp > -exit_hurdle:\n        return 1.0 if fused_edge_bp > entry_hurdle else 0.0\n    return current_pos",
      "pros": [
        "Enforces ironclad H2 data-scope accounting: explicitly separates single-day (`2023-01-30` alone) from multi-day pre-cutoff (`<= 2023-01-30, not eligible`) tracks in code and reporting.",
        "Improved raw low-fee `Base` slightly (`+11.1885` vs `+10.2863 BTC` for 1-day `XL`) and reached `18/26` positive days on `L26`.",
        "Proves a vital systems-engineering theorem: **in closed-loop impulse control, perception + calibration + controller exit bands form a tightly coupled triad that cannot be mixed-and-matched naively.**"
      ],
      "cons": [
        "Ineligible for the 1-day benchmark (`data up to 2023-01-30, not eligible`) because `M0` uses 14–30 prior training days.",
        "Statistically inferior to its own multi-day parent `M0` (`+19.3434` vs `+25.0604 BTC`, `-5.72 BTC`, `90% CI [-12.59 .. -0.03]`) AND `-2.33 BTC` below pure 1-day `Tier XL` (`+21.6724 BTC`)!",
        "Severe high-fee churn (`Combined Stress +0.6876 BTC` vs `+2.2909 BTC` for `XL`, `HF2 = +3.2089` vs `+5.8857 BTC`) from pairing `M0`'s slower forecast autocorrelation with 1-day `MOC` tail clamping and tighter exit thresholds."
      ],
      "conclusion": "`Fusion Fork F` brings the 50-card Methods Catalog full circle: **more data + more models is not automatically a better system if you violate track boundaries or splice incompatible calibration and control geometries together!** Keep 1-day `Autodrive Tier XL` pure on the 1-day track (`+21.67 BTC`), keep multi-day `M0 + ScheduledBellmanQVIDPController` pure on the multi-day reference track (`+25.06 BTC`), and always co-design perception, calibration, and control as one coherent physical system.",
      "student_qa": [
        {
          "question": "In supervised ML competitions, blending two strong models almost always improves RMSE or log-loss! How could blending +21.67 BTC and +25.06 BTC drop to +19.34 BTC?",
          "answer": "RMSE and log-loss are *strictly convex* functions of the prediction, so Jensen's inequality implies `Loss(0.5 f_1 + 0.5 f_2) <= 0.5 Loss(f_1) + 0.5 Loss(f_2)`! Closed-loop trading PnL under transaction fees is **non-convex**: first, averaging two signals with imperfectly aligned peaks shrinks peak amplitude—pushing many joint signals *below* the `3.65 bp` high-fee entry hurdle (`Combined Stress +0.99 BTC`)! Second, replacing `M0`'s `-0.88 bp` Bellman continuation band with an impatient exit rule doubled fee turnover."
        },
        {
          "question": "Why is a model trained on days `<= 2023-01-30` marked 'not eligible' when zero post-`2023-01-30` test data was touched?",
          "answer": "Because causal validity (`train <= 2023-01-30 < test`) and **task-scope eligibility** (`fitted on 2023-01-30 alone`) are two distinct scientific axes! A multi-day model trained on 30 days of January 2023 is strictly causally valid prior to February 2023—yet comparing a 30-day-trained model against a 1-day-trained model without labeling the 30x training-data advantage would misattribute sample-size gains to algorithm design."
        },
        {
          "question": "Why does `ScheduledBellmanQVIDPController` hold a long position down to `-0.88 bp` when expected 30-second return has already turned slightly negative?",
          "answer": "Because selling costs `1.75 bp` right now (and flipping back long 30 seconds later costs another `1.75 bp` = `3.50 bp` round-trip)! Backward dynamic programming on a 241-point inventory grid computes the *option value of waiting*: if expected adverse drift over the next 30 s is only `-0.50 bp`, absorbing `-0.50 bp` in place is `1.25 bp` cheaper than paying `1.75 bp` in immediate service fees to exit!"
        }
      ],
      "is_top10": false
    }
  ],
  "capstone": {
    "id": "chapter-4-capstone",
    "title": "Capstone — Full Architecture Ladder, Studio Router & Reference Implementation",
    "diagram_svg": "./static/book_cards/autodrive-capstone-map.svg",
    "diagram_title": "Part III and Part IV Capstone Map: Autonomous-Driving Ladder, Studio Router, and Negative Controls",
    "diagram_desc": "Overview diagram connecting causal opening-prefix routing, the S-M-L-XL autonomy compression ladder, online adaptive selection, and scientific negative controls.",
    "markdown": "# Part IV — Capstone Synthesis: The Autonomous-Driving Ladder, Scientific Negative Controls, Studio `auto_best` Router & Minimal Reference Implementation\n\n> **Unifying Cards 1–50 into One Coherent Engineering System** · From `30 KB` linear dot products (`Tier S`) to `42 MB` causal-isotonic supervised autonomy (`Tier XL`), pre-registered negative-control firewalls, deterministic Halton Quasi-Monte Carlo routing (`auto_best`), and a self-contained runnable reference engine.\n\n![Capstone Architecture Map: Autonomous-Driving Ladder, auto_best Router & Negative Controls](./static/book_cards/autodrive-capstone-map.svg)\n\n---\n\n## IV.1 — The Complete Autonomous-Driving Architecture & Compression Ladder\n\nAcross Parts I, II, and III, we studied fifty distinct mathematical models—ranging from closed-form volatility-deflated ridge regression and sign-antisymmetric decision trees to partial-differential-equation solvers, liquid state-space models, homogeneous SwiGLU networks, online simplex experts, and runtime paper-account supervisors. Viewed one card at a time, fifty methods can look like a crowded museum. Viewed along **two orthogonal axes**—**runtime compute budget** and **causal adaptation depth**—the entire `tradingOlivie` library snaps into a single engineering ladder modeled after an autonomous-driving stack:\n\n1. **Perception (`Equal10` / Distilled Students)**: Ten structurally diverse model families inspect the live two-sided waiting line of buy and sell price offers (the limit order book) and emit sign-odd directional forecasts `f(-x) = -f(x)` in dimensionless local volatility units.\n2. **Causal Traction Calibration (`MOC`, `selection/monotone.py`)**: A `BookClock`-gated 25-bin Pool Adjacent Violators (`PAVA`) S-curve refreshes every `10 s` using only historical in-day observations whose wire transit delay plus `30 s` evaluation window (`>= 31 s`) has physically elapsed, blending `50%` fit-day prior mass with `50%` matured today outcomes.\n3. **Runtime Safety Supervision (`5-Copy Paper FTL`, `autonomy/shadow.py`)**: Five parallel virtual controllers per fee tier test caution shifts `{0.00, +0.25, +0.50, +0.75, +1.00}` basis points (`1 bp = 10^-4 = 0.01%` of midpoint price), defaulting to `+0.50 bp` during the 2-hour opening warmup and handing live control every 30 minutes to whichever virtual copy has accumulated the highest causally settled paper BTC equity `E_j = c_j - q_j / m(t)`.\n4. **Impulse Comfort-Band Control (`RationalHJBController`, `controllers/rational_hjb.py`)**: Holds current dollar inventory `q in [-$1M, +$1M]` inside a fee-widened deadzone band so noisy sub-hurdle fluctuations incur zero transaction tolls, and enforces a deterministic linear flatten-to-zero schedule over the final 10 minutes of the UTC day.\n\n### Side-by-Side Architecture Ladder (Fitted on `2023-01-30` Alone; Read Once on `L26`)\n\n| Tier / Router | Card | Bundle Size | CPU Latency | Neural Nets | Online Calibration & Supervision | `L26 1 s Sum4` | `L26 3 s Sum4` | High-Fee `HF2` | `Cap25 Base` (`25%` Vol Cap) | Uncapped Vol Share |\n|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|\n| **Label-Trained Ridge** *(baseline)* | — | `30 KB` | `0.02 ms` | `0` | Frozen fit-day line only | `+3.58 BTC` | — | — | — | — |\n| **Autodrive Tier S** (`s`) | [38](part3_autodrive_and_selectors.md#s) | `30 KB` | `0.02 ms` | `0` | Distilled from `Equal10` OOF; frozen line | `+7.3430 BTC` | `+6.3526 BTC` | `+0.1612 BTC` | `+2.6914 BTC` | `32.6%` |\n| **Autodrive Tier M** (`m`) | [37](part3_autodrive_and_selectors.md#m) | `2.2 MB` | `0.67 ms` | `0` | Distilled Ridge + 6-Bag Z2 Trees + Causal `MOC` | `+17.9903 BTC` | `+15.9667 BTC` | `+3.3181 BTC` | **`+3.9148 BTC`** | `43.6%` |\n| **Selector v2 Static** (`selector-static`) | [43](part3_autodrive_and_selectors.md#selector-static) | `~34 MB` | `2.05 ms` | `6–8` | Offline `MCS` + Paired-EB; frozen runtime | `+16.9571 BTC` | `+15.2654 BTC` | `+2.5169 BTC` | `+2.1961 BTC` | `48.4%` |\n| **9-Family Continuous Ref** | — | `40 MB` | `1.88 ms` | `8` | 9 smooth neural/PDE/linear families; frozen line | `+17.4664 BTC` | `+15.3201 BTC` | `+3.0638 BTC` | `+1.7149 BTC` | `48.5%` |\n| **Equal10** (`equal10`) | [34](part3_autodrive_and_selectors.md#equal10) | `42 MB` | `1.95 ms` | `8` | Adds 10th family (`tree_lin`); uniform `1/10` + frozen line | `+18.1077 BTC` | `+15.9410 BTC` | `+3.3177 BTC` | `+2.2169 BTC` | `48.2%` |\n| **Autodrive Tier L** (`l`) | [36](part3_autodrive_and_selectors.md#l) | `42 MB` | `2.07 ms` | `8` | `Equal10` + Causal 25-Bin `MOC` (`+0.50 bp`, no `FTL`) | `+20.4112 BTC` | `+17.8730 BTC` | `+4.6010 BTC` | `+2.1283 BTC` | `53.8%` |\n| **Selector v2 Online** (`selector-online`) | [42](part3_autodrive_and_selectors.md#selector-online) | `~34 MB` | `2.19 ms` | `6–8` | `MCS` + Paired-EB + Causal `BOAhedge` + Tail `MOC` | `+21.3376 BTC` | `+18.8993 BTC` | `+5.6177 BTC` | `+2.5145 BTC` | `55.2%` |\n| **Autodrive Tier XL** (`xl`, *Incumbent*) | [35](part3_autodrive_and_selectors.md#xl) | `42 MB` | `2.17 ms` | `8` | `Equal10` + Causal 25-Bin `MOC` + 5-Copy Paper `FTL` | **`+21.6724 BTC`** | **`+20.2434 BTC`** | `+5.8857 BTC` | `+2.7112 BTC` | `56.3%` |\n| **1-Student Distilled** (`stu1`, *Unpromoted*) | [40](part3_autodrive_and_selectors.md#stu1) | `1.4 MB` | `0.45 ms` | `1` | 6-fold Homog SwiGLU (`nXL`) + Teacher `MOC` firewall | `+22.6961 BTC` | — | **`+6.9564 BTC`** | — | `53.7%` |\n| **4-Student Distilled** (`stu4`, *Unpromoted*) | [41](part3_autodrive_and_selectors.md#stu4) | `2.6 MB` | `0.22 ms` | `4` | 4-scale Homog SwiGLU (`nM..nXL`) + Teacher `MOC` | `+23.2069 BTC` | — | `+6.2340 BTC` | — | `53.9%` |\n\n### The Additive Attribution Waterfall\n\nEvery step up the shipped ladder has an exact, auditable causal delta on `L26 1 s Sum4`:\n\n$$\n\\begin{aligned}\nS_{\\text{Label Ridge}} &= +3.58\\text{ BTC} \\\\\n&\\longrightarrow S_{\\text{Tier S}} = +7.34\\text{ BTC} \\quad (\\Delta = +3.76\\text{ BTC: Teacher OOF Distillation Denoising}) \\\\\n&\\longrightarrow S_{\\text{Tier M}} = +17.99\\text{ BTC} \\quad (\\Delta = +10.65\\text{ BTC: Compiled Z2 Linear-Leaf Trees + Causal MOC}) \\\\\nS_{\\text{9-Fam Smooth Ref}} &= +17.47\\text{ BTC} \\\\\n&\\longrightarrow S_{\\text{Equal10}} = +18.11\\text{ BTC} \\quad (\\Delta = +0.64\\text{ BTC: 10th Bounded Tree Family, Zero Mix Weights}) \\\\\n&\\longrightarrow S_{\\text{Tier L}} = +20.41\\text{ BTC} \\quad (\\Delta = -0.71\\text{ BTC Static Shape} + 3.01\\text{ BTC 10 s BookClock Refresh}) \\\\\n&\\longrightarrow S_{\\text{Tier XL}} = +21.67\\text{ BTC} \\quad (\\Delta = +1.26\\text{ BTC: 5-Copy Paper Equity FTL Supervisor}).\n\\end{aligned}\n$$\n\n### Statistical Power & The 2025 Fine-Tick Regime Boundary\n\nHonest model cards report confidence intervals and failure boundaries with the same prominence as point totals:\n\n- **26-Day Statistical Resolution**: Across the 26 held-out days of `L26`, daily portfolio outcomes fluctuate with market volatility. Under a Politis–Romano stationary bootstrap, `Tier XL`'s `+4.21 BTC` gain over the 9-family continuous reference carries a 90% confidence interval of `[-1.29 .. +9.49] BTC` (`level`—meaning 26 days of volatile daily totals cannot separate a ~0.16 BTC/day improvement from zero at strict two-sided significance without paired scenario consistency checks like `Selector v2 Online`'s `17/26` wins, `t = 2.83`, and **White Reality Check** `p = 0.0812`—a bootstrap multiple-testing p-value accounting for candidate search).\n- **Volume-Capped Inversion (`Cap25 Base`)**: When our 60-second order flow is capped at `<= 25%` of observed market volume, `Tier M` (`+3.9148 BTC`, `43.6%` uncapped share) beats `Tier XL` (`+2.7112 BTC`, `56.3%` uncapped share) by **+1.20 BTC** because `Tier M`'s sparser distilled signal naturally conserves 60-second participation quota for sharp dislocations without integral phase lag.\n- **The 2025 `$0.10`-Tick Blind Read (`-1.140 BTC`)**: Pre-`2024-08-01` (including the `2023-01-30` fit day at ~$23k BTC), BitMEX XBTUSD traded on **`$0.50` ticks** (`~0.22 bp`, creating thick tick-bound queues). On `2024-08-01`, the venue **narrowed** its minimum price step 5x (`$0.50 -> $0.10`), and across 9 blind 2025 days (~$95k BTC) 1 tick was `~0.01 bp`—roughly **20x finer in relative basis points**, fragmenting top-of-book depth across micro-levels! Read once on those 9 blind 2025 days, `Tier XL` scored `-1.140 BTC` Sum4: causal output calibration (`MOC`) and threshold supervision (`FTL`) can bend scalar output curves and raise caution hurdles, yet cannot re-learn raw input queue physics across a 20x finer relative price grid.\n\n---\n\n## IV.2 — Why Honest Negative Controls Matter: Eight Failure Archetypes\n\nIn most academic papers and commercial whitepapers, ideas that fail to beat the baseline disappear into the trash bin, leaving students with the false impression that every complex equation works on the first try—and condemning future engineers to repeat the exact same dead ends. Part III preserved **seven complete negative-control and honest-exit cards (`Cards 44–50`)** plus the **`v41` student-calibration firewall (`Cards 40–41`)**. Together, they form an engineering vaccination guide against the eight most seductive traps in sequential decision AI:\n\n| # | Failure Archetype | Card & Method | What Looked Smart on Paper | What Happened on `L26` (Read Once) | Root Mathematical Cause |\n|---:|---|---|---|---|---|\n| 1 | **Redundant Upstream Clamping & Lone-Dissenter Suppression** | [Card 44 (`v43a`)](part3_autodrive_and_selectors.md#v43a) | 3-step IRLS Huber M-estimator (`delta = 1.345`, 0 free params) clamps `±17,000 bp` holiday family spikes. | `+21.6272` vs `+21.6724 BTC XL` (`-0.05 BTC`, White RC `p = 1.0000` tie) -> **Honest Exit kept `XL`**. | Downstream 25-bin `MOC` *already* clamped extreme blend spikes, while row-wise MAD treated the lone bounded tree family (`1 vs 9` correlated smooth models) as an outlier! |\n| 2 | **Integral Windup Across Clustered Alpha Bursts** | [Card 45 (`v43p`)](part3_autodrive_and_selectors.md#v43p) | Lagrange dual shadow price `lambda_t` (`eta = 0.08 bp/s`) smoothly rations rolling 60 s participation below `20%`. | Uncapped diff `0.000000 BTC`, yet `Cap25 Base` dropped `+2.71 -> +1.49 BTC` (`-1.22 BTC`, `p = 0.0312`)! | High-alpha trades arrive in clustered 10 s bursts, not steady Poisson streams; `lambda_t` wound up mid-burst and lingered high, blocking follow-on breakout waves. |\n| 3 | **Overlapping-Horizon Overconfidence & Full-Inventory Masking** | [Card 46 (`fam03q`)](part3_autodrive_and_selectors.md#fam03q) | Information-form Bayesian online linear readout (`RLS`) updates every `10 s` on matured `>= 31 s` residuals. | Untempered v1 drifted (`+17.48 BTC`); `4.1x` overlap-tempered v2 hit `+20.76 BTC` (`+0.35` vs `L`, `p = 0.52` noise). | `19–34` burst rows share one 30 s shock (`4.1x` variance inflation) AND fire *after* position is already maxed at `±$1M`: `+16%` all-rows open-loop skill was `-6%` on first-entry rows! |\n| 4 | **Single-Day Collinear Stacking & Tail-Rank Scrambling** | [Card 47 (`probnet`)](part3_autodrive_and_selectors.md#probnet) | `2 x 32` SiLU MLP + `beta`-NLL + 5 non-crossing softplus quantiles + 4-cost BCE (`Brier skill +0.040`). | Collapsed from `+20.41` (`Tier L`) to `+9.45 BTC` (`ProbNet L/XL`: `-5.29` / `-0.65 BTC`)! | 1 day has only `~144` independent top-5% clusters to constrain 3,720 weights on `0.95`-correlated inputs, and `±8` MAD clipping crushed `15-MAD` breakouts (`+1.99` vs `+2.26 bp` top-5% return). |\n| 5 | **Pessimistic 1-Sigma LCB Over-Pruning in Repeated Play** | [Card 48 (`probgate`)](part3_autodrive_and_selectors.md#probgate) | Require `P(true bin edge > cost) >= 84.13%` using 30 s cluster + 6-segment drift standard errors (`SE_k`). | `Comb` rose `+0.71 BTC`, while `Base` plunged `-4.10 BTC` and `L26 Sum4` lost `-6.52 BTC` (`+13.89 BTC`). | `Phi^-1(0.8413) = 1.0` subtracts `1.0 * SE_k` from every trade; for a bounded-stake repeat player (`~10^5` bets), risk-neutral optimum is `p* = 50%` (`z = 0`). |\n| 6 | **Two-Day Validation Mirages & Activity-Weight Stripping** | [Card 49 (`t2`)](part3_autodrive_and_selectors.md#t2) | Deduplicate contiguous 30 s bursts into 1 equal vote (`T2`) on high-fee calibration maps. | Beat `XL` by `+1.03 BTC` on 2 days (`02-01: +2.97 BTC`), then lost `-4.54 BTC` on `L26` (`HF2: +5.89 -> +1.35 BTC`)! | Clearing a `3.65 bp` hurdle physically requires high-volume bursts; collapsing each burst to 1 vote let quiet false alarms pull calibrated upper bins below `3.65 bp`. |\n| 7 | **Scope Crossing & Calibration/Controller Geometry Clash** | [Card 50 (`fusion`)](part3_autodrive_and_selectors.md#fusion) | Convex blend `(1 - alpha) e_1d + alpha e_md` of 1-day `Equal10` (`+21.67`) and multi-day `M0` (`+25.06`). | Ineligible for 1-day track AND scored `+19.34 BTC`—trailing **both** parents (`-5.72` vs `M0`, `-2.33` vs `XL`)! | Closed-loop fee utility is non-convex: 1-day `MOC`'s flat upper clamp chopped `M0`'s tail while impatient HJB exits churned `M0`'s `-0.88 bp` Bellman QVI hold band. |\n| 8 | **Second-Order Cross-Fitting Calibration Leakage** | [Cards 40–41 (`stu*`)](part3_autodrive_and_selectors.md#stu1) | Re-fit student calibration slope on 6-fold cross-fitted student predictions (`stu:`) of teacher OOF targets. | Inflated fit-day score by `+8.24 BTC` via 20–30% over-steep slopes before `tstu:` firewall caught it! | Teacher fold `T_{(-k)}` trained on block `m`'s true labels, so student fold `S_{(-m)}` trained on `T_{(-k)}` indirectly saw block `m`! Reusing the teacher's calibrator (`tstu:`) severs the loop. |\n\n> [!IMPORTANT]\n> **The Golden Rule of Negative Controls in `tradingOlivie`:** Whenever an online filter, neural stacker, or confidence gate improves an *offline proxy metric* (row MSE, global Brier score, or a 2-day check), ask three questions before celebrating:\n> 1. *Does the improvement land on **actionable first-entry timestamps**, or inside already-maxed-out inventory bursts (`fam03q`)?*\n> 2. *Does it preserve **top-5% extreme-tail rank** and **burst-activity weighting** needed to clear `3.65 bp` high-fee hurdles (`probnet`, `t2`)?*\n> 3. *Did it clear a **pre-registered gate** with stationary-bootstrap uncertainty accounted for, or is keeping the simpler incumbent (`V43-A`, `V43-P`, `shadow_lowcharge`) the honest engineering call?*\n\n---\n\n## IV.3 — Inside the Studio `auto_best` Router (`CausalEmpiricalBayesModelSelector`)\n\nWhen a user opens a historical or live day in the interactive `tradingOlivie` Studio and selects **`auto_best`** (`src/trading_olivie/webapp/model_selector.py`), the system must decide—**strictly causally, in less than half a millisecond (`0.34 ms`), with identical behavior in Python and Browser JavaScript**—which of five shipped model engines should drive the session:\n\n- `autodrive_xl` (Card 35: full 10-family + causal `MOC` + 5-copy paper `FTL` supervisor),\n- `autodrive_l` (Card 36: 10-family + causal `MOC`, zero shadow-fleet overhead),\n- `selector_v2` (Card 42: `AdaptiveMethodSelector v2` Online `MCS` + `BOAhedge` + tail-slope `MOC`),\n- `homog_de` (Part II: compact degree-1 homogeneous differential-equation specialist),\n- `onnx_cpu_fast` (Card 38 / Part I: ultra-low-latency `30 KB` linear ONNX operator).\n\n### Four Flaws in Legacy Heuristic Routing That `auto_best` Eliminated\n\nEarlier prototype routers (`select_model`) suffered from four subtle flaws that `CausalEmpiricalBayesModelSelector` systematically repaired:\n\n1. **Full-Day End-of-Day Lookahead**: Legacy code computed realized volatility across the *entire* 24-hour file (`00:00–24:00 UTC`) before choosing which model to run at `00:00 UTC`! `auto_best` slices strictly the **opening `15%` causal prefix** (`K_end = clamp(floor(0.15 * N), min(N, 64), N)`, deterministically strided to at most `25,000` ticks), observing zero post-prefix prices.\n2. **Sample-Duration Non-Invariance (`sqrt(T_hr)` Bug)**: Comparing raw cumulative variance against a fixed threshold (`rv >= 81.2`) meant a 24-hour file looked `2.45x` \"more volatile\" than a 4-hour snippet of the exact same calm market! `auto_best` normalizes diffusive variation to **per-hour bipower volatility (`hourly_bipower_vol_bps`)**.\n3. **Single-Tick Glitch Breakdown**: One corrupt feed packet (`100 bp` bad print snapped back on the next tick) squared into a `10,000 bp^2` spike in ordinary realized variance, tricking legacy rules into emergency mode. `auto_best` runs a **2-pass neighbor median despike filter** followed by **Barndorff-Nielsen–Shephard bipower variation**.\n4. **Active-Flow `onnx_cpu_fast` Spread-Crossing Drag**: On active two-sided `$0.50`-tick sessions (`synthetic_active_day`, `0.431 bp` median spread), routing low-fee `Base` sessions to `onnx_cpu_fast` lost `-0.325 BTC` via excessive comfort-band crossings where `autodrive_l` earned `+0.426 BTC`. `auto_best` penalizes linear spread-crossing drag on tight spreads and reserves `onnx_cpu_fast` for genuine jump-dominated regimes or ultra-tight latency budgets.\n\n### Step-by-Step Mathematical Pipeline of `auto_best`\n\n#### Step 1: Causal 15% Prefix Slice & 2-Pass Neighbor Glitch Despike\n\nGiven $N$ total tape events, take prefix indices $0 \\le i < K_{\\text{end}} = \\operatorname{clip}(\\lfloor 0.15 N \\rfloor, \\min(N, 64), N)$ (subsampled by stride $s = \\lceil K_{\\text{end}} / 25{,}000 \\rceil$). Any isolated midpoint print $m_i$ that jumps away from *both* immediate neighbors $m_{i-1}, m_{i+1}$ in opposite signs by more than $6\\times$ local median absolute step is replaced over two passes by $\\frac{1}{2}(m_{i-1} + m_{i+1})$.\n\n#### Step 2: Six Scale-Free Microstructure Descriptors\n\nFrom the despiked opening prefix (spanning elapsed hours $\\Delta T_{\\text{hr}} > 0$), `auto_best` extracts six physically interpretable, scale-invariant coordinates $x \\in \\mathbb{R}^6$:\n\n| Coordinate $d$ | Descriptor Name | Formula / Physical Meaning (Plain Language) |\n|---:|---|---|\n| 1 | `median_spread_bps` | $\\operatorname{median}_i\\!\\left(10^4 \\cdot \\frac{a_i - b_i}{m_i}\\right)$: typical immediate gap between best sell ($a_i$) and best buy ($b_i$) offers in basis points. |\n| 2 | `tick_binding_ratio` | $\\frac{1}{K}\\sum_i \\mathbb{I}(a_i - b_i \\le 1.05\\,\\Delta_{\\text{tick}})$: fraction of time the offer gap is pinned at a single minimum price grid step. |\n| 3 | `hourly_bipower_vol_bps` | $\\sqrt{\\frac{\\pi}{2\\,\\Delta T_{\\text{hr}}}\\sum_{i=2}^{K} \\|r_i\\|\\,\\|r_{i-1}\\|}$: continuous diffusive volatility per hour (in `bp / sqrt(hr)`), where multiplying adjacent absolute returns cancels isolated 1-tick jumps! |\n| 4 | `jump_variation_share` | $\\operatorname{clip}\\!\\left(\\frac{\\text{RV} - \\text{BV}}{\\max(\\text{RV}, \\varepsilon)}, 0, 1\\right)$: fraction of total squared price movement (`RV = sum r_i^2`) driven by discontinuous price jumps rather than smooth diffusion. |\n| 5 | `ofi_persistence` | First-order lag-1 autocorrelation $\\hat{\\rho}_1(\\text{flow}_i) \\in [-1, 1]$ of net arrival-minus-cancellation queue flow imbalance. |\n| 6 | `dual_venue_complete` | Fraction $\\in [0, 1]$ of prefix events carrying synchronized secondary reference-venue quotes. |\n\n#### Step 3: Bounded `tanh` Standardization & `DomainGate` Novelty Shrinkage\n\nEach descriptor $x_d$ is standardized against reference center $\\mu_d$ and scale $s_d$ through a smooth saturating map so no extreme crisis day can blow up linear utility weights:\n\n$$\nz_d = 2.5\\,\\tanh\\!\\left(\\frac{x_d - \\mu_d}{2.5\\,s_d}\\right) \\in (-2.5, +2.5), \\qquad \\omega_{\\text{nov}}(z) = \\exp\\!\\left(-\\frac{1}{2}\\max\\!\\big(0, \\|z\\|_2 - \\tau_{\\text{dom}}\\big)^2\\right) \\in (0, 1].\n$$\n\nWhen the opening prefix looks familiar ($\\|z\\|_2 \\le \\tau_{\\text{dom}}$), $\\omega_{\\text{nov}} = 1$ trusts the regime-conditional tilts fully; on unprecedented out-of-domain microstructure ($\\|z\\|_2 \\gg \\tau_{\\text{dom}}$), $\\omega_{\\text{nov}} \\to 0$ shrinks every model's score smoothly back toward the safe global Empirical-Bayes prior!\n\n#### Step 4: Multi-Criteria Empirical-Bayes Utility & `B = 32` Antithetic Halton QMC Stability\n\nFor each candidate model $m \\in \\{\\text{XL}, \\text{L}, \\text{SelectorV2}, \\text{HomogDE}, \\text{ONNXFast}\\}$ under user-selected fee $c_{\\text{fee}}$, wire delay $\\Delta_{\\text{wire}}$, and CPU latency budget $L_{\\text{max}}$:\n\n$$\nU_m(z) = \\mu^{\\text{prior}}_m + \\omega_{\\text{nov}}(z)\\,\\langle \\beta_m, z \\rangle - \\lambda_{\\text{risk}}\\,\\sigma^{\\text{down}}_m(c_{\\text{fee}}, \\Delta_{\\text{wire}}) - \\lambda_{\\text{lat}}\\max\\!\\left(0, \\ln\\frac{\\text{lat}_m}{L_{\\text{max}}}\\right).\n$$\n\nInstead of picking $\\arg\\max_m U_m(z)$ blindly on a knife-edge boundary, `auto_best` evaluates **deterministic `B = 32` Quasi-Monte Carlo stability**: it generates 16 low-discrepancy 6-dimensional Halton points (bases `2, 3, 5, 7, 11, 13`), maps them through Peter Acklam's rational inverse-normal approximation $\\Phi^{-1}(u)$ to obtain perturbations $+\\varepsilon_b$ paired with antithetic $-\\varepsilon_b$ ($2 \\times 16 = 32$ zero-mean balanced draws, identical to 15 decimal places in Python and Browser JS without any random-seed drift!), and requires **both**:\n\n1. **QMC Win Stability**: candidate $m^*$ wins at least $65\\%$ of the 32 perturbed prefix evaluations ($\\ge 21 / 32$), AND\n2. **Hysteresis Utility Margin**: $U_{m^*}(z) - U_{m_{\\text{safe}}}(z) \\ge 0.030$.\n\nIf either check fails on a borderline morning, `auto_best` deterministically falls back to the safe prior (`autodrive_xl` under high fees/delay, or `autodrive_l` under tight low-fee latency budgets).\n\n---\n\n## IV.4 — Complete End-to-End Minimal Reference Implementation\n\nThe ~130-line Python + NumPy module below implements the **complete core loop of `Autodrive Tier XL` from scratch**—combining sign-odd multi-family perception, `BookClock` causal maturity gating (`>= 31 s`), supported-bin `PAVA` 25-bin monotone recalibration (`10 s` refresh, `50%` prior blend), the 5-copy paper-account `FollowTheLeader` runtime supervisor (`2 h` warmup on `+0.50 bp`, `30 min` re-selection on settled causal BTC equity `c - q / m`), comfort-band impulse control with mandatory final-10-minute linear flattening, and a built-in **12:00 UTC tape-truncation causality test**.\n\nEvery line is valid, runnable Python 3 + NumPy:\n\n```python\nfrom __future__ import annotations\nimport numpy as np\n\nSHIFTS_BP = (0.00, 0.25, 0.50, 0.75, 1.00)\n\ndef pava_supported(values: np.ndarray, weights: np.ndarray) -> np.ndarray:\n    \"\"\"Pool Adjacent Violators Algorithm (non-decreasing) on strictly positive weights.\"\"\"\n    pools: list[list[float]] = []  # [weighted_sum, weight_sum, bin_count]\n    for val, w in zip(values, weights):\n        pools.append([float(val * w), float(w), 1])\n        while len(pools) >= 2:\n            s0, w0, c0 = pools[-2]\n            s1, w1, c1 = pools[-1]\n            if (s0 / w0) <= (s1 / w1):\n                break\n            pools[-2] = [s0 + s1, w0 + w1, c0 + c1]\n            pools.pop()\n    out = np.empty(len(values), dtype=np.float64)\n    pos = 0\n    for s_val, w_val, count in pools:\n        out[pos : pos + int(count)] = s_val / w_val\n        pos += int(count)\n    return out\n\ndef odd_diverse_perception(\n    x_state: np.ndarray, linear_bank: np.ndarray, tree_thresh: np.ndarray, tree_leaf: np.ndarray\n) -> np.ndarray:\n    \"\"\"Minimal Equal10-style odd perception: 9 smooth linear/tanh channels + 1 odd tree channel.\"\"\"\n    rms = np.sqrt(np.mean(x_state * x_state, axis=-1, keepdims=True) + 1e-6)\n    u = x_state / rms\n    # 9 smooth homogeneous channels + 1 bounded piecewise-constant odd tree channel\n    smooth_9 = rms * np.tanh(u @ linear_bank)  # [N, 9]\n    pos_leaf = np.sum(np.where(x_state[:, :len(tree_thresh)] > tree_thresh, tree_leaf, -tree_leaf), axis=-1, keepdims=True)\n    all_10 = np.concatenate([smooth_9, pos_leaf], axis=-1)\n    # Exact float64 uniform 1/10 average -> float32\n    return np.mean(all_10.astype(np.float64), axis=-1).astype(np.float32)\n\ndef step_comfort_band_controller(\n    curr_usd: float,\n    edge_bp: float,\n    fee_bp: float,\n    rem_day_s: float,\n    shift_bp: float = 0.0,\n    max_usd: float = 1_000_000.0,\n) -> float:\n    \"\"\"Sign-symmetric scheduled HJB comfort-band controller with final 600s flatten-to-zero.\"\"\"\n    if rem_day_s <= 0.0:\n        return 0.0\n    cap = max_usd * min(1.0, rem_day_s / 600.0)\n    # shift_bp widens the positive entry hurdle symmetrically (0.0 signal -> 0.0 position!)\n    entry_hurdle = fee_bp + 0.35 + shift_bp\n    exit_hurdle = -0.15\n    target = curr_usd\n    if edge_bp > entry_hurdle:\n        target = cap\n    elif edge_bp < -entry_hurdle:\n        target = -cap\n    elif (curr_usd > 0.0 and edge_bp < exit_hurdle) or (curr_usd < 0.0 and edge_bp > -exit_hurdle):\n        target = 0.0\n    return float(np.clip(target, -cap, cap))\n\nclass MinimalAutodriveXL:\n    \"\"\"Self-contained reference engine: Causal BookClock MOC + 5-Copy Paper FTL Supervisor.\"\"\"\n\n    def __init__(self, knots: np.ndarray, fit_y: np.ndarray, fit_w: np.ndarray, fee_bp: float = 0.50):\n        self.knots = np.asarray(knots, dtype=np.float64)\n        self.fit_y = np.asarray(fit_y, dtype=np.float64)\n        fw = np.asarray(fit_w, dtype=np.float64)\n        # Unnormalized USD-activity prior_w + supported-bin mask (selection/monotone.py:248-249)\n        self.prior_w = 0.50 * fw + 1e-4 * float(np.sum(fw))\n        self.known = np.flatnonzero(fw > 0.0)\n        self.seen_w = np.zeros_like(fw)\n        self.seen_wr = np.zeros_like(fw)\n        self.moc_y = self.fit_y.copy()\n        self.fee_bp = fee_bp\n        # Pending observations: (maturity_time_s, bin_idx, realized_return_bp, usd_weight)\n        self.maturity_queue: list[tuple[float, int, float, float]] = []\n        self.last_moc_refresh_s = -1e9\n        self.last_ftl_step_s = 7200.0\n        self.active_copy = 2  # +0.50 bp default during 7,200 s warmup\n        # 5 paper accounts: settled BTC cash c_j and USD inventory q_j\n        self.paper_cash_btc = np.zeros(5, dtype=np.float64)\n        self.paper_pos_usd = np.zeros(5, dtype=np.float64)\n        self.live_cash_btc = 0.0\n        self.live_pos_usd = 0.0\n\n    def _refresh_causal_moc(self, now_s: float) -> None:\n        if now_s - self.last_moc_refresh_s < 10.0:\n            return\n        waiting: list[tuple[float, int, float, float]] = []\n        updated = False\n        for mat_s, b_idx, r_bp, w_obs in self.maturity_queue:\n            if mat_s <= now_s:\n                self.seen_w[b_idx] += w_obs\n                self.seen_wr[b_idx] += w_obs * r_bp\n                updated = True\n            else:\n                waiting.append((mat_s, b_idx, r_bp, w_obs))\n        self.maturity_queue = waiting\n        if updated:\n            vals = (self.prior_w * self.fit_y + self.seen_wr) / (self.prior_w + self.seen_w)\n            vals[self.known] = pava_supported(vals[self.known], (self.prior_w + self.seen_w)[self.known])\n            self.moc_y = vals\n        self.last_moc_refresh_s = now_s\n\n    def on_event(\n        self, now_s: float, day_end_s: float, mid_usd: float, raw_z: float, future_30s_ret_bp: float, wire_delay_s: float = 0.005\n    ) -> float:\n        # 1. BookClock causal MOC refresh (uses ONLY observations matured >= 31 s ago)\n        self._refresh_causal_moc(now_s)\n        cal_edge_bp = float(np.interp(raw_z, self.knots, self.moc_y))\n\n        # 2. 30-minute Follow-The-Leader paper supervisor handoff after 7,200 s warmup\n        if now_s >= self.last_ftl_step_s:\n            equity_btc = self.paper_cash_btc - self.paper_pos_usd / mid_usd\n            self.active_copy = int(np.argmax(equity_btc))\n            self.last_ftl_step_s += 1800.0\n\n        # 3. Step all 5 shadow copies + live active controller with flat-end schedule\n        # Inverse-contract convention (shadow.py): fill dq adds (dq / m) - fee_btc to cash c,\n        # and open USD contracts q mark to c - q / m (closing +q sells at m -> -q / m BTC).\n        rem_s = max(0.0, day_end_s - now_s)\n        for j, shift_bp in enumerate(SHIFTS_BP):\n            new_q = step_comfort_band_controller(\n                self.paper_pos_usd[j], cal_edge_bp, self.fee_bp, rem_s, shift_bp=shift_bp\n            )\n            dq = new_q - self.paper_pos_usd[j]\n            if dq != 0.0:\n                fee_btc = abs(dq) * (self.fee_bp * 1e-4) / mid_usd\n                self.paper_cash_btc[j] += (dq / mid_usd) - fee_btc\n                self.paper_pos_usd[j] = new_q\n\n        new_live_q = step_comfort_band_controller(\n            self.live_pos_usd, cal_edge_bp, self.fee_bp, rem_s, shift_bp=SHIFTS_BP[self.active_copy]\n        )\n        dq_live = new_live_q - self.live_pos_usd\n        if dq_live != 0.0:\n            self.live_cash_btc += (dq_live / mid_usd) - abs(dq_live) * (self.fee_bp * 1e-4) / mid_usd\n            self.live_pos_usd = new_live_q\n\n        # 4. Enqueue current event's outcome to unlock strictly at max(now + 31s, now + wire + 30s)\n        mat_s = max(now_s + 31.0, now_s + wire_delay_s + 30.0)\n        bin_idx = int(np.clip(np.searchsorted(self.knots, raw_z), 0, len(self.knots) - 1))\n        self.maturity_queue.append((mat_s, bin_idx, future_30s_ret_bp, 25_000.0))\n        return self.live_pos_usd\n\ndef run_truncation_causality_check() -> None:\n    \"\"\"Confirm odd zero-signal invariance and 0.0 pre-cut discrepancy at 12:00 UTC.\"\"\"\n    for s_bp in SHIFTS_BP:\n        assert step_comfort_band_controller(0.0, 0.0, 0.50, 3600.0, shift_bp=s_bp) == 0.0\n    rng = np.random.default_rng(42)\n    n_events = 2_400\n    times_s = np.linspace(0.0, 86_400.0, n_events)\n    x_feat = rng.standard_normal((n_events, 16))\n    w_lin = rng.standard_normal((16, 9)) * 0.35\n    t_th, t_lf = np.zeros(8), rng.uniform(0.1, 0.4, size=8)\n    z_scores = 1.8 * odd_diverse_perception(x_feat, w_lin, t_th, t_lf)\n    ret_30s_bp = 0.65 * z_scores + rng.standard_normal(n_events) * 4.0\n    mids = 30_000.0 * np.exp(np.cumsum(rng.standard_normal(n_events) * 1e-4))\n    knots = np.linspace(-3.0, 3.0, 25)\n    prior_y = 0.60 * knots\n    # Realistic fit-day USD bin weights with 2 unsupported outer extended knots (= 0.0)\n    prior_w = np.array([0.0] + [250_000.0] * 23 + [0.0])\n\n    full_eng = MinimalAutodriveXL(knots, prior_y, prior_w)\n    full_pos = [full_eng.on_event(float(t), 86_400.0, float(m), float(z), float(r))\n                for t, m, z, r in zip(times_s, mids, z_scores, ret_30s_bp)]\n\n    cut_mask = times_s <= 43_200.0  # Cut tape in half at 12:00 UTC\n    cut_eng = MinimalAutodriveXL(knots, prior_y, prior_w)\n    cut_pos = [cut_eng.on_event(float(t), 86_400.0, float(m), float(z), float(r))\n               for t, m, z, r in zip(times_s[cut_mask], mids[cut_mask], z_scores[cut_mask], ret_30s_bp[cut_mask])]\n\n    max_diff = float(np.max(np.abs(np.array(full_pos[:len(cut_pos)]) - np.array(cut_pos))))\n    assert max_diff == 0.0, f\"Causality violation: {max_diff}\"\n    assert full_pos[-1] == 0.0, f\"End-of-day position not flat: {full_pos[-1]}\"\n\nif __name__ == \"__main__\":\n    run_truncation_causality_check()\n```\n\n---\n\n## IV.5 — Capstone Student Mastery Q&A\n\n**Q1: Looking across all 50 Model Cards, why did architectural diversity (`Equal10`) + online scalar output calibration (`MOC`) + 1D threshold supervision (`FTL`) beat end-to-end deep meta-learning (`ProbNet`) and online multivariate RLS (`fam03q`)?**\n\n**A1:** Because **sample complexity must match the effective number of independent feedback episodes!** One 24-hour training day contains roughly `3,000` non-overlapping 30-second windows (`~144` in the top 5% tail), and one live morning contains only `240` non-overlapping 30-second windows. That sample budget is far too small to invert a `10 x 10` nearly collinear model covariance matrix (`ProbNet`, `fam03q` multivariate rotation), yet *plenty* large enough to estimate a **monotone 1D non-decreasing curve** (`MOC` via `PAVA`, whose metric entropy is low because monotonicity forbids oscillations) and select among **five 1D scalar threshold copies** (`FTL`)! Put your high parameter count inside domain-structured *perception* families (sign-odd PDEs, SSMs, homogeneous SwiGLU, bagged trees), average them uniformly (`1/10`), and keep online adaptation low-dimensional, monotone, and causally gated.\n\n**Q2: When deploying in the real world with limited CPU or strict market-share limits, which card should an engineer actually pick?**\n\n**A2:** Match the tier to the binding physical constraint:\n- **Full CPU (`~2.2 ms`) & tick-bound `$0.50` / recorded `$0.10` regime (`L26`), uncapped**: Pick **`Autodrive Tier XL` ([Card 35](part3_autodrive_and_selectors.md#xl))** (`+21.67 BTC` 1 s, `+20.24 BTC` 3 s) or **`AdaptiveMethodSelector v2 Online` ([Card 42](part3_autodrive_and_selectors.md#selector-online))** (`+21.34 BTC`, automated catalog selection).\n- **Sub-millisecond CPU without PyTorch (`0.67 ms`, `2.2 MB`) OR strict `<= 25%` market-volume cap**: Pick **`Autodrive Tier M` ([Card 37](part3_autodrive_and_selectors.md#m))** (`+17.99 BTC` uncapped, `#2` overall `+3.91 BTC` on `Cap25 Base`).\n- **Sub-millisecond uniform neural tensor runtime (`0.22–0.45 ms`)**: Study **`tstuXL` / `tstus4` ([Cards 40–41](part3_autodrive_and_selectors.md#stu1))** with the mandatory `tstu:` teacher-calibrator firewall.\n- **Hard `20 µs` / `30 KB` embedded or jump-dominated emergency fallback**: Pick **`Autodrive Tier S` ([Card 38](part3_autodrive_and_selectors.md#s))** (`+7.34 BTC` Base-oriented linear floor).\n- **Interactive multi-regime dispatch**: Let **`Studio auto_best`** inspect the opening `15%` causal prefix and route with `B = 32` Halton QMC stability.\n\n**Q3: Why does `run_truncation_causality_check()` in Section IV.4 cut the tape in half at 12:00 UTC—what bug class does a truncation test catch that unit tests miss?**\n\n**A3:** Truncation testing is the gold-standard black-box detector for **silent temporal lookahead**! Any accidental full-array `mean()`, `std()`, `quantile()`, forward-looking `searchsorted` timestamp alignment, end-of-day volatility normalization (like legacy `select_model`!), or premature calibration update (`mat_s < now_s + 30s`) changes at least one number in `00:00–12:00 UTC` when `12:00–24:00 UTC` rows are deleted. Requiring exact `0.0` pre-cut difference across arbitrary cut times enforces physical time causality end-to-end.\n\n**Q4: `FTL` ([Card 35](part3_autodrive_and_selectors.md#xl)), `lowcharge` ([Card 39](part3_autodrive_and_selectors.md#lowcharge)), `V43-P` ([Card 45](part3_autodrive_and_selectors.md#v43p)), and `probgate` ([Card 48](part3_autodrive_and_selectors.md#probgate)) all add a dynamic nonnegative penalty $+\\Delta_t$ to the HJB positive entry hurdle—what unifying principle determines when a dynamic hurdle helps vs starves closed-loop control?**\n\n**A4:** Compare the four controllers along three exact physical properties:\n1. **Zero Benign-Regime Bias ($\\Delta_t \\to 0$ when signals agree & fills earn profit)**: `FTL` freely selects copy `0` (`+0.00 bp`) on clean trending days, and `lowcharge` ($\\tfrac{1}{2}\\sigma_{\\text{fam}}(t)$, i.e., `0.50 * sigma_fam`) vanishes whenever the 10 perception families agree—whereas `probgate` ($\\widehat{\\text{SE}}_k(t)$, i.e., `+1.0 * SE_k`) imposes a permanent positive hurdle bias against the risk-neutral $z^* = 0$ ($p^* = 50\\%$) optimum across 100,000 repeated bounded-stake bets (`-6.52 BTC`).\n2. **Timescale Separation from Clustered Alpha Bursts**: Order-book opportunities arrive in intense `10–20 s` bursts. `lowcharge` acts *instantaneously* (`0 s` lag) and `FTL` adapts on slow `30-minute` macro-windows (`>> 20 s`), whereas `V43-P`'s integral shadow price $\\lambda_t$ integrates on the *exact same* `10–60 s` timescale as a burst—staying near `0` on low-value pre-burst ticks and peaking at `+3..4 bp` right in the middle of the high-alpha breakout (`-1.22 BTC` on `Cap25 Base`)!\n3. **Closed-Loop Feedback Alignment**: `FTL` scores candidate hurdles directly on **causally settled, fee-netted paper BTC equity** (which weights actionable first-entry decisions by their true inventory-capped impact), rather than open-loop variance or volume surrogates."
  }
};
