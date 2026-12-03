---
name: creative-fatigue
description: Spot ads that are wearing out (frequency rising while click-through falls) and propose a fresh angle from the Playbook's pains. Use on the Monday ads run, or when the human asks "are our ads tired", "CTR is dropping", "what creative should we refresh". Read-only. Never pauses or edits an ad.
---

# Creative fatigue

In a small B2B audience, the same few thousand people see an ad again and again. At some point they stop noticing it. This skill reads each ad's own weekly history, says which ones have gone stale, and writes a short brief for a new angle. A human decides and makes the change.

Connectors (read-only): LinkedIn Ads, Google Ads (Display, YouTube, Demand Gen) and Meta Ads exports with ad-level rows per week, or a read-only connector. The Playbook file.

If a connector or export is missing:
- No ad-level export with weekly rows: report `FAILED: need ad-level weekly export for <platform>`. A single 28-day total has no trend in it.
- Only one week of data: say `fatigue not checked: need at least 3 weeks`.

## Step 1. Build a weekly line per ad

For each live ad, lay out the last 4 weeks side by side:

| Field | Where it comes from |
|---|---|
| ad id and name, campaign or ad set | the export |
| impressions | the export |
| reach or unique members | the export, if the platform gives it |
| frequency | the platform's number, or impressions divided by reach |
| clicks and CTR | CTR is clicks divided by impressions |
| results | conversions or leads, whichever the campaign is built for |
| first live date | the export; tells you how old the creative is |

No reach in the export means no frequency. Work from creative age and the CTR line alone, and say that in the output.

Any week under 1,000 impressions for that ad is too thin. Put the ad under `too little data` and move on.

## Step 2. Read the signs

Take the lines from "Ads thresholds" in the Playbook. Where one is missing, use the default and write `using default thresholds`. Defaults are for tuning, not benchmarks.

| Sign | Default line | When it counts |
|---|---|---|
| F1 Frequency climbing | weekly frequency above 3 per person | in the latest week |
| F2 CTR falling | CTR down 25 percent or more vs the ad's own best week | in each of the last 2 weeks |
| F3 Both | F1 and F2 together | the clearest sign of wear |
| F4 Old creative | live 6 weeks or more with no new variant in the ad set | latest week |
| F5 Cost drift | cost per result up 30 percent or more vs the ad's first 2 weeks, targeting unchanged | latest 2 weeks |

Every comparison is the ad against itself. An outside average says nothing about your audience, so never use one.

Before calling a sign, rule out the boring causes. If the targeting, budget or bid changed in the same week, or the campaign was paused for part of it, the drop may not be the creative. Note it and grade one step lower.

## Step 3. Grade

| Grade | Signs | Proposal |
|---|---|---|
| Tired | F3, or F2 with F4 | rotate it out and brief a new angle |
| Watch | F1, F2 or F5 on its own | keep it running, get a variant ready |
| Fine | F4 only | queue a variant for next month |

## Step 4. Brief the new angle

Each Tired ad gets a brief, not finished copy. A new angle means a new reason to care. A new photo or color is not one.

The brief has four lines:
1. **Pain:** one from [YOUR PAINS] that this ad did not lead with.
2. **Proof:** one fact from [YOUR PROOF] with its source URL from the Playbook. If none fits, write `no proof` and leave it out.
3. **Format:** move to a different shape. Single image to document, carousel or short video, or the other way round.
4. **Audience:** who the campaign is for, from the export.

Check the Corrections log before you write. Banned words and claims apply to briefs too.

## Step 5. Output format

```
CREATIVE FATIGUE, week of <date>
Reports used: <file names and weeks>

Tired:
1. [LinkedIn] "Ad name" in "Campaign name". F3: frequency week 4 above line, CTR down vs best week 2 weeks running.
   Numbers: frequency w1..w4, CTR w1..w4 (from report).
   New angle brief: pain "<pain from Playbook>", proof "<fact>" (<source URL>), format: document instead of single image.

Watch:
2. [Meta] "Ad name". F5: cost per result up vs first 2 weeks.

Too little data: <ad names>
```

This block is format only. Every number comes from the export.

Write each Tired and Watch item as one row on the Drafts tab (channel `ads`, status `needs approval`). Send the briefs to Content Bot as topic ideas: `HANDOFF to Content Bot: <n> ad angle briefs (ids DRF-...)`. Send the report to GTM Chief: `HANDOFF to GTM Chief: <n> new ads proposals (ids DRF-...)`.

If every check ran and nothing fired, the waste-finder quiet line covers both skills: `Ads Bot: no waste or fatigue found in the last 7 days.`

## Rules

- Read-only. Never pause, edit, duplicate or publish an ad.
- A field that is not in the export is written `not in export`. Never fill it.
- No brief may use a claim that is not in the Playbook proof list.
