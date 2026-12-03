<p align="center">
  <a href="https://frontal.so">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/frontal-logo-on-dark.svg">
      <img alt="Frontal" src="assets/frontal-logo-on-light.svg" height="44">
    </picture>
  </a>
</p>

<h1 align="center">8 Grok bots that run your whole GTM</h1>

<p align="center">
  <b>Copy this repo, connect it to Grok Bot, and every weekday morning 8 bots find your buyers, write your outreach, answer your replies and report what worked.</b><br>
  You approve one list a day. Nothing is sent without you.
</p>

<p align="center">
  <a href="SETUP-GUIDE.md"><b>Setup guide</b></a> ·
  <a href="#the-8-bots">The 8 bots</a> ·
  <a href="#how-the-team-works">How it works</a> ·
  <a href="#what-you-need">What you need</a> ·
  <a href="#the-day-1-script">Day-1 script</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#built-by-frontal">Frontal</a>
</p>

<p align="center">
  Free and open source. Built by <a href="https://frontal.so">Frontal</a>, the GTM agency that has worked with 300+ companies and is one of six Clay Elite Studio Partners.
</p>

---

## Why this exists

Most GTM teams don't lose deals for lack of tools. They lose them **between** tools:

- A founder posts *"can anyone recommend an outbound agency?"* on X, and nobody on your team sees it.
- A target account raises a round and posts three SDR jobs, and your first email goes out three weeks later.
- Replies sit in an inbox for half a day.
- On Friday, nobody can say which channel or tool made pipeline.

Free GTM kits are everywhere, but each one comes alone and takes a week to wire up.

This repo is **one team, already wired together**. A signal found at 7:00 becomes a contact at 7:20 and a draft at 7:40. You get one approval list at 8:00, and a scoreboard every Friday.

## A morning with the team

```
07:00  Signal Bot    A founder asked on X for an outbound agency, 3h ago.
                     Acme posted 3 SDR roles this week.
07:20  List Bot      Acme fits: Tier A. VP Sales found, email verified.
07:40  Outbound Bot  4-step sequence for Acme's VP Sales, opening with the hiring news.
07:40  Content Bot   Post draft on what that founder's question says about how agencies get picked.
08:00  GTM Chief     Today: 9 items to approve.
                     1. Reply on X   2. DM   3. Acme email 1   ...

You:   approve 1,2,3   edit 4: shorter   skip 5
```

Every item links to its source: the post, the job listing, the press release. If a search fails, the bot says it failed. It never says "nothing new" to cover a failed search.

## The 8 bots

| | Bot | Room | Every day it... | Tools |
|---|---|---|---|---|
| 01 | **GTM Chief** | Both | Sets up the team, writes your Playbook from your website, sends one 8:00 approval list, keeps the Corrections log, picks the week's plays | Playbook, Google Sheets, Slack |
| 02 | **Signal Bot** | Demand | Finds buyers asking on X (asking for a recommendation, leaving a competitor, venting the pain), people who comment on or like your, your competitors' and your category's LinkedIn posts, plus funding, sales hiring, new leaders, champion moves and tech changes, scored by timing | Grok X search, Apify (LinkedIn), TheirStack, PredictLeads, Apollo |
| 03 | **List Bot** | Demand | Scores each account against your ideal customer (Tier A, B, C), finds 1 to 3 decision makers and verifies their emails. Never guesses an email. | Apollo, Prospeo or LeadMagic, Exa |
| 04 | **Outbound Bot** | Demand | Writes 4-step email and LinkedIn sequences that open with the real reason to reach out now, and checks every draft | Instantly or HeyReach (paused) |
| 05 | **Content Bot** | Demand | Turns what your buyers asked and argued about on X this week into 3 post drafts in your founder's voice | Grok X search, Typefully |
| 06 | **Ads Bot** | Demand | Finds wasted spend and tired ads, and builds account audiences from Tier A accounts. Read-only. | Ad report exports |
| 07 | **Sales Bot** | Revenue | Sorts every reply and drafts the answer, preps each call, writes SPICED notes and the follow-up, rescues no-shows | Gmail, Google Calendar, HubSpot or Attio |
| 08 | **RevOps Bot** | Revenue | Keeps the CRM clean, watches bounce and spam rates, sends the Friday scoreboard with a keep, fix or cut verdict per bot | HubSpot or Attio, Instantly, Slack |

