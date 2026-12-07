/* Display names for archived rows and imported notebooks. Identifiers stay addressable. */
(() => {
  const previousName = /(?<![\w./-])(?:Autodrive(?: Tier(?= (?:XL|L|M|S)\b))?|[Aa]utonomous[- ][Dd]riving)(?![\w./-])/g;
  function methodDisplayText(value) {
    return String(value ?? "").replace(previousName, "Adaptive Execution");
  }
  if (typeof module === "object" && module.exports) module.exports = methodDisplayText;
  globalThis.OlivieMethodDisplayText = methodDisplayText;
})();
