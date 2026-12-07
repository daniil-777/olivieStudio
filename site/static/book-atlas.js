/* Use the same versioned diagrams in the book, the SDK wheel, and the GitHub README. */
(() => {
  "use strict";
  const base = new URL("media/method-atlas/", document.currentScript.src);
  const repository = "https://github.com/daniil-777/tradingOlivie/blob/main/";
  let manifestRequest;

  function loadManifest() {
    if (!manifestRequest) {
      manifestRequest = fetch(new URL("index.json", base))
        .then(response => {
          if (!response.ok) throw new Error(String(response.status));
          return response.json();
        })
        .catch(error => {
          manifestRequest = undefined;
          throw error;
        });
    }
    return manifestRequest;
  }

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }

  const captions = {
    en: ["Method architecture atlas", "Choose a diagram", "Book methods", "SDK models", "Benchmark variants",
      "Implementation diagram", "Open full size", "Source", "Retry loading diagrams"],
    ru: ["Атлас архитектур", "Выберите схему", "Методы из книги", "Модели SDK", "Варианты из сравнения",
      "Схема реализации", "Открыть в полном размере", "Исходный код", "Загрузить схемы ещё раз"],
  };

  class BookAtlas extends HTMLElement {
    async connectedCallback() {
      this.translate = false;
      const locale = document.documentElement.lang === "ru" ? "ru" : "en";
      const lang = locale === "ru" ? 1 : 0;
      const words = captions[locale];
      const gallery = this.hasAttribute("browse");
      try {
        const manifest = await loadManifest();
        if (!this.isConnected) return;
        this.replaceChildren();
        const figure = element("figure");

        function draw(id) {
          const record = manifest.diagrams[id];
          if (!record) return;
          const title = record.title[lang];
          const url = new URL(record.svg[locale], base).href;
          const caption = element("figcaption");
          caption.append(element("strong", title));
          const full = element("a", words[6]);
          full.href = url;
          full.target = "_blank";
          full.rel = "noopener";
          caption.append(full);
          const open = element("button");
          open.type = "button";
          open.className = "diagram-canvas-btn js-zoom-trigger";
          open.dataset.svgSrc = url;
          open.dataset.svgTitle = title;
          open.dataset.svgDesc = words[5];
          open.setAttribute("aria-label", words[6] + " · " + title);
          const img = element("img");
          // Reserve this edition's true aspect ratio while its lazy SVG loads.
          const size = record.dimensions?.[locale];
          if (size) [img.width, img.height] = size;
          img.alt = words[5] + " · " + title;
          img.loading = "lazy";
          img.decoding = "async";
          img.src = url;
          open.append(img);
          const sources = element("div");
          sources.className = "atlas-sources";
          sources.append(element("span", words[7]));
          for (const ref of record.sources) {
            const [path, symbol] = ref.split("#");
            const link = element("a", symbol || path.split("/").pop());
            link.href = repository + path.split("/").map(encodeURIComponent).join("/");
            link.title = ref;
            sources.append(link);
          }
          figure.replaceChildren(caption, open, sources);
          figure.dataset.diagram = id;
        }

        if (gallery) {
          const label = element("label", words[1]);
          const select = element("select");
          const seen = new Set();
          const sections = [["cards", words[2]], ["sdk_models", words[3]], ["methods", words[4]],
            ["selector_methods", locale === "ru" ? "Модели оптимизатора" : "Optimizer models"]];
          for (const [field, heading] of sections) {
            const group = element("optgroup");
            group.label = heading;
            const choices = [...new Set(Object.values(manifest[field] || {}))].filter(id => !seen.has(id));
            choices.sort((a, b) => manifest.diagrams[a].title[lang].localeCompare(manifest.diagrams[b].title[lang], locale));
            for (const id of choices) {
              const option = element("option", manifest.diagrams[id].title[lang]);
              option.value = id;
              group.append(option);
              seen.add(id);
            }
            if (group.children.length) select.append(group);
          }
          const url = new URL(location.href);
          const initial = url.searchParams.get("architecture") || "ridge";
          if (seen.has(initial)) select.value = initial;
          select.addEventListener("change", () => {
            const current = new URL(location.href);
            current.searchParams.set("architecture", select.value);
            history.replaceState(history.state, "", current);
            draw(select.value);
          });
          label.append(select);
          this.append(element("h3", words[0]), label, figure);
          draw(select.value);
        } else {
          const id = manifest.methods[this.dataset.method] || manifest.cards[this.dataset.card];
          this.append(figure);
          draw(id);
        }
      } catch {
        if (!this.isConnected) return;
        const retry = element("button", words[8]);
        retry.type = "button";
        retry.addEventListener("click", () => this.connectedCallback(), { once: true });
        this.replaceChildren(retry);
      }
    }
  }
  customElements.define("olivie-book-atlas", BookAtlas);
})();
