/**
 * Olivie Quantitative Studio v2.5.3 — Material 3 Adaptive Text Size & UI Scale Controller
 *
 * Provides continuous 70%..200% (0.70..2.00) typography and layout scaling across
 * Desktop PC and Mobile viewports with zero external dependencies:
 *   - Shared persistence in `localStorage["olivie_studio_text_scale"]` (compatible with `book.html`)
 *   - Root `--olivie-text-scale` CSS custom property + `data-text-scale-tier="compact|normal|large|xlarge"`
 *   - Accessible Material 3 `Aa` popover / mobile bottom-sheet (`#text-size-btn` + `#text-size-popover`)
 *   - Continuous slider (`70%..200%`), exact `%` numeric input, `A−` / `A+` (±5%), 6 presets, `Reset 100%`
 *   - Keyboard shortcuts (`Alt+=`, `Alt+-`, `Alt+0`, `Escape`) & click-outside dismissal
 *   - Live `ResizeObserver` updating `--topbar-offset` and `--mobile-bottom-offset` so sticky bars never overlap
 */
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === "object") {
    root.OlivieTextScale = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : this, function (root) {
  "use strict";

  const VERSION = "2.5.3";
  const STORAGE_KEY = "olivie_studio_text_scale";
  const MIN_SCALE = 0.7;
  const MAX_SCALE = 2.0;
  const DEFAULT_SCALE = 1.0;
  const STEP_PCT = 5;
  const BASE_FONT_PX = 16.0;

  const PRESETS = Object.freeze([
    Object.freeze({ percent: 80, scale: 0.8, label: "80% Compact", shortLabel: "Compact" }),
    Object.freeze({ percent: 100, scale: 1.0, label: "100% Default", shortLabel: "Default" }),
    Object.freeze({ percent: 115, scale: 1.15, label: "115% Comfortable", shortLabel: "Comfortable" }),
    Object.freeze({ percent: 130, scale: 1.3, label: "130% Large", shortLabel: "Large" }),
    Object.freeze({ percent: 150, scale: 1.5, label: "150% XL", shortLabel: "XL" }),
    Object.freeze({ percent: 180, scale: 1.8, label: "180% Max", shortLabel: "Max" }),
  ]);

  const TIER_LABELS = Object.freeze({
    compact: "Compact density",
    normal: "Standard density",
    large: "Large adaptive layout",
    xlarge: "Extra-large stacked layout",
  });

  let currentScale = DEFAULT_SCALE;
  let isInitialized = false;
  let layoutObserver = null;
  let layoutRaf = 0;

  function clampScale(val) {
    const num = Number(val);
    if (!Number.isFinite(num) || num <= 0) {
      return DEFAULT_SCALE;
    }
    const clamped = Math.min(MAX_SCALE, Math.max(MIN_SCALE, num));
    return Math.round(clamped * 1000) / 1000;
  }

  function parseScale(raw) {
    if (raw === null || raw === undefined) return null;
    if (typeof raw === "number") {
      if (!Number.isFinite(raw) || raw <= 0) return null;
      return raw > 4.0 ? clampScale(raw / 100.0) : clampScale(raw);
    }
    if (typeof raw !== "string") return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;

    const lower = trimmed.toLowerCase();
    if (lower.endsWith("px")) {
      const pxVal = Number.parseFloat(lower.slice(0, -2).trim());
      if (!Number.isFinite(pxVal) || pxVal <= 0) return null;
      return clampScale(pxVal / BASE_FONT_PX);
    }

    const isExplicitPct = lower.endsWith("%");
    const cleanNumStr = isExplicitPct ? lower.slice(0, -1).trim() : lower;
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(cleanNumStr)) return null;
    const parsed = Number.parseFloat(cleanNumStr);
    if (!Number.isFinite(parsed) || parsed <= 0) return null;

    if (isExplicitPct || parsed > 4.0) {
      return clampScale(parsed / 100.0);
    }
    return clampScale(parsed);
  }

  function resolveTier(scale) {
    const s = clampScale(scale);
    if (s >= 1.5) return "xlarge";
    if (s >= 1.25) return "large";
    if (s < 0.92) return "compact";
    return "normal";
  }

  function scaleToPercent(scale) {
    const pct = clampScale(scale) * 100.0;
    return Math.abs(pct - Math.round(pct)) < 0.05 ? Math.round(pct) : Math.round(pct * 10) / 10;
  }

  function scaleToPx(scale) {
    return Math.round(clampScale(scale) * BASE_FONT_PX * 10) / 10;
  }

  function serializeScale(scale) {
    const s = clampScale(scale);
    const pct = s * 100.0;
    return Math.abs(pct - Math.round(pct)) < 1e-4 ? s.toFixed(2) : s.toFixed(3);
  }

  function formatScaleSummary(scale) {
    const pct = scaleToPercent(scale);
    const px = scaleToPx(scale).toFixed(1);
    return `${pct}% · ${px} px`;
  }

  function getDoc() {
    return root && root.document ? root.document : null;
  }

  function readStoredScale() {
    try {
      if (root && root.localStorage) {
        const raw = root.localStorage.getItem(STORAGE_KEY);
        return parseScale(raw);
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    return null;
  }

  function writeStoredScale(scale) {
    try {
      if (root && root.localStorage) {
        root.localStorage.setItem(STORAGE_KEY, serializeScale(scale));
      }
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }

  function syncLayoutOffsets() {
    const doc = getDoc();
    if (!doc || !doc.documentElement) return { topbarOffset: 0, mobileBottomOffset: 0 };

    const docEl = doc.documentElement;
    const topBar = doc.querySelector(".top-app-bar");
    let topH = 0;
    if (topBar && typeof topBar.getBoundingClientRect === "function") {
      let isStickyTop = true;
      if (root && typeof root.getComputedStyle === "function") {
        const topCs = root.getComputedStyle(topBar);
        if (topCs && topCs.position && topCs.position !== "sticky" && topCs.position !== "fixed") {
          isStickyTop = false;
        }
      }
      topH = isStickyTop ? Math.max(0, Math.ceil(topBar.getBoundingClientRect().height)) : 0;
    }
    docEl.style.setProperty("--topbar-offset", `${topH}px`);

    const mobileNav = doc.getElementById("mobile-bottom-nav");
    let bottomH = 0;
    if (mobileNav && root.getComputedStyle) {
      const cs = root.getComputedStyle(mobileNav);
      if (cs && cs.display !== "none" && cs.visibility !== "hidden") {
        bottomH = Math.max(0, Math.ceil(mobileNav.getBoundingClientRect().height));
      }
    }
    docEl.style.setProperty("--mobile-bottom-offset", `${bottomH}px`);

    positionPopover();
    return { topbarOffset: topH, mobileBottomOffset: bottomH };
  }

  function scheduleLayoutSync() {
    if (!root || typeof root.requestAnimationFrame !== "function") {
      syncLayoutOffsets();
      return;
    }
    if (layoutRaf) return;
    layoutRaf = root.requestAnimationFrame(() => {
      layoutRaf = 0;
      syncLayoutOffsets();
    });
  }

  function positionPopover() {
    const doc = getDoc();
    if (!doc) return;
    const popover = doc.getElementById("text-size-popover");
    const btn = doc.getElementById("text-size-btn");
    if (!popover || popover.hidden || !btn) return;

    const vw = Number(root.innerWidth) || 1440;
    const vh = Number(root.innerHeight) || 900;

    if (vw <= 640) {
      popover.style.top = "";
      popover.style.right = "";
      popover.style.left = "";
      popover.style.maxHeight = "";
      return;
    }

    const btnRect = btn.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const popWidth = popRect.width > 40 ? Math.min(popRect.width, vw - 24) : Math.min(392, vw - 24);
    const popHeight = popRect.height > 40 ? popRect.height : 380;
    const desiredTop = Math.round(btnRect.bottom + 8);
    const topPx = Math.max(8, Math.min(desiredTop, Math.max(8, Math.round(vh - popHeight - 12))));
    const preferredLeft = Math.round(btnRect.right - popWidth);
    const clampedLeft = Math.min(Math.max(12, preferredLeft), Math.max(12, Math.round(vw - popWidth - 12)));
    const availH = Math.max(240, vh - topPx - 12);

    popover.style.top = `${topPx}px`;
    popover.style.left = `${clampedLeft}px`;
    popover.style.right = "auto";
    popover.style.maxHeight = `${availH}px`;
  }

  function syncControlsUI({ skipNumberInput = false } = {}) {
    const doc = getDoc();
    if (!doc) return;

    const pct = scaleToPercent(currentScale);
    const pxStr = scaleToPx(currentScale).toFixed(1);
    const tier = resolveTier(currentScale);

    const btn = doc.getElementById("text-size-btn");
    const btnLabel = doc.getElementById("text-size-btn-label");
    if (btnLabel) {
      btnLabel.textContent = `${pct}%`;
    }
    if (btn) {
      btn.classList.toggle("is-scaled", Math.abs(currentScale - DEFAULT_SCALE) >= 0.005);
      btn.setAttribute("aria-label", `Text size and UI scale (${pct}%)`);
    }

    const liveReadout = doc.getElementById("text-scale-live-readout");
    if (liveReadout) {
      liveReadout.textContent = `${pct}% · ${pxStr} px`;
    }

    const pxReadout = doc.getElementById("text-scale-px-readout");
    if (pxReadout) {
      pxReadout.textContent = `${pxStr} px base · ${TIER_LABELS[tier] || TIER_LABELS.normal}`;
    }

    const slider = doc.getElementById("text-scale-slider");
    if (slider) {
      const sliderVal = String(Math.round(currentScale * 100));
      if (slider.value !== sliderVal) slider.value = sliderVal;
      slider.setAttribute("aria-valuenow", String(pct));
      slider.setAttribute("aria-valuetext", `${pct}% (${pxStr} pixels)`);
    }

    const numInput = doc.getElementById("text-scale-number");
    if (numInput && !skipNumberInput) {
      const numStr = String(pct);
      if (numInput.value !== numStr) numInput.value = numStr;
    }

    const decBtn = doc.getElementById("text-scale-dec-btn");
    if (decBtn) {
      decBtn.disabled = currentScale <= MIN_SCALE + 1e-6;
    }

    const incBtn = doc.getElementById("text-scale-inc-btn");
    if (incBtn) {
      incBtn.disabled = currentScale >= MAX_SCALE - 1e-6;
    }

    const resetBtn = doc.getElementById("text-scale-reset-btn");
    if (resetBtn) {
      resetBtn.classList.toggle("is-at-default", Math.abs(currentScale - DEFAULT_SCALE) < 0.005);
    }

    doc.querySelectorAll("[data-scale-preset]").forEach((chip) => {
      const chipPct = Number(chip.getAttribute("data-scale-preset"));
      const active = Number.isFinite(chipPct) && Math.abs(pct - chipPct) < 0.25;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function applyScaleToDocument(scale) {
    const doc = getDoc();
    const tier = resolveTier(scale);
    if (doc && doc.documentElement) {
      doc.documentElement.style.setProperty("--olivie-text-scale", String(scale));
      doc.documentElement.setAttribute("data-text-scale-tier", tier);
    }
    return tier;
  }

  function dispatchScaleEvent(scale, tier) {
    if (!root || typeof root.dispatchEvent !== "function" || typeof root.CustomEvent !== "function") {
      return;
    }
    const detail = {
      scale,
      percent: scaleToPercent(scale),
      basePx: scaleToPx(scale),
      tier,
    };
    root.dispatchEvent(new root.CustomEvent("olivie:textscalechange", { detail }));
  }

  function setScale(nextInput, { persist = true, skipNumberInput = false, silent = false } = {}) {
    const parsed = parseScale(nextInput);
    const nextScale = parsed === null ? DEFAULT_SCALE : parsed;
    currentScale = nextScale;

    const tier = applyScaleToDocument(currentScale);
    if (persist) {
      writeStoredScale(currentScale);
    }
    syncControlsUI({ skipNumberInput });
    syncLayoutOffsets();
    scheduleLayoutSync();

    if (!silent) {
      dispatchScaleEvent(currentScale, tier);
    }
    return currentScale;
  }

  function stepScale(deltaPct = STEP_PCT) {
    const curPct = currentScale * 100.0;
    const nextPct = Math.round((curPct + Number(deltaPct || 0)) * 10) / 10;
    return setScale(nextPct / 100.0);
  }

  function resetScale() {
    return setScale(DEFAULT_SCALE);
  }

  function isPopoverOpen() {
    const doc = getDoc();
    const popover = doc ? doc.getElementById("text-size-popover") : null;
    return Boolean(popover && !popover.hidden);
  }

  function openPopover({ focusTarget = "slider" } = {}) {
    const doc = getDoc();
    if (!doc) return;
    const popover = doc.getElementById("text-size-popover");
    const backdrop = doc.getElementById("text-size-backdrop");
    const btn = doc.getElementById("text-size-btn");
    if (!popover) return;

    popover.hidden = false;
    if (backdrop) backdrop.hidden = false;
    if (btn) btn.setAttribute("aria-expanded", "true");
    syncControlsUI();
    positionPopover();

    const focusEl =
      focusTarget === "number"
        ? doc.getElementById("text-scale-number")
        : doc.getElementById("text-scale-slider") || doc.getElementById("text-size-close-btn");
    if (focusEl && typeof focusEl.focus === "function") {
      focusEl.focus({ preventScroll: true });
    }
  }

  function closePopover({ restoreFocus = false } = {}) {
    const doc = getDoc();
    if (!doc) return;
    const popover = doc.getElementById("text-size-popover");
    const backdrop = doc.getElementById("text-size-backdrop");
    const btn = doc.getElementById("text-size-btn");
    if (!popover || popover.hidden) return;

    popover.hidden = true;
    if (backdrop) backdrop.hidden = true;
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      if (restoreFocus && typeof btn.focus === "function") {
        btn.focus({ preventScroll: true });
      }
    }
  }

  function togglePopover() {
    if (isPopoverOpen()) {
      closePopover({ restoreFocus: true });
    } else {
      openPopover();
    }
  }

  function bindDomEvents() {
    const doc = getDoc();
    if (!doc) return;

    const btn = doc.getElementById("text-size-btn");
    const popover = doc.getElementById("text-size-popover");
    const backdrop = doc.getElementById("text-size-backdrop");
    const closeBtn = doc.getElementById("text-size-close-btn");
    const decBtn = doc.getElementById("text-scale-dec-btn");
    const incBtn = doc.getElementById("text-scale-inc-btn");
    const slider = doc.getElementById("text-scale-slider");
    const numInput = doc.getElementById("text-scale-number");
    const resetBtn = doc.getElementById("text-scale-reset-btn");

    btn?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      togglePopover();
    });

    closeBtn?.addEventListener("click", () => {
      closePopover({ restoreFocus: true });
    });

    backdrop?.addEventListener("click", () => {
      closePopover({ restoreFocus: false });
    });

    decBtn?.addEventListener("click", () => {
      stepScale(-STEP_PCT);
    });

    incBtn?.addEventListener("click", () => {
      stepScale(STEP_PCT);
    });

    slider?.addEventListener("input", () => {
      const pct = Number.parseFloat(slider.value);
      if (Number.isFinite(pct)) {
        setScale(pct / 100.0);
      }
    });

    if (numInput) {
      numInput.addEventListener("input", () => {
        const raw = numInput.value.trim();
        if (!raw) return;
        const val = Number.parseFloat(raw);
        if (Number.isFinite(val) && val >= MIN_SCALE * 100 && val <= MAX_SCALE * 100) {
          setScale(val / 100.0, { skipNumberInput: true });
        }
      });

      const commitNumberInput = () => {
        const raw = numInput.value.trim();
        if (!raw) {
          syncControlsUI();
          return;
        }
        const val = Number.parseFloat(raw);
        if (!Number.isFinite(val)) {
          syncControlsUI();
          return;
        }
        setScale(val / 100.0, { skipNumberInput: false });
      };

      numInput.addEventListener("change", commitNumberInput);
      numInput.addEventListener("blur", commitNumberInput);
      numInput.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          commitNumberInput();
        }
      });
    }

    resetBtn?.addEventListener("click", () => {
      resetScale();
    });

    doc.querySelectorAll("[data-scale-preset]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const pct = Number.parseFloat(chip.getAttribute("data-scale-preset") || "100");
        if (Number.isFinite(pct)) {
          setScale(pct / 100.0);
        }
      });
    });

    doc.addEventListener("click", (ev) => {
      if (!isPopoverOpen()) return;
      const target = ev.target;
      if (!target || typeof target.closest !== "function") return;
      if (target.closest("#text-size-popover") || target.closest("#text-size-btn")) {
        return;
      }
      closePopover({ restoreFocus: false });
    });

    doc.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && isPopoverOpen()) {
        ev.preventDefault();
        ev.stopPropagation();
        closePopover({ restoreFocus: true });
        return;
      }

      if (ev.key === "Tab" && isPopoverOpen() && popover) {
        const focusables = Array.from(
          popover.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length > 0) {
          const firstEl = focusables[0];
          const lastEl = focusables[focusables.length - 1];
          if (ev.shiftKey && doc.activeElement === firstEl) {
            ev.preventDefault();
            lastEl.focus();
            return;
          }
          if (!ev.shiftKey && doc.activeElement === lastEl) {
            ev.preventDefault();
            firstEl.focus();
            return;
          }
        }
      }

      // Keyboard shortcuts: Alt+= (increase), Alt+- (decrease), Alt+0 (reset 100%)
      if (ev.altKey && !ev.ctrlKey && !ev.metaKey) {
        const code = ev.code || "";
        const key = ev.key || "";
        if (key === "=" || key === "+" || code === "Equal" || code === "NumpadAdd") {
          ev.preventDefault();
          stepScale(STEP_PCT);
        } else if (key === "-" || key === "_" || code === "Minus" || code === "NumpadSubtract") {
          ev.preventDefault();
          stepScale(-STEP_PCT);
        } else if (key === "0" || code === "Digit0" || code === "Numpad0") {
          ev.preventDefault();
          resetScale();
        }
      }
    });

    if (root && typeof root.addEventListener === "function") {
      root.addEventListener("resize", () => {
        scheduleLayoutSync();
      });

      root.addEventListener("storage", (ev) => {
        if (ev && ev.key === STORAGE_KEY) {
          const synced = parseScale(ev.newValue);
          if (synced !== null && Math.abs(synced - currentScale) > 1e-4) {
            setScale(synced, { persist: false });
          }
        }
      });
    }

    if (typeof root.ResizeObserver === "function") {
      layoutObserver = new root.ResizeObserver(() => {
        scheduleLayoutSync();
      });
      const topBar = doc.querySelector(".top-app-bar");
      const tabsList = doc.getElementById("primary-tablist");
      const mobileNav = doc.getElementById("mobile-bottom-nav");
      if (topBar) layoutObserver.observe(topBar);
      if (tabsList) layoutObserver.observe(tabsList);
      if (mobileNav) layoutObserver.observe(mobileNav);
    }
  }

  function init() {
    const doc = getDoc();
    const saved = readStoredScale();
    if (saved !== null) {
      currentScale = saved;
    } else if (doc && doc.documentElement) {
      const inlineVar = doc.documentElement.style.getPropertyValue("--olivie-text-scale");
      const fromInline = parseScale(inlineVar);
      if (fromInline !== null) currentScale = fromInline;
    }

    applyScaleToDocument(currentScale);
    if (!doc) return currentScale;

    if (!isInitialized) {
      isInitialized = true;
      bindDomEvents();
    }
    syncControlsUI();
    syncLayoutOffsets();
    scheduleLayoutSync();
    return currentScale;
  }

  const bootDoc = getDoc();
  if (bootDoc) {
    if (bootDoc.readyState === "loading") {
      bootDoc.addEventListener("DOMContentLoaded", () => init(), { once: true });
    } else {
      init();
    }
  }

  return {
    VERSION,
    STORAGE_KEY,
    MIN_SCALE,
    MAX_SCALE,
    DEFAULT_SCALE,
    STEP_PCT,
    BASE_FONT_PX,
    PRESETS,
    clampScale,
    parseScale,
    resolveTier,
    scaleToPercent,
    scaleToPx,
    serializeScale,
    formatScaleSummary,
    getScale: () => currentScale,
    setScale,
    stepScale,
    resetScale,
    openPopover,
    closePopover,
    togglePopover,
    isPopoverOpen,
    syncLayoutOffsets,
    init,
  };
});
