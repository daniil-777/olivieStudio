// The market generator and causal policies are independent of the page and can run in Node.
export const regimes = {drift: "Drifting market", range: "Range-bound market", noisy: "Noisy market"};
export const policies = {
  trend: ["Trend following", "Follow the direction of the fast price average relative to the slow average."],
  revert: ["Mean reversion", "Take the opposite side when price moves far enough from its slow average."],
  band: ["Trend with an entry band", "Wait for a larger difference between the two averages before changing position."],
};
export const conditions = [
  {title: "Reference", fee: 1, lag: 0},
  {title: "Higher fees", fee: 3, lag: 0},
  {title: "Longer delay", fee: 1, lag: 3},
  {title: "Fees and delay", fee: 3, lag: 3},
];

export function generate(regime, seed, count = 320) {
  if (!Object.hasOwn(regimes, regime)) throw new Error("Unknown market");
  let state = seed >>> 0;
  let price = 100;
  let drift = 0;
  const prices = [price];
  for (let t = 1; t < count; t++) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    const noise = state / 4294967296 - 0.5;
    drift = 0.91 * drift + 0.12 * noise;
    const change = regime === "drift" ? drift + 0.045 * Math.cos(t / 55) + noise * 0.17
      : regime === "range" ? 0.055 * (100 - price) + noise * 0.72 : noise * 1.05;
    price = Math.max(1, price + change);
    prices.push(price);
  }
  return prices;
}

export function simulate(prices, policy, feeBp, delay) {
  if (!Object.hasOwn(policies, policy)) throw new Error("Unknown policy");
  if (prices.length < 2 || !Number.isInteger(delay) || delay < 1 || !Number.isFinite(feeBp) || feeBp < 0)
    throw new Error("Supply at least two quotes, a nonnegative fee and a positive whole-tick delay");
  let fast = prices[0], slow = fast, position = 0, cash = 0, fees = 0, peak = 0, drawdown = 0, fills = 0;
  const targets = [], positions = [], equity = [];
  for (let t = 0; t < prices.length; t++) {
    const price = prices[t];
    // An earlier instruction becomes executable now. Close at the last quote by the public demo's rule.
    const desired = t === prices.length - 1 ? 0 : (targets[t - delay] ?? 0);
    const size = desired - position;
    if (size !== 0) {
      const fee = Math.abs(size) * price * feeBp / 10000;
      cash -= size * price + fee;
      fees += fee;
      fills++;
      position = desired;
    }
    const value = cash + position * price;
    peak = Math.max(peak, value);
    drawdown = Math.max(drawdown, peak - value);
    positions.push(position);
    equity.push(value);
    fast += 0.23 * (price - fast);
    slow += 0.055 * (price - slow);
    const signal = policy === "revert" ? slow - price : fast - slow;
    const threshold = policy === "band" ? 0.24 : 0.08;
    targets.push(Math.abs(signal) > threshold ? Math.sign(signal) : 0);
  }
  return {positions, equity, fills, fees, gross: cash + fees, net: cash, drawdown};
}
