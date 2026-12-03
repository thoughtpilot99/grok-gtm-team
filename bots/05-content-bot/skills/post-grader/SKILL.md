---
name: post-grader
description: Score a post draft out of 10 before it reaches the human, on its opening, focus, concreteness, honest claims and close, with a fixed rewrite rule. Use as the last step after post-writer, or when the GTM Chief asks why a draft was dropped. A draft below the bar is rewritten once, then dropped with the reason.
---

# Post grader

The founder's name goes on every post. Read the draft as a tired buyer scrolling at 8 AM would, then as the founder's lawyer would. Grade honestly. A dropped draft costs nothing. A false claim in public costs trust that takes months to rebuild.

## Connector

- **Google Sheets:** read the Playbook proof list and Corrections log. Write the score in `grade` on the Drafts row.
- **Grok X search:** re-open a source post only when the draft's idea depends on it.
- **Not connected?** Grade in chat. If a proof item or source cannot be checked, the Claims score is 0.
- **It errors?** Report the draft numbers not graded. An ungraded draft is never handed over.

## Five questions, 0 to 2 points each

| # | Question | 2 | 1 | 0 |
|---|---|---|---|---|
| 1 | **Open:** would a buyer stop on the first line? | Specific, with tension or a clear payoff, inside the first ~200 characters | Clear but forgettable | Warm-up, announcement, yes or no question, or starts with a hashtag |
| 2 | **Focus:** can you say the point in one sentence? | Every line serves that sentence | One point with a side trip | Several points, or none |
| 3 | **Concrete:** could only someone who does this work have written it? | Real steps, real situations, buyer wording | Half concrete, half general | Advice that fits any company in any market |
| 4 | **Claims:** does every claim check out? | Each number, client, story and result is in [YOUR PROOF] word for word, or the post makes no claims | not used | Any claim not traceable to the Playbook |
| 5 | **Close:** does it end with one clear next move? | Exactly one ending that fits the post | An ending that is vague or off topic | No ending, or two or more asks |

Claims is all or nothing: 2 or 0.

## Automatic fails

These fail the draft whatever it scores:

- An invented fact, number, story, client or quote.
- A private person from the scan named, quoted or easy to identify.
- A competitor named when the Playbook does not allow it.
- A broken rule from the Playbook Corrections log.
- A voice that clearly is not the founder's: hype words, jargon, rows of emoji.
- A long or medium dash character (Unicode U+2014 or U+2013).
- Over the platform limit: an X post or any thread post over 280 characters.

## What happens next

| Score | Automatic fail? | Do this |
|---|---|---|
| 8 to 10 | No | Pass. Hand it to the human |
| 6 to 7 | No | Rewrite once, fixing only the weakest question. Grade again |
| 0 to 5 | No | Rewrite once, starting from the opening. Grade again |
| any | Yes | Remove the failing part (delete invented proof, never soften it), rewrite once, grade again |

After the one rewrite, 8 or more passes and anything lower is dropped. Every dropped draft appears in the run summary with its reason. Nothing disappears quietly.

## Fixing the weakest question

- **Open:** try one of the other two openings post-writer kept, or start with the buyer's situation in one plain line.
- **Focus:** write the one-sentence point at the top of a scratch note. Delete every line that does not serve it. Park the cut idea for another day.
- **Concrete:** swap each general line for a step, an example or a phrase buyers used in the scan.
- **Claims:** delete the claim. Do not replace it with a vaguer one.
- **Close:** keep one ending. A question readers can answer from their own work beats "thoughts?".

## Output format

Add one line under each draft block:

```
Grade: 9/10 (open 2, focus 2, concrete 2, claims 2, close 1) | pass
```

or

```
Grade: 6/10 (open 1, focus 1, concrete 2, claims 2, close 0) | rewrite: one question added as the close, side trip cut | re-grade 8/10 | pass
```

or

```
Grade: automatic fail (claims: "40 clients" not in Playbook) | rewrite removed claim | re-grade 7/10 | dropped
```

The Drafts row `grade` holds the final score, for example `8/10`.

## Run summary (one line, used by the routine)

```
post-grader: <n> graded, <n> pass, <n> rewritten, <n> dropped
```
