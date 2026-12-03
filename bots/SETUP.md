# Set up your 8-bot GTM team

8 Grok bots that run your whole GTM for [YOUR COMPANY]: find buyers, reach them, answer them, report results. Drafts only. A human approves every send.

Time: about 20 minutes with the GTM Chief guiding you (`team-install`), or about 45 by hand. Needs a Grok plan that includes Grok Bot (Premium, Super or Ultra on X, or a SuperGrok tier).

## 1. The two shared files (10 minutes)

Every bot reads and writes the same two files. Bot memory is private, so this is how the team shares one brain.

1. **Playbook.** `PLAYBOOK.md` at the root of your repo. Your bots read it at /workspace/gtm-team/PLAYBOOK.md (see `SETUP-GUIDE.md`). Check it, fix anything wrong, and add the proof you want the bots to use.
2. **GTM Board.** Upload `board/GTM-Board.xlsx` from the repo to Google Drive and open it with Google Sheets: these 6 tabs and columns are already in it (it is generated from the table below; rebuild with `node bin/gtm.js board`). Share it as Editor with your bots' account and paste the link into the Playbook. This link is your GTM Board URL: [YOUR GTM BOARD URL]

| Tab | Columns |
|---|---|
| Signals | id, bot, timestamp, source_link, signal_type, account, domain, person, title, x_handle, linkedin, evidence, signal_date, why_now, score, tier, stack_ids, email, email_status, status |
| Accounts | id, bot, timestamp, source_link, signal_ids, account, domain, industry, headcount, location, fit_score, tier, reasons, status |
| Contacts | id, bot, timestamp, source_link, account_id, signal_ids, name, title, role, line, linkedin, x_handle, email, email_status, email_source, verified_at, status |
| Drafts | id, bot, timestamp, source_link, channel, step, contact_id, signal_id, recipient, subject, body, grade, status |
| Replies | id, bot, timestamp, source_link, contact_id, channel, category, summary, draft_answer, status |
| Scoreboard | week, bot, produced, approved, skipped, replies, meetings, pipeline, est_cost, verdict |

Ids look like `SIG-20261203-01`, `ACC-...`, `CON-...`, `DRF-...`, `REP-...`, `SCO-...`. Do not add sample rows: an empty tab is correct on day one.

Status values, by tab:
- **Signals:** new, watch (waiting for a second signal), listed (handed to List Bot), failed
- **Accounts:** new, needs data, stacked, handed_off, no buyer found, rejected, skipped, failed
- **Contacts:** ready, catch-all, no email, rejected, handed_off
- **Drafts:** needs approval, blocked, approved, edited, skipped, sent_by_human, failed. Channel is one of email, linkedin, x-reply, x-dm, post, ads, crm.
- **Replies:** new, needs approval, approved, edited, skipped, sent_by_human


## 2. Connect your tools (10 minutes)

Connect them once at the account level. See `connectors.md` for what each bot uses. Start with the four that matter most: **X**, **Google Sheets/Docs**, **Gmail + Calendar**, **Slack**. Everything else is optional; a bot without its tool says so and skips that step.

## 3. Create the 8 bots (15 minutes)

Create each bot and connect it to the repo with the install message in `SETUP-GUIDE.md` (step 2). The bot reads its `PROFILE.md`, saves its skills and creates its routines.

| Folder | Bot | Room |
|---|---|---|
| `01-gtm-chief` | GTM Chief | Both |
| `02-signal-bot` | Signal Bot | Demand |
| `03-list-bot` | List Bot | Demand |
| `04-outbound-bot` | Outbound Bot | Demand |
| `05-content-bot` | Content Bot | Demand |
| `06-ads-bot` | Ads Bot | Demand |
| `07-sales-bot` | Sales Bot | Revenue |
| `08-revops-bot` | RevOps Bot | Revenue |

## 4. Make the two rooms

A Grok group chat holds up to 6 bots, so the team works in two rooms:

- **Demand room:** GTM Chief, Signal Bot, List Bot, Outbound Bot, Content Bot, Ads Bot (6).
- **Revenue room:** GTM Chief, Sales Bot, RevOps Bot, and you.

Handoffs are posted in the room as one line: `HANDOFF to <Bot>: <n> new <items> (ids ...)`. You can read the whole day's work as a conversation.

## 5. Turn on the routines (5 minutes)

Paste each file in `routines/` into a routine on its bot.

| Time (weekdays) | Bot | Does |
|---|---|---|
| 07:00 | Signal Bot | Buyers on X, engagers on LinkedIn and your top signals, to Signals |
| 07:20 | List Bot | Accounts, buying committee, verified emails |
| 07:40 | Outbound Bot | Email and LinkedIn drafts |
| 07:40 | Content Bot | 3 post drafts from what buyers said on X |
| 08:00 | GTM Chief | One brief, one numbered approval list |
| Every 2 hours | Sales Bot | Replies sorted and answered as drafts, call prep |
| 18:00 | RevOps Bot | CRM upkeep, deliverability check |
| Monday 07:30 | GTM Chief | Weekly plan and budgets |
| Monday 09:00 | Ads Bot | Wasted spend, tired creative, account audience file |
| Friday 16:00 | RevOps Bot | Scoreboard: what each bot produced and cost |

## 6. Day 1

Tell GTM Chief: `Run day-one-setup for [YOUR WEBSITE]`. It checks the Playbook, fills the Board, and proposes your first week.

## Rules every bot follows

- **A human approves every send.** Bots draft, load drafts as paused, and never send, post, DM, enroll, launch, change budgets or delete records.
- **One approval list.** Approval cards in Grok expire after about 30 minutes, so GTM Chief collects everything into one 8:00 list you answer in one go: `approve 1,3,4  edit 2: ...  skip 5`.
- **No news, no message.** A bot with nothing new posts one quiet line.
- **Failures are failures.** A search that errored or ran out of credits is reported as a failure, never as "nothing new".
- **Nothing invented.** Every person, post, number and why-now links to its source.
- **Budgets.** Every routine draws on one weekly usage pool. Each routine states its own cap. If the pool runs low, pause Content and Ads first.
- **The Corrections log wins.** When you correct a bot, GTM Chief writes the rule into the Playbook, and every bot obeys it from the next run.
