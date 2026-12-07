/* The book and README use the same implementation inventory. Keep identifiers searchable in either edition. */
(() => {
  "use strict";
  const inventoryUrl = new URL("media/method-atlas/taxonomy.json", document.currentScript.src);
  const repository = "https://github.com/daniil-777/tradingOlivie/blob/main/";
  const pageSize = 8;
  const labels = {
    en: {
      title: "Method taxonomy", filter: "Method type", all: "All types", query: "Find a method",
      hint: "Search names or identifiers", description: "Find a model by its architecture, benchmark name or implementation.",
      method: "Method", type: "Type", source: "Implementation", previous: "Previous", next: "Next",
      empty: "No methods match these filters.", retry: "Reload the method table",
      range: (start, end, total) => `${start}–${end} of ${total}`,
      groups: { cards: "Book", methods: "Benchmark", sdk_models: "SDK", selector_methods: "Optimizer", supplements: "Study" },
    },
    ru: {
      title: "Классификация методов", filter: "Тип метода", all: "Все типы", query: "Найти метод",
      hint: "Название или идентификатор", description: "Найдите модель по архитектуре, названию в таблице результатов или модулю библиотеки.",
      method: "Метод", type: "Тип", source: "Реализация", previous: "Назад", next: "Далее",
      empty: "По этим условиям методы не найдены.", retry: "Загрузить таблицу ещё раз",
      range: (start, end, total) => `${start}–${end} из ${total}`,
      groups: { cards: "Книга", methods: "Сравнение", sdk_models: "SDK", selector_methods: "Оптимизатор", supplements: "Исследование" },
    },
  };

  function el(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function link(label, href) {
    const node = el("a", label);
    node.href = href;
    return node;
  }

  class MethodTaxonomy extends HTMLElement {
    async connectedCallback() {
      this.page = 0;
      this.onLocale = () => this.render();
      document.addEventListener("olivie:localechange", this.onLocale);
      document.addEventListener("olivie:localeready", this.onLocale);
      await this.load();
    }

    disconnectedCallback() {
      document.removeEventListener("olivie:localechange", this.onLocale);
      document.removeEventListener("olivie:localeready", this.onLocale);
    }

    async load() {
      try {
        const response = await fetch(inventoryUrl);
        if (!response.ok) throw new Error(String(response.status));
        this.data = await response.json();
        this.types = new Map(this.data.types.map(type => [type.id, type]));
        this.data.rows.forEach(row => {
          row.searchText = [...row.name, row.id, ...row.links.map(ref => ref.key), ...row.sources]
            .join(" ").toLowerCase();
        });
      } catch {
        this.data = null;
      }
      if (this.isConnected) this.render();
    }

    render() {
      const ru = document.documentElement.lang === "ru";
      this.words = labels[ru ? "ru" : "en"];
      this.language = ru ? "ru" : "en";
      this.index = Number(ru);
      const w = this.words;
      document.getElementById("taxonomy-title").textContent = w.title;
      document.getElementById("method-taxonomy-link").textContent = w.title;
      if (!this.data) {
        const retry = el("button", w.retry);
        retry.type = "button";
        retry.onclick = () => this.load();
        this.replaceChildren(retry);
        return;
      }

      const controls = el("div");
      controls.className = "taxonomy-controls";
      const queryLabel = el("label", w.query);
      const input = el("input");
      input.type = "search";
      input.placeholder = w.hint;
      input.value = this.query || "";
      input.oninput = () => { this.query = input.value; this.page = 0; this.draw(); };
      queryLabel.append(input);
      const typeLabel = el("label", w.filter);
      const select = el("select");
      select.add(new Option(w.all, ""));
      for (const type of this.data.types) select.add(new Option(type.name[this.index], type.id));
      select.value = this.family || "";
      select.onchange = () => { this.family = select.value; this.page = 0; this.draw(); };
      typeLabel.append(select);
      controls.append(queryLabel, typeLabel);

      this.description = el("p");
      const region = el("div");
      region.className = "taxonomy-table";
      region.tabIndex = 0;
      region.setAttribute("role", "region");
      region.setAttribute("aria-labelledby", "taxonomy-title");
      const table = el("table");
      table.setAttribute("aria-labelledby", "taxonomy-title");
      const header = table.createTHead().insertRow();
      for (const name of [w.method, w.type, w.source]) {
        const th = el("th", name);
        th.scope = "col";
        header.append(th);
      }
      this.body = table.createTBody();
      region.append(table);

      const nav = el("div");
      nav.className = "taxonomy-pagination";
      this.count = el("span");
      this.count.setAttribute("role", "status");
      this.previous = el("button", w.previous);
      this.next = el("button", w.next);
      this.previous.type = this.next.type = "button";
      this.previous.onclick = () => { this.page--; this.draw(); };
      this.next.onclick = () => { this.page++; this.draw(); };
      nav.append(this.count, this.previous, this.next);
      this.replaceChildren(controls, this.description, region, nav);
      this.draw();
    }

    draw() {
      const w = this.words;
      const tokens = (this.query || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
      const rows = this.data.rows.filter(row => (!this.family || row.family === this.family) &&
        tokens.every(token => row.searchText.includes(token)));
      this.description.textContent = this.types.get(this.family)?.description[this.index] || w.description;
      const start = this.page * pageSize;
      this.body.replaceChildren();
      for (const record of rows.slice(start, start + pageSize)) {
        const row = this.body.insertRow();
        const name = el("th");
        name.scope = "row";
        name.append(el("strong", record.name[this.index]));
        const references = el("div");
        references.className = "taxonomy-references";
        const shown = new Map();
        for (const ref of record.links) {
          // One architecture may be registered in both the SDK and optimizer under the same name.
          const identity = JSON.stringify([ref.key, ref.href]);
          const existing = shown.get(identity);
          if (existing) {
            existing.title += " · " + w.groups[ref.scope];
            continue;
          }
          // A card link must not inherit a previous method or architecture query.
          const url = new URL(location.pathname, location.href);
          const target = new URL(ref.href, url);
          target.searchParams.set("lang", this.language);
          const anchor = link(ref.key, target.href);
          anchor.title = ref.key + " · " + w.groups[ref.scope];
          shown.set(identity, anchor);
          references.append(anchor);
        }
        if (references.childElementCount) name.append(references);
        const type = el("span", this.types.get(record.family).name[this.index]);
        type.className = "taxonomy-type";
        row.append(name);
        row.insertCell().append(type);
        const source = row.insertCell();
        for (const path of new Set(record.sources.map(path => path.split("#")[0]))) {
          const anchor = link(path.split("/").pop(), repository + path);
          anchor.className = "taxonomy-source";
          source.append(anchor);
        }
      }
      this.count.textContent = rows.length ? w.range(start + 1, Math.min(start + pageSize, rows.length), rows.length) : w.empty;
      this.previous.disabled = this.page === 0;
      this.next.disabled = start + pageSize >= rows.length;
    }
  }

  customElements.define("olivie-method-taxonomy", MethodTaxonomy);
})();
