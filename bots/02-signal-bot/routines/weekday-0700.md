# Weekday 7:00 AM signal run

Paste this when you create the routine on the Signal Bot.

Schedule: **every weekday at 7:00 AM local**. Owning bot: Signal Bot.

Runs before List Bot (7:20 AM), so the list is built from this morning's signals.

---

Every weekday at 7:00 AM local, run Signal Bot.

1. Read the Playbook at [YOUR PLAYBOOK URL]: ICP, offer, proof, accounts to skip, [YOUR TOP SIGNALS] and the Corrections log. The Corrections log wins over these steps.
2. Read the Signals and Accounts tabs of the GTM Board at [YOUR GTM BOARD URL] so you skip anything already found and can stack on older signals.
3. Run `skills/hand-raiser-hunt/SKILL.md`: X search, Latest, last 24 hours, ask / switch / pain. Buyers only. At most 8 rows.
4. Run `skills/linkedin-engagers/SKILL.md`: people who commented on or liked posts from the Playbook's LinkedIn watchlist in the last 7 days, plus LinkedIn ask posts. Buyers only. At most 10 rows. If the LinkedIn connector is not connected, say so and go on.
5. Run `skills/signal-sweep/SKILL.md` for the signal types in [YOUR TOP SIGNALS] only. At most 12 rows.
6. Run `skills/signal-scoring/SKILL.md` on everything found. Stack per account. Set each row to Hot, Warm or Watch.
7. Write the rows to the Signals tab. Every row has an id, `Signal Bot`, a timestamp and a source link.
8. Run `skills/hand-raiser-reply/SKILL.md` for the top 3 hand-raisers. Write the drafts to the Drafts tab with status `needs approval`.
9. Post a short summary in the group chat: hand-raisers, LinkedIn engagers, sweep signals by tier, and any source that was skipped or failed.
10. Post the handoff, listing Hot rows first, then Warm. Watch rows are not handed off.
   `HANDOFF to List Bot: <n> new signals (ids SIG-..., SIG-...)`
11. If nothing new survives and every source worked, reply with exactly `No new signals since the last run.` and stop. Do not pad with old names.
12. If any search or connector failed or ran out of credits, say which one and why. Never report "nothing new" for a failed search.

Budget for this run:
- at most 10 Grok X searches for the hunt and 10 Grok searches for the sweep
- at most 30 data-provider calls (TheirStack, PredictLeads, Apollo together)
- at most 10 LinkedIn posts pulled and 3 LinkedIn post searches
- at most 6 email lookups (Prospeo or LeadMagic), top 3 hand-raisers only, one fallback try each
- stop the step that hits its budget, finish the rest, and say which budget was hit

Approval boundary: never post, reply, like, follow, DM, email or enroll anyone, on X or LinkedIn. Drafts only. A human approves.
