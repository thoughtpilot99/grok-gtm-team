<div align="center">

# 8 Grok bots that run your whole GTM

**Clone this repo. Connect it to Grok Bot. Every morning, 8 bots find your buyers, write your outreach, answer your replies and report what worked.**

You approve one list a day. Nothing is sent without you.

Free and open source, by **[Frontal](https://frontal.so)**, the GTM agency that has worked with 300+ companies and is one of six Clay Elite Studio Partners.

[Install](#install-about-20-minutes) · [The 8 bots](#the-8-bots) · [How they talk](#how-the-bots-work-together) · [What you need](#what-you-need) · [Day-1 script](#optional-the-day-1-script) · [Work with Frontal](#built-by-frontal)

</div>

---

## Why this exists

Most GTM teams don't lose deals for lack of tools. They lose them **between** tools:

- **Missed asks.** A founder posts "can anyone recommend an outbound agency?" on X, and nobody on your team sees it.
- **Slow follow-up.** A target account raises a round and posts three SDR jobs, and your first email goes out three weeks later.
- **Waiting replies.** Replies sit in an inbox for half a day.
- **No clear answer on Friday.** Nobody can say which channel, tool or person made pipeline.
- **Kits nobody sets up.** Free GTM kits are everywhere, but each one comes alone and takes a week to wire up, so most never get installed.

This repo is **one team that is already wired together**:
- A signal found at 7:00 becomes a contact at 7:20 and a draft at 7:40.
- You get one approval list at 8:00.
- On Friday you get a scoreboard of what each bot produced and what it cost.

## What a morning looks like

```
07:00  Signal Bot    Jane (Founder, Beta) asked on X for an outbound agency, 3h ago.
                     Acme posted 3 SDR roles this week.
07:20  List Bot      Acme fits: Tier A. VP Sales found, email verified.
07:40  Outbound Bot  4-step email sequence for Acme's VP Sales, opening with the hiring news.
07:40  Content Bot   Post draft: what Jane's question says about how agencies get picked.
08:00  GTM Chief     Today: 9 items to approve.
                     1. Reply to Jane on X   2. DM to Jane   3. Acme email 1 ...

You:   approve 1,2,3  edit 4: shorter  skip 5
```

Everything links back to its source: the post, the job listing, the press release. If a search fails, the bot says it failed. It never says "nothing new" to cover a failed search.

## The 8 bots

| | Bot | Room | What it does every day | Tools it uses |
|---|---|---|---|---|
| 01 | **GTM Chief** | Both | Day 1: reads your website and writes your Playbook. Daily: one 8:00 brief with one approval list. Weekly: picks the plays and budgets. Keeps the Corrections log. | Playbook, Google Sheets, Slack |
| 02 | **Signal Bot** | Demand | Finds buyers asking on X (asking for a recommendation, leaving a competitor, complaining about the problem you solve). Also catches funding, sales hiring, new leaders, champion job changes, tech changes and competitor complaints. Scores each by timing. | Grok X search, TheirStack, PredictLeads, Apollo |
| 03 | **List Bot** | Demand | Scores each signalled account against your ICP (Tier A, B, C), finds 1 to 3 decision makers and verifies their work emails. Never guesses an email. | Apollo, Prospeo or LeadMagic, Exa |
| 04 | **Outbound Bot** | Demand | Writes 4-step email sequences and LinkedIn notes that open with the real reason to reach out now. Checks every draft before you see it. Loads drafts as paused campaigns only. | Instantly or HeyReach |
| 05 | **Content Bot** | Demand | Finds what your buyers asked about and argued about on X this week, and turns it into 3 post drafts a day in your founder's voice. | Grok X search, Typefully |
| 06 | **Ads Bot** | Demand | Finds wasted spend and tired creative, and builds a matched-audience file from your Tier A accounts. Read-only: it never touches bids or budgets. | Ad report exports |
| 07 | **Sales Bot** | Revenue | Sorts every reply (interested, question, objection, not now, referral, unsubscribe) and drafts the answer. It also preps a one-page brief before each call, writes SPICED notes after it, drafts the follow-up, and rescues no-shows. | Gmail, Google Calendar, HubSpot or Attio |
| 08 | **RevOps Bot** | Revenue | Keeps the CRM clean, watches bounce and spam rates, and sends the Friday scoreboard: produced, approved, replies, meetings, pipeline and cost per bot, with a keep, fix or cut verdict. | HubSpot or Attio, Instantly, Slack |

### Built from Frontal's own systems

Each bot is a Grok version of something we run every day for our clients:

| Bot | Comes from | Our result with it |
|---|---|---|
| Signal Bot | Our 70 Signals and 37 Sales Triggers | Signal-led outbound across 1,000+ lists |
| List Bot | Our n8n prospecting workflow | Finds, scores and qualifies 1,000 companies at a time |
| Outbound Bot | Our outbound skills library | $7.83M qualified pipeline in 10 months for AirOps |
| Content Bot | Our content ops system | $153K MRR in 87 days |
| Ads Bot | Our ads skills | $200K a month in ad spend managed from a terminal |
| Sales Bot | Our 5 sales agents (SPICED call analyzer, follow-up writer and more) | Every discovery-call follow-up prepped in minutes |
| RevOps Bot | Our 13 n8n workflows | $59,616 saved a month in automation costs |
| GTM Chief | Our GTM setup for AI agents (identity, rules by context, governance loop) | The operating layer behind all of the above |

## How the bots work together

The 8 bots work as one team through three shared things.

**1. Two group chats, where they talk.** A Grok group chat holds up to 6 bots, so the team has two rooms:

| Room | Members | Purpose |
|---|---|---|
| Demand room | GTM Chief, Signal, List, Outbound, Content, Ads | Find buyers, write outreach |
| Revenue room | GTM Chief, Sales, RevOps, you | Replies, calls, CRM, scoreboard |

When a bot finishes, it posts one line, such as `HANDOFF to List Bot: 4 new signals (ids SIG-20261203-01 ...)`. The GTM Chief sits in both rooms and passes messages between them. You can read the whole day as a conversation.

**2. The GTM Board (a Google Sheet), where they pass the work.** Six tabs: Signals, Accounts, Contacts, Drafts, Replies, Scoreboard. Each bot reads the tab before it and writes its own. Every row has an id and a source link, so any draft traces back to the signal that started it.

```
Signal → Signals tab → List → Accounts + Contacts → Outbound → Drafts → GTM Chief → you
                                     Sales → Replies          RevOps → Scoreboard
```

**3. The Playbook, their shared brain.** Grok gives each bot private memory, so the team shares one file instead. `PLAYBOOK.md` holds:
- your offer, ICP, buyer words, pains, competitors and proof
- your voice and your top 10 signals
- your budgets, and the accounts never to touch
- the **Corrections log**

All 8 bots read it before every run. Correct one bot once, and the Chief writes the rule into the log so every bot follows it from then on.

**Timing keeps it reliable.** Each bot also runs on a schedule: Signal at 7:00, List at 7:20, Outbound and Content at 7:40, Chief at 8:00. Because each bot reads the Board on its own schedule, work keeps moving even if a chat message is missed.

## What you need

### Required

| What | Why | Cost |
|---|---|---|
| A Grok plan with **Grok Bot** | The bots run there | X Premium, Super or Ultra, or a SuperGrok tier |
| A **GitHub** account | Your own copy of this repo | Free |
| **Google Sheets** connected in Grok | The GTM Board | Free |
| Your **website** (and your X handle) | The Chief writes your Playbook from them | |

### Recommended

| Tool | Bot | Adds | Cost |
|---|---|---|---|
| Gmail + Google Calendar | Sales | Reply handling, call prep, follow-ups (drafts) | Free |
| Slack | Chief, RevOps | Brief and alerts | Free |
| Apollo | List, Signal | Companies and decision makers | Free account |
| Prospeo or LeadMagic | List | Verified work emails | Free tiers |
| HubSpot or Attio | RevOps, Sales | CRM logging, pipeline for the scoreboard | Free tiers |

### Optional

Each bot skips the step and tells you if a tool is missing:
- **Instantly or HeyReach:** load drafts as paused campaigns, check deliverability.
- **TheirStack:** hiring and tech signals.
- **PredictLeads:** funding and news.
- **Exa or Firecrawl:** company research.
- **Typefully:** post drafts.
- **Ad exports:** for the Ads Bot.

### API keys

- **The bots need no API key.** X search and the AI come with your Grok plan.
- **Most tools connect by logging in** through Grok's **Connect apps**.
- **A few tools use a key from your own account:** Instantly, Prospeo, LeadMagic, TheirStack, PredictLeads, Exa, Firecrawl. Paste those keys into Grok's connector settings, never into this repo or a chat.
- **You never need an X API key.**
- **The optional script** needs one key: `XAI_API_KEY`.

**The cheapest setup that works:**
- X Premium
- free Google, Slack, Apollo, Prospeo and HubSpot accounts

That covers finding buyers, outreach drafts, reply handling and the Friday report.

## Install (about 20 minutes)

You create one bot. The GTM Chief walks you through the rest and checks every step. Full steps: **[INSTALL.md](INSTALL.md)**.

1. **Copy the repo.** Click **Use this template**. Make it private and connect GitHub in Grok, or keep it public.
2. **Create the GTM Chief.** Paste the install message from `INSTALL.md` into a new Grok bot.
3. **Tell it:** `Run day-one-setup for https://yourcompany.com, then set up my team.`

The Chief then:
- writes your Playbook from your website and asks you to confirm it
- has you upload the ready-made GTM Board and checks every tab
- hands you the install message for each of the other 7 bots and checks each one
- runs a roll call in both group chats
- lists the connectors you're missing, by MUST, SHOULD and OPTIONAL
- runs a dry run of the whole team

It keeps a checklist, so you can stop and continue later. After that, your only job is answering the 8:00 list.

### What's in the setup kit

| | What | Why |
|---|---|---|
| `board/GTM-Board.xlsx` | The GTM Board, ready to upload to Google Drive: 6 tabs with the right columns, frozen headers and a "Start here" tab | No sheet to build by hand. It's generated from `bots/SETUP.md`, so it always matches what the bots write |
| `board/csv/` | One CSV per tab | If you prefer File, then Import |
| `examples/acme/PLAYBOOK.md` | A finished Playbook for a fictional company | Shows what "good" looks like before you write yours |
| `node bin/gtm.js check` | Checks your Playbook section by section: `ok`, `MISS` or `todo` | Finds the gaps before a bot stops on them |
| GTM Chief `team-install` skill | Guided setup with a checklist, roll call and dry run | The difference between installed and working |

## Rules every bot follows

| Rule | What it means |
|---|---|
| **A human approves every send** | Bots draft and load drafts as paused. They never send, post, DM, enroll, launch, change bids or budgets, or delete records. |
| **One approval list a day** | Grok's approval cards expire after about 30 minutes, so the Chief collects everything into one 8:00 list. |
| **Nothing invented** | Every person, post, number and why-now links to its source. Proof comes only from your Playbook. |
| **No news, no message** | Nothing new means one quiet line, not filler. |
| **Failures are failures** | A failed search or a tool that ran out of credits is reported as a failure, never as "nothing new". |
| **Budgets** | Every routine has a cap, because all routines share one weekly usage pool. |
| **The Corrections log wins** | Your corrections beat the bots' own instructions. |

## The plays

Every Monday the GTM Chief picks this week's plays from the Playbook and your signals:

| Play | Trigger |
|---|---|
| Answer the asker | Someone asked on X, is leaving a competitor or is venting the pain |
| Fresh budget | Funding or expansion |
| First 90 days | A new leader in your buyer's seat |
| Familiar face | A champion moved to a new company |
| Team build-out | Hiring for sales or for the function you serve |
| Switch window | A competitor was dropped or publicly criticized |
| Something new shipped | A launch, a relaunch or a new tool |
| Same targets, fewer people | Layoffs (sensitive, off unless you allow it) |
| Meet in the room | An event in your category |

## Optional: the Day-1 script

With an xAI API key, one command does Day 1 for any company in about two minutes:

```bash
npm install
export XAI_API_KEY=xai-...      # from console.x.ai
node bin/gtm.js setup --url https://yourcompany.com --x yourhandle --apply
```

You get, in `out/<company>/`:

| File | What it is |
|---|---|
| `PLAYBOOK.md` | ICP, offer, competitors, pains, voice and top 10 signals. Proof is kept only if Grok actually read it on your own site. |
| `buyers.md`, `buyers.csv` | Real people on X who asked for what you sell in the last 7 days, scored 0 to 100, with reply and DM drafts. Each one links to a post Grok actually retrieved. |
| `sequence.md` | A first 3-email sequence built only from your Playbook. |
| `posts.md` | 5 post ideas from what buyers said on X this week, with their source posts. |
| `bots/`, `<company>-gtm-team.zip` | All 8 bots with your details filled in. |

`--apply` also writes `PLAYBOOK.md` and `radar.config.json` at the repo root, ready to commit.

The script prints its estimated cost. xAI charges $5 per 1,000 X posts or web searches, plus tokens.

You can also put the key in a `.env` file in the repo root (git ignores it) instead of exporting it.

### Tested live on Frontal (Dec 2026)

We ran it on our own site: `node bin/gtm.js setup --url https://frontal.so --x itsalexvacca`.

- **Time and cost:** 64 seconds, about $0.75 in xAI usage.
- **Playbook:**
  - offer, buyer titles (Head of Growth, CRO, VP Sales, Founder), category words, competitors, 5 pains and 10 signals
  - 5 proof points, each one read on frontal.so; anything it couldn't verify was dropped
- **Buyers on X:** a Founder and CEO who had posted 7 hours earlier that cold email "has had an abysmal reply rate", after 4,000+ emails. Score 71/100. The bot drafted a helpful public reply and a short DM for a human to review.
- **Sequence and posts:** a 3-email first sequence, and 5 post ideas, each linked to the X posts it came from.

Real buyers are rare and real: in a 14-day window it surfaced one strong hand-raiser, not a padded list. That is the point. The daily routine catches them as they appear.

**More commands:**
- `node bin/gtm.js setup --url ... --dry-run`: see every prompt without calling the API.
- `node bin/gtm.js check`: check your Playbook.
- `node bin/gtm.js board`: rebuild the GTM Board after editing `bots/SETUP.md`.
- `node bin/gtm.js radar`: the Signal Bot's X radar on its own. `.github/workflows/daily-gtm.yml` runs it every weekday and can post to Slack.

## Repo map

```
bots/
  01-gtm-chief/ ... 08-revops-bot/   each: PROFILE.md, skills/*/SKILL.md, routines/*.md
  SETUP.md                           rooms, GTM Board columns, routine times, rules
  connectors.md                      which bot uses which tool
PLAYBOOK.md                          the one file every bot reads
board/                               GTM-Board.xlsx + one CSV per tab, ready to upload
examples/acme/                       a finished Playbook for a fictional company
INSTALL.md                           clone, connect, go
bin/gtm.js                           setup, check, board, radar
src/                                 xAI client, X radar, Playbook builder, signal list, pack builder
test/                                node --test against a fake xAI API
```

## FAQ

**Will it send emails or post on X by itself?**
No. Every bot drafts only. Drafts are loaded as paused campaigns or unscheduled posts, and you approve them in the 8:00 list.

**What if I don't use Apollo, Instantly or HubSpot?**
Each bot works with what you have connected and tells you which step it skipped. Swap in tools with an MCP connector by editing that bot's skill file.

**Can I change how a bot works?**
Yes. Edit its files in your copy of the repo, push, then tell the bot `Pull /workspace/gtm-team and reload your profile, skills and routines.` For small things, just correct it in chat, and the Chief adds the rule to the Playbook.

**Is my data shared with Frontal?**
No. The bots run in your Grok account, with your tools and your keys. This repo is code and instructions only.

**Why Grok and not Claude or ChatGPT?**
Grok reads X live, and the best buying signals are people asking for help in public. Grok Bot also gives you always-on bots with schedules, group chats and a shared computer.

## Built by Frontal

**[Frontal](https://frontal.so)** builds and runs GTM systems for B2B companies: outbound, ads, content and RevOps on one shared account list. We have worked with 300+ companies, and we are one of six Clay Elite Studio Partners.

This repo is a small version of what we run for clients every day. If you want the full version built and run for you, with our signal stack, our data, our copy and our team, **[book a call](https://frontal.so)**.

### More free resources from Frontal

| Resource | What you get |
|---|---|
| [Outbound skills](https://frontal.so/free-resources/outbound-skills/) | The skills library behind our outbound |
| [Ads skills](https://frontal.so/resources/12-claude-code-skills-for-ad-management) | The skills our head of growth runs $200K/month of ad spend with |
| [Content ops cheat sheet](https://frontal.so/resources/claude-code-for-content-ops-cheat-sheet) | The system behind our content operation |
| [n8n prospecting workflow](https://frontal.so/resources/automate-prospecting-with-our-n8n-workflow) | Finds, scores and qualifies 1,000 companies at a time |
| [5 sales agents](https://frontal.so/resources/get-5-claude-code-sales-agents-for-free) | Discovery-call follow-ups prepped in minutes |
| [GTM setup for AI agents](https://frontal.so/resources/get-the-claude-code-setup-for-gtm) | Folder architecture, governance and knowledge layers |
| [13 n8n workflows](https://frontal.so/resources/free-n8n-workflows-for-coldiq-s-gtm) | The automations underneath it all |
| [GTM stack repo](https://frontal.so/resources/run-your-gtm-stack-with-claude-code) | Plug AI into your CRM, Apollo, Instantly and Slack |

Get one new GTM system every week in **Frontal Five**, Alex Vacca's free weekly email.

---

## Tests

```bash
npm test   # runs the full Day-1 flow against a fake xAI API
```

## License

MIT. Use it, fork it, change it. If it books you meetings, tell us on X.