### Built from Frontal's own systems

| Bot | Comes from | Frontal result |
|---|---|---|
| Signal Bot | Our 70 Signals and 37 Sales Triggers | Signal-led outbound across 1,000+ lists |
| List Bot | Our n8n prospecting workflow | Scores and qualifies 1,000 companies at a time |
| Outbound Bot | Our outbound skills library | $7.83M qualified pipeline in 10 months for AirOps |
| Content Bot | Our content ops system | $153K MRR in 87 days |
| Ads Bot | Our ads skills | $200K a month in ad spend managed from a terminal |
| Sales Bot | Our 5 sales agents | Discovery-call follow-ups prepped in minutes |
| RevOps Bot | Our 13 n8n workflows | $59,616 saved a month in automation costs |
| GTM Chief | Our GTM setup for AI agents | The operating layer behind all of the above |

## How the team works

```mermaid
flowchart LR
    P[["PLAYBOOK.md: read by every bot"]]
    subgraph Demand["Demand room"]
        S["Signal Bot"] --> L["List Bot"] --> O["Outbound Bot"]
        S -.-> C["Content Bot"]
        L -.-> A["Ads Bot"]
    end
    subgraph Revenue["Revenue room"]
        SA["Sales Bot"]
        R["RevOps Bot"]
    end
    B[("GTM Board: Google Sheet")]
    CH{{"GTM Chief"}}
    YOU(["You"])
    O --> CH
    C --> CH
    SA --> CH
    CH -- "8:00 approval list" --> YOU
    R -- "Friday scoreboard" --> YOU
    S --- B
    L --- B
    O --- B
    SA --- B
    R --- B
```

Four things tie the team together:

1. **Two group chats.** A Grok group chat holds up to 6 bots, so there's a Demand room (6 bots) and a Revenue room (Chief, Sales, RevOps and you). Bots post one-line handoffs, such as `HANDOFF to List Bot: 4 new signals (ids SIG-20261203-01 ...)`, and the GTM Chief passes messages between the rooms.
2. **The GTM Board**, a Google Sheet with 6 tabs: Signals, Accounts, Contacts, Drafts, Replies, Scoreboard. Each bot reads the tab before it and writes its own. Every row has an id and a source link, so any draft traces back to the signal that started it. It ships ready-made in `board/GTM-Board.xlsx`.
3. **The Playbook** (`PLAYBOOK.md`), the shared brain. Grok gives each bot private memory, so all 8 read this one file before every run: offer, ideal customer, buyer words, pains, competitors, proof, voice, top signals, budgets and the **Corrections log**. Correct one bot once, and every bot follows the rule.
4. **Schedules.** Signal at 7:00, List at 7:20, Outbound and Content at 7:40, Chief at 8:00. Every bot reads the Board on its own schedule, so work keeps moving even if a chat message is missed.

## Quick start

