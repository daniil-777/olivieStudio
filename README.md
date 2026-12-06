<p align="center"><a href="https://daniil-777.github.io/olivieStudio/"><img src="site/static/olivie-icon.svg" width="76" height="76" alt="Olivie"></a></p>

<h1 align="center">Olivie Studio</h1>
<p align="center">Replay trading sessions, train market signals and compare models in your browser.</p>

<p align="center">
  <a href="https://github.com/daniil-777/olivieStudio/actions/workflows/pages.yml"><img src="https://github.com/daniil-777/olivieStudio/actions/workflows/pages.yml/badge.svg?branch=main" alt="Studio build, tests and Pages deployment"></a>
  <a href="https://colab.research.google.com/github/daniil-777/olivieStudio/blob/main/notebooks/olivie-studio-quickstart.ipynb"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open the quickstart in Google Colab"></a>
</p>

<p align="center">
  <a href="https://daniil-777.github.io/olivieStudio/"><strong>Open Studio</strong></a> ·
  <a href="https://daniil-777.github.io/olivieStudio/index.html#optimizer">Model optimizer</a> ·
  <a href="https://daniil-777.github.io/olivieStudio/book.html?lang=en">Methods book</a> ·
  <a href="https://daniil-777.github.io/olivieStudio/book.html?lang=ru" lang="ru">Книга на русском</a> ·
  <a href="https://github.com/daniil-777/tradingOlivie">Python library</a>
</p>

<details>
<summary>Studio tools and their data</summary>

| Tab | What you can do |
| --- | --- |
| Run Day Studio | Choose one of three sample days or upload a tape. Select a model, run the replay and inspect four separate PnL curves. A figure above the results ledger compares seven methods on the same date. Select a method name to open its book explanation. |
| Online Fine-Tune & News Lab | Choose a training approach, upload dated prices, select a model and fit it. News modes display the time-stamped feed. Open a later target day to compare the four execution accounts and their net PnL. |
| Model optimizer | Rank published models under matching execution assumptions, search measured temporal-model settings, or fit and evaluate the SDK selector on dated recordings through a connected server. |
| All-Methods Benchmark | Search, sort, compare and export the catalog. Open any of the eight README tables, inspect one method across dates or compare methods on one date. |
| Next-Day Probabilistic Forecast | Choose a session, optionally add market text and examine the forecast quantiles and regime probabilities. |
| Fast Server Architecture | Inspect the serving pipeline and stored backend timings. Measure the live round-trip time of the active engine. |

The three sample tapes are synthetic. Run Day shows the four accounts for the recording you selected. The ranking below lists the published benchmark results and sorts them by the column you choose. [Browse the 50 method cards](https://daniil-777.github.io/olivieStudio/book.html) · [Open the Top 10 chapter](https://daniil-777.github.io/olivieStudio/book.html#chapter-g4-top-10-methods)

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

Open `http://127.0.0.1:8000/olivieStudio/` to use the development build. [Studio source](site/) · [Browser tests](tests/browser/)

</details>

<details>
<summary>Sign-in on GitHub Pages</summary>

The hosted Studio, book and market lab share a bilingual sign-in. A session lasts eight hours in the current browser. The sign-out icon beside the language control closes every open Studio tab's session.

Pages serves a sign-in screen and encrypted application files. The browser derives a key from the shared username and password and decrypts the requested files locally. The Studio source and the research already included in this repository are public. A short shared password can be guessed offline.

The Pages workflow reads `STUDIO_ACCESS_PASSWORD` from an Actions repository secret. To rotate the password, update the secret and redeploy. To exercise the same artifact locally, set the environment variable to a local test password and run the commands below. The default username is `trading`.

```sh
npm run build
npm run seal
npm run test:access
python3 -m http.server 8000 --bind 127.0.0.1 --directory build/protected
```

</details>
