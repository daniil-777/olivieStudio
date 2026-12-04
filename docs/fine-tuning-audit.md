# What the Fine-Tune Lab fits

## Train from scratch

Choose **From scratch** under Training start and select a market-only one-day or multi-day input. The browser worker starts the six order-book signal weights at zero and runs mini-batch momentum SGD. The comparison family supplies the replay baseline. The standard run has a two-minute training budget. A five-second check and a four-minute run are also available.

The live status reports optimizer updates and losses. Only the opening fit rows supply gradients and feature scales. A later selection window chooses the checkpoint by prediction loss. The exported model can replay a separate target session and be promoted to Run Day Studio. Stopping a run discards its unfinished model.

A fit that finishes in a few milliseconds is plausible on the sample tapes. Selecting a family supplies a starting coefficient vector. The Lab fits a linear signal head and then selects how much of that fit to keep. The research strategies with names such as Autodrive XL and N6 have their own weights, training code and evaluation records. Their network weights stay frozen during a Lab fit. [Browser solver](../site/static/finetune-news-engine.js)

## Measured workload

These measurements used the v2.5.4 Studio on an Apple M3 Pro, Chromium, and the N6 family prior. Each time is the median of three warm manual runs after the first run of that mode. News used the bundled records. Worker time covers parsing or generating the tape, feature construction, fitting and selection. The round trip also includes worker messaging and scheduling. The Lab times the subsequent target-day comparison separately.

| Mode | Synthetic primary snapshots | Fit rows | Selection rows with complete targets | Active coefficients | Worker | Worker round trip |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| One day, market | 1,080 | 756 | 214 | 6 | 1.9 ms | 15.4 ms |
| Three days, market | 3,240 | 2,156 | 1,078 | 6 | 4.3 ms | 14.6 ms |
| One day, market and news | 1,080 | 756 | 214 | 10 | 3.8 ms | 16.3 ms |
| Three days, market and news | 3,240 | 2,156 | 1,078 | 10 | 6.5 ms | 16.9 ms |

The browser builds a matrix with at most ten columns and solves one regularized least-squares problem. Additional small solves estimate effective degrees of freedom. It tries nine blends of the fitted coefficients and the prior, including the prior itself, and checks execution gates in a four-account simulator. Each point on the chart corresponds to one candidate blend or the selected result.

The local Python server uses a separate NumPy implementation with four iteratively reweighted ridge passes and a Huber loss. It enables eight market coefficients, or ten with news. Its synthetic one-day preset contained 960 snapshots and its three-day preset contained 2,520. The corresponding median engine times were 203 ms and 929 ms without news, and 232 ms and 1,065 ms with news. On these four native runs selection changed execution gates and kept the starting signal coefficients. The two implementations use different features, targets, generators and selection grids. Their absolute times and PnL do not measure a CPU-versus-GPU speedup.

## Reading a fit

- **Inputs.** The receipt identifies a generated preset or uploaded tape and counts primary observations separately from rows eligible for fitting. The worker retains up to 4,096 valid quotes per day, including both endpoints. A timestamped tape with observed prices is required to fit an uploaded session. In a mid-only tape, the midpoint is observed and the spread is approximated.
- **Targets.** The browser uses the last quote observed by 90 seconds after each decision. A row has a target only if the recording extends through that horizon. The native head uses two forward marks in observation steps and also drops incomplete targets.
- **Selection.** One day uses an opening fit window, an embargo and a final selection window. With several days, only earlier dates supply ridge rows. The final date selects the blend and gates. Selection PnL can look favorable because it helped choose the settings. The A/B panel reports per-scenario outcomes in a separate quote-based simulator and identifies earlier or overlapping targets.
- **Provenance.** News modes encode order-book information and dated article features. The published archive includes curated examples with illustrative receipt times. An uncovered date has no archive input. Choosing Colab offers a separate PyTorch notebook. Its default data are synthetic, and a local Studio fit still reports its actual CPU backend.
- **Results.** A fit can change signal coefficients, change only gates or retain the prior. Its weights checksum identifies the exported parameter values. Changing a fit input clears the previous export. An unavailable engine reports a failure. Promoting a model shows the four measured target-day equity traces.

## Checks behind this release

The previous UI could manufacture a fit, a prediction or a news response when a worker command was missing. It could also label a CPU fit with the requested export environment. The release removes those paths. It also corrects the multi-day split, fabricated session times and dates, incomplete targets, delayed fills and gate-only retention reporting.

The regression tests repeat identical uploads, reverse the price signal under the same filename, alter only the selection day, and perturb future quotes. They check fitted coefficients, the selected checksum, the four equity traces and inventory. Browser tests exercise actual file upload, a missing fit command, opening the Lab while the engine starts, a settings change during a run, an incomplete replay followed by a successful retry, model exchange and all five Gemini tabs. [Numerical regression tests](../tests/finetune.test.mjs) · [Browser workflows](../tests/browser/studio.spec.mjs)

These measurements and tests use synthetic inputs. Historical benchmark tables have their own execution assumptions and published provenance. This audit supplies no new historical strategy returns.
