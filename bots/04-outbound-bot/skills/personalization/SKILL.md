---
name: personalization
description: Write the opening line of a cold email or LinkedIn message from the evidence behind the signal (the why now), using the evidence ladder and a pinned or framed opener. Use whenever sequence-writer or linkedin-sequence needs an opener, or when a first line reads generic. Every opener points to a source link. Never invent a post, quote, event or why-now.
---

# Personalization

An opener answers one question the reader has: why me, why today? The answer is already on the GTM Board. It is the signal. Your job is to read the evidence closely and say it back in one plain sentence, then connect it to a problem we solve.

Research first. Writing takes ten seconds once you know what happened.

## Connector

- **Google Sheets:** the Signals row holds what happened, when, and the source link. The Contacts row holds the person and any profile links.
- **Grok X search, web search, Exa or Firecrawl:** open the signal's source link and read the exact words. You may also open the contact's own public posts linked from the Contacts row. Nothing else. No digging through personal accounts.
- **Not connected, or the link will not open?** Write a framed opener from what the signal row says, and mark it `opened: no`. Never quote words you did not read yourself.
- **It errors?** Return `personalization failed: <contact id>, <error>` so the routine can report it. Do not invent a fallback line.

## 1. Climb the evidence ladder

Evidence is better the closer it sits to the person. Start at the top rung and stop at the first one with something real from the last 90 days.

| Rung | Name | What counts | How to use it |
|---|---|---|---|
| 1 | Their words | Something the contact wrote or said in public: a post, a reply, a talk, an interview | Best. You may quote up to 12 words |
| 2 | Their move | Something the contact did: started a role, got promoted, posted a job for their own team, asked for a recommendation | Strong. Describe the move, do not quote |
| 3 | Their company | Something the company did: raised money, launched, opened roles, entered a market, changed a tool | Good, and the most common. Name the event plainly |
| none | No usable evidence | The signal row is empty, older than 90 days, or about someone else | Stop. No opener, no draft. Flag the contact `no usable signal` |

The rung must match the signal row. If the signal is "opened three SDR roles", the opener is about those roles. A podcast the contact did last year is not today's reason.

**LinkedIn engagers** (`li-ask`, `li-competitor-engager`, `li-engager`):
- A comment is rung 1: their own words. Answer the point they made, and quote at most 12 words of it.
- A like is weak. Open on the topic of the post, never on the like itself. Write "the debate about X this week", not "I saw you liked".
- On a competitor's post, talk about the problem, not the competitor, and never mention that you track who engages with them.

## 2. Choose pinned or framed

| Opener | What it does | Use it when |
|---|---|---|
| **Pinned** | Names the exact detail: the words, the date, the number of roles, the product name | You opened the source and read the detail yourself. Rung 1 or 2, or a rung 3 signal with a clear detail |
| **Framed** | Names the situation in general terms, without the exact detail | The source would not open, the detail is thin, or you are writing for a segment |

Pinned shape: `You wrote that <topic> "<their words, 12 or fewer>".` or `You moved into <role> at <company> last month.`
Framed shape: `<Company> is <what is happening, in plain words>.`

When in doubt, frame. A modest true line beats a sharp line you cannot back up.

## 3. Add the consequence

An opener is half done until it links to a problem. Write it as two short sentences:

```
What I saw: the evidence, in their world, in their words where possible.
What it tends to cause: one problem from [YOUR PAINS] that people in this seat hit next.
```

Say the consequence as a tendency, not a diagnosis. "That often means..." is honest. "You must be struggling with..." is a guess.

If no pain in the Playbook follows from the evidence, the signal is not a reason to write. Return `no fit` for that contact.

## 4. Three checks before you return it

- **Fresh.** The evidence is 90 days old or less, and the line describes its timing truthfully. Last quarter is not "this week".
- **Fair.** The contact would be comfortable reading how you know this. Public, professional and about their work. Nothing about family, home, health or old photos.
- **Fitted.** It connects to one pain in [YOUR PAINS], and it is different from the opener of every other contact at the same company.

## Never

- Empty praise ("Love your content", "Great growth").
- Quoting a post you did not open, or quoting more than 12 words.
- Inventing a reaction ("Your post made me laugh") the sender did not have.
- Saying you saw someone like, react to or view a post ("I noticed you liked..."). It reads as surveillance.
- Presenting a signal older than 90 days as new.

## Output format

One block per contact. sequence-writer and linkedin-sequence paste the first line as is.

```
CONTACT <contact id>
Rung: 1, 2 or 3 | Opener: pinned or framed | Signal: <signal id>, <date>
First line: <the line>
Pain tie: <the pain from the Playbook it connects to>
Source: <link actually opened> | opened: yes or no
```

If there is no opener: `CONTACT <contact id> | no usable signal` or `CONTACT <contact id> | no fit: <reason>`.

## Example (fictional, for format only)

Example sender **Acme** sells onboarding software. Signal row: a made-up Head of CS posted "our onboarding calls take 3 weeks to schedule", two days ago, with a link that opened.

```
CONTACT c-0001
Rung: 1 | Opener: pinned | Signal: s-0042, 2 days ago
First line: You wrote that your onboarding calls "take 3 weeks to schedule".
Pain tie: slow time to first value (Playbook pain 2)
Source: <post link> | opened: yes
```

Same signal, link would not open:

```
CONTACT c-0001
Rung: 1 | Opener: framed | Signal: s-0042, 2 days ago
First line: Saw you have been posting about how long onboarding calls take to book.
Pain tie: slow time to first value (Playbook pain 2)
Source: <post link> | opened: no
```
