---
name: buying-committee
description: For each Tier A or B account, find the 1 to 3 right people with Apollo, matched to [YOUR ICP TITLES], tagged by buying role and as ATL (above the line) or BTL (below the line). Use after account-scoring in every List Bot run, or when the operator asks who to contact at an account, who the decision maker is, or how to multi-thread an account. Never invent a person or a title.
---

# Buying committee

At most accounts, one person rarely buys alone. Someone feels the problem, someone owns fixing it, and someone approves the spend. Your job is to find the smallest set of real people that covers those seats, and nothing more.

**Connector:** Apollo (people search by company domain, title and seniority). It returns name, title, seniority, LinkedIn URL, location and role start date. Use Apollo for people only. Emails come from `email-verify`, never from Apollo.

If Apollo is not connected, use Grok web search and the company's own team page as a fallback, mark each person `source: web`, and keep only people whose current title and employer you can see on a page dated in the last 12 months. If neither works, stop and report `buying committee failed: Apollo not connected and no public team data`. Never fill a name from memory.

## 1. The seats

Every person you pick fills one seat. Write the seat name in the `role` column exactly as shown.

| Seat (`role`) | Who sits here | Why we want them |
|---|---|---|
| `signal person` | the person named in the Signals row: a hand-raiser, a LinkedIn engager, a new leader, a returning champion | they have already shown the need, so they go first whenever their title fits |
| `champion` | the head or director of the team that [YOUR OFFER] helps | owns the problem day to day and runs the evaluation |
| `economic buyer` | the VP, C-level, founder or owner above that team | approves the budget |
| `user` | a manager, lead or senior individual contributor in that team | lives with the problem and can pull the champion in |

## 2. Above or below the line

Tag each person in the `line` column. Outbound Bot picks its message style from this tag, so be exact.

- **ATL:** C-level, founder, owner, VP, Director, Head of. They decide on direction and budget.
- **BTL:** Manager, Lead, Specialist, individual contributor. They decide on how the work gets done.

If a title mixes both ("Head of Sales Ops, IC role"), go by the seniority Apollo returns. If that is missing, use BTL.

## 3. How many seats to fill

Smaller companies collapse the seats into fewer people. Larger ones spread them out.

| Headcount | People | Which seats |
|---|---|---|
| up to 50 | 1 or 2 | the founder or CEO usually holds champion and economic buyer at once; add the team head if there is one |
| 51 to 300 | 2 or 3 | champion and economic buyer; add a user on Tier A |
| 301 and up | 2 or 3 | champion and a user from the same team; add the economic buyer only if [YOUR ICP TITLES] includes that level |

Hard caps: Tier A at most 3 people, Tier B at most 2. The signal person counts toward the cap.

## 4. Search and filter

**Signal person first.** If the Signals row has a `linkedin` URL (LinkedIn engagers), look that person up in Apollo by the URL to get the company domain and current title. Use them as the `signal person`. Do not search for them again by name.

1. **Search wide by function.** Query Apollo by company domain, with [YOUR ICP TITLES] and the seniority levels for the seats you need. Search by function as well as exact title, so "Head of Growth" and "VP Marketing" both come back when they run the same team.
2. **Current only.** Keep people whose current employer is the account. Drop anyone whose role there has ended.
3. **Rank what is left.** An exact match to [YOUR ICP TITLES] beats a close variant. Someone in the account's main country beats someone elsewhere. Someone more than 14 days into the role beats a brand new starter, unless the signal is `new-exec`.
4. **Remove the wrong people.** Recruiters and HR (unless [YOUR ICP TITLES] includes them), interns, assistants, board members, advisors, contractors, and anyone at a subsidiary that is not the account.
5. **Remove people we already have.** Anyone already in the Contacts tab (match on LinkedIn URL, then name plus domain), or in HubSpot or Attio with an open deal or an active sequence.

Budget: at most 25 Apollo calls per run, shared with `account-scoring`. Work Tier A accounts before Tier B.

## 5. Output contract

Pass each picked person to `email-verify`, then write one Contacts row each:

| Column | Value |
|---|---|
| id | `CON-YYYYMMDD-NN` |
| bot | `List Bot` |
| timestamp | run time, ISO 8601 |
| source_link | the Apollo record or the web page that shows their role |
| account_id | the Accounts row id |
| signal_ids | the signal ids on the account |
| name | full name |
| title | exact current title |
| role | `signal person`, `champion`, `economic buyer` or `user` |
| line | `ATL` or `BTL` |
| linkedin | profile URL, or `unknown` |
| x_handle | if known from the Signals row, else empty |
| email / email_status / email_source / verified_at | from `email-verify` |
| status | `ready`, `catch-all`, `no email` or `rejected` |

Chat summary per account:

```
<Account> (A, ACC-...)
- <Name>, VP Sales · economic buyer · ATL · verified
- <Name>, Head of SDR · champion · ATL · catch-all, needs human ok
```

## Rules

- If nobody at the account matches [YOUR ICP TITLES], write no contacts and set the Accounts row status to `no buyer found`. An empty seat is better than the wrong person in it.
- Never infer a title from a name, a photo or an old role.
- One person per row, and one row per person across the whole Board.
