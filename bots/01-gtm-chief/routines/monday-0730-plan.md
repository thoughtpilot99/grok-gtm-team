# Monday 7:30 weekly plan

Schedule: **every Monday at 7:30 AM local**. Owning bot: GTM Chief.

Runs before the Monday morning brief. It reads last week's Scoreboard (RevOps Bot posts it Friday at 16:00) and picks this week's plays.

Paste the text below when you create the routine.

---

Every Monday at 7:30 AM local, plan the GTM week.

Budget: 1 plan, at most 3 plays, no more than the per-bot budgets below.

1. Read the Playbook at [YOUR PLAYBOOK URL], including the Corrections log.
2. Run the weekly review in `skills/playbook-keeper/SKILL.md` and post its proposals.
3. Read last week's rows on the Scoreboard tab of [YOUR GTM BOARD URL]. Note each bot's keep / fix / cut verdict. If the Scoreboard is empty or unreadable, say so and plan from the Playbook only.
4. Pick 2 or 3 plays from the table below. A play qualifies only if at least one of its trigger keys is in [YOUR TOP SIGNALS], a connected tool can find that key, and the play was not marked "cut" last week. Add at most one play the team has not run before, so you can tell what changed the results.
5. Set each bot's budget for the week, starting from the defaults. Lower it for any bot marked "fix" or "cut". Raise it only if the human approved more last week than the bot produced.
6. Post the plan in the format below in the Demand room, and the Sales and RevOps lines in the Revenue room.
7. Hand off: `HANDOFF to <Bot>: plan for week of <date> (plays ..., budget ...)` for each bot with work.

Wait for the human to reply "go" or edit lines. Until then bots run on last week's plan.

## GTM plays

A play is a repeatable answer to one kind of signal: who we look for, who on the team works it, and what the human signs off. Trigger keys match `src/catalog/signals.js`.

| # | Play | Trigger keys | Bots that run it | What the human approves |
|---|---|---|---|---|
| 1 | Answer the asker | `x-ask`, `x-switch`, `x-pain` | Signal, Outbound, Content | each public X reply and DM draft |
| 2 | Fresh budget | `funding`, `expansion` | Signal, List, Outbound, Ads | the contact list, the first email of each sequence, the Tier A audience file |
| 3 | First 90 days | `new-exec` | Signal, List, Outbound | a short first email to the new leader, sent after their second week |
| 4 | Familiar face | `job-change` | Signal, List, Outbound, Sales | one personal note per champion, written as a hello, not a pitch |
| 5 | Team build-out | `hiring-sales`, `hiring-function` | Signal, List, Outbound, Content | drafts to the hiring manager and their boss, plus any post on the hiring pain |
| 6 | Switch window | `tech-removal`, `competitor-complaint` | Signal, List, Outbound, Sales | drafts that name the switch without attacking the competitor, and any objection answers used |
| 7 | Something new shipped | `new-product`, `website-change`, `tech-adoption` | Signal, List, Outbound, Ads | drafts that tie the change to one pain, and any audience file |
| 8 | Same targets, fewer people | `layoffs` | Signal, List, Outbound | every draft line by line; tone must stay calm and never mention the cuts first |
| 9 | Meet in the room | `event` | Signal, List, Outbound, Content | meeting-ask drafts before the event and the follow-up drafts after it |
| 10 | Join the conversation | `li-ask`, `li-competitor-engager`, `li-engager` | Signal, List, Outbound, Content | LinkedIn notes that pick up the post or comment (never "I saw you liked"), and any post written on the topic they engaged with |

Notes on the plays:
- Play 1 always runs, because `hand-raiser-hunt` runs every weekday. Count it as a play only when it gets extra budget this week.
- Play 4 needs the "Champions and past customers" section of the Playbook. If it is empty, do not plan play 4. Ask for names instead.
- Play 10 needs a LinkedIn data tool and URLs in the Playbook's LinkedIn watchlist. If either is missing, do not plan it.
- Play 8 is sensitive. Plan it only if the human has approved it in the Playbook or the Corrections log.

## Default budgets (change them in the Playbook)

These are bot work budgets: how many runs each bot makes and how many items it may produce. When the weekly usage pool runs low, the last column says what to trim first.

| Bot | Schedule | Daily cap | Trim first when the pool is low |
|---|---|---|---|
| Signal Bot | 1 run per weekday | up to 15 signal rows | sweep rows; keep the hand-raiser hunt |
| List Bot | 1 run per weekday | up to 20 accounts, 40 contacts | Tier B contacts |
| Outbound Bot | 1 run per weekday | up to 10 drafts | drafts for Warm signals |
| Content Bot | 3 runs per week | 1 post draft plus 3 reply drafts per run | the whole run (pause first) |
| Ads Bot | 1 run per week | 1 report, 1 audience file | the whole run (pause first) |
| Sales Bot | every 2 hours on weekdays | every new reply, every booked call | never trimmed |
| RevOps Bot | 1 run per weekday plus Friday | hygiene report, scoreboard | the daily hygiene report; keep Friday |

## Output format

```
WEEK PLAN, week of <date>

Last week (from Scoreboard): keep Signal, Outbound. Fix Content. Ads unknown (no export).

Plays this week:
1. <Play name>. Signal: <signal>. Pain: <pain from Playbook>. Bots: ...
2. ...

Budgets:
- Signal Bot: 15 rows/day
- Outbound Bot: 10 drafts/day (was 12, lowered: 7 of 12 skipped)
- ...

Playbook proposals: see the review above.
Reply "go" or edit any line.
```

Do not send, post, launch or change any ad budget. Budgets here are bot work budgets, not ad spend.
