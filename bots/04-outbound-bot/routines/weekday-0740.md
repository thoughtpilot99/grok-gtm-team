# Weekday 7:40 AM outbound drafts

Paste this when you create the routine on the Outbound Bot.

Schedule: **every weekday at 7:40 AM local**. Owning bot: Outbound Bot.

Runs after List Bot has added the morning's contacts, so the drafts are ready when the GTM Chief reviews.

---

Every weekday at 7:40 AM local, run Outbound Bot.

Budget for this run: at most 25 contacts, at most 1 source-link check per contact, at most 15 minutes. If more contacts are waiting, take the oldest first and leave the rest for tomorrow. Say how many were left.

1. Read the Playbook at [YOUR PLAYBOOK URL]: ICP, offer, voice, proof, accounts to skip, Corrections log. The Corrections log wins over these steps.
2. Open the GTM Board at [YOUR GTM BOARD URL]. In the Contacts tab, find rows with no draft yet in the Drafts tab. Skip anyone on the skip list, anyone in the Replies tab, and anyone whose company is in [YOUR COMPETITORS].
3. For each contact, load its signal row (Signals tab) and account row (Accounts tab). If the signal id is missing or the signal is older than 90 days, do not draft; list the contact for List Bot.
4. Run `skills/personalization/SKILL.md` to get the first line from the real signal.
5. Run `skills/sequence-writer/SKILL.md`: 4-step email sequence, ATL or BTL by title. Use only facts from the Playbook, the signal row and the contact row.
6. If the contact has a LinkedIn URL, run `skills/linkedin-sequence/SKILL.md`: connection note plus 2 messages. For LinkedIn engager signals (`li-*`), LinkedIn goes first and the email steps start 5 days later.
7. Run `skills/copy-check/SKILL.md` on every draft. Fix once. Still failing: status `blocked` with the reason.
8. Write one row per step to the Drafts tab: id, bot = Outbound Bot, timestamp, contact id, signal id, channel (email or linkedin), step, subject, body, source links, status = `needs approval` or `blocked`.
9. Only if Instantly is connected: create or update an Instantly campaign named `DRAFT <date> Outbound Bot` with the email steps, and leave it as a draft or paused. Only if HeyReach is connected: do the same with the LinkedIn steps, paused. Do not add leads to an active campaign. Do not start, resume or schedule anything. If neither is connected, skip this step and say `not loaded: no sequencer connected`.
10. Post in the group chat, one line:
    `HANDOFF to GTM Chief: <n> drafts ready for approval (ids ...)`
    Then one line: `copy-check: <n> checked, <n> pass, <n> fixed, <n> blocked | loaded: Instantly yes/no, HeyReach yes/no`.
11. If any contacts need fixing, post: `HANDOFF to List Bot: <n> contacts need a fix (ids ...)` with the reason per id.
12. If there were no new contacts, post exactly `Outbound Bot: no new contacts since the last run.` and stop.
13. If the Sheet, the Playbook or a sequencer failed, post `Outbound Bot: run failed at <step>: <error>`. Never report a failure as "no new contacts".

Never send an email or a LinkedIn message, never enroll anyone, never launch a campaign. Drafts only. A human approves.
