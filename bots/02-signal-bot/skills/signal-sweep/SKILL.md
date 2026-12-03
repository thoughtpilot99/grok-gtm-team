---
name: signal-sweep
description: Sweep for company and people buying signals (funding, hiring incl. sales roles, new execs and job changes, tech adoption or removal, competitor complaints, expansion) at ICP accounts, using Grok X and web search, TheirStack, PredictLeads and Apollo. Use when the routine runs, or when the operator asks who raised, who is hiring, who has a new leader or who is changing tools. Only sweeps the signal types in [YOUR TOP SIGNALS]. Never invent a company, a number or a why-now.
---

# Signal sweep

A signal is a dated, public change at an account that makes [YOUR OFFER] more urgent than it was last month. You look for those changes, prove each one with a link, and write one row per signal. Score with `signal-scoring` before writing.

## 1. Before you search

From the Playbook, pull [YOUR TOP SIGNALS], [YOUR ICP INDUSTRIES], [YOUR ICP COMPANY SIZE], [YOUR ICP TITLES], [YOUR COMPETITORS], [YOUR PAINS], the skip list, the champions list and the Corrections log.

Sweep **only** the keys named in [YOUR TOP SIGNALS]. If that list is empty, ask the operator to pick 2 to 4 keys from the cards below and stop.

`x-ask`, `x-switch` and `x-pain` are signal keys too, but `hand-raiser-hunt` runs them, not this sweep. `li-ask`, `li-competitor-engager` and `li-engager` run in `linkedin-engagers`. The keys are the same in the Playbook, the CLI (`src/catalog/signals.js`) and the Signals tab.

## 2. Signal cards

Each card says what to accept, what to throw away, and where to look first and second. Use the key exactly as written.

### Money

| Key | Accept | Throw away | Look first | Then |
|---|---|---|---|---|
| `funding` | a priced round, seed or later, announced in the last 90 days | rumors, grants, debt with no stated growth plan | PredictLeads financing events | Grok web search for the announcement, Grok X search for the founder's post |
| `expansion` | a new region, office, product line or an acquisition | press that changes nothing about scope | PredictLeads news events | Grok web search |
| `new-product` | a new product or service launched in the last 60 days | changelogs and small feature updates | Grok X search for the launch post | PredictLeads news events |

### Hiring

| Key | Accept | Throw away | Look first | Then |
|---|---|---|---|---|
| `hiring-sales` | at least one open SDR, BDR, AE, sales or growth role | "always hiring" pages, recruiter reposts | TheirStack jobs, posted in the last 30 days, filtered to ICP size and industry | PredictLeads job openings |
| `hiring-function` | open roles in the function [YOUR OFFER] supports | roles with no link to [YOUR OFFER] | TheirStack jobs | PredictLeads job openings |

### People

| Key | Accept | Throw away | Look first | Then |
|---|---|---|---|---|
| `new-exec` | a leader in our buyer function who started in the last 90 days | a promotion inside the same team with the same scope | PredictLeads news events | Grok X search for "excited to join" or "started as" with [YOUR ICP TITLES] |
| `job-change` | someone on the Playbook champions list moved to an ICP account | anyone not on that list | Apollo people search by name, current employer and start date | Grok web search to confirm |

### Stack

| Key | Accept | Throw away | Look first | Then |
|---|---|---|---|---|
| `tech-adoption` | the account started using a tool that sits next to ours | tools with no link to [YOUR OFFER] | TheirStack technographics (first seen date) | job posts that name the tool |
| `tech-removal` | the account dropped one of [YOUR COMPETITORS] or a tool we replace | one missing script tag and nothing else | TheirStack technographics (last seen date) | job posts that name the replacement |
| `website-change` | a relaunched site, a new pricing page or new positioning | blog posts, small copy edits | Firecrawl: compare home and pricing pages with the last saved copy | Grok web search for a relaunch note |

