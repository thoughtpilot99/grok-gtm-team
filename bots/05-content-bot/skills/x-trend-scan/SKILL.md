---
name: x-trend-scan
description: Search X for the last 7 days of posts using the Playbook's category words, pains and competitors, find the questions and frustrations buyers are discussing most, and turn them into post ideas that each link to their source posts. Use at the start of every Content Bot run, or when the GTM Chief asks "what are buyers talking about this week?". Never reports a trend it did not find in a real post.
---

# X trend scan

You listen before anyone writes. The goal is a short list of topics buyers in our category are really discussing this week, each with the posts that prove it. You do not write posts here. Hand the top ideas to `post-writer`.

## Connector

- **Grok X search** (Top and Latest, last 7 days): the only source of topics.
- **Google Sheets:** read this week's Signals rows for topics Signal Bot logged. Read the Drafts tab to skip ideas drafted in the last 14 days.
- **Web search or Exa (optional):** only to understand a term or a link a buyer's post points to.
- **Not connected, or it errors?** If X search is missing or fails, stop and report `x-trend-scan failed: <reason>`. Do not fall back to memory or to general "trending" lists. If Sheets is missing, skip the Signals and repeat checks and say so.

## 1. Four listening searches

Build each from the Playbook. Every search covers the last 7 days, leaves out reposts, and excludes [YOUR EXCLUDE HANDLES] and [YOUR X HANDLE].

| Listening for | Built from | Shape to start from |
|---|---|---|
| **Asking** | [YOUR CATEGORY WORDS] plus how people ask for help | `("<category word>") ("how do you" OR "any tips" OR "recommend" OR "struggling with") -is:retweet` |
| **Venting** | [YOUR PAINS] as buyers say them | `("<pain phrase>" OR "<another way to say it>") -is:retweet` |
| **Arguing** | Category words plus words that start debates | `("<category word>") ("disagree" OR "hot take" OR "nobody talks about" OR "stop doing") -is:retweet` |
| **Comparing** | [YOUR COMPETITORS] | `("<competitor>") ("vs" OR "moving off" OR "replacing" OR "alternative") -is:retweet` |

Write two or three more versions of each in plain buyer language, not our marketing words. Run Top to see what drew a crowd and Latest to see what is new. Stay within the routine's search budget.

## 2. Keep the buyers, drop the noise

Keep a post when its author looks like a buyer or practitioner (a title near [YOUR ICP TITLES]) or when buyers fill its replies.

Drop:

- vendors, agencies and consultants advertising themselves, and threads that end in "DM me"
- giveaways, follow-for-follow, bots, and news links nobody discussed
- anything from [YOUR EXCLUDE HANDLES]
- topics the Playbook avoids, plus politics, layoffs gossip and personal drama

## 3. Group and rank

Group the kept posts into topics: the same question or the same frustration, said in different ways. Then rate each topic on three things.

| Factor | What it measures | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| **Spread** | How many different buyers raised it | 1 author | 2 to 3 | 4 to 6 | 7 or more |
| **Depth** | How much real back and forth it got | almost no replies | some replies | a real thread | many replies, people disagreeing |
| **Fit** | How close it sits to what we can speak to | not in the Playbook | near a pain | matches a pain in [YOUR PAINS] | matches a pain and is on this week's Signals tab |

Score = Spread + Depth + Fit, out of 9. Break ties by the newest post. Drop any topic with Fit 0, and any idea drafted in the last 14 days.

Use the reply and like counts X search returns. If counts are missing, judge Depth from the replies you can read and add `engagement counts unavailable` to the header.

## 4. Turn the top topics into ideas

For the top 5 topics, write one idea each:

- **What buyers said:** the question or frustration, in one line, in their words.
- **Angle:** what the founder can usefully say about it, tied to a Playbook section (offer, pains, methods, approved proof). No Playbook angle, no idea.
- **Format:** LinkedIn or X, and which post-writer format fits.

Sources are for the human reviewer. Never quote a private person's post inside the draft itself.

If a post is a buyer openly asking for help with what we sell, also list it as a possible hand-raiser for Signal Bot. Do not contact them.

## Output format

```
X TREND SCAN | last 7 days | searches run: <n> | posts kept: <n>
1. <topic, buyer words> | score <n> | authors <n> | replies <n>
   Angle: <what we would say, from Playbook section>
   Format: <LinkedIn or X> / <format name>
   Sources: <post link>, <post link>, <post link>
   Signals rows: <ids or none>
2. ...
Dropped as repeats: <topics>
Possible hand-raisers for Signal Bot: <post links or none>
```

If nothing survives: `x-trend-scan: no new buyer topics this week.`
If a search failed: `x-trend-scan failed: <which search>, <error>`.
These are different lines. Never use the first when the second is true.

## Example (fictional, for format only)

Example company **Acme** sells onboarding software.

```
1. "Customers sign, then go quiet for weeks before onboarding" | score 8 | authors 6 | replies 14
   Angle: the first-call plan in Playbook section "How we work"
   Format: LinkedIn / steps post
   Sources: <link>, <link>
   Signals rows: s-0042
```
