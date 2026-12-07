/* Locale and viewport variants of the SDK architecture map. */
(() => {
  "use strict";
  const assets = new URL("overview-figures/", document.currentScript.src);
  const source = "https://github.com/daniil-777/tradingOlivie/tree/main/src/trading_olivie";
  const copy = {
    en: {
      alt: "Map of the tradingOlivie Python library. Python, the command line and Studio expose market processors, the model registry, calibration, controllers and execution. Optional tools train and select models, export ONNX or C++ bundles and analyze results.",
      full: "Open full size", guide: "Explore the SDK source", card: "Adaptive Execution XL method card",
    },
    ru: {
      alt: "Карта библиотеки Olivie. Python, командная строка и Studio дают доступ к обработке данных, реестру моделей, калибровке, контроллерам и исполнению. Обучение, подбор, экспорт в ONNX или C++ и анализ результатов доступны отдельно.",
      full: "Открыть в полном размере", guide: "Исходный код SDK", card: "Карточка модели «Адаптивное исполнение XL»",
    },
  };

  class OverviewFigure extends HTMLElement {
    connectedCallback() {
      if (this.getAttribute("kind") !== "sdk-architecture") return;
      this.setAttribute("translate", "no");
      if (!this.firstElementChild) {
        this.innerHTML = '<figure class="overview-graphic"><a data-zoom tabindex="-1" target="_blank" rel="noopener"><picture><source media="(max-width: 740px)" width="394" height="1746"><img loading="lazy" decoding="async" width="1032" height="879"></picture></a><figcaption><a data-full target="_blank" rel="noopener"></a><a data-source target="_blank" rel="noopener"></a><a data-xl></a></figcaption></figure>';
        this.refresh = () => this.render();
      }
      document.addEventListener("olivie:localechange", this.refresh);
      this.render();
    }

    disconnectedCallback() { document.removeEventListener("olivie:localechange", this.refresh); }

    render() {
      const locale = document.documentElement.lang === "ru" ? "ru" : "en";
      const t = copy[locale];
      const fullSize = new URL(locale + "/sdk-architecture.svg", assets).href;
      this.querySelector("source").srcset = new URL(locale + "/sdk-architecture-mobile.svg", assets).href;
      const img = this.querySelector("img");
      img.alt = t.alt;
      img.src = fullSize;
      const zoom = this.querySelector("[data-zoom]");
      zoom.href = fullSize;
      zoom.title = t.full;
      const full = this.querySelector("[data-full]");
      full.href = fullSize;
      full.textContent = t.full;
      const reference = this.querySelector("[data-source]");
      reference.href = source;
      reference.textContent = t.guide;
      const url = new URL("book.html", document.baseURI);
      url.searchParams.set("lang", locale);
      url.hash = "xl";
      const card = this.querySelector("[data-xl]");
      card.href = url;
      card.textContent = t.card;
    }
  }
  customElements.define("olivie-overview-figure", OverviewFigure);
})();
