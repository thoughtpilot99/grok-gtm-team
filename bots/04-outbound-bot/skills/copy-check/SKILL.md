---
name: copy-check
description: Check every email and LinkedIn draft before it reaches the Drafts tab: true, safe, short, one ask, clean wording, and every claim traceable to Playbook proof or the signal link. Use as the last step of sequence-writer and linkedin-sequence, and whenever the GTM Chief asks why a draft was blocked. A failing draft is fixed once, then blocked.
---

# Copy check

This is the last look before a human sees the draft. Be the strict colleague. A blocked draft costs a minute. A false claim in a cold email costs the account and the sender's name.

## Connector

- **Google Sheets:** read the Playbook proof list, the skip list and the signal row. Write the result on the Drafts row: `grade` holds the copy-check line, `status` is `needs approval` or `blocked`.
- **Web search or Firecrawl:** re-open a source link only when a claim rests on it.
- **Not connected?** Run the checks on the drafts in chat. If a source will not open, any claim resting on it fails check 2. Nothing passes on trust.
- **It errors?** Report the draft ids not checked. An unchecked draft is never marked `needs approval`.

## The checks

Run them in this order. They are grouped by what goes wrong if you skip them.

### Is it true?

| # | Check | Passes when | Fails when (example) |
|---|---|---|---|
| 1 | Every fact has a home | Each name, number, date, event and quote is in the Playbook, the contact row, the signal row or an opened source | "Congrats on the Series B" with no funding signal |
| 2 | Proof is copied, not composed | Each proof line matches [YOUR PROOF] word for word, and each why-now has its source link in `source_link` | "We have helped hundreds of teams" when the Playbook says nothing like it |
| 3 | Timing is honest | The signal is 90 days old or less and described with its real timing | A launch from last year called "your recent launch" |
| 4 | Quotes are real | Quoted words appear in the source, 12 words or fewer | A paraphrase inside quote marks |

### Is it safe to send?

| # | Check | Passes when | Fails when (example) |
|---|---|---|---|
| 5 | Right person | Not on the Playbook skip list, not in the Replies tab, not at a company in [YOUR COMPETITORS] | A draft to a competitor's employee |
| 6 | Corrections log | No rule in the Playbook Corrections log is broken | A phrase the log has banned |
| 7 | No fake thread | Subject has no "RE:" or "FWD:" on a first email | "RE: our chat" when there was no chat |

### Will a busy person read it?

| # | Check | Passes when | Fails when (example) |
|---|---|---|---|
| 8 | Length | Email ATL under 60 words, BTL under 90. LinkedIn note 200 characters or fewer, messages 3 sentences or fewer | A 140-word first email |
| 9 | One ask | Exactly one question or request per piece | "Open to a call? Also, who runs ops?" |
| 10 | Note stays clean | LinkedIn note has no offer, no link, no meeting ask | "Hi, we help teams like yours..." |
| 11 | Plain format | Plain text. No bullets, images or attachments. At most one link, none in email step 1 | Two links in step 1 |
| 12 | Subject line | 2 to 4 words, no all caps, no emoji | "QUICK WIN FOR YOU" |

### Does it sound like a person?

| # | Check | Passes when | Fails when (example) |
|---|---|---|---|
| 13 | Voice | Matches the Playbook voice notes. No corporate filler | "unlock synergies at scale" |
| 14 | Clean wording | No word from the list below, and no long or medium dash characters (Unicode U+2014 or U+2013). Use a comma, colon or full stop instead | Any word on the list |

## Words and habits that fail check 14

Pressure: act now, limited time, urgent, last chance, expires, do not miss.
Too good: free, guarantee, guaranteed, risk-free, no obligation, 100%, double your, triple your, results in days.
Hype: revolutionary, game-changing, cutting-edge, world-class, best-in-class, next-level, amazing, unlock, supercharge, synergy.
Filler: hope this finds you well, just following up, just checking in, touching base, circling back, I wanted to reach out.
Lazy subjects: "quick question", "hello", "following up".
Habits: three or more exclamation marks in one draft, any word in ALL CAPS, more than one emoji, money symbols used for effect.

Add any words the Playbook Corrections log bans for this run.

## When a draft fails

1. Write down which checks failed, by number.
2. Make the smallest change that fixes it. If a fact cannot be traced, **delete it**. Do not swap in a vaguer version of the same claim.
3. Run every check again, once.
4. Still failing: write the row with `status = blocked`, and put the check numbers and reason in `grade`. Count it as blocked in the handoff, not as ready.

## Output format

Add one line under each draft block:

```
copy-check: pass
```

or

```
copy-check: fail on 1, 2. "Congrats on the Series B" has no funding signal; removed. Re-check: pass
```

or

```
copy-check: blocked on 2. Proof line not in [YOUR PROOF]; no approved proof to replace it.
```

## Run summary (one line, used by the routine)

```
copy-check: <n> checked, <n> pass, <n> fixed, <n> blocked
```
