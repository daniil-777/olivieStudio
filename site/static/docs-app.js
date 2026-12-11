/**
 * Olivie Studio Interactive Documentation Portal v3.2.0
 * 3-View Material Design 3 Reader (Guides & Quickstart · How All Methods Work · Complete API Reference),
 * Zero-Dependency Syntax Highlighter, Omnibox Search (Guides + Methods + APIs + Arguments),
 * Interactive Table Filtering, Click-to-Zoom Lightbox & Synchronized Scrollspy.
 */
(function () {
  "use strict";

  const VERSION = "3.2.0";
  const THEME_STORAGE_KEY = "olivie_studio_theme";
  const MAX_VISIBLE_ARGS = 8;

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegex(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  /* ========================================================================
     1. Zero-Dependency Multi-Language Syntax Highlighter (Python / Bash / C++)
     ======================================================================== */
  const PY_KEYWORDS = new Set([
    "False", "None", "True", "and", "as", "assert", "async", "await", "break",
    "class", "continue", "def", "del", "elif", "else", "except", "finally",
    "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal",
    "not", "or", "pass", "raise", "return", "try", "while", "with", "yield",
  ]);
  const PY_BUILTINS = new Set([
    "print", "len", "range", "dict", "list", "set", "tuple", "str", "int",
    "float", "bool", "round", "sorted", "sum", "min", "max", "abs", "zip",
    "enumerate", "isinstance", "Path", "AssertionError", "ValueError", "KeyError",
  ]);
  const CPP_KEYWORDS = new Set([
    "auto", "bool", "break", "case", "catch", "char", "class", "const",
    "constexpr", "continue", "default", "do", "double", "else", "enum",
    "explicit", "false", "float", "for", "if", "inline", "int", "long",
    "namespace", "new", "noexcept", "nullptr", "operator", "private",
    "protected", "public", "return", "short", "signed", "sizeof", "static",
    "struct", "switch", "template", "this", "throw", "true", "try", "typedef",
    "typename", "unsigned", "using", "virtual", "void", "while",
  ]);
  const BASH_KEYWORDS = new Set([
    "cd", "export", "if", "then", "else", "fi", "for", "in", "do", "done",
    "source", "echo", "python", "python3", "git", "cmake", "pip", "bash", "read",
  ]);

  function highlightPython(code) {
    const tokenRe =
      /(#[^\n]*)|([furbFURB]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(@[A-Za-z_]\w*)|(\b\d+(?:_\d+)*(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|(\b[A-Za-z_]\w*\b)(?=\s*\()|(\b[A-Za-z_]\w*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(code)) !== null) {
      if (m.index > last) out += escapeHtml(code.slice(last, m.index));
      if (m[1]) {
        out += `<span class="tok-com">${escapeHtml(m[1])}</span>`;
      } else if (m[2]) {
        out += `<span class="tok-str">${escapeHtml(m[2])}</span>`;
      } else if (m[3]) {
        out += `<span class="tok-dec">${escapeHtml(m[3])}</span>`;
      } else if (m[4]) {
        out += `<span class="tok-num">${escapeHtml(m[4])}</span>`;
      } else if (m[5]) {
        const cls = PY_KEYWORDS.has(m[5]) ? "tok-kw" : PY_BUILTINS.has(m[5]) ? "tok-bi" : "tok-fn";
        out += `<span class="${cls}">${escapeHtml(m[5])}</span>`;
      } else if (m[6]) {
        if (PY_KEYWORDS.has(m[6])) {
          out += `<span class="tok-kw">${escapeHtml(m[6])}</span>`;
        } else if (PY_BUILTINS.has(m[6])) {
          out += `<span class="tok-bi">${escapeHtml(m[6])}</span>`;
        } else {
          out += escapeHtml(m[6]);
        }
      }
      last = tokenRe.lastIndex;
    }
    if (last < code.length) out += escapeHtml(code.slice(last));
    return out;
  }

  function highlightCpp(code) {
    const tokenRe =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(#\s*[A-Za-z_]\w*(?:\s+<[^>]+>)?)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[uUlLfF]*\b)|(\b[A-Za-z_]\w*\b)(?=\s*\()|(\b[A-Za-z_]\w*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(code)) !== null) {
      if (m.index > last) out += escapeHtml(code.slice(last, m.index));
      if (m[1]) out += `<span class="tok-com">${escapeHtml(m[1])}</span>`;
      else if (m[2]) out += `<span class="tok-dec">${escapeHtml(m[2])}</span>`;
      else if (m[3]) out += `<span class="tok-str">${escapeHtml(m[3])}</span>`;
      else if (m[4]) out += `<span class="tok-num">${escapeHtml(m[4])}</span>`;
      else if (m[5]) {
        const cls = CPP_KEYWORDS.has(m[5]) ? "tok-kw" : "tok-fn";
        out += `<span class="${cls}">${escapeHtml(m[5])}</span>`;
      } else if (m[6]) {
        out += CPP_KEYWORDS.has(m[6]) ? `<span class="tok-kw">${escapeHtml(m[6])}</span>` : escapeHtml(m[6]);
      }
      last = tokenRe.lastIndex;
    }
    if (last < code.length) out += escapeHtml(code.slice(last));
    return out;
  }

  function highlightBash(code) {
    const tokenRe =
      /(#[^\n]*)|("(?:\\.|[^"\\\n])*"|'[^'\n]*')|(\s--?[A-Za-z0-9_-]+)|(\$[A-Za-z_]\w*|\$\{[^}]+\})|(\b[A-Za-z_][A-Za-z0-9_-]*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(code)) !== null) {
      if (m.index > last) out += escapeHtml(code.slice(last, m.index));
      if (m[1]) out += `<span class="tok-com">${escapeHtml(m[1])}</span>`;
      else if (m[2]) out += `<span class="tok-str">${escapeHtml(m[2])}</span>`;
      else if (m[3]) out += `<span class="tok-flag">${escapeHtml(m[3])}</span>`;
      else if (m[4]) out += `<span class="tok-num">${escapeHtml(m[4])}</span>`;
      else if (m[5]) {
        out += BASH_KEYWORDS.has(m[5]) ? `<span class="tok-kw">${escapeHtml(m[5])}</span>` : escapeHtml(m[5]);
      }
      last = tokenRe.lastIndex;
    }
    if (last < code.length) out += escapeHtml(code.slice(last));
    return out;
  }

  function highlightCode(code, lang) {
    const clean = String(lang || "text").toLowerCase();
    if (clean === "python" || clean === "py") return highlightPython(code);
    if (clean === "cpp" || clean === "c++" || clean === "cc" || clean === "c") return highlightCpp(code);
    if (clean === "bash" || clean === "sh" || clean === "shell" || clean === "zsh") return highlightBash(code);
    return escapeHtml(code);
  }

  /* ========================================================================
     2. Safe Inline Markdown Renderer (Links, Code, Bold, Italic, Method Icons)
     ======================================================================== */
  function renderInlineMarkdown(md) {
    if (!md) return "";
    const placeholders = [];
    function stash(html) {
      const idx = placeholders.length;
      placeholders.push(html);
      return `\u0000PH${idx}\u0000`;
    }

    let s = String(md);

    // 1. Preserve sanitized inline <img ... /> tags emitted by compiler
    s = s.replace(/<img\s+([^>]+?)\s*\/?>/gi, function (_match, attrs) {
      const srcM = attrs.match(/src="([^"]+)"/i);
      if (!srcM) return "";
      const src = escapeHtml(srcM[1]);
      const altM = attrs.match(/alt="([^"]*)"/i);
      const wM = attrs.match(/width="([^"]*)"/i);
      const hM = attrs.match(/height="([^"]*)"/i);
      const clsM = attrs.match(/class="([^"]*)"/i);
      const parts = [`src="${src}"`, `alt="${escapeHtml(altM ? altM[1] : "")}"`];
      if (wM) parts.push(`width="${escapeHtml(wM[1])}"`);
      if (hM) parts.push(`height="${escapeHtml(hM[1])}"`);
      if (clsM) parts.push(`class="${escapeHtml(clsM[1])}"`);
      return stash(`<img ${parts.join(" ")} loading="lazy" />`);
    });

    // 2. Preserve inline `code` spans before bold/italic/link parsing
    s = s.replace(/`([^`]+)`/g, function (_m, inner) {
      return stash(`<code>${escapeHtml(inner)}</code>`);
    });

    // 3. Preserve <br> / <br/>
    s = s.replace(/<br\s*\/?>/gi, function () {
      return stash("<br />");
    });

    // 4. Preserve Markdown images ![alt](src)
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, function (_m, alt, src) {
      let cls = "doc-embedded-img";
      if (src.includes("colab-badge.svg")) cls = "doc-badge-img";
      else if (src.includes("method_icons/")) cls = "doc-inline-icon";
      return stash(`<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" class="${cls}" loading="lazy" />`);
    });

    // 4b. Defense-in-depth: safely render any sanitized inline <a href="...">...</a> links
    s = s.replace(/<a\s+[^>]*href=(?:"([^"]+)"|'([^']+)')[^>]*>([\s\S]*?)<\/a>/gi, function (_m, h1, h2, inner) {
      const href = String(h1 || h2 || "").trim();
      if (!/^(?:https?:\/\/|\.?\/|#)/i.test(href)) return escapeHtml(inner);
      const isExt = /^https?:\/\//i.test(href);
      const extra = isExt ? ' target="_blank" rel="noopener noreferrer"' : "";
      const renderedLabel = formatEmphasis(escapeHtml(inner));
      return stash(`<a href="${escapeHtml(href)}"${extra}>${renderedLabel}</a>`);
    });

    // 5. Preserve Markdown links [label](href)
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_m, label, href) {
      const isExt = /^https?:\/\//i.test(href);
      const extra = isExt ? ' target="_blank" rel="noopener noreferrer"' : "";
      const renderedLabel = formatEmphasis(escapeHtml(label));
      return stash(`<a href="${escapeHtml(href)}"${extra}>${renderedLabel}</a>`);
    });

    // Escape remaining raw HTML and apply emphasis
    s = formatEmphasis(escapeHtml(s));

    for (let pass = 0; pass < 3; pass += 1) {
      if (!s.includes("\u0000PH")) break;
      s = s.replace(/\u0000PH(\d+)\u0000/g, function (_m, idxStr) {
        return placeholders[Number(idxStr)] ?? "";
      });
    }
    return s;
  }

  function formatEmphasis(escaped) {
    let out = escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return out;
  }

  /* ========================================================================
     3. Block Rendering (Guides View)
     ======================================================================== */
  const EXEC_FILTERS = [
    { id: "all", label: "All" },
    { id: "one_day", label: "1-Day" },
    { id: "multi_day", label: "Multi-Day" },
    { id: "no_news", label: "No News" },
    { id: "with_news", label: "With News" },
    { id: "adaptive", label: "Adaptive XL–S" },
    { id: "agents", label: "Agents V6" },
  ];

  function rowMatchesExecFilter(rowTextLower, filterId) {
    if (filterId === "all") return true;
    if (filterId === "one_day") {
      return rowTextLower.includes("1-day") || rowTextLower.includes("one-day") || rowTextLower.includes("2023-01-30 alone");
    }
    if (filterId === "multi_day") {
      return rowTextLower.includes("multi-day") || rowTextLower.includes("5-day") || rowTextLower.includes("d12") || rowTextLower.includes("up to 2023-01-30");
    }
    if (filterId === "no_news") {
      return !rowTextLower.includes("news") && !rowTextLower.includes("mm96") && !rowTextLower.includes("multimodal");
    }
    if (filterId === "with_news") {
      return rowTextLower.includes("news") || rowTextLower.includes("mm96") || rowTextLower.includes("multimodal") || rowTextLower.includes("edgar");
    }
    if (filterId === "adaptive") {
      return rowTextLower.includes("adaptive execution") || rowTextLower.includes("online selector") || rowTextLower.includes("equal10");
    }
    if (filterId === "agents") {
      return rowTextLower.includes("agent") || rowTextLower.includes("v6") || rowTextLower.includes("v4");
    }
    return true;
  }

  function renderBlocks(blocks) {
    const frag = document.createDocumentFragment();
    for (const blk of blocks || []) {
      if (blk.type === "paragraph") {
        const p = document.createElement("p");
        p.className = "doc-p";
        p.innerHTML = renderInlineMarkdown(blk.md);
        frag.appendChild(p);
      } else if (blk.type === "callout") {
        const div = document.createElement("div");
        div.className = "doc-callout";
        div.innerHTML = renderInlineMarkdown(blk.md);
        frag.appendChild(div);
      } else if (blk.type === "subheading") {
        const h4 = document.createElement("h4");
        h4.className = "doc-subheading";
        if (blk.id) h4.id = blk.id;
        h4.innerHTML = renderInlineMarkdown(blk.title);
        frag.appendChild(h4);
      } else if (blk.type === "list") {
        const listEl = document.createElement(blk.ordered ? "ol" : "ul");
        listEl.className = "doc-list";
        for (const it of blk.items || []) {
          const li = document.createElement("li");
          li.innerHTML = renderInlineMarkdown(it);
          listEl.appendChild(li);
        }
        frag.appendChild(listEl);
      } else if (blk.type === "code") {
        frag.appendChild(renderCodeCard(blk));
      } else if (blk.type === "table") {
        frag.appendChild(renderTableBlock(blk));
      } else if (blk.type === "figure") {
        frag.appendChild(renderFigureBlock(blk));
      } else if (blk.type === "details") {
        const det = document.createElement("details");
        det.className = "doc-details";
        const sum = document.createElement("summary");
        sum.innerHTML = renderInlineMarkdown(blk.summary);
        det.appendChild(sum);
        const body = document.createElement("div");
        body.className = "doc-details-body";
        body.appendChild(renderBlocks(blk.blocks));
        det.appendChild(body);
        frag.appendChild(det);
      }
    }
    return frag;
  }

  function renderCodeCard(blk) {
    const card = document.createElement("div");
    card.className = "doc-code-card";

    const hdr = document.createElement("div");
    hdr.className = "doc-code-header";

    const badge = document.createElement("span");
    badge.className = "doc-lang-badge";
    badge.textContent = blk.language || "text";
    hdr.appendChild(badge);

    if (blk.status_pill) {
      const sp = document.createElement("span");
      sp.className = `doc-run-pill ${blk.status_pill.cls || ""}`;
      sp.textContent = blk.status_pill.label;
      hdr.appendChild(sp);
    }

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-pill-btn";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", function () {
      copyTextWithFeedback(blk.code, copyBtn);
    });
    hdr.appendChild(copyBtn);
    card.appendChild(hdr);

    const pre = document.createElement("pre");
    pre.className = "doc-code-pre";
    const codeEl = document.createElement("code");
    codeEl.innerHTML = highlightCode(blk.code, blk.language);
    pre.appendChild(codeEl);
    card.appendChild(pre);

    if (blk.output && blk.output.text) {
      const drawer = document.createElement("details");
      drawer.className = "doc-output-drawer";
      if (blk.output.default_open) drawer.open = true;

      const sum = document.createElement("summary");
      sum.className = "doc-output-summary";
      sum.textContent = blk.output.label || "Output";
      drawer.appendChild(sum);

      const outPre = document.createElement("pre");
      outPre.className = "doc-output-pre";
      outPre.textContent = blk.output.text;
      drawer.appendChild(outPre);
      card.appendChild(drawer);
    }

    return card;
  }

  function renderTableBlock(blk) {
    const wrap = document.createElement("div");
    wrap.className = "doc-table-block";

    const rows = blk.rows || [];
    const aligns = blk.alignments || [];
    let activeFilter = "all";
    let searchQuery = "";

    const tbody = document.createElement("tbody");
    const trNodes = [];
    for (const row of rows) {
      const tr = document.createElement("tr");
      const textParts = [];
      row.forEach(function (cellMd, idx) {
        const td = document.createElement("td");
        td.className = `align-${aligns[idx] || "left"}`;
        td.innerHTML = renderInlineMarkdown(cellMd);
        textParts.push(td.textContent || "");
        tr.appendChild(td);
      });
      tr.dataset.rowSearch = textParts.join(" ").toLowerCase();
      trNodes.push(tr);
      tbody.appendChild(tr);
    }

    let countEl = null;
    function applyTableFilters() {
      const q = searchQuery.trim().toLowerCase();
      let shown = 0;
      for (const tr of trNodes) {
        const txt = tr.dataset.rowSearch || "";
        const okFilter = !blk.is_executive || rowMatchesExecFilter(txt, activeFilter);
        const okSearch = !q || txt.includes(q);
        const visible = okFilter && okSearch;
        tr.hidden = !visible;
        if (visible) shown += 1;
      }
      if (countEl) {
        countEl.textContent = `${shown} / ${trNodes.length} rows`;
      }
    }

    if (blk.is_executive || blk.filterable) {
      const toolbar = document.createElement("div");
      toolbar.className = "doc-table-toolbar";

      if (blk.is_executive) {
        const pills = document.createElement("div");
        pills.className = "doc-filter-pills";
        pills.setAttribute("role", "group");
        pills.setAttribute("aria-label", "Filter benchmark methods");
        for (const f of EXEC_FILTERS) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `doc-filter-pill${f.id === "all" ? " is-active" : ""}`;
          btn.textContent = f.label;
          btn.addEventListener("click", function () {
            activeFilter = f.id;
            pills.querySelectorAll(".doc-filter-pill").forEach(function (el) {
              el.classList.toggle("is-active", el === btn);
            });
            applyTableFilters();
          });
          pills.appendChild(btn);
        }
        toolbar.appendChild(pills);
      }

      const swrap = document.createElement("div");
      swrap.className = "doc-table-search-wrap";
      const sInput = document.createElement("input");
      sInput.type = "search";
      sInput.className = "doc-table-search";
      sInput.placeholder = "Filter table rows...";
      sInput.setAttribute("aria-label", "Filter table rows");
      sInput.addEventListener("input", function () {
        searchQuery = sInput.value;
        applyTableFilters();
      });
      countEl = document.createElement("span");
      countEl.className = "doc-table-count";
      countEl.textContent = `${trNodes.length} / ${trNodes.length} rows`;
      swrap.appendChild(sInput);
      swrap.appendChild(countEl);
      toolbar.appendChild(swrap);
      wrap.appendChild(toolbar);
    }

    const scroll = document.createElement("div");
    scroll.className = "doc-table-scroll";
    const table = document.createElement("table");
    table.className = "doc-table";

    const thead = document.createElement("thead");
    const hr = document.createElement("tr");
    (blk.headers || []).forEach(function (hMd, idx) {
      const th = document.createElement("th");
      th.className = `align-${aligns[idx] || "left"}`;
      th.innerHTML = renderInlineMarkdown(hMd);
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);
    table.appendChild(tbody);
    scroll.appendChild(table);
    wrap.appendChild(scroll);
    return wrap;
  }

  function renderFigureBlock(blk) {
    const fig = document.createElement("figure");
    fig.className = "doc-figure";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "doc-figure-btn";
    btn.title = "Click to zoom figure";
    const img = document.createElement("img");
    img.src = blk.src;
    img.alt = blk.alt || "";
    img.loading = "lazy";
    btn.appendChild(img);
    btn.addEventListener("click", function () {
      openLightbox(blk.src, blk.alt || blk.caption || "Figure");
    });
    fig.appendChild(btn);

    if (blk.caption_md || blk.caption) {
      const cap = document.createElement("figcaption");
      cap.innerHTML = blk.caption_md ? renderInlineMarkdown(blk.caption_md) : escapeHtml(blk.caption);
      fig.appendChild(cap);
    }
    return fig;
  }

  /* ========================================================================
     4. Copy Helper, Lightbox & Theme Sync
     ======================================================================== */
  function copyTextWithFeedback(text, btn) {
    const orig = btn.textContent;
    function markCopied() {
      btn.classList.add("is-copied");
      btn.textContent = "Copied ✓";
      window.setTimeout(function () {
        btn.classList.remove("is-copied");
        btn.textContent = orig;
      }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      onDone();
    } catch (_e) {}
  }

  function openLightbox(src, caption) {
    const backdrop = document.getElementById("docs-lightbox");
    const img = document.getElementById("docs-lightbox-img");
    const cap = document.getElementById("docs-lightbox-caption");
    if (!backdrop || !img || !cap) return;
    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("docs-lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const backdrop = document.getElementById("docs-lightbox");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function wireThemeToggle() {
    const btn = document.getElementById("docs-theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_e) {}
    });
  }

  /* ========================================================================
     5. View 1 Colab Notebooks, View 2 Methods Guide & View 3 API Reference
     ======================================================================== */
  function renderColabNotebooks(notebooks) {
    const list = document.getElementById("docs-notebooks-grid");
    const section = document.getElementById("docs-colab-notebooks");
    if (!list || !Array.isArray(notebooks) || notebooks.length === 0) {
      if (section) section.hidden = true;
      return;
    }
    list.innerHTML = "";
    for (const nb of notebooks) {
      const row = document.createElement("div");
      row.className = "nb-row";
      const displayTitle = nb.short_title || nb.title;
      const metaText = nb.cells_meta || (Array.isArray(nb.badges) ? nb.badges.slice(1, 3).join(" · ") : "");
      const dlUrl = nb.download_url || nb.github_url;
      row.innerHTML = `
        <span class="nb-num-badge">NB ${escapeHtml(nb.number)}</span>
        <div class="nb-row-main">
          <div class="nb-row-head">
            <strong class="nb-row-title">${escapeHtml(displayTitle)}</strong>
            ${metaText ? `<span class="nb-meta-pill">${escapeHtml(metaText)}</span>` : ""}
          </div>
          <p class="nb-row-desc">${escapeHtml(nb.description)}</p>
        </div>
        <div class="nb-row-actions">
          <a class="nb-action-primary" href="${escapeHtml(nb.colab_url)}" target="_blank" rel="noopener noreferrer">Open in Colab ↗</a>
          <a class="nb-action-secondary" href="${escapeHtml(dlUrl)}" download="${escapeHtml(nb.filename || "")}" target="_blank" rel="noopener noreferrer">Download</a>
        </div>
      `;
      list.appendChild(row);
    }
  }

  function renderMethodsView(methodsGuide, onNavigateId, taxonomyFigure) {
    const taxBox = document.getElementById("methods-taxonomy-showcase");
    if (taxBox) {
      if (taxonomyFigure && taxonomyFigure.png_src) {
        taxBox.hidden = false;
        taxBox.innerHTML = `
          <div class="methods-taxonomy-head">
            <div>
              <span class="section-eyebrow">High-Resolution Architecture Map · 300 DPI PNG + Vector PDF</span>
              <h3 class="methods-taxonomy-title" id="methods-taxonomy-heading">${escapeHtml(taxonomyFigure.title || "Methods Taxonomy Map")}</h3>
              <p class="methods-taxonomy-caption">${escapeHtml(taxonomyFigure.caption || "Click image to zoom fullscreen")}</p>
            </div>
            <div class="methods-taxonomy-actions">
              <button type="button" class="doc-ext-pill is-btn" id="taxonomy-zoom-btn">Zoom Fullscreen ⤢</button>
              <a class="nb-action-primary" href="${escapeHtml(taxonomyFigure.png_src)}" download="methods_taxonomy_hires.png">Download Hi-Res PNG</a>
              ${
                taxonomyFigure.pdf_href
                  ? `<a class="nb-action-secondary" href="${escapeHtml(taxonomyFigure.pdf_href)}" download="methods_taxonomy_hires.pdf">Download Vector PDF</a>`
                  : ""
              }
            </div>
          </div>
          <button type="button" class="doc-figure-btn methods-taxonomy-preview-btn" id="taxonomy-preview-btn" title="Click to zoom high-resolution methods taxonomy map">
            <img src="${escapeHtml(taxonomyFigure.png_src)}" alt="${escapeHtml(taxonomyFigure.alt || taxonomyFigure.title || "Methods Taxonomy Map")}" loading="lazy" />
          </button>
        `;
        const openTax = function () {
          openLightbox(taxonomyFigure.png_src, taxonomyFigure.title || "Methods Taxonomy Map");
        };
        const previewBtn = taxBox.querySelector("#taxonomy-preview-btn");
        const zoomBtn = taxBox.querySelector("#taxonomy-zoom-btn");
        if (previewBtn) previewBtn.addEventListener("click", openTax);
        if (zoomBtn) zoomBtn.addEventListener("click", openTax);
      } else {
        taxBox.hidden = true;
      }
    }

    const glossGrid = document.getElementById("docs-methods-glossary");
    const stream = document.getElementById("docs-methods-stream");
    if (!methodsGuide) return;

    if (glossGrid && Array.isArray(methodsGuide.glossary)) {
      glossGrid.innerHTML = methodsGuide.glossary
        .map(
          (g) =>
            `<div class="glossary-item"><strong class="glossary-term">${escapeHtml(g.term)}</strong><p class="glossary-meaning">${escapeHtml(g.meaning)}</p></div>`
        )
        .join("");
    }

    if (stream && Array.isArray(methodsGuide.families)) {
      stream.innerHTML = "";
      for (const fam of methodsGuide.families) {
        const card = document.createElement("article");
        card.className = "method-family-card";
        card.id = fam.id;

        const stepsHtml = (fam.how_it_works || [])
          .map((step, i) => `<li><span class="step-num">${i + 1}</span><span>${escapeHtml(step)}</span></li>`)
          .join("");
        const bookChips = (fam.key_models || [])
          .map(
            (m) =>
              `<a class="method-book-chip" href="${escapeHtml(m.book_href)}">${escapeHtml(m.label)} ↗</a>`
          )
          .join("");

        card.innerHTML = `
          <div class="method-card-head">
            <div class="method-head-left">
              <span class="method-num-pill">Family ${escapeHtml(fam.number)}</span>
              <span class="method-badge-pill">${escapeHtml(fam.badge)}</span>
            </div>
            <a class="doc-anchor-link" href="#${escapeHtml(fam.id)}" aria-label="Link to ${escapeHtml(fam.title)}">#</a>
          </div>
          <h3 class="method-card-title">${escapeHtml(fam.title)}</h3>
          <p class="method-card-subtitle">${escapeHtml(fam.subtitle)}</p>

          <div class="plain-english-box">
            <span class="plain-english-label">What it does (in plain English)</span>
            <p>${escapeHtml(fam.plain_english)}</p>
          </div>

          <div class="method-steps-block">
            <h4>Step-by-step how it works</h4>
            <ol class="method-steps-list">${stepsHtml}</ol>
          </div>

          <div class="method-facts-grid">
            <div class="method-fact-box">
              <span class="fact-label">Inputs</span>
              <p>${escapeHtml(fam.inputs)}</p>
            </div>
            <div class="method-fact-box">
              <span class="fact-label">When to use it</span>
              <p>${escapeHtml(fam.when_to_use)}</p>
            </div>
            <div class="method-fact-box">
              <span class="fact-label">Honest trade-offs</span>
              <p>${escapeHtml(fam.tradeoffs)}</p>
            </div>
          </div>

          <div class="method-headline-strip">
            <span class="headline-kicker">Audited Result</span>
            <span class="headline-text">${escapeHtml(fam.headline_result)}</span>
          </div>

          <div class="method-card-footer">
            <div class="method-book-links">
              <span class="footer-links-label">Methods Book cards:</span>
              ${bookChips}
            </div>
            <div class="method-cta-row">
              <a class="doc-ext-pill" href="${escapeHtml(fam.studio_link || "./index.html#studio")}">Open in Live Studio ↗</a>
              <button type="button" class="doc-ext-pill is-btn" data-api-jump="${escapeHtml((fam.api_link || "").replace(/^#/, ""))}">See API Reference →</button>
            </div>
          </div>
        `;
        const apiJumpBtn = card.querySelector("[data-api-jump]");
        if (apiJumpBtn) {
          apiJumpBtn.addEventListener("click", function () {
            const tid = apiJumpBtn.getAttribute("data-api-jump");
            if (tid) onNavigateId(tid);
          });
        }
        stream.appendChild(card);
      }
    }
  }

  function renderApiView(apiRef) {
    const pillsWrap = document.getElementById("docs-api-group-pills");
    const filterInput = document.getElementById("docs-api-filter-input");
    const countEl = document.getElementById("docs-api-match-count");
    const stream = document.getElementById("docs-api-stream");
    if (!apiRef || !stream) return { setGroupFilter: function () {}, clearFilters: function () {} };

    const groups = apiRef.groups || [];
    const entries = apiRef.entries || [];
    let activeGroup = "all";
    let textQuery = "";

    const groupMap = new Map();
    for (const g of groups) groupMap.set(g.id, g);

    // Build filter pills
    const pillButtons = [];
    if (pillsWrap) {
      pillsWrap.innerHTML = "";
      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "doc-filter-pill is-active";
      allBtn.dataset.groupId = "all";
      allBtn.textContent = `All (${entries.length})`;
      pillsWrap.appendChild(allBtn);
      pillButtons.push(allBtn);

      for (const g of groups) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "doc-filter-pill";
        btn.dataset.groupId = g.id;
        btn.textContent = `${g.short_label} (${g.count})`;
        pillsWrap.appendChild(btn);
        pillButtons.push(btn);
      }
    }

    // Group entries into clean sections
    stream.innerHTML = "";
    const groupNodes = [];
    const cardNodes = [];

    for (const g of groups) {
      const grpEntries = entries.filter((e) => e.group === g.id);
      const sec = document.createElement("section");
      sec.className = "api-group-section";
      sec.id = `api-group-${g.id}`;
      sec.dataset.groupId = g.id;

      const ghdr = document.createElement("div");
      ghdr.className = "api-group-header";
      ghdr.innerHTML = `
        <div class="api-group-head-row">
          <h3 class="api-group-title">${escapeHtml(g.label)}</h3>
          <span class="api-group-count-pill">${grpEntries.length} APIs</span>
        </div>
        <p class="api-group-desc">${escapeHtml(g.description)}</p>
      `;
      sec.appendChild(ghdr);

      for (const entry of grpEntries) {
        const card = document.createElement("article");
        card.className = "api-entry-card";
        card.id = entry.id;
        card.dataset.groupId = entry.group;
        card.dataset.apiName = entry.name;

        const argNamesJoined = (entry.params || []).map((p) => `${p.raw_name} ${p.description}`).join(" ");
        card.dataset.searchBlob = `${entry.name} ${entry.signature} ${entry.what_it_does} ${entry.returns} ${argNamesJoined}`.toLowerCase();

        for (const alias of entry.aliases || []) {
          if (alias && alias !== entry.id) {
            const anc = document.createElement("span");
            anc.id = alias;
            anc.className = "doc-alias-anchor";
            card.appendChild(anc);
          }
        }

        // Top header bar
        const head = document.createElement("div");
        head.className = "api-card-head";
        const badgeCls = entry.runnable ? "is-runnable" : "is-external";
        const badgeLbl = entry.runnable ? "Runnable Example" : "Requires Local Tapes / C++";
        head.innerHTML = `
          <div class="api-card-title-row">
            <h4 class="api-card-name"><code>${escapeHtml(entry.name)}</code></h4>
            <span class="api-status-pill ${badgeCls}">${badgeLbl}</span>
          </div>
          <div class="api-card-meta-right">
            <span class="api-param-count">${entry.param_count} ${entry.param_count === 1 ? "arg" : "args"}</span>
            <a class="doc-anchor-link" href="#${escapeHtml(entry.id)}" aria-label="Permalink to ${escapeHtml(entry.name)}">#</a>
          </div>
        `;
        card.appendChild(head);

        // Import + live signature strip
        const sigBox = document.createElement("div");
        sigBox.className = "api-signature-box";
        const sigCode = `${entry.import_stmt}\n${entry.signature}`;
        const sigPre = document.createElement("pre");
        sigPre.className = "api-signature-pre";
        sigPre.innerHTML = `<code>${highlightPython(sigCode)}</code>`;
        const sigCopy = document.createElement("button");
        sigCopy.type = "button";
        sigCopy.className = "copy-pill-btn";
        sigCopy.textContent = "Copy";
        sigCopy.addEventListener("click", function () {
          copyTextWithFeedback(entry.signature, sigCopy);
        });
        sigBox.appendChild(sigPre);
        sigBox.appendChild(sigCopy);
        card.appendChild(sigBox);

        // Plain-English explanation
        const whatP = document.createElement("p");
        whatP.className = "api-what-it-does";
        whatP.textContent = entry.what_it_does;
        card.appendChild(whatP);

        // Arguments table (complete live-audited coverage)
        const params = entry.params || [];
        if (params.length > 0) {
          const argSection = document.createElement("div");
          argSection.className = "api-args-section";

          const argHdr = document.createElement("div");
          argHdr.className = "api-sub-label";
          argHdr.textContent = `Arguments (${params.length} — live-audited from Python signature)`;
          argSection.appendChild(argHdr);

          const buildRowsHtml = (list) =>
            list
              .map(
                (p) =>
                  `<tr class="api-arg-row" data-arg-name="${escapeHtml(p.raw_name)}">` +
                  `<td class="api-arg-name-cell"><code>${escapeHtml(p.name)}</code>${p.required ? '<span class="arg-req-dot" title="Required">required</span>' : ""}</td>` +
                  `<td class="api-arg-default-cell"><code>${escapeHtml(p.default)}</code></td>` +
                  `<td class="api-arg-desc-cell">${escapeHtml(p.description)}</td>` +
                  `</tr>`
              )
              .join("");

          const hasOverflow = params.length > MAX_VISIBLE_ARGS;
          const visibleParams = hasOverflow ? params.slice(0, 6) : params;
          const hiddenParams = hasOverflow ? params.slice(6) : [];

          const tblWrap = document.createElement("div");
          tblWrap.className = "doc-table-scroll";
          tblWrap.innerHTML = `
            <table class="doc-table api-args-table">
              <thead>
                <tr><th>Argument</th><th>Default</th><th>Simple Explanation</th></tr>
              </thead>
              <tbody>${buildRowsHtml(visibleParams)}</tbody>
            </table>
          `;
          argSection.appendChild(tblWrap);

          if (hasOverflow) {
            const det = document.createElement("details");
            det.className = "api-more-args-details";
            det.innerHTML = `
              <summary class="api-more-args-summary">Show remaining ${hiddenParams.length} arguments (${params.length} total)</summary>
              <div class="doc-table-scroll">
                <table class="doc-table api-args-table">
                  <tbody>${buildRowsHtml(hiddenParams)}</tbody>
                </table>
              </div>
            `;
            argSection.appendChild(det);
          }
          card.appendChild(argSection);
        } else {
          const noArgs = document.createElement("div");
          noArgs.className = "api-no-args";
          noArgs.textContent = "Takes no arguments — call directly with ().";
          card.appendChild(noArgs);
        }

        // Returns callout
        const retBox = document.createElement("div");
        retBox.className = "api-returns-box";
        retBox.innerHTML = `<span class="api-returns-label">Returns</span><span>${escapeHtml(entry.returns)}</span>`;
        card.appendChild(retBox);

        // Runnable code example + live captured output
        const codeCard = renderCodeCard({
          language: "python",
          code: entry.example_code,
          status_pill: entry.runnable
            ? { label: "Live Captured Output", cls: "is-runnable" }
            : { label: "External Data / C++ Example", cls: "is-external" },
          output: entry.example_output
            ? {
                label: entry.runnable ? "Captured Python Output" : "Expected Output Shape",
                text: entry.example_output,
                default_open: true,
              }
            : null,
        });
        card.appendChild(codeCard);

        sec.appendChild(card);
        cardNodes.push(card);
      }

      stream.appendChild(sec);
      groupNodes.push(sec);
    }

    function applyApiFilter() {
      const q = textQuery.trim().toLowerCase();
      let shownCards = 0;
      for (const card of cardNodes) {
        const okGrp = activeGroup === "all" || card.dataset.groupId === activeGroup;
        const okTxt = !q || (card.dataset.searchBlob || "").includes(q);
        const vis = okGrp && okTxt;
        card.hidden = !vis;
        if (vis) shownCards += 1;
      }
      for (const sec of groupNodes) {
        const anyVisible = Array.from(sec.querySelectorAll(".api-entry-card")).some((c) => !c.hidden);
        sec.hidden = !anyVisible;
      }
      if (countEl) {
        countEl.textContent = `${shownCards} / ${cardNodes.length} APIs`;
      }
    }

    function setGroupFilter(gid) {
      activeGroup = gid || "all";
      pillButtons.forEach((b) => {
        b.classList.toggle("is-active", b.dataset.groupId === activeGroup);
      });
      applyApiFilter();
    }

    function clearFilters() {
      textQuery = "";
      if (filterInput) filterInput.value = "";
      setGroupFilter("all");
    }

    pillButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        setGroupFilter(btn.dataset.groupId || "all");
      });
    });

    if (filterInput) {
      filterInput.addEventListener("input", function () {
        textQuery = filterInput.value;
        applyApiFilter();
      });
    }

    return { setGroupFilter, clearFilters };
  }

  /* ========================================================================
     6. Main Page Bootstrap, 3-View Orchestration, Omnibox Search & Scrollspy
     ======================================================================== */
  function initDocsPortal() {
    const data = globalThis.OLIVIE_DOCS_DATA;
    if (!data || !Array.isArray(data.chapters)) return;

    const verChip = document.getElementById("docs-version-chip");
    if (verChip) verChip.textContent = `v${data.version || VERSION}`;

    const st = data.stats || {};
    const statsPill = document.getElementById("docs-hero-stats");
    if (statsPill) {
      statsPill.textContent = `${st.chapter_count || data.chapters.length} Chapters · ${st.method_family_count || 6} Method Guides · ${st.api_count || 50} APIs (${st.api_param_count || 296} Args)`;
    }

    const tabGuidesMeta = document.getElementById("docs-tab-guides-meta");
    if (tabGuidesMeta) {
      tabGuidesMeta.textContent = `${st.chapter_count || 6} Chapters · ${st.notebook_count || 5} Notebooks`;
    }
    const tabMethodsMeta = document.getElementById("docs-tab-methods-meta");
    if (tabMethodsMeta) {
      tabMethodsMeta.textContent = `${st.method_family_count || 6} Families · Plain English`;
    }
    const tabApiMeta = document.getElementById("docs-tab-api-meta");
    if (tabApiMeta) {
      tabApiMeta.textContent = `${st.api_count || 50} Functions · ${st.api_param_count || 296} Args`;
    }

    const kpiGrid = document.getElementById("docs-hero-kpis");
    if (kpiGrid && Array.isArray(data.kpis)) {
      kpiGrid.innerHTML = data.kpis
        .map(
          (k) =>
            `<div class="hero-kpi-chip"><span class="hero-kpi-value">${escapeHtml(k.value)}</span><span class="hero-kpi-label">${escapeHtml(k.label)}</span><span class="hero-kpi-sub">${escapeHtml(k.sub)}</span></div>`
        )
        .join("");
    }

    // Build complete ID -> owning view map across all 3 views
    const idToView = new Map();
    const symbolToApiId = new Map();
    for (const ch of data.chapters || []) {
      idToView.set(ch.id, "guides");
      for (const a of ch.aliases || []) idToView.set(a, "guides");
      for (const sec of ch.sections || []) {
        idToView.set(sec.id, "guides");
        for (const a of sec.aliases || []) idToView.set(a, "guides");
      }
    }
    idToView.set("docs-colab-notebooks", "guides");
    idToView.set("methods-overview", "methods");
    idToView.set("methods-taxonomy-showcase", "methods");
    idToView.set("methods-glossary", "methods");
    if (data.methods_guide && Array.isArray(data.methods_guide.families)) {
      for (const fam of data.methods_guide.families) {
        idToView.set(fam.id, "methods");
      }
    }
    idToView.set("api-overview", "api");
    if (data.api_reference && Array.isArray(data.api_reference.groups)) {
      for (const g of data.api_reference.groups) {
        idToView.set(`api-group-${g.id}`, "api");
      }
    }
    if (data.api_reference && Array.isArray(data.api_reference.entries)) {
      for (const e of data.api_reference.entries) {
        idToView.set(e.id, "api");
        symbolToApiId.set(e.name, e.id);
        const shortSym = e.name.split(".").pop();
        if (shortSym && !symbolToApiId.has(shortSym)) {
          symbolToApiId.set(shortSym, e.id);
        }
        for (const a of e.aliases || []) idToView.set(a, "api");
      }
    }
    symbolToApiId.set("to_decisions", "api-ModelPrediction.to_decisions");
    symbolToApiId.set("to_compact_surface", "api-ModelPrediction.to_compact_surface");

    const tree = document.getElementById("docs-chapter-tree");
    const railLabel = document.getElementById("docs-rail-primary-label");
    const apiChips = document.getElementById("docs-api-chips");
    const content = document.getElementById("docs-content");
    const rightToc = document.getElementById("docs-on-this-page");
    const readtimeEl = document.getElementById("docs-active-readtime");
    const pagerEl = document.getElementById("docs-pager");
    const leftRail = document.getElementById("docs-left-rail");
    const drawerBackdrop = document.getElementById("docs-drawer-backdrop");
    const mobileNavBtn = document.getElementById("docs-mobile-nav-btn");

    const panels = {
      guides: document.getElementById("docs-view-guides"),
      methods: document.getElementById("docs-view-methods"),
      api: document.getElementById("docs-view-api"),
    };
    const tabs = {
      guides: document.getElementById("docs-tab-guides"),
      methods: document.getElementById("docs-tab-methods"),
      api: document.getElementById("docs-tab-api"),
    };

    let activeView = "guides";
    let currentChapterId = null;

    function closeMobileDrawer() {
      if (leftRail) leftRail.classList.remove("is-open");
      if (drawerBackdrop) drawerBackdrop.hidden = true;
      if (mobileNavBtn) mobileNavBtn.setAttribute("aria-expanded", "false");
    }

    function openMobileDrawer() {
      if (leftRail) leftRail.classList.add("is-open");
      if (drawerBackdrop) drawerBackdrop.hidden = false;
      if (mobileNavBtn) mobileNavBtn.setAttribute("aria-expanded", "true");
    }

    if (mobileNavBtn) {
      mobileNavBtn.addEventListener("click", function () {
        if (leftRail && leftRail.classList.contains("is-open")) closeMobileDrawer();
        else openMobileDrawer();
      });
    }
    const closeRailBtn = document.getElementById("docs-rail-close-btn");
    if (closeRailBtn) closeRailBtn.addEventListener("click", closeMobileDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeMobileDrawer);

    // Render View 1 Chapters & build sectionToChapter map
    const sectionToChapter = new Map();
    const observedGuideTargets = [];

    if (content) content.innerHTML = "";
    data.chapters.forEach(function (ch) {
      sectionToChapter.set(ch.id, ch);
      if (!content) return;

      const card = document.createElement("article");
      card.className = "doc-chapter-card";
      card.id = ch.id;

      for (const alias of ch.aliases || []) {
        if (alias && alias !== ch.id) {
          const anc = document.createElement("span");
          anc.id = alias;
          anc.className = "doc-alias-anchor";
          card.appendChild(anc);
        }
      }

      const hdr = document.createElement("div");
      hdr.className = "doc-chapter-header";
      const h2 = document.createElement("h2");
      h2.className = "doc-chapter-title";
      h2.innerHTML = `${renderInlineMarkdown(ch.title)} <a class="doc-anchor-link" href="#${escapeHtml(ch.id)}" aria-label="Link to ${escapeHtml(ch.title_text)}">#</a>`;
      hdr.appendChild(h2);

      const rt = document.createElement("span");
      rt.className = "doc-chapter-readtime";
      rt.textContent = `~${ch.est_minutes} min`;
      hdr.appendChild(rt);
      card.appendChild(hdr);

      if (ch.plain_english && ch.plain_english.summary) {
        const pe = document.createElement("div");
        pe.className = "plain-english-box is-chapter";
        pe.innerHTML =
          `<span class="plain-english-label">In plain English</span>` +
          `<p>${escapeHtml(ch.plain_english.summary)}</p>` +
          (ch.plain_english.takeaway
            ? `<p class="plain-english-takeaway"><strong>What you'll learn:</strong> ${escapeHtml(ch.plain_english.takeaway)}</p>`
            : "");
        card.appendChild(pe);
      }

      card.appendChild(renderBlocks(ch.intro_blocks));
      observedGuideTargets.push(card);

      for (const sec of ch.sections || []) {
        sectionToChapter.set(sec.id, ch);
        const secEl = document.createElement("section");
        secEl.className = "doc-section";
        secEl.id = sec.id;

        for (const alias of sec.aliases || []) {
          if (alias && alias !== sec.id) {
            const anc = document.createElement("span");
            anc.id = alias;
            anc.className = "doc-alias-anchor";
            secEl.appendChild(anc);
          }
        }

        const h3 = document.createElement("h3");
        h3.className = "doc-section-title";
        h3.innerHTML = `<span>${renderInlineMarkdown(sec.title)}</span><a class="doc-anchor-link" href="#${escapeHtml(sec.id)}" aria-label="Link to ${escapeHtml(sec.title_text)}">#</a>`;
        secEl.appendChild(h3);
        secEl.appendChild(renderBlocks(sec.blocks));
        card.appendChild(secEl);
        observedGuideTargets.push(secEl);
      }

      content.appendChild(card);
    });

    // Render View 3 API Reference first so controls handle is ready
    const apiCtrl = renderApiView(data.api_reference);

    function highlightNavAndToc(activeId) {
      document.querySelectorAll("[data-nav-target]").forEach(function (el) {
        el.classList.toggle("is-active", el.dataset.navTarget === activeId);
      });
      document.querySelectorAll("[data-toc-id]").forEach(function (el) {
        el.classList.toggle("is-active", el.dataset.tocId === activeId);
      });
    }

    function updateRightTocForGuides(activeId) {
      const ch = sectionToChapter.get(activeId) || data.chapters[0];
      if (!ch) return;
      if (currentChapterId !== ch.id || activeView !== "guides") {
        currentChapterId = ch.id;
        if (readtimeEl) readtimeEl.textContent = `~${ch.est_minutes} min`;
        if (rightToc) {
          const tocHtml = [];
          for (const itemCh of data.chapters || []) {
            tocHtml.push(
              `<a class="right-toc-link is-chapter" href="#${escapeHtml(itemCh.id)}" data-toc-id="${escapeHtml(itemCh.id)}">${itemCh.number}. ${escapeHtml(itemCh.short_title)}</a>`
            );
            if (itemCh.id === ch.id && Array.isArray(itemCh.sections) && itemCh.sections.length > 0) {
              for (const s of itemCh.sections) {
                tocHtml.push(
                  `<a class="right-toc-link is-sub" href="#${escapeHtml(s.id)}" data-toc-id="${escapeHtml(s.id)}">${escapeHtml(s.title_text)}</a>`
                );
              }
            }
          }
          rightToc.innerHTML = tocHtml.join("");
        }
        if (pagerEl) {
          const idx = data.chapters.findIndex((c) => c.id === ch.id);
          const prev = idx > 0 ? data.chapters[idx - 1] : null;
          const next = idx >= 0 && idx + 1 < data.chapters.length ? data.chapters[idx + 1] : null;
          pagerEl.innerHTML =
            (prev
              ? `<a class="pager-link is-prev" href="#${escapeHtml(prev.id)}"><span class="pager-kicker">← Previous Chapter</span><span class="pager-title">${escapeHtml(prev.title_text)}</span></a>`
              : `<div></div>`) +
            (next
              ? `<a class="pager-link is-next" href="#${escapeHtml(next.id)}"><span class="pager-kicker">Next Chapter →</span><span class="pager-title">${escapeHtml(next.title_text)}</span></a>`
              : `<div></div>`);
        }
      }
      highlightNavAndToc(activeId);
    }

    function renderLeftRailForView(viewName) {
      if (!tree) return;
      tree.innerHTML = "";

      if (viewName === "guides") {
        if (railLabel) railLabel.textContent = "Chapters";
        const nbLink = document.createElement("a");
        nbLink.className = "rail-chapter-link rail-special-link";
        nbLink.href = "#docs-colab-notebooks";
        nbLink.dataset.navTarget = "docs-colab-notebooks";
        nbLink.innerHTML = `<span class="rail-ch-num">★</span><span>Colab Notebooks (01–05)</span>`;
        nbLink.addEventListener("click", closeMobileDrawer);
        tree.appendChild(nbLink);

        for (const ch of data.chapters || []) {
          const grp = document.createElement("div");
          grp.className = "rail-chapter-group";
          const row = document.createElement("div");
          row.className = "rail-chapter-row";
          if (ch.sections && ch.sections.length > 0) {
            const tog = document.createElement("button");
            tog.type = "button";
            tog.className = "rail-chapter-toggle";
            tog.textContent = "▾";
            tog.setAttribute("aria-label", `Toggle ${ch.short_title} subsections`);
            tog.addEventListener("click", function () {
              grp.classList.toggle("is-collapsed");
            });
            row.appendChild(tog);
          }
          const chLink = document.createElement("a");
          chLink.className = "rail-chapter-link";
          chLink.href = `#${ch.id}`;
          chLink.dataset.navTarget = ch.id;
          chLink.innerHTML = `<span class="rail-ch-num">${ch.number}.</span><span>${escapeHtml(ch.short_title)}</span>`;
          chLink.addEventListener("click", closeMobileDrawer);
          row.appendChild(chLink);
          grp.appendChild(row);

          if (ch.sections && ch.sections.length > 0) {
            const subList = document.createElement("div");
            subList.className = "rail-sub-list";
            for (const sec of ch.sections) {
              const sl = document.createElement("a");
              sl.className = "rail-sub-link";
              sl.href = `#${sec.id}`;
              sl.dataset.navTarget = sec.id;
              sl.textContent = sec.title_text;
              sl.addEventListener("click", closeMobileDrawer);
              subList.appendChild(sl);
            }
            grp.appendChild(subList);
          }
          tree.appendChild(grp);
        }
      } else if (viewName === "methods") {
        if (railLabel) railLabel.textContent = "How Methods Work";
        if (data.taxonomy_figure && data.taxonomy_figure.png_src) {
          const taxLink = document.createElement("a");
          taxLink.className = "rail-chapter-link rail-special-link";
          taxLink.href = "#methods-taxonomy-showcase";
          taxLink.dataset.navTarget = "methods-taxonomy-showcase";
          taxLink.innerHTML = `<span class="rail-ch-num">Map</span><span>Taxonomy Diagram (PNG/PDF)</span>`;
          taxLink.addEventListener("click", closeMobileDrawer);
          tree.appendChild(taxLink);
        }
        const gl = document.createElement("a");
        gl.className = "rail-chapter-link rail-special-link";
        gl.href = "#methods-glossary";
        gl.dataset.navTarget = "methods-glossary";
        gl.innerHTML = `<span class="rail-ch-num">Aa</span><span>Plain-English Glossary</span>`;
        gl.addEventListener("click", closeMobileDrawer);
        tree.appendChild(gl);

        for (const fam of (data.methods_guide && data.methods_guide.families) || []) {
          const link = document.createElement("a");
          link.className = "rail-chapter-link";
          link.href = `#${fam.id}`;
          link.dataset.navTarget = fam.id;
          link.innerHTML = `<span class="rail-ch-num">${escapeHtml(fam.number)}.</span><span>${escapeHtml(fam.title)}</span>`;
          link.addEventListener("click", closeMobileDrawer);
          tree.appendChild(link);
        }
      } else if (viewName === "api") {
        if (railLabel) railLabel.textContent = "API Reference Groups";
        const groups = (data.api_reference && data.api_reference.groups) || [];
        const entries = (data.api_reference && data.api_reference.entries) || [];
        for (const g of groups) {
          const grp = document.createElement("div");
          grp.className = "rail-chapter-group";
          const row = document.createElement("div");
          row.className = "rail-chapter-row";
          const tog = document.createElement("button");
          tog.type = "button";
          tog.className = "rail-chapter-toggle";
          tog.textContent = "▾";
          tog.setAttribute("aria-label", `Toggle ${g.label} functions`);
          tog.addEventListener("click", function () {
            grp.classList.toggle("is-collapsed");
          });
          row.appendChild(tog);

          const gLink = document.createElement("a");
          gLink.className = "rail-chapter-link";
          gLink.href = `#api-group-${g.id}`;
          gLink.dataset.navTarget = `api-group-${g.id}`;
          gLink.innerHTML = `<span>${escapeHtml(g.short_label)}</span><span class="rail-count-tag">${g.count}</span>`;
          gLink.addEventListener("click", function () {
            apiCtrl.clearFilters();
            closeMobileDrawer();
          });
          row.appendChild(gLink);
          grp.appendChild(row);

          const subList = document.createElement("div");
          subList.className = "rail-sub-list";
          for (const e of entries.filter((x) => x.group === g.id)) {
            const el = document.createElement("a");
            el.className = "rail-sub-link is-mono";
            el.href = `#${e.id}`;
            el.dataset.navTarget = e.id;
            el.textContent = e.name;
            el.title = e.name;
            el.addEventListener("click", function () {
              apiCtrl.clearFilters();
              closeMobileDrawer();
            });
            subList.appendChild(el);
          }
          grp.appendChild(subList);
          tree.appendChild(grp);
        }
      }
    }

    function updateRightTocForNonGuides(viewName) {
      if (!rightToc) return;
      if (viewName === "methods") {
        if (readtimeEl) readtimeEl.textContent = "6 families";
        const leadItems = [];
        if (data.taxonomy_figure && data.taxonomy_figure.png_src) {
          leadItems.push({ id: "methods-taxonomy-showcase", label: "Methods Taxonomy Map" });
        }
        leadItems.push({ id: "methods-glossary", label: "Plain-English Glossary" });
        const items = leadItems.concat(
          ((data.methods_guide && data.methods_guide.families) || []).map((f) => ({
            id: f.id,
            label: `${f.number}. ${f.title}`,
          }))
        );
        rightToc.innerHTML = items
          .map(
            (it) =>
              `<a class="right-toc-link" href="#${escapeHtml(it.id)}" data-toc-id="${escapeHtml(it.id)}">${escapeHtml(it.label)}</a>`
          )
          .join("");
      } else if (viewName === "api") {
        if (readtimeEl) readtimeEl.textContent = `${st.api_count || 50} APIs`;
        const groups = (data.api_reference && data.api_reference.groups) || [];
        rightToc.innerHTML = groups
          .map(
            (g) =>
              `<a class="right-toc-link" href="#api-group-${escapeHtml(g.id)}" data-toc-id="api-group-${escapeHtml(g.id)}">${escapeHtml(g.label)} (${g.count})</a>`
          )
          .join("");
      }
    }

    function switchView(nextView, opts) {
      const options = opts || {};
      const valid = nextView === "methods" || nextView === "api" ? nextView : "guides";
      const changed = activeView !== valid;
      activeView = valid;

      for (const k of ["guides", "methods", "api"]) {
        if (panels[k]) panels[k].hidden = k !== valid;
        if (tabs[k]) {
          tabs[k].classList.toggle("is-active", k === valid);
          tabs[k].setAttribute("aria-selected", k === valid ? "true" : "false");
        }
      }

      if (changed || !tree || tree.childElementCount === 0) {
        renderLeftRailForView(valid);
      }
      if (valid === "guides") {
        currentChapterId = null;
        if (data.chapters.length > 0) updateRightTocForGuides(data.chapters[0].id);
      } else {
        updateRightTocForNonGuides(valid);
      }

      if (options.scrollToSwitcher) {
        const bar = document.getElementById("docs-view-switcher");
        if (bar) bar.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function scrollElementIntoViewPrecise(node, opts) {
      if (!node) return;
      const options = opts || {};
      const topBar = document.getElementById("docs-topbar");
      const topBarH = topBar ? topBar.getBoundingClientRect().height : 60;
      const apiBar = activeView === "api" ? document.getElementById("docs-api-toolbar") : null;
      const apiBarH =
        apiBar && window.getComputedStyle(apiBar).position === "sticky"
          ? apiBar.getBoundingClientRect().height
          : 0;
      const offset = topBarH + apiBarH + 20;
      const rect = node.getBoundingClientRect();
      const targetTop = options.center
        ? Math.max(0, window.scrollY + rect.top - Math.max(offset, Math.round(window.innerHeight * 0.38)))
        : Math.max(0, window.scrollY + rect.top - offset);
      window.scrollTo({
        top: targetTop,
        behavior: options.instant ? "instant" : "smooth",
      });
    }

    function navigateToTargetId(rawId, opts) {
      const options = opts || {};
      let targetId = String(rawId || "").replace(/^#/, "");
      if (!idToView.has(targetId) && options.fallbackSymbol) {
        const mapped = symbolToApiId.get(options.fallbackSymbol);
        if (mapped) targetId = mapped;
      }

      const ownerView = idToView.get(targetId) || (targetId.startsWith("api-") ? "api" : targetId.startsWith("method-") ? "methods" : "guides");
      const viewSwitched = activeView !== ownerView;
      switchView(ownerView, { scrollToSwitcher: false });

      if (ownerView === "api") {
        apiCtrl.clearFilters();
      }

      const el = document.getElementById(targetId);
      if (el) {
        if (options.updateHistory !== false) {
          window.history.replaceState(null, "", `#${targetId}`);
        }
        if (ownerView === "guides") updateRightTocForGuides(targetId);
        else highlightNavAndToc(targetId);

        let argRow = null;
        if (options.argName) {
          argRow = el.querySelector(`tr[data-arg-name="${escapeHtml(options.argName)}"]`);
          if (argRow) {
            const parentDetails = argRow.closest("details");
            if (parentDetails) parentDetails.open = true;
          }
        }

        // Flush layout after view switch & details expansion, then scroll accurately in rAF
        void el.offsetHeight;
        const doScroll = function () {
          if (argRow) {
            scrollElementIntoViewPrecise(argRow, { center: true, instant: viewSwitched || Boolean(options.instant) });
            argRow.classList.remove("is-arg-flash");
            void argRow.offsetWidth;
            argRow.classList.add("is-arg-flash");
          } else {
            scrollElementIntoViewPrecise(el, { center: false, instant: viewSwitched || Boolean(options.instant) });
          }
        };
        if (typeof window.requestAnimationFrame === "function") {
          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(doScroll);
          });
        } else {
          doScroll();
        }
      }
      closeMobileDrawer();
    }

    // Wire Segmented Mode Switcher buttons
    for (const k of ["guides", "methods", "api"]) {
      if (tabs[k]) {
        tabs[k].addEventListener("click", function () {
          switchView(k, { scrollToSwitcher: false });
        });
      }
    }

    const methodsJumpApiBtn = document.getElementById("methods-jump-api-btn");
    if (methodsJumpApiBtn) {
      methodsJumpApiBtn.addEventListener("click", function () {
        switchView("api", { scrollToSwitcher: true });
      });
    }

    // Hero Quick-Launch Cards
    const quickGrid = document.getElementById("docs-quick-cards");
    if (quickGrid && Array.isArray(data.quick_cards)) {
      quickGrid.innerHTML = data.quick_cards
        .map(
          (c) =>
            `<a class="quick-launch-card" href="#${escapeHtml(c.target_id)}" data-target-id="${escapeHtml(c.target_id)}"><div class="quick-card-top"><span class="quick-card-title">${escapeHtml(c.title)}</span><span class="quick-card-badge">${escapeHtml(c.badge)}</span></div><p class="quick-card-desc">${escapeHtml(c.desc)}</p></a>`
        )
        .join("");
      quickGrid.querySelectorAll("a[data-target-id]").forEach(function (a) {
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          navigateToTargetId(a.dataset.targetId || "");
        });
      });
    }

    // Quick API Jump chips in left rail
    if (apiChips && Array.isArray(data.api_symbols)) {
      apiChips.innerHTML = data.api_symbols
        .map(
          (a) =>
            `<a class="api-chip" href="#${escapeHtml(a.target_id)}" data-target-id="${escapeHtml(a.target_id)}" title="${escapeHtml(a.description)}">${escapeHtml(a.symbol)}</a>`
        )
        .join("");
      apiChips.querySelectorAll("a[data-target-id]").forEach(function (el) {
        el.addEventListener("click", function (ev) {
          ev.preventDefault();
          navigateToTargetId(el.dataset.targetId || "");
        });
      });
    }

    // Render View 1 Notebooks & View 2 Methods
    renderColabNotebooks(data.colab_notebooks || []);
    renderMethodsView(data.methods_guide, navigateToTargetId, data.taxonomy_figure);

    // Initialize View 1 by default
    switchView("guides", { scrollToSwitcher: false });

    // Scrollspy for Guides view
    if ("IntersectionObserver" in window && observedGuideTargets.length > 0) {
      const obs = new IntersectionObserver(
        function (entries) {
          if (activeView !== "guides") return;
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target.id) {
              updateRightTocForGuides(entry.target.id);
              break;
            }
          }
        },
        { rootMargin: "-76px 0px -72% 0px", threshold: 0.01 }
      );
      observedGuideTargets.forEach((el) => obs.observe(el));
    }

    // Intercept same-page hash links for cross-view navigation
    document.addEventListener("click", function (ev) {
      const anchor = ev.target && ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href === "#" || href === "#top") return;
      const targetId = decodeURIComponent(href.slice(1));
      if (idToView.has(targetId)) {
        ev.preventDefault();
        navigateToTargetId(targetId);
      }
    });

    window.addEventListener("hashchange", function () {
      if (window.location.hash && window.location.hash.length > 1) {
        const targetId = decodeURIComponent(window.location.hash.slice(1));
        if (idToView.has(targetId)) {
          navigateToTargetId(targetId, { updateHistory: false });
        }
      }
    });

    // Reading progress bar & Back-to-Top FAB
    const progressEl = document.getElementById("docs-reading-progress");
    const fabTop = document.getElementById("docs-back-to-top");
    window.addEventListener(
      "scroll",
      function () {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        if (progressEl) progressEl.style.width = `${pct.toFixed(1)}%`;
        if (fabTop) fabTop.hidden = window.scrollY < 420;
      },
      { passive: true }
    );
    if (fabTop) {
      fabTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Omnibox Instant Search (/ or Cmd/Ctrl+K) across Guides + Methods + APIs + Arguments
    wireOmniboxSearch(data.search_index || [], function (hit) {
      navigateToTargetId(hit.id, { argName: hit.arg_name || null });
    });

    // Lightbox events
    const lbClose = document.getElementById("docs-lightbox-close");
    const lbBackdrop = document.getElementById("docs-lightbox");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbBackdrop) {
      lbBackdrop.addEventListener("click", function (ev) {
        if (ev.target === lbBackdrop) closeLightbox();
      });
    }

    wireThemeToggle();

    if (globalThis.OlivieTextScale && typeof globalThis.OlivieTextScale.init === "function") {
      try {
        globalThis.OlivieTextScale.init();
      } catch (_e) {}
    }

    // Honor initial URL hash cleanly (including #api-..., #method-..., #2-predict-...)
    if (window.location.hash && window.location.hash.length > 1) {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      if (idToView.has(targetId)) {
        window.setTimeout(function () {
          navigateToTargetId(targetId, { instant: true, updateHistory: false });
        }, 30);
      }
    }
  }

  function wireOmniboxSearch(entries, onSelectHit) {
    const input = document.getElementById("docs-search-input");
    const dropdown = document.getElementById("docs-search-dropdown");
    const clearBtn = document.getElementById("docs-search-clear");
    if (!input || !dropdown) return;

    let selectedIdx = -1;
    let currentHits = [];

    function hideDropdown() {
      dropdown.hidden = true;
      input.setAttribute("aria-expanded", "false");
      selectedIdx = -1;
    }

    function navigateTo(hit) {
      hideDropdown();
      input.blur();
      onSelectHit(hit);
    }

    function highlightMatch(text, query) {
      const esc = escapeHtml(text);
      if (!query) return esc;
      const re = new RegExp(`(${escapeRegex(query)})`, "ig");
      return esc.replace(re, "<mark>$1</mark>");
    }

    function badgeLabelForKind(kind) {
      if (kind === "api") return "API";
      if (kind === "arg") return "ARG";
      if (kind === "method") return "METHOD";
      return "GUIDE";
    }

    function renderResults(rawQuery) {
      const q = rawQuery.trim();
      if (clearBtn) clearBtn.hidden = !q;
      if (!q) {
        hideDropdown();
        return;
      }
      const qLow = q.toLowerCase();
      const scored = [];
      for (const item of entries) {
        const titleLow = String(item.title || "").toLowerCase();
        const argLow = String(item.arg_name || "").toLowerCase();
        const kwLow = String(item.keywords || "").toLowerCase();
        let score = 0;
        if (titleLow === qLow || (argLow && argLow === qLow)) score = 110;
        else if (titleLow.startsWith(qLow) || (argLow && argLow.startsWith(qLow))) score = 78;
        else if (titleLow.includes(qLow)) score = 50;
        else if (kwLow.includes(qLow)) score = 20;

        if (score > 0) {
          if (item.kind === "api") score += 14;
          else if (item.kind === "method") score += 8;
          else if (item.kind === "arg" && argLow === qLow) score += 16;
          scored.push({ item, score });
        }
      }
      scored.sort((a, b) => b.score - a.score);
      currentHits = scored.slice(0, 14).map((s) => s.item);
      selectedIdx = currentHits.length > 0 ? 0 : -1;

      if (currentHits.length === 0) {
        dropdown.innerHTML = `<div class="search-empty">No matches for "${escapeHtml(q)}"</div>`;
      } else {
        dropdown.innerHTML = currentHits
          .map(
            (hit, idx) =>
              `<button type="button" class="search-result-item${idx === 0 ? " is-selected" : ""}" role="option" data-hit-idx="${idx}"><div class="search-result-top"><span class="search-kind-badge is-kind-${escapeHtml(hit.kind || "guide")}">${badgeLabelForKind(hit.kind)}</span><span class="search-result-title">${highlightMatch(hit.title, q)}</span></div><span class="search-result-meta">${escapeHtml(hit.chapter_title)} — ${highlightMatch(hit.snippet || "", q)}</span></button>`
          )
          .join("");
        dropdown.querySelectorAll(".search-result-item").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const idx = Number(btn.dataset.hitIdx);
            if (currentHits[idx]) navigateTo(currentHits[idx]);
          });
        });
      }
      dropdown.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }

    input.addEventListener("input", function () {
      renderResults(input.value);
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        input.value = "";
        renderResults("");
        input.focus();
      });
    }

    input.addEventListener("keydown", function (ev) {
      if (dropdown.hidden) return;
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        if (currentHits.length > 0) {
          selectedIdx = (selectedIdx + 1) % currentHits.length;
          updateSelection();
        }
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        if (currentHits.length > 0) {
          selectedIdx = (selectedIdx - 1 + currentHits.length) % currentHits.length;
          updateSelection();
        }
      } else if (ev.key === "Enter" && selectedIdx >= 0 && currentHits[selectedIdx]) {
        ev.preventDefault();
        navigateTo(currentHits[selectedIdx]);
      } else if (ev.key === "Escape") {
        hideDropdown();
        input.blur();
      }
    });

    function updateSelection() {
      dropdown.querySelectorAll(".search-result-item").forEach(function (btn, idx) {
        btn.classList.toggle("is-selected", idx === selectedIdx);
        if (idx === selectedIdx) btn.scrollIntoView({ block: "nearest" });
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeLightbox();
        hideDropdown();
        return;
      }
      const tag = (ev.target && ev.target.tagName) || "";
      const isEditable = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if ((ev.key === "/" && !isEditable) || ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k")) {
        ev.preventDefault();
        input.focus();
        input.select();
      }
    });

    document.addEventListener("click", function (ev) {
      if (!dropdown.hidden && !input.contains(ev.target) && !dropdown.contains(ev.target)) {
        hideDropdown();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDocsPortal);
  } else {
    initDocsPortal();
  }
})();
