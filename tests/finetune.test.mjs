import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import '../site/static/optimizer.js';
import '../site/static/finetune-news-engine.js';

const engine = globalThis.OlivieFinetuneNewsEngine;
const fit = (files, options = {}) => engine.runOnlineFinetuneSync({ files_payload: files, ...options });

test('the public Colab quickstart matches the notebook exported by Studio', async () => {
  const file = new URL('../notebooks/olivie-studio-quickstart.ipynb', import.meta.url);
  assert.deepEqual(JSON.parse(await readFile(file, 'utf8')), engine.buildColabNotebookObject());
});

function tape(day, direction = 1, count = 240, step = 5) {
  const rows = Array.from({ length: count }, (_, i) => {
    const mid = 60_000 + direction * 45 * Math.sin(i / 7);
    const imbalance = Math.cos(i / 7);
    return { t: Date.parse(day + "T00:00:00Z") / 1000 + 300 + i * step, bid: mid - 0.1, ask: mid + 0.1,
      bid_sz: 30_000 + 15_000 * imbalance, ask_sz: 30_000 - 15_000 * imbalance };
  });
  return { filename: `bitmex_${day}.json`, buffer: JSON.stringify(rows) };
}

test('observed prices drive the ridge solution; identical input reproduces the weights', () => {
  const input = tape('2025-01-08');
  const first = fit([input], { compute_target: 'colab' });
  const repeat = fit([input]);
  const reversed = fit([tape('2025-01-08', -1)]);
  assert.deepEqual(first.fit_work.candidate_coefficients, repeat.fit_work.candidate_coefficients);
  assert.equal(first.model_bundle.weights_sha256, repeat.model_bundle.weights_sha256);
  assert.notDeepEqual(first.fit_work.candidate_coefficients, reversed.fit_work.candidate_coefficients);
  assert.notEqual(first.model_bundle.weights_sha256, reversed.model_bundle.weights_sha256);
  assert.equal(first.compute_target, 'browser_worker');
  assert.equal(first.requested_compute_target, 'colab');
  assert.equal(first.fit_work.active_coefficients, 6);
  assert.equal(first.fit_work.fit_passes, 1);
  assert.equal(first.fit_work.input_snapshots, 240);
  assert.equal(first.fit_work.fit_rows, 168);
  assert.equal(first.fit_work.selection_rows, 30); // 48 final observations minus 18 censored horizons.
});

test('multi-day coefficients are fitted without using any observation from the last day', () => {
  const early = tape('2025-01-08');
  const last = tape('2025-01-09');
  const options = { mode: '4_multi_day_news' };
  const a = fit([last, early], options);
  const b = fit([early, tape('2025-01-09', -1)], options);
  assert.deepEqual(a.fit_work.candidate_coefficients, b.fit_work.candidate_coefficients);
  assert.deepEqual(a.days_summary.map(d => [d.fit_rows, d.selection_rows]), [[222, 0], [0, 222]]);
  assert.equal(a.fit_work.active_coefficients, 10);
  assert.equal(a.news_result.articles.length, 0);
  assert.throws(() => fit([early, early], options), /distinct UTC dates/);
  assert.throws(() => fit([early, { ...early, filename: 'copy_2025-01-08.json' }], options), /distinct UTC dates/);
  assert.throws(() => fit([early, tape('2025-01-08', -1)], options), /same venue role/);
});

test('incomplete horizons and malformed inputs cannot produce successful fits', () => {
  assert.throws(() => fit([tape('2025-01-08', 1, 39)]), /40 observed snapshots/);
  assert.throws(() => fit([tape('2025-01-08', 1, 100, 0.05)]), /Insufficient observed/);
  const input = tape('2025-01-08');
  const rows = JSON.parse(input.buffer);
  const noTime = rows.map(({ t, ...prices }) => prices);
  assert.throws(() => fit([{ ...input, buffer: JSON.stringify(noTime) }]), /observation time/);
  const badClock = rows.toReversed();
  assert.throws(() => fit([{ ...input, buffer: JSON.stringify(badClock) }]), /observation time/);
  assert.throws(() => fit([{ ...input, buffer: JSON.stringify(rows.map(({ t }) => ({ t }))) }]), /valid L2/);
});

test('sample cap preserves observed endpoints, elapsed time and a causal companion join', () => {
  const primary = tape('2025-01-08', 1, 5000, 0.5);
  const [session] = engine.parseDayFilesSync([primary]);
  assert.equal(session.n, 4096);
  assert.equal(session.observedSnapshots, 5000);
  assert.equal(session.tSec[0], 300);
  assert.equal(session.tSec.at(-1), 2799.5);
  const companion = { ...primary, filename: 'deribit_2025-01-08.json',
    buffer: JSON.stringify(JSON.parse(primary.buffer).slice(1000)) };
  const [paired] = engine.parseDayFilesSync([primary, companion]);
  for (let i = 0; paired.tSec[i] < 800; i++) assert.equal(paired.leadLagBp[i], 0);
});

test('retaining the prior reports a zero blend when a market tape contains no signal', () => {
  const input = tape('2025-01-08', 0);
  const neutral = JSON.parse(input.buffer).map(row => ({ ...row, bid_sz: 25_000, ask_sz: 25_000 }));
  const result = fit([{ ...input, buffer: JSON.stringify(neutral) }]);
  assert.equal(result.fit_work.outcome, 'Prior retained');
  assert.equal(result.training_metrics.retention_alpha, 0);
  assert.equal(result.training_metrics.val_improvement_btc, 0);
});

