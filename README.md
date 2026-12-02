# Olivie Studio

Olivie Studio is an interactive market lab. It generates repeatable fictional prices, runs three decision rules and compares four execution settings. The public method guide includes a searchable index of 50 research concepts.

[Open the market lab](https://daniil-777.github.io/olivieStudio/) · [Browse the method guide](https://daniil-777.github.io/olivieStudio/book.html)

## Run locally

```sh
node --test tests/public-demo.test.mjs
python3 -m http.server --directory public-demo 8000
```

Open `http://localhost:8000/`. Change the seed to generate a new market. The CSV contains each simulated quote, position and marked account value.

The Pages workflow publishes the six browser files listed in its build step. The earlier Studio implementation is retained in the repository under `site/`.
