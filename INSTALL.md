# Install: clone the repo, connect your Grok bots

Your 8 Grok bots work from this repo. They share one cloud computer, so the repo is cloned once into `/workspace/gtm-team`, and every bot reads the same bot files and the same `PLAYBOOK.md`.

You need:
- a Grok plan with **Grok Bot**: X Premium, Super or Ultra, or SuperGrok
- a **GitHub** account
- a **Google** account for the GTM Board sheet

No API key is needed for the bots.

---

## Fast path: let the GTM Chief set up the team (about 20 minutes)

You create one bot. It walks you through the rest and checks every step.

**1. Copy the repo (2 min).**
- On GitHub, click **Use this template**, then **Create a new repository**.
- **Private** is best, because your Playbook describes your company. In Grok, open **Connect apps** and connect **GitHub** so the bots can clone it.
- If you make it public, you can skip connecting GitHub.

**2. Create the GTM Chief (3 min).** In Grok Bot, create a new bot and paste this into its chat, with your repo URL:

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

**3. Tell it (15 min):**

```
Run day-one-setup for https://yourcompany.com, then set up my team.
```

The Chief then works through these steps one at a time:
1. Writes your Playbook from your website and asks you to confirm it.
2. Has you upload the ready-made GTM Board (`board/GTM-Board.xlsx`) and checks every tab.
3. Gives you the install message for each of the other 7 bots and checks each one.
4. Has you create the two group chats and runs a roll call.
5. Lists the connectors you are missing, grouped by MUST, SHOULD and OPTIONAL.
6. Runs a dry run of the whole team and tells you the single most important thing to fix.

It keeps a checklist, so you can stop and continue later.

---

## Manual path

If you prefer to do it yourself, these are the same steps.

### 1. Write your Playbook

**Option A.** Create the GTM Chief (fast path, step 2) and tell it `Run day-one-setup for https://yourcompany.com`.

**Option B.** Use the script. It also finds live buyers on X, writes a first sequence and suggests post ideas:

```bash
npm install
echo "XAI_API_KEY=xai-..." > .env          # from console.x.ai; .env is git-ignored
node bin/gtm.js setup --url https://yourcompany.com --x yourhandle --apply
git add PLAYBOOK.md radar.config.json && git commit -m "Our Playbook" && git push
```

`examples/acme/PLAYBOOK.md` shows a finished Playbook for a fictional company.

Then check it:

```bash
node bin/gtm.js check
```

It lists each section as `ok`, `MISS` (a bot needs it) or `todo` (nice to have).

### 2. Make the GTM Board

- `board/GTM-Board.xlsx` is ready in the repo.
- Upload it to Google Drive, open it with Google Sheets, and share it as Editor with the account your bots use.
- Paste its link under `## GTM Board` in `PLAYBOOK.md`.
- The sheet's "Start here" tab explains each tab.
- The tabs and columns are generated from `bots/SETUP.md`, so they always match what the bots expect. After editing `SETUP.md`, rebuild it with `node bin/gtm.js board`.

### 3. Create the 8 bots

For each row, create a bot and paste the install message from the fast path, with that bot's folder in place of `01-gtm-chief`:

| Order | Folder | Bot | Room |
|---|---|---|---|
| 1 | `01-gtm-chief` | GTM Chief | Both |
| 2 | `02-signal-bot` | Signal Bot | Demand |
| 3 | `03-list-bot` | List Bot | Demand |
| 4 | `04-outbound-bot` | Outbound Bot | Demand |
| 5 | `05-content-bot` | Content Bot | Demand |
| 6 | `06-ads-bot` | Ads Bot | Demand |
| 7 | `07-sales-bot` | Sales Bot | Revenue |
| 8 | `08-revops-bot` | RevOps Bot | Revenue |

**If a bot cannot run `git`:**
1. Open its folder on GitHub.
2. Paste `PROFILE.md` into its chat as its instructions.
3. Paste each `SKILL.md` and say `Save this as a skill called <name>`.

### 4. Make the two rooms

- **Demand room:** GTM Chief, Signal Bot, List Bot, Outbound Bot, Content Bot, Ads Bot. That is 6 bots, the most a group chat can hold.
- **Revenue room:** GTM Chief, Sales Bot, RevOps Bot, and you.

### 5. Connect your tools

See `bots/connectors.md`.
- **Must have:** X (built into Grok) and Google Sheets.
- **Everything else** is optional. A bot without a tool skips that step and tells you.
- **API keys** go into Grok's connector settings, never into a chat or this repo.

### 6. Dry run

Tell the GTM Chief: `Dry run the whole team for today, no writes.`
- Each bot reports what it would do and what failed.
- A failed step must be reported as a failure, never as "nothing new".

---

## Updating the team

Edit your repo (or pull Frontal's updates into it), push, then tell any bot:
`Pull /workspace/gtm-team and reload your profile, skills and routines from your folder.`

When you correct a bot in chat, the GTM Chief writes the rule into the Corrections log in `PLAYBOOK.md`. Commit that file now and then, so your corrections are saved in the repo too.
