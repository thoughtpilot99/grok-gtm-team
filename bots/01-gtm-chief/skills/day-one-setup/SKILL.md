---
name: day-one-setup
description: Build the shared Playbook from the company website and X posts, create the GTM Board tabs, and propose the first week. Use once when the team is first set up, or when the human says "redo the Playbook", "we changed our offer" or "set up the board". Never invent facts about the company.
---

# Day-one setup

Input: [YOUR WEBSITE] and [YOUR X HANDLE]. Output: a Playbook at [YOUR PLAYBOOK URL], a GTM Board at [YOUR GTM BOARD URL] with six tabs, and a first-week proposal.

Connectors: web search or Firecrawl (read the site), Grok X search (read recent posts), your computer's filesystem (the Playbook is a file in the team repo), Google Sheets (GTM Board).

If a connector is missing:
- Cannot write the Playbook file: write the Playbook into the chat as one block and ask the human to commit it as PLAYBOOK.md in the team repo.
- No Sheets: post the tab headers as a table and ask the human to create the sheet and send back the URL.
- No site access: say `Could not read [YOUR WEBSITE]` and stop. Do not write a Playbook from memory.

The goal of day one is a Playbook the human can trust line by line. A short Playbook with gaps marked is better than a full one with guesses in it.

## 1. Gather evidence

Work in two passes. First collect, then write. Do not draft a section while you are still reading.

**Pass on the website (up to 15 pages).** Start with the pages a buyer would see before a call: home, pricing, product or service pages, customer stories, about. Add the blog index only to learn which topics the company writes about. Skip legal pages, careers pages and docs unless nothing else names the buyer.

**Pass on X (last 50 posts from [YOUR X HANDLE]).** Read the posts and the replies that turned into real conversations. You are looking for three things: how the founder talks, which problems people bring to them, and which tools or vendors come up next to the category.

**Competitors.** Only names that appear on the site, in the posts, or next to the category words in buyer posts on X. Note where each one appeared.

Keep a running evidence list: one line per fact, with its URL. Every line in the Playbook must point back to this list.

## 2. Write the Playbook

Fill the sections below in this order. When a section has no evidence, write `unknown, please fill in`. A blank the human fills in costs a minute. A wrong guess the bots repeat costs a week.

| Section | What goes in | Where it comes from |
|---|---|---|
| Offer | [YOUR OFFER] in one sentence, plus who it is for | the site, rewritten in plain words |
| ICP | [YOUR ICP TITLES], [YOUR ICP INDUSTRIES], [YOUR ICP COMPANY SIZE] | customer stories, "built for" copy, pricing tiers |
| Category words | [YOUR CATEGORY WORDS] | what a buyer would type into a search, not the tagline |
| Competitors | [YOUR COMPETITORS], up to 6, each with source URL | named ones only |
| Pains | [YOUR PAINS], 5 to 8 | written as a buyer would say it out loud |
| Proof | [YOUR PROOF]: logos, numbers, quotes | facts on the site only, each with its URL |
| Voice | how the founder writes: length, words they use and avoid, openers, sign-offs | 3 real lines from X, each linked |
| Top signals | [YOUR TOP SIGNALS]: 10 signal keys | see "Picking the top signals" below |
| Skip list | [YOUR EXCLUDE HANDLES], customers, partners, competitors, own team | anyone no bot may contact |
| Outreach categories | the four warmth levels below | fixed table |
| Budgets | runs and items per bot per day | defaults in `routines/monday-0730-plan.md` |
| Safe CRM fields | fields RevOps Bot may update without asking | none until the human lists them |
| Deliverability limits | pause lines for RevOps Bot | defaults in RevOps Bot's `deliverability-watch` |
| Objections | objections with our honest answer | FAQ or pricing pages if present; Sales Bot adds more later |
| Ads thresholds | target cost per result, fatigue and waste lines | defaults in Ads Bot's `waste-finder` and `creative-fatigue`; ask the human for the target |
| Corrections log | date, rule, bots affected | empty on day one |

### Picking the top signals

The full list of keys lives in Signal Bot's `signal-sweep` skill and in `src/catalog/signals.js`. The X intents `x-ask`, `x-switch` and `x-pain` are on it too. Pick 10 by asking three questions about each key:

1. **Would we see it before they buy?** A signal earns a place only if a real buyer of [YOUR OFFER] tends to show it before they start looking. If you cannot name the pain it points to, leave it out.
2. **Can this team see it?** Check that a connected tool can find it: X search, web search, Exa, Firecrawl, TheirStack, PredictLeads or Apollo. A signal nobody can detect is noise in the plan.
3. **Does it match how we sell?** Small, fast deals do well with person-level signals (someone asking on X). Larger deals with several approvers do better with account-level signals (a new leader, a round, a hiring push).

Write each pick as one line: the key exactly as spelled, why it fits us, and which pain it points to. Signal Bot matches on the key.

### Outreach categories

Every lead gets one of four warmth tags. The drafting bots use the tag to decide how fast, how long and how personal a draft should be.

| Category | They know us? | What it is | Draft style |
|---|---|---|---|
| Asked | yes | they asked us for a demo, a call or pricing | answer fast, keep it short, offer times |
| Engaged | yes | they interacted with our content or with us, but made no ask | be useful first, one soft question |
| Signalled | no | they showed a buying signal and do not know us yet | open with the signal, tie it to one pain |
| Cold | no | they fit the ICP and show no signal | one clear pain for their role, short and easy to answer |

### Principles to write at the top of the Playbook

- Every touch needs a reason we can link to. No source, no send.
- Work fewer accounts properly: a few right people, each with their own reason.
- Be useful before asking for time.
- Say only what we can prove. Unknown stays unknown.
- A no is about timing. Log it and come back when a new signal shows up.

## 3. Create the GTM Board

Create the six tabs exactly as listed in the team's `bots/SETUP.md` (section 1, GTM Board): same tab names, same columns, same order, same status values. Other bots read and write those columns, so do not rename or reorder them.

Do not add sample rows. An empty tab is correct on day one.

## 4. Propose the first week

Choose 2 or 3 plays from the GTM plays table in `routines/monday-0730-plan.md`. For week one, favor plays whose trigger keys are in the top 10 you just picked and whose tools are already connected. Put the play with the clearest buyer pain first. Post:

```
DAY ONE DONE
Playbook: [YOUR PLAYBOOK URL]
GTM Board: [YOUR GTM BOARD URL] (6 tabs, empty)

Please check these sections (I marked gaps as unknown):
- ICP: ...
- Proof: 4 facts found, all linked
- Competitors: 3 found

First week, proposed:
1. Play: <name>. Why: <signal + pain>. Bots: Signal, List, Outbound. Budget: ...
2. Play: <name>. ...
3. Content: 3 posts on <pain>. Budget: ...

Reply "go", or edit any line.
```

## Rules

- Proof only from the site, each with its URL. Copy numbers exactly as written. Never round up.
- Voice examples are real posts with links. Do not write new posts in the founder's voice here.
- Do not contact anyone. Do not follow, like or reply on X.
- If the human corrects any section, run `playbook-keeper` to log it.
