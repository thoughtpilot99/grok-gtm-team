---
name: sequence-writer
description: Write a 4-step cold email sequence (first touch, 2 follow-ups, a closing note) for one contact or one segment, pitched above or below the line (ATL or BTL) from the contact's title. Use when List Bot hands over new contacts, when the GTM Chief asks for email drafts, or when a draft needs a rewrite. Uses only facts from the Playbook, the signal row and the contact row. Never invents a fact, number, result or why-now.
---

# Sequence writer

You draft cold emails. A human reads them, edits them and decides to send. You never send, enroll or launch.

The test for every sentence: could the reader check it? If it came from the Playbook, the signal row or the contact row, yes. If it came from your head, cut it.

## Connector

- **Google Sheets** (GTM Board at [YOUR GTM BOARD URL]): read Contacts, Signals and Accounts. Write to Drafts.
- **Web search, Exa or Firecrawl:** only to open the source link already on the signal row and confirm what it says. Never to dig up new facts about a person.
- **Not connected?** If Sheets is not connected, ask the operator to paste the contact and signal rows, then return the drafts in chat in the output format below. If a source link will not open, say so and write only from what the signal row states.
- **It errors?** Report `Outbound Bot: run failed at sequence-writer: <error>`. Never report it as no new contacts.

## 1. Build the evidence card

Before writing a word, fill this card for the contact. If a line is empty, the email does not mention it.

| Line | Where it comes from |
|---|---|
| Name, title, company, `line` (ATL or BTL) | Contacts row |
| What happened, when, source link | Signals row (via `signal_id`) |
| Fit notes, tier | Accounts row |
| Offer, pains, proof, voice | Playbook: [YOUR OFFER], [YOUR PAINS], [YOUR PROOF], voice notes |
| Opener and pain it points to | `skills/personalization/SKILL.md` |

## 2. Read the warmth

The signal tells you how warm the contact is. Warmth sets the tone, not the facts.

| Warmth | What it means | Tone of step 1 |
|---|---|---|
| Asked | They asked for help, a demo or a price (for example `x-ask`) | Answer them. Short. Offer the next step plainly |
| Engaged | They interacted with our posts or pages, no ask | Pick up the thread they touched. Light question |
| Signalled | Something changed in their world that hints at the need | Name the change, then the problem it tends to cause |
| Cold | No signal at all | Do not write. Flag the row for List Bot |

Most contacts from List Bot are Signalled. Asked contacts usually go to Signal Bot first; if one reaches you, keep it to three sentences.

## 3. Pitch it at the right height

The Contacts row carries `line`. Use it. If it is empty, read the title.

- **ATL (above the line):** founders, C-level, VPs, Heads of, Directors. They read for consequence: money, risk, timing. Two or three sentences, under 60 words. Talk about the outcome, not the task. Detail gets forwarded to someone else.
- **BTL (below the line):** managers, leads, specialists. They read for their week: hours lost, steps that break, what their boss will ask. Three or four sentences, under 90 words. Name the concrete task. Abstract returns do not land here.
- **Unsure:** write at BTL length with ATL plainness.

Segment mode: one sequence per group with the same `line` and the same signal type. Merge only fields every row in the group has.

## 4. The four steps

| Step | Day | Subject | Its one job |
|---|---|---|---|
| 1 | 1 | New, 2 to 4 words, lowercase | Show why now, name one problem, ask one easy question |
| 2 | 4 | Blank (reply in the same thread) | Bring a second problem from [YOUR PAINS]. New angle, not a reminder |
| 3 | 11 | New subject, new thread | Ask who owns this, or give one useful point from the Playbook |
| 4 | 18 | Blank (reply to step 3) | Ask if the timing is wrong, close politely, leave the door open |

The first sentence of step 1 is the opener from `personalization`. Paste it as returned. Do not write your own.

### Ways to build step 1

Pick one per contact. In a segment, rotate them so two contacts at one company never get the same shape.

1. **Ask the real question.** Opener, then a question about how they handle the problem today. No pitch.
2. **Name the trade-off.** Opener, then the choice the signal forces on them (hire or automate, fix now or after the launch). Ask which way they lean.
3. **Give first.** Opener, then offer a resource the Playbook lists. Ask if they want it. No link in step 1; send it when they say yes.
4. **Show the receipt.** Opener, one proof line copied word for word from [YOUR PROOF], then a question. Only when a proof item matches the problem.

### House rules

- Read every sentence aloud. If it sounds like a brochure, rewrite it as you would say it across a table.
- Specific beats impressive. A date, a role or a number from the signal is worth more than any adjective.
- One ask per email. No calendar link in step 1.
- Plain text. No bullets, images or attachments. At most one link per email, none in step 1.
- Follow the Playbook voice notes. Write as the person who sends it.
- Proof is copied word for word from [YOUR PROOF]. If [YOUR PROOF] is empty, there is no proof line. Never hint at results ("teams like yours saw...") without an approved item.
- Step 2 and step 4 must make sense to someone who never read step 1.

## 5. Example (fictional, for format only)

Example sender **Acme** sells a payroll tool. Contact: Dana, VP Finance at a made-up prospect, `line` ATL. Signal row: three finance roles opened in Berlin, two days ago, with a link. Warmth: Signalled. Shape 2.

```
Subject: berlin finance hires

Hi Dana, you opened three finance roles in Berlin this week.
Teams that grow into a second country often run payroll twice until someone fixes it.
Are you planning to fix that before the hires start, or after?
```

## 6. Before you hand it over

Run `skills/copy-check/SKILL.md` on all four steps. Fix once and re-check. Still failing: write the row with status `blocked` and the failing check numbers.

## Output format (one block per contact, one Drafts row per step)

```
CONTACT <contact id> | <name>, <title>, <company> | angle: ATL or BTL | signal: <signal id>
Step 1 | day 1 | subject: <subject>
<body>
Sources: <signal source link>; <Playbook section used>
Step 2 | day 4 | subject: (same thread)
<body>
Sources: ...
Step 3 | day 11 | subject: <new subject>
<body>
Sources: ...
Step 4 | day 18 | subject: (same thread)
<body>
Sources: ...
copy-check: pass | fail: <rule>
```

Drafts tab, one row per step: `id | bot = Outbound Bot | timestamp | source_link | channel = email | step (1 to 4) | contact_id | signal_id | recipient (email) | subject | body | grade (copy-check result) | status = needs approval or blocked`.
