<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/frontal-logo-on-dark.svg">
    <img alt="Frontal" src="assets/frontal-logo-on-light.svg" height="36">
  </picture>
</p>

# Setup guide: from zero to a running GTM team

This guide takes you from nothing to 8 Grok bots running your GTM every weekday morning. Follow it top to bottom.

**Time:** about 20 minutes with the guided setup, or 45 by hand. Then one dry run and one real morning.

**Contents**
0. [Before you start](#0-before-you-start)
1. [Copy the repo](#1-copy-the-repo-2-min)
2. [Create the GTM Chief](#2-create-the-gtm-chief-3-min)
3. [Write your Playbook](#3-write-your-playbook-5-min)
4. [Set up the GTM Board](#4-set-up-the-gtm-board-3-min)
5. [Install the other 7 bots](#5-install-the-other-7-bots-10-min)
6. [Make the two rooms](#6-make-the-two-rooms-3-min)
7. [Connect your tools](#7-connect-your-tools-5-min)
8. [Dry run](#8-dry-run-2-min)
9. [Your first real morning](#9-your-first-real-morning)
10. [Daily use](#10-daily-use)
11. [Troubleshooting](#11-troubleshooting)
12. [Updating the team](#12-updating-the-team)

> **Fastest way:** do steps 1 and 2, then tell the GTM Chief
> `Run day-one-setup for https://yourcompany.com, then set up my team.`
> It walks you through steps 3 to 8 one at a time and checks each one before moving on. The steps below are what it will ask of you.

---

## 0. Before you start

| You need | Notes |
|---|---|
| A Grok plan that includes **Grok Bot** | X Premium, Super or Ultra, or a SuperGrok tier |
| A **GitHub** account | Free |
| A **Google** account | For the GTM Board sheet, and Gmail and Calendar for the Sales Bot |
| Your **website**, and your X handle | The GTM Chief writes your Playbook from them |

**No API key is needed for the bots.** X search and the AI come with your Grok plan.

You also never need an X API key. A key from the X Developer Console will not work here and is not needed.

---

## 1. Copy the repo (2 min)

1. Open this repo on GitHub and click **Use this template**, then **Create a new repository**.
2. Choose **Private** (recommended: your Playbook will describe your company) or Public.
3. If you chose Private, open **Grok, then Connect apps, then GitHub** and connect it, so your bots can read the repo.

**Done when:** you have `https://github.com/YOU/YOUR-REPO`.

---

## 2. Create the GTM Chief (3 min)

In Grok Bot, create a new bot and paste this into its chat. Put your repo URL in line 1:

```
Install yourself from my GTM team repo.
1. If /workspace/gtm-team does not exist, run: git clone https://github.com/YOU/YOUR-REPO /workspace/gtm-team
   Otherwise run: git -C /workspace/gtm-team pull
2. Read /workspace/gtm-team/bots/01-gtm-chief/PROFILE.md. That is your job, name and rules. Adopt it.
3. Save every /workspace/gtm-team/bots/01-gtm-chief/skills/<name>/SKILL.md as a skill called <name>.
4. Create every routine in /workspace/gtm-team/bots/01-gtm-chief/routines/ on the schedule at its top.
5. Your Playbook is /workspace/gtm-team/PLAYBOOK.md. Wherever a file says [YOUR ...], use the matching value from it.
6. Reply with a checklist: name, skills saved, routines created, connectors missing. Run nothing yet.
```

**Done when:** it replies with its name and 4 saved skills (team-install, day-one-setup, morning-brief, playbook-keeper) and 2 routines.

**If the clone fails,** see [Troubleshooting: the bot can't clone the repo](#the-bot-cant-clone-the-repo).

---

## 3. Write your Playbook (5 min)

The Playbook (`PLAYBOOK.md`) is the one file every bot reads before every run: offer, ideal customer, buyer words, pains, competitors, proof, voice, top 10 signals and the Corrections log.

**Option A: the GTM Chief writes it.** Tell it:
```
Run day-one-setup for https://yourcompany.com
```
It reads your site and your X posts, writes the Playbook, and shows you a summary to confirm.

**Option B: the script writes it.** This also finds live buyers on X, a first sequence and post ideas. You need Node.js 22+ and an xAI API key from console.x.ai:
```bash
npm install
echo "XAI_API_KEY=xai-..." > .env           # .env is git-ignored, never commit a key
node bin/gtm.js setup --url https://yourcompany.com --x yourhandle --apply
git add PLAYBOOK.md radar.config.json && git commit -m "Our Playbook" && git push
```

**Then check it:**
- Read every line, and fix anything wrong. The bots will claim nothing that isn't in it.
- Add proof (client results, numbers) only if it's public and true.
- With Node installed, run `node bin/gtm.js check`. Every section shows `ok`, `MISS` (a bot needs it) or `todo` (nice to have).

`examples/acme/PLAYBOOK.md` shows a finished Playbook for a fictional company.

**Done when:** no section shows `MISS`, apart from GTM Board, which you fill in step 4.

---

## 4. Set up the GTM Board (3 min)

The GTM Board is the Google Sheet where bots pass work to each other.

1. Download **`board/GTM-Board.xlsx`** from your repo.
2. Upload it to **Google Drive**, open it, and choose **File, then Save as Google Sheets**.
3. **Share** it as Editor with the Google account your bots use.
4. Paste its link under `## GTM Board` in `PLAYBOOK.md`, then commit and push.

It already has the 6 tabs (Signals, Accounts, Contacts, Drafts, Replies, Scoreboard) with the right columns, and a "Start here" tab. Don't rename tabs or columns, because the bots read them by name.

**Done when:** the GTM Chief can open the sheet and read all 6 tab headers.

---

## 5. Install the other 7 bots (10 min)

For each row, create a new bot and paste the same message as step 2, with **`01-gtm-chief`** replaced by that bot's folder:

| # | Folder | Bot | What it does |
|---|---|---|---|
| 1 | `02-signal-bot` | Signal Bot | Buyers asking on X, LinkedIn post engagers, plus funding, hiring and new leaders |
| 2 | `03-list-bot` | List Bot | Scores accounts, finds decision makers, verifies emails |
| 3 | `04-outbound-bot` | Outbound Bot | Email and LinkedIn sequences, as drafts |
| 4 | `05-content-bot` | Content Bot | 3 post drafts a day from what buyers say on X |
| 5 | `06-ads-bot` | Ads Bot | Wasted spend, tired ads, account audiences (read-only) |
| 6 | `07-sales-bot` | Sales Bot | Replies, call prep, SPICED notes, follow-ups |
| 7 | `08-revops-bot` | RevOps Bot | CRM upkeep, deliverability, Friday scoreboard |

Paste each bot's checklist reply to the GTM Chief. It checks that every skill and routine was saved.

**Done when:** all 8 bots exist and each checklist matches its folder.

---

## 6. Make the two rooms (3 min)

A Grok group chat holds up to 6 bots, so the team works in two rooms.

| Room | Add | Purpose |
|---|---|---|
| **Demand room** | GTM Chief, Signal Bot, List Bot, Outbound Bot, Content Bot, Ads Bot | Find buyers, write outreach |
| **Revenue room** | GTM Chief, Sales Bot, RevOps Bot, and you | Replies, calls, CRM, Friday scoreboard |

In each room, post: `Roll call: reply with your name and your next routine time.`

**Done when:** every bot answers in its room.

---

## 7. Connect your tools (5 min)

Open **Grok, then Connect apps**. Most tools connect by logging in. A few use a key from that tool's own account: paste the key into the connector settings, **never into a chat or the repo**.

| Priority | Tools | Used by |
|---|---|---|
| **Must** | X (built in), Google Sheets | All |
| **Should** | Gmail + Google Calendar, Slack, Apollo, Prospeo or LeadMagic, HubSpot or Attio | Sales, Chief, List, RevOps |
| **Optional** | Instantly or HeyReach, LinkedIn data (Apify, Trigify or PhantomBuster), TheirStack, PredictLeads, Exa or Firecrawl, Typefully, ad report exports | Outbound, Signal, Content, Ads |

A bot without one of its tools skips that step and says so. Details: [bots/connectors.md](bots/connectors.md).

**LinkedIn engagers (optional).** To have the Signal Bot pull people who comment on or like LinkedIn posts:
1. Connect a LinkedIn data tool (Apify is easiest: it has an official MCP server). It uses its own account and credits. Never give any tool your own LinkedIn login.
2. In `PLAYBOOK.md`, under `## LinkedIn watchlist`, add up to 10 LinkedIn URLs: your founder and company page, your competitors' pages, and the voices your buyers follow.
3. Add `li-engager`, `li-competitor-engager` or `li-ask` to your Top signals if you want them in the weekly plan.

**Done when:** nothing under **Must** is missing.

---

## 8. Dry run (2 min)

Tell the GTM Chief:
```
Dry run the whole team for today, no writes.
```
Each bot reports what it would do and anything that failed. The Chief sums it up with **one thing to fix first**.

**Done when:** no bot reports a failure in a Must tool.

---

## 9. Your first real morning

The routines start on the next weekday:

| Time | What happens |
|---|---|
| 07:00 | Signal Bot finds buyers on X, engagers on LinkedIn and your other signals, and writes the Signals tab |
| 07:20 | List Bot scores accounts, finds people and emails, and writes Accounts and Contacts |
| 07:40 | Outbound Bot drafts sequences, and Content Bot drafts 3 posts |
| 08:00 | GTM Chief sends you **one numbered approval list** |
| Every 2 hours | Sales Bot sorts replies and drafts answers |
| 18:00 | RevOps Bot runs the CRM and deliverability checks |
| Friday 16:00 | RevOps Bot sends the scoreboard |

**Check after the first morning:**
- The GTM Board has new rows with ids and source links.
- The handoff lines appear in the Demand room.
- The 8:00 list arrives.

---

## 10. Daily use

Your job is one reply a day, to the 8:00 list:

```
approve 1,2,4   edit 3: shorter, drop the second question   skip 5
```

- **Approve:** the draft is ready for you (or your tool) to send. Nothing is sent by a bot.
- **Edit:** the bot rewrites it, and it returns in tomorrow's list or sooner.
- **Skip:** dropped, and the reason is learned.

**Correcting a bot:** just say what's wrong, in any room. For example: `Never mention pricing in a first email.` The GTM Chief writes the rule into the Playbook's Corrections log, and every bot follows it from the next run. Commit `PLAYBOOK.md` now and then, so your corrections are saved in the repo.

**Every Monday** the Chief proposes the week's plays and budgets. **Every Friday** the scoreboard shows what each bot produced and cost, with a keep, fix or cut verdict.

---

## 11. Troubleshooting

### The bot can't clone the repo
Grok Bot runs on a cloud computer with a command line, but cloning may be blocked for your account or repo.

1. If the repo is private, check that GitHub is connected in **Connect apps**. Or test with a public copy.
2. If `git` still doesn't work, install by hand:
   - open the bot's folder on GitHub
   - paste `PROFILE.md` into the bot's chat as its instructions
   - for each `skills/<name>/SKILL.md`, paste it and say `Save this as a skill called <name>`
   - for each routine file, paste it and say `Create this routine`
3. When the repo isn't on the bot's computer, also paste your filled `PLAYBOOK.md` to the GTM Chief. Tell every bot: `Your Playbook is the one the GTM Chief keeps.`

### A bot didn't act on a handoff
Handoff lines in the rooms are a signal, not the only trigger. Every bot also runs on its own schedule and reads the GTM Board, so work still moves at the next routine time. If a bot keeps missing work, check that its routine exists and that it can open the sheet.

### "No new signals" every day
- Check the bot's run report. A failed search must show as `failed`, not as a quiet day.
- Make sure the Playbook's buyer words and pains are short and common, the way people actually type on X.
- For LinkedIn: check the LinkedIn data tool is connected and has credits, and that the watchlist has URLs whose posts get comments.
- Real hand-raisers are rare: a few strong ones a week beats a padded list.

### Usage runs out before Friday
All routines share one weekly usage pool. In the Playbook's Budgets section, lower the per-run caps, or pause the Content and Ads bots first. The core team is Chief, Signal, List and Outbound.

### Drafts claim something untrue
Correct it once in chat. The Chief adds a Corrections log rule. Then check that the Playbook's Proof section has only real, public facts.

### Something else
Ask the GTM Chief: `What failed in the last run, and why?` Every bot reports failures by name.

---

## 12. Updating the team

1. Edit your repo, or pull updates from the original repo into it, then push.
2. Tell any bot:
   ```
   Pull /workspace/gtm-team and reload your profile, skills and routines from your folder.
   ```
3. After editing `bots/SETUP.md` (Board columns), rebuild the sheet file with `node bin/gtm.js board` and add any new columns to your Google Sheet.

---

<p align="center">
  Built by <a href="https://frontal.so">Frontal</a>. Want the full version built and run for you? <a href="https://frontal.so">Talk to us</a>.
</p>
