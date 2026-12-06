import {conditions, generate, policies, regimes, simulate} from "./market.mjs";

const get = (id) => document.getElementById(id);
let run;
const decimal = (value) => value.toFixed(3);
const seriesNames = {price: "Market price", equity: "Net equity", positions: "Position"};
const local = (text, args = []) => window.OlivieI18n?.t(text, args) ?? text.replace(/\{(\d+)\}/g, (_, i) => args[i]);
for (const [id, name] of Object.entries(regimes)) get("regime").add(new Option(name, id));
for (const [id, [name]] of Object.entries(policies)) get("policy").add(new Option(name, id));

function plot() {
  if (!run) return;
  const kind = get("series").value;
  const values = kind === "price" ? run.prices : run.accounts[0].result[kind];
  const canvas = get("chart");
  const width = Math.max(1, canvas.clientWidth), height = Math.max(1, canvas.clientHeight);
  const density = window.devicePixelRatio || 1;
  canvas.width = width * density;
  canvas.height = height * density;
  const ctx = canvas.getContext("2d");
  ctx.scale(density, density);
  const left = 52, right = width - 12, top = 10, bottom = height - 15;
  const lo = Math.min(...values), hi = Math.max(...values), pad = (hi - lo) * 0.08 || 1;
  const low = lo - pad, high = hi + pad;
  const y = (value) => bottom - (bottom - top) * (value - low) / (high - low);
  const x = (tick) => left + (right - left) * tick / (values.length - 1);
  ctx.font = "12px system-ui";
  ctx.textAlign = "right";
  for (let i = 0; i < 5; i++) {
    const v = low + i * (high - low) / 4;
    ctx.fillStyle = "#4f625c";
    ctx.fillText(local(v.toFixed(2)), left - 9, y(v) + 4);
    ctx.strokeStyle = "#dfe7e1";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(left, y(v)); ctx.lineTo(right, y(v)); ctx.stroke();
  }
  ctx.strokeStyle = "#096848";
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(x(i), y(v));
    else {
      if (kind === "positions") ctx.lineTo(x(i), y(values[i - 1]));
      ctx.lineTo(x(i), y(v));
    }
  });
  ctx.stroke();
  const text = local("{0} ranges from {1} to {2}.", [seriesNames[kind], lo.toFixed(2), hi.toFixed(2)]);
  canvas.setAttribute("aria-label", text + " " + local("The run CSV contains every plotted value."));
  get("chart-summary").textContent = text;
}

function refresh() {
  const seed = get("seed").valueAsNumber, regime = get("regime").value, policy = get("policy").value;
  const prices = generate(regime, seed);
  const accounts = conditions.map(({title, fee, lag}) => {
    const feeBp = fee * get("fee").valueAsNumber, delay = lag + get("lag").valueAsNumber;
    return {title, feeBp, delay, result: simulate(prices, policy, feeBp, delay)};
  });
  run = {prices, accounts, seed, regime, policy};
  const body = get("accounts");
  body.replaceChildren();
  for (const {title, feeBp, delay, result: r} of accounts) {
    const row = body.insertRow();
    const name = document.createElement("th");
    name.scope = "row"; name.textContent = title; row.append(name);
    for (const n of [decimal(r.net), decimal(r.gross), decimal(r.fees), r.fills, feeBp.toFixed(1), delay, decimal(r.drawdown)]) {
      row.insertCell().textContent = n;
    }
  }
  get("status").textContent = regimes[regime] + " · " + policies[policy][0] + " · Seed " + seed;
  get("method-note").textContent = policies[policy][1];
  plot();
}

get("settings").addEventListener("submit", (event) => { event.preventDefault(); refresh(); });
get("series").addEventListener("change", plot);
document.addEventListener("olivie:localechange", plot);
document.addEventListener("olivie:localeready", plot);
new ResizeObserver(plot).observe(get("chart"));
get("download").addEventListener("click", () => {
  const fields = ["tick", "price", ...run.accounts.flatMap(a => [a.title + " position", a.title + " net equity"])];
  const rows = run.prices.map((price, t) => [t, price, ...run.accounts.flatMap(a => [a.result.positions[t], a.result.equity[t]])]);
  const url = URL.createObjectURL(new Blob([[fields, ...rows].map(row => row.join(",")).join("\n") + "\n"], {type: "text/csv"}));
  const link = document.createElement("a");
  link.href = url; link.download = "olivie-" + run.regime + "-" + run.policy + "-" + run.seed + ".csv";
  link.click(); setTimeout(() => URL.revokeObjectURL(url), 10000);
});
refresh();
