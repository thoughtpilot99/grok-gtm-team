---
name: waste-finder
description: Find ad spend that is producing nothing. Spend with no result, bad search terms, bad placements, off-ICP audiences, and audiences that overlap. Use on the Monday ads run, or when the human asks "where are we wasting ad money", "check search terms", "audit our ads". Read-only. Proposes changes, never makes them.
---

# Waste finder

The question for every line of spend is simple: did this money reach a buyer who could say yes? When the answer is no, name the line and the one change a human should make by hand.

Connectors (read-only): LinkedIn Ads, Google Ads and Meta Ads exports as CSV or Google Sheets, or a read-only connector if one is attached. Google Sheets for the GTM Board.

If a connector or export is missing:
- No export for a platform: report `FAILED: no <platform> export newer than <date>` and skip that platform. Do not say "no waste".
- Export older than 8 days: use it, but mark every finding from it `stale export (<date>)`.
- No platform at all: stop and post the failure. Ask the human to drop this week's exports in the shared folder.

## Step 1. Collect the reports

Look for these, for the last 7 days and the last 28 days:

| Platform | Reports |
|---|---|
| LinkedIn | campaign, ad, and the demographics breakdown (company, job title, seniority) |
| Google | campaign, search terms, placements (Display, YouTube, Performance Max where shown) |
| Meta | campaign, ad set, placement breakdown |

List the file name and date range of each report you open. That list goes at the top of the output, so the human can check your work.

## Step 2. Set the lines

Take the lines from "Ads thresholds" in the Playbook. Where a line is missing, use the default below and write `using default thresholds`. These are starting points the human tunes. They are not benchmarks.

| Line | Default |
|---|---|
| Target cost per result | from Playbook; if missing, ask once and use `unknown` |
| No-result spend | spend of 2x target cost per result with zero results |
| Minimum to judge | 1,000 impressions or 7 days live, whichever comes later |
| Off-ICP share | more than 30 percent of spend or impressions outside the ICP |
| Overlap | two live audiences sharing more than 25 percent of accounts or members |

With no target cost per result, you cannot draw the no-result line. Rank those items by spend alone and say so.

## Step 3. Sort before you judge

Put every campaign, ad set and ad into one of two piles:
- **Judgeable:** past the minimum to judge.
- **Too early:** not past it yet. These get listed by name and nothing else. No pause proposal, however bad they look.

Only the judgeable pile goes through the leak checks.

## Step 4. Five leak checks

Each check asks one question. A yes is a finding.

**Leak 1. Paid and got nothing.** Is the item past the no-result spend line with zero results? "Result" means whatever the campaign is built for: conversions, or leads if leads are the goal.

**Leak 2. Wrong search intent (Google).** Did a search term take spend and convert nothing, while signalling someone who is not buying? Typical tells: people hunting for jobs, pay, courses, free stuff or templates; students; a category word read in a different sense; a name from [YOUR COMPETITORS] when the Playbook says not to bid on competitors. The fix is a negative keyword. State the word, the match type (exact or phrase) and where it lives (campaign or account).

**Leak 3. Wrong place (Google Display, YouTube, Meta Audience Network).** Did a placement take spend and return nothing? Watch for mobile games and apps, content for children, and sites built only to show ads. The fix is an exclusion. Copy the exact placement URL or app id from the report.

**Leak 4. Wrong people (LinkedIn demographics, Meta breakdowns).** Is more than the off-ICP share going to titles, seniorities, company sizes or industries outside [YOUR ICP TITLES], [YOUR ICP COMPANY SIZE], [YOUR ICP INDUSTRIES]? Also flag:
- any skip-list company (customer, competitor, our own) that got impressions,
- Audience Expansion or a similar broadening switch that is on, unless the Playbook says it should be.
The fix is the exclusion to add or the switch to turn off.

**Leak 5. Bidding against ourselves.** Do two live campaigns aim at the same company list or the same title set? Read the exported audience definitions or the demographics report. If neither shows the definitions, write `overlap not checked: no audience export`. The fix names which campaign keeps the audience and which one excludes it.

## Step 5. Rank and cap

Money at stake is the 28-day spend on the leaking item. Sort by it, highest first, and keep 10. On a tie, wrong-people and skip-list findings go first, because they also put the wrong face in front of a customer or competitor.

One finding means one change. Several negatives can share a line only when one action covers them all.

## Step 6. Output format

```
ADS WASTE, week of <date>
Reports used: linkedin_campaigns_2026-03-01_to_2026-03-07.csv, google_search_terms_...csv
Thresholds: Playbook (target cost per result: from Playbook)

1. [Google] Search term "free crm template" (campaign "Brand+Category")
   Spend 28d: from report. Results: 0.
   Proposal: add "free" as a phrase negative at account level.
2. [LinkedIn] Campaign "Tier A awareness": share of impressions to seniority "Entry" is above the off-ICP line.
   Proposal: exclude seniority Entry and Training.
3. [LinkedIn] Customer account on skip list got impressions.
   Proposal: add the account to the campaign exclusion list.

Too early to judge: <campaign names>
Not checked: Meta (no export since <date>)
```

This block is format only. Copy every number from the report. Never estimate.

Write each numbered finding as one row on the Drafts tab: channel `ads`, the finding in `subject`, the proposal in `body`, the report file name in `source_link`, status `needs approval`. Then post `HANDOFF to GTM Chief: <n> new ads proposals (ids DRF-...)`.

If every check ran and nothing fired, post the quiet line from the profile: `Ads Bot: no waste or fatigue found in the last 7 days.`

## Rules

- Read-only. Never pause, edit, add a negative or change anything in the platform.
- Copy numbers as they appear. No rounding.
- A missing export is a failure, never a clean week.
- The Corrections log in the Playbook beats this file.
