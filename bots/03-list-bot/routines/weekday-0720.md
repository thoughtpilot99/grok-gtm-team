# Weekday 7:20 AM list run

Paste this when you create the routine on the List Bot.

Schedule: **every weekday at 7:20 AM local**. Owning bot: List Bot.

Runs after Signal Bot (7:00 AM). If Signal Bot's handoff is not in the group chat yet, read the Signals tab anyway: rows with status `new` are the work.

---

Every weekday at 7:20 AM local, run List Bot.

1. Read the Playbook at [YOUR PLAYBOOK URL]: ICP, offer, accounts to skip and the Corrections log. The Corrections log wins over these steps.
2. Read the GTM Board at [YOUR GTM BOARD URL]: Signals rows with status `new` (Hot first, then Warm), and the Accounts and Contacts tabs to skip anything already listed.
3. If there are no new Signals rows, reply with exactly `No new signalled accounts since the last run.` and stop.
4. Run `skills/account-scoring/SKILL.md` on each account. Write one Accounts row per account with its fit score, tier and reasons. Set the processed Signals rows to `listed`.
5. For Tier A and B accounts only, run `skills/buying-committee/SKILL.md`. Up to 3 people for Tier A, up to 2 for Tier B. The person in the signal goes first.
6. Run `skills/email-verify/SKILL.md` on every picked person. Verified emails only. Never guess an email.
7. Write one Contacts row per person. Every row has an id, `List Bot`, a timestamp and a source link.
8. Post a short summary in the group chat: accounts by tier, contacts by email status, catch-all contacts that need a human ok, and any connector that was skipped or failed.
9. Post the handoff with the `ready` contacts only:
   `HANDOFF to Outbound Bot: <n> new contacts (ids CON-..., CON-...)`
10. If no contact ended up `ready`, say so in one line, for example `0 ready contacts: 3 accounts scored C, 2 contacts catch-all.` Do not post an empty handoff.
11. If any connector failed or ran out of credits, say which one and what was skipped. Never report "nothing new" for a failed lookup.

Budget for this run:
- at most 15 accounts scored (the rest carry to the next run)
- at most 25 Apollo calls (organization and people lookups together)
- at most 25 email find calls and 25 verify calls (Prospeo or LeadMagic)
- stop the step that hits its budget, finish the rest, and say which budget was hit

Approval boundary: never send, email, connect, follow, DM or enroll anyone, and never write to the CRM. The bot builds the list. Outbound Bot drafts. A human approves.
