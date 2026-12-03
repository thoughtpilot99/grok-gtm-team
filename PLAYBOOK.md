# GTM Playbook: (your company)

Every bot reads this file before every run. When you correct a bot, the rule goes into the Corrections log at the bottom, and that log beats the bots' own instructions.

Fill this in by telling the GTM Chief `Run day-one-setup for https://yourcompany.com`, or with `node bin/gtm.js setup --url https://yourcompany.com --apply`. Then check every line.

**Website:** (https://yourcompany.com)
**X:** (@yourhandle)

## Principles
- Every touch needs a reason we can link to. No source, no send.
- Work fewer accounts properly: a few right people, each with their own reason.
- Be useful before asking for time.
- Say only what we can prove. Unknown stays unknown.
- A no is about timing. Log it and come back when a new signal shows up.

## What we sell
(One sentence: what you sell and to whom.)

## Who we sell to
- **Titles:** (e.g. founder, VP sales, head of growth)
- **Industries:** (e.g. B2B SaaS)
- **Company size:** (e.g. 10 to 200 employees)

## Words buyers use for us
- (e.g. outbound agency)

## Their pains, in their words
- (e.g. our cold emails go to spam)

## Competitors
- (up to 6)

## Proof we may cite (and nothing else)
- (Only facts you publish, each with its source link. Leave empty and the bots claim no results.)

## Voice
(2 or 3 sentences on how we write.)

## Top signals (Signal Bot watches these)
1. `key`: why it fits us. (Pick up to 10 keys from Signal Bot's `signal-sweep` library or `x-ask`, `x-switch`, `x-pain`, `li-ask`, `li-competitor-engager`, `li-engager`. The GTM Chief can choose them for you.)

## Champions and past customers (for job-change signals)
- (names and companies)

## Never prospect
- (your own team's X handles and domains, current customers, open deals)

## LinkedIn watchlist (Signal Bot pulls engagers from these)
Needs a LinkedIn data connector (Apify, Trigify or PhantomBuster). Up to 10 public profile or company page URLs.
- (Ours: founder profile URL, company page URL)
- (Competitors: their company pages and founders)
- (Category voices: people our buyers follow)

## Outreach categories
| Category | They know us? | What it is | Draft style |
|---|---|---|---|
| Asked | yes | they asked us for a demo, a call or pricing | answer fast, keep it short, offer times |
| Engaged | yes | they interacted with our content or with us, but made no ask | be useful first, one soft question |
| Signalled | no | they showed a buying signal and do not know us yet | open with the signal, tie it to one pain |
| Cold | no | they fit the ICP and show no signal | one clear pain for their role, short and easy to answer |

## Budgets
Defaults are in `bots/01-gtm-chief/routines/monday-0730-plan.md`. Change them here.

## Safe CRM fields
None yet. RevOps Bot only proposes CRM changes until you list fields here.

## Deliverability limits
Defaults are in RevOps Bot's `deliverability-watch` skill. Change them here.

## Objections
| Objection | Our honest answer |
|---|---|
| | |

## Ads thresholds
Target cost per result: (fill in). Fatigue and waste lines: defaults in Ads Bot's `waste-finder` and `creative-fatigue`.

## GTM Board
(link to your Google Sheet, see bots/SETUP.md)

## Corrections log
| Date | Rule | Bots | From |
|---|---|---|---|
| | | | |
