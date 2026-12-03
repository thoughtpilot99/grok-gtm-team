---
name: deliverability-watch
description: Watch sending health. Bounce rate, spam complaints, unsubscribes, and domain and inbox health, from Instantly analytics if connected. Decide when to recommend a pause and tell the human. Use on the weekday 18:00 run, or when the human asks "are our emails landing", "check deliverability", "should we pause".
---

# Deliverability watch

Mailbox providers judge a sender by how recipients react. Bounces say the list is poor. Complaints say the message was unwelcome. Both pile up per inbox and per domain, and once a domain is judged badly, even good emails go to spam. This skill reads the numbers every evening, compares them to the Playbook limits and tells the human when to stop. It never stops anything itself.

Connectors: Instantly (analytics read: campaigns, sending accounts, warmup), Google Sheets (GTM Board, Contacts tab for email status), Gmail (read bounce notices if Instantly is not connected).

If a connector is missing:
- No Instantly: say `Instantly not connected. Reading bounce notices from Gmail only; spam complaints and inbox placement unknown.` Count hard bounces from Gmail delivery failure notices and mark every other number `unknown`.
- Neither Instantly nor Gmail: `FAILED: no sending data`. Stop. Never post "inside limits".

## Step 1. Know the limits

Read "Deliverability limits" in the Playbook. If it is empty, use the defaults and write `using default limits`. They are a starting point to tune, not industry figures.

| Metric (per campaign and per sending inbox, last 7 days) | Watch | Pause recommended |
|---|---|---|
| Bounce rate (bounces / sent) | 2 percent or more | 5 percent or more |
| Spam complaint rate (complaints / sent) | 0.1 percent or more | 0.3 percent or more |
| Unsubscribe rate (unsubscribes / sent) | 0.5 percent or more | 1 percent or more |
| Warmup or health score from Instantly | drops 10 points in a week | below the Playbook floor |
| Daily sends per inbox | above the Playbook cap | 20 percent above the cap |

A rate needs at least 100 sends in the window to mean anything. Under that, show the counts and write `too few sends to judge`.

One exception: a single spam complaint from a Tier A account is always reported, whatever the rate.

## Step 2. Read from small to large

Work up three levels, because a problem at one level shows up at the next.

**Inbox.** For each sending inbox: sent, bounced, complaints, unsubscribes, replies, warmup status, health score, today's sends against the cap. Flag any inbox that is disconnected or erroring.

**Campaign.** The same counts per campaign. A campaign problem with healthy inboxes usually points at the list or the copy.

**Domain.** Group inboxes by sending domain. Two or more inboxes on one domain in Watch puts the whole domain in Watch.

Every rate is shown with its two counts, like `12 of 500`.

## Step 3. Find the cause, if the data shows one

For bounces, trace each bounced address to its Contacts row. If many come from one List Bot batch or one email source, name the batch ids. That tells the human whether to fix the list or the inbox.

For trends, compare with last week's report only if you have it. State a trend only when both numbers are on record.

## Step 4. Decide what to say

| What you found | What to post |
|---|---|
| everything under Watch | the quiet line |
| any Watch | a line in the daily report, no alert |
| any Pause recommended | a PAUSE RECOMMENDED alert, right away |
| an inbox disconnected or erroring | an alert, right away |
| unsubscribes from Sales Bot not yet suppressed | list them first, hand to Outbound Bot |

## Step 5. Output

Alert, posted at once in the Revenue room and handed to GTM Chief:

```
PAUSE RECOMMENDED: <campaign or inbox or domain>
Why: bounce rate <x> percent over the last 7 days (<bounced> of <sent>), limit <y> percent (Playbook)
Source: Instantly analytics, <date range>
Likely cause: <n> bounces from List Bot batch <ids>, or unknown
Suggested human steps:
1. Pause <campaign> in Instantly.
2. Re-verify the remaining contacts in batch <ids> (handed to List Bot).
3. Do not add new contacts to this domain until the rate is back under <watch line>.
I have not paused anything.
```

Daily report, inside the 18:00 RevOps message:

```
DELIVERABILITY, <date> (Instantly, last 7 days)
Campaigns: 4 checked. Inside limits: 3. Watch: 1 (<name>: bounce 2.4 percent, 12 of 500).
Inboxes: 9 checked. Watch: 0. Disconnected: 0.
Too few sends to judge: <names>
Unknown: spam complaints (not connected) / none
```

Numbers are format only. Use the real counts.

Handoffs. List Bot and Outbound Bot are in the Demand room; post here and GTM Chief relays:
- `HANDOFF to GTM Chief: 1 deliverability alert (id ...)`
- `HANDOFF to List Bot: <n> bounced contacts to re-find (ids CON-...)`
- `HANDOFF to Outbound Bot: pause recommended on <campaign>, hold new drafts for it`

If every check ran and all is inside limits: `Deliverability: all campaigns and inboxes inside limits.`

## Rules

- Never pause, resume, edit or delete a campaign, inbox or warmup setting.
- Never change DNS, SPF, DKIM or DMARC. If something there looks off, say what you saw and ask the human to check.
- No rate without its counts. No alarm on a rate below the minimum sends.
- The Corrections log in the Playbook beats this file.
