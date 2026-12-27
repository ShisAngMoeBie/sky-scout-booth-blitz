/* Sky Scout: Booth Blitz — pure game logic (browser + Node, no dependencies).
   Original game: no Riot/Cloud9 assets, names, or artwork. */
(function (global) {
  "use strict";
  const ZONES = ["Skyline A", "Harbor B", "Depot C"];
  const PICKS = ["Duelist", "Sentinel", "Controller", "Initiator"];
  const COUNTER = { Duelist: "Sentinel", Sentinel: "Initiator", Controller: "Duelist", Initiator: "Controller" };
  const CLUES = [
    { text: "Footsteps + smoke fading at Skyline A — where do you place utility?", zone: "Skyline A" },
    { text: "Operator glint spotted Harbor B — where do you place utility?", zone: "Harbor B" },
    { text: "Utility sounds stacking at Depot C — where do you place utility?", zone: "Depot C" },
    { text: "Quiet map, one late peek Skyline A — where do you place utility?", zone: "Skyline A" },
    { text: "Fast rotate heard toward Harbor B — where do you place utility?", zone: "Harbor B" },
    { text: "Save round, rifles grouped Depot C — where do you place utility?", zone: "Depot C" },
  ];
  function createRng(seed) {
    let s = (seed >>> 0) || 1;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
  function shuffle(rng, arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // difficulty 1..3 shrinks the reaction window
  function generateRound(rng, difficulty) {
    const d = Math.min(3, Math.max(1, difficulty | 0 || 1));
    const type = pick(rng, ["peek", "utility", "draft"]);
    const windowMs = [3000, 2400, 1800][d - 1];
    if (type === "peek") {
      const target = Math.floor(rng() * 9);
      return { type, prompt: "Operator peek! Tap the lit window — fast, but don't spray decoys.", options: Array.from({length:9},(_,i)=>String(i)), answer: String(target), windowMs, tendency: "aggressive" };
    }
    if (type === "utility") {
      const clue = pick(rng, CLUES);
      return { type, prompt: clue.text, options: shuffle(rng, ZONES), answer: clue.zone, windowMs: windowMs + 1200, tendency: "patient" };
    }
    const enemy = pick(rng, PICKS);
    return { type, prompt: `Enemy locks ${enemy}. Pick the counter for your draft.`, options: shuffle(rng, PICKS), answer: COUNTER[enemy], windowMs: windowMs + 1200, tendency: "strategic" };
  }
  function scoreAnswer(round, choice, reactionMs, streak) {
    const correct = choice === round.answer;
    if (!correct) return { correct: false, points: 0, streak: 0 };
    const speed = Math.max(0, Math.round(50 * (1 - Math.min(reactionMs, round.windowMs) / round.windowMs)));
    const streakBonus = Math.min(50, (streak || 0) * 10);
    return { correct: true, points: 100 + speed + streakBonus, streak: (streak || 0) + 1 };
  }
  function summarize(results) {
    const total = results.length;
    const correct = results.filter(r => r.correct).length;
    const accuracy = total ? Math.round(100 * correct / total) : 0;
    const avgReactionMs = total ? Math.round(results.reduce((a, r) => a + r.reactionMs, 0) / total) : 0;
    const score = results.reduce((a, r) => a + r.points, 0);
    const counts = {};
    results.filter(r => r.correct).forEach(r => { counts[r.tendency] = (counts[r.tendency] || 0) + 1; });
    const tendency = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "balanced";
    const grade = accuracy >= 90 && avgReactionMs <= 1200 ? "S" : accuracy >= 75 ? "A" : accuracy >= 55 ? "B" : accuracy >= 35 ? "C" : "D";
    const profile = { aggressive: "Entry Scout — first contact, fast trades", patient: "Utility Anchor — info first, perfect placement", strategic: "Draft Brain — counters before contact", balanced: "All-Rounder — no clear lean yet" }[tendency];
    return { total, correct, accuracy, avgReactionMs, score, grade, tendency, profile };
  }
  function addToLeaderboard(board, entry, cap) {
    return board.concat([entry]).sort((a, b) => b.score - a.score).slice(0, cap || 5);
  }
  const api = { ZONES, PICKS, COUNTER, createRng, generateRound, scoreAnswer, summarize, addToLeaderboard };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.SkyScout = api;
})(typeof window !== "undefined" ? window : globalThis);
