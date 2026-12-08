/* Intraday marked equity. A ledger-only method contributes exactly one closing marker. */
(() => {
  "use strict";
  if (typeof customElements === "undefined") return;
  const root = new URL(".", document.currentScript?.src || document.baseURI);
  const reads = new Map();
  const ns = "http://www.w3.org/2000/svg";
  const el = (tag, attrs = {}, text) => {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const clock = (seconds) => new Date(seconds * 1000).toISOString().slice(11, 16);
  const copy = {
    en: {
      title: "Intraday PnL by method",
      day: "Session date",
      reset: "Show full session",
      zoom: "Zoom in",
      enlarge: "Enlarge chart",
      shrink: "Restore size",
      load: "Loading recorded equity…",
      failure: "Could not load the intraday records.",
      retry: "Retry",
      hint: "Drag across the plot to zoom. Hover over a line to inspect the nearest recorded sample. Lines retain the first and last samples and the high and low of each ten-minute interval. An open circle at the session cutoff shows a method with a closing balance only.",
      unit: "Net PnL (BTC)",
      close: "closing balance only",
      atClose: "Net at close",
      portfolio: (count, minutes) => `Equal allocation across ${count} expert accounts · recorded every ${minutes} min`,
      sameReceipt: (method) => "Identical execution receipt and fills · " + method,
      noMethod: "No recorded account for this date",
      ticks: { recorded: "recorded price ticks", fixed_050: "fixed $0.50 price ticks" },
      time: "Time (UTC)",
      none: "No recorded PnL for these methods on this date.",
      coverage: (paths, closes, missing) =>
        paths + " trajectories · " + closes + " closing balances only · " + missing + " without a record"
    },
    ru: {
      title: "Внутридневной результат по методам",
      day: "Дата сессии",
      reset: "Показать всю сессию",
      zoom: "Увеличить фрагмент",
      enlarge: "Увеличить график",
      shrink: "Обычный размер",
      load: "Загрузка внутридневных данных…",
      failure: "Не удалось загрузить внутридневные данные.",
      retry: "Повторить",
      hint: "Выделите интервал мышью для увеличения. Наведите указатель на линию, чтобы увидеть ближайшее наблюдение. Линии сохраняют первое и последнее наблюдения, а также минимум и максимум каждого десятиминутного интервала. Пустой кружок в конце сессии означает, что известен только итог.",
      unit: "Чистый результат (BTC)",
      close: "только итог сессии",
      atClose: "Итог сессии",
      portfolio: (count, minutes) => `Равные доли в счетах экспертов (${count}) · наблюдения каждые ${minutes} мин`,
      sameReceipt: (method) => "Совпадают отчёт об исполнении и все сделки · " + method,
      noMethod: "В эту дату нет данных по счёту",
      ticks: { recorded: "фактический шаг цены", fixed_050: "фиксированный шаг цены $0,50" },
      time: "Время (UTC)",
      none: "Для этих методов нет данных за выбранную дату.",
      coverage: (paths, closes, missing) =>
        "Внутридневных кривых — " +
        paths +
        " · Только итог сессии — " +
        closes +
        " · Без данных — " +
        missing
    }
  };
  async function read(day) {
    const embedded = window.OliviePnlEmbedded;
    if (embedded) {
      if (!embedded.sessions[day]) throw new Error("Missing embedded session");
      return embedded.sessions[day];
    }
    if (!reads.has(day)) {
      reads.set(
        day,
        fetch(new URL("pnl-sessions/" + day + ".json", root))
          .then(async (response) => {
            if (!response.ok) throw new Error("Missing session");
            const packet = await response.json();
            if (packet.day !== day || packet.version !== 1 || !packet.methods)
              throw new Error("Invalid session");
            return packet;
          })
          .catch((error) => {
            reads.delete(day);
            throw error;
          })
      );
    }
    return reads.get(day);
  }
  function nearest(points, seconds) {
    let low = 0,
      high = points.length - 1;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (points[middle][0] < seconds) low = middle + 1;
      else high = middle;
    }
    return low && seconds - points[low - 1][0] < points[low][0] - seconds
      ? points[low - 1]
      : points[low];
  }

  class Intraday extends HTMLElement {
    connectedCallback() {
      if (this.graph) return;
      this.innerHTML = `<section class="mp-intraday"><h4></h4>
        <div class="mp-curve-readers mp-intraday-controls"><label><span></span><select data-session-day></select></label>
        <button type="button" data-session-zoom></button><button type="button" data-session-reset></button><button type="button" data-session-enlarge aria-pressed="false"></button></div>
        <p data-session-status class="mp-curve-coverage" role="status"></p><button type="button" data-session-retry hidden></button>
        <svg class="mp-curve-svg" data-session-svg role="img"></svg><output class="mp-hover" data-session-value></output>
        <p data-session-selection class="mp-curve-selected"></p><p class="mp-curve-caption"></p></section>`;
      this.graph = this.querySelector("svg");
      this.select = this.querySelector("select");
      this.status = this.querySelector("[data-session-status]");
      this.out = this.querySelector("output");
      this.select.onchange = () =>
        this.dispatchEvent(
          new CustomEvent("olivie:sessionday", { bubbles: true, detail: this.select.value })
        );
      this.querySelector("[data-session-retry]").onclick = () => this.load(this.day);
      this.querySelector("[data-session-enlarge]").onclick = () => {
        this.enlarged = !this.enlarged;
        this.draw();
      };
      this.querySelector("[data-session-reset]").onclick = () => {
        this.range = null;
        this.draw();
      };
      this.querySelector("[data-session-zoom]").onclick = () => {
        const [a, b] = this.range || [0, 86400];
        if (b - a >= 900) this.range = [a + (b - a) / 4, b - (b - a) / 4];
        this.draw();
      };
      const secondsAt = (event) => {
        const box = this.graph.getBoundingClientRect();
        return this.toTime(((event.clientX - box.left) * this.width) / box.width);
      };
      this.graph.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || !this.toTime) return;
        this.start = secondsAt(event);
        this.graph.setPointerCapture(event.pointerId);
      });
      this.graph.addEventListener("pointermove", (event) => {
        if (!this.toTime || !this.series) return;
        const seconds = secondsAt(event);
        if (this.start != null) {
          const a = this.x(this.start),
            b = this.x(seconds);
          this.brush.setAttribute("x", Math.min(a, b));
          this.brush.setAttribute("width", Math.abs(a - b));
          return;
        }
        const box = this.graph.getBoundingClientRect();
        const y = ((event.clientY - box.top) * this.height) / box.height;
        let hit,
          best = Infinity;
        for (const row of this.series) {
          if (this.model && row.id !== this.model) continue;
          const point = nearest(row.points, seconds);
          const distance = Math.hypot(this.x(point[0]) - this.x(seconds), this.y(point[1]) - y);
          if (distance < best) {
            best = distance;
            hit = { row, point };
          }
        }
        if (hit && best < 40) {
          this.out.textContent = [
            hit.row.name,
            clock(hit.point[0]) + " UTC",
            this.fmt(hit.point[1]) + " BTC",
            hit.row.only ? this.t.close : ""
          ]
            .filter(Boolean)
            .join(" · ");
          this.highlight(hit.row.id);
        } else {
          this.out.textContent = "";
          this.highlight(this.model);
        }
      });
      this.graph.addEventListener("pointerup", (event) => {
        if (this.start == null) return;
        const end = secondsAt(event),
          start = this.start;
        this.start = null;
        if (Math.abs(this.x(end) - this.x(start)) > 8)
          this.range = [Math.min(start, end), Math.max(start, end)];
        this.draw();
      });
      this.graph.addEventListener("pointercancel", () => {
        this.start = null;
        this.draw();
      });
      this.graph.addEventListener("pointerleave", () => {
        this.out.textContent = "";
        this.highlight(this.model);
      });
    }
    update({ rows, dates, day, account, locale, model, formatDay, color }) {
      const changed = this.day !== day;
      Object.assign(this, { rows, dates, day, account, locale, model, color });
      this.t = copy[locale];
      const t = this.t;
      this.querySelector("h4").textContent = t.title;
      this.querySelector("label span").textContent = t.day;
      this.querySelector("[data-session-zoom]").textContent = t.zoom;
      this.querySelector("[data-session-reset]").textContent = t.reset;
      this.querySelector("[data-session-retry]").textContent = t.retry;
      this.querySelector(".mp-curve-caption").textContent = t.hint;
      this.select.replaceChildren(...dates.map((d) => new Option(formatDay(d), d)));
      this.select.value = day;
      this.fmt = (v) =>
        new Intl.NumberFormat(locale, { maximumFractionDigits: 6, signDisplay: "exceptZero" }).format(v);
      if (this.highlighted && this.highlighted !== model) this.highlighted = null;
      if (changed) {
        this.range = null;
        this.load(day);
      } else this.draw();
    }
    async load(day) {
      this.packet = null;
      this.failed = false;
      this.draw();
      try {
        const data = await read(day);
        if (this.day === day) this.packet = data;
      } catch {
        if (this.day === day) this.failed = true;
      }
      if (this.day === day) this.draw();
    }
    highlight(id) {
      if (this.highlighted === id) return;
      this.highlighted = id;
      this.graph?.querySelectorAll("[data-session-id]").forEach((group) => {
        group.classList.toggle("is-chosen", Boolean(id) && group.dataset.sessionId === id);
        group.classList.toggle("is-muted", Boolean(id) && group.dataset.sessionId !== id);
      });
    }
    draw() {
      if (!this.t || !this.graph) return;
      const t = this.t;
      const sizeButton = this.querySelector("[data-session-enlarge]");
      sizeButton.textContent = this.enlarged ? t.shrink : t.enlarge;
      sizeButton.setAttribute("aria-pressed", String(Boolean(this.enlarged)));
      this.highlighted = undefined;
      this.out.textContent = "";
      this.graph.replaceChildren();
      const selection = this.querySelector("[data-session-selection]");
      selection.textContent = "";
      this.series = [];
      this.toTime = null;
      this.querySelector("[data-session-retry]").hidden = !this.failed;
      this.graph.hidden = !this.packet;
      if (!this.packet) {
        this.status.textContent = this.failed ? t.failure : t.load;
        return;
      }
      // The owning calendar redraws both charts when a hidden tab becomes visible.
      const width = this.graph.clientWidth;
      if (!width) return;
      this.width = width;
      const index = this.packet.scenarios.indexOf(this.account),
        dayIndex = this.dates.indexOf(this.day);
      for (const row of this.rows) {
        const line = this.packet.methods[row.id]?.[index];
        const close = row.points[dayIndex]?.net;
        if (line?.length) this.series.push({ ...row, points: line, only: false });
        else if (Number.isFinite(close))
          this.series.push({ ...row, points: [[85800, close]], only: true });
      }
      const closes = this.series.filter((row) => row.only).length;
      this.status.dataset.paths = this.series.length - closes;
      this.status.dataset.closes = closes;
      this.status.textContent = this.series.length
        ? t.coverage(this.series.length - closes, closes, this.rows.length - this.series.length)
        : t.none;
      if (this.model) {
        const active = this.series.find((row) => row.id === this.model);
        const row = this.rows.find((item) => item.id === this.model);
        if (row) {
          const portfolio = this.packet.portfolio_marks?.[row.id];
          const origin = this.packet.identical_receipt_sources?.[row.id]?.[this.account];
          const originName = origin && (this.rows.find((item) => item.id === origin)?.name || origin);
          selection.textContent = active
            ? [
                row.name,
                t.atClose + " " + this.fmt(active.points.at(-1)[1]) + " BTC",
                active.only ? t.close : "",
                t.ticks[row.tick],
                portfolio && t.portfolio(portfolio.accounts, portfolio.interval_s / 60),
                originName && t.sameReceipt(originName)
              ]
                .filter(Boolean)
                .join(" · ")
            : row.name + " · " + t.noMethod;
        }
      }
      if (!this.series.length) return;
      const height = (this.height = this.enlarged
        ? Math.max(360, Math.round(window.innerHeight * 0.72))
        : width < 550
          ? 230
          : 290);
      const left = 52,
        right = width - 16,
        top = 25,
        bottom = height - 40;
      const [start, end] = this.range || [0, 86400];
      this.querySelector("[data-session-reset]").disabled = !this.range;
      const x = (this.x = (time) => left + ((time - start) / (end - start)) * (right - left));
      this.toTime = (px) =>
        Math.max(start, Math.min(end, start + ((px - left) / (right - left)) * (end - start)));
      let lo = this.range ? Infinity : 0;
      let hi = this.range ? -Infinity : 0;
      for (const row of this.series) {
        for (const [time, value] of row.points)
          if (time >= start && time <= end) {
            lo = Math.min(lo, value);
            hi = Math.max(hi, value);
          }
        // Include the line as it enters or leaves the window, even between sparse marks.
        if (!row.only)
          for (const bound of [start, end]) {
            const p = nearest(row.points, bound);
            lo = Math.min(lo, p[1]);
            hi = Math.max(hi, p[1]);
          }
      }
      // A zoomed window can contain only end-of-day markers, all off-screen.
      if (!Number.isFinite(lo)) {
        lo = 0;
        hi = 0;
      }
      const pad = (hi - lo || Math.max(0.01, Math.abs(hi) * 0.05)) * 0.09;
      lo -= pad;
      hi += pad;
      const y = (this.y = (value) => top + ((hi - value) / (hi - lo)) * (bottom - top));
      const fragment = document.createDocumentFragment();
      this.graph.setAttribute("viewBox", "0 0 " + width + " " + height);
      this.graph.setAttribute("height", height);
      this.graph.setAttribute("aria-label", t.title + " · " + this.day + " · " + this.account);
      fragment.append(
        el("text", { x: 0, y: 12 }, t.unit),
        el("text", { x: (left + right) / 2, y: height - 2, "text-anchor": "middle" }, t.time)
      );
      for (const n of window.OlivieMethodPnl.scaleFor([lo, hi], false).ticks) {
        if (n < lo || n > hi) continue;
        fragment.append(
          el("line", {
            x1: left,
            x2: right,
            y1: y(n),
            y2: y(n),
            class: n === 0 ? "mp-zero-line" : "mp-grid-line"
          }),
          el(
            "text",
            { x: left - 6, y: y(n) + 4, "text-anchor": "end" },
            new Intl.NumberFormat(this.locale, { maximumFractionDigits: 4 }).format(n)
          )
        );
      }
      for (let i = 0; i <= 4; i++) {
        const sec = start + ((end - start) * i) / 4;
        fragment.append(
          el(
            "text",
            { x: x(sec), y: bottom + 16, "text-anchor": i === 0 ? "start" : i === 4 ? "end" : "middle" },
            sec === 86400 ? "24:00" : clock(sec)
          )
        );
      }
      // A nested SVG clips trajectories at the zoom bounds without modifying the observations.
      const layer = el("svg", {
        x: left,
        y: top,
        width: right - left,
        height: bottom - top,
        viewBox: [left, top, right - left, bottom - top].join(" "),
        overflow: "hidden"
      });
      for (const row of this.series) {
        const g = el("g", {
          "data-session-id": row.id,
          "data-only-close": row.only,
          "data-close-btc": row.points.at(-1)[1],
          "data-samples": row.points.length,
          stroke: this.color(row.id)
        });
        g.append(el("title", {}, row.name));
        if (row.only) {
          const [time, value] = row.points[0];
          const dot = el("circle", { cx: x(time), cy: y(value), r: 3.4, fill: "var(--bg-surface)" });
          dot.append(el("title", {}, row.name + " · " + this.fmt(value) + " BTC · " + t.close));
          g.append(dot);
        } else {
          g.append(
            el("path", {
              d: row.points
                .map(([sec, btc], i) => (i ? "L" : "M") + x(sec).toFixed(2) + "," + y(btc).toFixed(2))
                .join(" "),
              fill: "none"
            })
          );
        }
        layer.append(g);
      }
      this.brush = el("rect", {
        y: top,
        height: bottom - top,
        width: 0,
        class: "mp-brush",
        "pointer-events": "none"
      });
      fragment.append(layer, this.brush);
      this.graph.append(fragment);
      this.highlight(this.model);
    }
  }
  customElements.define("olivie-intraday-pnl", Intraday);
})();
