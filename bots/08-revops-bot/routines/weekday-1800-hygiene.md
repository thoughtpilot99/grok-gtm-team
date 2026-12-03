# Weekday 18:00 CRM hygiene and deliverability

Schedule: **every weekday at 6:00 PM local**. Owning bot: RevOps Bot.

Runs after the last Sales Bot check of the day, so the day's approvals, replies and calls are in.

Paste the text below when you create the routine.

---

Every weekday at 6:00 PM local, run CRM hygiene and the deliverability watch.

Budget: at most 50 touches logged, 20 safe field fills, 15 proposals, 1 report.

1. Read the Playbook at [YOUR PLAYBOOK URL]: Safe CRM fields, Deliverability limits, skip list, Corrections log. The Corrections log wins over these instructions.
2. Check the CRM (HubSpot or Attio), the GTM Board at [YOUR GTM BOARD URL] and Instantly are readable. Record any that are not as `FAILED: <connector>`.
3. Unsubscribes first: list every unsubscribe Sales Bot handed off today and propose the CRM "do not contact" flag. Hand them to Outbound Bot for suppression.
4. Run `skills/crm-hygiene/SKILL.md`: log approved and sent touches, find duplicates, missing fields and stale deals. Apply only safe field updates listed in the Playbook. Propose everything else.
5. Run `skills/deliverability-watch/SKILL.md`. If any limit hits "pause recommended", post the alert in the Revenue room at once.
6. Post one RevOps message: unsubscribes, logged, applied, proposals, deliverability, FAILURES.
7. Hand off: proposals and alerts to GTM Chief, bounced contacts to List Bot, stale deals with fresh replies to Sales Bot.
8. If nothing to log, fix or flag and every check ran, post exactly `RevOps Bot: CRM clean, deliverability inside limits, nothing to log.`

Never delete, merge or archive a CRM record. Never pause or resume a campaign or inbox. Never change stage, owner, amount or close date. A human acts on the proposals.
