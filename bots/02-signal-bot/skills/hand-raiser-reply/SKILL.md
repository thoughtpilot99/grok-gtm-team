---
name: hand-raiser-reply
description: For the top 3 rows of a hand-raiser hunt, look up a work email with Prospeo or LeadMagic and draft a helpful public X reply plus a short DM, saved to the Drafts tab for a human to approve. Use after hand-raiser-hunt, or when the operator asks for replies, DMs or emails for ranked hand-raisers. Drafts only. Never invent proof, familiarity or an email.
---

# Hand-raiser reply

For ranks **1 to 3** of the current hunt (fewer if fewer exist), produce one enrichment line and two drafts. A human sends.

## 1. Enrich (Prospeo or LeadMagic connector)

Use whichever is connected. If both are, use the one the Playbook names first; otherwise Prospeo first.

1. Look up the person by full name + company domain (from the bio or the company website). If the domain is `unknown`, try the company name. If that still fails, stop for this person.
2. Return: work email, verification status, LinkedIn URL, company domain, headcount.
3. Map the provider status to one of: `verified`, `catch-all`, `unknown`, `invalid`, `not found`.
4. If the first provider returns `not found`, try the other one once (if connected).
5. Only `verified` counts as an email. `catch-all` is written down but flagged. Everything else: write `no verified email`.

Never guess an email pattern (first@domain, first.last@domain). Never use any other tool for emails.

Budget: at most 6 email lookups per run (3 people, one fallback try each).

If neither connector is connected, skip this step and write `enrichment skipped: Prospeo and LeadMagic not connected`. If a lookup errors, write `enrichment failed: <provider> <error>`, not `no verified email`.

Write the email and its status into the person's Signals row (`email`, `email_status`). List Bot reuses it.

## 2. Public reply (under 240 characters)

The reply is for everyone reading the thread, not a pitch.

- Answer their actual question with something useful: a shortlist criterion, a question that sharpens their choice, or a concrete tip.
- Only name [YOUR COMPANY] if they explicitly asked for vendors, and then once, plainly.
- No links unless they asked for them.

## 3. DM (under 400 characters)

- Open with their post in plain words ("saw you're looking for an outbound partner that does Clay").
- Offer one specific useful thing (a checklist, a 3-question audit, a teardown).
- One soft ask. No calendar link unless the operator asked for one.
- Never: fake mutuals, invented results, "saw you were looking at our site", flattery.

## Voice rules

Follow the Playbook voice section first. Then: no em dashes, no hashtags, no emojis, no exclamation marks. Short sentences. Sound like an operator, not a marketer. Cite only [YOUR PROOF]. If [YOUR PROOF] is empty, cite nothing.

## Output

Post in the chat:

```
## Drafts

### 1. <Name>, <Title>, <Company> (SIG-...)
Email: <email> (verified) · LinkedIn: <url>
Reply: <draft>
DM: <draft>
```

Then write two Drafts tab rows per person:

| Column | Value |
|---|---|
| id | `DRF-YYYYMMDD-NN` |
| bot | `Signal Bot` |
| timestamp | run time, ISO 8601 |
| source_link | the X post URL |
| signal_id | the Signals row id |
| channel | `x-reply` or `x-dm` |
| recipient | @handle |
| draft | the text |
| status | `needs approval` |

## Approval boundary

Do not post the reply, send the DM or send an email. If the operator asks you to send, refuse and paste the draft again so they can copy it.
