# Weekday every-2-hours sales check

Schedule: **every 2 hours on weekdays, 8:00 to 18:00 local** (8:00, 10:00, 12:00, 14:00, 16:00, 18:00). Owning bot: Sales Bot.

Paste the text below when you create the routine.

---

Every 2 hours on weekdays from 8:00 to 18:00 local, run the sales check.

Budget per run: at most 25 replies classified, 5 call briefs, 5 SPICED notes with follow-ups, 5 no-show rescues. If there are more, do the oldest first and say how many are left.

1. Read the Playbook at [YOUR PLAYBOOK URL]: offer, proof, voice, Objections, skip list, Corrections log. The Corrections log wins over these instructions.
2. Check Gmail is readable and Calendar is readable. If either is not, post `FAILED: <connector> not readable` and stop. Never report "no new replies" after a failed check.
3. Replies: run `skills/reply-triage/SKILL.md` on every new reply since the last check. Unsubscribes first: flag them at once and hand them to RevOps Bot. Post interested replies and questions in the Revenue room right away.
4. Calls in the next 24 hours with no brief: run `skills/call-prep/SKILL.md`.
5. Calls that ended since the last check: if notes or a transcript exist, run `skills/spiced-notes/SKILL.md`, then `skills/follow-up-writer/SKILL.md`. If not, ask the human for notes.
6. Calls whose start time passed more than 10 minutes ago where the guest did not join: run `skills/no-show-rescue/SKILL.md`. Cancel any queued Touch 2 where the guest has since replied.
7. Write every item to the GTM Board at [YOUR GTM BOARD URL] (Replies or Drafts tab) and save email drafts in Gmail, unsent.
8. Hand off: drafts and briefs to GTM Chief, unsubscribes, meetings and call outcomes to RevOps Bot, referrals to List Bot, "not now" dates to Outbound Bot.
9. If nothing new, post exactly `Sales Bot: no new replies or calls since the last check.`

Never send an email, reply, invite or calendar change. Never update the CRM. A human sends.