### Pressure and presence

| Key | Accept | Throw away | Look first | Then |
|---|---|---|---|---|
| `competitor-complaint` | a person at an ICP account complains in public about one of [YOUR COMPETITORS] | reviews you cannot tie to a company | Grok X search with the competitor name next to words like "frustrated", "support", "cancelled" | Grok web search for public reviews with a named company |
| `layoffs` | announced layoffs or a restructuring in the last 60 days | rumors with no named source | Grok X search and web search for the company | PredictLeads news events |
| `event` | a named person at an ICP account speaks at or attends an event in our category | attendee lists with no named person | Grok X search and web search | PredictLeads news events |

Filter every source to [YOUR ICP INDUSTRIES] and [YOUR ICP COMPANY SIZE] when the tool allows it. Check the rest by hand before you write a row.

**If a connector is not connected,** skip the keys that need it and say so in the run report: `skipped: hiring-sales (TheirStack not connected, PredictLeads not connected)`. Use the second source only if it is connected. Never fill a gap from memory.

**If a connector errors,** report `failed: <key> (<tool> <error>)`. A failed source is never "nothing new".

Budget: at most 30 data-provider calls per run (TheirStack, PredictLeads, Apollo together) and 10 Grok searches. Spend them on the keys listed first in [YOUR TOP SIGNALS].

## 3. Prove it before you keep it

A candidate becomes a row only when all five answers are yes:

1. **Seen?** You opened the source yourself and it says what the row will say.
2. **Fits?** The company is in [YOUR ICP INDUSTRIES] and [YOUR ICP COMPANY SIZE], or the data is `unknown` and flagged as such.
3. **Allowed?** It is not on the skip list, not a competitor and not a current customer.
4. **Fresh?** The signal date is inside the window for its key in `signal-scoring`.
5. **New?** The Signals tab has no row for the same account and key in the last 30 days. If it has one, add the new evidence to that row's `stack_ids` and do not write a second row.

## 4. Write the why-now

A why-now has two halves joined in one line: **what happened, with its date** and **what that change forces the account to do next**. Both halves must come from the evidence.

Ways to find the second half:
- Money arriving or scope growing means a target that the current setup was not built for.
- People arriving means someone new is choosing how the work gets done.
- Roles opening means a gap the company has already admitted to.
- Tools coming or going means a decision is open right now and will close soon.
- Public frustration means the pain is already in their own words.

Good: `Raised a Series B on Nov 18 and has 4 open SDR roles: they are building an outbound team from scratch.`
Weak: `Likely looking to scale.` (no evidence) or `Great time to reach out!` (no change named)

## 5. Output contract

Write one Signals row per kept signal, using the same columns as `hand-raiser-hunt`:

`id` (`SIG-YYYYMMDD-NN`), `bot` (`Signal Bot`), `timestamp`, `source_link`, `signal_type` (key from the cards), `account`, `domain`, `person` (if the signal is about a person, else empty), `title`, `x_handle`, `linkedin` (profile URL if known, else empty), `evidence` (quote or fact, under 200 characters), `signal_date`, `why_now`, `score`, `tier`, `stack_ids`, `email` (empty), `email_status` (empty), `status` (`new` or `watch`).

Cap: at most **12** sweep rows per run, highest score first. Then post a short summary in the chat:

```
Sweep: 7 signals on 5 accounts (2 Hot, 4 Warm, 1 Watch)
1. Acme Inc (acme.com) · Hot · 73 · funding + hiring-sales + new-exec
   Raised a Series A on Nov 12, opened 3 SDR roles, new VP Sales started Oct 28.
   Links: <source 1>, <source 2>
Skipped: tech-removal (TheirStack not connected)
```

The account name above only shows the layout. Never write a sample row to the Board.

## Rules

- Do not message, follow, connect with or email anyone found here.
- No number, date or name that is not in the source.
- If a fact is unknown, write `unknown`.
