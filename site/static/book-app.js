/**
 * Olivie Methods Model Card Book v2.5.0 — Interactive Reader & Deterministic Math Typesetter
 * Zero external CDN dependencies · Offline & GitHub Pages safe · Shared M3 Theme with Olivie Studio
 */
(() => {
  "use strict";

  const THEME_STORAGE_KEY = "olivie_studio_theme";

  const GREEK_AND_SYMBOLS = {
    alpha: "α",
    beta: "β",
    gamma: "γ",
    delta: "δ",
    epsilon: "ϵ",
    varepsilon: "ε",
    zeta: "ζ",
    eta: "η",
    theta: "θ",
    vartheta: "ϑ",
    iota: "ι",
    kappa: "κ",
    varkappa: "ϰ",
    lambda: "λ",
    mu: "μ",
    nu: "ν",
    xi: "ξ",
    pi: "π",
    varpi: "ϖ",
    rho: "ρ",
    varrho: "ϱ",
    sigma: "σ",
    varsigma: "ς",
    tau: "τ",
    upsilon: "υ",
    phi: "ϕ",
    varphi: "φ",
    chi: "χ",
    psi: "ψ",
    omega: "ω",
    Gamma: "Γ",
    Delta: "Δ",
    Theta: "Θ",
    Lambda: "Λ",
    Xi: "Ξ",
    Pi: "Π",
    Sigma: "Σ",
    Upsilon: "Υ",
    Phi: "Φ",
    Psi: "Ψ",
    Omega: "Ω",
    ell: "ℓ",
    hbar: "ℏ",
    emptyset: "∅",
    varnothing: "∅",
    infty: "∞",
    partial: "∂",
    nabla: "∇",
    forall: "∀",
    exists: "∃",
    nexists: "∄",
    neg: "¬",
    lnot: "¬",
    land: "∧",
    lor: "∨",
    in: "∈",
    notin: "∉",
    ni: "∋",
    subset: "⊂",
    subseteq: "⊆",
    supset: "⊃",
    supseteq: "⊇",
    cup: "∪",
    cap: "∩",
    setminus: "∖",
    pm: "±",
    mp: "∓",
    times: "×",
    div: "÷",
    cdot: "·",
    ast: "∗",
    star: "⋆",
    circ: "∘",
    bullet: "•",
    oplus: "⊕",
    ominus: "⊖",
    otimes: "⊗",
    odot: "⊙",
    oslash: "⊘",
    le: "≤",
    leq: "≤",
    leqslant: "⩽",
    ge: "≥",
    geq: "≥",
    geqslant: "⩾",
    ne: "≠",
    neq: "≠",
    approx: "≈",
    sim: "∼",
    simeq: "≃",
    cong: "≅",
    equiv: "≡",
    propto: "∝",
    ll: "≪",
    gg: "≫",
    prec: "≺",
    succ: "≻",
    preceq: "⪯",
    succeq: "⪰",
    to: "→",
    rightarrow: "→",
    longrightarrow: "⟶",
    leftarrow: "←",
    longleftarrow: "⟵",
    leftrightarrow: "↔",
    longleftrightarrow: "⟷",
    mapsto: "↦",
    longmapsto: "⟼",
    Rightarrow: "⇒",
    implies: "⟹",
    Leftarrow: "⇐",
    impliedby: "⟸",
    Leftrightarrow: "⇔",
    iff: "⟺",
    uparrow: "↑",
    downarrow: "↓",
    nearrow: "↗",
    searrow: "↘",
    top: "⊤",
    bot: "⊥",
    perp: "⊥",
    parallel: "∥",
    mid: "∣",
    nmid: "∤",
    langle: "⟨",
    rangle: "⟩",
    lfloor: "⌊",
    rfloor: "⌋",
    lceil: "⌈",
    rceil: "⌉",
    dots: "…",
    ldots: "…",
    cdots: "⋯",
    vdots: "⋮",
    ddots: "⋱",
    prime: "′",
    dagger: "†",
    ddagger: "‡",
    triangle: "△",
    bigtriangleup: "△",
    square: "□",
    Box: "□",
    diamond: "⋄",
    Re: "ℜ",
    Im: "ℑ",
    aleph: "ℵ",
    checkmark: "✓",
    backslash: "\\",
  };

  const BIG_OPERATORS = {
    sum: "∑",
    prod: "∏",
    coprod: "∐",
    int: "∫",
    iint: "∬",
    iiint: "∭",
    oint: "∮",
    bigcup: "⋃",
    bigcap: "⋂",
    bigoplus: "⊕",
    bigotimes: "⊗",
  };

  const NAMED_FUNCTIONS = new Set([
    "max",
    "min",
    "argmax",
    "argmin",
    "arg",
    "sup",
    "inf",
    "lim",
    "liminf",
    "limsup",
    "exp",
    "log",
    "ln",
    "lg",
    "sin",
    "cos",
    "tan",
    "cot",
    "sec",
    "csc",
    "sinh",
    "cosh",
    "tanh",
    "coth",
    "arcsin",
    "arccos",
    "arctan",
    "asinh",
    "acosh",
    "atanh",
    "det",
    "dim",
    "ker",
    "rank",
    "tr",
    "trace",
    "diag",
    "span",
    "sign",
    "sgn",
    "clip",
    "softplus",
    "softmax",
    "sigmoid",
    "erf",
    "Var",
    "Cov",
    "Corr",
    "Std",
    "Med",
    "IQR",
    "MSE",
    "MAE",
    "KL",
    "Pr",
    "Prob",
    "mod",
    "bmod",
  ]);

  const BLACKBOARD_MAP = {
    R: "ℝ",
    N: "ℕ",
    Z: "ℤ",
    Q: "ℚ",
    C: "ℂ",
    E: "𝔼",
    P: "ℙ",
    I: "𝕀",
    V: "𝕍",
    "1": "𝟙",
  };

  const IGNORED_SIZING_CMDS = new Set([
    "left",
    "right",
    "middle",
    "big",
    "Big",
    "bigg",
    "Bigg",
    "bigl",
    "bigr",
    "Bigl",
    "Bigr",
    "biggl",
    "biggr",
    "Biggl",
    "Biggr",
    "limits",
    "nolimits",
    "displaystyle",
    "textstyle",
    "scriptstyle",
    "scriptscriptstyle",
    "notag",
    "nonumber",
  ]);

  const LEGACY_ANCHOR_TO_BOOK_ID = {
    "part0": "chapter-0-foundations",
    "chapter-0": "chapter-0-foundations",
    "foundations": "chapter-0-foundations",
    "part1": "part-1",
    "part2": "part-2",
    "part3": "part-3",
    "part4": "chapter-4-capstone",
    "chapter-4": "chapter-4-capstone",
    "capstone": "chapter-4-capstone",
    "auto-best-studio-router": "chapter-4-capstone",
    "auto_best": "chapter-4-capstone",
    "family-1-oneday-market-only-lob-de-and-flow": "book-homog",
    "family-2-multiday-market-only-lob-and-ts28": "lob9-de4",
    "family-3-oneday-multimodal-news-fusion": "n6-sv",
    "family-4-multiday-mm96-dp-and-rolling-5m-router": "mm96-de-dv",
    "family-5-v22-moodtrajectoryhjb-and-distributional-rl": "mood-hjb",
    "family-6-autonomous-driving-and-adaptive-selection-v37-v43": "xl",
    "1-day-lob-homog-de-sv": "book-homog",
    "1-day-lob-de-rung-1-sv": "rung1",
    "1-day-lob-de-dual-venue-track-a-dv": "rung1-dv",
    "order-flow-v2-olivie-flow-v2": "flow-rule",
    "scale-free-ridge-v37": "ridge",
    "multi-day-lob9-homog-de-4-sv": "lob9-de4",
    "multi-day-lob-de-ts28-rung-3-sv": "lob-ts28",
    "5-day-pure-lob-de-rung-2-sv": "five-day",
    "1-day-n6-zero-gate-film-news-sv": "n6-sv",
    "1-day-n6-zero-gate-film-news-manifest": "n6-sv",
    "1-day-n6-strictly-nested-6x5-jan": "n6-nested",
    "1-day-n6-forward-only-jan-0400-utc": "n6-forward",
    "1-day-resattnhomog-multimodal-dp-sv": "resattn-sv",
    "1-day-intraday-mm96-dp-mood-sv": "intraday-mood",
    "multi-day-mm96-homog-de-bellman-dp-dv": "mm96-de-dv",
    "multi-day-mm96-homog-de-bellman-dp-manifest": "mm96-de-dv",
    "multi-day-10-dom-mm96-dp-mood-rung-5-dv": "rung5",
    "multi-day-resattnhomog-multimodal-dp-dv": "resattn-multi-dv",
    "rolling-n6-adaptive-5m-router": "router",
    "rolling-n6-bank-parent-reference": "router-bank",
    "v22-moodtrajectoryhjb-dv": "mood-hjb",
    "v22-expectile-iql-distributional-rl-dv": "iql",
    "v22-scpi-qr-v2-recourse-rl-dv": "scpi",
    "published-1-day-champion": "ref9",
    "autodrive-tier-xl": "xl",
    "adaptivemethodselector-v2-online": "selector-online",
    "adaptivemethodselector-v2-static": "selector-static",
    "autodrive-tier-l": "l",
    "autodrive-tier-m": "m",
    "autodrive-tier-s": "s",
    "shadow-lowcharge-v40": "lowcharge",
    "tstus4-distilled-v41": "stu4",
    "champion-plus-tree-lin-v38": "ref-tree",
    "tree-lin-standalone-v38": "tree",
    "equal10-v39": "equal10",
    "v43-a-honest-exit": "v43a",
    "v43-p-honest-exit": "v43p",
    "live-readout-fam03q-v41": "fam03q",
    "probnet-m-v41": "probnet",
    "prob-gate-84-on-l-v41": "probgate",
    "t2-plus-xl-v42": "t2",
    "fusion-fork-f-v42": "fusion",
  };

  function resolveBookAnchorAlias(rawId) {
    const clean = decodeURIComponent(String(rawId ?? "").replace(/^#/, "").trim());
    return LEGACY_ANCHOR_TO_BOOK_ID[clean] || clean;
  }

  function escapeHtml(raw) {
    return String(raw ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugifyHeading(rawText) {
    const plain = String(rawText ?? "")
      .replace(/<[^>]+>/g, "")
      .replace(/[`*~]/g, "")
      .trim()
      .toLowerCase();
    return plain
      .replace(/[^\p{L}\p{M}\p{N}_\-\s]/gu, "")
      .replace(/\s+/g, "-");
  }

  /* ========================================================================
     Deterministic Zero-Dependency LaTeX-to-HTML Typesetter
     ======================================================================== */

  function skipSpaces(src, pos) {
    let i = pos;
    while (i < src.length && (src[i] === " " || src[i] === "\t" || src[i] === "\n" || src[i] === "\r")) {
      i += 1;
    }
    return i;
  }

  function readBraceGroup(src, pos) {
    const i = skipSpaces(src, pos);
    if (i >= src.length) {
      return { content: "", next: i };
    }
    if (src[i] !== "{") {
      if (src[i] === "\\") {
        let j = i + 1;
        if (j < src.length && /[A-Za-z]/.test(src[j])) {
          while (j < src.length && /[A-Za-z]/.test(src[j])) {
            j += 1;
          }
        } else if (j < src.length) {
          j += 1;
        }
        return { content: src.slice(i, j), next: j };
      }
      return { content: src[i], next: i + 1 };
    }
    let depth = 1;
    let cursor = i + 1;
    while (cursor < src.length && depth > 0) {
      if (src[cursor] === "\\" && cursor + 1 < src.length) {
        cursor += 2;
        continue;
      }
      if (src[cursor] === "{") {
        depth += 1;
      } else if (src[cursor] === "}") {
        depth -= 1;
      }
      cursor += 1;
    }
    const endIdx = depth === 0 ? cursor - 1 : cursor;
    return { content: src.slice(i + 1, endIdx), next: cursor };
  }

  function readOptionalBracket(src, pos) {
    const i = skipSpaces(src, pos);
    if (i >= src.length || src[i] !== "[") {
      return null;
    }
    let depth = 1;
    let cursor = i + 1;
    while (cursor < src.length && depth > 0) {
      if (src[cursor] === "\\" && cursor + 1 < src.length) {
        cursor += 2;
        continue;
      }
      if (src[cursor] === "[") {
        depth += 1;
      } else if (src[cursor] === "]") {
        depth -= 1;
      }
      cursor += 1;
    }
    if (depth !== 0) {
      return null;
    }
    return { content: src.slice(i + 1, cursor - 1), next: cursor };
  }

  function splitTopLevelLatex(src, delimiter) {
    const parts = [];
    let braceDepth = 0;
    let envDepth = 0;
    let start = 0;
    let i = 0;
    while (i < src.length) {
      if (src.startsWith("\\begin{", i)) {
        envDepth += 1;
        i += 7;
        continue;
      }
      if (src.startsWith("\\end{", i)) {
        envDepth = Math.max(0, envDepth - 1);
        i += 5;
        continue;
      }
      if (braceDepth === 0 && envDepth === 0 && src.startsWith(delimiter, i)) {
        parts.push(src.slice(start, i));
        i += delimiter.length;
        start = i;
        continue;
      }
      if (src[i] === "\\" && i + 1 < src.length) {
        i += 2;
        continue;
      }
      if (src[i] === "{") {
        braceDepth += 1;
      } else if (src[i] === "}") {
        braceDepth = Math.max(0, braceDepth - 1);
      }
      i += 1;
    }
    parts.push(src.slice(start));
    return parts;
  }

  function renderLatexEnvironment(envName, body) {
    let innerBody = body.trim();
    if (envName === "array" && innerBody.startsWith("{")) {
      const colSpec = readBraceGroup(innerBody, 0);
      innerBody = innerBody.slice(colSpec.next).trim();
    }
    const rows = splitTopLevelLatex(innerBody, "\\\\")
      .map((r) => r.trim())
      .filter((r, idx, arr) => r.length > 0 || idx < arr.length - 1);

    let wrapperClass = "m-matrix";
    if (envName === "bmatrix") {
      wrapperClass += " is-b";
    } else if (envName === "pmatrix") {
      wrapperClass += " is-p";
    } else if (envName === "cases") {
      wrapperClass += " is-cases";
    } else if (envName === "aligned" || envName === "align" || envName === "align*") {
      wrapperClass += " is-aligned";
    }

    const rowHtml = rows
      .map((rowStr) => {
        const cells = splitTopLevelLatex(rowStr, "&");
        const cellHtml = cells
          .map((c) => `<span class="m-matrix-cell">${parseLatexSegment(c.trim())}</span>`)
          .join("");
        return `<span class="m-matrix-row">${cellHtml}</span>`;
      })
      .join("");

    return `<span class="${wrapperClass}"><span class="m-matrix-grid">${rowHtml}</span></span>`;
  }

  function applyAccentHtml(cmd, innerRaw) {
    const innerTrim = innerRaw.trim();
    const renderedInner = parseLatexSegment(innerTrim);
    const plainSingle = innerTrim.replace(/^\\/, "");
    const isSingleAtom =
      innerTrim.length === 1 || (innerTrim.startsWith("\\") && GREEK_AND_SYMBOLS[plainSingle]);

    const combiningMarks = {
      hat: "\u0302",
      widehat: "\u0302",
      tilde: "\u0303",
      widetilde: "\u0303",
      bar: "\u0304",
      vec: "\u20D7",
      dot: "\u0307",
      ddot: "\u0308",
      check: "\u030C",
    };

    if (cmd === "overline" || (!isSingleAtom && cmd === "bar")) {
      return `<span class="m-overline">${renderedInner}</span>`;
    }
    if (cmd === "underline") {
      return `<span class="m-underline">${renderedInner}</span>`;
    }
    if (isSingleAtom && combiningMarks[cmd]) {
      const baseGlyph =
        innerTrim.length === 1 ? escapeHtml(innerTrim) : GREEK_AND_SYMBOLS[plainSingle];
      return `<span class="m-var">${baseGlyph}${combiningMarks[cmd]}</span>`;
    }
    if (cmd === "widehat" || cmd === "hat") {
      return `<span class="m-accent-wrap">${renderedInner}<sup>^</sup></span>`;
    }
    if (cmd === "widetilde" || cmd === "tilde") {
      return `<span class="m-accent-wrap">${renderedInner}<sup>~</sup></span>`;
    }
    return renderedInner;
  }

  function parseSingleAtom(src, pos) {
    if (pos >= src.length) {
      return { html: "", next: pos };
    }
    const ch = src[pos];

    if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") {
      let j = pos + 1;
      while (j < src.length && /\s/.test(src[j])) {
        j += 1;
      }
      return { html: " ", next: j };
    }

    if (ch === "{") {
      const grp = readBraceGroup(src, pos);
      return { html: parseLatexSegment(grp.content), next: grp.next };
    }

    if (ch === "~") {
      return { html: "&nbsp;", next: pos + 1 };
    }

    if (ch === "'") {
      let j = pos;
      let primes = "";
      while (j < src.length && src[j] === "'") {
        primes += "′";
        j += 1;
      }
      return { html: primes, next: j };
    }

    if (ch === "\\") {
      if (src.startsWith("\\begin{", pos)) {
        const envGrp = readBraceGroup(src, pos + 6);
        const envName = envGrp.content.trim();
        const endToken = `\\end{${envName}}`;
        const endIdx = src.indexOf(endToken, envGrp.next);
        if (endIdx !== -1) {
          const body = src.slice(envGrp.next, endIdx);
          return {
            html: renderLatexEnvironment(envName, body),
            next: endIdx + endToken.length,
          };
        }
      }

      const nextCh = src[pos + 1];
      if (!nextCh) {
        return { html: "", next: pos + 1 };
      }

      // Escaped single punctuation / spacing commands
      if (!/[A-Za-z]/.test(nextCh)) {
        const twoPos = pos + 2;
        switch (nextCh) {
          case "|":
            return { html: "‖", next: twoPos };
          case "{":
            return { html: "{", next: twoPos };
          case "}":
            return { html: "}", next: twoPos };
          case ",":
            return { html: "&#8201;", next: twoPos };
          case ";":
          case ":":
            return { html: "&ensp;", next: twoPos };
          case "!":
            return { html: "", next: twoPos };
          case " ":
            return { html: "&nbsp;", next: twoPos };
          case "\\":
            return { html: "<br />", next: twoPos };
          case "%":
          case "&":
          case "_":
          case "#":
          case "$":
            return { html: escapeHtml(nextCh), next: twoPos };
          default:
            return { html: escapeHtml(nextCh), next: twoPos };
        }
      }

      let cmdEnd = pos + 1;
      while (cmdEnd < src.length && /[A-Za-z]/.test(src[cmdEnd])) {
        cmdEnd += 1;
      }
      let cmd = src.slice(pos + 1, cmdEnd);
      if (cmd === "operatorname" && src[cmdEnd] === "*") {
        cmdEnd += 1;
      }

      if (IGNORED_SIZING_CMDS.has(cmd)) {
        // `\left.` or `\right.` invisible delimiter
        const afterSize = skipSpaces(src, cmdEnd);
        if ((cmd === "left" || cmd === "right" || cmd === "middle") && src[afterSize] === ".") {
          return { html: "", next: afterSize + 1 };
        }
        return { html: "", next: cmdEnd };
      }

      if (cmd === "quad") {
        return { html: "&emsp;", next: cmdEnd };
      }
      if (cmd === "qquad") {
        return { html: "&emsp;&emsp;", next: cmdEnd };
      }

      if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac" || cmd === "cfrac") {
        const num = readBraceGroup(src, cmdEnd);
        const den = readBraceGroup(src, num.next);
        return {
          html: `<span class="m-frac"><span class="m-num">${parseLatexSegment(num.content)}</span><span class="m-den">${parseLatexSegment(den.content)}</span></span>`,
          next: den.next,
        };
      }

      if (cmd === "binom" || cmd === "dbinom" || cmd === "tbinom") {
        const topG = readBraceGroup(src, cmdEnd);
        const botG = readBraceGroup(src, topG.next);
        return {
          html: `<span class="m-binom">(<span class="m-binom-stack"><span>${parseLatexSegment(topG.content)}</span><span>${parseLatexSegment(botG.content)}</span></span>)</span>`,
          next: botG.next,
        };
      }

      if (cmd === "sqrt") {
        const optRoot = readOptionalBracket(src, cmdEnd);
        const radStart = optRoot ? optRoot.next : cmdEnd;
        const rad = readBraceGroup(src, radStart);
        const rootSup = optRoot ? `<sup>${parseLatexSegment(optRoot.content)}</sup>` : "";
        return {
          html: `${rootSup}<span class="m-sqrt"><span class="m-sqrt-sign">√</span><span class="m-radicand">${parseLatexSegment(rad.content)}</span></span>`,
          next: rad.next,
        };
      }

      if (
        cmd === "hat" ||
        cmd === "widehat" ||
        cmd === "tilde" ||
        cmd === "widetilde" ||
        cmd === "bar" ||
        cmd === "overline" ||
        cmd === "underline" ||
        cmd === "vec" ||
        cmd === "dot" ||
        cmd === "ddot" ||
        cmd === "check"
      ) {
        const accGrp = readBraceGroup(src, cmdEnd);
        return {
          html: applyAccentHtml(cmd, accGrp.content),
          next: accGrp.next,
        };
      }

      if (cmd === "text" || cmd === "textrm" || cmd === "textnormal" || cmd === "mbox") {
        const txtGrp = readBraceGroup(src, cmdEnd);
        return {
          html: `<span class="m-rm">${escapeHtml(txtGrp.content)}</span>`,
          next: txtGrp.next,
        };
      }
      if (cmd === "textbf") {
        const txtGrp = readBraceGroup(src, cmdEnd);
        return {
          html: `<strong class="m-rm">${escapeHtml(txtGrp.content)}</strong>`,
          next: txtGrp.next,
        };
      }
      if (cmd === "textit" || cmd === "emph") {
        const txtGrp = readBraceGroup(src, cmdEnd);
        return {
          html: `<em class="m-rm">${escapeHtml(txtGrp.content)}</em>`,
          next: txtGrp.next,
        };
      }
      if (cmd === "mathrm" || cmd === "operatorname") {
        const rmGrp = readBraceGroup(src, cmdEnd);
        return {
          html: `<span class="m-fn">${parseLatexSegment(rmGrp.content)}</span>`,
          next: rmGrp.next,
        };
      }
      if (cmd === "mathbf" || cmd === "boldsymbol" || cmd === "bm") {
        const bfGrp = readBraceGroup(src, cmdEnd);
        return {
          html: `<span class="m-bf">${parseLatexSegment(bfGrp.content)}</span>`,
          next: bfGrp.next,
        };
      }
      if (cmd === "mathbb") {
        const bbGrp = readBraceGroup(src, cmdEnd);
        const key = bbGrp.content.trim();
        const glyph = BLACKBOARD_MAP[key] || escapeHtml(key);
        return {
          html: `<span class="m-bb">${glyph}</span>`,
          next: bbGrp.next,
        };
      }
      if (cmd === "mathcal" || cmd === "mathscr") {
        const calGrp = readBraceGroup(src, cmdEnd);
        return {
          html: `<span class="m-cal">${parseLatexSegment(calGrp.content)}</span>`,
          next: calGrp.next,
        };
      }
      if (cmd === "mathtt" || cmd === "texttt") {
        const ttGrp = readBraceGroup(src, cmdEnd);
        return {
          html: `<code>${escapeHtml(ttGrp.content)}</code>`,
          next: ttGrp.next,
        };
      }

      if (Object.prototype.hasOwnProperty.call(BIG_OPERATORS, cmd)) {
        return {
          html: `<span class="m-bigop">${BIG_OPERATORS[cmd]}</span>`,
          next: cmdEnd,
        };
      }

      if (NAMED_FUNCTIONS.has(cmd)) {
        const label = cmd === "argmax" ? "arg&#8201;max" : cmd === "argmin" ? "arg&#8201;min" : cmd;
        return {
          html: `<span class="m-fn">${label}</span>`,
          next: cmdEnd,
        };
      }

      if (Object.prototype.hasOwnProperty.call(GREEK_AND_SYMBOLS, cmd)) {
        return {
          html: GREEK_AND_SYMBOLS[cmd],
          next: cmdEnd,
        };
      }

      // Fallback for custom macro: render clean upright identifier without raw backslash
      return {
        html: `<span class="m-fn">${escapeHtml(cmd)}</span>`,
        next: cmdEnd,
      };
    }

    if (/[A-Za-z]/.test(ch)) {
      return { html: `<span class="m-var">${ch}</span>`, next: pos + 1 };
    }

    if (ch === "+" || ch === "=" || ch === "<" || ch === ">") {
      return { html: `<span class="m-op">${escapeHtml(ch)}</span>`, next: pos + 1 };
    }

    if (ch === "-") {
      return { html: "−", next: pos + 1 };
    }

    return { html: escapeHtml(ch), next: pos + 1 };
  }

  function parseLatexSegment(src) {
    let out = "";
    let pos = 0;
    while (pos < src.length) {
      const atom = parseSingleAtom(src, pos);
      pos = atom.next;
      if (!atom.html) {
        continue;
      }

      let subHtml = null;
      let supHtml = null;
      while (pos < src.length) {
        const look = skipSpaces(src, pos);
        if (look < src.length && src[look] === "_" && subHtml === null) {
          const subGrp = readBraceGroup(src, look + 1);
          subHtml = parseLatexSegment(subGrp.content);
          pos = subGrp.next;
        } else if (look < src.length && src[look] === "^" && supHtml === null) {
          const supGrp = readBraceGroup(src, look + 1);
          supHtml = parseLatexSegment(supGrp.content);
          pos = supGrp.next;
        } else if (look < src.length && src[look] === "'" && supHtml === null) {
          let j = look;
          let primes = "";
          while (j < src.length && src[j] === "'") {
            primes += "′";
            j += 1;
          }
          supHtml = primes;
          pos = j;
        } else {
          break;
        }
      }

      if (subHtml !== null && supHtml !== null) {
        out += `${atom.html}<span class="m-msubsup"><span class="m-sup">${supHtml}</span><span class="m-sub">${subHtml}</span></span>`;
      } else if (subHtml !== null) {
        out += `${atom.html}<sub>${subHtml}</sub>`;
      } else if (supHtml !== null) {
        out += `${atom.html}<sup>${supHtml}</sup>`;
      } else {
        out += atom.html;
      }
    }
    return out;
  }

  function renderLatexMath(tex, displayMode = false) {
    const cleaned = String(tex ?? "")
      .trim()
      .replace(/^\$\$|\$\$$/g, "")
      .replace(/^\$|\$$/g, "")
      .trim();
    const inner = parseLatexSegment(cleaned);
    return displayMode
      ? `<span class="math-display">${inner}</span>`
      : `<span class="math-inline">${inner}</span>`;
  }

  /* ========================================================================
     Currency-Safe Inline Rich Text & Chapter Markdown Renderer
     ======================================================================== */

  function consumeBareLatexMacro(src, startIdx) {
    let pos = startIdx + 1;
    while (pos < src.length && /[A-Za-z]/.test(src[pos])) {
      pos += 1;
    }
    const cmd = src.slice(startIdx + 1, pos);
    if (cmd === "operatorname" && src[pos] === "*") {
      pos += 1;
    }
    if (cmd === "sqrt") {
      const opt = readOptionalBracket(src, pos);
      if (opt) {
        pos = opt.next;
      }
    }
    const twoArgCmds = new Set(["frac", "dfrac", "tfrac", "cfrac", "binom", "dbinom", "tbinom"]);
    const oneArgCmds = new Set([
      "sqrt",
      "hat",
      "widehat",
      "tilde",
      "widetilde",
      "bar",
      "overline",
      "underline",
      "vec",
      "dot",
      "ddot",
      "check",
      "text",
      "textrm",
      "textnormal",
      "mbox",
      "textbf",
      "textit",
      "emph",
      "mathrm",
      "operatorname",
      "mathbf",
      "boldsymbol",
      "bm",
      "mathbb",
      "mathcal",
      "mathscr",
      "mathtt",
      "texttt",
    ]);
    if (twoArgCmds.has(cmd)) {
      const g1 = readBraceGroup(src, pos);
      const g2 = readBraceGroup(src, g1.next);
      pos = g2.next;
    } else if (oneArgCmds.has(cmd)) {
      const i = skipSpaces(src, pos);
      if (i < src.length && src[i] === "{") {
        pos = readBraceGroup(src, pos).next;
      }
    }
    // Consume trailing `_{...}` and `^{...}` scripts attached to this macro
    while (pos < src.length && (src[pos] === "_" || src[pos] === "^")) {
      pos = readBraceGroup(src, pos + 1).next;
    }
    return pos;
  }

  function stashRemainingBareLatex(src, mathTokens) {
    let out = "";
    let i = 0;
    while (i < src.length) {
      if (src[i] === "\\" && i + 1 < src.length && /[A-Za-z]/.test(src[i + 1])) {
        const endPos = consumeBareLatexMacro(src, i);
        const rawMacro = src.slice(i, endPos);
        const idx = mathTokens.length;
        mathTokens.push(renderLatexMath(rawMacro, false));
        out += `\x00MATH${idx}\x00`;
        i = endPos;
      } else if (src[i] === "\\" && src[i + 1] === "$") {
        out += "$";
        i += 2;
      } else {
        out += src[i];
        i += 1;
      }
    }
    return out;
  }

  function renderInlineRichText(rawText) {
    if (!rawText) {
      return "";
    }
    const codeTokens = [];
    const mathTokens = [];
    const currencyTokens = [];

    // 1. Stash inline code spans first
    let s = String(rawText).replace(/(`+)([^`]*?)\1/g, (_m, _ticks, codeInner) => {
      const idx = codeTokens.length;
      codeTokens.push(`<code>${escapeHtml(codeInner)}</code>`);
      return `\x00CODE${idx}\x00`;
    });

    // 2. Stash display math `$$...$$` or `\[...\]`, and `\( ... \)` inline math
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_m, texInner) => {
      const idx = mathTokens.length;
      mathTokens.push(renderLatexMath(texInner, true));
      return `\x00MATH${idx}\x00`;
    });
    s = s.replace(/\\\[([\s\S]+?)\\\]/g, (_m, texInner) => {
      const idx = mathTokens.length;
      mathTokens.push(renderLatexMath(texInner, true));
      return `\x00MATH${idx}\x00`;
    });
    s = s.replace(/\\\(([\s\S]+?)\\\)/g, (_m, texInner) => {
      const idx = mathTokens.length;
      mathTokens.push(renderLatexMath(texInner, false));
      return `\x00MATH${idx}\x00`;
    });

    // 3. Stash explicit literal currency tokens ($1,000,000, $1.0M, $25k, $0.50/$0.10, bare $0)
    //    without touching inline LaTeX starting with digits ($10 \times 9$, $1/10$, $2 \cdot 10^{-4}$).
    const stashCurrency = (_m, amt) => {
      const idx = currencyTokens.length;
      currencyTokens.push(`$${escapeHtml(amt)}`);
      return `\x00CURR${idx}\x00`;
    };
    // 3a. Comma-grouped thousands ($1,000,000, $25,000.00)
    s = s.replace(/(?<![\\A-Za-z0-9])\$(\d{1,3}(?:,\d{3})+(?:\.\d+)?)(?!\s*\$)/g, stashCurrency);
    // 3b. Magnitude-suffixed currency ($1M, $1.0M, $25k, $17k, $100K, $2B)
    s = s.replace(
      /(?<![\\A-Za-z0-9])\$(\d+(?:\.\d+)?(?:M|K|B|k|m|b|mn|bn))\b(?!\s*\$)/g,
      stashCurrency
    );
    // 3c. Plain/cent USD amounts ($0.50, $0.10, $100, $0) when NOT followed by math syntax
    s = s.replace(
      /(?<![\\A-Za-z0-9])\$(\d+(?:\.\d{2})?)\b(?!\.)(?!\s*(?:\\[A-Za-z%]+|[\^_*=<>+\-(]|,\s*\d|\/\d+\$|\$))/g,
      stashCurrency
    );

    // 4. Stash inline LaTeX math `$...$` (allows escaped `\$` inside math, closing `$` not followed by digit)
    s = s.replace(/(?<!\\)\$(?!\s)((?:\\.|[^$\n])+?)(?<!\s|\\)\$(?!\d)/g, (_m, texInner) => {
      const idx = mathTokens.length;
      mathTokens.push(renderLatexMath(texInner, false));
      return `\x00MATH${idx}\x00`;
    });

    // 4b. Render any unwrapped LaTeX macros in prose (e.g. `\sqrt{\frac{1}{D}...}`, `\pm\$1,000,000`)
    if (s.includes("\\")) {
      s = stashRemainingBareLatex(s, mathTokens);
    }

    // 5. Escape HTML in remaining prose
    s = escapeHtml(s);

    // 6. Inline Markdown images `![alt](src)`
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:[^)]*)\)/g, (_m, altTxt, rawSrc) => {
      const normSrc = normalizeWebAssetPath(rawSrc);
      return `<div class="diagram-artboard"><button type="button" class="diagram-canvas-btn js-zoom-trigger" data-svg-src="${normSrc}" data-svg-title="${altTxt}" data-svg-desc="${altTxt}"><img src="${normSrc}" alt="${altTxt}" loading="lazy" /></button></div>`;
    });

    // 7. Inline Markdown links `[label](href)`
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:[^)]*)\)/g, (_m, labelTxt, rawHref) => {
      const href = normalizeProseHref(rawHref);
      const extAttrs = /^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${href}"${extAttrs}>${labelTxt}</a>`;
    });

    // 8. Bold & italic
    s = s.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(?<![\w*])\*([^*\n]+)\*(?![\w*])/g, "<em>$1</em>");

    // 9. Restore stashed currency, math, and code spans
    for (let i = 0; i < currencyTokens.length; i += 1) {
      s = s.replace(`\x00CURR${i}\x00`, currencyTokens[i]);
    }
    for (let i = 0; i < mathTokens.length; i += 1) {
      s = s.replace(`\x00MATH${i}\x00`, mathTokens[i]);
    }
    for (let i = 0; i < codeTokens.length; i += 1) {
      s = s.replace(`\x00CODE${i}\x00`, codeTokens[i]);
    }
    return s;
  }

  function normalizeWebAssetPath(rawSrc) {
    const clean = String(rawSrc ?? "").trim();
    const baseName = clean.split("#")[0].split("?")[0].split("/").pop() || "";
    if (clean.includes("book_cards/") && baseName.endsWith(".svg")) {
      return `./static/book_cards/${baseName}`;
    }
    if ((clean.includes("method-icons/") || clean.includes("method_icons/")) && baseName.endsWith(".svg")) {
      return `./static/method_icons/${baseName}`;
    }
    return clean;
  }

  function normalizeProseHref(rawHref) {
    const h = String(rawHref ?? "").trim();
    if (!h || /^(?:https?:|mailto:|tel:)/i.test(h)) {
      return h;
    }
    if (h.startsWith("#")) {
      return `#${resolveBookAnchorAlias(h.slice(1))}`;
    }
    // Map `#<slug>` cross-links from METHOD_MINI_ARCHITECTURES.md or part0..4_*.md directly to in-book #<slug>
    if (
      h.includes("METHOD_MINI_ARCHITECTURES.md#") ||
      h.includes("OLIVIE_METHODS_MODEL_CARD_BOOK.md#") ||
      /part[0-4]_[A-Za-z0-9_]+\.md#/.test(h)
    ) {
      return `#${resolveBookAnchorAlias(h.split("#")[1])}`;
    }
    if (/part0_foundations\.md$/i.test(h)) {
      return "#chapter-0-foundations";
    }
    if (/part1_families_1_to_3\.md$/i.test(h)) {
      return "#part-1";
    }
    if (/part2_families_4_to_5_and_trees\.md$/i.test(h)) {
      return "#part-2";
    }
    if (/part3_autodrive_and_selectors\.md$/i.test(h)) {
      return "#part-3";
    }
    if (/part4_capstone_and_reimplementation\.md$/i.test(h)) {
      return "#chapter-4-capstone";
    }
    return h;
  }

  function splitPipeTableRow(line) {
    const trimmed = line.trim().replace(/^\||\|$/g, "");
    const cells = [];
    let buf = "";
    for (let i = 0; i < trimmed.length; i += 1) {
      if (trimmed[i] === "\\" && i + 1 < trimmed.length && trimmed[i + 1] === "|") {
        buf += "|";
        i += 1;
      } else if (trimmed[i] === "|") {
        cells.push(buf.trim());
        buf = "";
      } else {
        buf += trimmed[i];
      }
    }
    cells.push(buf.trim());
    return cells;
  }

  function renderMarkdownChapter(markdownText) {
    const lines = String(markdownText ?? "").replace(/\r\n/g, "\n").split("\n");
    const htmlBlocks = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i += 1;
        continue;
      }

      // Raw `<a id="..."></a>` anchor line
      const anchorMatch = trimmed.match(/^<a\s+id=["']([^"']+)["']\s*><\/a>$/i);
      if (anchorMatch) {
        htmlBlocks.push(`<span id="${escapeHtml(anchorMatch[1])}"></span>`);
        i += 1;
        continue;
      }

      // Horizontal rule
      if (/^(?:---|\*\*\*|___)\s*$/.test(trimmed)) {
        htmlBlocks.push("<hr />");
        i += 1;
        continue;
      }

      // Fenced code block
      const fenceMatch = line.match(/^[ \t]{0,3}(`{3,}|~{3,})(.*)$/);
      if (fenceMatch) {
        const fenceChar = fenceMatch[1][0];
        const fenceLen = fenceMatch[1].length;
        const lang = (fenceMatch[2] || "code").trim().split(/\s+/)[0] || "code";
        const codeLines = [];
        i += 1;
        const closeRe = new RegExp(`^[ \\t]{0,3}${fenceChar}{${fenceLen},}[ \\t]*$`);
        while (i < lines.length && !closeRe.test(lines[i])) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1;
        const rawCode = codeLines.join("\n");
        htmlBlocks.push(
          `<div class="code-panel"><div class="code-panel-bar"><span class="code-lang-tag">${escapeHtml(lang)}</span><button type="button" class="copy-code-btn js-copy-code">Copy Code</button></div><pre class="code-pre"><code>${escapeHtml(rawCode)}</code></pre></div>`
        );
        continue;
      }

      // Display math block `$$ ... $$`
      if (trimmed.startsWith("$$")) {
        let mathBody = "";
        if (trimmed.length > 4 && trimmed.endsWith("$$")) {
          mathBody = trimmed.slice(2, -2);
          i += 1;
        } else {
          const mathLines = [trimmed.slice(2)];
          i += 1;
          while (i < lines.length) {
            const cur = lines[i].trim();
            if (cur.endsWith("$$")) {
              mathLines.push(cur.slice(0, -2));
              i += 1;
              break;
            }
            mathLines.push(lines[i]);
            i += 1;
          }
          mathBody = mathLines.join("\n");
        }
        htmlBlocks.push(
          `<div class="math-display-card"><div class="math-eq-scroll">${renderLatexMath(mathBody, true)}</div></div>`
        );
        continue;
      }

      // ATX Heading `#`..`####`
      const headingMatch = line.match(/^[ \t]{0,3}(#{1,4})[ \t]+(.+?)[ \t]*#*$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const rawHeading = headingMatch[2];
        const slug = slugifyHeading(rawHeading);
        htmlBlocks.push(
          `<h${level} id="${escapeHtml(slug)}">${renderInlineRichText(rawHeading)}</h${level}>`
        );
        i += 1;
        continue;
      }

      // Blockquote / GitHub Alert (`> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`)
      if (trimmed.startsWith(">")) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          quoteLines.push(lines[i].replace(/^[ \t]*>[ \t]?/, ""));
          i += 1;
        }
        let calloutCls = "prose-callout";
        let firstLine = quoteLines[0] || "";
        const alertMatch = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
        if (alertMatch) {
          const kind = alertMatch[1].toUpperCase();
          if (kind === "TIP") {
            calloutCls += " is-tip";
          } else if (kind === "WARNING" || kind === "CAUTION") {
            calloutCls += " is-warn";
          }
          quoteLines[0] = alertMatch[2]
            ? `<strong>${kind}:</strong> ${alertMatch[2]}`
            : `<strong>${kind}</strong>`;
        }
        const joinedQuote = quoteLines
          .filter((ql) => ql.trim().length > 0)
          .map((ql) => `<p>${renderInlineRichText(ql)}</p>`)
          .join("");
        htmlBlocks.push(`<div class="${calloutCls}">${joinedQuote}</div>`);
        continue;
      }

      // GFM Pipe Table
      if (
        trimmed.startsWith("|") &&
        i + 1 < lines.length &&
        /^[ \t]*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])
      ) {
        const headerCells = splitPipeTableRow(lines[i]);
        i += 2; // skip header & alignment row
        const bodyRows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          bodyRows.push(splitPipeTableRow(lines[i]));
          i += 1;
        }
        const theadHtml =
          "<thead><tr>" +
          headerCells.map((h) => `<th>${renderInlineRichText(h)}</th>`).join("") +
          "</tr></thead>";
        const tbodyHtml =
          "<tbody>" +
          bodyRows
            .map(
              (r) =>
                "<tr>" + r.map((c) => `<td>${renderInlineRichText(c)}</td>`).join("") + "</tr>"
            )
            .join("") +
          "</tbody>";
        htmlBlocks.push(
          `<div class="book-table-scroll"><table class="book-table">${theadHtml}${tbodyHtml}</table></div>`
        );
        continue;
      }

      // Unordered or Ordered List
      const ulMatch = line.match(/^[ \t]*[-*+][ \t]+(.*)$/);
      const olMatch = line.match(/^[ \t]*\d+\.[ \t]+(.*)$/);
      if (ulMatch || olMatch) {
        const isOrdered = Boolean(olMatch);
        const tag = isOrdered ? "ol" : "ul";
        const itemRe = isOrdered ? /^[ \t]*\d+\.[ \t]+(.*)$/ : /^[ \t]*[-*+][ \t]+(.*)$/;
        const items = [];
        while (i < lines.length) {
          const mItem = lines[i].match(itemRe);
          if (!mItem) {
            break;
          }
          items.push(`<li>${renderInlineRichText(mItem[1])}</li>`);
          i += 1;
        }
        htmlBlocks.push(`<${tag}>${items.join("")}</${tag}>`);
        continue;
      }

      // Standalone Markdown image line
      const imgLineMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:[^)]*)\)$/);
      if (imgLineMatch) {
        const altTxt = escapeHtml(imgLineMatch[1]);
        const srcUrl = escapeHtml(normalizeWebAssetPath(imgLineMatch[2]));
        htmlBlocks.push(
          `<div class="diagram-artboard"><div class="diagram-artboard-bar"><span class="diagram-artboard-caption">${altTxt}</span><button type="button" class="diagram-zoom-btn js-zoom-trigger" data-svg-src="${srcUrl}" data-svg-title="${altTxt}" data-svg-desc="${altTxt}">Click to Zoom ⤢</button></div><button type="button" class="diagram-canvas-btn js-zoom-trigger" data-svg-src="${srcUrl}" data-svg-title="${altTxt}" data-svg-desc="${altTxt}"><img src="${srcUrl}" alt="${altTxt}" loading="lazy" /></button></div>`
        );
        i += 1;
        continue;
      }

      // Paragraph block
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^[ \t]{0,3}(?:#{1,4}[ \t]|`{3,}|~{3,}|>|\$\$|(?:---|\*\*\*|___)\s*$)/.test(lines[i]) &&
        !/^[ \t]*(?:[-*+]|\d+\.)[ \t]+/.test(lines[i]) &&
        !(
          lines[i].trim().startsWith("|") &&
          i + 1 < lines.length &&
          /^[ \t]*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])
        )
      ) {
        paraLines.push(lines[i].trim());
        i += 1;
      }
      htmlBlocks.push(`<p>${renderInlineRichText(paraLines.join(" "))}</p>`);
    }

    return `<div class="prose-body">${htmlBlocks.join("\n")}</div>`;
  }

  /* ========================================================================
     Card Search & Filtering Engine
     ======================================================================== */

  function buildCardSearchHaystack(card) {
    if (card._searchHaystack) {
      return card._searchHaystack;
    }
    const chunks = [
      card.slug,
      `card ${card.card_number}`,
      `#${card.card_number}`,
      card.title,
      card.readme_name,
      card.family_label,
      card.role_badge,
      card.training_scope,
      card.compute_profile,
      card.benchmark_highlight,
      card.plain_english_summary,
      card.real_world_analogy,
      card.reimplementation_pseudocode,
      card.conclusion,
      ...(card.source_files || []),
      ...(card.algorithm_steps || []),
      ...(card.pros || []),
      ...(card.cons || []),
    ];
    for (const w of card.architecture_walkthrough || []) {
      chunks.push(w.block, w.role);
    }
    const math = card.math_explained || {};
    for (const v of math.variables || []) {
      chunks.push(v.symbol, v.meaning);
    }
    for (const eq of math.equations || []) {
      chunks.push(eq.label, eq.latex, eq.explanation);
    }
    for (const qa of card.student_qa || []) {
      chunks.push(qa.question, qa.answer);
    }
    card._searchHaystack = chunks.join(" \n ").toLowerCase();
    return card._searchHaystack;
  }

  function matchesCardSearch(card, query) {
    const q = String(query ?? "").trim().toLowerCase();
    if (!q) {
      return true;
    }
    const haystack = buildCardSearchHaystack(card);
    const terms = q.split(/\s+/).filter(Boolean);
    return terms.every((term) => haystack.includes(term));
  }

  function filterCards(cards, state) {
    const mode = state.mode || "full";
    const familyFilter = Number(state.familyNumber || 0);
    const query = state.query || "";

    return (cards || []).filter((card) => {
      if (mode === "champions" && !card.is_champion) {
        return false;
      }
      if (mode === "negative_controls" && !card.is_negative_control) {
        return false;
      }
      if (familyFilter >= 1 && familyFilter <= 6 && Number(card.family_number) !== familyFilter) {
        return false;
      }
      return matchesCardSearch(card, query);
    });
  }

  /* ========================================================================
     Model Card HTML Builder
     ======================================================================== */

  function renderModelCardHtml(card, studyModeAllOpen) {
    const cNumStr = String(card.card_number).padStart(2, "0");
    const slugEsc = escapeHtml(card.slug);
    const svgSrc = escapeHtml(card.diagram_svg || `./static/book_cards/${card.slug}.svg`);
    const cleanDiagTitle = String(card.diagram_title || card.title).replace(
      /^Card\s*#?\d+\s*(?:Architecture\s*:\s*|[·:—\-]\s*)+/i,
      ""
    );
    const diagTitle = escapeHtml(cleanDiagTitle);
    const diagDesc = escapeHtml(card.diagram_desc || card.plain_english_summary);

    let roleClass = "is-core";
    let cardModClass = "";
    if (card.is_negative_control) {
      roleClass = "is-neg";
      cardModClass = " is-negative-control";
    } else if (card.is_champion) {
      roleClass = "is-champ";
      cardModClass = " is-champion";
    }

    const sourceChips = (card.source_files || [])
      .map((sf) => `<span class="mc-source-chip">${escapeHtml(sf)}</span>`)
      .join("");

    const walkthroughCards = (card.architecture_walkthrough || [])
      .map(
        (w, idx) => `
        <div class="walkthrough-step-card">
          <div class="walkthrough-step-head">
            <span class="walkthrough-badge">${escapeHtml(w.step ?? idx + 1)}</span>
            <span class="walkthrough-block-name">${renderInlineRichText(w.block)}</span>
          </div>
          <p class="walkthrough-role">${renderInlineRichText(w.role)}</p>
        </div>`
      )
      .join("");

    const symbolRows = ((card.math_explained && card.math_explained.variables) || [])
      .map((v) => {
        const rawSym = String(v.symbol ?? "").trim();
        const renderedSym = renderLatexMath(rawSym, false);
        return `<tr><td class="mono">${renderedSym}</td><td>${renderInlineRichText(v.meaning)}</td></tr>`;
      })
      .join("");

    const equationCards = ((card.math_explained && card.math_explained.equations) || [])
      .map(
        (eq, idx) => `
        <div class="math-display-card">
          <div class="math-eq-header">
            <span class="math-eq-label">${renderInlineRichText(eq.label)}</span>
            <span class="math-eq-num">(Eq. ${card.card_number}.${idx + 1})</span>
          </div>
          <div class="math-eq-scroll">${renderLatexMath(eq.latex, true)}</div>
          <p class="math-eq-explanation">${renderInlineRichText(eq.explanation)}</p>
        </div>`
      )
      .join("");

    const algoItems = (card.algorithm_steps || [])
      .map((stepTxt) => `<li>${renderInlineRichText(stepTxt)}</li>`)
      .join("");

    const prosItems = (card.pros || [])
      .map((p) => `<li>${renderInlineRichText(p)}</li>`)
      .join("");

    const consItems = (card.cons || [])
      .map((c) => `<li>${renderInlineRichText(c)}</li>`)
      .join("");

    const qaCards = (card.student_qa || [])
      .map((qa, idx) => {
        const expanded = Boolean(studyModeAllOpen);
        const btnLabel = expanded ? "Hide Book Answer" : "Reveal Book Answer";
        const hiddenAttr = expanded ? "" : " hidden";
        return `
        <div class="qa-card">
          <div class="qa-question-row">
            <div class="qa-question-text">
              <span class="qa-q-badge">Q${idx + 1}</span>${renderInlineRichText(qa.question)}
            </div>
            <button
              type="button"
              class="qa-reveal-btn js-qa-toggle"
              aria-expanded="${expanded ? "true" : "false"}"
            >${btnLabel}</button>
          </div>
          <div class="qa-answer-panel js-qa-answer"${hiddenAttr}>
            ${renderInlineRichText(qa.answer)}
          </div>
        </div>`;
      })
      .join("");

    return `
      <article class="model-card${cardModClass}" id="${slugEsc}" data-slug="${slugEsc}" data-card-num="${card.card_number}">
        <span id="card-${card.card_number}"></span>
        <header class="mc-header">
          <div class="mc-badge-bar">
            <div class="mc-pills-left">
              <span class="mc-pill is-num">Card #${cNumStr} / 50</span>
              <span class="mc-pill is-family">Family ${escapeHtml(card.family_number)}</span>
              <span class="mc-pill ${roleClass}">${escapeHtml(card.role_badge)}</span>
            </div>
            <div class="mc-header-actions">
              <button type="button" class="mc-link-btn js-copy-card-link" data-slug="${slugEsc}" title="Copy direct #${slugEsc} link">
                #${slugEsc}
              </button>
              <a href="./index.html" class="mc-link-btn" title="Open Live Olivie Quantitative Studio">
                Studio ↗
              </a>
            </div>
          </div>
          <div class="mc-title-row">
            <div>
              <h3 class="mc-title">${renderInlineRichText(card.title)}</h3>
              <p class="mc-readme-sub">README Table Row: <code>${escapeHtml(card.readme_name)}</code></p>
            </div>
          </div>
        </header>

        <!-- 1. Google Cloud 6-Cell Metadata Badge Grid -->
        <div class="mc-spec-grid" aria-label="Model card metadata specifications">
          <div class="mc-spec-cell">
            <span class="mc-spec-label">Card &amp; Slug</span>
            <div class="mc-spec-value mono">#${cNumStr} · ${slugEsc}</div>
          </div>
          <div class="mc-spec-cell">
            <span class="mc-spec-label">Architectural Family</span>
            <div class="mc-spec-value">${escapeHtml(card.family_label)}</div>
          </div>
          <div class="mc-spec-cell">
            <span class="mc-spec-label">Training Scope</span>
            <div class="mc-spec-value">${renderInlineRichText(card.training_scope)}</div>
          </div>
          <div class="mc-spec-cell">
            <span class="mc-spec-label">Compute Profile</span>
            <div class="mc-spec-value mono">${escapeHtml(card.compute_profile)}</div>
          </div>
          <div class="mc-spec-cell">
            <span class="mc-spec-label">Benchmark Summary</span>
            <div class="mc-spec-value">${renderInlineRichText(card.benchmark_highlight)}</div>
          </div>
          <div class="mc-spec-cell">
            <span class="mc-spec-label">Source Modules</span>
            <div class="mc-spec-value mc-source-list">${sourceChips}</div>
          </div>
        </div>

        <!-- 2. The Big Idea & Everyday CS / Physics Analogy -->
        <section class="mc-section">
          <h4 class="mc-section-heading">
            <span class="mc-section-num">1</span>
            The Big Idea in Plain Words
          </h4>
          <p class="mc-summary-text">${renderInlineRichText(card.plain_english_summary)}</p>
          <div class="mc-analogy-box">
            <span class="mc-analogy-label">Everyday Computer Science &amp; Physics Analogy</span>
            ${renderInlineRichText(card.real_world_analogy)}
          </div>
        </section>

        <!-- 3. Google-Style Architecture Figure & Dataflow Strip -->
        <section class="mc-section">
          <h4 class="mc-section-heading">
            <span class="mc-section-num">2</span>
            Google-Style Architecture Diagram &amp; Block Dataflow
          </h4>
          <div class="diagram-artboard">
            <div class="diagram-artboard-bar">
              <span class="diagram-artboard-caption">${diagTitle}</span>
              <button
                type="button"
                class="diagram-zoom-btn js-zoom-trigger"
                data-svg-src="${svgSrc}"
                data-svg-title="Card #${cNumStr} · ${diagTitle}"
                data-svg-desc="${diagDesc}"
              >Click to Zoom ⤢</button>
            </div>
            <button
              type="button"
              class="diagram-canvas-btn js-zoom-trigger"
              data-svg-src="${svgSrc}"
              data-svg-title="Card #${cNumStr} · ${diagTitle}"
              data-svg-desc="${diagDesc}"
              aria-label="Zoom architecture diagram for ${escapeHtml(card.title)}"
            >
              <img src="${svgSrc}" width="960" height="360" alt="${diagTitle}" loading="lazy" />
            </button>
          </div>
          <div class="walkthrough-grid">${walkthroughCards}</div>
        </section>

        <!-- 4. Step-by-Step Math & Symbol Dictionary -->
        <section class="mc-section">
          <h4 class="mc-section-heading">
            <span class="mc-section-num">3</span>
            Step-by-Step Mathematical Formulation &amp; Symbol Dictionary
          </h4>
          <div class="book-table-scroll">
            <table class="book-table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Plain-English Meaning &amp; Tensor Shape</th>
                </tr>
              </thead>
              <tbody>${symbolRows}</tbody>
            </table>
          </div>
          ${equationCards}
        </section>

        <!-- 5. Algorithmic Walkthrough & Reimplementation Blueprint -->
        <section class="mc-section">
          <h4 class="mc-section-heading">
            <span class="mc-section-num">4</span>
            Algorithmic Walkthrough &amp; Reimplementation Blueprint
          </h4>
          <ol class="algo-steps-list">${algoItems}</ol>
          <div class="code-panel">
            <div class="code-panel-bar">
              <span class="code-lang-tag">Python / NumPy Reference Blueprint</span>
              <button type="button" class="copy-code-btn js-copy-code">
                Copy Reimplementation Code
              </button>
            </div>
            <pre class="code-pre"><code>${escapeHtml(card.reimplementation_pseudocode)}</code></pre>
          </div>
        </section>

        <!-- 6. Side-by-Side Pros vs Cons & Conclusion -->
        <section class="mc-section">
          <h4 class="mc-section-heading">
            <span class="mc-section-num">5</span>
            Strengths (Pros), Limitations (Cons) &amp; Engineering Takeaway
          </h4>
          <div class="pros-cons-grid">
            <div class="pros-box">
              <h5 class="pc-heading">Strengths (Pros)</h5>
              <ul class="pc-list">${prosItems}</ul>
            </div>
            <div class="cons-box">
              <h5 class="pc-heading">Limitations &amp; Caveats (Cons)</h5>
              <ul class="pc-list">${consItems}</ul>
            </div>
          </div>
          <div class="conclusion-banner">
            <strong>Conclusion &amp; Takeaway:</strong> ${renderInlineRichText(card.conclusion)}
          </div>
        </section>

        <!-- 7. Student Check-Your-Understanding Q&A -->
        <section class="mc-section">
          <h4 class="mc-section-heading">
            <span class="mc-section-num">6</span>
            Read as a Student — Check Your Understanding Q&amp;A
          </h4>
          <div class="qa-stack">${qaCards}</div>
        </section>
      </article>`;
  }

  /* ========================================================================
     Export Testable Engine API for Node / Pytest Verification
     ======================================================================== */

  globalThis.OlivieBookEngine = {
    LEGACY_ANCHOR_TO_BOOK_ID,
    resolveBookAnchorAlias,
    renderLatexMath,
    renderInlineRichText,
    renderMarkdownChapter,
    matchesCardSearch,
    filterCards,
    renderModelCardHtml,
  };

  /* ========================================================================
     Browser Interactive Application Bootstrap
     ======================================================================== */

  if (typeof document === "undefined") {
    return;
  }

  function initBookReaderApp() {
    const bookData = globalThis.OLIVIE_METHODS_BOOK_DATA;
    const foundationsEl = document.getElementById("chapter-0-foundations");
    const cardsStreamEl = document.getElementById("cards-stream-container");
    const capstoneEl = document.getElementById("chapter-4-capstone");
    const tocNavEl = document.getElementById("book-toc-nav");
    const tocDrawerEl = document.getElementById("book-toc-drawer");
    const tocBackdropEl = document.getElementById("toc-backdrop");
    const mobileTocBtn = document.getElementById("mobile-toc-btn");
    const closeTocBtn = document.getElementById("close-toc-btn");
    const searchInput = document.getElementById("book-search-input");
    const searchClearBtn = document.getElementById("book-search-clear");
    const searchKbd = document.getElementById("book-search-kbd");
    const modeBarEl = document.getElementById("reading-mode-bar");
    const familyStripEl = document.getElementById("family-filter-strip");
    const visibleSummaryEl = document.getElementById("visible-cards-summary");
    const resetFiltersBtn = document.getElementById("reset-filters-btn");
    const studyToggleBtn = document.getElementById("study-mode-toggle");
    const studyToggleLabel = document.getElementById("study-mode-label");
    const themeToggleBtn = document.getElementById("book-theme-toggle");

    const lightboxModal = document.getElementById("svg-lightbox-modal");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxImg = document.getElementById("lightbox-svg-img");
    const lightboxStage = document.getElementById("svg-lightbox-stage");
    const lightboxZoomBtn = document.getElementById("lightbox-zoom-btn");
    const lightboxCloseBtn = document.getElementById("lightbox-close-btn");

    if (!bookData || !Array.isArray(bookData.cards)) {
      if (visibleSummaryEl) {
        visibleSummaryEl.textContent =
          "Book data bundle not loaded yet — run scripts/compile_methods_book.py.";
      }
      return;
    }

    const appState = {
      theme: document.documentElement.getAttribute("data-theme") || "light",
      mode: "full", // "full" | "family" | "champions" | "negative_controls"
      familyNumber: 0, // 0 = all, 1..6 = specific family
      query: "",
      studyModeAllOpen: false,
      lightboxZoomed: false,
      activeSectionId: "chapter-0-foundations",
    };

    const allCards = bookData.cards;
    const cardsBySlug = new Map(allCards.map((c) => [c.slug, c]));

    function applyTheme(theme) {
      appState.theme = theme === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", appState.theme);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, appState.theme);
      } catch (_e) {}
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => {
        applyTheme(appState.theme === "dark" ? "light" : "dark");
      });
    }

    // Attach graceful SVG fallback (`./static/book_cards/x.svg` -> `./book_cards/x.svg`) if opened directly from static/
    function wireSvgFallbacks(rootEl) {
      if (!rootEl) {
        return;
      }
      const imgs = rootEl.querySelectorAll("img");
      imgs.forEach((img) => {
        img.addEventListener(
          "error",
          () => {
            const cur = img.getAttribute("src") || "";
            if (cur.startsWith("./static/") && !img.dataset.retriedLocal) {
              img.dataset.retriedLocal = "1";
              img.setAttribute("src", "./" + cur.slice("./static/".length));
            }
          },
          { once: true }
        );
      });
    }

    // Render static Foundations & Capstone chapters once
    if (foundationsEl && bookData.foundations) {
      foundationsEl.innerHTML = renderMarkdownChapter(bookData.foundations.markdown);
      wireSvgFallbacks(foundationsEl);
    }
    if (capstoneEl && bookData.capstone) {
      capstoneEl.innerHTML = renderMarkdownChapter(bookData.capstone.markdown);
      wireSvgFallbacks(capstoneEl);
    }

    // Build Family Filter Chips
    function renderFamilyChips() {
      if (!familyStripEl) {
        return;
      }
      const families = bookData.families || [];
      const chips = [
        `<button type="button" class="family-chip${appState.familyNumber === 0 ? " is-active" : ""}" data-family="0">All 6 Families (${allCards.length})</button>`,
      ];
      for (const fam of families) {
        const fNum = Number(fam.family_number);
        const activeCls = appState.familyNumber === fNum ? " is-active" : "";
        chips.push(
          `<button type="button" class="family-chip${activeCls}" data-family="${fNum}">${escapeHtml(fam.short_label)} (${fam.card_count})</button>`
        );
      }
      familyStripEl.innerHTML = chips.join("");
    }

    // Build Left Sticky TOC Rail / Mobile Drawer
    function renderToc(visibleSlugsSet) {
      if (!tocNavEl) {
        return;
      }
      const showProseChapters = appState.mode === "full" && appState.familyNumber === 0 && !appState.query;
      const groupsHtml = [];

      groupsHtml.push(`
        <div class="toc-group">
          <div class="toc-group-label">Foundations</div>
          <ul class="toc-list">
            <li>
              <a href="#chapter-0-foundations" class="toc-link${showProseChapters ? "" : " is-dimmed"}" data-toc-id="chapter-0-foundations">
                <span class="toc-num">Ch.0</span>
                <span class="toc-title-text">Foundations &amp; Mental Models</span>
              </a>
            </li>
          </ul>
        </div>`);

      for (const part of bookData.parts || []) {
        const partCards = allCards.filter((c) => Number(c.part_number) === Number(part.part_number));
        const itemsHtml = partCards
          .map((c) => {
            const numPad = String(c.card_number).padStart(2, "0");
            const isVis = visibleSlugsSet.has(c.slug);
            const dimCls = isVis ? "" : " is-dimmed";
            const dotHtml = c.is_negative_control
              ? '<span class="toc-role-dot is-neg" title="Negative / Honest-Exit Control"></span>'
              : c.is_champion
                ? '<span class="toc-role-dot is-champ" title="Champion / Shipped Tier"></span>'
                : "";
            const tocCleanTitle = String(c.title || "").replace(/`/g, "");
            return `
              <li>
                <a href="#${escapeHtml(c.slug)}" class="toc-link${dimCls}" data-toc-id="${escapeHtml(c.slug)}">
                  <span class="toc-num">#${numPad}</span>
                  <span class="toc-title-text">${escapeHtml(tocCleanTitle)}</span>
                  ${dotHtml}
                </a>
              </li>`;
          })
          .join("");

        groupsHtml.push(`
          <div class="toc-group">
            <div class="toc-group-label">Part ${part.part_number} · Cards ${String(part.card_start).padStart(2, "0")}–${String(part.card_end).padStart(2, "0")}</div>
            <ul class="toc-list">${itemsHtml}</ul>
          </div>`);
      }

      groupsHtml.push(`
        <div class="toc-group">
          <div class="toc-group-label">Synthesis &amp; Code</div>
          <ul class="toc-list">
            <li>
              <a href="#chapter-4-capstone" class="toc-link${showProseChapters ? "" : " is-dimmed"}" data-toc-id="chapter-4-capstone">
                <span class="toc-num">Cap</span>
                <span class="toc-title-text">Capstone &amp; Reference Code</span>
              </a>
            </li>
          </ul>
        </div>`);

      tocNavEl.innerHTML = groupsHtml.join("");
      updateActiveTocHighlight();
    }

    function updateActiveTocHighlight(scrollIntoTocView = false) {
      if (!tocNavEl) {
        return;
      }
      let activeEl = null;
      tocNavEl.querySelectorAll(".toc-link").forEach((lnk) => {
        const isAct = lnk.getAttribute("data-toc-id") === appState.activeSectionId;
        lnk.classList.toggle("is-active", isAct);
        if (isAct) {
          activeEl = lnk;
        }
      });
      if (scrollIntoTocView && activeEl && typeof activeEl.scrollIntoView === "function") {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }

    function renderMainStream() {
      const visibleCards = filterCards(allCards, appState);
      const visibleSlugsSet = new Set(visibleCards.map((c) => c.slug));

      const showProseChapters =
        appState.mode === "full" && appState.familyNumber === 0 && !appState.query.trim();
      if (foundationsEl) {
        foundationsEl.hidden = !showProseChapters;
      }
      if (capstoneEl) {
        capstoneEl.hidden = !showProseChapters;
      }

      // Sync mode buttons
      if (modeBarEl) {
        modeBarEl.querySelectorAll(".mode-pill").forEach((btn) => {
          btn.classList.toggle("is-active", btn.getAttribute("data-mode") === appState.mode);
        });
      }
      renderFamilyChips();

      const hasActiveFilters =
        appState.mode !== "full" || appState.familyNumber !== 0 || Boolean(appState.query.trim());
      if (resetFiltersBtn) {
        resetFiltersBtn.hidden = !hasActiveFilters;
      }
      if (searchClearBtn) {
        searchClearBtn.hidden = !appState.query;
      }
      if (searchKbd) {
        searchKbd.hidden = Boolean(appState.query);
      }

      if (visibleSummaryEl) {
        if (!hasActiveFilters) {
          visibleSummaryEl.textContent = `Showing Chapter 0, all ${visibleCards.length} / ${allCards.length} Model Cards, and Capstone`;
        } else {
          visibleSummaryEl.textContent = `Showing ${visibleCards.length} of ${allCards.length} Model Cards matching active view`;
        }
      }

      if (cardsStreamEl) {
        if (visibleCards.length === 0) {
          cardsStreamEl.innerHTML = `
            <div class="empty-search-card">
              <h3>No Model Cards match "${escapeHtml(appState.query)}"</h3>
              <p>Try searching for a concept like <code>Bellman</code>, <code>FiLM</code>, <code>quantile</code>, <code>homogeneous</code>, <code>FTL</code>, or reset filters.</p>
              <button type="button" class="back-studio-btn js-empty-reset">Reset Search &amp; Filters</button>
            </div>`;
        } else {
          const sectionsHtml = [];
          for (const part of bookData.parts || []) {
            const pCards = visibleCards.filter(
              (c) => Number(c.part_number) === Number(part.part_number)
            );
            if (pCards.length === 0) {
              continue;
            }
            sectionsHtml.push(`
              <div class="part-section-group" id="part-${part.part_number}">
                <div class="part-banner-card">
                  <div class="part-banner-eyebrow">Part ${part.part_number} · Cards ${part.card_start}–${part.card_end}</div>
                  <h2 class="part-banner-title">${escapeHtml(part.part_title)}</h2>
                  ${part.part_subtitle ? `<p class="part-banner-sub">${escapeHtml(part.part_subtitle)}</p>` : ""}
                </div>
                <div class="cards-stream-container">
                  ${pCards.map((c) => renderModelCardHtml(c, appState.studyModeAllOpen)).join("\n")}
                </div>
              </div>`);
          }
          cardsStreamEl.innerHTML = sectionsHtml.join("\n");
          wireSvgFallbacks(cardsStreamEl);
        }
      }

      renderToc(visibleSlugsSet);
    }

    // Drawer open/close for mobile
    function setMobileDrawerOpen(open) {
      if (!tocDrawerEl || !tocBackdropEl || !mobileTocBtn) {
        return;
      }
      tocDrawerEl.classList.toggle("is-drawer-open", open);
      tocBackdropEl.hidden = !open;
      mobileTocBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    if (mobileTocBtn) {
      mobileTocBtn.addEventListener("click", () => {
        const isOpen = tocDrawerEl && tocDrawerEl.classList.contains("is-drawer-open");
        setMobileDrawerOpen(!isOpen);
      });
    }
    if (closeTocBtn) {
      closeTocBtn.addEventListener("click", () => setMobileDrawerOpen(false));
    }
    if (tocBackdropEl) {
      tocBackdropEl.addEventListener("click", () => setMobileDrawerOpen(false));
    }

    // Reading Mode & Family Filter Events
    if (modeBarEl) {
      modeBarEl.addEventListener("click", (ev) => {
        const btn = ev.target.closest(".mode-pill");
        if (!btn) {
          return;
        }
        const nextMode = btn.getAttribute("data-mode") || "full";
        appState.mode = nextMode;
        if (nextMode === "family" && appState.familyNumber === 0) {
          appState.familyNumber = 1;
        } else if (nextMode !== "family") {
          appState.familyNumber = 0;
        }
        renderMainStream();
      });
    }

    if (familyStripEl) {
      familyStripEl.addEventListener("click", (ev) => {
        const chip = ev.target.closest(".family-chip");
        if (!chip) {
          return;
        }
        const fNum = Number(chip.getAttribute("data-family") || 0);
        appState.familyNumber = fNum;
        if (fNum >= 1 && appState.mode === "full") {
          appState.mode = "family";
        } else if (fNum === 0 && appState.mode === "family") {
          appState.mode = "full";
        }
        renderMainStream();
      });
    }

    function resetAllFilters() {
      appState.mode = "full";
      appState.familyNumber = 0;
      appState.query = "";
      if (searchInput) {
        searchInput.value = "";
      }
      renderMainStream();
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", resetAllFilters);
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        appState.query = searchInput.value || "";
        renderMainStream();
      });
    }
    if (searchClearBtn) {
      searchClearBtn.addEventListener("click", () => {
        appState.query = "";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        renderMainStream();
      });
    }

    // Study Mode ("Show All Answers") Toggle
    if (studyToggleBtn) {
      studyToggleBtn.addEventListener("click", () => {
        appState.studyModeAllOpen = !appState.studyModeAllOpen;
        studyToggleBtn.setAttribute("aria-pressed", appState.studyModeAllOpen ? "true" : "false");
        if (studyToggleLabel) {
          studyToggleLabel.textContent = appState.studyModeAllOpen
            ? "Hide All Answers"
            : "Show All Answers";
        }
        document.querySelectorAll(".qa-card").forEach((qaCard) => {
          const btn = qaCard.querySelector(".js-qa-toggle");
          const panel = qaCard.querySelector(".js-qa-answer");
          if (btn && panel) {
            panel.hidden = !appState.studyModeAllOpen;
            btn.setAttribute("aria-expanded", appState.studyModeAllOpen ? "true" : "false");
            btn.textContent = appState.studyModeAllOpen
              ? "Hide Book Answer"
              : "Reveal Book Answer";
          }
        });
      });
    }

    // Lightbox Viewer
    function openLightbox(src, title, desc) {
      if (!lightboxModal || !lightboxImg) {
        return;
      }
      appState.lightboxZoomed = false;
      if (lightboxStage) {
        lightboxStage.classList.remove("is-zoomed");
      }
      if (lightboxZoomBtn) {
        lightboxZoomBtn.textContent = "Zoom 1.65x";
      }
      lightboxImg.dataset.retriedLocal = "";
      lightboxImg.setAttribute("src", src);
      lightboxImg.setAttribute("alt", title || "Architecture diagram");
      wireSvgFallbacks(lightboxStage);
      if (lightboxTitle) {
        lightboxTitle.textContent = title || "Architecture Diagram";
      }
      if (lightboxCaption) {
        lightboxCaption.textContent = desc || "";
      }
      lightboxModal.hidden = false;
    }

    function closeLightbox() {
      if (lightboxModal) {
        lightboxModal.hidden = true;
      }
    }

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", closeLightbox);
    }
    if (lightboxModal) {
      lightboxModal.addEventListener("click", (ev) => {
        if (ev.target === lightboxModal) {
          closeLightbox();
        }
      });
    }
    if (lightboxZoomBtn && lightboxStage) {
      lightboxZoomBtn.addEventListener("click", () => {
        appState.lightboxZoomed = !appState.lightboxZoomed;
        lightboxStage.classList.toggle("is-zoomed", appState.lightboxZoomed);
        lightboxZoomBtn.textContent = appState.lightboxZoomed ? "Fit Width" : "Zoom 1.65x";
      });
    }

    // Copy helper with clipboard fallback
    async function copyTextToClipboard(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch (_e) {}
      }
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch (_e) {}
      document.body.removeChild(ta);
      return true;
    }

    // Delegated clicks inside main stream & TOC
    document.addEventListener("click", async (ev) => {
      const resetEmptyBtn = ev.target.closest(".js-empty-reset");
      if (resetEmptyBtn) {
        resetAllFilters();
        return;
      }

      const zoomBtn = ev.target.closest(".js-zoom-trigger");
      if (zoomBtn) {
        openLightbox(
          zoomBtn.getAttribute("data-svg-src") || "",
          zoomBtn.getAttribute("data-svg-title") || "",
          zoomBtn.getAttribute("data-svg-desc") || ""
        );
        return;
      }

      const copyCodeBtn = ev.target.closest(".js-copy-code");
      if (copyCodeBtn) {
        const panel = copyCodeBtn.closest(".code-panel");
        const codeEl = panel ? panel.querySelector("code") : null;
        if (codeEl) {
          const origLabel = copyCodeBtn.textContent;
          await copyTextToClipboard(codeEl.textContent || "");
          copyCodeBtn.classList.add("is-copied");
          copyCodeBtn.textContent = "✓ Copied!";
          window.setTimeout(() => {
            copyCodeBtn.classList.remove("is-copied");
            copyCodeBtn.textContent = origLabel;
          }, 1600);
        }
        return;
      }

      const qaBtn = ev.target.closest(".js-qa-toggle");
      if (qaBtn) {
        const qaCard = qaBtn.closest(".qa-card");
        const answerPanel = qaCard ? qaCard.querySelector(".js-qa-answer") : null;
        if (answerPanel) {
          const nextOpen = answerPanel.hidden;
          answerPanel.hidden = !nextOpen;
          qaBtn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
          qaBtn.textContent = nextOpen ? "Hide Book Answer" : "Reveal Book Answer";
        }
        return;
      }

      const copySlugBtn = ev.target.closest(".js-copy-card-link");
      if (copySlugBtn) {
        const slug = copySlugBtn.getAttribute("data-slug") || "";
        if (slug) {
          const url = `${window.location.origin}${window.location.pathname}#${slug}`;
          window.history.replaceState(null, "", `#${slug}`);
          await copyTextToClipboard(url);
          const orig = copySlugBtn.textContent;
          copySlugBtn.textContent = "✓ Link Copied";
          window.setTimeout(() => {
            copySlugBtn.textContent = orig;
          }, 1400);
        }
        return;
      }

      const tocLink = ev.target.closest(".toc-link");
      if (tocLink) {
        const targetId = tocLink.getAttribute("data-toc-id") || "";
        setMobileDrawerOpen(false);
        if (targetId) {
          navigateToHashTarget(targetId, true);
          ev.preventDefault();
        }
      }
    });

    // Global Keyboard Shortcuts (`/` to search, `Escape` to close modals/drawers)
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (lightboxModal && !lightboxModal.hidden) {
          closeLightbox();
          return;
        }
        if (tocDrawerEl && tocDrawerEl.classList.contains("is-drawer-open")) {
          setMobileDrawerOpen(false);
        }
        return;
      }
      if (
        ev.key === "/" &&
        searchInput &&
        document.activeElement !== searchInput &&
        !["INPUT", "TEXTAREA", "SELECT"].includes((document.activeElement || {}).tagName || "")
      ) {
        ev.preventDefault();
        searchInput.focus();
      }
    });

    // Deep-link `#<slug>` navigation (resolves legacy Studio/Mini-Arch aliases & reveals filtered targets)
    function navigateToHashTarget(rawTargetId, updateHistory = false) {
      const rawClean = decodeURIComponent(String(rawTargetId || "").replace(/^#/, "").trim());
      if (!rawClean) {
        return;
      }
      const cleanId = resolveBookAnchorAlias(rawClean);

      let targetEl = document.getElementById(cleanId);
      const isCardTarget = cardsBySlug.has(cleanId) || /^card-\d+$/.test(cleanId);
      const isProseTarget =
        cleanId === "chapter-0-foundations" || cleanId === "chapter-4-capstone";

      if ((!targetEl || targetEl.closest("[hidden]")) && (isCardTarget || isProseTarget)) {
        resetAllFilters();
        targetEl = document.getElementById(cleanId);
      }

      if (targetEl) {
        if (updateHistory) {
          window.history.replaceState(null, "", `#${cleanId}`);
        }
        targetEl.scrollIntoView({ behavior: "auto", block: "start" });
        const cardArticle = targetEl.classList.contains("model-card")
          ? targetEl
          : targetEl.closest(".model-card");
        if (cardArticle) {
          appState.activeSectionId = cardArticle.id;
          updateActiveTocHighlight(true);
          cardArticle.classList.add("is-highlighted");
          window.setTimeout(() => cardArticle.classList.remove("is-highlighted"), 1800);
        } else {
          appState.activeSectionId = cleanId;
          updateActiveTocHighlight(true);
        }
      }
    }

    window.addEventListener("hashchange", () => {
      if (window.location.hash) {
        navigateToHashTarget(window.location.hash, false);
      }
    });

    // Scroll-spy for sticky TOC active indicator
    let scrollTicking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollTicking) {
          return;
        }
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          scrollTicking = false;
          const candidates = document.querySelectorAll(
            "#chapter-0-foundations:not([hidden]), .model-card, #chapter-4-capstone:not([hidden])"
          );
          let currentId = appState.activeSectionId;
          for (const el of candidates) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 150) {
              currentId = el.id;
            } else {
              break;
            }
          }
          if (currentId && currentId !== appState.activeSectionId) {
            appState.activeSectionId = currentId;
            updateActiveTocHighlight();
          }
        });
      },
      { passive: true }
    );

    // Initial render & initial hash jump
    renderMainStream();
    if (window.location.hash && window.location.hash.length > 1) {
      window.setTimeout(() => navigateToHashTarget(window.location.hash, false), 30);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBookReaderApp);
  } else {
    initBookReaderApp();
  }
})();
