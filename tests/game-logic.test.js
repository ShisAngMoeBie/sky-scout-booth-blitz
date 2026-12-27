const test = require("node:test");
const assert = require("node:assert/strict");
const G = require("../game-logic.js");

test("seeded RNG is deterministic", () => {
  const a = G.createRng(42), b = G.createRng(42);
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
});
test("every generated round has its answer among options", () => {
  const rng = G.createRng(7);
  for (let i = 0; i < 300; i++) {
    const r = G.generateRound(rng, 1 + (i % 3));
    assert.ok(r.options.includes(r.answer), r.type);
    assert.ok(r.windowMs >= 1800);
  }
});
test("all three round types appear", () => {
  const rng = G.createRng(99); const seen = new Set();
  for (let i = 0; i < 200; i++) seen.add(G.generateRound(rng, 2).type);
  assert.deepEqual([...seen].sort(), ["draft", "peek", "utility"]);
});
test("correct fast answer scores more than slow; wrong scores 0 and resets streak", () => {
  const r = { type: "utility", answer: "Harbor B", windowMs: 3000 };
  assert.ok(G.scoreAnswer(r, "Harbor B", 300, 0).points > G.scoreAnswer(r, "Harbor B", 2900, 0).points);
  assert.deepEqual(G.scoreAnswer(r, "Depot C", 300, 4), { correct: false, points: 0, streak: 0 });
  assert.equal(G.scoreAnswer(r, "Harbor B", 300, 2).streak, 3);
});
test("summarize grades, accuracy, profile", () => {
  const s = G.summarize([
    { correct: true, points: 150, reactionMs: 800, tendency: "aggressive" },
    { correct: true, points: 140, reactionMs: 900, tendency: "aggressive" },
    { correct: false, points: 0, reactionMs: 2000, tendency: "patient" },
  ]);
  assert.equal(s.accuracy, 67); assert.equal(s.score, 290); assert.equal(s.tendency, "aggressive");
  assert.match(s.profile, /Entry Scout/);
  assert.equal(G.summarize([]).grade, "D");
});
test("leaderboard sorted and capped at 5", () => {
  let b = [];
  for (const score of [10, 90, 50, 70, 30, 99, 1]) b = G.addToLeaderboard(b, { name: "x", score });
  assert.deepEqual(b.map(e => e.score), [99, 90, 70, 50, 30]);
});
test("draft counter map is a complete cycle", () => {
  for (const p of G.PICKS) assert.ok(G.PICKS.includes(G.COUNTER[p]) && G.COUNTER[p] !== p);
});
