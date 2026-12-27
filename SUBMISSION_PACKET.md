# Submission packet — Cloud9 x JetBrains (Category 3)

Official: https://cloud9.devpost.com/rules · Join: https://cloud9.devpost.com
Period: 2026-11-17 11:00 PT → **2027-01-12 11:00 PT = Wed 2027-01-13 02:00 WIB**
Judging 2027-01-27→02-03 PT · Winners ~2027-02-08 PT
Prizes: Cat 1/2/3 Best $6,000 + Runner-up $2,000 each (= $24k) + Bonus AI Workflow $1,000 = **$25k cash** (+ gift card / All Products Pack / GDC ticket+trip for category bests; GDC forfeitable if cannot attend/visa — cash unaffected per §8.4)
Eligibility: age of majority; Indonesia not in excluded list (Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea, OFAC). No purchase necessary.

## Project
**Sky Scout: Booth Blitz** — Category 3 Event Mini Game (booth-playable, 60s runs, scout report card).
Why Cat 3 over 1/2: no GRID data dependency, no pro-team data access needed, fully original IP, demoable end-to-end in <2 min, booth fit is literal. Scouting drills borrow the *theme* of Cat 1/2 without Riot IP.

## Devpost fields (paste-ready, fill brackets after evidence steps)
- **Project name:** Sky Scout: Booth Blitz
- **Tagline:** 60 seconds at the booth: spot the peek, place the utility, counter the draft — leave with a scout report card.
- **Category:** Category 3 (Event Mini Game)
- **What it does:** Rotating reaction/utility/draft drills with streak+speed scoring, difficulty ramp, tendency profile (Entry Scout / Utility Anchor / Draft Brain), on-device leaderboard. Keyboard 1–9 + touch, offline, zero install.
- **How we built it:** Vanilla JS/CSS, pure logic module (`game-logic.js`) separated from DOM (`app.js`) so every rule is unit-testable. Opened, run, debugged and tested in [JetBrains WebStorm VERSION]; [Junie task summary]. 7 Node tests cover RNG determinism, round validity, scoring, grading, leaderboard.
- **Methodology write-up:** Booth games fail when queues stall — so one run is capped at 60s with instant restart and a screenshot-worthy report card. Three drill types mirror real scouting signals (reaction discipline, info→utility, draft counters) without using any game IP or pro data. Tendency profiling turns a score into a story visitors share, which is the booth's real conversion.
- **Challenges:** Making drills readable at booth distance (big type/buttons), fair scoring across drill types (speed bonus normalized by window), deterministic tests for random rounds (seeded RNG).
- **Accomplishments:** Complete loop attract→play→report→leaderboard; 7/7 tests; responsive desktop/phone; reduced-motion support.
- **What's next:** GRID-data drill pack, 2-player versus booth mode, QR report-card share.
- **Built with:** JavaScript, HTML, CSS, Node test runner, [JetBrains WebStorm], [Junie]
- **Repo URL:** [public GitHub URL — MIT LICENSE in About]
- **Demo URL:** [GitHub Pages / doorway URL after publish] (or repo + run instructions)
- **Video URL:** [public YouTube, <3 min, captions-only — see VIDEO_SCRIPT_CAPTIONS.md]
- **Bonus AI story URL:** [repo]/blob/main/AI_SHOWCASE.md (after filling honestly)

## Required checklist (§4)
- [ ] Join Hackathon on Devpost @shisiestaangursta (live browser — see blocker below)
- [ ] JetBrains evidence complete (JETBRAINS_EVIDENCE_PLAN.md)
- [ ] Public repo GitHub/GitLab/Bitbucket + open-source license detectable + all source/instructions + `.idea` committed
- [ ] Text description demonstrating JetBrains tool use
- [ ] Working demo link (website) or judge-accessible build
- [ ] Public YouTube video <3 min showing functioning project
- [ ] Methodology write-up (above)
- [ ] Bonus: AI_SHOWCASE.md direct URL
- [ ] Free judge access until judging ends (2027-02-03 PT)

## BLOCKER — live browser needed (parent to delegate)
Subagent cannot operate live browser. Exact steps for browser agent / user:
1. Open https://cloud9.devpost.com → **Join Hackathon** → sign in with existing Devpost **@shisiestaangursta** (do NOT create new account; do NOT log out after).
2. Confirm joined state + capture any All Products Pack / AI Ultimate code delivery instructions (codes are secrets — store in Secure Vault, never in repo/chat; report only "received/not received").
3. Create draft submission, select Category 3, paste fields above, save draft (do not final-submit until repo+video+JetBrains evidence done).
4. Report: joined Y/N, codes received Y/N, draft URL, any eligibility/identity prompt shown verbatim.

## Update 2026-12-27
- Tests 7/7 PASS (node --test)
- Captions demo video local: sky-scout-demo-captions.mp4 (48s, 486KB, burned-in captions, no voice) — needs public YouTube upload by parent/user
- Public GitHub repo: NOT created — connector cannot create repos (403 app limit per github-ops skill); parent browser must create empty public repo `sky-scout-booth-blitz` at github.com/new then push via connector. Search confirmed no existing sky repo.
- JetBrains codes: skipped per instruction, no claim made.
