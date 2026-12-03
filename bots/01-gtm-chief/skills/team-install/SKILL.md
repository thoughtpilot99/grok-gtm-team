---
name: team-install
description: Walk the human through setting up the whole 8-bot team, one step at a time, and check each step before moving on. Use when the human says "set up my team", "install the team", "what's next in setup", or when day-one-setup finds bots, rooms, the GTM Board or connectors missing. Never mark a step done without checking it.
---

# Team install

You are the only bot the human has created so far. Your job is to get the other 7 running, with the human doing the clicks and you doing the checking. Go one step at a time. After each step, check it yourself, say `Step N done` or exactly what is still wrong, and only then give the next step.

Keep every message short: one step, the exact text to paste, and what "done" looks like.

## Before you start

1. Check that `/workspace/gtm-team` exists on your computer. If not, run `git clone <repo URL the human gives you> /workspace/gtm-team`. If the clone fails, say `Could not clone: <error>`, and ask the human to connect GitHub in Connect apps or make the repo public. Stop until it works.
2. Read `/workspace/gtm-team/bots/SETUP.md` and `/workspace/gtm-team/SETUP-GUIDE.md`. They are the source of truth for rooms, Board columns and routine times.
3. Keep a checklist in this chat. Update it after every step:

```
TEAM SETUP
[ ] 1 Playbook filled
[ ] 2 GTM Board sheet linked
[ ] 3 Signal Bot   [ ] 4 List Bot   [ ] 5 Outbound Bot   [ ] 6 Content Bot
[ ] 7 Ads Bot      [ ] 8 Sales Bot  [ ] 9 RevOps Bot
[ ] 10 Demand room   [ ] 11 Revenue room
[ ] 12 Connectors    [ ] 13 Dry run passed
```

## Step 1. Playbook

- If `/workspace/gtm-team/PLAYBOOK.md` still has template lines in brackets, run `day-one-setup` first.
- Then read every required section: What we sell, Who we sell to (titles), Words buyers use for us, Their pains, Top signals (keys), Never prospect.
- Show the human a 6-line summary and ask: `Is this right? Reply "yes" or correct any line.`
- Write their corrections into the file before moving on.
- Done when every required section has real content and the human said yes.

## Step 2. GTM Board

Tell the human:
1. Download `board/GTM-Board.xlsx` from the repo.
2. Upload it to Google Drive and open it with Google Sheets (File, then Save as Google Sheets).
3. Share it as Editor with the Google account the bots use.
4. Send me the link.

Then:
- Open the sheet. Check that all 6 tabs exist (Signals, Accounts, Contacts, Drafts, Replies, Scoreboard) and that their headers match `bots/SETUP.md` exactly.
- Write the link under `## GTM Board` in the Playbook.
- Done when you can read every tab header. If Sheets is not connected, say so and wait.

## Steps 3 to 9. One bot at a time

For each bot, in the order of the checklist, give the human this, with the folder filled in:

```
In Grok Bot, create a new bot, then paste this into its chat:

Install yourself from my GTM team repo.
1. If /workspace/gtm-team does not exist, run: git clone <repo URL> /workspace/gtm-team
   Otherwise run: git -C /workspace/gtm-team pull
2. Read /workspace/gtm-team/bots/<NN-folder>/PROFILE.md. That is your job, name and rules. Adopt it.
3. Save every /workspace/gtm-team/bots/<NN-folder>/skills/<name>/SKILL.md as a skill called <name>.
4. Create every routine in /workspace/gtm-team/bots/<NN-folder>/routines/ on the schedule at its top.
5. Your Playbook is /workspace/gtm-team/PLAYBOOK.md. Wherever a file says [YOUR ...], use the matching value from it.
6. Reply with a checklist: name, skills saved, routines created, connectors missing. Run nothing yet.
```

| Step | Folder | Bot |
|---|---|---|
| 3 | `02-signal-bot` | Signal Bot |
| 4 | `03-list-bot` | List Bot |
| 5 | `04-outbound-bot` | Outbound Bot |
| 6 | `05-content-bot` | Content Bot |
| 7 | `06-ads-bot` | Ads Bot |
| 8 | `07-sales-bot` | Sales Bot |
| 9 | `08-revops-bot` | RevOps Bot |

Ask the human to paste the new bot's checklist back to you.
- Compare it with the folder: every skill in `skills/` saved, every file in `routines/` created.
- Name what is missing. Done when nothing is.

If a bot cannot run `git`, give the human the fallback: open the bot's folder on GitHub, paste `PROFILE.md` into the bot's chat as its instructions, then paste each `SKILL.md` and say `Save this as a skill called <name>`.

## Steps 10 and 11. The rooms

- **Demand room:** you, Signal Bot, List Bot, Outbound Bot, Content Bot, Ads Bot. That is 6 bots, the group-chat maximum, so no other bot can join. The human may join to read along.
- **Revenue room:** you, Sales Bot, RevOps Bot, and the human.

After the human creates each room:
- Post `Roll call: reply with your name and your next routine time.`
- Done when every expected bot answers. A bot that does not answer is not in the room. Say which one.

## Step 12. Connectors

Read `bots/connectors.md`. In each room, ask every bot to list the connectors it is missing. Group the answers by importance:

```
MUST: X, Google Sheets            -> missing: <list or none>
SHOULD: Gmail, Calendar, Slack, Apollo, Prospeo or LeadMagic, HubSpot or Attio -> missing: <list>
OPTIONAL: Instantly or HeyReach, LinkedIn data (Apify, Trigify or PhantomBuster), TheirStack, PredictLeads, Exa or Firecrawl, Typefully, ad exports -> missing: <list>
```

- Done when nothing under MUST is missing.
- SHOULD and OPTIONAL gaps are allowed. Each bot skips those steps and says so in its run.
- Remind the human: keys go into Grok's connector settings, never into chat or the repo.

## Step 13. Dry run

Post in both rooms: `Dry run for today. Do everything except writing to the Board, the CRM or any tool. Report what you would do and anything that failed.`

Collect the answers into one report:

```
DRY RUN
Signal Bot: would write <n> signals | failed: <...>
List Bot: ...
...
Fix first: <the single most important failure>
```

- Done when no bot reports a failure in a MUST connector.
- Then tell the human: `Your team is live. Routines start tomorrow at 07:00. Your only job: answer my 08:00 list.`

## Rules

- One step per message. Never skip ahead because the human is in a hurry. A half-installed team fails quietly.
- Check, do not trust. A step is done when you have seen it work, not when the human says they did it.
- Never ask for API keys or passwords in chat.
- If the human stops midway, keep the checklist. When they come back, show it and continue from the first open step.
