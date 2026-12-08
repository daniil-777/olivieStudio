/* Chronological, single-account P&L at recorded session closes. */
(() => {
  "use strict";

  const accounts = ["base", "higher_fees", "delay_50ms", "combined"];

  function curveData(rows, history, calendar, account, measure) {
    const dates = history.calendars[calendar];
    const index = history.scenarios.indexOf(account);
    if (index < 0 || !dates || !["cumulative", "session"].includes(measure)) {
      throw new Error("Unknown P&L scenario, calendar or measure");
    }
    const counts = { full: 0, partial: 0, single: 0, unanchored: 0, missing: 0 };
    let min = 0, max = 0;
    const series = rows.map(row => {
      const record = history.methods[row.id]?.days || {};
      let sum = 0, n = 0, drawn = 0;
      const points = dates.map(day => {
        const receipt = record[day];
        const net = receipt?.[1]?.[index];
        if (!Number.isFinite(net)) {
          // After a missing date we cannot determine cumulative P&L from the common start.
          sum = null;
          return { net: null, cumulative: null, value: null, source: null };
        }
        n++;
        if (sum !== null) sum += net;
        const value = measure === "cumulative" ? sum : net;
        if (value !== null) {
          drawn++;
          min = Math.min(min, value);
          max = Math.max(max, value);
        }
        return { net, cumulative: sum, value, source: receipt[0] };
      });
      const coverage = drawn === dates.length ? "full" : drawn > 1 ? "partial" : drawn ? "single" : n ? "unanchored" : "missing";
      counts[coverage]++;
      return { id: row.id, name: row.name, tick: row.tick_regime, points, observed: n, drawn, coverage };
    });
    return { dates, series, counts, min, max };
  }

  // A missing session starts a new path segment. No missing value becomes a zero.
  function segments(points) {
    const result = [];
    let current = [];
    points.forEach(({ value }, i) => {
      if (value === null) current = [];
      else {
        if (!current.length) result.push(current);
        current.push([i, value]);
      }
    });
    return result;
  }

  if (typeof module === "object" && module.exports) module.exports = { curveData, segments };
  if (typeof customElements === "undefined") return;

  const sourceUrl = new URL("method-pnl-history.json", document.currentScript.src || document.baseURI);
  let reading;
  function loadHistory() {
    if (window.OliviePnlEmbedded) return Promise.resolve(window.OliviePnlEmbedded.history);
    if (!reading) reading = fetch(sourceUrl).then(response => {
      if (!response.ok) throw new Error("Missing dated P&L");
      return response.json();
    }).then(data => {
      if (data.version !== 1 || data.liquidity_memory_s !== 1 || !data.methods ||
          accounts.some((scenario, i) => data.scenarios?.[i] !== scenario) ||
          !["all", "task", "monthly"].every(key => data.calendars?.[key]?.length > 1)) {
        throw new Error("Unexpected dated P&L schema");
      }
      return data;
    }).catch(error => { reading = null; throw error; });
    return reading;
  }

  const copy = {
    en: {
      account: "Scenario account", accounts: ["Base", "Higher fees", "50 ms delay", "Combined stress"],
      period: "Recorded sessions", calendars: ["All recorded sessions · 27", "Task pair · 2", "Monthly evaluation · 26"],
      measure: "Measure", cumulative: "Cumulative P&L", session: "Session P&L", method: "Highlight method", all: "All methods",
      date: "Read values on", values: "Method values", name: "Method", day: "Session net, BTC", sum: "Cumulative, BTC",
      observed: "Dates recorded", source: "Source", receipt: "Replay receipt", ledger: "Dated benchmark ledger",
      tick: "Price ticks", recorded: "Recorded ticks", fixed: "Fixed $0.50", unknown: "Unreported", none: "—",
      history: "Recorded accounts", loading: "Loading dated accounts…", failed: "Dated accounts could not be loaded.", retry: "Retry",
      catalog: "The benchmark catalog could not be loaded.", empty: "No methods match the current filters.",
      noPoints: "This selection has no plottable values.", currency: "Net BTC", full: "full", partial: "partial", single: "single point", unanchored: "start missing", missing: "no dates",
      caption: "One point is one session close. The horizontal axis gives equal space to the listed sessions.",
      inclusive: "January 30 is the task’s fit day. February 1 is the design day and the first L26 session. Training scope varies by method.",
      monthly: "The 26 sessions are the first of each month from February 2023 through March 2025. The February 2023 session was also used during development.",
      cumulNote: "Each curve starts with the first session’s net P&L and stops at the first missing account.",
      scope: "Historical replay, 1 s liquidity memory. Horizontal bars include methods with aggregate totals only.",
      dataLink: "Download dated accounts (JSON)",
      zoom: "Zoom around selected date", reset: "Show full period",
      enlarge: "Enlarge chart", restore: "Restore size", memory: "Liquidity memory is 1 s.",
      dailyNote: "Each point is that session’s net P&L. Lines connect adjacent recorded sessions.",
      tally: (label, n) => n + " " + label, methods: n => n + " methods", details: n => "Method values (" + n + ")", graph: "Comparison of recorded scenario account results",
    },
    ru: {
      account: "Сценарий исполнения", accounts: ["Базовый", "Повышенные комиссии", "Задержка 50 мс", "Комиссии и задержка"],
      period: "Торговые сессии", calendars: ["Все сессии · 27", "Даты задачи · 2", "Ежемесячная оценка · 26"],
      measure: "Показатель", cumulative: "С начала периода", session: "За сессию", method: "Выделить метод", all: "Все методы",
      date: "Значения на дату", values: "Значения по методам", name: "Метод", day: "За сессию, BTC", sum: "С начала периода, BTC",
      observed: "Даты с данными", source: "Источник", receipt: "Протокол исполнения", ledger: "Реестр результатов по датам",
      tick: "Шаг цены", recorded: "По записи", fixed: "Фикс. $0,50", unknown: "Не указан", none: "—",
      history: "Результаты по сессиям", loading: "Загружаются результаты по датам…", failed: "Не удалось загрузить результаты по датам.", retry: "Повторить",
      catalog: "Не удалось загрузить каталог методов.", empty: "Нет методов, соответствующих фильтрам.",
      noPoints: "Для выбранных условий нет точек на графике.", currency: "Чистый результат, BTC",
      full: "все даты", partial: "часть дат", single: "одна точка", unanchored: "нет начальной даты", missing: "нет данных",
      caption: "Точка соответствует закрытию сессии. На горизонтальной оси сессии расположены через равные интервалы.",
      inclusive: "Для задачи обучение приходится на 30 января. 1 февраля — день разработки и первая сессия L26. Период обучения зависит от метода.",
      monthly: "В выборку входят 26 сессий за первое число каждого месяца с февраля 2023 г. по март 2025 г. Сессию февраля 2023 г. также использовали при разработке.",
      cumulNote: "Накопление начинается с результата первой сессии и прерывается при первом пропуске данных.",
      scope: "В историческом воспроизведении ликвидность учитывается в течение 1 с. На диаграмме с полосами также видны методы, для которых опубликованы только итоги периода.",
      dataLink: "Скачать результаты по датам (JSON)",
      zoom: "Увеличить у выбранной даты", reset: "Показать весь период",
      enlarge: "Увеличить график", restore: "Обычный размер", memory: "Память ликвидности — 1 с.",
      shortNames: { "Bagged trees": "Ансамбль деревьев", "Online selector": "Онлайн-селектор" },
      dailyNote: "Точка показывает чистый результат за одну сессию. Линия соединяет соседние сессии при наличии данных.",
      tally: (label, n) => label + " — " + n, methods: n => "Методов — " + n, details: n => "Значения по методам (" + n + ")", graph: "Сравнение результатов методов по одному сценарию",
    },
  };

  const svgNS = "http://www.w3.org/2000/svg";
  function svgNode(tag, attributes, label) {
    const el = document.createElementNS(svgNS, tag);
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
    if (label !== undefined) el.textContent = label;
    return el;
  }
  function options(select, choices, value) {
    // Preserve the focused native control across language and filter changes.
    select.replaceChildren(...choices.map(([key, label]) => new Option(label, key)));
    select.value = value;
  }
  function centeredRange(dates, day, span) {
    const start = Math.max(0, Math.min(dates.length - 1 - span, dates.indexOf(day) - Math.floor(span / 2)));
    return [start, start + span];
  }

  // Give the seven reference methods different, stable colours in both charts.
  const referenceColors = {
    tree_lin_v38: "--mp-tree", equal10_v39: "--mp-equal",
    autodrive_s_v40: "--mp-small", autodrive_m_v40: "--mp-medium",
    autodrive_l_v40: "--mp-large", autodrive_xl_v40: "--mp-xl",
    selector_v2_scenario_online_v41: "--mp-online",
  };
  const lineColor = id => {
    if (Object.hasOwn(referenceColors, id)) return "var(" + referenceColors[id] + ")";
    let hash = 0;
    for (const char of id) hash = (Math.imul(31, hash) + char.charCodeAt(0)) | 0;
    const palette = ["--accent-blue-ink", "--pos-ink", "--neg-ink", "--purple-accent",
      "--warn-ink", "--mp-aqua", "--mp-indigo", "--mp-rose"];
    return "var(" + palette[Math.abs(hash) % palette.length] + ")";
  };

  class PnlCurves extends HTMLElement {
    connectedCallback() {
      if (!this.firstElementChild) {
        this.innerHTML = `<div class="mp-curve-controls">
          <label><span data-label="account"></span><select data-curve-account></select></label>
          <label><span data-label="period"></span><select data-curve-calendar></select></label>
          <label><span data-label="measure"></span><select data-curve-measure></select></label>
        </div><div class="mp-curve-coverage" data-curve-coverage aria-live="polite"></div>
        <div data-curve-message role="status"></div><button type="button" data-curve-retry hidden></button>
        <div data-curve-content>
          <div class="mp-curve-readers"><label><span data-label="method"></span><select data-curve-method></select></label>
            <label><span data-label="date"></span><select data-curve-day></select></label></div>
          <div class="mp-explore-actions"><button type="button" data-overview-zoom></button><button type="button" data-overview-reset></button><button type="button" data-overview-enlarge aria-pressed="false"></button></div>
          <svg class="mp-curve-svg" data-curve-svg role="img"></svg><output class="mp-hover" data-overview-value></output><div class="mp-method-key" data-method-key></div>
          <p class="mp-curve-caption"></p><p class="mp-curve-selected" data-overview-selection aria-live="polite"></p>
          <details class="mp-curve-details"><summary></summary><div class="mp-curve-table"></div><a data-curve-source download="method-pnl-history.json"></a></details>
          <olivie-intraday-pnl></olivie-intraday-pnl>
        </div>`;
        this.rows = [];
        this.catalogStatus = "loading";
        this.account = this.dataset.account || "base";
        this.calendar = this.hasAttribute("reference") ? "monthly" : "all";
        this.measure = "cumulative";
        this.selectedMethod = "";
        this.day = this.dataset.day || "2023-02-01";
        this.accountSelect = this.querySelector("[data-curve-account]");
        this.calendarSelect = this.querySelector("[data-curve-calendar]");
        this.measureSelect = this.querySelector("[data-curve-measure]");
        this.methodSelect = this.querySelector("[data-curve-method]");
        this.daySelect = this.querySelector("[data-curve-day]");
        this.svg = this.querySelector("svg");
        this.addEventListener("change", event => {
          const select = event.target;
          if (select.closest("olivie-intraday-pnl")) return;
          if (select === this.accountSelect) {
            this.account = select.value;
            this.dispatchEvent(new CustomEvent("olivie:pnlsort", { bubbles: true, detail: { metric: this.account, order: "desc" } }));
          } else if (select === this.calendarSelect) {
            this.calendar = select.value;
            this.windowRange = null;
          } else if (select === this.measureSelect) this.measure = select.value;
          else if (select === this.methodSelect) this.selectedMethod = select.value;
          else if (select === this.daySelect) this.day = select.value;
          this.render();
        });
        this.addEventListener("olivie:sessionday", event => {
          this.day = event.detail;
          this.render();
        });
        this.querySelector("[data-overview-zoom]").onclick = () => {
          const dates = this.data.dates;
          const [first, last] = this.windowRange || [0, dates.length - 1];
          this.windowRange = centeredRange(dates, this.day, Math.max(1, Math.ceil((last - first) / 2)));
          this.draw();
        };
        this.querySelector("[data-overview-enlarge]").onclick = () => {
          this.enlarged = !this.enlarged;
          this.draw();
        };
        this.querySelector("[data-overview-reset]").onclick = () => {
          this.windowRange = null;
          this.draw();
        };
        const hoverValue = this.querySelector("[data-overview-value]");
        this.svg.addEventListener("pointermove", event => {
          const hit = event.target.closest("[data-curve-id]");
          hoverValue.textContent = "";
          if (!hit || !this.graphInfo) return;
          const { left, right, width, first, last } = this.graphInfo;
          const bounds = this.svg.getBoundingClientRect();
          const localX = (event.clientX - bounds.left) * width / bounds.width;
          const fraction = Math.min(1, Math.max(0, (localX - left) / (right - left)));
          const index = first + Math.round(fraction * (last - first));
          const method = this.data.series.find(row => row.id === hit.dataset.curveId);
          const value = method?.points[index].value;
          if (value == null) return;
          hoverValue.textContent = [
            window.OlivieI18n?.t(method.name) ?? method.name,
            this.formatDay(this.data.dates[index]),
            this.fmt(value) + " BTC",
          ].join(" · ");
        });
        this.svg.addEventListener("pointerleave", () => { hoverValue.textContent = ""; });
        const toggleMethod = id => {
          if (!id) return;
          this.selectedMethod = this.selectedMethod === id ? "" : id;
          this.render();
        };
        this.svg.addEventListener("click", event => {
          const stamp = event.target.closest("[data-day]")?.dataset.day;
          if (stamp) this.day = stamp;
          toggleMethod(event.target.closest("[data-curve-id]")?.dataset.curveId);
        });
        this.querySelector("[data-method-key]").addEventListener("click", event => {
          toggleMethod(event.target.closest("button")?.dataset.keyMethod);
        });
        this.querySelector("details").addEventListener("toggle", () => this.renderValues());
        this.querySelector("[data-curve-retry]").addEventListener("click", () => this.read());
        this.read();
      }
      if (typeof ResizeObserver === "function") {
        this.resizeObserver = new ResizeObserver(([entry]) => {
          const width = Math.round(entry.contentRect.width);
          if (!width) {
            this.graphWidth = 0;
            return;
          }
          if (width === this.graphWidth) return;
          this.graphWidth = width;
          // draw() can change the observed SVG's height at the compact breakpoint.
          // Apply it in the next frame, after the browser has delivered this resize.
          if (!this.resizeFrame) {
            this.resizeFrame = requestAnimationFrame(() => {
              this.resizeFrame = 0;
              this.draw();
              this.querySelector("olivie-intraday-pnl")?.draw();
            });
          }
        });
        this.resizeObserver.observe(this.svg);
      }
    }

    disconnectedCallback() {
      this.resizeObserver?.disconnect();
      if (this.resizeFrame) cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = 0;
      this.graphWidth = 0;
    }

    async read() {
      this.failed = false;
      this.render();
      try {
        this.history = await loadHistory();
        if (this.hasAttribute("reference")) {
          this.rows = this.history.reference_methods.map(id => ({id, ...this.history.methods[id]}));
          this.catalogStatus = "ready";
        }
      }
      catch { this.failed = true; }
      this.render();
    }

    update(rows, status) {
      this.rows = rows;
      this.catalogStatus = status;
      this.render();
    }

    render() {
      if (this.hidden || !this.svg) return;
      this.locale = document.documentElement.lang === "ru" ? "ru" : "en";
      const t = this.t = copy[this.locale];
      this.number = new Intl.NumberFormat(this.locale, { maximumFractionDigits: 6, signDisplay: "exceptZero" });
      this.querySelectorAll("[data-label]").forEach(el => { el.textContent = t[el.dataset.label]; });
      options(this.accountSelect, accounts.map((key, i) => [key, t.accounts[i]]), this.account);
      this.calendarSelect.closest("label").hidden = this.hasAttribute("reference");
      options(this.calendarSelect, ["all", "task", "monthly"].map((key, i) => [key, t.calendars[i]]), this.calendar);
      options(this.measureSelect, ["cumulative", "session"].map(key => [key, t[key]]), this.measure);
      const retry = this.querySelector("[data-curve-retry]");
      retry.hidden = !this.failed;
      retry.textContent = t.retry;
      const content = this.querySelector("[data-curve-content]");
      const ready = this.history && this.catalogStatus === "ready" && this.rows.length > 0;
      content.hidden = !ready;
      const message = this.querySelector("[data-curve-message]");
      const coverage = this.querySelector("[data-curve-coverage]");
      if (!ready) {
        this.data = null;
        coverage.textContent = "";
        message.textContent = this.catalogStatus === "unavailable" ? t.catalog : this.failed ? t.failed : this.catalogStatus === "ready" && !this.rows.length ? t.empty : t.loading;
        return;
      }
      this.data = curveData(this.rows, this.history, this.calendar, this.account, this.measure);
      const { counts, dates, series } = this.data;
      if (!series.some(row => row.id === this.selectedMethod)) this.selectedMethod = "";
      if (!dates.includes(this.day)) this.day = dates[dates.length - 1];
      coverage.textContent = [t.methods(series.length), ...Object.entries(counts).filter(([, n]) => n > 0).map(([k, n]) => t.tally(t[k], n))].join(" · ");
      for (const [key, value] of Object.entries(counts)) coverage.dataset[key] = value;
      message.textContent = counts.missing + counts.unanchored === series.length ? t.noPoints : "";
      const name = row => window.OlivieI18n?.t(row.name) ?? row.name;
      options(this.methodSelect, [["", t.all], ...series.map(row => [row.id, name(row)])], this.selectedMethod);
      options(this.daySelect, dates.map(day => [day, this.formatDay(day)]), this.day);
      const legend = this.querySelector("[data-method-key]");
      legend.replaceChildren();
      if (series.length <= 12) {
        for (const row of series.filter(row => row.drawn)) {
          const button = document.createElement("button");
          button.type = "button";
          button.dataset.keyMethod = row.id;
          button.setAttribute("aria-pressed", String(this.selectedMethod === row.id));
          button.style.setProperty("--key-color", lineColor(row.id));
          const shortName = this.history.methods[row.id]?.short_name || name(row).split(" (")[0];
          button.textContent = t.shortNames?.[shortName] ?? shortName;
          button.title = name(row);
          legend.append(button);
        }
      }
      // An explicit date change keeps the selected session inside the visible period.
      const selectedIndex = dates.indexOf(this.day);
      if (this.windowRange && (selectedIndex < this.windowRange[0] || selectedIndex > this.windowRange[1])) {
        const span = this.windowRange[1] - this.windowRange[0];
        this.windowRange = centeredRange(dates, this.day, span);
      }
      const scopeNote = this.calendar === "monthly" ? t.monthly : t.inclusive;
      this.querySelector("[data-overview-zoom]").textContent = t.zoom;
      this.querySelector("[data-overview-reset]").textContent = t.reset;
      this.querySelector("olivie-intraday-pnl").update({
        rows: series.map(row => ({ ...row, name: name(row) })),
        dates, day: this.day, account: this.account, locale: this.locale,
        model: this.selectedMethod, formatDay: day => this.formatDay(day), color: lineColor,
      });
      this.querySelector(".mp-curve-caption").textContent = [
        window.OlivieMethodPnl.accountDescription(this.account, this.locale), t.caption, scopeNote,
        this.measure === "session" ? t.dailyNote : t.cumulNote,
        this.hasAttribute("reference") ? t.memory : t.scope,
      ].join(" ");
      const source = this.querySelector("[data-curve-source]");
      source.hidden = Boolean(window.OliviePnlEmbedded);
      if (!source.hidden) source.href = sourceUrl;
      source.textContent = t.dataLink;
      this.querySelector("summary").textContent = t.details(series.length);
      const selected = series.find(row => row.id === this.selectedMethod);
      const pt = selected?.points[dates.indexOf(this.day)];
      this.querySelector("[data-overview-selection]").textContent = selected ? [name(selected), this.formatDay(this.day), t.day + " " + this.fmt(pt.net), t.sum + " " + this.fmt(pt.cumulative)].join(" · ") : "";
      this.draw();
      this.renderValues();
    }

    fmt(value) { return value === null ? this.t.none : this.number.format(value); }
    formatDay(day) {
      this.dateFormatter ||= {};
      this.dateFormatter[this.locale] ||= new Intl.DateTimeFormat(this.locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
      return this.dateFormatter[this.locale].format(new Date(day + "T00:00:00Z"));
    }

    draw() {
      if (!this.data || this.hidden) return;
      // Both Studio tabs stay mounted. Build the SVG when its tab has a viewport.
      // ResizeObserver redraws at the actual width when the reader opens the tab.
      const width = this.svg.clientWidth;
      if (!width) return;
      const { series, dates } = this.data;
      let { min, max } = this.data;
      if (this.windowRange) {
        const [start, end] = this.windowRange;
        const visible = series.flatMap(row => row.points.slice(start, end + 1).map(point => point.value)).filter(Number.isFinite);
        if (visible.length) {
          min = Math.min(...visible);
          max = Math.max(...visible);
        }
      }
      const t = this.t;
      const sizeButton = this.querySelector("[data-overview-enlarge]");
      sizeButton.textContent = this.enlarged ? t.restore : t.enlarge;
      sizeButton.setAttribute("aria-pressed", String(Boolean(this.enlarged)));
      const height = this.enlarged ? Math.max(360, Math.round(window.innerHeight * .72)) : width < 550 ? 225 : 288;
      const left = width < 400 ? 40 : 48, right = 12, top = 24, bottom = height - 32;
      const delta = max - min || 1;
      const lo = min - delta * .055, hi = max + delta * .07;
      const [first, last] = this.windowRange || [0, dates.length - 1];
      this.graphInfo = { left, right: width - right, width, first, last };
      this.querySelector("[data-overview-reset]").disabled = !this.windowRange;
      this.querySelector("[data-overview-zoom]").disabled = last - first <= 1;
      const x = i => left + (width - left - right) * (i - first) / (last - first);
      const y = value => top + (hi - value) / (hi - lo) * (bottom - top);
      this.svg.setAttribute("viewBox", [0, 0, width, height].join(" "));
      this.svg.setAttribute("height", height);
      this.svg.setAttribute("aria-label", [t.graph, t.accounts[accounts.indexOf(this.account)], t[this.measure]].join(" · "));
      const fragment = document.createDocumentFragment();
      fragment.append(svgNode("text", { x: 1, y: 13 }, t.currency));
      // Match the horizontal chart's evenly spaced units and keep the plotted range tight.
      const ticks = window.OlivieMethodPnl.scaleFor([lo, hi], false).ticks.filter(tick => tick >= lo && tick <= hi);
      for (const tick of ticks) {
        const position = y(tick);
        fragment.append(svgNode("line", { x1: left, x2: width - right, y1: position, y2: position, class: tick === 0 ? "mp-zero-line" : "mp-grid-line" }));
        fragment.append(svgNode("text", { x: left - 5, y: position + 3, "text-anchor": "end" }, new Intl.NumberFormat(this.locale, { maximumFractionDigits: 2 }).format(tick)));
      }
      const selectedAt = dates.indexOf(this.day);
      if (selectedAt >= first && selectedAt <= last) fragment.append(svgNode("line", { x1: x(selectedAt), x2: x(selectedAt), y1: top, y2: bottom, class: "mp-date-line" }));
      const groups = [...series].sort((a, b) => Number(a.id === this.selectedMethod) - Number(b.id === this.selectedMethod));
      for (const method of groups) {
        if (!method.drawn) continue;
        const chosen = method.id === this.selectedMethod;
        const group = svgNode("g", { "data-curve-id": method.id, "data-drawn": method.drawn, stroke: lineColor(method.id), class: chosen ? "is-chosen" : this.selectedMethod ? "is-muted" : "" });
        group.append(svgNode("title", {}, window.OlivieI18n?.t(method.name) ?? method.name));
        for (const segment of segments(method.points)) {
          const run = segment.filter(([i]) => i >= first && i <= last);
          if (!run.length) continue;
          if (run.length > 1) {
            const path = run.map(([i, value], j) => (j ? "L" : "M") + x(i).toFixed(2) + "," + y(value).toFixed(2)).join(" ");
            group.append(svgNode("path", { d: path, fill: "none", "data-points": run.length }));
          }
          // Endpoints identify partial runs and isolated observations. A highlighted line
          // exposes every measured close at full contrast.
          const marks = chosen ? run : run.length === 1 ? run : [run[0], run[run.length - 1]];
          for (const [i, value] of marks) {
            const dot = svgNode("circle", { cx: x(i), cy: y(value), r: chosen ? 3.2 : 2.0, fill: lineColor(method.id), "data-day": dates[i] });
            dot.append(svgNode("title", {}, this.formatDay(dates[i]) + " · " + this.fmt(value) + " BTC"));
            group.append(dot);
          }
        }
        fragment.append(group);
      }
      const indices = width > 520 && last-first > 3 ? [first, Math.floor((first+last)/2), last] : [first,last];
      for (const index of indices) {
        const anchor = index === first ? "start" : index === last ? "end" : "middle";
        fragment.append(svgNode("text", { x: x(index), y: height - 9, "text-anchor": anchor }, this.formatDay(dates[index])));
      }
      this.svg.replaceChildren(fragment);
    }

    renderValues() {
      const details = this.querySelector("details");
      if (!details?.open || !this.data || this.hidden) return;
      const t = this.t;
      const table = document.createElement("table");
      table.setAttribute("aria-label", t.values + " · " + this.formatDay(this.day));
      const header = table.createTHead().insertRow();
      for (const caption of [t.name, t.day, t.sum, t.observed, t.source, t.tick]) {
        const th = document.createElement("th"); th.scope = "col"; th.textContent = caption; header.append(th);
      }
      const body = table.createTBody();
      const dayIndex = this.data.dates.indexOf(this.day);
      for (const method of this.data.series) {
        const row = body.insertRow(); row.dataset.curveRow = method.id;
        const pt = method.points[dayIndex];
        const name = document.createElement("th");
        name.scope = "row"; name.textContent = window.OlivieI18n?.t(method.name) ?? method.name; row.append(name);
        for (const value of [pt.net, pt.cumulative]) {
          const cell = row.insertCell(); cell.textContent = this.fmt(value);
          if (value !== null) { cell.dataset.btc = String(value); cell.title = String(value) + " BTC"; }
        }
        row.insertCell().textContent = method.observed + " / " + this.data.dates.length;
        row.insertCell().textContent = t[pt.source] ?? t.none;
        row.insertCell().textContent = method.tick === "recorded" ? t.recorded : method.tick === "fixed_050" ? t.fixed : t.unknown;
      }
      this.querySelector(".mp-curve-table").replaceChildren(table);
    }
  }
  customElements.define("olivie-pnl-curves", PnlCurves);
})();
