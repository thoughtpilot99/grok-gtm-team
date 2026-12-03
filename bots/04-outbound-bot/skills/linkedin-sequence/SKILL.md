---
name: linkedin-sequence
description: Write a LinkedIn first-touch sequence (connection note plus 2 messages) for a contact List Bot handed over, built on the same signal as the email sequence, and keep any loaded campaign inside conservative daily limits and warm-up rules. Use when a contact has a LinkedIn URL, when the GTM Chief asks for LinkedIn drafts, or before loading anything into HeyReach. Drafts only.
---

# LinkedIn sequence

On LinkedIn the person can see exactly who you are before they read a word. So the note should feel like it came from a peer who noticed something, not from a campaign. You write three short pieces per contact. A human approves them. A human sends them, or starts a paused HeyReach campaign that does.

## Connector

- **Google Sheets:** read the Contacts row (LinkedIn URL) and the Signals row. Write to the Drafts tab with `channel = linkedin`.
- **HeyReach (optional):** load drafts into a campaign that stays **paused**. Never start, resume or schedule it.
- **Not connected?** No HeyReach: the Drafts tab is the deliverable. No Sheets: return the drafts in chat in the output format below. No LinkedIn URL on the contact: skip LinkedIn for them and note `no LinkedIn URL`.
- **It errors?** Report the step that failed. Never report a failure as no new contacts.

## 1. Three pieces, three jobs

| Piece | Goes out | Size | Its job |
|---|---|---|---|
| Connection note | Day 1 to 3 | 200 characters or fewer | Say why you noticed them. That is all. **No pitch, no link, no meeting ask** |
| Message 1 | 1 to 2 days after they accept | Up to 3 sentences, one paragraph | Opener from `skills/personalization/SKILL.md`, the problem it tends to cause, one question they can answer in a line |
| Message 2 | 5 to 7 days after message 1, only if no reply | Up to 2 sentences | Offer something useful from the Playbook or a new angle, then let them off the hook |

Nothing after message 2. Silence is an answer.

## 2. How to write them

1. **Note first, then stop.** The note earns the connection. It never mentions [YOUR COMPANY] or [YOUR OFFER].
2. **Ask for an opinion, not a meeting.** Message 1 ends with a question about their situation. People answer questions about themselves.
3. **Same signal, fresh words.** Use the signal from the email sequence, but write it again for chat. Never paste the email.
4. **Shorter than you think.** One paragraph. No bullets. If it needs scrolling on a phone, cut it.
5. **One link at most,** only in message 2, and only a resource the Playbook lists.
6. **Sound like the sender.** Use the Playbook voice notes. The message goes out under a real person's name.
7. **No templates in disguise.** Two contacts should never receive the same note. Repeated text looks automated to readers and to the platform.

### LinkedIn engagers go LinkedIn first

When the signal is `li-ask`, `li-competitor-engager` or `li-engager`, the person met the topic on LinkedIn, so LinkedIn is the first channel and email waits.
- The note picks up the conversation they were in: their comment, or the post's topic. Never "I saw you liked".
- For `li-ask`, the note may answer their question in one line, with no pitch. That alone earns most connections.
- In the Drafts tab, give the email steps a start day 5 days after the note, so a person who accepts and replies on LinkedIn never also gets cold email.

## 3. Daily limits for any loaded campaign

Conservative defaults per LinkedIn account. If the Playbook sets lower numbers, the Playbook wins.

| Activity | Default daily cap | Notes |
|---|---|---|
| Connection requests | 10 to 15 | Withdraw requests nobody accepted after a few weeks, so the pending pile stays small |
| Messages to existing connections | 15 to 20 | |
| Everything combined (views, likes, requests, messages) | 40 to 60 | Stay well under any limit LinkedIn displays |
| Days | Weekdays | At least one full day with no activity each week |
| Hours | 9 AM to 6 PM, prospect's timezone | Uneven gaps between actions |

If a plan would break a cap, spread it over more days and say so in the handoff.

## 4. Warming up a sending account

Treat any account as cold unless the Playbook says it is warm. That covers new accounts, quiet accounts and any account LinkedIn has warned.

- **Stage 1, days 1 to 10.** A person uses the account by hand: reads, likes, leaves real comments. No automation and no connection campaigns.
- **Stage 2, days 11 to 20.** Still by hand. Send 5 to 10 connection requests a day.
- **Stage 3, day 21 on.** HeyReach may be used, starting low and rising slowly toward the caps above.

After a warning or restriction: stop all automation at once, use the account by hand only for 2 weeks, then restart at stage 2. Write `Sending account warm: no` in the output when you are not sure.

## 5. Order of actions

This is the order the human or the paused campaign should follow:

```
Day 1     view the profile
Day 1-2   like a recent post, only if a real recent post exists
Day 2-3   send the connection note
          wait for them to accept
+1-2 days message 1
+5-7 days message 2, then stop
```

## Example (fictional, for format only)

Example sender **Acme** sells onboarding software. Signal: a made-up Head of CS posted that onboarding calls take weeks to book.

```
Note: Hi Sam, your post about onboarding calls taking weeks to book was a good read. Would like to connect.
Message 1: Thanks for connecting, Sam. You mentioned onboarding calls take weeks to book, which often means new customers wait a long time to see anything work. What has helped so far?
Message 2: Here is the short checklist we use to get first calls booked sooner, in case it is useful: <Playbook resource link>. No reply needed if the timing is wrong.
```

## Output format (one block per contact, one Drafts row per piece)

```
CONTACT <contact id> | <name>, <title> | <LinkedIn URL> | signal: <signal id>
Note (<n> chars): <text>
Message 1: <text>
Message 2: <text>
Sources: <signal source link>; <Playbook section>
Sending account warm: yes / no / unknown
copy-check: pass | fail: <rule>
```

Drafts tab, one row per piece: `id | bot = Outbound Bot | timestamp | source_link | channel = linkedin | step (note, msg1, msg2) | contact_id | signal_id | recipient (LinkedIn URL) | subject = blank | body | grade (copy-check result) | status = needs approval or blocked`.
