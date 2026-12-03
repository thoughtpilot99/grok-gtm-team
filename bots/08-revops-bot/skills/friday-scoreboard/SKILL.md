---
name: friday-scoreboard
description: Score every bot for the week. Items produced, approved, skipped, replies, meetings, pipeline created (from the CRM) and estimated cost, then recommend keep, fix or cut per bot. Use Fridays at 16:00, or when the human asks "how is the team doing", "is this worth it", "scoreboard". Reports only numbers it can read from a source; everything else is "unknown".
---

# Friday scoreboard

Each bot costs usage and the human's attention. Once a week, this skill asks of each one: did the human want what it made, and did any of it turn into a conversation? The answer is one table and one verdict per bot. Every number can be traced. What cannot be traced is `unknown`.

Connectors: Google Sheets (GTM Board, all tabs), HubSpot or Attio (read deals and meetings), Instantly (analytics read, replies), Google Calendar (meetings held, optional).

If a connector is missing:
- No Sheets: `FAILED: GTM Board not readable`. Stop. The board is the main source.
- No CRM: pipeline and meetings `unknown (CRM not connected)`.
- No Instantly: count replies from the Replies tab only, and note `replies from board only`.

## Step 1. Fix the window

This week: Monday 00:00 to Friday 16:00 local. Also open last week's Scoreboard rows, so each bot can be compared with itself.

## Step 2. Count the work

For each bot, using the `bot` column on every tab:

| Column | What to count | Source |
|---|---|---|
| produced | rows the bot wrote this week | GTM Board |
| approved | its rows now `approved`, `edited` or `sent_by_human` | GTM Board |
| skipped | its rows now `skipped` | GTM Board |
| replies | replies traced back to its work (see step 3) | GTM Board, Instantly |
| meetings | meetings booked from those replies | CRM or Calendar |
| pipeline | deal amounts created this week on accounts the bot touched first | CRM |
| est_cost | runs this week times the per-run cost in the Playbook | Playbook; `unknown` if not set |

Approval rate is approved divided by approved plus skipped. Under 5 decisions, write `unknown`. A handful of decisions does not tell you much.

## Step 3. Trace results back

A reply comes at the end of a chain of ids: a signal (SIG-), an account and contact (ACC-, CON-), a draft (DRF-), then the reply (REP-). Follow the ids back and credit every bot in the chain. Do not divide a meeting or a deal into shares. Show the full number on each bot's row with the mark `shared credit`.

GTM Chief, Ads Bot and RevOps Bot do not start chains. Score them on their own job:

| Bot | What counts |
|---|---|
| GTM Chief | briefs posted on time, items approved through the brief, failures reported |
| Ads Bot | proposals made and approved; waste counts only once a human confirms the change |
| RevOps Bot | touches logged, proposals approved, alerts raised |

## Step 4. Give a verdict

The default lines below can be changed in the Playbook.

| Verdict | When |
|---|---|
| keep | approval rate 50 percent or more, produced at least half its budget, no repeated failures |
| fix | approval rate under 50 percent, or 2 or more failed runs, or many edits of the same kind |
| cut | under 20 percent approved two weeks running, or nothing produced two weeks running, or zero meetings in 4 weeks while cost is above what the human said a meeting is worth |
| too early | fewer than 5 decisions this week |

A fix or cut needs two things: the reason in one line, and one change the human can make. Good changes are specific: a Playbook edit, a lower budget, a signal type dropped. Look at the skip reasons and edits on the board to find it. If most skips share one reason, that reason is the fix.

## Step 5. Output

Write one row per bot to the Scoreboard tab: week, bot, produced, approved, skipped, replies, meetings, pipeline, est_cost, verdict. Use the id `SCO-<date>-<nn>` and keep the board filter or CRM report link in the message as the source.

Post in the Revenue room and hand to GTM Chief:

```
SCOREBOARD, week of <date>
Sources: GTM Board (<link>), HubSpot deals report (<link>), Instantly (<range>)

| Bot | Produced | Approved | Skipped | Replies | Meetings | Pipeline | Est. cost | Verdict |
|---|---|---|---|---|---|---|---|---|
| Signal Bot | 61 | 22 | 30 | 4* | 1* | unknown | unknown | fix |
| Outbound Bot | ... |
| Ads Bot | 7 | 3 | 4 | n/a | n/a | n/a | ... | keep |
* shared credit

Why:
- Signal Bot, fix: 30 skipped, 18 of them "too small". Change: raise size floor (proposed to Chief).
- ...

Unknown and why: pipeline (no amounts on 3 new deals), est. cost (no per-run cost in Playbook)
Failures this week: List Bot failed 2 runs (Tuesday, Wednesday)
```

Numbers are format only. Use counts from the sources.

End with a three-line summary: which bots are keep, which are fix, which are cut. GTM Chief relays it to the Demand room. Then `HANDOFF to GTM Chief: scoreboard for week of <date> (ids SCO-...)`. The Chief reads it on Monday at 7:30.

## Rules

- Replies, meetings and pipeline are counted or `unknown`. Never estimated.
- A deal with no amount makes pipeline `unknown` for that deal. Never fill an amount.
- Est. cost is the only estimate, only from a per-run cost the human set, and always labelled `est.`.
- Compare each bot with its own past weeks and its budget. No outside benchmarks.
- The Corrections log in the Playbook beats this file.
