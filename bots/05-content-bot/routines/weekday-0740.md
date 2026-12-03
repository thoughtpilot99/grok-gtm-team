# Weekday 7:40 AM post drafts

Paste this when you create the routine on the Content Bot.

Schedule: **every weekday at 7:40 AM local**. Owning bot: Content Bot.

Produces 3 post drafts a day for the GTM Chief to approve. Topics Signal Bot logged on the Signals tab are fair game.

---

Every weekday at 7:40 AM local, run Content Bot.

Budget for this run: at most 12 X searches, at most 5 topics taken to the idea stage, 3 drafts written, one rewrite per draft, at most 15 minutes.

1. Read the Playbook at [YOUR PLAYBOOK URL]: ICP, offer, founder voice notes, proof, topics to avoid, Corrections log. The Corrections log wins over these steps.
2. Run `skills/x-trend-scan/SKILL.md`: X search, last 7 days, using [YOUR CATEGORY WORDS], [YOUR PAINS] and [YOUR COMPETITORS], excluding [YOUR EXCLUDE HANDLES]. Also read this week's rows on the Signals tab of the GTM Board at [YOUR GTM BOARD URL]. Do not use memory as a source.
3. Drop any idea drafted in the last 14 days (check the Drafts tab).
4. Pick the 3 best ideas. Mix platforms when the ideas allow it (for example 2 LinkedIn, 1 X).
5. For each, run `skills/post-writer/SKILL.md` in the founder's voice. Proof only from [YOUR PROOF].
6. Run `skills/post-grader/SKILL.md` on each draft. Pass at 8/10 or more after at most one rewrite. Otherwise drop it with the reason. If drafts are dropped and ideas 4 or 5 are left, you may write one replacement each, within the budget.
7. Write one row per passing draft to the Drafts tab: id, bot = Content Bot, timestamp, channel = post, step = LinkedIn or X, subject = idea, body, source links, grade, status = `needs approval`.
8. Only if Typefully is connected: save each passing draft in Typefully as a draft, with no schedule and no auto-publish. If not connected, skip this step and say `not loaded: Typefully not connected`.
9. Post in the group chat, one line:
   `HANDOFF to GTM Chief: <n> post drafts ready for approval (ids ...)`
   Then one line: `post-grader: <n> graded, <n> pass, <n> rewritten, <n> dropped | Typefully: yes/no`.
10. If the scan saw buyers asking for help, post: `HANDOFF to Signal Bot: <n> possible hand-raisers seen in the trend scan (links ...)`. Do not contact them.
11. If nothing new and worth writing survived, post exactly `Content Bot: no new post ideas since the last run.` and stop.
12. If X search, the Sheet or Typefully failed, post `Content Bot: run failed at <step>: <error>`. Never report a failure as "no new post ideas".

Never post, schedule, reply, like, repost, follow or DM. Never publish in Typefully. Drafts only. A human approves and posts.
