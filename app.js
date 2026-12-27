"use strict";
const $ = id => document.getElementById(id);
let rng, results, streak, score, round, roundStart, timer, deadline, playing = false;
const board = () => JSON.parse(localStorage.getItem("skyScoutBoard") || "[]");
function renderBoard() {
  const b = board();
  $("board").innerHTML = b.length ? b.map(e => `<li><b>${e.score}</b> — ${e.grade} · ${e.profile}</li>`).join("") : "<li>No runs yet — be first.</li>";
}
function nextRound() {
  const difficulty = results.length < 6 ? 1 : results.length < 14 ? 2 : 3;
  round = SkyScout.generateRound(rng, difficulty);
  roundStart = performance.now();
  $("round").textContent = results.length + 1;
  $("prompt").textContent = round.prompt;
  const box = $("options"); box.className = "options" + (round.type === "peek" ? " peek" : "");
  box.innerHTML = "";
  round.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = round.type === "peek" ? (opt === round.answer ? "◎ PEEK" : "·") : `${i + 1}. ${opt}`;
    if (round.type === "peek" && opt === round.answer) btn.classList.add("lit");
    btn.onclick = () => answer(opt);
    box.appendChild(btn);
  });
}
function answer(choice) {
  if (!playing) return;
  const reactionMs = Math.round(performance.now() - roundStart);
  const r = SkyScout.scoreAnswer(round, choice, reactionMs, streak);
  streak = r.streak; score += r.points;
  results.push({ correct: r.correct, points: r.points, reactionMs, tendency: round.tendency });
  $("score").textContent = score; $("streak").textContent = streak;
  $("feedback").textContent = r.correct ? `✅ +${r.points} (${reactionMs}ms)` : `❌ Correct was: ${round.answer}`;
  nextRound();
}
function finish() {
  playing = false; clearInterval(timer);
  const s = SkyScout.summarize(results);
  $("prompt").innerHTML = `📋 Scout report — Grade <b>${s.grade}</b> · Score <b>${s.score}</b><br>` +
    `Accuracy ${s.accuracy}% (${s.correct}/${s.total}) · Avg reaction ${s.avgReactionMs}ms<br><b>${s.profile}</b>`;
  $("options").innerHTML = ""; $("feedback").textContent = "Screenshot your report card — then run it back.";
  localStorage.setItem("skyScoutBoard", JSON.stringify(SkyScout.addToLeaderboard(board(), { score: s.score, grade: s.grade, profile: s.profile })));
  renderBoard();
}
$("start").onclick = () => {
  rng = SkyScout.createRng(Date.now() % 2147483647);
  results = []; streak = 0; score = 0; playing = true;
  $("score").textContent = 0; $("streak").textContent = 0; $("feedback").textContent = "";
  deadline = Date.now() + 60000;
  clearInterval(timer);
  timer = setInterval(() => {
    const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    $("time").textContent = left;
    if (left <= 0) finish();
  }, 200);
  nextRound();
};
$("reset").onclick = () => location.reload();
document.addEventListener("keydown", e => {
  if (!playing || !/^[1-9]$/.test(e.key)) return;
  const idx = Number(e.key) - 1;
  if (round.options[idx] !== undefined) answer(round.options[idx]);
});
renderBoard();
