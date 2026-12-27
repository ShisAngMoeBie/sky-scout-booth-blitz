# Sky Scout: Booth Blitz

60-second event mini-game for **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3 (Event Mini Game)**.
Official rules: https://cloud9.devpost.com/rules · Deadline: **2027-01-12 11:00 PT = 2027-01-13 02:00 WIB (Wednesday)**

Booth visitors rotate through three scouting drills — operator-peek reaction, utility placement from info clues, and draft counter-picks — then receive a **scout report card** (grade S–D, accuracy, avg reaction, tendency profile: Entry Scout / Utility Anchor / Draft Brain). Local leaderboard persists on the booth device.

Original names/artwork only. No Riot Games or Cloud9 assets, trademarks, or recreated content (per rules §4 Third Party Integrations).

## Run (judge-accessible, zero install)
- Open `index.html` in any modern browser, **or**
- `python3 -m http.server 8000` then visit http://localhost:8000
- Keyboard 1–9 or touch/click. Works offline. No account, no API key, no GRID data (optional for Cat 3).

## Test
```bash
node --test tests/game-logic.test.js   # 7/7 passing at build time
```
Pure logic lives in `game-logic.js` (browser + Node UMD, zero dependencies); `app.js` is DOM wiring only.

## JetBrains workflow
See `JETBRAINS_EVIDENCE_PLAN.md` — open this folder in **WebStorm** (or IntelliJ IDEA Ultimate), run the Node test configuration, use Junie/Air for one documented improvement, commit the regenerated `.idea/` (+ `.junie/` if used) as supporting evidence per rules §4. Do not claim JetBrains use in the submission until those steps are actually done and screenshotted.

## Files
`index.html` · `styles.css` · `app.js` · `game-logic.js` · `tests/` · `SUBMISSION_PACKET.md` · `VIDEO_SCRIPT_CAPTIONS.md` · `AI_SHOWCASE.md` · `LICENSE` (MIT)
