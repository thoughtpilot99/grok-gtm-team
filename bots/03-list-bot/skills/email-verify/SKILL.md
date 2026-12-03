---
name: email-verify
description: Find and verify a work email for each picked contact with Prospeo or LeadMagic, handle catch-all domains, and apply the data-validation rules before a contact is marked ready. Use after buying-committee in every List Bot run, or when the operator asks to find, check or re-verify an email. Never guess an email or build one from a name pattern.
---

# Email verify

An empty email field costs nothing. A wrong address costs sender reputation for every email that follows it. So this skill is strict: a contact is `ready` only when the address is found, checked and tied to the right person at the right company.

**Connectors:** Prospeo and LeadMagic. Use only these two for finding and verifying emails. Do not use Apollo or any other tool's email field.

- Both connected: use the one the Playbook names first; otherwise Prospeo to find, LeadMagic as the fallback and second check.
- One connected: use it for find and verify.
- Neither connected: stop, set each contact to status `no email`, and report `email verify skipped: Prospeo and LeadMagic not connected`.
- A provider errors or is out of credits: report `email verify failed: <provider> <error>` and set the affected contacts to `no email`. Never mark a failed lookup as `not found`.

## The ladder

Take each contact up these steps in order. Stop as soon as a step settles it.

### Step 1: do we already know?

- The Signals row has an `email` with `email_status = verified` from Signal Bot, less than 30 days old: reuse it and skip to step 5.
- The Contacts tab already has this person with a verified email less than 30 days old: this is a duplicate. Skip the person.
- Otherwise: a contact with no email goes to step 2. A contact that has an email but no recent check goes to step 3.

### Step 2: find

Ask the first provider with full name plus the company domain from the Accounts row. Add the LinkedIn URL when the provider accepts it, because it narrows the match. For LinkedIn engagers the URL is already in the Signals row: Prospeo and LeadMagic can find the email from the URL alone when the company domain is unknown.

No result? Ask the other provider once, if connected. No result again? The status is `not found`. Two misses end the search.

### Step 3: verify and label

Translate whatever the provider says into one of our five labels:

| Our status | Provider says | Contact status | Handed off? |
|---|---|---|---|
| `verified` | valid, deliverable, verified | `ready` | Yes |
| `catch-all` | catch-all, accept-all, risky | `catch-all` | No. A human decides |
| `unknown` | unknown, unverified, timeout | `no email` | No |
| `invalid` | invalid, undeliverable, disposable, spam trap | `no email` | No |
| `not found` | no result from either provider | `no email` | No |

### Step 4: catch-all second opinion

On a catch-all domain the mail server says yes to any address, so the first answer tells you nothing about this person.

- Ask the other provider once, if connected.
- If it returns `verified`, use `verified` and add the note `catch-all domain, second check ok`.
- If not, keep `catch-all`. Write the email with status `catch-all`. It goes in the chat for a human, not in the handoff.
- Never replace a catch-all result with a pattern guess.

### Step 5: final gate

Even a verified address can be the wrong one. Before a contact becomes `ready`, it must pass every line below.

| Question | Pass when | If it fails |
|---|---|---|
| Right company? | the email domain is the account's domain or a known alias | `no email` |
| Right person? | the provider's name and company match the contact | `no email` |
| Still works there? | the provider or Apollo shows the account as current employer | `rejected` (left the company) |
| A person, not an inbox? | not info@, sales@, hello@, admin@, support@, team@ | `no email` |
| Work, not personal? | not gmail, yahoo, outlook, hotmail, icloud or similar | `no email` |
| Allowed to contact? | not on the Playbook skip list, not bounced or unsubscribed in the CRM, not already contacted (Contacts tab) | `rejected` |
| Fresh? | verified in this run or within the last 30 days | re-verify, then run the gate again |

Duplicates: match on email first, then LinkedIn URL, then full name plus domain. Keep the record verified most recently.

## Output

Fill on the Contacts row: `email`, `email_status`, `email_source` (`Prospeo` or `LeadMagic`, plus `+ LeadMagic check` if a second check ran), `verified_at` (date), and the contact `status`.

Chat line per run:

```
Emails: 9 contacts · 6 verified · 1 catch-all · 2 not found
Catch-all (needs human ok): <Name>, <Account> (CON-...)
```

## Rules

- Never guess an email, never build one from a name pattern, never test an address by sending to it.
- Never write an email into a row without its status beside it.
- Budget: at most 25 find calls and 25 verify calls per run. When you hit it, finish the rows in hand and say how many contacts carry to the next run.
