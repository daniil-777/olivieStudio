/**
 * Olivie Methods Model Card Book v3.2.0 — Interactive Reader, General Synthesis & Math Typesetter
 * Zero external CDN dependencies · Offline & GitHub Pages safe · Shared M3 Theme & Text Scale
 */
(() => {
  "use strict";

  const THEME_STORAGE_KEY = "olivie_studio_theme";
  const TEXT_SCALE_STORAGE_KEY = "olivie_studio_text_scale";

  function clampTextScale(rawVal) {
    const cleaned = typeof rawVal === "string" ? rawVal.replace("%", "").trim() : rawVal;
    const num = Number(cleaned);
    if (!Number.isFinite(num) || num <= 0) {
      return 1.0;
    }
    const ratio = num > 5 ? num / 100 : num;
    const clamped = Math.min(2.0, Math.max(0.7, ratio));
    return Math.round(clamped * 100) / 100;
  }

  function getTextScaleTier(scaleRatio) {
    const s = clampTextScale(scaleRatio);
    if (s < 0.92) {
      return "compact";
    }
    if (s >= 1.5) {
      return "xlarge";
    }
    if (s >= 1.25) {
      return "large";
    }
    return "normal";
  }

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
    "partg": "part-g",
    "general-synthesis": "part-g",
    "general-chapters": "part-g",
    "playbook": "chapter-g0-master-playbook-tables",
    "master-playbook": "chapter-g0-master-playbook-tables",
    "playbook-tables": "chapter-g0-master-playbook-tables",
    "chapter-g0": "chapter-g0-master-playbook-tables",
    "g0": "chapter-g0-master-playbook-tables",
    "what-worked": "chapter-g1-what-worked-math",
    "math-that-worked": "chapter-g1-what-worked-math",
    "chapter-g1": "chapter-g1-what-worked-math",
    "g1": "chapter-g1-what-worked-math",
    "neural-networks": "chapter-g2-algorithms-and-nns",
    "algorithms-and-neural-nets": "chapter-g2-algorithms-and-nns",
    "algorithms-that-worked": "chapter-g2-algorithms-and-nns",
    "chapter-g2": "chapter-g2-algorithms-and-nns",
    "g2": "chapter-g2-algorithms-and-nns",
    "what-failed": "chapter-g3-what-did-not-work",
    "what-didnt-work": "chapter-g3-what-did-not-work",
    "what-did-not-work": "chapter-g3-what-did-not-work",
    "chapter-g3": "chapter-g3-what-did-not-work",
    "g3": "chapter-g3-what-did-not-work",
    "top-10": "chapter-g4-top-10-methods",
    "top10": "chapter-g4-top-10-methods",
    "top-10-methods": "chapter-g4-top-10-methods",
    "top-10-best-methods": "chapter-g4-top-10-methods",
    "chapter-g4": "chapter-g4-top-10-methods",
    "g4": "chapter-g4-top-10-methods",
    "simplified-core": "chapter-g5-simplified-math-and-trust",
    "simplified-math": "chapter-g5-simplified-math-and-trust",
    "task-trust": "chapter-g5-simplified-math-and-trust",
    "chapter-g5": "chapter-g5-simplified-math-and-trust",
    "g5": "chapter-g5-simplified-math-and-trust",
    "agentic": "chapter-g6-agentic-architecture",
    "agentic-architecture": "chapter-g6-agentic-architecture",
    "multi-agent": "chapter-g6-agentic-architecture",
    "agents": "chapter-g6-agentic-architecture",
    "chapter-g6": "chapter-g6-agentic-architecture",
    "g6": "chapter-g6-agentic-architecture",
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

    // 1. Stash inline code spans first (unwrapping accidental `` `$...\cmd...$` `` backticked LaTeX)
    let s = String(rawText).replace(/(`+)([^`]*?)\1/g, (_m, _ticks, codeInner) => {
      const trimmedCode = codeInner.trim();
      if (/^\$[^$\n]*\\[A-Za-z]+[^$\n]*\$$/.test(trimmedCode)) {
        const idx = mathTokens.length;
        mathTokens.push(renderLatexMath(trimmedCode, false));
        return `\x00MATH${idx}\x00`;
      }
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
      return `./static/book_cards/${clean.includes("/ru/") ? "ru/" : ""}${baseName}`;
    }
    if ((clean.includes("method-icons/") || clean.includes("method_icons/")) && baseName.endsWith(".svg")) {
      return `./static/method_icons/${clean.includes("/ru/") ? "ru/" : ""}${baseName}`;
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
    // Map `#<slug>` cross-links from METHOD_MINI_ARCHITECTURES.md or part0..4/general_ch*.md directly to in-book #<slug>
    if (
      h.includes("METHOD_MINI_ARCHITECTURES.md#") ||
      h.includes("OLIVIE_METHODS_MODEL_CARD_BOOK.md#") ||
      /(?:part[0-4]|general_ch[1-5])_[A-Za-z0-9_]+\.md#/i.test(h)
    ) {
      return `#${resolveBookAnchorAlias(h.split("#")[1])}`;
    }
    if (/part0_foundations\.md$/i.test(h)) {
      return "#chapter-0-foundations";
    }
    if (/general_ch0_master_playbook_tables\.md$/i.test(h)) {
      return "#chapter-g0-master-playbook-tables";
    }
    if (/general_ch1_math_that_worked\.md$/i.test(h)) {
      return "#chapter-g1-what-worked-math";
    }
    if (/general_ch2_algorithms_and_neural_nets\.md$/i.test(h)) {
      return "#chapter-g2-algorithms-and-nns";
    }
    if (/general_ch3_what_did_not_work\.md$/i.test(h)) {
      return "#chapter-g3-what-did-not-work";
    }
    if (/general_ch4_top_10_best_methods\.md$/i.test(h)) {
      return "#chapter-g4-top-10-methods";
    }
    if (/general_ch5_simplified_math_and_task_trust\.md$/i.test(h)) {
      return "#chapter-g5-simplified-math-and-trust";
    }
    if (/general_ch6_agentic_architecture\.md$/i.test(h)) {
      return "#chapter-g6-agentic-architecture";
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

  function questionBadge(number) {
    return globalThis.OlivieI18n?.t("Q{0}", [number]) ?? `Q${number}`;
  }

  function buildQaAccordionHtml(qNumLabel, questionRichHtml, answerBodyHtml, expanded) {
    const btnLabel = expanded ? "Hide Book Answer" : "Reveal Book Answer";
    const hiddenAttr = expanded ? "" : " hidden";
    return `<div class="qa-card"><div class="qa-question-row"><div class="qa-question-text"><span class="qa-q-badge">${escapeHtml(qNumLabel)}</span>${questionRichHtml}</div><button type="button" class="qa-reveal-btn js-qa-toggle" aria-expanded="${expanded ? "true" : "false"}">${btnLabel}</button></div><div class="qa-answer-panel js-qa-answer"${hiddenAttr}>${answerBodyHtml}</div></div>`;
  }

  function cleanSummaryQuestionText(rawSummary) {
    let s = String(rawSummary ?? "")
      .replace(/<\/?(?:summary|strong|b)\b[^>]*>/gi, "")
      .trim();
    s = htmlEntityDecodeBasic(s);
    s = s.replace(/^(?:Student\s+Question|Question|Вопрос(?:\s+студента)?|Q|В)\s*#?\d+\s*[:.—\-]\s*/i, "").trim();
    return s;
  }

  function htmlEntityDecodeBasic(str) {
    return String(str ?? "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }

  function renderMarkdownChapter(markdownText, optionsOrStudyOpen = false) {
    const opts =
      typeof optionsOrStudyOpen === "boolean"
        ? { studyModeAllOpen: optionsOrStudyOpen }
        : optionsOrStudyOpen || {};
    const studyModeAllOpen = Boolean(opts.studyModeAllOpen);
    const bareBody = Boolean(opts.bareBody);
    const diagramTitleOverride = opts.diagramTitle || "";
    const diagramDescOverride = opts.diagramDesc || "";

    const lines = String(markdownText ?? "").replace(/\r\n/g, "\n").split("\n");
    const htmlBlocks = [];
    let i = 0;
    let qaSeq = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i += 1;
        continue;
      }

      // Raw `<a id="..."></a>` anchor line
      const anchorMatch = trimmed.match(/^<a\s+(?:id|name)=["']([^"']+)["']\s*><\/a>$/i);
      if (anchorMatch) {
        htmlBlocks.push(`<span id="${escapeHtml(anchorMatch[1])}"></span>`);
        i += 1;
        continue;
      }

      // HTML `<details><summary>...</summary> ... </details>` expandable Student Q&A block
      if (/^<details(?:\s+[^>]*)?>/i.test(trimmed)) {
        const detailLines = [];
        let foundClose = false;
        while (i < lines.length) {
          detailLines.push(lines[i]);
          if (/<\/details>/i.test(lines[i])) {
            foundClose = true;
            i += 1;
            break;
          }
          i += 1;
        }
        const rawBlock = detailLines.join("\n");
        const innerNoDetails = foundClose
          ? rawBlock
              .replace(/^[ \t]*<details(?:\s+[^>]*)?>/i, "")
              .replace(/<\/details>[ \t]*$/i, "")
          : rawBlock.replace(/^[ \t]*<details(?:\s+[^>]*)?>/i, "");
        const sumMatch = innerNoDetails.match(/<summary(?:\s+[^>]*)?>([\s\S]*?)<\/summary>/i);
        qaSeq += 1;
        const rawQ = sumMatch ? cleanSummaryQuestionText(sumMatch[1]) : `Question ${qaSeq}`;
        const rawAnsMd = sumMatch
          ? innerNoDetails.slice(innerNoDetails.indexOf(sumMatch[0]) + sumMatch[0].length).trim()
          : innerNoDetails.trim();
        const ansHtml = renderMarkdownChapter(rawAnsMd, {
          studyModeAllOpen,
          bareBody: true,
        });
        htmlBlocks.push(
          buildQaAccordionHtml(questionBadge(qaSeq), renderInlineRichText(rawQ), ansHtml, studyModeAllOpen)
        );
        continue;
      }

      // Markdown `**Q1: ...**` followed by `**A1:** ...` Student Q&A pair
      const boldQMatch = trimmed.match(/^\*\*(?:Student\s+Question\s+|Question\s+|Вопрос(?:\s+студента)?\s*|Q|В)(\d+)\s*[:.—\-]\s*(.+?)\*\*$/i);
      if (boldQMatch) {
        const qNum = boldQMatch[1];
        const qBody = boldQMatch[2].trim();
        i += 1;
        while (i < lines.length && !lines[i].trim()) {
          i += 1;
        }
        const ansLines = [];
        while (i < lines.length) {
          const curTrim = lines[i].trim();
          if (
            /^\*\*(?:Student\s+Question\s+|Question\s+|Вопрос(?:\s+студента)?\s*|Q|В)\d+\s*[:.—\-]/i.test(curTrim) ||
            /^[ \t]{0,3}#{1,4}[ \t]+/.test(lines[i]) ||
            /^(?:---|\*\*\*|___)\s*$/.test(curTrim) ||
            /^<details(?:\s|>)/i.test(curTrim) ||
            (ansLines.length > 0 && curTrim.startsWith(">"))
          ) {
            break;
          }
          ansLines.push(lines[i]);
          i += 1;
        }
        const cleanedAnsMd = ansLines
          .join("\n")
          .trim()
          .replace(/^\*\*(?:Answer\s*\d*|Ответ\s*\d*|A\d*|О\d*)\s*[:.—\-]?\*\*\s*/i, "")
          .replace(/^\*\*(?:Answer\s*\d*|Ответ\s*\d*|A\d*|О\d*)\s*[:.—\-]\s*([\s\S]+?)\*\*/, "<strong>$1</strong>");
        qaSeq = Number(qNum) || qaSeq + 1;
        const ansHtml = renderMarkdownChapter(cleanedAnsMd, {
          studyModeAllOpen,
          bareBody: true,
        });
        htmlBlocks.push(
          buildQaAccordionHtml(questionBadge(qNum), renderInlineRichText(qBody), ansHtml, studyModeAllOpen)
        );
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
        // Translated headings carry the original anchor so shared links work in both editions.
        const heading = headingMatch[2].match(/^(.*?)(?:\s+\{#([^{}]+)\})?$/);
        const rawHeading = heading[1];
        const slug = heading[2] || slugifyHeading(rawHeading);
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
          headerCells.map((h) => `<th${opts.rowHeaders ? ' scope="col"' : ""}>${renderInlineRichText(h)}</th>`).join("") +
          "</tr></thead>";
        const tbodyHtml =
          "<tbody>" +
          bodyRows
            .map(
              (r) => "<tr>" + r.map((cell, index) => {
                const text = renderInlineRichText(cell);
                if (!opts.rowHeaders) return `<td>${text}</td>`;
                if (index === 0) return `<th scope="row">${text}</th>`;
                const label = escapeHtml(headerCells[index] || "");
                return `<td><span class="book-mobile-column" aria-hidden="true">${label}</span>${text}</td>`;
              }).join("") + "</tr>"
            )
            .join("") +
          "</tbody>";
        htmlBlocks.push(
          `<div class="book-table-scroll"><table class="book-table">${theadHtml}${tbodyHtml}</table></div>`
        );
        continue;
      }

      // Unordered or Ordered List (supports nested indented sub-bullets & explicit start="N")
      const ulMatch = line.match(/^([ \t]*)[-*+][ \t]+(.*)$/);
      const olMatch = line.match(/^([ \t]*)(\d+)\.[ \t]+(.*)$/);
      if (ulMatch || olMatch) {
        const isOrdered = Boolean(olMatch);
        const firstNum = olMatch ? Number(olMatch[2]) : 1;
        const baseIndent = (olMatch ? olMatch[1] : ulMatch[1]).replace(/\t/g, "  ").length;
        const itemRe = isOrdered
          ? /^([ \t]*)(\d+)\.[ \t]+(.*)$/
          : /^([ \t]*)[-*+][ \t]+(.*)$/;
        const items = [];
        while (i < lines.length) {
          const mItem = lines[i].match(itemRe);
          if (!mItem) {
            break;
          }
          const curIndent = mItem[1].replace(/\t/g, "  ").length;
          if (curIndent > baseIndent + 1) {
            break;
          }
          const mainText = isOrdered ? mItem[3] : mItem[2];
          i += 1;
          const subBullets = [];
          while (i < lines.length) {
            const mSub = lines[i].match(/^([ \t]{2,})[-*+][ \t]+(.*)$/);
            if (!mSub || mSub[1].replace(/\t/g, "  ").length <= baseIndent) {
              break;
            }
            subBullets.push(`<li>${renderInlineRichText(mSub[2])}</li>`);
            i += 1;
          }
          const nestedUl = subBullets.length > 0 ? `<ul>${subBullets.join("")}</ul>` : "";
          items.push(`<li>${renderInlineRichText(mainText)}${nestedUl}</li>`);
        }
        const openTag =
          isOrdered && firstNum > 1 ? `ol start="${firstNum}"` : isOrdered ? "ol" : "ul";
        const closeTag = isOrdered ? "ol" : "ul";
        htmlBlocks.push(`<${openTag}>${items.join("")}</${closeTag}>`);
        continue;
      }

      // Standalone Markdown image line
      const imgLineMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:[^)]*)\)$/);
      if (imgLineMatch) {
        const rawAlt = imgLineMatch[1] || diagramTitleOverride || "Architecture Figure";
        const altTxt = escapeHtml(rawAlt);
        const srcUrl = escapeHtml(normalizeWebAssetPath(imgLineMatch[2]));
        const zoomTitle = escapeHtml(diagramTitleOverride || rawAlt);
        const zoomDesc = escapeHtml(diagramDescOverride || rawAlt);
        htmlBlocks.push(
          `<div class="diagram-artboard"><div class="diagram-artboard-bar"><span class="diagram-artboard-caption">${altTxt}</span><button type="button" class="diagram-zoom-btn js-zoom-trigger" data-svg-src="${srcUrl}" data-svg-title="${zoomTitle}" data-svg-desc="${zoomDesc}">Click to Zoom ⤢</button></div><button type="button" class="diagram-canvas-btn js-zoom-trigger" data-svg-src="${srcUrl}" data-svg-title="${zoomTitle}" data-svg-desc="${zoomDesc}" aria-label="Zoom figure: ${zoomTitle}"><img src="${srcUrl}" width="960" height="360" alt="${altTxt}" loading="lazy" /></button></div>`
        );
        i += 1;
        continue;
      }

      // Paragraph block
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^[ \t]{0,3}(?:#{1,4}[ \t]|`{3,}|~{3,}|>|\$\$|<details(?:\s|>)|(?:---|\*\*\*|___)\s*$)/.test(
          lines[i]
        ) &&
        !/^\*\*(?:Student\s+Question\s+|Question\s+|Вопрос(?:\s+студента)?\s*|Q|В)\d+\s*[:.—\-]/i.test(lines[i].trim()) &&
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

    return bareBody ? htmlBlocks.join("\n") : `<div class="prose-body">${htmlBlocks.join("\n")}</div>`;
  }

  /* ========================================================================
     Card & General Chapter Search, Filtering & Top-10 Showcase Builders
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

  function buildGeneralChapterSearchHaystack(chapterObj, top10Showcase, playbookTables) {
    if (!chapterObj) {
      return "";
    }
    if (chapterObj._searchHaystack) {
      return chapterObj._searchHaystack;
    }
    const chunks = [
      chapterObj.id,
      chapterObj.chapter_code,
      chapterObj.short_toc_label,
      chapterObj.title,
      chapterObj.diagram_title,
      chapterObj.diagram_desc,
      chapterObj.markdown,
      ...(chapterObj.aliases || []),
    ];
    if (chapterObj.id === "chapter-g0-master-playbook-tables" && playbookTables) {
      for (const row of [
        ...(playbookTables.worked_methods || []),
        ...(playbookTables.failed_methods || []),
      ]) {
        chunks.push(
          row.method,
          row.category_label,
          row.formula_badge,
          row.code_ref,
          row.what_it_is,
          row.why_it_helped,
          row.why_it_didnt_help,
          row.better_alternative,
          row.measured_impact,
          ...(row.card_refs || [])
        );
      }
    }
    if (chapterObj.id === "chapter-g4-top-10-methods" && top10Showcase) {
      chunks.push(top10Showcase.section_title, top10Showcase.section_subtitle);
      for (const item of top10Showcase.top10 || []) {
        chunks.push(
          `#${item.rank}`,
          item.slug,
          `card ${item.card_number}`,
          item.title,
          item.award_badge,
          item.family_label,
          item.training_scope,
          item.headline_metrics,
          item.plain_words_why_it_works,
          item.core_math_and_algo,
          item.honest_limitation,
          item.when_to_choose
        );
      }
      for (const row of top10Showcase.selection_matrix || []) {
        chunks.push(
          row.scenario,
          row.recommended_slug,
          row.recommended_title,
          row.runner_up_slug,
          ...(row.runner_up_slugs || []),
          row.why
        );
      }
    }
    chapterObj._searchHaystack = chunks.filter(Boolean).join(" \n ").toLowerCase();
    return chapterObj._searchHaystack;
  }

  function matchesGeneralChapterSearch(chapterObj, query, top10Showcase, playbookTables) {
    const q = String(query ?? "").trim().toLowerCase();
    if (!q) {
      return true;
    }
    const haystack = buildGeneralChapterSearchHaystack(chapterObj, top10Showcase, playbookTables);
    const terms = q.split(/\s+/).filter(Boolean);
    return terms.every((term) => haystack.includes(term));
  }

  function filterCards(cards, state = {}) {
    const mode = state.mode || "full";
    const familyFilter = Number(state.familyNumber || 0);
    const query = state.query || "";
    const top10Set =
      state.top10Slugs instanceof Set
        ? state.top10Slugs
        : Array.isArray(state.top10Slugs)
          ? new Set(state.top10Slugs)
          : null;

    const filtered = (cards || []).filter((card) => {
      if (mode === "general_top10") {
        const inTop10 = top10Set ? top10Set.has(card.slug) : Boolean(card.is_top10);
        if (!inTop10) {
          return false;
        }
      } else if (mode === "champions" && !card.is_champion) {
        return false;
      } else if (mode === "negative_controls" && !card.is_negative_control) {
        return false;
      }
      if (familyFilter >= 1 && familyFilter <= 6 && Number(card.family_number) !== familyFilter) {
        return false;
      }
      return matchesCardSearch(card, query);
    });

    if (mode === "general_top10" && state.top10RankBySlug instanceof Map) {
      filtered.sort(
        (a, b) =>
          (state.top10RankBySlug.get(a.slug) ?? 999) - (state.top10RankBySlug.get(b.slug) ?? 999)
      );
    }
    return filtered;
  }

  function normalizeWhenToChooseText(rawText) {
    let cleaned = String(rawText ?? "").trim();
    cleaned = cleaned.replace(/^choose\s+when\s*:?\s*/i, "");
    if (cleaned.length > 0 && /^[a-z]/.test(cleaned)) {
      cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    }
    return cleaned;
  }

  function splitG0MarkdownForPlaybookShowcase(rawMd) {
    const src = String(rawMd ?? "");
    const mStaticTable = src.match(
      /^(?:---\s*\n+)?##\s+(?:G0\.2\b|Master\s+Table\s+1\b|Table\s+1\b)/im
    );
    const mPipeTable = src.match(/^\|\s*(?:Method|Метод)\s*\|\s*(?:Explanation|Пояснение|Объяснение)\s*\|/im);
    const cutIdx =
      mStaticTable && typeof mStaticTable.index === "number"
        ? mStaticTable.index
        : mPipeTable && typeof mPipeTable.index === "number"
          ? mPipeTable.index
          : -1;
    if (cutIdx !== -1) {
      const introMd = src.slice(0, cutIdx).trimEnd();
      const rest = src.slice(cutIdx);
      const mQaTail = rest.match(/^(?:---\s*\n+)?#{2,3}\s+(?:Check Your Understanding\b|Проверьте себя|Самопроверка|Вопросы для самопроверки)/im);
      const tailMd =
        mQaTail && typeof mQaTail.index === "number"
          ? rest
              .slice(mQaTail.index)
              .replace(/^(?:---\s*\n+)+/, "")
              .trimStart()
          : "";
      return { introMd, tailMd };
    }
    const mQaDirect = src.match(/^(?:---\s*\n+)?#{2,3}\s+(?:Check Your Understanding\b|Проверьте себя|Самопроверка|Вопросы для самопроверки)/im);
    if (mQaDirect && typeof mQaDirect.index === "number") {
      const introMd = src.slice(0, mQaDirect.index).trimEnd();
      const tailMd = src
        .slice(mQaDirect.index)
        .replace(/^(?:---\s*\n+)+/, "")
        .trimStart();
      return { introMd, tailMd };
    }
    return { introMd: src, tailMd: "" };
  }

  function renderPlaybookTablesHtml(playbookTables) {
    if (
      !playbookTables ||
      (!Array.isArray(playbookTables.worked_methods) && !Array.isArray(playbookTables.failed_methods))
    ) {
      return "";
    }
    const categories = Array.isArray(playbookTables.categories) ? playbookTables.categories : [];
    const worked = Array.isArray(playbookTables.worked_methods) ? playbookTables.worked_methods : [];
    const failed = Array.isArray(playbookTables.failed_methods) ? playbookTables.failed_methods : [];
    if (worked.length === 0 && failed.length === 0) {
      return "";
    }

    const totalAll = worked.length + failed.length;
    const catCount = new Map();
    for (const r of [...worked, ...failed]) {
      const cid = String(r.category_id || "");
      catCount.set(cid, (catCount.get(cid) || 0) + 1);
    }

    const catPillsHtml = [
      `<button type="button" class="playbook-cat-pill is-active" data-playbook-cat="all" aria-pressed="true">All Domains <span class="playbook-pill-count">${totalAll}</span></button>`,
      ...categories.map((cat) => {
        const cid = escapeHtml(cat.id);
        const cnt = catCount.get(cat.id) || 0;
        return `<button type="button" class="playbook-cat-pill is-cat-${cid}" data-playbook-cat="${cid}" aria-pressed="false"><span class="playbook-cat-dot is-cat-${cid}" aria-hidden="true"></span>${escapeHtml(cat.label)} <span class="playbook-pill-count">${cnt}</span></button>`;
      }),
    ].join("");

    function renderRowHtml(row, isFailed) {
      const catId = escapeHtml(row.category_id || "math_symmetry");
      const formulaHtml = row.formula_badge
        ? `<div class="playbook-formula-wrap"><code class="playbook-formula-chip">${renderInlineRichText(row.formula_badge)}</code></div>`
        : "";
      const cardChips = (row.card_refs || [])
        .map((rawSlug) => {
          const sl = String(rawSlug || "").replace(/^#/, "").trim();
          if (!sl) {
            return "";
          }
          const slEsc = escapeHtml(sl);
          return `<a href="#${slEsc}" class="matrix-slug-chip js-open-card-slug" data-target-slug="${slEsc}">#${slEsc}</a>`;
        })
        .filter(Boolean)
        .join("");
      const codeRefHtml = row.code_ref
        ? `<div class="playbook-code-ref"><code>${escapeHtml(row.code_ref)}</code></div>`
        : "";
      const whyBody = isFailed
        ? row.why_it_didnt_help || row.why_it_failed || ""
        : row.why_it_helped || "";
      const altHtml =
        isFailed && row.better_alternative
          ? `<div class="playbook-exp-beat is-alt">${renderInlineRichText(row.better_alternative)}</div>`
          : "";
      const impactCls = isFailed ? "is-failed" : "is-worked";
      const searchStr = escapeHtml(
        [
          row.method,
          row.category_label,
          row.formula_badge,
          row.code_ref,
          row.what_it_is,
          whyBody,
          row.better_alternative,
          row.measured_impact,
          ...(row.card_refs || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
      );

      return `
        <tr class="playbook-row ${isFailed ? "is-failed-row" : "is-worked-row"}" data-cat="${catId}" data-search="${searchStr}">
          <td class="playbook-col-method" data-col-label="Method">
            <div class="playbook-method-name">${renderInlineRichText(row.method)}</div>
          </td>
          <td class="playbook-col-explanation" data-col-label="Explanation">
            <div class="playbook-exp-beat">${renderInlineRichText(whyBody)}</div>
            <details class="playbook-evidence">
              <summary aria-label="Result and sources for ${escapeHtml(row.method)}">Result and sources</summary>
              <div class="playbook-impact-bar ${impactCls}">${renderInlineRichText(row.measured_impact)}</div>
              <div class="playbook-exp-beat">${renderInlineRichText(row.what_it_is)}</div>
              ${altHtml}
              ${formulaHtml}
              ${cardChips ? `<div class="playbook-card-refs">${cardChips}</div>` : ""}
              ${codeRefHtml}
            </details>
          </td>
        </tr>`;
    }

    const workedRowsHtml = worked.map((row) => renderRowHtml(row, false)).join("\n");
    const failedRowsHtml = failed.map((row) => renderRowHtml(row, true)).join("\n");

    return `
      <section class="playbook-showcase-wrap" id="interactive-playbook-tables" aria-label="Interactive Master Engineering Playbook Tables">
        <nav class="playbook-jump" aria-label="Jump to a results table">
          <a href="#playbook-table-worked">What helped</a>
          <a href="#playbook-table-failed">What didn’t help</a>
        </nav>
        <div class="playbook-filter-bar" role="region" aria-label="Filter Master Playbook Tables">
          <div class="playbook-filter-top">
            <div class="playbook-search-box">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" stroke-linecap="round" />
              </svg>
              <input
                type="search"
                id="playbook-keyword-input"
                class="playbook-keyword-input"
                placeholder="Search methods, formulas or results"
                autocomplete="off"
                aria-label="Filter playbook methods by keyword"
              />
              <button type="button" id="playbook-filter-clear" class="playbook-clear-btn" hidden>Clear</button>
            </div>
            <span class="playbook-filter-status" id="playbook-filter-status" aria-live="polite">
              Showing ${worked.length} worked · ${failed.length} didn't help
            </span>
          </div>
          <div class="playbook-cat-pills" id="playbook-cat-pills" role="group" aria-label="Filter by engineering domain">
            ${catPillsHtml}
          </div>
        </div>

        <div class="playbook-table-card is-worked-card" id="playbook-table-worked">
          <div class="playbook-table-header is-worked">
            <div>
              <h3 class="playbook-table-title">What helped</h3>
            </div>
            <span class="playbook-count-badge is-worked" id="playbook-worked-count">${worked.length} Methods</span>
          </div>
          <div class="playbook-table-scroll">
            <table class="playbook-table">
              <thead>
                <tr>
                  <th scope="col">Method</th>
                  <th scope="col">Explanation</th>
                </tr>
              </thead>
              <tbody id="playbook-worked-tbody">${workedRowsHtml}</tbody>
            </table>
          </div>
          <p class="playbook-empty-msg" id="playbook-worked-empty" hidden>No worked methods match the active domain and keyword filter.</p>
        </div>

        <div class="playbook-table-card is-failed-card" id="playbook-table-failed">
          <div class="playbook-table-header is-failed">
            <div>
              <h3 class="playbook-table-title">What didn’t help</h3>
            </div>
            <span class="playbook-count-badge is-failed" id="playbook-failed-count">${failed.length} Methods</span>
          </div>
          <div class="playbook-table-scroll">
            <table class="playbook-table">
              <thead>
                <tr>
                  <th scope="col">Method</th>
                  <th scope="col">Explanation</th>
                </tr>
              </thead>
              <tbody id="playbook-failed-tbody">${failedRowsHtml}</tbody>
            </table>
          </div>
          <p class="playbook-empty-msg" id="playbook-failed-empty" hidden>No negative-control methods match the active domain and keyword filter.</p>
        </div>
      </section>`;
  }

  function splitG4MarkdownForInteractiveShowcase(rawMd) {
    const src = String(rawMd ?? "");
    const mStaticTop10 = src.match(/^(?:---\s*\n+)?##\s+G4\.2\b/m);
    if (mStaticTop10 && typeof mStaticTop10.index === "number") {
      const introMd = src.slice(0, mStaticTop10.index).trimEnd();
      const restFromG42 = src.slice(mStaticTop10.index);
      const mQaTail = restFromG42.match(/^(?:---\s*\n+)?#{2,3}\s+(?:Check Your Understanding\b|Проверьте себя|Самопроверка|Вопросы для самопроверки)/im);
      const tailMd =
        mQaTail && typeof mQaTail.index === "number"
          ? restFromG42
              .slice(mQaTail.index)
              .replace(/^(?:---\s*\n+)+/, "")
              .trimStart()
          : "";
      return { introMd, tailMd };
    }
    const mQaDirect = src.match(/^(?:---\s*\n+)?#{2,3}\s+(?:Check Your Understanding\b|Проверьте себя|Самопроверка|Вопросы для самопроверки)/im);
    if (mQaDirect && typeof mQaDirect.index === "number") {
      const introMd = src.slice(0, mQaDirect.index).trimEnd();
      const tailMd = src
        .slice(mQaDirect.index)
        .replace(/^(?:---\s*\n+)+/, "")
        .trimStart();
      return { introMd, tailMd };
    }
    return { introMd: src, tailMd: "" };
  }

  function renderTop10ShowcaseHtml(top10Showcase) {
    if (!top10Showcase || !Array.isArray(top10Showcase.top10) || top10Showcase.top10.length === 0) {
      return "";
    }
    const cardsHtml = top10Showcase.top10
      .map((item) => {
        const rankNum = Number(item.rank);
        const cardNumPad = String(item.card_number).padStart(2, "0");
        const slugEsc = escapeHtml(item.slug);
        const rankTierCls =
          rankNum === 1
            ? "is-rank-1"
            : rankNum === 2
              ? "is-rank-2"
              : rankNum === 3
                ? "is-rank-3"
                : "is-rank-blue";
        const rankPrefix = rankNum === 1 ? "★ #1" : `#${rankNum}`;
        const iconSrc = escapeHtml(item.mini_icon_svg || `./static/method_icons/${item.slug}.svg`);

        return `
          <article class="top10-card ${rankTierCls}" data-top10-rank="${rankNum}" data-target-slug="${slugEsc}">
            <div class="top10-card-toprow">
              <div class="top10-rank-group">
                <span class="top10-rank-medallion ${rankTierCls}">${rankPrefix}</span>
                <span class="top10-award-badge">${renderInlineRichText(item.award_badge)}</span>
              </div>
              <img
                class="top10-mini-icon"
                src="${iconSrc}"
                width="40"
                height="40"
                alt="${escapeHtml(item.title)} mini architecture icon"
                loading="lazy"
              />
            </div>

            <div class="top10-title-block">
              <h4 class="top10-card-title">${renderInlineRichText(item.title)}</h4>
              <div class="top10-meta-pills">
                <span class="top10-family-pill">${escapeHtml(item.family_label)}</span>
                <span class="top10-scope-pill">${renderInlineRichText(item.training_scope)}</span>
              </div>
            </div>

            <div class="top10-metrics-strip">
              <span class="top10-metrics-label">Headline Benchmark Metrics</span>
              ${renderInlineRichText(item.headline_metrics)}
            </div>

            <div class="top10-field-block">
              <span class="top10-field-label">Why It Worked in Plain Words:</span>
              ${renderInlineRichText(item.plain_words_why_it_works)}
            </div>

            <div class="top10-field-block">
              <span class="top10-field-label">Core Math &amp; Algorithm:</span>
              ${renderInlineRichText(item.core_math_and_algo)}
            </div>

            <div class="top10-limitation-box">
              <span class="top10-field-label">Honest Limitation:</span>
              ${renderInlineRichText(item.honest_limitation)}
            </div>

            <div class="top10-card-footer">
              <span class="top10-when-text"><strong>Best Fit Scenario:</strong> ${renderInlineRichText(normalizeWhenToChooseText(item.when_to_choose))}</span>
              <a
                href="#${slugEsc}"
                class="top10-open-card-btn js-open-card-slug"
                data-target-slug="${slugEsc}"
              >Open Full Model Card #${cardNumPad} ↗</a>
            </div>
          </article>`;
      })
      .join("\n");

    const matrixRows = (top10Showcase.selection_matrix || [])
      .map((row) => {
        const recSlug = escapeHtml(row.recommended_slug);
        const recCardNum = row.recommended_card_number
          ? ` · Card #${String(row.recommended_card_number).padStart(2, "0")}`
          : "";
        const runnerList =
          Array.isArray(row.runner_up_slugs) && row.runner_up_slugs.length > 0
            ? row.runner_up_slugs
            : [row.runner_up_slug].filter(Boolean);
        const runnerChips = runnerList
          .map(
            (rs) =>
              `<a href="#${escapeHtml(rs)}" class="matrix-slug-chip js-open-card-slug" data-target-slug="${escapeHtml(rs)}">#${escapeHtml(rs)} ↗</a>`
          )
          .join(" ");

        return `
          <tr>
            <td><strong>${renderInlineRichText(row.scenario)}</strong></td>
            <td>
              <div>${renderInlineRichText(row.recommended_title)}</div>
              <div style="margin-top:4px;">
                <a href="#${recSlug}" class="matrix-slug-chip js-open-card-slug" data-target-slug="${recSlug}">#${recSlug}${escapeHtml(recCardNum)} ↗</a>
              </div>
            </td>
            <td>${runnerChips}</td>
            <td>${renderInlineRichText(row.why)}</td>
          </tr>`;
      })
      .join("");

    const matrixHtml = matrixRows
      ? `
        <section class="top10-matrix-section" aria-label="Scenario Selection Cheat-Sheet Matrix">
          <h4 class="top10-matrix-title">Scenario Selection Cheat-Sheet Matrix</h4>
          <p class="top10-matrix-sub">
            Match your compute budget, training-data scope, and physical participation constraint to the right flagship architecture:
          </p>
          <div class="book-table-scroll">
            <table class="book-table">
              <thead>
                <tr>
                  <th>Deployment Scenario / Constraint</th>
                  <th>Recommended Primary Method</th>
                  <th>Runner-Up Companion</th>
                  <th>Plain-Words Engineering Rationale</th>
                </tr>
              </thead>
              <tbody>${matrixRows}</tbody>
            </table>
          </div>
        </section>`
      : "";

    return `
      <section class="top10-showcase-wrap" id="interactive-top10-showcase" aria-label="Interactive Top 10 Methods Showcase">
        <div class="top10-showcase-header">
          <div class="top10-eyebrow">★ Interactive Top 10 Methods Showcase · Ranked Cards #1–#10</div>
          <h3 class="top10-heading">${renderInlineRichText(top10Showcase.section_title)}</h3>
          <p class="top10-subtitle">${renderInlineRichText(top10Showcase.section_subtitle)}</p>
        </div>
        <div class="top10-showcase-grid">${cardsHtml}</div>
        ${matrixHtml}
      </section>`;
  }

  function renderGeneralChapterHtml(chapterObj, top10Showcase, studyModeAllOpen, playbookTables) {
    if (!chapterObj) {
      return "";
    }
    const chId = String(chapterObj.id || "");
    if (chId === "chapter-g0-methods-at-a-glance") {
      return renderMarkdownChapter(chapterObj.markdown || "");
    }
    const chCode = String(chapterObj.chapter_code || "G");
    const isPlaybook = chId === "chapter-g0-master-playbook-tables";
    const chapterLabel = isPlaybook ? "Part G · Method tables" : `Part G · Synthesis Chapter ${chCode} / G6`;
    const pillMod =
      chId === "chapter-g4-top-10-methods" || isPlaybook
        ? " is-gold"
        : chId === "chapter-g3-what-did-not-work"
          ? " is-warn"
          : "";
    const aliasesSpans = (chapterObj.aliases || [])
      .map((al) => `<span id="${escapeHtml(al)}"></span>`)
      .join("");
    const primaryAlias = (chapterObj.aliases || [])[0] || chId;

    const mdRenderOpts = {
      studyModeAllOpen: Boolean(studyModeAllOpen),
      diagramTitle: chapterObj.diagram_title || chapterObj.title || "",
      diagramDesc: chapterObj.diagram_desc || "",
    };

    const playbookHtml =
      isPlaybook && playbookTables
        ? renderPlaybookTablesHtml(playbookTables)
        : "";

    const showcaseHtml =
      chId === "chapter-g4-top-10-methods" && top10Showcase
        ? renderTop10ShowcaseHtml(top10Showcase)
        : "";

    let bodyFlowHtml = "";
    if (playbookHtml) {
      const { introMd, tailMd } = splitG0MarkdownForPlaybookShowcase(chapterObj.markdown || "");
      const introHtml = renderMarkdownChapter(introMd, mdRenderOpts);
      const tailHtml = tailMd ? renderMarkdownChapter(tailMd, mdRenderOpts) : "";
      bodyFlowHtml = `${introHtml}\n${playbookHtml}\n${tailHtml}`;
    } else if (showcaseHtml) {
      const { introMd, tailMd } = splitG4MarkdownForInteractiveShowcase(chapterObj.markdown || "");
      const introHtml = renderMarkdownChapter(introMd, mdRenderOpts);
      const tailHtml = tailMd ? renderMarkdownChapter(tailMd, mdRenderOpts) : "";
      bodyFlowHtml = `${introHtml}\n${showcaseHtml}\n${tailHtml}`;
    } else {
      bodyFlowHtml = renderMarkdownChapter(chapterObj.markdown || "", mdRenderOpts);
    }

    return `
      ${aliasesSpans}
      <div class="general-ch-banner-bar">
        <div class="general-ch-pills">
          <span class="general-ch-pill${pillMod}">${escapeHtml(chapterLabel)}</span>
          <span class="mc-pill is-num">#${escapeHtml(primaryAlias)}</span>
        </div>
        <div class="mc-header-actions">
          <button
            type="button"
            class="mc-link-btn js-copy-card-link"
            data-slug="${escapeHtml(chId)}"
            title="Copy direct #${escapeHtml(chId)} link"
          >#${escapeHtml(chId)}</button>
          <a href="#top" class="mc-link-btn" title="Back to top of book">↑ Top</a>
        </div>
      </div>
      ${bodyFlowHtml}`;
  }

  /* ========================================================================
     Model Card HTML Builder
     ======================================================================== */

  function renderModelCardHtml(card, studyModeAllOpen, variant) {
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
      .map((eq, idx) => {
        const paragraphs = String(eq.explanation || "").split(/\n\s*\n/);
        const notation = paragraphs.length > 1 ? paragraphs.shift() : "";
        return `
        <div class="math-display-card">
          <div class="math-eq-header">
            <span class="math-eq-label">${renderInlineRichText(eq.label)}</span>
            <span class="math-eq-num">(Eq. ${card.card_number}.${idx + 1})</span>
          </div>
          <div class="math-eq-scroll">${renderLatexMath(eq.latex, true)}</div>
          ${notation ? `<p class="math-eq-notation">${renderInlineRichText(notation)}</p>` : ""}
          ${paragraphs.map((p) => `<p class="math-eq-explanation">${renderInlineRichText(p)}</p>`).join("")}
        </div>`;
      })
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
              <span class="qa-q-badge">${escapeHtml(questionBadge(idx + 1))}</span>${renderInlineRichText(qa.question)}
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

        ${variant?.slug === card.slug ? `<aside class="book-method-variant" data-book-variant="${escapeHtml(variant.id)}" aria-labelledby="variant-${slugEsc}">
          <h4 id="variant-${slugEsc}">${escapeHtml(variant.name)}</h4>
          <p>${escapeHtml(variant.description)}</p>
        </aside>` : ""}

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
            Architecture and data flow
          </h4>
          <olivie-book-atlas data-card="${slugEsc}" data-method="${escapeHtml(variant?.slug === card.slug ? variant.id : "")}"></olivie-book-atlas>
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

  function escapeRegExp(str) {
    return String(str ?? "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function clearSearchHighlightsInDom(rootEl) {
    if (!rootEl || typeof rootEl.querySelectorAll !== "function") {
      return;
    }
    rootEl.querySelectorAll("mark.book-search-mark").forEach((markEl) => {
      const parent = markEl.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(markEl.textContent || ""), markEl);
        parent.normalize();
      }
    });
  }

  function highlightSearchMatchesInDom(rootEl, rawQuery) {
    if (!rootEl || typeof document === "undefined") {
      return 0;
    }
    clearSearchHighlightsInDom(rootEl);
    const terms = String(rawQuery ?? "")
      .trim()
      .split(/\s+/)
      .filter((t) => t.length >= 2);
    if (terms.length === 0) {
      return 0;
    }
    const unionRe = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let curNode = walker.nextNode();
    while (curNode) {
      const pEl = curNode.parentElement;
      if (
        pEl &&
        !pEl.closest("script, style, button, .math-inline, .math-display") &&
        curNode.nodeValue &&
        unionRe.test(curNode.nodeValue)
      ) {
        textNodes.push(curNode);
      }
      unionRe.lastIndex = 0;
      curNode = walker.nextNode();
    }

    let matchCount = 0;
    for (const tNode of textNodes) {
      const rawTxt = tNode.nodeValue || "";
      unionRe.lastIndex = 0;
      const parts = rawTxt.split(unionRe);
      if (parts.length <= 1) {
        continue;
      }
      const frag = document.createDocumentFragment();
      for (let idx = 0; idx < parts.length; idx += 1) {
        const chunk = parts[idx];
        if (!chunk) {
          continue;
        }
        if (idx % 2 === 1) {
          const mark = document.createElement("mark");
          mark.className = "book-search-mark";
          mark.textContent = chunk;
          frag.appendChild(mark);
          matchCount += 1;
        } else {
          frag.appendChild(document.createTextNode(chunk));
        }
      }
      if (tNode.parentNode) {
        tNode.parentNode.replaceChild(frag, tNode);
      }
    }
    return matchCount;
  }

  /* ========================================================================
     Export Testable Engine API for Node / Pytest Verification
     ======================================================================== */

  globalThis.OlivieBookEngine = {
    LEGACY_ANCHOR_TO_BOOK_ID,
    clampTextScale,
    getTextScaleTier,
    resolveBookAnchorAlias,
    renderLatexMath,
    renderInlineRichText,
    renderMarkdownChapter,
    matchesCardSearch,
    matchesGeneralChapterSearch,
    filterCards,
    normalizeWhenToChooseText,
    splitG0MarkdownForPlaybookShowcase,
    renderPlaybookTablesHtml,
    splitG4MarkdownForInteractiveShowcase,
    renderTop10ShowcaseHtml,
    renderGeneralChapterHtml,
    renderModelCardHtml,
  };

  /* ========================================================================
     Browser Interactive Application Bootstrap
     ======================================================================== */

  if (typeof document === "undefined") {
    return;
  }

  const readerScriptUrl = document.currentScript?.src || new URL("./static/book-app.js", document.baseURI).href;

  function initBookReaderApp() {
    const englishBook = globalThis.OLIVIE_METHODS_BOOK_DATA;
    let bookData = englishBook;
    const requestedMethod = new URLSearchParams(window.location.search).get("method");
    const topbarEl = document.getElementById("book-topbar");
    const newsEl = document.getElementById("news-attribution");
    const newsLink = document.getElementById("news-attribution-link");
    const foundationsEl = document.getElementById("chapter-0-foundations");
    const partGContainerEl = document.getElementById("part-g");
    const partGBannerEl = document.getElementById("part-g-banner");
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

    const textSizeBtn = document.getElementById("text-size-btn");
    const textSizeBadge = document.getElementById("text-size-badge");
    const textSizePopover = document.getElementById("text-size-popover");
    const textScaleReadout = document.getElementById("text-scale-readout");
    const textScaleSlider = document.getElementById("text-scale-slider");
    const textScaleNumber = document.getElementById("text-scale-number");
    const textScaleDecBtn = document.getElementById("text-scale-dec");
    const textScaleIncBtn = document.getElementById("text-scale-inc");
    const textScaleResetBtn = document.getElementById("text-scale-reset");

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

    let allCards = bookData.cards;
    const cardsBySlug = new Map(allCards.map((c) => [c.slug, c]));
    let generalChapters = Array.isArray(bookData.general_chapters)
      ? bookData.general_chapters
      : [];
    let playbookTables = bookData.playbook_tables || bookData.playbookTables || null;
    let top10Showcase = bookData.top10_showcase || null;
    const top10Items = (top10Showcase && Array.isArray(top10Showcase.top10))
      ? top10Showcase.top10
      : [];
    const top10SlugsSet = new Set(top10Items.map((it) => it.slug));
    const top10RankBySlug = new Map(top10Items.map((it) => [it.slug, Number(it.rank)]));
    const generalChapterIdsSet = new Set(generalChapters.map((ch) => ch.id));

    let initialScale = 1.0;
    try {
      const savedScale = window.localStorage.getItem(TEXT_SCALE_STORAGE_KEY);
      if (savedScale !== null && savedScale !== "") {
        initialScale = clampTextScale(savedScale);
      }
    } catch (_e) {}

    const appState = {
      theme: document.documentElement.getAttribute("data-theme") || "light",
      textScale: initialScale,
      mode: "full", // "full" | "general_top10" | "family" | "champions" | "negative_controls"
      familyNumber: 0, // 0 = all, 1..6 = specific family
      query: "",
      studyModeAllOpen: false,
      lightboxZoomed: false,
      activeSectionId: "news-attribution",
      top10Slugs: top10SlugsSet,
      top10RankBySlug,
    };

    function syncTopbarHeightCssVar() {
      if (!topbarEl) {
        return;
      }
      const h = Math.max(48, Math.round(topbarEl.getBoundingClientRect().height));
      document.documentElement.style.setProperty("--book-topbar-height", `${h}px`);
    }

    if (topbarEl && typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => syncTopbarHeightCssVar());
      ro.observe(topbarEl);
    }
    window.addEventListener("resize", syncTopbarHeightCssVar, { passive: true });

    function applyTextScale(nextScale, persist = true) {
      const norm = clampTextScale(nextScale);
      appState.textScale = norm;
      const pct = Math.round(norm * 100);
      const pxEquiv = (16 * norm).toFixed(1);
      const tier = getTextScaleTier(norm);

      document.documentElement.style.setProperty("--olivie-text-scale", norm.toFixed(2));
      document.documentElement.setAttribute("data-text-scale-tier", tier);

      if (textSizeBadge) {
        textSizeBadge.textContent = `${pct}%`;
      }
      if (textScaleReadout) {
        textScaleReadout.textContent = `${pct}% · ${pxEquiv} px`;
      }
      if (textScaleSlider) {
        textScaleSlider.value = String(pct);
      }
      if (textScaleNumber && document.activeElement !== textScaleNumber) {
        textScaleNumber.value = String(pct);
      }
      if (textSizePopover) {
        textSizePopover.querySelectorAll("[data-scale-preset]").forEach((chip) => {
          const chipPct = Number(chip.getAttribute("data-scale-preset") || 0);
          chip.classList.toggle("is-active", chipPct === pct);
        });
      }
      if (persist) {
        try {
          window.localStorage.setItem(TEXT_SCALE_STORAGE_KEY, norm.toFixed(2));
        } catch (_e) {}
      }
      window.requestAnimationFrame(syncTopbarHeightCssVar);
    }

    function setTextPopoverOpen(open) {
      if (!textSizePopover || !textSizeBtn) {
        return;
      }
      textSizePopover.hidden = !open;
      textSizeBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open && textScaleNumber) {
        textScaleNumber.value = String(Math.round(appState.textScale * 100));
      }
    }

    if (textSizeBtn) {
      textSizeBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const isOpen = textSizePopover && !textSizePopover.hidden;
        setTextPopoverOpen(!isOpen);
      });
    }
    if (textScaleSlider) {
      textScaleSlider.addEventListener("input", () => {
        const pct = Number(textScaleSlider.value || 100);
        if (textScaleNumber) {
          textScaleNumber.value = String(pct);
        }
        applyTextScale(pct / 100, true);
      });
    }
    if (textScaleNumber) {
      const commitNumericScale = () => {
        const raw = Number(textScaleNumber.value);
        if (Number.isFinite(raw) && raw > 0) {
          const clamped = clampTextScale(raw > 5 ? raw / 100 : raw);
          textScaleNumber.value = String(Math.round(clamped * 100));
          applyTextScale(clamped, true);
        }
      };
      textScaleNumber.addEventListener("change", commitNumericScale);
      textScaleNumber.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          commitNumericScale();
        }
      });
    }
    if (textScaleDecBtn) {
      textScaleDecBtn.addEventListener("click", () => {
        applyTextScale(appState.textScale - 0.05, true);
      });
    }
    if (textScaleIncBtn) {
      textScaleIncBtn.addEventListener("click", () => {
        applyTextScale(appState.textScale + 0.05, true);
      });
    }
    if (textScaleResetBtn) {
      textScaleResetBtn.addEventListener("click", () => {
        applyTextScale(1.0, true);
      });
    }
    if (textSizePopover) {
      textSizePopover.addEventListener("click", (ev) => {
        const presetBtn = ev.target.closest("[data-scale-preset]");
        if (presetBtn) {
          const pct = Number(presetBtn.getAttribute("data-scale-preset") || 100);
          applyTextScale(pct / 100, true);
        }
      });
    }
    window.addEventListener("storage", (ev) => {
      if (ev.key === TEXT_SCALE_STORAGE_KEY && ev.newValue) {
        applyTextScale(ev.newValue, false);
      } else if (ev.key === THEME_STORAGE_KEY && (ev.newValue === "dark" || ev.newValue === "light")) {
        applyTheme(ev.newValue);
      }
    });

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
    function prepareBookImages(rootEl) {
      if (!rootEl) {
        return;
      }
      const imgs = rootEl.querySelectorAll("img");
      imgs.forEach((img) => {
        // Reserve each edition’s actual figure space before a lazy SVG finishes loading.
        const figure = /\/book_cards\/(?:ru\/)?([\w-]+\.svg)$/.exec(img.getAttribute("src") || "");
        if (figure) {
          const size = bookData.diagram_sizes?.[figure[1]];
          if (Array.isArray(size) && size.length === 2 && size.every(n => Number.isInteger(n) && n > 0)) {
            [img.width, img.height] = size;
          }
        }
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

    const generalElsById = new Map();

    function renderProseChapters() {
      const news = bookData.news_attribution;
      if (newsEl && news) {
        newsEl.innerHTML = renderMarkdownChapter(news.markdown, { rowHeaders: true });
        newsEl.querySelector(".book-table-scroll")?.setAttribute("tabindex", "0");
        if (newsLink) newsLink.textContent = news.title;
      }
      // Render static Foundations, Part G General Synthesis Chapters, & Capstone chapters
      if (foundationsEl && bookData.foundations) {
        // A language or filter change rebuilds the prose. Reuse the same map to preserve
        // its selected stage and both disclosure states.
        const previousMap = foundationsEl.querySelector(".book-library-map");
        foundationsEl.innerHTML = renderMarkdownChapter(bookData.foundations.markdown, {
          studyModeAllOpen: appState.studyModeAllOpen,
          diagramTitle: bookData.foundations.diagram_title,
          diagramDesc: bookData.foundations.diagram_desc,
        });
        prepareBookImages(foundationsEl);
        const heading = foundationsEl.querySelector("h1, h2, h3");
        if (heading) {
          const map = previousMap || document.createElement("details");
          if (!previousMap) {
            map.className = "book-library-map";
            map.append(document.createElement("summary"), document.createElement("olivie-library-pipeline"));
          }
          map.firstElementChild.textContent = document.documentElement.lang === "ru"
            ? "Как устроена библиотека tradingOlivie"
            : "How the tradingOlivie library is organized";
          heading.after(map);
          const atlas = document.createElement("olivie-book-atlas");
          atlas.setAttribute("browse", "");
          map.after(atlas);
        }
      }

      for (const gCh of generalChapters) {
        const gEl = document.getElementById(gCh.id);
        if (gEl) {
          gEl.innerHTML = renderGeneralChapterHtml(
            gCh,
            top10Showcase,
            appState.studyModeAllOpen,
            playbookTables
          );
          prepareBookImages(gEl);
          generalElsById.set(gCh.id, gEl);
        }
      }

      wirePlaybookTableFilters();

      if (capstoneEl && bookData.capstone) {
        capstoneEl.innerHTML = renderMarkdownChapter(bookData.capstone.markdown, {
          studyModeAllOpen: appState.studyModeAllOpen,
          diagramTitle: bookData.capstone.diagram_title,
          diagramDesc: bookData.capstone.diagram_desc,
        });
        prepareBookImages(capstoneEl);
      }
    }

    // Wire interactive category pills & instant keyword filter inside Chapter G0 Master Playbook Tables
    function wirePlaybookTableFilters() {
      const wrapEl = document.getElementById("interactive-playbook-tables");
      if (!wrapEl) {
        return;
      }
      const catBar = document.getElementById("playbook-cat-pills");
      const kwInput = document.getElementById("playbook-keyword-input");
      const clearBtn = document.getElementById("playbook-filter-clear");
      const statusEl = document.getElementById("playbook-filter-status");
      const workedTbody = document.getElementById("playbook-worked-tbody");
      const failedTbody = document.getElementById("playbook-failed-tbody");
      const workedCountEl = document.getElementById("playbook-worked-count");
      const failedCountEl = document.getElementById("playbook-failed-count");
      const workedEmptyEl = document.getElementById("playbook-worked-empty");
      const failedEmptyEl = document.getElementById("playbook-failed-empty");

      let activeCat = "all";
      let activeKw = "";

      function applyPlaybookFilter() {
        const terms = activeKw.trim().toLowerCase().split(/\s+/).filter(Boolean);
        let visWorked = 0;
        let visFailed = 0;

        if (workedTbody) {
          workedTbody.querySelectorAll("tr.playbook-row").forEach((tr) => {
            const catOk = activeCat === "all" || tr.getAttribute("data-cat") === activeCat;
            const hay = tr.getAttribute("data-search") || "";
            const kwOk = terms.length === 0 || terms.every((t) => hay.includes(t));
            const show = catOk && kwOk;
            tr.hidden = !show;
            if (show) {
              visWorked += 1;
            }
          });
        }
        if (failedTbody) {
          failedTbody.querySelectorAll("tr.playbook-row").forEach((tr) => {
            const catOk = activeCat === "all" || tr.getAttribute("data-cat") === activeCat;
            const hay = tr.getAttribute("data-search") || "";
            const kwOk = terms.length === 0 || terms.every((t) => hay.includes(t));
            const show = catOk && kwOk;
            tr.hidden = !show;
            if (show) {
              visFailed += 1;
            }
          });
        }

        if (workedCountEl) {
          workedCountEl.textContent = `${visWorked} ${visWorked === 1 ? "Method" : "Methods"}`;
        }
        if (failedCountEl) {
          failedCountEl.textContent = `${visFailed} ${visFailed === 1 ? "Method" : "Methods"}`;
        }
        if (workedEmptyEl) {
          workedEmptyEl.hidden = visWorked > 0;
        }
        if (failedEmptyEl) {
          failedEmptyEl.hidden = visFailed > 0;
        }
        if (statusEl) {
          statusEl.textContent = `Showing ${visWorked} worked · ${visFailed} didn't help`;
        }
        if (clearBtn) {
          clearBtn.hidden = activeCat === "all" && !activeKw.trim();
        }
      }

      if (catBar) {
        catBar.addEventListener("click", (ev) => {
          const btn = ev.target.closest("[data-playbook-cat]");
          if (!btn) {
            return;
          }
          activeCat = btn.getAttribute("data-playbook-cat") || "all";
          catBar.querySelectorAll("[data-playbook-cat]").forEach((el) => {
            const isAct = el === btn;
            el.classList.toggle("is-active", isAct);
            el.setAttribute("aria-pressed", isAct ? "true" : "false");
          });
          applyPlaybookFilter();
        });
      }

      if (kwInput) {
        kwInput.addEventListener("input", () => {
          activeKw = kwInput.value || "";
          applyPlaybookFilter();
        });
      }

      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          activeCat = "all";
          activeKw = "";
          if (kwInput) {
            kwInput.value = "";
          }
          if (catBar) {
            catBar.querySelectorAll("[data-playbook-cat]").forEach((el) => {
              const isAct = el.getAttribute("data-playbook-cat") === "all";
              el.classList.toggle("is-active", isAct);
              el.setAttribute("aria-pressed", isAct ? "true" : "false");
            });
          }
          applyPlaybookFilter();
        });
      }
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
    function renderToc(visibleSlugsSet, visibleGeneralIdsSet, showFoundationsAndCapstone) {
      if (!tocNavEl) {
        return;
      }
      const groupsHtml = [];

      groupsHtml.push(`
        <div class="toc-group">
          <div class="toc-group-label">Foundations</div>
          <ul class="toc-list">
            ${bookData.news_attribution ? `<li><a href="#news-attribution" class="toc-link${showFoundationsAndCapstone ? "" : " is-dimmed"}" data-toc-id="news-attribution"><span class="toc-title-text">${escapeHtml(bookData.news_attribution.title)}</span></a></li>` : ""}
            <li><a href="#method-taxonomy" class="toc-link" data-toc-id="method-taxonomy" translate="no"><span class="toc-title-text">${document.documentElement.lang === "ru" ? "Классификация методов" : "Method taxonomy"}</span></a></li>
            <li>
              <a href="#chapter-0-foundations" class="toc-link${showFoundationsAndCapstone ? "" : " is-dimmed"}" data-toc-id="chapter-0-foundations">
                <span class="toc-num">Ch.0</span>
                <span class="toc-title-text">Foundations &amp; Mental Models</span>
              </a>
            </li>
          </ul>
        </div>`);

      if (generalChapters.length > 0) {
        const gItemsHtml = generalChapters
          .map((gCh) => {
            const isVis = visibleGeneralIdsSet.has(gCh.id);
            const dimCls = isVis ? "" : " is-dimmed";
            const dotHtml =
              gCh.id === "chapter-g4-top-10-methods" || gCh.id === "chapter-g0-master-playbook-tables"
                ? '<span class="toc-role-dot is-gold" title="Master Reference Showcase"></span>'
                : "";
            return `
              <li>
                <a href="#${escapeHtml(gCh.id)}" class="toc-link${dimCls}" data-toc-id="${escapeHtml(gCh.id)}">
                  <span class="toc-num">${escapeHtml(gCh.chapter_code)}</span>
                  <span class="toc-title-text">${escapeHtml(gCh.short_toc_label)}</span>
                  ${dotHtml}
                </a>
              </li>`;
          })
          .join("");

        groupsHtml.push(`
          <div class="toc-group is-part-g">
            <div class="toc-group-label">General Synthesis · Ch. G0–G6</div>
            <ul class="toc-list">${gItemsHtml}</ul>
          </div>`);
      }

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
              <a href="#chapter-4-capstone" class="toc-link${showFoundationsAndCapstone ? "" : " is-dimmed"}" data-toc-id="chapter-4-capstone">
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
      if (scrollIntoTocView && activeEl) {
        // Scrolling the link itself would also move the reading pane away from its target.
        const bounds = tocNavEl.getBoundingClientRect();
        const link = activeEl.getBoundingClientRect();
        if (link.top < bounds.top) tocNavEl.scrollTop += link.top - bounds.top;
        else if (link.bottom > bounds.bottom) tocNavEl.scrollTop += link.bottom - bounds.bottom;
      }
    }

    function renderMainStream() {
      const variants = bookData.method_variants || {};
      const variant = requestedMethod && Object.hasOwn(variants, requestedMethod)
        ? { ...variants[requestedMethod], id: requestedMethod } : null;
      const renderVisibleCard = (card) => renderModelCardHtml(card, appState.studyModeAllOpen, variant);
      const trimmedQuery = appState.query.trim();
      const visibleCards = filterCards(allCards, appState);
      const visibleSlugsSet = new Set(visibleCards.map((c) => c.slug));

      const showFoundationsAndCapstone =
        appState.mode === "full" && appState.familyNumber === 0 && !trimmedQuery;
      if (newsEl) newsEl.hidden = !showFoundationsAndCapstone;
      if (foundationsEl) {
        foundationsEl.hidden = !showFoundationsAndCapstone;
      }
      if (capstoneEl) {
        capstoneEl.hidden = !showFoundationsAndCapstone;
      }

      // Determine visible General Synthesis Chapters (G1..G5) & highlight search matches
      const allowGeneralInMode =
        (appState.mode === "full" || appState.mode === "general_top10" || Boolean(trimmedQuery)) &&
        appState.familyNumber === 0;
      const visibleGeneralIdsSet = new Set();

      if (partGContainerEl) {
        if (!allowGeneralInMode || generalChapters.length === 0) {
          partGContainerEl.hidden = true;
          for (const gEl of generalElsById.values()) {
            clearSearchHighlightsInDom(gEl);
          }
        } else {
          for (const gCh of generalChapters) {
            const gEl = generalElsById.get(gCh.id);
            if (!gEl) {
              continue;
            }
            const matchesG = matchesGeneralChapterSearch(
              gCh,
              trimmedQuery,
              top10Showcase,
              playbookTables
            );
            gEl.hidden = !matchesG;
            if (matchesG) {
              visibleGeneralIdsSet.add(gCh.id);
              if (trimmedQuery) {
                highlightSearchMatchesInDom(gEl, trimmedQuery);
              } else {
                clearSearchHighlightsInDom(gEl);
              }
            } else {
              clearSearchHighlightsInDom(gEl);
            }
          }
          partGContainerEl.hidden = visibleGeneralIdsSet.size === 0;
          if (partGBannerEl) {
            partGBannerEl.hidden = Boolean(trimmedQuery) && visibleGeneralIdsSet.size < generalChapters.length;
          }
        }
      }

      // Sync mode buttons
      if (modeBarEl) {
        modeBarEl.querySelectorAll(".mode-pill").forEach((btn) => {
          btn.classList.toggle("is-active", btn.getAttribute("data-mode") === appState.mode);
        });
      }
      renderFamilyChips();

      const hasActiveFilters =
        appState.mode !== "full" || appState.familyNumber !== 0 || Boolean(trimmedQuery);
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
          visibleSummaryEl.textContent = `Showing Chapter 0, General Chapters G1–G6, all ${visibleCards.length} / ${allCards.length} Model Cards, and Capstone`;
        } else if (appState.mode === "general_top10" && !trimmedQuery) {
          visibleSummaryEl.textContent = `Showing General Synthesis Chapters G1–G6 + the ${visibleCards.length} Ranked Top-10 Model Cards`;
        } else if (trimmedQuery) {
          visibleSummaryEl.textContent = `Showing ${visibleGeneralIdsSet.size} / ${generalChapters.length} General Chapters + ${visibleCards.length} / ${allCards.length} Model Cards matching "${trimmedQuery}"`;
        } else {
          visibleSummaryEl.textContent = `Showing ${visibleCards.length} of ${allCards.length} Model Cards matching active view`;
        }
      }

      if (cardsStreamEl) {
        if (visibleCards.length === 0 && visibleGeneralIdsSet.size === 0) {
          cardsStreamEl.innerHTML = `
            <div class="empty-search-card">
              <h3>No Chapters or Model Cards match "${escapeHtml(appState.query)}"</h3>
              <p>Try searching for <code>homogeneity</code>, <code>Bellman</code>, <code>FiLM</code>, <code>BOAhedge</code>, <code>quantile</code>, <code>FTL</code>, or reset filters.</p>
              <button type="button" class="back-studio-btn js-empty-reset">Reset Search &amp; Filters</button>
            </div>`;
        } else if (visibleCards.length === 0) {
          cardsStreamEl.innerHTML = "";
        } else if (appState.mode === "general_top10" && appState.familyNumber === 0) {
          cardsStreamEl.innerHTML = `
            <div class="part-section-group" id="top10-full-cards-group">
              <div class="part-banner-card is-part-g">
                <div class="part-banner-eyebrow">Ranked Full Model Cards · #1 → #10</div>
                <h2 class="part-banner-title">Complete Architecture, Math &amp; Reimplementation Cards for the Top 10 Methods</h2>
                <p class="part-banner-sub">Full technical chapters for the 10 flagship architectures highlighted in Chapter G4, ordered from Rank #1 to Rank #10.</p>
              </div>
              <div class="cards-stream-container">
                ${visibleCards.map(renderVisibleCard).join("\n")}
              </div>
            </div>`;
          prepareBookImages(cardsStreamEl);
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
                  ${pCards.map(renderVisibleCard).join("\n")}
                </div>
              </div>`);
          }
          cardsStreamEl.innerHTML = sectionsHtml.join("\n");
          prepareBookImages(cardsStreamEl);
        }
      }

      renderToc(visibleSlugsSet, visibleGeneralIdsSet, showFoundationsAndCapstone);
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
        if (fNum >= 1 && (appState.mode === "full" || appState.mode === "general_top10")) {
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

    function setAnswerOpen(card, open) {
      const button = card.querySelector(".js-qa-toggle");
      const answer = card.querySelector(".js-qa-answer");
      if (!button || !answer) return;
      answer.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Hide Book Answer" : "Reveal Book Answer";
    }

    // Study Mode ("Show All Answers") Toggle — syncs Model Cards AND General Synthesis / Capstone Q&As
    if (studyToggleBtn) {
      studyToggleBtn.addEventListener("click", () => {
        appState.studyModeAllOpen = !appState.studyModeAllOpen;
        studyToggleBtn.setAttribute("aria-pressed", appState.studyModeAllOpen ? "true" : "false");
        if (studyToggleLabel) {
          studyToggleLabel.textContent = appState.studyModeAllOpen
            ? "Hide All Answers"
            : "Show All Answers";
        }
        document.querySelectorAll(".qa-card").forEach((card) => setAnswerOpen(card, appState.studyModeAllOpen));
      });
    }

    // Lightbox Viewer
    function openLightbox(src, title, desc) {
      if (!lightboxModal || !lightboxImg) {
        return;
      }
      // Start a detailed diagram at its readable drawing size on a phone.
      const atlas = src.includes("/media/method-atlas/");
      appState.lightboxZoomed = atlas && window.matchMedia("(max-width: 740px)").matches;
      if (lightboxStage) {
        lightboxStage.classList.toggle("is-atlas", atlas);
        lightboxStage.classList.toggle("is-zoomed", appState.lightboxZoomed);
        lightboxStage.scrollTo(0, 0);
      }
      if (lightboxZoomBtn) {
        lightboxZoomBtn.textContent = appState.lightboxZoomed ? "Fit Width" : atlas ? "Actual size" : "Zoom 1.65x";
      }
      lightboxImg.dataset.retriedLocal = "";
      lightboxImg.setAttribute("src", src);
      lightboxImg.setAttribute("alt", title || "Architecture diagram");
      prepareBookImages(lightboxStage);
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
        lightboxZoomBtn.textContent = appState.lightboxZoomed ? "Fit Width"
          : lightboxStage.classList.contains("is-atlas") ? "Actual size" : "Zoom 1.65x";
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

    // Delegated clicks inside main stream, Top-10 Showcase, Hero, & TOC
    document.addEventListener("click", async (ev) => {
      if (
        textSizePopover &&
        !textSizePopover.hidden &&
        !ev.target.closest("#text-size-popover") &&
        !ev.target.closest("#text-size-btn")
      ) {
        setTextPopoverOpen(false);
      }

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
          setAnswerOpen(qaCard, answerPanel.hidden);
        }
        return;
      }

      const copySlugBtn = ev.target.closest(".js-copy-card-link");
      if (copySlugBtn) {
        const slug = copySlugBtn.getAttribute("data-slug") || "";
        if (slug) {
          const url = new URL(window.location.href);
          url.hash = slug;
          window.history.replaceState(null, "", `#${slug}`);
          await copyTextToClipboard(url.href);
          const orig = copySlugBtn.textContent;
          copySlugBtn.textContent = "✓ Link Copied";
          window.setTimeout(() => {
            copySlugBtn.textContent = orig;
          }, 1400);
        }
        return;
      }

      const openCardBtn = ev.target.closest(".js-open-card-slug");
      if (openCardBtn) {
        const slug = openCardBtn.getAttribute("data-target-slug") || "";
        if (slug) {
          ev.preventDefault();
          navigateToHashTarget(slug, true);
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
        return;
      }

      const hashAnchor = ev.target.closest('a[href^="#"]');
      if (hashAnchor && !hashAnchor.classList.contains("skip-link")) {
        const rawHref = hashAnchor.getAttribute("href") || "";
        if (rawHref.length > 1 && rawHref !== "#top") {
          ev.preventDefault();
          navigateToHashTarget(rawHref, true);
        }
      }
    });

    // Global Keyboard Shortcuts (`/` to search, `Alt+=` / `Alt+-` / `Alt+0` text scale, `Escape` to close modals/drawers)
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (textSizePopover && !textSizePopover.hidden) {
          setTextPopoverOpen(false);
          return;
        }
        if (lightboxModal && !lightboxModal.hidden) {
          closeLightbox();
          return;
        }
        if (tocDrawerEl && tocDrawerEl.classList.contains("is-drawer-open")) {
          setMobileDrawerOpen(false);
        }
        return;
      }
      if (ev.altKey && (ev.key === "=" || ev.key === "+")) {
        ev.preventDefault();
        applyTextScale(appState.textScale + 0.05, true);
        return;
      }
      if (ev.altKey && (ev.key === "-" || ev.key === "_")) {
        ev.preventDefault();
        applyTextScale(appState.textScale - 0.05, true);
        return;
      }
      if (ev.altKey && ev.key === "0") {
        ev.preventDefault();
        applyTextScale(1.0, true);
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

    // Deep-link `#<slug>` navigation (resolves legacy + General Synthesis aliases & reveals filtered targets)
    function navigateToHashTarget(rawTargetId, updateHistory = false) {
      const rawClean = decodeURIComponent(String(rawTargetId || "").replace(/^#/, "").trim());
      if (!rawClean) {
        return;
      }
      const cleanId = resolveBookAnchorAlias(rawClean);

      let targetEl = document.getElementById(cleanId);
      const isCardTarget = cardsBySlug.has(cleanId) || /^card-\d+$/.test(cleanId);
      const isProseTarget =
        cleanId === "news-attribution" ||
        cleanId === "method-taxonomy" ||
        cleanId === "chapter-0-foundations" ||
        cleanId === "chapter-4-capstone" ||
        cleanId === "part-g" ||
        generalChapterIdsSet.has(cleanId);

      if ((!targetEl || targetEl.closest("[hidden]")) && (isCardTarget || isProseTarget)) {
        resetAllFilters();
        targetEl = document.getElementById(cleanId);
      }

      if (targetEl) {
        if (updateHistory && window.location.hash !== `#${cleanId}`) {
          window.history.pushState(window.history.state, "", `#${cleanId}`);
        }
        // A chapter can be hundreds of screens away. Jump like a native document link.
        targetEl.scrollIntoView({ behavior: "instant", block: "start" });
        const cardArticle = targetEl.classList.contains("model-card")
          ? targetEl
          : targetEl.closest(".model-card");
        const proseSection = targetEl.classList.contains("book-prose-chapter")
          ? targetEl
          : targetEl.closest(".book-prose-chapter");
        if (cardArticle) {
          appState.activeSectionId = cardArticle.id;
          updateActiveTocHighlight(true);
          cardArticle.classList.add("is-highlighted");
          window.setTimeout(() => cardArticle.classList.remove("is-highlighted"), 1800);
        } else if (proseSection) {
          appState.activeSectionId = proseSection.id;
          updateActiveTocHighlight(true);
          proseSection.classList.add("is-highlighted");
          window.setTimeout(() => proseSection.classList.remove("is-highlighted"), 1800);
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
            "#news-attribution:not([hidden]), #method-taxonomy, #chapter-0-foundations:not([hidden]), .is-general-chapter:not([hidden]), .model-card, #chapter-4-capstone:not([hidden])"
          );
          let currentId = appState.activeSectionId;
          const spyThreshold = Math.min(200, (topbarEl ? topbarEl.offsetHeight : 60) + 90);
          for (const el of candidates) {
            if (el.closest("[hidden]")) {
              continue;
            }
            const rect = el.getBoundingClientRect();
            if (rect.top <= spyThreshold) {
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

    let russianBookPromise;
    let languageRequest = 0;
    let renderedLanguage;
    function loadRussianBook() {
      russianBookPromise ??= fetch(new URL("locales/ru/book.json", readerScriptUrl))
        .then((response) => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.json();
        })
        .catch((error) => {
          russianBookPromise = undefined;
          throw error;
        });
      return russianBookPromise;
    }

    async function renderEdition(language) {
      const request = ++languageRequest;
      const initialRender = !renderedLanguage;
      const anchor = initialRender ? window.location.hash : appState.activeSectionId;
      const currentTarget = !initialRender && document.getElementById(anchor);
      const offset = currentTarget ? currentTarget.getBoundingClientRect().top : null;
      let nextBook = englishBook;
      if (language === "ru") {
        try {
          // Dynamic reader labels use the UI catalog on the very first render, too.
          [nextBook] = await Promise.all([loadRussianBook(), globalThis.OlivieI18n?.ready]);
        } catch (_error) {
          if (request !== languageRequest) return;
          if (visibleSummaryEl) {
            visibleSummaryEl.textContent = "Не удалось загрузить русское издание. Проверьте соединение и обновите страницу.";
          }
          return;
        }
      }
      // A slow first request must never override a later language choice.
      if (request !== languageRequest) return;
      const answerStates = initialRender ? [] : Array.from(
        document.querySelectorAll(".qa-card .js-qa-toggle"), (button) => button.getAttribute("aria-expanded") === "true"
      );
      const category = document.querySelector("#playbook-cat-pills [aria-pressed=true]")?.dataset.playbookCat;
      const keyword = document.getElementById("playbook-keyword-input")?.value;
      bookData = nextBook;
      allCards = nextBook.cards;
      generalChapters = nextBook.general_chapters || [];
      playbookTables = nextBook.playbook_tables || nextBook.playbookTables;
      top10Showcase = nextBook.top10_showcase;
      renderProseChapters();
      renderMainStream();
      if (answerStates.length) {
        document.querySelectorAll(".qa-card").forEach((card, index) => {
          if (index < answerStates.length && answerStates[index] !== appState.studyModeAllOpen) {
            setAnswerOpen(card, answerStates[index]);
          }
        });
      }
      if (category && category !== "all") {
        document.querySelector(`#playbook-cat-pills [data-playbook-cat="${CSS.escape(category)}"]`)?.click();
      }
      if (keyword) {
        const input = document.getElementById("playbook-keyword-input");
        if (input) {
          input.value = keyword;
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }
      renderedLanguage = language;
      document.documentElement.dataset.bookLanguage = language;
      if (initialRender && anchor) {
        window.setTimeout(() => navigateToHashTarget(anchor, false), 30);
      } else if (offset !== null) {
        const target = document.getElementById(anchor);
        if (target) window.scrollBy(0, target.getBoundingClientRect().top - offset);
      }
    }

    applyTextScale(appState.textScale, false);
    syncTopbarHeightCssVar();
    document.addEventListener("olivie:localechange", (event) => renderEdition(event.detail.locale));
    renderEdition(globalThis.OlivieI18n?.locale || "en");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBookReaderApp);
  } else {
    initBookReaderApp();
  }
})();
