# Weekday 8:00 morning brief

Schedule: **every weekday at 8:00 AM local**. Owning bot: GTM Chief.

Run it after the other bots' early runs (Signal Bot and List Bot run before 8:00) so their handoffs are in.

Paste the text below when you create the routine.

---

Every weekday at 8:00 AM local, run the morning brief.

Budget: 1 brief, at most 20 approval items, at most 40 GTM Board rows opened.

1. Read the Playbook at [YOUR PLAYBOOK URL], including the Corrections log. The Corrections log wins over these instructions.
2. Read the Demand room and the Revenue room since the last brief. Collect every `HANDOFF to` line and every failure message.
3. Open each handed-off id on the GTM Board at [YOUR GTM BOARD URL]. Use the row as the truth. Drop rows already approved, edited, skipped or sent.
4. Hold back any row that breaks the Playbook (skip list, outside the ICP, unlisted proof, unsubscribed contact) and say why.
5. Follow `skills/morning-brief/SKILL.md`: one message, one numbered approval list, ordered by what goes stale first, each item with its board id and source link.
6. List failures in a separate FAILURES block. A bot that did not report counts as a failure. A failed search is never "nothing new".
7. If there are no items and no failures, post exactly `Morning brief: nothing new since yesterday. All bots ran.` and stop.
8. When the human answers by number, write approved / edited / skipped to the board, hand approved ids back to the owning bots, and send every approved id to RevOps Bot for logging.
9. If an answer contains a rule, run `skills/playbook-keeper/SKILL.md`.

Do not send, post, reply, DM, email or enroll. Do not mark anything approved that the human did not approve here.
