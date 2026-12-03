# Install: clone the repo, connect your Grok bots

Your Grok bots work from this repo. They all share one cloud computer, so the repo is cloned once into `/workspace/gtm-team`. All 8 bots then read the same bot files and the same `PLAYBOOK.md`. To change the team, edit the repo and tell the bots to pull.

Time: about 45 minutes once. You need a Grok plan with Grok Bot: Premium, Super or Ultra on X, or a SuperGrok tier.

## Step 1. Get your own copy of the repo

1. On GitHub, click **Use this template**, then **Create a new repository**, and make it **Private**. Your Playbook will describe your company, so keep it private.
2. In Grok, open **Connect apps** and connect **GitHub**, so your bots can clone your private repo.

## Step 2. Write your Playbook

The Playbook is the one file every bot reads before every run: your ICP, offer, proof, voice, top signals and Corrections log. You have two ways to write it.

**A. Let the GTM Chief write it (no code).** Do Step 3 for the GTM Chief first, then tell it:
`Run day-one-setup for https://yourcompany.com`
It reads your site and writes `PLAYBOOK.md` for you to check.

**B. Use the script.** This also finds live buyers on X, a first sequence and post ideas:
```bash
npm install
export XAI_API_KEY=xai-...
node bin/gtm.js setup --url https://yourcompany.com --x yourhandle --apply
git add PLAYBOOK.md && git commit -m "Our Playbook" && git push
```
`--apply` writes `PLAYBOOK.md` at the repo root. Your Day-1 results are saved in `out/<company>/`.

Either way, read it. Fix anything wrong and add any proof you want the bots to use. The bots will claim nothing that is not in this file.

## Step 3. Create the 8 bots and connect each one to the repo

In Grok Bot, create a new bot and paste the message below into its chat. Change `NN-folder` to that bot's folder and `YOU/YOUR-REPO` to your repo. Do this once for each row of the table.

```
Install yourself from my GTM team repo.
1. On your computer: if /workspace/gtm-team does not exist, run
   git clone https://github.com/YOU/YOUR-REPO /workspace/gtm-team
   otherwise run: git -C /workspace/gtm-team pull
2. Read /workspace/gtm-team/bots/NN-folder/PROFILE.md. That is your job, name and rules. Adopt it.
3. Save every /workspace/gtm-team/bots/NN-folder/skills/<name>/SKILL.md as a skill called <name>.
4. Create every routine in /workspace/gtm-team/bots/NN-folder/routines/ on the schedule written at its top.
5. Your Playbook is /workspace/gtm-team/PLAYBOOK.md. Wherever a file says [YOUR ...], use the matching value from the Playbook. Read the Playbook before every run.
6. Reply with a checklist: name, skills saved, routines created, connectors you are missing. Do not run anything yet.
```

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

The other steps live in `bots/SETUP.md`:
- the two rooms
- the GTM Board sheet
- the routine times
- the safety rules

Connectors are listed in `bots/connectors.md`.

## Updating the team

Edit the repo (or pull Frontal's updates into it), push, then tell any bot:
`Pull /workspace/gtm-team and reload your profile, skills and routines from your folder.`

When you correct a bot in chat, the GTM Chief adds the rule to the Corrections log in `PLAYBOOK.md`. Commit that file now and then, so your corrections are kept in the repo too.

## Check that it works

Tell the GTM Chief: `Dry run the whole team for today, no writes.`
- Each bot should report what it would do and which connector it is missing.
- If a step fails, the bot must name the failure. "Nothing new" is not an acceptable answer to a failed step.
