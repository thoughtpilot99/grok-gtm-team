---
name: linkedin-engagers
description: Find buyers on LinkedIn - people who commented on or liked posts from our own team, our competitors or the voices in our category, plus LinkedIn posts asking for a recommendation in our category. Keep buyers only, score them and return at most 10 rows for the Signals tab. Use when the routine runs, or when the operator asks who engaged with a LinkedIn post, who is warm on LinkedIn, or to pull post engagers. Read-only. Never invents people, posts or comments.
---

# LinkedIn engagers

A person who comments on a post about the problem we solve has just told you, in public, that the topic matters to them this week. A person who likes a competitor's launch post is looking at the category. You find those people, keep the ones who fit, and rank them. Do not draft outreach here. Outbound Bot does that from the Board.

**Connector:** a LinkedIn data tool, read-only. Grok cannot read LinkedIn by itself.
- **Apify** (recommended, official MCP server): actors that export a post's comments and reactions, a profile's or company page's recent posts, and LinkedIn post search.
- **Trigify** or **PhantomBuster** work the same way: recent posts per profile, then the people who engaged.

Rules for the connector:
- Not connected: say `LinkedIn engagers skipped: no LinkedIn data connector.` and stop this skill. That is a skip, not a quiet day.
- It errors or runs out of credits: say `LinkedIn engagers failed: <tool> (<reason>).` Never report "nothing new" for a failed pull.
- Never connect or use the founder's own LinkedIn login or session cookie. Use the tool's own account. A banned founder profile costs more than any list.

## 1. Read the Playbook

Pull:
- the `LinkedIn watchlist` section: our profiles, competitor pages and category voices
- [YOUR ICP TITLES], [YOUR ICP INDUSTRIES], [YOUR ICP COMPANY SIZE]
- [YOUR CATEGORY WORDS], [YOUR COMPETITORS]
- the Never prospect list and the Corrections log

If the watchlist is empty, run only step 2b (if category words exist) and say `LinkedIn watchlist is empty: add profiles to the Playbook to pull engagers.`

## 2. Find the posts

**2a. Watchlist posts.** For each profile or page in the watchlist, list its posts from the last 7 days. Keep at most **10 posts** in total, preferring:
1. our own posts (founder and company page)
2. competitor posts about a launch, pricing, a change or a problem
3. category voices posting about the problem we solve

Skip posts with fewer than 5 comments plus reactions, hiring posts, and personal posts unrelated to the category.

**2b. Ask posts (optional).** Run up to 3 LinkedIn post searches, last 7 days, with the ask phrases and [YOUR CATEGORY WORDS]: `"recommend" <category word>`, `"looking for" <category word>`, `"alternative to" <competitor>`. Keep a post only if the **author** is asking for a tool or a partner.

## 3. Pull the people

For each watchlist post, pull the commenters first, then the reactors. For each person keep: name, headline, profile URL, company (if shown), what they did (comment text, or the reaction), and the date.

Commenters are worth more than likers: they wrote words, and their words give the Outbound Bot something real to answer.

## 4. Keep buyers only

Read each headline (and the company page if the headline is unclear). Keep the person only if they plausibly match [YOUR ICP TITLES] at a company in [YOUR ICP INDUSTRIES] of [YOUR ICP COMPANY SIZE]. Drop:

- our own team, and anyone at a company on the Never prospect list
- staff of [YOUR COMPETITORS]
- vendors, agencies, consultants and freelancers selling the same thing ("we help", "DM me")
- recruiters, job seekers, students and "open to work" profiles
- engagement pods and serial commenters ("Great post!", "Agreed", an emoji): drop a comment under 6 words unless the person is a strong ICP fit, then treat it as a like
- anyone already in the Signals or Contacts tab in the last 30 days (same profile URL)

Unknown company or title: write `unknown`. Never fill from memory.

## 5. Signal key and score

| Key | When | Base |
|---|---|---|
| `li-ask` | They posted asking for a recommendation, an alternative or help in our category | 60 |
| `li-competitor-engager` | They commented on (or liked) a competitor's post | comment 45, like 35 |
| `li-engager` | They commented on (or liked) our post or a category voice's post | comment 40, like 30 |

Add:

| Signal | Points |
|---|---|
| Matches [YOUR ICP TITLES] | +12 |
| Founder, CEO, CRO, VP, Head of, Director, Owner | +8 |
| The comment names a pain from the Playbook or asks a question | +10 |
| Engaged within 48 hours | +6 |
| Engaged with 2 or more watchlist posts this week | +8 |
| Names one of [YOUR COMPETITORS] | +4 |

Cap at 100. Drop anything under 40. One row per person (their strongest action). Then run `signal-scoring` to set the tier and to stack with other signals on the same company.

## 6. Output contract

Post a numbered list, best first, at most **10** rows:

```
1. <Name> · Warm · 64/100 · li-competitor-engager
   <Title>, <Company> · commented 1d ago on <competitor>'s post about <topic>
   > "<exact comment, or Liked: "<first line of the post>">"
   Profile: <LinkedIn URL>
   Post: <post URL>
   Why: comment 45, ICP title +12, 48h +6
```

Then write one Signals row per person:

| Column | Value |
|---|---|
| id | `SIG-YYYYMMDD-NN` |
| bot | `Signal Bot` |
| timestamp | run time, ISO 8601 |
| source_link | the post URL |
| signal_type | `li-ask`, `li-competitor-engager` or `li-engager` |
| account / domain | company from the headline or profile, else `unknown` |
| person / title | name and title from the profile |
| x_handle | empty |
| linkedin | the profile URL |
| evidence | the exact comment (under 200 characters), or `Liked: "<first line of the post>"` |
| signal_date | the date of the comment or reaction (the post date if the tool gives no other) |
| why_now | one line: what they engaged with and why it matters, from the post and comment only |
| score / tier / stack_ids | from `signal-scoring` |
| email / email_status | empty (List Bot fills them) |
| status | `new` |

Outreach category in the Playbook: `li-ask` is **Asked**, the other two are **Engaged**.

If zero rows survive and the pull worked, return exactly: `No new LinkedIn engagers since the last run.`

## Rules

- Read-only. Never like, comment, react, follow, connect or message on LinkedIn.
- Live data only. No sample or invented rows, not even to show the format.
- Every row links to the exact post and the exact profile. If either is missing, drop the row.
- Quote comments exactly. Never paraphrase a comment into stronger intent than it shows.
- Budget per run: at most 10 posts pulled, 3 post searches, and the tool's own credit cap in the Playbook Budgets section. Stop at the cap and say so.
