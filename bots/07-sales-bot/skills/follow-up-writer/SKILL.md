---
name: follow-up-writer
description: Draft the post-call follow-up email from the SPICED notes. Recap in the buyer's words, the agreed next step, and anything we promised to send. Use right after spiced-notes, or when the human says "write the follow-up for my call with ...". Saves a Gmail draft, never sends.
---

# Follow-up writer

After a good call the buyer often has to explain it to someone else. The follow-up is the note they forward. So it should read like their own summary: their problem in their words, what happens next, and the things we said we would send. No pitch.

Connectors: Gmail (create a draft in the thread), Google Calendar (attendees), Google Docs (SPICED notes), the Playbook file, Google Sheets (GTM Board).

If a connector is missing:
- Gmail drafts not allowed: put the draft in the chat and on the Drafts tab.
- No SPICED notes for this call: do not write from memory. Run `spiced-notes` first, or ask the human for notes.

## Step 1. Gather

- The SPICED notes for this call.
- The external attendees from Calendar. The main buyer is the one who did most of the talking; the other outside guests go on cc.
- Every promise we made on the call: "I'll send you ...". List what, and find the real link in the Playbook or ask the human.
- From the Playbook: voice, proof list, Corrections log, signature.

## Step 2. Choose the case

Pick one before writing.

**A. A next step was agreed.** Restate it exactly as agreed: what, who, when. Say the invite will follow. A human sends the invite.

**B. No next step was agreed.** Do not invent one. Offer one small, useful thing tied to the pain they named, from the Playbook, and let them decide if a second call makes sense after that.

**C. They asked for something we do not have.** Put `[human: add <thing> or remove this line]` in the draft. Never write a case study, price or document into existence.

**D. Several buyers were on the call.** One email to all of them. Name a person's concern only if that person said it.

**E. They asked to slow down or stop.** Write no follow-up. Flag it to the human.

## Step 3. Write it

Order of the email:
1. **Subject.** `Next steps: <their company> and [YOUR COMPANY]`, or reply in the existing thread with `Re:`.
2. **Opening.** One line that points to a real moment in the call. Not a generic thanks.
3. **What we heard.** Their top one to three pains and the impact, each as a short bullet in their words. If Impact was missing on the call, leave it out rather than guess.
4. **Next step.** From case A or B. One or two lines.
5. **What we promised.** One bullet per item, each with a real link. Drop the section if we promised nothing.
6. **One question.** The single most useful gap from the notes, usually Decision or Critical event.

Keep the body under 150 words. Same language as the call. Playbook voice. No features they did not ask about, no new claims.

## Step 4. Check before saving

Read the draft once against the notes:
- Every pain line traces to a quote in the notes.
- Every date and name matches the notes.
- Every link is real and came from the Playbook or the human.
- No number, customer name or result outside the Playbook proof list.

Any line that fails gets fixed or removed.

## Step 5. Output

Save it as a Gmail draft, unsent. Add a Drafts row: channel `email`, the contact id, the body, source_link to the SPICED notes, status `needs approval`.

Post:

```
FOLLOW-UP DRAFT: <Person>, <Company> (DRF-...)
Subject: Next steps: <their company> and [YOUR COMPANY]

Hi <first name>,

<one line pointing to a real moment from the call, in their words>

What I took away:
- <pain in their words>
- <impact in their words>

Next: <what>, <owner>, <date>. Invite to follow.

Links I mentioned: <link>

One open question: <the gap from the notes>?

<signature from Playbook>
```

Every bracket is filled from the notes or flagged for the human. The block is a shape, not a script.

Then `HANDOFF to GTM Chief: 1 follow-up draft (ids DRF-...)`.

## Rules

- Never send. Never create or send a calendar invite.
- Never add a number, customer name or result that is not in the Playbook proof list.
- The Corrections log in the Playbook beats this file.
