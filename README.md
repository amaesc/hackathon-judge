# Hackathon Judge v6

Mobile-first hackathon judging web app with **manual winners**, **per-team timers**, **live judge progress dashboard**, **edit/delete submissions**, **cross-hackathon dashboard**, **Excel export**, **panels**, **multi-hackathon** rubric scoring.

## What's new in v6

- **Manual winner selection** — admin can pick the winner of each phase regardless of score, with configurable 1st / 2nd / 3rd / Nth places. Manual picks override the automatic top-of-leaderboard winner.
- **Per-team timer** — admin starts a countdown for any team in any phase (default 5 min, custom 1–60+). Judges see the live ticking countdown both on the team list AND inside the scoring form.
- **Live judge progress dashboard** — judges see a real-time view of every team they can evaluate, with full per-criterion transparency: every co-judge's submitted scores, level picks, and totals visible side-by-side.
- **Edit / delete submissions** — judges can re-score (overwrite) any submission, or delete it entirely with a confirmation dialog.

## Inherited from v5

- Always-self-paced phases (no "live" mode coordination)
- Cross-hackathon Dashboard tab (multiple events at once)
- Excel export per hackathon (`.xlsx` with Summary + Raw Scores sheets)
- Panels (judge groups bound to teams) with union semantics + individual assignments
- Multi-hackathon, rubric templates, EN/ES + Light/Dark/Auto theme
- SSE real-time admin updates

## Stack

Node.js 22+ · Express · SQLite (built-in `node:sqlite`) · ExcelJS · vanilla HTML/CSS/JS · port 3001.

## Run

```bash
npm install
npm start
```

Open <http://localhost:3001>. Admin: `admin` / `admin123` — change immediately.

## Pick winners

Race tab → scroll past the swim lanes → **Pick winners · Timer** section. For each phase:
1. Set "How many places?" (default 3, max 10)
2. Pick a team for each place from the dropdown (or leave as "no winner")
3. Tap **Save winners**

Picks override the automatic top-scorer winner in the Race lanes (medals 🥇🥈🥉 or `#N` badges appear).

## Start a team timer

Race tab → **Pick winners · Timer** section → for any team in any phase:
1. Type minutes (default 5)
2. Tap **Start timer**

Judges who can evaluate that team will see the countdown live. Admin can stop it early with the red **Stop** button.

## Live progress (judge side)

Inside the team list, tap **📊 Live progress** at the top right. See for each team:
- Your score vs the running average across submitted judges
- Each co-judge's status (submitted total or "Pending")
- Optional **Show breakdown** to drill into per-criterion comparison: which level each judge picked, their exact score per criterion, side by side

## Delete a submission

Open any already-scored team. The scoring form shows two buttons at the bottom: **Update scores** and **🗑 Delete submission**. Delete asks for confirmation, then removes the submission entirely (the team goes back to "Not scored").

## Data model additions

```
phase_winners(phase_id, place, team_id) PRIMARY KEY (phase_id, place)
timers(phase_id, team_id, hackathon_id, duration_seconds, started_at) PRIMARY KEY (phase_id, team_id)
```

Both cascade on phase / team delete. Existing v5 databases auto-migrate (new tables created on startup).

## Reset

```bash
rm data/app.db*
npm start
```

## License

MIT.
