import assert from "node:assert/strict";
import test from "node:test";
import {conditions, generate, policies, regimes, simulate} from "../public-demo/market.mjs";

test("all public presets settle and reconcile on repeatable generated prices", () => {
  for (const regime of Object.keys(regimes)) for (const seed of [0, 27, 4294967295]) {
    const prices = generate(regime, seed);
    assert.deepEqual(prices, generate(regime, seed));
    for (const policy of Object.keys(policies)) for (const c of conditions) {
      const result = simulate(prices, policy, 1.2 * c.fee, 2 + c.lag);
      assert.equal(result.positions[0], 0);
      assert.equal(result.positions.at(-1), 0);
      assert.ok(result.positions.every(p => [-1, 0, 1].includes(p)));
      assert.ok(result.equity.every(Number.isFinite));
      assert.ok(Math.abs(result.net - (result.gross - result.fees)) < 1e-10);
      assert.equal(result.net, result.equity.at(-1));
    }
  }
});

test("future prices cannot change an earlier holding or equity", () => {
  const prices = generate("noisy", 12);
  const changed = prices.map((p, t) => t < 100 ? p : p * 1.5);
  for (const policy of Object.keys(policies)) {
    const a = simulate(prices, policy, 2, 4), b = simulate(changed, policy, 2, 4);
    assert.deepEqual(a.positions.slice(0, 100), b.positions.slice(0, 100));
    assert.deepEqual(a.equity.slice(0, 100), b.equity.slice(0, 100));
  }
});

test("fees charge each traded unit, including the closing order", () => {
  const prices = [100, 103, 105, 108, 110];
  const a = simulate(prices, "trend", 10, 1);
  assert.deepEqual(a.positions, [0, 0, 1, 1, 0]);
  assert.equal(a.fills, 2);
  assert.ok(Math.abs(a.gross - 5) < 1e-10);
  assert.ok(Math.abs(a.fees - 0.215) < 1e-10);
  assert.throws(() => simulate(prices, "trend", 0, 0));
});
