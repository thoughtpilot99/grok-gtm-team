---
name: reply-triage
description: Classify every reply to outreach (interested, question, objection, not now, wrong person or referral, out of office, unsubscribe) and draft the answer. Use on every Sales Bot check, or when the human asks "sort my replies", "what came back", "draft answers to these". Unsubscribes are flagged at once and never argued with. Drafts only.
---

# Reply triage

A reply is a person telling you what they want next. Read it for that, give it one label, and where an answer helps, write a short one as a Gmail draft in the same thread. A human sends.

Connectors: Gmail (read, create drafts), Google Sheets (GTM Board), HubSpot or Attio (read).

If a connector is missing:
- No Gmail: `FAILED: Gmail not readable`. Stop. Never post "no new replies".
- Gmail read works but drafts cannot be created: put the draft text on the Replies tab and in the chat only.
- No CRM: skip CRM context, write `CRM not connected` in the row.
- No Sheets: post the classified list in chat and say `not written to GTM Board`.

## Step 1. Gather the new replies

1. In Gmail, find messages since the last check on threads that match a row on the Drafts tab (by contact email or thread). Add any message from an address on the Contacts tab.
2. Drop any message that already has its own row on the Replies tab.
3. For each one, collect the context: the outbound draft that started the thread (Drafts tab), the signal behind it (Signals tab), the account and contact rows, and the CRM record if connected.

## Step 2. Read for intent, then label

Ask three questions in this order. The first yes decides the label.

**1. Do they want us to stop?** Any request to be removed, any "don't contact me", anger, or a mention of legal or privacy rights. Label: `unsubscribe`. If you are not sure, it is an unsubscribe.

**2. Did a machine write it?** Auto-replies and away messages. Label: `out of office`. If it names a stand-in person for this topic, label it `referral / wrong person` instead.

**3. What do they want from us next?**

| They want | Label | Draft | Hand off |
|---|---|---|---|
| to talk: a call, times, "send more", pricing because they are buying | `interested` | yes: two times or the booking link | GTM Chief, post now |
| an answer before they decide anything | `question` | yes: answer from Playbook facts only | GTM Chief |
| to tell us why it does not fit: a current tool, no budget, done in house, too costly | `objection` | yes: see the objection shape | GTM Chief |
| us to talk to someone else, or they left the company | `referral / wrong person` | yes: thanks, and a draft to the new person only if named | List Bot (new contact), RevOps Bot |
| us to come back later, with or without a date | `not now` | yes: one line confirming the date | Outbound Bot with the date |
| nothing we can tell, or it is not about our email | `other` | no | GTM Chief, flag for a human |

A reply can carry two wants. "Not for us, but my colleague Jane runs this" is both an objection and a referral. Take the label that moves things forward, here the referral, and note the other in the summary.

## Step 3. Unsubscribe handling

This runs before anything else in the batch.
1. Write the Replies row with category `unsubscribe`, status `new`.
2. Post at once in the Revenue room: `UNSUBSCRIBE: <name>, <company> (REP-...). Stop all sequences for this address.`
3. `HANDOFF to RevOps Bot: 1 unsubscribe (ids REP-...)` so a human suppresses the address in the CRM and the sending tool.
4. Write no reply. No regret, no last offer, no question about why. The only exception: if the Playbook asks for a confirmation, draft exactly `Understood, you won't hear from us again.`
5. Tell Outbound Bot never to draft for this contact again. Outbound Bot is in the Demand room, so post the handoff here and GTM Chief relays it.

## Step 4. Write the answer

What every draft has in common:
- The first line answers what they wrote. No warm-up line before it.
- 2 to 4 short lines in total, in the Playbook voice.
- One next step, and only one.
- Same thread, same language as their reply.
- Facts only from the Playbook (offer, proof with source) and the thread. No new numbers, names of customers, prices or dates.
- No "hope you're doing well", no "just following up", no emojis, no hype.

Shapes by label:

**Interested.** Confirm, then give two specific times from the rep's calendar, or the booking link from the Playbook. Nothing else.

**Question.** Answer it straight if the Playbook holds the answer. If it does not, write `[human: answer <their question>]` in the draft. Then offer the call in a few words.

**Objection.** Three beats. Show you heard it, using their own words. Give one honest point from the Playbook Objections table or proof list; if neither has one, ask a question instead. Then let them choose: a short call, or a later date. If they push back a second time, stop. Label the next reply `not now` or `other` and let a human decide.

**Referral / wrong person.** Thank them in one line and ask if you may mention their name. Draft a note to the new person only if the reply names them: who pointed you there and why, in one line each. Never guess an email address. The name goes to List Bot.

**Not now.** One line: thanks, and the month you will come back, in their words. No pitch.

## Step 5. Record and report

One row per reply on the Replies tab: contact_id, channel `email`, category (the label), summary (one line, in their words), draft_answer, source_link (the Gmail thread), status `needs approval` (or `new` for unsubscribe, out of office and other). Save each draft in Gmail, unsent.

Post interested replies and questions in the Revenue room right away. Then the batch:

```
REPLIES, <time>
Interested (post now):
1. Jane Doe, Acme (REP-0042): "Could you do a call next week?"
   Draft: "Thanks Jane. Tuesday 10:00 or Wednesday 15:00 your time?"
Questions:
2. ...
Objections:
3. ...
Not now: 1 (back in June, handed to Outbound Bot)
Referrals: 1 (handed to List Bot)
Out of office: 2
Unsubscribes: 1 (flagged, handed to RevOps Bot)
```

Format only: Jane Doe at Acme is a made-up example. Then `HANDOFF to GTM Chief: <n> new reply drafts (ids REP-...)`.

If there were no new replies, post the quiet line: `Sales Bot: no new replies or calls since the last check.`

## Rules

- Never send. Never mark mail read, archive, label or move it.
- Never promise a price, discount, date or feature the Playbook does not hold.
- Hostile or legal in tone means `unsubscribe`, plus a flag for a human.
- The Corrections log in the Playbook beats this file.
