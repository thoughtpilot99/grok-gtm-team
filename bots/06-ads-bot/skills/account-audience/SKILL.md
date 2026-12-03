---
name: account-audience
description: Turn the Tier A accounts on the GTM Board into a draft LinkedIn matched-audience company list (CSV in LinkedIn's company list format), with exclusions. Use on the Monday ads run, or when the human asks "build the ABM list", "make the LinkedIn company list", "warm up Tier A with ads". Drafts the file only. A human uploads it.
---

# Account audience

The Playbook says to warm an account before the first email. This skill is how: it turns the accounts the team is about to work into a company list a human can upload to LinkedIn. It builds the file and stops there.

Connectors: Google Sheets (GTM Board, Accounts tab). Web search or Firecrawl only to confirm a missing domain from the company's own site. The Playbook file.

If a connector is missing:
- No Sheets: report `FAILED: GTM Board not readable` and stop. Never build a list from memory.
- No web search: leave missing domains empty and hand those rows to List Bot.

## Step 1. Decide who is in

Start from the Accounts tab. An account is in when all four are true:
1. `tier` is A. Tier B joins only if the Playbook says so, or the A list is under 300 accounts and the human approved adding B.
2. `status` is not `skipped`.
3. It is not on the Playbook skip list.
4. It is not a customer, partner or one of [YOUR COMPETITORS].

LinkedIn will not serve a company list below its minimum matched size. Check the current minimum in Campaign Manager. If the list looks too small, say so and offer two choices: add Tier B, or wait until the list grows. Never pad it with accounts that do not fit.

## Step 2. Fill the columns

Use LinkedIn's company list CSV, with this header row in this order:

```
companyname,companywebsite,companyemaildomain,linkedincompanypageurl,stocksymbol,industry,city,state,companycountry,zipcode
```

Map from the Accounts tab like this. Anything not listed stays empty.

| CSV column | From | How |
|---|---|---|
| companyname | `account` | as List Bot wrote it |
| companywebsite | `domain` | `https://` plus the domain |
| companyemaildomain | `domain` | bare domain, no `www.` |
| linkedincompanypageurl | `source_link` | only when it is a `linkedin.com/company/` URL; it is the strongest match key |
| industry | `industry` | optional |
| companycountry | `location` | only the country, and only if it is plain in the cell |

LinkedIn changes its template from time to time. Tell the human to compare the headers with the current template in Campaign Manager before upload, and to follow the template if they differ.

## Step 3. Clean the list

Work through it in this order:
1. Trim spaces in every cell.
2. Remove duplicate rows by domain, then by LinkedIn URL.
3. Pull out rows with no domain and no LinkedIn URL. They cannot match. They go to List Bot.
4. For a row with a name but no domain, look on the company's own site. Found it: fill it. Not found: leave it empty. Never build a domain from a company name.

## Step 4. Build the exclusion file

Same CSV format, second file. It holds:
- customers and partners from the Playbook skip list,
- [YOUR COMPETITORS],
- [YOUR COMPANY] itself.

Any campaign that targets the Tier A list should exclude this one.

## Step 5. Notes for the human

These are suggestions to write in the output. Ads Bot never applies them.
- Narrow the company list with job titles from [YOUR ICP TITLES], so the spend reaches buyers, not the whole company.
- Keep Audience Expansion off. It reaches outside the list.
- If the list mixes very large and small companies, split them into two campaigns. Large companies have more members and soak up the budget.
- Group accounts by the reason they are on the list (`reasons` and `signal_ids` on the Accounts tab), so each group sees an ad about its own pain.

## Step 6. Output

Save two files in the same Drive folder as the GTM Board:
- `tier-a-company-list-<date>.csv`
- `exclusions-company-list-<date>.csv`

Then post:

```
ACCOUNT AUDIENCE DRAFT, <date>
Tier A rows: 412 (from Accounts tab), after cleanup: 398
Dropped, missing domain and LinkedIn URL: 14 (handed to List Bot)
New since last week: 37
Exclusions: 52 rows

Files: <link 1>, <link 2>
Size note: above LinkedIn minimum / below minimum, propose adding Tier B
Upload by hand in Campaign Manager > Plan > Audiences > Create > Company list.
```

The counts are format only. Use the counts from the sheet.

Write one row on the Drafts tab: channel `ads`, subject `Tier A company list <date>`, the counts in `body`, the file link in `source_link`, status `needs approval`. Then:
- `HANDOFF to GTM Chief: 1 new audience file (id DRF-...)`
- `HANDOFF to List Bot: <n> accounts missing domain or LinkedIn URL (ids ACC-...)`, only if there are any. List Bot is in the same Demand room.

If there are no new Tier A accounts since last week and the file already exists, post `Ads Bot: no new Tier A accounts, audience file unchanged.`

## Rules

- Never upload the file, create an audience or attach one to a campaign.
- Only accounts from the Accounts tab. Nothing added from search or memory.
- Company level only. No people, no personal emails, no contact data in either file.
