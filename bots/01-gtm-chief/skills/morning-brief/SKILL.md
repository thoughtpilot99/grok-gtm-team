---
name: morning-brief
description: Collect every bot's handoffs since the last brief into one morning brief with one numbered approval list (approve / edit / skip per item), plus a separate Failures block. Use at 8:00 on weekdays, or when the human asks "what's waiting for me", "brief me", or "what needs approval".
---

# Morning brief

The human should be able to clear the whole day's decisions in one sitting. Approval cards inside the bot app expire after about 30 minutes, so decisions live here, in one message, answered by number.

Connectors: Google Sheets (GTM Board), group chat history (Demand room and Revenue room).

If a connector is missing:
- No Sheets: build the brief from chat handoffs only and add a failure line `GTM Board not readable, items not checked against the sheet`.
- No chat history: say so as a failure. Never post "nothing new" when you could not read the chats.

## 1. Gather

Work from the board, not from memory or from what the chat says a row contains.

1. Read the Playbook, with extra attention to Corrections log rows added since the last brief.
2. Read both rooms since the last brief. If there was no brief, read the last 24 hours. Pull out every `HANDOFF to` line and every failure message.
3. Open each handed-off id on the GTM Board. If the row and the chat disagree, the row wins.
4. Remove rows already marked approved, edited, skipped or sent_by_human.
5. Check each remaining row against the Playbook: skip list, ICP, proof list, unsubscribed contacts. A row that breaks one of these goes under "Held back" with the reason. It never goes in the numbered list.

Also note every bot that should have run since the last brief. You will need that list for the Failures block.

## 2. Sort by shelf life

Some items are worth less every hour they wait. Put those on top. Sort the numbered list into four shelves, top to bottom:

**Shelf 1: today or never.**
- Answers to people who replied with interest or a question (Sales Bot)
- Call prep and follow-ups for calls today or yesterday (Sales Bot)

**Shelf 2: within two days.**
- Outbound drafts on Tier A signals under 48 hours old (Outbound Bot)
- Public replies to hand-raisers on X (Signal Bot or Outbound Bot)

**Shelf 3: this week.**
- Other outbound drafts (Outbound Bot)
- Content drafts (Content Bot)

**Shelf 4: whenever.**
- New account and contact lists (List Bot)
- Ads proposals and audience files (Ads Bot)
- CRM change proposals (RevOps Bot)

Inside a shelf, oldest first. The list holds at most 20 items. If more are waiting, end the list with `+N more waiting, they stay on the board` and carry the oldest of the rest into tomorrow.

## 3. Output format

```
MORNING BRIEF, <weekday date>

Approve by number: "1 approve, 2 edit: <change>, 3 skip". Anything I don't hear back on stays waiting.

1. [Sales] Reply to Jane Doe, Acme (REP-0042), interested
   Draft: "Thanks Jane. Tuesday 10:00 or Wednesday 15:00 work?"
   Source: <thread link>
2. [Outbound] Email to Head of Growth, Acme (DRF-0107), signal SIG-0311 hiring SDRs, 1 day old
   Subject: ...
   First line: ...
   Source: <signal link>
3. ...

Held back (broke the Playbook):
- DRF-0109: account is on the skip list

FAILURES
- Signal Bot: X search returned an error at 06:00. No signals today. Not the same as "nothing new".
- RevOps Bot: HubSpot not connected, 6 touches not logged.

Today at a glance: 2 calls (Sales Bot has prep), 3 replies waiting, deliverability OK.
```

The names above only show the layout. A real brief uses only rows from the GTM Board.

What each numbered item must carry:
- the bot in brackets, what the item is in plain words, its board id, and why it matters now
- enough of the draft to decide on: subject and first line for an email, the full text for anything under 300 characters
- the source link, always

## 4. Handle the answer

1. Read the answer line by line. `approve`, `ok` and `yes` mean approved. `edit: ...` means edited. `skip` and `no` mean skipped. If one line is unclear, ask about that line only and act on the rest.
2. Write the decision to the row's status on the GTM Board: approved, edited (with the edit text in the row) or skipped.
3. Send approved ids back to the bot that owns them: `HANDOFF to Outbound Bot: 3 approved drafts (ids DRF-0107, DRF-0110, DRF-0112)`.
4. Send one handoff to RevOps Bot listing every approved id so the touches get logged.
5. If an edit sets a rule for the future and not just for this draft, run `playbook-keeper`.

Approved means the human may now send it. No bot sends anything.

## 5. Quiet and failure lines

- Nothing handed off, no failures: `Morning brief: nothing new since yesterday. All bots ran.`
- Nothing handed off, but a bot did not run or failed: post the Failures block only, with the heading `MORNING BRIEF: no items, but checks failed`.
- A bot that posted no handoff and no quiet line at all counts as `did not report`. List it under Failures.

## Rules

- Never mark anything approved on your own.
- Show drafts as written. If you trim one for length, cut whole lines and never change what it says.
- Every number in "Today at a glance" comes from the board or the calendar. If you cannot count it, drop the line.
