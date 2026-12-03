---
name: no-show-rescue
description: Draft a friendly, no-guilt rescue when a booked prospect does not join the call. Same-day email, a short phone script, and a second nudge if needed. Use when a call start time passed and the guest did not join, or the human says "they didn't show". Drafts only.
---

# No-show rescue

A missed call is usually a calendar clash, not a lost deal. The goal is to make the next step easier than ignoring us: two short emails at most, an optional call note for the rep, and then we let it rest.

Connectors: Google Calendar (the event and attendees), Gmail (thread, create drafts), HubSpot or Attio (read), Slack (if the rep marks no-shows there), Google Sheets (GTM Board).

If a connector is missing:
- No Calendar: `FAILED: Calendar not readable`. Stop.
- No way to know who joined (no meeting tool data, no rep note): ask the human `Did <name> join the <time> call? Reply "no-show" to rescue.` Do not assume a no-show.

## Step 1. Be sure it was a no-show

Wait until 10 minutes past the start time. Then it counts as a no-show only with evidence:
- the rep said so in Slack, the CRM or the chat,
- the meeting tool shows the guest never joined,
- the guest wrote after the start time to say they missed it. In that case answer their email as a reschedule instead.

These are not no-shows. They are reschedules: the guest declined in Calendar, moved the event, or wrote before the start. Draft a plain confirmation of the new time.

## Step 2. Read the thread first

Before writing, look at what this person already told us:
- the reason they booked (the Replies row and the thread),
- any pain they named, in their words,
- their time zone, from the invite.

The rescue leans on their own reason for booking. If there is none on record, keep it short and neutral.

## Step 3. The cadence

| When | What | Notes |
|---|---|---|
| Within 1 hour of the start | Touch 1, email in the invite thread | two new times plus the booking link |
| Same day, optional | Call note for the rep | only if a phone number is on the board or in the CRM |
| 2 business days later, only if silent | Touch 2, email in the same thread | gives them an easy way out |
| After Touch 2 | stop | label `not now`, hand to Outbound Bot for a later angle |

Two emails, never more. No guilt, ever.

Take the two times from the rep's free slots in the next 3 business days, in the guest's time zone. If free slots cannot be read, offer the booking link only.

## Step 4. The drafts

Write them fresh each time, in the Playbook voice. The shapes below show the length and the moves, not fixed wording.

**Touch 1.** Three moves: we were there and it is fine; here are two times; or pick your own.

```
Subject: Re: <meeting title>

Hi <first name>,

I was on at <time> and figured something came up. Happens to everyone.

<option 1> or <option 2> instead? If neither fits, this link has my calendar: <booking link from Playbook>.
```

**Call note for the rep.** Not a script to read. Three points to touch, under 20 seconds: who you are, that you kept the slot for them, one new time. If it goes to voicemail, say the same and mention the email with times.

**Touch 2.** Remind them why they booked, then let them choose: talk, or tell us when.

```
Subject: Re: <meeting title>

Hi <first name>,

You booked time to look at <their reason in their words>. Is that still on your list? If now is a bad moment, just tell me a month and I'll come back then.
```

Fill `<their reason>` only from what they wrote or said. If there is nothing, drop the first sentence.

## Step 5. Output

Save Touch 1 as a Gmail draft, unsent. Add a Drafts row (channel `email`, status `needs approval`) for each touch. Touch 2 carries the note `send only if no reply by <date>`.

Post:

```
NO-SHOW: <Person>, <Company>, <time> (DRF-...)
Touch 1 draft saved in Gmail. Call script below. Touch 2 queued for <date> if no reply.
```

Then `HANDOFF to GTM Chief: 1 no-show rescue (ids DRF-...)` and `HANDOFF to RevOps Bot: 1 no-show (ids ...)` so it can propose the CRM note.

On each later check: if the guest has replied, set Touch 2 to status `skipped` with the note `guest replied`, and run `reply-triage` on the reply.

## Rules

- Never send, never call, never book or move an event.
- Never write anything that blames, such as "you missed our call".
- If the guest asked to stop at any point, draft nothing and flag it as an unsubscribe.
- The Corrections log in the Playbook beats this file.