1. **Copy the repo.** Click **Use this template** (private is best).
2. **Create the GTM Chief.** Paste the install message from the [setup guide](SETUP-GUIDE.md#2-create-the-gtm-chief-3-min) into a new Grok bot.
3. **Tell it:** `Run day-one-setup for https://yourcompany.com, then set up my team.`

The Chief writes your Playbook, helps you set up the GTM Board, installs the other 7 bots, makes both rooms, checks your connectors and runs a dry run, one checked step at a time.

👉 **Full walkthrough, with what "done" looks like at each step and troubleshooting: [SETUP-GUIDE.md](SETUP-GUIDE.md)**

## What you need

| | What | Cost |
|---|---|---|
| **Required** | A Grok plan with **Grok Bot** (X Premium, Super or Ultra, or SuperGrok) | Your plan |
| | GitHub account, Google account (for the GTM Board sheet) | Free |
| **Recommended** | Gmail + Calendar, Slack, Apollo, Prospeo or LeadMagic, HubSpot or Attio | Free tiers |
| **Optional** | Instantly or HeyReach, LinkedIn data (Apify, Trigify or PhantomBuster), TheirStack, PredictLeads, Exa or Firecrawl, Typefully, ad exports | Paid or free tiers |

**API keys:**
- **The bots need none.** X search and the AI come with your Grok plan.
- **Tools mostly connect by logging in** through Grok's Connect apps. A few use a key from your own account. Those keys go into Grok's connector settings, never into this repo or a chat.
- **No X API key is ever needed.**
- **The optional Day-1 script** needs one xAI key.

**Cheapest setup that works:** X Premium plus free Google, Slack, Apollo, Prospeo and HubSpot accounts.

## The Day-1 script

Optional, for anyone with an xAI API key (from console.x.ai). One command does Day 1 for any company:

```bash
npm install
echo "XAI_API_KEY=xai-..." > .env      # git-ignored
node bin/gtm.js setup --url https://yourcompany.com --x yourhandle --apply
```

| You get (in `out/<company>/`) | What it is |
|---|---|
| `PLAYBOOK.md` | Offer, ideal customer, buyer words, pains, competitors, voice, top 10 signals. Proof is kept only if Grok actually read it on your own site. |
| `buyers.md`, `buyers.csv` | Real people on X who asked for what you sell in the last 14 days, scored 0 to 100, with reply and DM drafts. Each one links to a post Grok actually retrieved. |
| `sequence.md` | A first 3-email sequence built only from your Playbook |
| `posts.md` | 5 post ideas from what buyers said on X, with their source posts |
| `bots/`, `<company>-gtm-team.zip` | All 8 bots with your details filled in |

`--apply` also writes `PLAYBOOK.md` and `radar.config.json` at the repo root, ready to commit.

| Command | Does |
|---|---|
| `node bin/gtm.js setup --url ... [--x handle] [--apply] [--days 14]` | Day 1 for a company |
| `node bin/gtm.js setup --url ... --dry-run` | Shows every prompt, calls nothing |
| `node bin/gtm.js check` | Checks your Playbook section by section: `ok`, `MISS` or `todo` |
| `node bin/gtm.js board` | Rebuilds the GTM Board sheet from `bots/SETUP.md` |
| `node bin/gtm.js radar` | The Signal Bot's X radar on its own. `.github/workflows/daily-gtm.yml` runs it every weekday. |

### Tested live on Frontal

We ran it on our own site: `node bin/gtm.js setup --url https://frontal.so --x itsalexvacca`.

- **Run:** 64 seconds, about $0.75 in xAI usage.
- **Playbook:** offer, buyer titles (Head of Growth, CRO, VP Sales, Founder), buyer words, competitors, 5 pains and 10 signals. All 5 proof points were read on frontal.so, and anything unverifiable was dropped.
- **Buyers on X:** a Founder and CEO who had posted 7 hours earlier that cold email "has had an abysmal reply rate", after 4,000+ emails. Score 71/100, with a helpful public reply and a DM drafted for a human to review.
- **Sequence and posts:** a 3-email sequence, and 5 post ideas linked to their source posts.

Real hand-raisers are rare. Over 14 days it surfaced one strong buyer, not a padded list. The daily routine catches them as they appear.

## Rules every bot follows

| Rule | What it means |
|---|---|
| **A human approves every send** | Bots draft and load drafts as paused. They never send, post, DM, enroll, launch, change bids or budgets, or delete records. |
| **One approval list a day** | Grok's approval cards expire after about 30 minutes, so the Chief collects everything into one 8:00 list. |
| **Nothing invented** | Every person, post, number and why-now links to its source. Proof comes only from your Playbook. |
| **No news, no message** | Nothing new means one quiet line. |
| **Failures are failures** | A failed search is reported as a failure, never as "nothing new". |
| **Budgets** | Every routine has a cap, because routines share one weekly usage pool. |
| **The Corrections log wins** | Your corrections beat the bots' own instructions. |

## The weekly plays

Every Monday the GTM Chief picks the week's plays from your signals:

| Play | Fires when |
|---|---|
| Answer the asker | Someone asks on X or LinkedIn, is leaving a competitor, or vents the pain |
| Join the conversation | Someone comments on your, a competitor's or a category voice's LinkedIn post |
| Fresh budget | Funding or expansion |
| First 90 days | A new leader in your buyer's seat |
| Familiar face | A champion moved to a new company |
| Team build-out | Hiring for sales or for the function you serve |
| Switch window | A competitor is dropped or criticized |
| Something new shipped | A launch, a relaunch or a new tool |
| Same targets, fewer people | Layoffs (off unless you allow it) |
| Meet in the room | An event in your category |

## Repo map

```
bots/
  01-gtm-chief/ ... 08-revops-bot/   each bot: PROFILE.md, skills/*/SKILL.md, routines/*.md
  SETUP.md                           reference: rooms, Board columns and statuses, routine times
  connectors.md                      which bot uses which tool
board/                               GTM-Board.xlsx and one CSV per tab, ready to upload
examples/acme/PLAYBOOK.md            a finished Playbook for a fictional company
PLAYBOOK.md                          your Playbook (the one file every bot reads)
SETUP-GUIDE.md                       zero to running team, step by step
bin/gtm.js                           setup, check, board, radar
src/                                 xAI client, X radar, Playbook builder, signal list, pack and board builders
assets/                              Frontal logos
```

## FAQ

**Will it send emails or post on X by itself?**
No. Every bot drafts only. You approve in the 8:00 list.

**Does it work on LinkedIn too?**
Yes, for finding and writing. The Signal Bot pulls people who commented on or liked posts from your LinkedIn watchlist (your posts, competitors' posts, category voices) and LinkedIn posts asking for a recommendation. It scores them, and they flow to List and Outbound like X buyers, with LinkedIn messages drafted first. Grok can't read LinkedIn on its own, so this needs a LinkedIn data tool such as Apify, Trigify or PhantomBuster, connected with that tool's own account. Nothing ever likes, comments or connects for you. The Day-1 script and the GitHub Action stay X only.

**Is there an API to install the bots automatically?**
Not yet. Grok Bot has no public API, so you install each bot by pasting one message, and the GTM Chief guides you.

**What if I don't use Apollo, Instantly or HubSpot?**
Each bot works with whatever is connected and tells you which step it skipped. To use another tool, edit that bot's skill file.

**Can I change how a bot works?**
Yes. Edit its files in your copy of the repo, push, then tell the bot `Pull /workspace/gtm-team and reload your profile, skills and routines.` For small things, just correct it in chat.

**Is my data shared with Frontal?**
No. The bots run in your Grok account with your tools. This repo is instructions and code only.

**Why Grok?**
Grok reads X live, and the best buying signals are people asking for help in public. Grok Bot also gives you always-on bots with schedules, group chats and a shared computer.

## Built by Frontal

<p>
  <a href="https://frontal.so">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/frontal-logo-on-dark.svg">
      <img alt="Frontal" src="assets/frontal-logo-on-light.svg" height="32">
    </picture>
  </a>
</p>

**[Frontal](https://frontal.so)** builds and runs GTM systems for B2B companies: outbound, ads, content and RevOps on one shared account list. We have worked with 300+ companies, and we're one of six Clay Elite Studio Partners.

This repo is a small version of what we run for clients every day. **Want the full version built and run for you,** with our signal stack, data, copy and team? **[Book a call at frontal.so](https://frontal.so)**.

### More free resources from Frontal

| Resource | What you get |
|---|---|
| [Outbound skills](https://frontal.so/free-resources/outbound-skills/) | The skills library behind our outbound |
| [Ads skills](https://frontal.so/resources/12-claude-code-skills-for-ad-management) | How our head of growth runs $200K/month of ad spend |
| [Content ops cheat sheet](https://frontal.so/resources/claude-code-for-content-ops-cheat-sheet) | The system behind our content operation |
| [n8n prospecting workflow](https://frontal.so/resources/automate-prospecting-with-our-n8n-workflow) | Finds, scores and qualifies 1,000 companies at a time |
| [5 sales agents](https://frontal.so/resources/get-5-claude-code-sales-agents-for-free) | Discovery-call follow-ups prepped in minutes |
| [GTM setup for AI agents](https://frontal.so/resources/get-the-claude-code-setup-for-gtm) | Folder architecture, governance and knowledge layers |
| [13 n8n workflows](https://frontal.so/resources/free-n8n-workflows-for-coldiq-s-gtm) | The automations underneath it all |
| [GTM stack repo](https://frontal.so/resources/run-your-gtm-stack-with-claude-code) | Plug AI into your CRM, Apollo, Instantly and Slack |

Get a new GTM system every week in **Frontal Five**, Alex Vacca's free weekly email.

---

<p align="center">MIT licensed. Use it, fork it, change it. If it books you meetings, tell us on X.</p>
