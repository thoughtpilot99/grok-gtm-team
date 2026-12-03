> **This is a fictional example** to show what a finished Playbook looks like. Acme Ledger, Globex and every number here are made up. Your own Playbook goes in `PLAYBOOK.md` at the repo root.

# GTM Playbook: Acme Ledger (fictional example)

Every bot reads this before every run. When you correct a bot, add the rule to the Corrections log at the bottom: it beats the bots' own instructions.

**Website:** https://acme-ledger.example  
**X:** @acmeledger_example

## Principles
- Every touch needs a reason we can link to. No source, no send.
- Work fewer accounts properly: a few right people, each with their own reason.
- Be useful before asking for time.
- Say only what we can prove. Unknown stays unknown.
- A no is about timing. Log it and come back when a new signal shows up.

## What we sell
Acme Ledger automates accounts payable for mid-market finance teams: invoices in, approvals routed, payments out, with no spreadsheets.

## Who we sell to
- **Titles:** CFO, VP Finance, Controller, Head of Finance Operations
- **Industries:** B2B SaaS, Logistics, Wholesale distribution
- **Company size:** 200 to 2,000 employees

## Words buyers use for us
- AP automation
- accounts payable software
- invoice approval tool
- Bill.com alternative

## Their pains, in their words
- month-end close takes forever
- chasing invoice approvals over email
- paying the same invoice twice
- our AP team is drowning in PDFs

## Competitors
- Bill.com
- Tipalti
- Stampli
- AvidXchange

## Proof we may cite (and nothing else)
- Example only: 140 finance teams use Acme Ledger ([source](https://acme-ledger.example/customers))
- Example only: invoice approval in under 2 days at Globex (case study) ([source](https://acme-ledger.example/customers/globex))

## Voice
Calm and exact, like a good controller. Short sentences, real numbers, no hype words. Talks about close dates and approval chains, never about 'revolutionizing finance'.

## Top signals (Signal Bot watches these)
1. `x-pain` Complaining on X about the problem we solve: finance leads vent about close and approvals on X
2. `x-switch` Leaving or replacing a competitor, said on X: people leaving Bill.com or Tipalti say so in public
3. `x-ask` Asking on X for a recommendation in our category: controllers ask peers which AP tool to pick
4. `new-exec` New leader in our buyer function (last 90 days): a new CFO or Controller reviews the finance stack in the first 90 days
5. `hiring-function` Hiring in the function our offer supports: hiring AP clerks means volume is outgrowing the team
6. `funding` Raised a priced round in the last 90 days: a new round brings audit-readiness and process work
7. `tech-adoption` Started using a tool next to ours: adopting NetSuite or Sage Intacct opens the AP project
8. `tech-removal` Dropped a competitor or a tool we replace: dropping a competitor leaves the seat empty
9. `expansion` New region, office, product line or acquisition: new entities and currencies break manual AP
10. `job-change` A champion or past customer moved to an ICP account: past champions who move bring us with them

## Champions and past customers (for job-change signals)
- Dana Ruiz, Controller, now at Initech (example)
- Sam Okafor, VP Finance, now at Umbrella Logistics (example)

## LinkedIn watchlist (Signal Bot pulls engagers from these)
Example only: these URLs are made up.
- https://www.linkedin.com/company/acme-ledger-example (ours)
- https://www.linkedin.com/in/acme-ceo-example (our founder)
- https://www.linkedin.com/company/billcom (competitor)
- https://www.linkedin.com/company/tipalti (competitor)

## Never prospect
- @acmeledger_example
- @acme_ceo_example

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
| We already use Bill.com | Fine for small volume. We fit when approvals span several entities. Ask how many invoices wait over a week. |
| Not this quarter, we are closing the books | Then we talk after close. We will not chase you during close week. |

## Ads thresholds
Target cost per result: (fill in). Fatigue and waste lines: defaults in Ads Bot's `waste-finder` and `creative-fatigue`.

## GTM Board
https://docs.google.com/spreadsheets/d/EXAMPLE-ONLY/edit

## Corrections log
| Date | Rule | Bots | From |
|---|---|---|---|
| | | | |
