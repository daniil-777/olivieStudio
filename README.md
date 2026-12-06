# Olivie Quantitative Studio

Replay a market recording, compare four execution scenarios, and select a model. The interface and the illustrated book are available in English and Russian.

[Open Studio](https://daniil-777.github.io/olivieStudio/) · [Подбор моделей](https://daniil-777.github.io/olivieStudio/index.html?lang=ru#optimizer) · [Methods book](https://daniil-777.github.io/olivieStudio/book.html?lang=en) · [Книга на русском](https://daniil-777.github.io/olivieStudio/book.html?lang=ru)

<details>
<summary>Studio tools and their data</summary>

| Tab | What you can do |
| --- | --- |
| Run Day Studio | Choose one of three sample days or upload a tape. Select a model, run the replay and inspect the four account outcomes, inventory and PnL curves. |
| Online Fine-Tune & News Lab | Fit a small signal adapter on timestamped prices, with optional news. Inspect the fit receipt, compare on a target day, exchange a bundle or download a PyTorch example. |
| Model optimizer | Rank published models under matching execution assumptions, search measured temporal-model settings, or fit and evaluate the SDK selector on dated recordings through a connected server. |
| All-Methods Benchmark | Search, sort, compare and export the catalog. Open any of the eight README tables, inspect one method across dates or compare methods on one date. |
| Next-Day Probabilistic Forecast | Choose a session, optionally add market text and examine the forecast quantiles and regime probabilities. |
| Fast Server Architecture | Inspect the serving pipeline and stored backend timings. Measure the live round-trip time of the active engine. |

The three sample tapes are synthetic. The benchmark explorer displays stored results from the published Studio catalog. Running a sample generates a separate result. [Browse the 50 method cards](https://daniil-777.github.io/olivieStudio/book.html) · [Open the Top 10 chapter](https://daniil-777.github.io/olivieStudio/book.html#chapter-g4-top-10-methods)

The Lab reports the number of eligible rows and coefficients, the actual backend and whether fitting changed the model. [Fine-tuning audit and measured timings](docs/fine-tuning-audit.md)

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

Open `http://127.0.0.1:8000/olivieStudio/`. The Pages workflow tests and publishes the same directory. [Studio source](site/) · [Browser tests](tests/browser/)

</details>
