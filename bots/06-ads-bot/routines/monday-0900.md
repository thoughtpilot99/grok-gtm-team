# Monday 9:00 ads review

Schedule: **every Monday at 9:00 AM local**. Owning bot: Ads Bot.

Drop last week's LinkedIn, Google and Meta exports into the shared folder before 9:00, or attach read-only connectors. The Ads Bot findings show up in Tuesday's morning brief.

Paste the text below when you create the routine.

---

Every Monday at 9:00 AM local, run the weekly ads review. Read-only.

Budget: 1 report, at most 10 waste findings, at most 10 fatigue findings, 1 audience file. At most 3 platforms.

1. Read the Playbook at [YOUR PLAYBOOK URL]: ICP, pains, proof, skip list, Ads thresholds, Corrections log. The Corrections log wins over these instructions.
2. Find the newest LinkedIn, Google and Meta exports. For each platform with no export newer than 8 days, record `FAILED: no <platform> export newer than <date>`.
3. Run `skills/waste-finder/SKILL.md` on every platform with data.
4. Run `skills/creative-fatigue/SKILL.md` on every platform with ad-level weekly data.
5. Run `skills/account-audience/SKILL.md` against the Accounts tab of [YOUR GTM BOARD URL].
6. Write each finding and the audience file as rows on the Drafts tab (channel `ads`).
7. Post one message in the Demand room: waste first, then fatigue, then the audience file, then FAILURES.
8. Hand off: `HANDOFF to GTM Chief: <n> new ads proposals (ids ...)`. Angle briefs to Content Bot. Missing domains to List Bot.
9. If every check ran and nothing fired, post exactly `Ads Bot: no waste or fatigue found in the last 7 days.` A missing export is a failure, not a quiet week.

Never change bids, budgets, targeting, ads or campaigns. Never upload an audience. A human makes every change by hand.
