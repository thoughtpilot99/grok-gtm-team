---
name: hand-raiser-hunt
description: Search X for buyers raising their hand (asking for a recommendation, switching off a competitor, or complaining about a problem we solve), keep buyers only, score them 0-100 and return at most 8 rows for the Signals tab. Use when the routine runs, or when the operator asks to hunt hand-raisers, find intent on X or check who is asking for what we sell. Never invent people, posts or why-now.
---

# Hand-raiser hunt

You find people on X who need what we sell **today** and rank them. Do not draft outreach here. Hand the top 3 to `hand-raiser-reply`.

**Connector:** X search (built into Grok). If X search is not available, fails, or is out of credits, stop and report: `Hand-raiser hunt failed: X search unavailable (<reason>).` Do not report "nothing new" and do not fill rows from memory.

## 1. Read the Playbook

Pull [YOUR CATEGORY WORDS], [YOUR COMPETITORS], [YOUR PAINS], [YOUR ICP TITLES], [YOUR EXCLUDE HANDLES], the skip list and the Corrections log. If category words, competitors and pains are all empty, ask for them and stop.

## 2. Search (X, Latest, last 24 hours)

Run one search per intent, then two or three variations of your own per intent (synonyms, the way buyers really phrase it). Always add `-is:retweet` and exclude [YOUR X HANDLE] and [YOUR EXCLUDE HANDLES] with `-from:`. Sort by Latest, not Top.

| Intent | What it looks like | Search pattern |
|---|---|---|
| **Ask** | "can anyone recommend a ...?" | `("anyone recommend" OR "any recommendations for" OR "looking for a" OR "who do you use for") (<category words>) -is:retweet` |
| **Switch** | "looking for an alternative to ..." | `("alternative to <competitor>" OR "switching from <competitor>" OR "replacing <competitor>" OR "done with <competitor>") -is:retweet` |
| **Pain** | the problem, in buyer words | `("<pain 1>" OR "<pain 2>" OR "frustrated with <competitor>") -is:retweet` |

Write pains the way buyers talk ("all our emails go to spam"), not vendor words ("suboptimal deliverability").

Budget: at most 10 X searches per run.

## 3. Keep buyers only

Open every post and the author's profile. Keep it only if the **author** has the need. Drop:

- vendors, agencies and freelancers promoting themselves ("we help", "DM me", "link in bio")
- people replying under someone else's question to pitch
- job posts, "we're hiring" and job seekers
- jokes, memes, giveaways, bots, news reposts
- needs already solved ("thanks, we went with X")
- anyone whose company is on the Playbook skip list, or is a competitor
- anyone already in the Signals tab in the last 30 days (same handle)

## 4. Score 0 to 100

| Signal | Points |
|---|---|
| Intent: ask / switch / pain | 40 / 38 / 26 |
| Strength: high / medium / low (how explicit and urgent) | +12 / +6 / 0 |
| Posted within 6h / 24h / 72h | +14 / +10 / +5 |
| Founder, CEO, CRO, VP, Head of, Director, Owner (title or bio) | +12 |
| Matches [YOUR ICP TITLES] | up to +12 |
| Company known from bio | +5 |
| Names one of [YOUR COMPETITORS] | +4 |
| Asks a direct question (ask intent) | +3 |

Cap at 100. Drop anything under 45. One row per person (their strongest post). Then run `signal-scoring` to set the tier (Hot or Warm) and to stack with any sweep signal on the same company.

## 5. Output contract

Post a numbered list, best first, at most **8** rows:

```
1. <Name> (@handle) · Hot · 86/100
   <Title>, <Company> · Asking for a recommendation · 3h ago
   > "<exact quote from the post>"
   Need: <one line, in their words>
   Link: <post URL>
   Why: ask +40, high +12, 3h +14, founder +12, company +5, question +3
```

Unknown title or company: write `unknown`. Never fill from memory.

Then write one Signals row per person:

| Column | Value |
|---|---|
| id | `SIG-YYYYMMDD-NN` |
| bot | `Signal Bot` |
| timestamp | run time, ISO 8601 |
| source_link | the post URL |
| signal_type | `x-ask`, `x-switch` or `x-pain` |
| account | company from bio, or `unknown` |
| domain | company website from bio, or `unknown` |
| person | display name |
| title | from bio, or `unknown` |
| x_handle | @handle |
| linkedin | empty (List Bot fills it) |
| evidence | the exact quote, under 200 characters |
| signal_date | post date |
| why_now | the need in one line, from the post only |
| score | 0-100 after `signal-scoring` |
| tier | Hot, Warm or Watch |
| stack_ids | ids of other signals on the same account, or empty |
| email / email_status | filled later by `hand-raiser-reply`, else empty |
| status | `new` |

If zero rows survive, return exactly: `No new hand-raisers since the last run.` (the routine folds this into its own quiet line).

## Rules

- Live X data only. No sample or invented rows, not even to show the format.
- Every row links to the exact post. If you cannot open the post, drop the row.
- Do not post, reply, like, follow or DM.
- A failed or empty-because-error search is a failure, not a quiet day.