test('target simulation cannot book a future quote before its timestamp', () => {
  const bundle = fit([tape('2025-01-08')]).model_bundle;
  const target = tape('2025-01-09', 1, 120);
  const perturbed = JSON.parse(target.buffer);
  for (const row of perturbed.slice(80)) {
    row.bid += 1500;
    row.ask += 1500;
  }
  const predict = input => engine.runFinetunedPredictionSync({ model_bundle: bundle, eval_file_payload: input });
  const first = predict(target);
  const changed = predict({ ...target, buffer: JSON.stringify(perturbed) });
  assert.equal(first.evaluation_relation, 'later');
  assert.equal(predict(tape('2025-01-07')).evaluation_relation, 'earlier');
  assert.equal(predict(tape('2025-01-08')).evaluation_relation, 'overlap');
  for (const field of ['finetuned_base_cum_btc', 'finetuned_higher_fees_cum_btc',
      'finetuned_delay_50ms_cum_btc', 'finetuned_combined_cum_btc', 'finetuned_pos_usd']) {
    assert.deepEqual(first.equity_curve[field].slice(0, 80), changed.equity_curve[field].slice(0, 80));
  }
  assert.equal(first.equity_curve.finetuned_pos_usd.at(-1), 0);
});


test('automatic prior selection replays compatible families on one chronological window', () => {
  const days = [tape('2025-01-08'), tape('2025-01-09', -1)];
  for (const mode of ['1_single_day', '2_multi_day', '3_single_day_news', '4_multi_day_news']) {
    const multi = mode.includes('multi'), news = mode.endsWith('_news');
    const cohort = multi ? [...days].reverse() : days.slice(0,1);
    const automatic = fit(cohort, {mode, base_model_id: 'auto'});
    const receipt = automatic.model_bundle.prior_selection;
    assert.deepEqual(receipt, automatic.prior_selection);
    assert.equal(receipt.ranked.length, news ? 5 : 7);
    assert.equal(receipt.excluded.length, news ? 2 : 0);
    assert.equal(receipt.day_utc, multi ? '2025-01-09' : '2025-01-08');
    assert.equal(receipt.start_row, multi ? 0 : 192);
    assert.equal(receipt.end_row, 240);
    for (const row of receipt.ranked) {
      const manual = fit(cohort, {mode, base_model_id: row.id});
      assert.equal(row.score, manual.training_metrics.pretrained_val_btc);
      if (row.id === receipt.winner) assert.equal(automatic.model_bundle.weights_sha256, manual.model_bundle.weights_sha256);
    }
    assert.equal(receipt.ranked[0].id, automatic.base_model_id);
    assert.equal(automatic.base_model_id, receipt.winner);
  }
  const tied = globalThis.OlivieOptimizer.rankLabPriors([{id:'z',score:0},{id:'a',score:0},{id:'b',score:-1}]);
  assert.deepEqual(tied.map(r => [r.id,r.rank]), [['a',1],['z',1],['b',3]]);
  assert.throws(() => globalThis.OlivieOptimizer.rankLabPriors([{id:'a',score:NaN}]));
});

test('target replay records both curves for every scenario and pins the closing fill', () => {
  const {model_bundle} = fit([tape('2025-01-08')], {base_model_id:'auto'});
  const result = engine.runFinetunedPredictionSync({
    model_bundle, eval_file_payload: tape('2025-01-09'), mode: '1_single_day',
  });
  for (const side of ['pretrained','finetuned']) {
    for (const scenario of ['base','higher_fees','delay_50ms','combined','sum4']) {
      const curve = result.equity_curve[side + '_' + (scenario === 'sum4' ? '' : scenario + '_') + 'cum_btc'];
      assert.equal(curve.length, result.equity_curve.timestamps_utc.length);
      assert.equal(curve.at(-1), result[side + '_scenarios'][scenario]);
    }
  }
  assert.equal(result.evaluation_relation,'later');
  assert.equal(model_bundle.prior_selection.day_utc, '2025-01-08');
});

test('article provenance separates archival examples, supplied UTC times and inferred availability', () => {
  const day = '2024-09-17';
  const article = (title, times) => ({title, url:'https://example.com/news', day_utc:day, ...times});
  const items = [
    article('Supplied', {published_utc:day+'T12:00:00Z',receipt_utc:day+'T12:00:04Z'}),
    article('Estimated', {published_utc:day+'T13:00:00Z'}),
    article('Adjusted', {published_utc:day+'T14:00:00Z',receipt_utc:day+'T13:00:00Z'}),
  ];
  const result = engine.extractAndEncodeNewsSync({mode:'3_single_day_news',days_meta:[{day_utc:day}],
    custom_news_text:JSON.stringify(items)});
  const custom = result.articles.filter(a => a.source_origin === 'custom_user_input');
  assert.deepEqual(custom.map(a => a.timing_basis), ['supplied','estimated','adjusted']);
  assert.equal(custom[2].receipt_utc,custom[2].published_utc);
  assert.ok(result.articles.some(a => a.timing_basis === 'illustrative' && a.source_origin === 'curated_historical_archive'));
});
