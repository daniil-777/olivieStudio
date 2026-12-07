/* The same archived SVGs are used by the README and both Studio editions.
 * The optional HTML table reads the full-precision CSV behind the P&L figure. */
(() => {
  "use strict";
  const assets = new URL("overview-figures/", document.currentScript.src);
  const repository = "https://github.com/daniil-777/tradingOlivie/blob/main/";
  const scenarios = ["base", "higher_fees", "longer_delay", "combined_stress"];
  const copy = {
    en: {
      architecture: "Map of the Olivie Python library. Python, the command line and Studio expose market processors, the model registry, calibration, controllers and execution. Optional tools train and select models, export ONNX or C++ bundles and analyze results.",
      chart: "Net profit or loss in bitcoin for seven methods on 1 February 2023, each fitted on 30 January only. Four separate fee and delay scenarios share one scale.",
      tierPrefix: "Adaptive Execution ", full: "Open full size", source: "View source ledger", guide: "Explore the SDK source", drill: "Adaptive Execution XL method card",
      download: "Download exact values (CSV)", table: "Read chart values",
      caption: "Net BTC per account on 1 February 2023. BitMEX fees are in basis points per fill. Delays are one-way.",
      method: "Method", headers: ["Base", "Higher fees", "Longer delay", "Combined stress"],
      cost: (fee, delay) => fee + " bp · " + delay + " ms",
      trees: "Bagged trees", selector: "Online selector", loading: "Loading account values…",
      error: "The account table could not load. Open the CSV to read the values.",
    },
    ru: {
      architecture: "Карта библиотеки Olivie. Python, командная строка и Studio дают доступ к обработке данных, реестру моделей, калибровке, контроллерам и исполнению. Обучение, подбор, экспорт в ONNX или C++ и анализ результатов доступны отдельно.",
      chart: "Чистый результат в биткоинах для семи методов за 1 февраля 2023 года. Обучение только на данных 30 января. Четыре отдельных сценария комиссий и задержки даны в общей шкале.",
      tierPrefix: "Адаптивное исполнение ", full: "Открыть в полном размере", source: "Исходные результаты", guide: "Исходный код SDK", drill: "Карточка модели «Адаптивное исполнение XL»",
      download: "Скачать точные значения (CSV)", table: "Показать значения",
      caption: "Чистый результат отдельного счёта в BTC за 1 февраля 2023 года. Комиссия за сделку на BitMEX указана в базисных пунктах. Задержка дана в одну сторону.",
      method: "Метод", headers: ["Базовый", "Высокие комиссии", "Увеличенная задержка", "Оба фактора"],
      cost: (fee, delay) => fee + " б. п. · " + delay + " мс",
      trees: "Ансамбль деревьев", selector: "Онлайн-селектор", loading: "Загрузка результатов…",
      error: "Не удалось загрузить таблицу. Точные значения доступны в файле CSV.",
    },
  };
  const csvUrl = new URL("scenario-pnl.csv", assets);
  let accountsPromise;

  function loadAccounts() {
    if (!accountsPromise) {
      accountsPromise = fetch(csvUrl).then(async response => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        // The generated CSV contains identifiers, ISO dates and Decimal numbers.
        // No column contains a quoted delimiter, user text or translated labels.
        const [header, ...lines] = (await response.text()).trim().split(/\r?\n/);
        const keys = header.split(",");
        const methods = new Map();
        for (const line of lines) {
          const fields = line.split(",");
          const row = Object.fromEntries(keys.map((key, i) => [key, fields[i]]));
          if (!methods.has(row.receipt_method)) methods.set(row.receipt_method, new Map());
          methods.get(row.receipt_method).set(row.scenario, row);
        }
        return methods;
      }).catch(error => {
        accountsPromise = undefined;
        throw error;
      });
    }
    return accountsPromise;
  }

  function cell(parent, name, value, scope) {
    const el = document.createElement(name);
    el.textContent = value;
    if (scope) el.scope = scope;
    parent.append(el);
    return el;
  }

  class OverviewFigure extends HTMLElement {
    connectedCallback() {
      this.kind = this.getAttribute("kind");
      if (this.kind !== "sdk-architecture" && this.kind !== "scenario-pnl") return;
      this.setAttribute("translate", "no");
      if (!this.firstElementChild) {
        this.innerHTML = '<figure class="overview-graphic"><a data-zoom tabindex="-1" target="_blank" rel="noopener"><picture><source media="(max-width: 740px)"><img loading="lazy" decoding="async" width="1032"></picture></a><figcaption><a data-full target="_blank" rel="noopener"></a><a data-source target="_blank" rel="noopener"></a></figcaption></figure>';
        if (this.kind === "scenario-pnl") {
          const caption = this.querySelector("figcaption");
          const download = document.createElement("a");
          download.dataset.csv = "";
          download.href = csvUrl.href;
          download.download = "scenario-pnl.csv";
          caption.append(download);
          const details = document.createElement("details");
          details.innerHTML = '<summary></summary><div class="overview-values" aria-live="polite"></div>';
          details.addEventListener("toggle", () => { if (details.open) this.renderTable(); });
          this.querySelector("figure").append(details);
        } else {
          const card = document.createElement("a");
          card.dataset.xl = "";
          this.querySelector("figcaption").append(card);
        }
      }
      this.refresh = () => this.render();
      document.addEventListener("olivie:localechange", this.refresh);
      this.render();
    }

    disconnectedCallback() {
      document.removeEventListener("olivie:localechange", this.refresh);
    }

    get locale() {
      return document.documentElement.lang === "ru" ? "ru" : "en";
    }

    render() {
      const locale = this.locale;
      const t = copy[locale];
      const chart = this.kind === "scenario-pnl";
      const imageUrl = new URL(locale + "/" + this.kind + ".svg", assets).href;
      const source = this.querySelector("source");
      source.srcset = new URL(locale + "/" + this.kind + "-mobile.svg", assets).href;
      source.setAttribute("width", "394");
      source.setAttribute("height", chart ? "1356" : "1746");
      const img = this.querySelector("img");
      img.height = chart ? 573 : 879;
      img.alt = chart ? t.chart : t.architecture;
      img.src = imageUrl;
      const zoom = this.querySelector("[data-zoom]");
      zoom.href = imageUrl;
      zoom.title = t.full;
      const full = this.querySelector("[data-full]");
      full.href = imageUrl;
      full.textContent = t.full;
      const reference = this.querySelector("[data-source]");
      reference.href = chart ? repository + "benchmarks/results/autodrive_v39_v43_audited_summary.json"
        : "https://github.com/daniil-777/tradingOlivie/tree/main/src/trading_olivie";
      reference.textContent = chart ? t.source : t.guide;
      if (chart) {
        this.querySelector("[data-csv]").textContent = t.download;
        this.querySelector("summary").textContent = t.table;
        if (this.querySelector("details").open) this.renderTable();
      } else {
        const card = this.querySelector("[data-xl]");
        const url = new URL("book.html", document.baseURI);
        url.searchParams.set("lang", locale);
        url.hash = "xl";
        card.href = url;
        card.textContent = t.drill;
      }
    }

    async renderTable() {
      const target = this.querySelector(".overview-values");
      if (!target.firstChild) target.textContent = copy[this.locale].loading;
      let accounts;
      try { accounts = await loadAccounts(); }
      catch { target.textContent = copy[this.locale].error; return; }
      if (!this.isConnected) return;
      const locale = this.locale;
      const t = copy[locale];
      const amount = new Intl.NumberFormat(locale, {minimumFractionDigits:4, maximumFractionDigits:4, signDisplay:"exceptZero"});
      const fee = new Intl.NumberFormat(locale, {minimumFractionDigits:2, maximumFractionDigits:2});
      const table = document.createElement("table");
      table.createCaption().textContent = t.caption;
      const headings = table.createTHead().insertRow();
      cell(headings, "th", t.method, "col");
      const first = accounts.values().next().value;
      scenarios.forEach((scenario, i) => {
        const reference = first.get(scenario);
        const heading = cell(headings, "th", t.headers[i], "col");
        cell(heading, "small", t.cost(fee.format(Number(reference.bitmex_fee_bp)), reference.latency_ms));
      });
      const body = table.createTBody();
      for (const [id, results] of accounts) {
        const row = body.insertRow();
        const method = id === "tree_lin" ? t.trees : id === "v2_scenario_online" ? t.selector : id.replace("tier-", t.tierPrefix).replace("equal10", "Equal10");
        cell(row, "th", method, "row");
        for (const scenario of scenarios) {
          const raw = results.get(scenario).net_btc;
          const value = cell(row, "td", amount.format(Number(raw)));
          value.title = (locale === "ru" ? raw.replace(".", ",") : raw) + " BTC";
        }
      }
      target.replaceChildren(table);
    }
  }

  customElements.define("olivie-overview-figure", OverviewFigure);
})();
