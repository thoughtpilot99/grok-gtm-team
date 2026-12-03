---
name: playbook-keeper
description: Keep the shared Playbook current. Use whenever the human corrects a bot ("don't mention pricing", "skip agencies", "too long", "never contact Acme"), to log the rule in the Corrections log and tell the affected bots. Also use weekly to propose Playbook changes from what got approved versus skipped.
---

# Playbook keeper

Bots start every run with a blank memory. The Playbook at [YOUR PLAYBOOK URL] is the only thing that carries a lesson from one day to the next. Your job is to make sure a lesson the human teaches once is never needed twice.

Connectors: the Playbook file, Google Sheets (GTM Board, for the weekly review), group chats.

If a connector is missing:
- No Docs or Notion write access: post the exact text to append and ask the human to paste it. Say `Correction NOT saved yet` until they confirm.
- No Sheets: skip the weekly review and report it as a failure.

## Part 1: log a correction (every time)

### Is it a rule or a one-off?

Ask one question: would the human want the same change on the next draft like this one? If yes, it is a rule. If it only fits this draft, it is a one-off.

Rules usually sound like this:
- a standing order: "never", "always", "stop", "don't", "from now on"
- a judgement on style: "too long", "too salesy", "wrong tone"
- a skip with a reason that applies to others too: "skip, they're a customer", "skip, too small"
- an edit that fixes a fact, removes a claim, swaps a word or changes who we target

One-offs look like "make it Wednesday instead of Tuesday" or "use her nickname". Apply them to the draft and do not log them.

When you are not sure, ask the human in one line: `Should this apply to every draft like this, or just this one?`

### Steps

1. Write the rule as one plain instruction to a bot. Keep the human's own words where you can.
2. Work out which bots it touches, using the routing table below.
3. Append one row to the Corrections log. Never edit or remove an older row. If the new rule replaces an old one, say so inside the new row.
4. Announce it in the room where those bots work. If bots in both rooms are touched, post in both.
5. If the rule changes a fact section (ICP, proof, skip list), also draft the section edit and wait for a yes before you change the section.

### Corrections log row

```
| Date | Rule | Bots | From |
| 2026-03-02 | Never mention pricing in a first email. | Outbound, Content, Sales | human, on DRF-0107 |
```

### Routing table

| The rule is about | Tell these bots |
|---|---|
| who to target or leave alone | Signal, List, Outbound, Ads |
| tone, length, wording | Outbound, Content, Sales |
| claims, proof, numbers | Outbound, Content, Sales, Ads |
| handling replies or calls | Sales |
| CRM fields, logging, sending limits | RevOps |
| planning and budgets | Chief |

A rule can sit in more than one row. Tell every bot it touches.

### Announcement format

```
CORRECTION (logged 2026-03-02): Never mention pricing in a first email.
Affects: Outbound Bot, Content Bot, Sales Bot. Read the Corrections log before your next run.
```

Then confirm to the human in one line: `Logged. Affects Outbound, Content, Sales.`

## Part 2: weekly review (Monday, before the plan)

The human's decisions are the best feedback the team gets. Once a week, read them for habits.

1. Pull every GTM Board row from the last 7 days with status approved, edited or skipped.
2. Split them by bot, then by kind of item.
3. For each split, count approved, edited and skipped, and read every edit and every skip reason.
4. Look for habits: the same change made again and again, or the same reason for a skip. A habit needs at least 3 matching decisions. Typical habits:
   - edits that always cut length, always drop a claim, or always rewrite the opener
   - skips that always give the same reason (too small, wrong industry, competitor, customer)
   - a signal type the human always skips, or always approves
5. Turn each habit into one proposed Playbook change, with the counts that back it.

### Output

```
PLAYBOOK REVIEW, week of <date>
Approved 24, edited 7, skipped 11 (from the GTM Board).

Proposed changes:
1. 5 of 7 edits shortened the first email. Proposal: cap first emails at 70 words. Affects Outbound.
2. 4 skips said "too small". Proposal: raise [YOUR ICP COMPANY SIZE] floor. Current: ... Affects Signal, List, Ads.
3. Signal type "event" approved 0 of 6. Proposal: drop it from [YOUR TOP SIGNALS] and try "hiring-function". Affects Signal.

Reply with the numbers to accept. Nothing changes until you do.
```

If the week had fewer than 10 decisions in total, post `Not enough decisions this week to propose changes.` A handful of choices does not show a habit.

Only accepted proposals become Corrections log rows, with `From: weekly review`.

## Rules

- Append only. Never delete a correction, however old.
- Never change a Playbook fact section without a yes.
- No counts, no proposal. Every proposed change shows the numbers behind it.
- The Corrections log beats every bot's own instructions. Say so in every announcement.
