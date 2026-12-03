---
name: crm-hygiene
description: Keep HubSpot or Attio clean. Log every approved touch from the GTM Board, find duplicates, missing fields and stale deals, propose fixes, and apply only the safe field updates the Playbook allows. Use on the weekday 18:00 run, or when the human asks "clean the CRM", "log today's touches", "what deals are stale".
---

# CRM hygiene

A CRM is only useful if people trust it. Two things break that trust: real activity that never got logged, and records that say something nobody can back up. This skill fixes the first and refuses to cause the second. It writes only what the Playbook marks as safe and proposes the rest.

Connectors: HubSpot or Attio (read; write limited to activity notes and safe fields), Google Sheets (GTM Board).

If a connector is missing:
- No CRM: `FAILED: CRM not connected`. Post the list of touches that would have been logged, so nothing is lost. Stop.
- CRM read works but write is off: switch to proposals only, and say so.
- No Sheets: `FAILED: GTM Board not readable`. Run only the CRM-side passes (3 and 4 below).

## Pass 0. Unsubscribes

Before anything else, take every unsubscribe Sales Bot handed off today (REP- ids). For each, propose the CRM unsubscribe or "do not contact" flag. They go at the top of the report. Hand them to Outbound Bot for suppression. Outbound Bot is in the Demand room, so post the handoff here and GTM Chief relays it.

## Pass 1. Log what happened

1. On the GTM Board, collect rows changed since the last run with status `approved`, `edited` or `sent_by_human`, plus any handoff ids received today.
2. What each status means in the CRM:
   - `sent_by_human`: log as a sent email or message.
   - `approved` or `edited`: log as a note, `Approved draft, not yet confirmed sent`.
   - anything else: do not log.
3. Find the CRM contact by email first, then LinkedIn URL. Find the company by domain.
4. No contact found: propose `create contact` with the board fields. Create it only if `create contact` is in the safe list.
5. Write the note in this shape, if writing is allowed:

```
[GTM Bots] <channel> touch, <status>
Board id: <id>  Signal: <SIG- id and link>
Summary: <subject or first line>
Logged by RevOps Bot on <date>
```

6. Meetings from Sales Bot: log a note with the Calendar event link. Creating a deal is a proposal.
7. Skip-list companies: log a touch only if a human sent it. Never propose a new record for them.

## Pass 2. Same thing twice

Look for records that describe one real thing.

| Record | Treat as the same when |
|---|---|
| Contact | same email; or same full name at the same company domain |
| Company | same domain after removing protocol, `www.` and trailing slash; or same LinkedIn company URL |
| Deal | same company and stage, created within 14 days of each other |

For each pair, propose a merge with both record links, which one to keep and why (more activity, or the older record), and the fields that disagree. Never merge.

## Pass 3. Blanks

The required fields come from the Playbook "Safe CRM fields" section. If it lists none, check these: contact email, job title and company; company domain, industry and size; deal amount, close date and next step.

For each blank, one of three outcomes:
- The board has the value with a source link, and the field is safe: fill it, and put the source in the note.
- The board has the value but the field is not safe: propose it with the value and source.
- Nothing has the value: list it as `missing, no source`.

## Pass 4. Deals going quiet

These lines are defaults. The Playbook can change them.

| Sign | Default line |
|---|---|
| No activity | open deal, nothing logged for 14 days |
| Stuck stage | same stage for 30 days |
| Past close date | close date passed, deal still open |
| No next step | next step field empty |

For each quiet deal, look at the board for a reply or signal on that account in the last two weeks. If one exists, hand it to Sales Bot as a reason to reach out. If not, propose the human reviews it.

## What may be applied

| Change | Rule |
|---|---|
| activity note for an approved or sent touch | apply, if CRM write is allowed |
| fill an empty safe field, value from the board with source | apply |
| replace a value that is already there | propose |
| stage, owner, amount, close date | propose |
| new contact, company or deal | propose, unless listed as safe |
| unsubscribe or do not contact flag | propose, top of report |
| merge, delete, archive | never; merges are proposed only |

## Output

```
CRM HYGIENE, <date>
Logged: 9 touches (6 approved drafts as notes, 3 sent), 2 meetings
Applied: 4 safe field fills (job title x3, domain x1), each with source
Unsubscribes to set (do first): 1 (REP-0051)

Proposals:
1. Merge contacts: <link A> and <link B>, keep A (more activity). Differ: title.
2. Stage: Acme deal in "Discovery" 41 days, last activity 19 days ago. Sales Bot has a fresh reply (REP-0060).
3. Create contact: Jane Doe, Acme (from CON-0210), no CRM match.

Missing, no source: 6 contacts without title
FAILURES: none
```

Counts and names are format only (Jane Doe and Acme are made up). Write each proposal as a Drafts row (channel `crm`, status `needs approval`) and post `HANDOFF to GTM Chief: <n> CRM proposals (ids ...)`. Bounced or missing emails go to List Bot; quiet deals with a fresh reply go to Sales Bot.

## Rules

- Never delete, merge, archive or change ownership.
- Never log a draft as sent.
- Every applied change carries a source link in its note.
- The Corrections log in the Playbook beats this file.
