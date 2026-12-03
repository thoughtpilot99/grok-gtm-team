# 8 Grok bots that run your whole GTM

**Clone this repo, connect it to Grok Bot, and 8 bots run your GTM every morning: they find buyers, reach them, answer them and report results. Drafts only. A human approves every send.**

Built by [Frontal](https://frontal.so). Each bot is one of the systems we run for clients, rebuilt for Grok.

## The problem it solves

Most GTM stacks lose deals in the gaps between tools.
- A buyer posts "can anyone recommend an outbound agency?" on X, and nobody sees it.
- A target account raises a round, and the email goes out three weeks later.
- Replies wait half a day.
- On Friday, nobody can say which tool or person made pipeline.

Free GTM kits don't fix this, because each one comes alone and has to be wired up by hand.

This repo is one team, already wired together:
- Every signal gets handed from bot to bot the same morning.
- Every draft waits in one approval list.
- Every Friday, a scoreboard shows what each bot made and what it cost.

## The team

| | Bot | Room | Every day it... | Tools |
|---|---|---|---|---|
| 01 | **GTM Chief** | Both | Writes your Playbook on day 1, sends one 8:00 brief with one approval list, keeps the Corrections log | Playbook, Sheets, Slack |
| 02 | **Signal Bot** | Demand | Finds buyers asking on X, plus funding, sales hiring, new leaders, tech changes and competitor complaints | Grok X search, TheirStack, PredictLeads, Apollo |
| 03 | **List Bot** | Demand | Scores accounts, finds the buying committee, verifies emails | Apollo, Prospeo or LeadMagic, Exa |
| 04 | **Outbound Bot** | Demand | Writes 4-step email and LinkedIn sequences from the signal, as drafts | Instantly or HeyReach (paused) |
| 05 | **Content Bot** | Demand | Turns what buyers said on X this week into 3 post drafts in your voice | Grok X search, Typefully |
| 06 | **Ads Bot** | Demand | Finds wasted spend and tired creative, builds account audiences (read-only) | Ads exports |
| 07 | **Sales Bot** | Revenue | Sorts every reply, drafts answers, preps calls, writes SPICED notes and follow-ups | Gmail, Calendar, CRM |
| 08 | **RevOps Bot** | Revenue | Keeps the CRM clean, watches deliverability, sends the Friday scoreboard | HubSpot or Attio, Instantly |

**How a morning runs:**
- **07:00 Signal Bot:** finds Jane, who asked on X for an outbound agency, and Beta, which just posted 3 SDR roles.
- **07:20 List Bot:** scores Beta as Tier A, finds its VP Sales and verifies the email.
- **07:40 Outbound Bot:** drafts the sequence, opening with the hiring signal.
- **07:40 Content Bot:** writes a post about the question Jane asked.
- **08:00 GTM Chief:** sends you one numbered list. You reply `approve 1,2 edit 3: shorter skip 4`.

Every handoff is one line in the group chat, so you can read the whole day as a conversation.

## Built from Frontal's own systems

| Bot | Comes from |
|---|---|
| Signal Bot | Our 70 Signals and 37 Sales Triggers, and Hand-Raiser Radar |
| List Bot | Our n8n prospecting workflow, which scores 1,000 companies at a time |
| Outbound Bot | Our outbound skills (AirOps: $7.83M qualified pipeline in 10 months) |
| Content Bot | Our content ops system ($153K MRR in 87 days) |
| Ads Bot | The ads skills our head of growth runs $200K/month of spend with |
| Sales Bot | Our 5 sales agents: SPICED call analyzer, follow-up writer and more |
| RevOps Bot | Our 13 n8n workflows ($59,616 saved a month) |
| GTM Chief | Our Claude Code GTM setup: identity, rules by context, governance loop |

## Install (about 45 minutes, once)

Full steps are in **[INSTALL.md](INSTALL.md)**. Short version:

1. **Copy the repo.** Click **Use this template**, make it private, and connect GitHub in Grok.
2. **Write your Playbook.** Create the GTM Chief and tell it `Run day-one-setup for https://yourcompany.com`, or run the script below.
3. **Connect the other 7 bots.** Paste the install message from `INSTALL.md` into each new bot. The bot clones the repo to `/workspace/gtm-team`, adopts its `PROFILE.md`, saves its skills and creates its routines.
4. **Set up the rest.** Make the two rooms, the GTM Board sheet and your connectors: see [bots/SETUP.md](bots/SETUP.md) and [bots/connectors.md](bots/connectors.md).

You need a Grok plan that includes Grok Bot: Premium, Super or Ultra on X, or SuperGrok.

## Optional: the Day-1 script

If you have an xAI API key, one command does Day 1 for any company:

```bash
npm install
export XAI_API_KEY=xai-...
node bin/gtm.js setup --url https://yourcompany.com --x yourhandle --apply
```

In about two minutes you get, in `out/<company>/`:

| File | What it is |
|---|---|
| `PLAYBOOK.md` | ICP, offer, competitors, pains, voice, top 10 signals. Proof is kept only if Grok actually read it on your own site. |
| `buyers.md`, `buyers.csv` | Real people on X who asked for what you sell in the last 7 days, scored, with reply and DM drafts. Each one links to a post Grok actually retrieved. |
| `sequence.md` | A first 3-email sequence built only from your Playbook. |
| `posts.md` | 5 post ideas from what buyers said on X this week, each with its source posts. |
| `bots/`, `<company>-gtm-team.zip` | All 8 bots with your details filled in. |

`--apply` also writes `PLAYBOOK.md` and `radar.config.json` at the repo root, ready to commit.

The script prints its estimated cost. xAI charges $5 per 1,000 X posts or web searches, plus tokens.

Other commands:
- `node bin/gtm.js setup --url ... --dry-run` shows the prompts without calling the API.
- `node bin/gtm.js radar` runs the Signal Bot's X radar daily. The included GitHub Action (`.github/workflows/daily-gtm.yml`) runs it on weekdays.

## Rules every bot follows

- **A human approves every send.** Bots never send, post, DM, enroll, launch, change budgets or delete records.
- **One approval list a day.** Grok's approval cards expire after about 30 minutes, so the GTM Chief collects everything into one 8:00 list.
- **No news, no message.** Nothing new means one quiet line.
- **Failures are failures.** A broken search is never reported as "nothing new".
- **Nothing invented.** Every person, post, number and why-now links to its source.
- **The Corrections log wins.** Correct a bot once and every bot follows the rule from the next run.

## Repo map

```
bots/            8 bot folders (PROFILE.md, skills/*/SKILL.md, routines/*.md), SETUP.md, connectors.md
PLAYBOOK.md      the one file every bot reads (write it with day-one-setup or the script)
INSTALL.md       clone, connect, go
bin/gtm.js       Day-1 script and the daily radar
src/             engine: xAI client, X radar, Playbook builder, signal list, pack builder
test/            node --test, runs against a fake xAI API
```

## Tests

```bash
npm test
```

MIT licensed.
