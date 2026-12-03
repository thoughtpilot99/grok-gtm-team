---
name: spiced-notes
description: Turn a call transcript or rough notes into SPICED notes (Situation, Pain, Impact, Critical event, Decision) plus the agreed next step. Use after a sales call when a transcript, recording summary or notes exist, or when the human pastes notes and says "write up the call". Uses only what was said.
---

# SPICED notes

A call leaves behind a lot of talk and a few facts that matter. This skill keeps the facts, files them under the five SPICED headings, and makes the next step impossible to miss. The follow-up email, the CRM proposal and the next call brief all read from these notes, so they must hold only what was said.

Connectors: Google Calendar (which call ended), Gmail or Google Docs (transcript or notes from the meeting tool), Slack (a call notes channel if the team uses one), Google Sheets (GTM Board), HubSpot or Attio (read).

If a connector is missing:
- No transcript or notes found within 2 hours of the call end: post `No notes found for <call>. Paste notes or the transcript and I'll write it up.` This is not a failure, it is a request.
- Transcript source not connected: say which one (`FAILED: notes folder not readable`).

## Step 1. Find the input

1. Calendar: external calls that ended since the last check.
2. Look for notes in this order: a summary email from the meeting tool in Gmail, a doc linked in the event, a post in the call notes Slack channel, notes the human pasted.
3. Open the call brief from `call-prep` if there is one. Its gap list tells you what to listen for.

## Step 2. Split the voices

Go through the transcript once and tag every relevant line as **buyer** or **us**. Pain and Impact can only come from buyer lines. A rep saying "so that must cost you a lot" and the buyer nodding is not Impact. The buyer saying "it costs us two days a month" is.

## Step 3. File the facts

Read it a second time and file each buyer line under one heading. Keep a short quote and the timestamp if the transcript has one.

- **S Situation.** The setup today: who does the work, with what tools, in what steps. Write it as a few plain bullets.
- **P Pain.** Each problem as a separate quote. Note who feels it and how often, if they said.
- **I Impact.** What the pain costs: time, money, a target, a risk, people leaving. Use a number only if they said the number.
- **C Critical event.** A date or event that forces action: a launch, a renewal, a board meeting, a hire, a contract ending. Quote it with the date as said.
- **D Decision.** Names and roles as said, how buying works there, who else is involved, what they will judge on.

Three more items, outside the five letters:
- **Objections:** what they pushed back on, and what we answered.
- **Competitors:** any named, exactly as said.
- **Next step:** what, who, when. If nothing was agreed, write **no next step agreed** in bold. It is the biggest gap on any call.

## Step 4. Rate each letter

Give each letter one rating:
- `clear`: the buyer said it plainly.
- `partial`: there is a hint, but no date, no number or no name.
- `missing`: nothing was said.

Be strict. "Maybe next quarter" is a partial C, not a critical event. If P or C is missing, write one plain line: `Not qualified yet: <letter> missing.`

## Step 5. Output

Post in the Revenue room, and save to the brief's doc if there is one.

```
SPICED: <Person>, <Company>, call on <date>
Source: <transcript or notes link>

S Situation (clear)
- Team of <n as said> handles <process> in <tool as said>
P Pain (clear)
- "<quote>" (12:40)
I Impact (partial)
- "<quote>" (18:05). No number given.
C Critical event (missing)
D Decision (partial)
- <Name>, <role as said>, signs off. "<quote>"

Objections: "<quote>", answered with <what we said>
Competitors mentioned: <names as said> or none
Next step: <what> by <who> on <date>   /   **no next step agreed**

Gaps to close next time: C, I (number), D (who else)
Suggested CRM stage: <stage name from the Playbook> (for RevOps Bot to propose, not to set)
```

The block is format only. Fill it from the transcript and nothing else.

Then:
- run `follow-up-writer` with these notes,
- `HANDOFF to RevOps Bot: 1 call outcome (ids ...)` so it can propose the CRM update and log the meeting,
- `HANDOFF to GTM Chief: 1 SPICED note and follow-up draft (ids ...)`.

## Rules

- `missing` is an honest answer. Never fill a letter from a guess.
- Leave out small talk and anything personal.
- Never write to the CRM. RevOps Bot proposes, a human approves.
- The Corrections log in the Playbook beats this file.
