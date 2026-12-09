/* Studio UI is authored in English. Its local Russian catalog uses complete
 * messages with numbered arguments. Only presentation is translated: no form
 * values, model inputs, downloads, or worker payloads pass through this layer.
 *
 * OlivieI18n.locale is available synchronously. Await ready for translated DOM.
 * A successful switch emits olivie:localechange on document with {locale, previous}.
 * olivie:localeready fires once after initial rendering. */
(() => {
  "use strict";
  const scriptUrl = document.currentScript.src;
  const storageKey = "olivie.locale";
  const valid = value => value === "ru" || value === "en";
  const params = new URL(location.href).searchParams;
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Storage is optional. */ }
  let locale = valid(params.get("lang")) ? params.get("lang") : valid(saved) ? saved : "en";
  document.documentElement.lang = locale;
  if (valid(params.get("lang"))) persist(locale);

  const attributes = ["title", "alt", "placeholder", "aria-label", "aria-valuetext", "aria-description"];
  const skip = 'script,style,pre,code,kbd,samp,textarea,math,[translate="no"],[contenteditable="true"],[data-optimizer-i18n],[data-agents-i18n],[data-olivie-language-picker],.math-inline,.math-display,.modal-equation-box,[class^="m-"],[class*=" m-"]';
  const originals = new WeakMap();
  const attrOriginals = new WeakMap();
  const formats = new Map();
  const matches = new Map();
  const patterns = new Map();
  const terms = new Map();
  const builtInHeadlines = new Set();
  let catalog;
  let catalogPromise;
  let observer;
  let requested = locale;

  function persist(value) {
    try { localStorage.setItem(storageKey, value); } catch { /* Query links also carry the language. */ }
  }

  function number(value, options = {}) {
    const key = locale + JSON.stringify(options);
    if (!formats.has(key)) formats.set(key, new Intl.NumberFormat(locale, options));
    return formats.get(key).format(value);
  }

  const words = text => text.toLowerCase().match(/[a-z][a-z0-9-]*/g) || [];
  const normalize = value => value.trim().replace(/\s+/g, " ");
  const escapeRegex = text => text.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&");
  const substitute = (message, args) => message.replace(/\{(\d+)\}/g, (original, i) => args[i] ?? original);

  function install(messages, headlines = []) {
    catalog = messages;
    builtInHeadlines.clear();
    for (const headline of headlines) builtInHeadlines.add(headline);
    patterns.clear();
    matches.clear();
    terms.clear();
    for (const [source, translation] of Object.entries(messages)) {
      if (!/\{\d+\}/.test(source)) continue;
      const literal = source.replace(/\{\d+\}/g, " ");
      const anchor = words(literal).sort((a,b) => b.length - a.length)[0];
      // Templates consisting only of adjacent arguments cannot identify a label.
      if (!anchor || literal.trim().length < 2) continue;
      const positions = [];
      let expression = "";
      let start = 0;
      for (const m of source.matchAll(/\{(\d+)\}/g)) {
        expression += escapeRegex(source.slice(start, m.index)) + "(.*?)";
        positions.push(+m[1]);
        start = m.index + m[0].length;
      }
      const pattern = { source, translation, positions, weight: literal.length,
        regex: new RegExp("^" + expression + escapeRegex(source.slice(start)) + "$", "iu") };
      if (!patterns.has(anchor)) patterns.set(anchor, []);
      patterns.get(anchor).push(pattern);
    }
    for (const group of patterns.values()) group.sort((a,b) => b.weight - a.weight);
  }

  function loadCatalog() {
    if (catalog) return Promise.resolve();
    if (!catalogPromise) {
      catalogPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = new URL("locales/ru/studio.js", scriptUrl).href;
        script.onload = () => catalog ? resolve() : reject(new Error("Invalid Studio language catalog"));
        script.onerror = () => reject(new Error("Could not load the Studio language catalog"));
        document.head.append(script);
      }).catch(error => { catalogPromise = null; throw error; });
    }
    return catalogPromise;
  }

  // Numbers in research files, identifiers and free-form input are immutable.
  // These are the standalone numbers printed by the interface and chart axes.
  function decimal(text) {
    const m = /^([+\-−]?)(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?$/.exec(text);
    if (!m) return text;
    return m[1] + m[2].replaceAll(",", "\u00a0") + (m[3] ? "," + m[3] : "");
  }

  function resolve(source, depth = 0) {
    if (!catalog || !source) return source;
    if (Object.hasOwn(catalog, source)) return catalog[source];
    if (matches.has(source)) return matches.get(source);
    const digits = decimal(source);
    if (digits !== source) return digits;
    const quantity = /^([+\-−]?[\d,.]+)\s*(%|×|BTC|USD|ms|µs|s|bps?|MiB|KB|MB|B)$/.exec(source);
    if (quantity) {
      const units = {ms: "мс", "µs": "мкс", s: "с", bp: "б. п.", bps: "б. п.", MiB: "МиБ", KB: "КБ", MB: "МБ", B: "Б"};
      return decimal(quantity[1]) + "\u00a0" + (units[quantity[2]] || quantity[2]);
    }
    if (depth > 3 || source.length > 3500 || !/[A-Za-z]/.test(source)) return source;
    if (/^(?:https?:\/\/|[\w./-]+\.(?:json|csv|gz|npz|txt|npy|onnx|py|svg|html?)(?:[?#]|$))/.test(source)) return source;
    let best, capture;
    for (const word of new Set(words(source))) {
      for (const p of patterns.get(word) || []) {
        if (best && p.weight <= best.weight) break;
        const result = p.regex.exec(source);
        if (result) { best = p; capture = result; break; }
      }
    }
    let result = source;
    if (best) {
      const values = [];
      best.positions.forEach((index, i) => { values[index] = resolve(capture[i + 1], depth + 1); });
      result = substitute(best.translation, values);
    } else {
      // Several legacy renderers join separately authored status labels.
      const separator = [" · ", " • ", " | ", " — ", ": "].find(mark => source.includes(mark));
      if (separator) result = source.split(separator).map(piece => resolve(piece, depth + 1)).join(separator);
    }
    if (matches.size >= 4096) matches.clear();
    matches.set(source, result);
    return result;
  }

  function t(template, args = []) {
    const text = String(template ?? "");
    if (locale === "en") return substitute(text, args);
    const key = normalize(text);
    if (!key) return text;
    const translated = resolve(key);
    const formatted = Array.isArray(args) ? args.map(v => typeof v === "number" ? number(v) : resolve(String(v))) : args;
    const value = substitute(translated, formatted);
    return value === key ? text : text.replace(text.trim(), () => value);
  }

  // Search both languages so published model names, IDs and existing queries work.
  function searchText(...parts) {
    return parts.map(value => {
      const source = String(value ?? "");
      if (locale === "en") return source;
      if (!terms.has(source)) terms.set(source, source + " " + t(source));
      return terms.get(source);
    }).join(" ").toLocaleLowerCase(locale);
  }

  function translated(raw, record) {
    const source = record && raw === record.rendered ? record.source : raw;
    return { source, rendered: locale === "ru" ? t(source) : source };
  }

  function updateText(node) {
    const raw = node.data;
    if (!raw.trim() && !originals.has(node)) return;
    if (node.parentElement.hasAttribute("data-news-headline") && !originals.has(node) && !builtInHeadlines.has(raw)) return;
    const entry = translated(raw, originals.get(node));
    if (entry.rendered !== raw) node.data = entry.rendered;
    if (entry.source !== entry.rendered) originals.set(node, entry);
    else originals.delete(node);
  }

  function updateAttribute(element, attr, render) {
    const raw = element.getAttribute(attr);
    if (!raw) return;
    const entries = attrOriginals.get(element) || new Map();
    const previous = entries.get(attr);
    const source = previous && previous.rendered === raw ? previous.source : raw;
    const rendered = locale === "en" ? source : render(source);
    if (raw !== rendered) element.setAttribute(attr, rendered);
    if (source !== rendered) {
      entries.set(attr, {source, rendered});
      attrOriginals.set(element, entries);
    } else entries.delete(attr);
  }

  function navUrl(source) {
    if (!/^(?:\.{0,2}\/(?:lab\/)?(?:index\.html|book\.html)?|(?:index|book)\.html)(?:[?#].*)?$/.test(source)) return source;
    const [path, hash = ""] = source.split("#");
    const [name, query] = path.split("?");
    const search = new URLSearchParams(query);
    search.set("lang", locale);
    return name + "?" + search + (hash ? "#" + hash : "");
  }

  function updateElement(element) {
    for (const attr of attributes) if (element.hasAttribute(attr)) updateAttribute(element, attr, t);
    if (element.tagName === "A" && !element.hasAttribute("download")) updateAttribute(element, "href", navUrl);
    if (element.tagName === "IMG") updateAttribute(element, "src", original => {
      const icon = /(?:^|\/)method_icons\/([\w.-]+\.svg)$/.exec(original);
      return icon ? new URL("method_icons/ru/" + icon[1], scriptUrl).href : original;
    });
  }

  function apply(root = document.documentElement, replacingBook = false) {
    if (!root || (locale === "ru" && !catalog)) return;
    const element = root.nodeType === Node.TEXT_NODE ? root.parentElement : root;
    if (!element || element.closest?.(skip)) return;
    if (root.nodeType === Node.TEXT_NODE) { updateText(root); return; }
    if (!element.matches) return;
    updateElement(element);
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, node => {
      if (node.nodeType !== Node.ELEMENT_NODE) return NodeFilter.FILTER_ACCEPT;
      if (node.matches(skip)) return NodeFilter.FILTER_REJECT;
      // The reader renders these sections from the requested edition's own source.
      // Translating the old 50 cards just before replacing them forces a second full layout.
      if (replacingBook && node.matches('.book-prose-chapter, #cards-stream-container, #book-toc-nav')) {
        updateElement(node);
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === Node.TEXT_NODE) updateText(node);
      else updateElement(node);
    }
  }

  function observe() {
    if (observer) return;
    observer = new MutationObserver(records => {
      if (locale !== "ru" || !catalog) return;
      // A detached template may enqueue mutations for both a row and its children.
      const roots = new Set();
      for (const m of records) {
        if (m.type === "childList") for (const node of m.addedNodes) roots.add(node);
        else if (m.type === "attributes") {
          const previous = attrOriginals.get(m.target)?.get(m.attributeName);
          if (previous?.rendered !== m.target.getAttribute(m.attributeName) && !m.target.closest(skip)) updateElement(m.target);
        } else if (originals.get(m.target)?.rendered !== m.target.data) {
          roots.add(m.target);
        }
      }
      for (const root of roots) if (root.isConnected && !roots.has(root.parentNode)) apply(root);
    });
    observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true,
      attributes:true, attributeFilter:[...attributes, "href", "src"]});
  }

  function pickers() {
    for (const host of document.querySelectorAll("[data-olivie-language-picker]")) {
      let select = host.querySelector("select");
      if (!select) {
        host.innerHTML = '<label class="ol-language"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9a16 16 0 0 1 0 18 16 16 0 0 1 0-18Z"/></svg><span class="ol-language-code" aria-hidden="true"></span><select><option value="en" lang="en">English</option><option value="ru" lang="ru">Русский</option></select></label>';
        select = host.querySelector("select");
        select.addEventListener("change", () => setLocale(select.value));
      }
      const label = locale === "ru" ? "Язык интерфейса" : "Interface language";
      select.setAttribute("aria-label", label);
      host.title = label;
      select.value = locale;
      host.querySelector(".ol-language-code").textContent = locale === "ru" ? "РУ" : "EN";
    }
  }

  async function setLocale(value) {
    if (!valid(value)) throw new RangeError("Unsupported Studio language");
    requested = value;
    if (value === "ru") await loadCatalog();
    if (requested !== value) return;
    const previous = locale;
    locale = value;
    document.documentElement.lang = value;
    persist(value);
    const url = new URL(location.href);
    url.searchParams.set("lang", value);
    try { history.replaceState(history.state, "", url); } catch { /* File URL previews. */ }
    apply(document.documentElement, Boolean(document.documentElement.dataset.bookLanguage));
    pickers();
    if (previous !== value) document.dispatchEvent(new CustomEvent("olivie:localechange", {detail:{locale:value, previous}}));
  }

  let ready;
  window.OlivieI18n = {get locale() { return locale; }, get ready() { return ready; },
    setLocale, t, number, apply, searchText, install};
  const domReady = document.readyState === "loading"
    ? new Promise(resolve => document.addEventListener("DOMContentLoaded", resolve, {once:true}))
    : Promise.resolve();
  ready = Promise.all([domReady, locale === "ru" ? loadCatalog() : null]).then(() => {
    if (locale === "ru") apply();
    pickers();
    observe();
    document.dispatchEvent(new CustomEvent("olivie:localeready", {detail:{locale}}));
  }).catch(error => {
    console.error(error);
    locale = "en";
    document.documentElement.lang = locale;
    pickers();
    observe();
  });
})();
