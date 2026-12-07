/* Plot the recorded BTC cells from the two method ledgers on a shared zero-based scale. */
(() => {
  "use strict";

  // Each entry is a BTC-valued column in the benchmark ledger. The other sortable
  // columns (latency, participation, t-statistic, etc.) can order rows but have different units.
  const measures = {
    sum4: ["Sum4 · primary", "Sum4 · основной результат", "Four separate scenario accounts are added over each method’s recorded period.", "Сумма результатов четырёх отдельных сценарных счетов за указанный для метода период."],
    base: ["Base", "Базовый сценарий", "5 ms delay. Fees per fill on BitMEX and Deribit are 0.5 and 1 basis point, respectively.", "Задержка 5 мс. Комиссия за исполнение на BitMEX — 0,5 базисного пункта, на Deribit — 1."],
    higher_fees: ["Higher fees", "Повышенные комиссии", "5 ms delay. Fees per fill on BitMEX and Deribit are 1.75 and 5 basis points, respectively.", "Задержка 5 мс. Комиссия за исполнение на BitMEX — 1,75 базисного пункта, на Deribit — 5."],
    delay_50ms: ["50 ms delay", "Задержка 50 мс", "50 ms delay with base fees of 0.5 basis points on BitMEX and 1 on Deribit.", "Задержка 50 мс. Базовая комиссия на BitMEX — 0,5 базисного пункта, на Deribit — 1."],
    combined: ["Combined stress", "Комиссии и задержка", "50 ms delay with higher fees of 1.75 basis points on BitMEX and 5 on Deribit.", "Задержка 50 мс. Повышенная комиссия на BitMEX — 1,75 базисного пункта, на Deribit — 5."],
    hf2: ["HF2 · higher-fee accounts", "HF2 · счета с повышенными комиссиями", "Net BTC from both higher-fee scenarios, with 5 ms and 50 ms delays.", "Суммарный результат двух счетов с повышенными комиссиями при задержках 5 и 50 мс."],
    d_20230130_sum4: ["30 Jan 2023 · Sum4", "30 янв. 2023 · Sum4", "Four-account total for the January fit and development day.", "Сумма по четырём счетам за январский день обучения и разработки."],
    d_20230201_sum4: ["1 Feb 2023 · Sum4", "1 февр. 2023 · Sum4", "Four-account total for the February design day.", "Сумма по четырём счетам за февральский день, использованный при разработке."],
    pair_2day_sum4: ["Two-day pair · Sum4", "Два дня · Sum4", "Four-account total over the January fit day and the February design day.", "Сумма по четырём счетам за январский день обучения и февральский день разработки."],
    vault1_d12_sum4: ["Vault-1 D12 · Sum4", "Vault-1 D12 · Sum4", "Four-account total across 12 historical sessions with 1 s liquidity memory.", "Сумма по четырём счетам за 12 исторических сессий при времени учёта ликвидности 1 с."],
    l26_1s_sum4: ["L26 · 1 s · Sum4", "L26 · 1 с · Sum4", "Four-account total across 26 historical sessions with 1 s liquidity memory.", "Сумма по четырём счетам за 26 исторических сессий при времени учёта ликвидности 1 с."],
    l26_3s_sum4: ["L26 · 3 s · Sum4", "L26 · 3 с · Sum4", "Four-account total across 26 historical sessions with 3 s liquidity memory.", "Сумма по четырём счетам за 26 исторических сессий при времени учёта ликвидности 3 с."],
    cap25_sum4: ["Cap25 · base account", "Cap25 · базовый счёт", "Base-account net BTC with a 25% participation cap and 1 s liquidity memory.", "Результат базового счёта при ограничении доли участия в торгах до 25% и времени учёта ликвидности 1 с."],
  };
  const periods = {
    l26: ["L26 · 26 days", "L26 · 26 дней", "1 Feb 2023 – 1 Mar 2025", "01.02.2023 – 01.03.2025"],
    pair: ["Two-day pair", "Два дня", "30 Jan + 1 Feb 2023", "30.01 и 01.02.2023"],
    jan: ["Fit day", "День обучения", "30 Jan 2023", "30.01.2023"],
    feb: ["Design day", "День разработки", "1 Feb 2023", "01.02.2023"],
    d12: ["D12 · 12 days", "D12 · 12 дней", "1 Mar 2022 – 30 Jan 2023", "01.03.2022 – 30.01.2023"],
    unspecified: ["Period unreported", "Период не указан", "", ""],
  };
  const fixedPeriods = {
    d_20230130_sum4: "jan", d_20230201_sum4: "feb", pair_2day_sum4: "pair",
    vault1_d12_sum4: "d12", l26_1s_sum4: "l26", l26_3s_sum4: "l26", cap25_sum4: "l26",
  };
  const studioMeasures = Object.keys(measures).filter(key =>
    !["l26_3s_sum4", "vault1_d12_sum4", "cap25_sum4"].includes(key)
  );
  const text = {
    en: {
      curves: "Curves", bars: "Horizontal bars", view: "Chart view",
      title: "Net P&L by method", measure: "Plotted measure", order: "Sort by P&L", high: "Highest first", low: "Lowest first",
      coverage: (n, total) => `Recorded ${n} of ${total} · Missing ${total - n}`,
      legend: "Recorded periods", loading: "Loading published benchmarks…", unavailable: "The published benchmark catalog could not be loaded.",
      empty: "No methods match the current filters.", noValues: "No recorded values for this measure.",
      missing: "No published value", rows: "Methods and net profit or loss in bitcoin", axis: "Net BTC",
    },
    ru: {
      curves: "Кривые", bars: "Горизонтальные столбцы", view: "Вид графика",
      title: "Чистый финансовый результат по методам", measure: "Показатель", order: "Сортировать по результату", high: "По убыванию", low: "По возрастанию",
      coverage: (n, total) => `Есть данные для ${n} из ${total} · Без данных ${total - n}`,
      legend: "Периоды расчёта", loading: "Загружаются опубликованные результаты…", unavailable: "Не удалось загрузить каталог опубликованных результатов.",
      empty: "Нет методов, соответствующих фильтрам.", noValues: "Для выбранного показателя нет данных.",
      missing: "Нет опубликованного значения", rows: "Методы и их чистый финансовый результат в биткойнах", axis: "Результат, BTC",
    },
  };

  // The same primary/scenario columns report different periods across source ledgers.
  // Their assembler supplies the period (including any cell-specific fallback).
  function periodFor(row, metric) {
    const period = fixedPeriods[metric] ?? row.pnl_periods?.[metric] ?? row.pnl_periods?.default;
    return Object.hasOwn(periods, period) ? period : "unspecified";
  }

  function referenceDelta(method, reference) {
    // Sum4 may cover different dates. Take the reference's explicit column
    // for this method's dates, under the same price-tick convention.
    if (!reference || !method.tick_regime || method.tick_regime !== reference.tick_regime) return null;
    const column = { l26: "l26_1s_sum4", pair: "pair_2day_sum4", jan: "d_20230130_sum4", feb: "d_20230201_sum4", d12: "vault1_d12_sum4" }[periodFor(method, "sum4")];
    const baseline = reference[column];
    return Number.isFinite(method.sum4) && Number.isFinite(baseline) ? method.sum4 - baseline : null;
  }

  function scaleFor(values) {
    if (!values.length) return null;
    const low = Math.min(0, ...values), high = Math.max(0, ...values);
    if (low === high) return { low: -1, high: 1, ticks: [-1, 0, 1] };
    const target = (high - low) / 4;
    const power = 10 ** Math.floor(Math.log10(target));
    const step = [1, 2, 5, 10].find(multiple => multiple * power >= target) * power;
    const first = Math.floor(low / step), last = Math.ceil(high / step);
    const ticks = Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toPrecision(12)));
    return { low: ticks[0], high: ticks[ticks.length - 1], ticks };
  }

  function chartData(rows, metric) {
    const recorded = [];
    const presentPeriods = new Set();
    const methods = rows.map(row => {
      const value = Number.isFinite(row[metric]) ? row[metric] : null;
      const period = value === null ? null : periodFor(row, metric);
      if (value !== null) {
        recorded.push(value);
        presentPeriods.add(period);
      }
      return { id: row.id, name: row.name, value, period };
    });
    return { methods, count: recorded.length, periods: [...presentPeriods], scale: scaleFor(recorded) };
  }

  if (typeof module === "object" && module.exports) module.exports = { chartData, measures, studioMeasures, referenceDelta };
  if (typeof customElements === "undefined") return;
  window.OlivieMethodPnl = {
    referenceDelta,
    scaleFor,
    periodLabel: (row, key) => periods[periodFor(row, key)][0],
    accountDescription: (scenario, locale) => measures[scenario][locale === "ru" ? 3 : 2],
  };

  function node(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  }

  class MethodPnl extends HTMLElement {
    connectedCallback() {
      if (!this.select) {
        this.innerHTML = `
          <section class="mp-figure">
            <div class="mp-header">
              <div><h3></h3><p class="mp-description"></p></div>
              <div class="mp-view-switch" role="group">
                <button type="button" data-pnl-view="curves" aria-pressed="true"></button>
                <button type="button" data-pnl-view="bars" aria-pressed="false"></button>
              </div>
              <div class="mp-controls">
                <label><span></span><select data-pnl-metric></select></label>
                <button type="button" data-pnl-order></button>
              </div>
            </div>
            <olivie-pnl-curves></olivie-pnl-curves>
            <div class="mp-meta"><ul data-pnl-legend></ul><span data-pnl-coverage aria-live="polite"></span></div>
            <div class="mp-status" role="status"></div>
            <div data-pnl-plot tabindex="0" role="region">
              <div class="mp-axis mp-grid" aria-hidden="true"></div>
              <ol class="mp-list" role="list"></ol>
            </div>
          </section>`;
        const title = this.querySelector("h3");
        title.id = this.id + "-title";
        this.querySelector("section").setAttribute("aria-labelledby", title.id);
        this.curves = this.querySelector("olivie-pnl-curves");
        this.view = "curves";
        this.querySelector(".mp-view-switch").addEventListener("click", event => {
          const next = event.target.closest("button")?.dataset.pnlView;
          if (next && next !== this.view) {
            this.view = next;
            this.render();
          }
        });
        this.select = this.querySelector("[data-pnl-metric]");
        this.orderButton = this.querySelector("[data-pnl-order]");
        this.plot = this.querySelector("[data-pnl-plot]");
        this.measureKeys = this.id === "studio-method-pnl" ? studioMeasures : Object.keys(measures);
        this.metric = "sum4";
        this.rows = [];
        this.status = "loading";
        this.select.addEventListener("change", () => this.sort(this.select.value, "desc"));
        this.orderButton.addEventListener("click", () => {
          const reverse = this.sortKey === this.metric && this.direction === "desc";
          this.sort(this.metric, reverse ? "asc" : "desc");
        });
        this.refresh = () => this.render();
      }
      document.addEventListener("olivie:localechange", this.refresh);
      document.addEventListener("olivie:localeready", this.refresh);
      this.render();
    }

    disconnectedCallback() {
      document.removeEventListener("olivie:localechange", this.refresh);
      document.removeEventListener("olivie:localeready", this.refresh);
    }

    sort(metric, order) {
      this.dispatchEvent(new CustomEvent("olivie:pnlsort", { detail: { metric, order } }));
    }

    update(rows, sortKey, direction, status) {
      const nextMetric = this.measureKeys.includes(sortKey) ? sortKey : this.metric;
      if (sortKey !== this.sortKey || direction !== this.direction || rows[0]?.id !== this.rows[0]?.id) {
        this.plot.scrollTop = 0;
      }
      this.rows = rows;
      this.metric = nextMetric;
      if (sortKey !== this.sortKey && ["base", "higher_fees", "delay_50ms", "combined"].includes(sortKey)) {
        this.curves.account = sortKey;
      }
      this.sortKey = sortKey;
      this.direction = direction;
      this.status = status;
      this.render();
    }

    render() {
      const ru = document.documentElement.lang === "ru";
      const lang = ru ? "ru" : "en";
      const t = text[lang], index = ru ? 1 : 0;
      this.querySelector("h3").textContent = t.title;
      const showCurves = this.view === "curves";
      this.querySelector(".mp-view-switch").setAttribute("aria-label", t.view);
      for (const button of this.querySelectorAll("[data-pnl-view]")) {
        button.textContent = t[button.dataset.pnlView];
        button.setAttribute("aria-pressed", String(button.dataset.pnlView === this.view));
      }
      for (const selector of [".mp-description", ".mp-controls", ".mp-meta", ".mp-status", "[data-pnl-plot]"]) {
        this.querySelector(selector).hidden = showCurves;
      }
      this.curves.hidden = !showCurves;
      if (showCurves) {
        this.curves.update(this.rows, this.status);
        return;
      }
      const data = chartData(this.rows, this.metric);
      this.querySelector(".mp-description").textContent = measures[this.metric][index + 2];
      this.querySelector("label span").textContent = t.measure;
      const options = this.measureKeys.map(key => new Option(measures[key][index], key));
      this.select.replaceChildren(...options);
      this.select.value = this.metric;
      this.orderButton.textContent = this.sortKey !== this.metric ? t.order : this.direction === "asc" ? t.low + " ↑" : t.high + " ↓";
      this.plot.setAttribute("aria-label", t.rows);

      const legend = this.querySelector("[data-pnl-legend]");
      legend.setAttribute("aria-label", t.legend);
      legend.replaceChildren(...data.periods.map(key => {
        const info = periods[key];
        const item = node("li", "mp-period");
        item.dataset.period = key;
        item.append(node("strong", "", info[index]), node("span", "", info[index + 2]));
        return item;
      }));
      this.querySelector("[data-pnl-coverage]").textContent = this.status === "ready" ? t.coverage(data.count, this.rows.length) : "";
      const status = this.querySelector(".mp-status");
      status.textContent = this.status !== "ready" ? t[this.status] : !this.rows.length ? t.empty : !data.count ? t.noValues : "";
      status.hidden = !status.textContent;
      this.plot.hidden = this.rows.length === 0;
      const axis = this.querySelector(".mp-axis");
      axis.hidden = !data.scale;
      const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 6, signDisplay: "exceptZero" });
      const exact = new Intl.NumberFormat(lang, { maximumSignificantDigits: 17, signDisplay: "exceptZero", useGrouping: false });
      let position;
      if (data.scale) {
        const { low, high, ticks } = data.scale;
        position = value => (value - low) / (high - low) * 100;
        this.plot.style.setProperty("--mp-zero", position(0) + "%");
        const marks = node("div", "mp-ticks");
        ticks.forEach((tick, i) => {
          const mark = node("span", "", number.format(tick));
          mark.style.left = position(tick) + "%";
          if (i === 0) mark.className = "mp-start";
          if (i === ticks.length - 1) mark.className = "mp-end";
          marks.append(mark);
        });
        axis.replaceChildren(node("span", "mp-axis-name", t.axis), marks);
      }
      const list = this.querySelector(".mp-list");
      const fragment = document.createDocumentFragment();
      for (const method of data.methods) {
        const item = node("li", "mp-row mp-grid");
        item.dataset.pnlId = method.id;
        const value = method.value;
        const named = node("div", "mp-method");
        const name = window.OlivieI18n?.t(method.name) ?? method.name;
        named.append(node("strong", "", name));
        if (method.period) {
          const badge = node("small", "", periods[method.period][index]);
          badge.dataset.period = method.period;
          named.append(badge);
        }
        const track = node("div", "mp-track");
        track.setAttribute("aria-hidden", "true");
        const amount = node("span", "mp-value", value === null ? "—" : number.format(value));
        if (value === null) {
          item.dataset.pnlState = "missing";
          amount.setAttribute("aria-label", t.missing);
          amount.title = t.missing;
        } else {
          item.dataset.pnlValue = String(value);
          item.dataset.pnlState = value === 0 ? "zero" : value < 0 ? "loss" : "gain";
          const mark = node("i", "mp-bar");
          mark.style.left = position(Math.min(0, value)) + "%";
          mark.style.width = Math.abs(position(value) - position(0)) + "%";
          track.append(mark);
          // Tiny nonzero values retain their sign even when six decimals would round to zero.
          if (value !== 0 && Math.abs(value) < 0.0000005) amount.textContent = exact.format(value);
          amount.title = exact.format(value) + " BTC";
        }
        item.append(named, track, amount);
        fragment.append(item);
      }
      list.replaceChildren(fragment);
    }
  }
  customElements.define("olivie-method-pnl", MethodPnl);
})();
