#!/usr/bin/env node
// Chillvalry AI trainer.
//
// Teaches the computer opponent to play more like a strong human player, then writes
// what it learned back into index.html (between the /*@@AIW@@*/ markers).
//
//   node tools/train-ai.js            train for about 3 minutes and save
//   node tools/train-ai.js 600        train for about 10 minutes
//   node tools/train-ai.js 120 --dry  train but don't change index.html
//
// What it does:
//  1. Hero values: plays thousands of battles between computer teams and measures how much
//     each hero actually helps its team win. Strong heroes get a bonus, weak ones a penalty,
//     so the shop buys what really works instead of just big stats.
//  2. Shopping habits: tries small changes to how the shop brain behaves (how much it values
//     rank, stats, levels, combos and pairs, when it rolls, when it sells) and keeps a change
//     only if the new version beats the current champion over hundreds of games.
//  3. Repeats both steps while time allows, then saves the champion.

const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'index.html');
const secs = +(process.argv.find(a => /^\d+$/.test(a)) || 180), DRY = process.argv.includes('--dry');

const html = fs.readFileSync(FILE, 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const src = scripts[scripts.length - 1][1];
global.window = { __T: 1 };
eval(src);
const A = window.__SAA;
const { D, aiBuild, aiTeamOld, battle } = A;
const AIW = A.AIW, HV = A.HV;

const KEYS = { tier: [0, 10], stat: [0.2, 2], lvl: [0, 12], syn: [0, 3], hv: [0, 4], merge: [0, 12], rollAt: [2, 8], rolls: [0, 8], sellGap: [0, 12], item: [0, 1] };
const INT = new Set(['rollAt', 'rolls']);
const clamp = (k, v) => { const [a, b] = KEYS[k]; v = Math.min(b, Math.max(a, v)); return INT.has(k) ? Math.round(v) : Math.round(v * 100) / 100 };
const ROUNDS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
const heroes = D.map((d, i) => i).filter(i => i < 60 && D[i].t > 0);

function heroValues(W, N) {
  const st = {};
  for (let k = 0; k < N; k++) {
    const r = ROUNDS[k % ROUNDS.length], a = aiBuild(r, W, { eps: .25 }), b = aiBuild(r, W, { eps: .25 });
    let res; try { res = battle(a, b, {}).result } catch (e) { continue }
    const sc = res === 'win' ? 1 : res === 'draw' ? .5 : 0;
    for (const [T, s] of [[a, sc], [b, 1 - sc]]) new Set(T.map(u => u.id)).forEach(id => { (st[id] = st[id] || [0, 0]); st[id][0] += s; st[id][1]++ });
  }
  const out = {};
  for (const id of heroes) {
    const v = st[id]; if (!v || v[1] < 40) { out[id] = HV[id] || 0; continue }
    const wr = (v[0] + 5) / (v[1] + 10);  // a little smoothing toward 50%
    out[id] = Math.round(Math.max(-4, Math.min(4, (wr - .5) * 20)) * 100) / 100;
  }
  return out;
}

// how often team builder W1 beats team builder W2 (same round, both sides played)
function duel(W1, W2, N) {
  let s = 0;
  for (let k = 0; k < N; k++) {
    const r = ROUNDS[k % ROUNDS.length];
    const a = aiBuild(r, W1), b = aiBuild(r, W2);
    let res; try { res = battle(k & 1 ? b : a, k & 1 ? a : b, {}).result } catch (e) { continue }
    const w = res === 'win' ? 1 : res === 'draw' ? .5 : 0;
    s += k & 1 ? 1 - w : w;
  }
  return s / N;
}
function vsOld(W, N) {
  let s = 0;
  for (let k = 0; k < N; k++) { const r = ROUNDS[k % ROUNDS.length]; const res = battle(aiBuild(r, W), aiTeamOld(r), {}).result; s += res === 'win' ? 1 : res === 'draw' ? .5 : 0 }
  return s / N;
}

const t0 = Date.now(), left = () => secs * 1000 - (Date.now() - t0);
let champ = Object.assign({}, AIW);
const log = m => console.log(`[${Math.round((Date.now() - t0) / 1000)}s] ${m}`);
log(`start: beats the old AI ${(vsOld(champ, 800) * 100).toFixed(1)}% of the time`);

let gen = 0, step = 0.35;
while (left() > 0) {
  // 1) refresh hero values with the current champion's shopping
  if (gen % 20 === 0) { const hv = heroValues(champ, 6000); Object.assign(HV, hv); log(`hero values updated (${Object.keys(hv).length} heroes)`) }
  gen++;
  // 2) mutate a few habits and keep the change only if it clearly wins
  const cand = Object.assign({}, champ);
  const ks = Object.keys(KEYS).sort(() => Math.random() - .5).slice(0, 1 + (Math.random() * 3 | 0));
  for (const k of ks) { const [a, b] = KEYS[k]; cand[k] = clamp(k, cand[k] + (Math.random() * 2 - 1) * step * (b - a)) }
  const wr = duel(cand, champ, 900);
  if (wr > .525) { champ = cand; log(`gen ${gen}: kept ${ks.join(', ')} (won ${(wr * 100).toFixed(1)}%)`) }
  if (gen % 25 === 0) step = Math.max(.08, step * .85);
}

Object.assign(AIW, champ);
log(`done: beats the old AI ${(vsOld(champ, 1200) * 100).toFixed(1)}% of the time`);
log('habits: ' + JSON.stringify(champ));
if (!DRY) {
  const block = `/*@@AIW@@*/const AIW=${JSON.stringify(champ)};const HV=${JSON.stringify(HV)};/*@@AIW-END@@*/`;
  const out = html.replace(/\/\*@@AIW@@\*\/[\s\S]*?\/\*@@AIW-END@@\*\//, block);
  if (out === html) { console.error('Could not find the /*@@AIW@@*/ markers in index.html'); process.exit(1) }
  fs.writeFileSync(FILE, out);
  log('saved into index.html');
}
