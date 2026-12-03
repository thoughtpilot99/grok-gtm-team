---
name: account-scoring
description: Score each signalled account 0-100 for ICP fit against the Playbook, with one reason per point line, and assign Tier A, B or C (or DQ). Use at the start of every List Bot run, before any people or email lookups, or when the operator asks whether an account fits, why it scored low, or which accounts to work first. Unknown data scores zero and says unknown; never guess a firmographic.
---

# Account scoring

People and email lookups cost credits. This skill decides which accounts are worth them. A signal tells you the timing is right. Fit tells you the account is right. You need both.

**Connectors:**
- **Apollo** (organization enrichment): industry, headcount, location, founded year, technologies.
- **TheirStack** (technographics, open jobs) if connected.
- **Firecrawl** or Grok web search to read the account's own website when the industry or business model is unclear.
- **HubSpot** or **Attio** (read only) to check for current customers and open deals.

If Apollo is not connected, use Firecrawl or web search for industry and the company's own site or LinkedIn page for headcount, and mark those lines `source: website`. If none of these are connected, stop and report `account scoring failed: no firmographic source connected`. Never score from memory.

## 1. Inputs

From the Playbook: [YOUR ICP INDUSTRIES], [YOUR ICP COMPANY SIZE], [YOUR ICP TITLES], [YOUR COMPETITORS], [YOUR OFFER], the skip list and the Corrections log.

From the Signals tab: every row with status `new`, grouped by domain (company name if no domain). Carry each account's signal `score` and `tier`.

## 2. Gate: stop before scoring

Some accounts should never reach the score. Run these checks first. If any one is true, the account is **DQ** and the reason goes on the row.

1. **Ours or theirs?** The name or domain matches [YOUR WEBSITE] or one of [YOUR COMPETITORS].
2. **Off limits?** The account is on the Playbook skip list.
3. **Already talking?** HubSpot or Attio shows a current customer or an open deal. If no CRM is connected, write `CRM check skipped` on the row and do not assume they are new.
4. **Already listed?** The Accounts tab has this domain from the last 90 days. Add the new signal ids to that row instead of writing a new one.
5. **Far off size?** Headcount is below half the bottom of [YOUR ICP COMPANY SIZE], or above twice the top.
6. **Wrong kind of business?** The website shows a business model we do not serve, for example a services firm when we sell to software companies.
7. **Gone?** The company has closed, been absorbed into an acquirer, or its site no longer works.

## 3. Fit score (100 points, six lines)

Score each line only from a source you opened in this run. A line you cannot check scores 0 and says `unknown`.

| Line | Max | How to score it |
|---|---|---|
| **market** | 30 | Core industry in [YOUR ICP INDUSTRIES] = 30. A neighbouring industry with the same buyer = 15. Anything else or unknown = 0 |
| **size** | 20 | Inside [YOUR ICP COMPANY SIZE] = 20. Outside, but within 50% of the range = 8. Further out or unknown = 0 |
| **buyer** | 15 | Someone with a title in [YOUR ICP TITLES] works there = 15. Only a related title = 8. Nobody found or unknown = 0 |
| **heat** | 20 | Signal tier from the Signals tab: Hot = 20, Warm = 13, Watch = 6 |
| **momentum** | 8 | Headcount growing or 3+ open roles = 8. Flat = 4. Shrinking, or layoffs on record = 0 |
| **stack** | 7 | Uses a tool that works alongside [YOUR OFFER] = 7. Uses one of [YOUR COMPETITORS] = 4. Unknown or unrelated = 3 |

If the Playbook adds a line (geography, revenue, funding stage), score it the way the Playbook says and take its points from the line the Playbook names. If the Playbook adds nothing, use these six lines only.

## 4. Tiers

| Score | Tier | What happens next |
|---|---|---|
| 75 to 100 | **A** | Buying committee up to 3 people |
| 55 to 74 | **B** | Buying committee up to 2 people |
| 40 to 54 | **C** | Written to Accounts, no lookups this run. Rescored when a new signal lands |
| below 40 | **DQ** | Written with the reason, no lookups |

Thin data limit: if both market and size are unknown, the account cannot rise above Tier C. Set status `needs data` so a human can fill the gap.

## 5. Output contract

One Accounts row per account:

| Column | Value |
|---|---|
| id | `ACC-YYYYMMDD-NN` |
| bot | `List Bot` |
| timestamp | run time, ISO 8601 |
| source_link | the main firmographic source (Apollo record or website URL) |
| signal_ids | the Signals row ids for this account |
| account | company name |
| domain | website domain |
| industry / headcount / location | as found, or `unknown` |
| fit_score | 0-100 |
| tier | A, B, C or DQ |
| reasons | one short phrase per line, see below |
| status | `new`, `needs data`, `rejected` or `stacked` (`buying-committee` may set `no buyer found`) |

The `reasons` cell shows all six lines and the total, so a human can see the whole score at a glance:

```
market 30 (B2B SaaS, core) · size 20 (140 staff) · buyer 15 (VP Sales found) · heat 20 (Hot) · momentum 8 (6 open roles) · stack 3 (unknown) = 96 A
```

Chat summary, best first:

```
Accounts: 6 scored (2 A, 2 B, 1 C, 1 DQ)
1. <Account> (<domain>) · A · 96 · signals SIG-..., SIG-...
DQ: <Account>, current customer (HubSpot)
```

Then set each processed Signals row to status `listed`. The Accounts row's `signal_ids` links them back.

## Rules

- Unknown is 0 points and the word `unknown`. Never fill a firmographic from memory.
- Never nudge a line to push an account over a tier boundary.
- Budget: at most 15 accounts scored per run, hottest signal first. Report the rest as `carried to next run`. Apollo calls here count toward the run's 25 Apollo calls, shared with `buying-committee`.
