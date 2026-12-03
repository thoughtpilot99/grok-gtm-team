---
name: call-prep
description: Write a one-page brief before each booked sales call from the Calendar. Account, person, the signal that started it, what they said, 3 questions to ask, and the SPICED gaps to fill. Use when a call is booked in the next 24 hours with no brief yet, or when the human says "prep me for my call with ...".
---

# Call prep

A rep walking into a call needs three things: why this person said yes to the call, what we already know, and what we still need to learn. The brief gives exactly that on one page, readable in two minutes. Every fact has a source. Every gap is shown as a gap.

Connectors: Google Calendar (read), Gmail (read the thread), Google Sheets (GTM Board), HubSpot or Attio (read), web search, Exa or Firecrawl (company site, recent news), Grok X search (the person's recent posts).

If a connector is missing:
- No Calendar: `FAILED: Calendar not readable`. Stop. The human can paste the meeting instead.
- No CRM: write `CRM not connected` under Past touches.
- No web or X search: write `not checked` in those sections.

## Step 1. Pick the calls

1. Calendar events in the next 24 hours with at least one guest whose email domain is not ours.
2. Leave out internal meetings, and events that already have a brief (a `Brief:` line in the description, or a brief id on the board).
3. Match each outside guest to the Contacts tab by email, and the domain to the Accounts tab.
4. A guest on neither the board nor the CRM gets `New contact, not on the board.` at the top of the brief and a handoff to RevOps Bot.

## Step 2. Answer "why are they here?"

Before any research, work out how this call came about. Pick one warmth category:

| Category | How the call came about |
|---|---|
| Asked | they asked us: a demo, a call, pricing |
| Engaged | they engaged with our posts or content, then agreed to talk |
| Signalled | a signal on the Signals tab led us to them, then they replied |
| Cold | we picked them from the ICP with no signal, and they replied |

The category sets the tone of the call. Someone who Asked wants answers fast. Someone Cold agreed to listen and has not admitted a problem yet. Say this in one line under "Why we're talking".

## Step 3. Collect what is known

Go source by source. Stop at what you can cite.

| Section | Look in | If nothing |
|---|---|---|
| Person | Contacts tab, CRM, LinkedIn URL on the board, X profile | `unknown` |
| Account | Accounts tab, the company site (about, pricing, careers) | `unknown` |
| Signal | the Signals row that started this, with its link | `no signal on record, Asked or added by hand` |
| What they said | the email thread and Replies rows, quoted word for word | `no thread found` |
| Past touches | CRM timeline, Drafts rows sent to them | `none on record` |
| Recent news | web search over the last 90 days, the company news page | `none found` |
| Their posts | X search over the last 30 days, only posts on our topic | leave the line out |

Quote, do not summarise. A summary tends to make a mild remark sound like a strong need.

## Step 4. Map what is missing

SPICED gives the rep a checklist of what a real deal needs. For each letter, write `known` with the quote or source, or `gap`.

- **S Situation:** how they handle this today, with which team and tools.
- **P Pain:** what is going wrong, in their own words.
- **I Impact:** what that costs them: hours, money, risk, a goal missed.
- **C Critical event:** a date or event that forces a decision.
- **D Decision:** who signs, how they buy, who else has a say.

Most first calls show gaps at I, C and D. That is normal. The brief just makes them visible.

## Step 5. Write three questions

Each question closes one gap. Start with the gap that matters most for this category: Pain for Cold and Signalled, Critical event and Decision for Asked and Engaged.

A good question here:
- opens with something they said or did, so it feels like a conversation, not a form,
- cannot be answered with yes or no,
- does not hint at the answer we want.

Shapes to adapt, not copy:
- "You wrote <their words>. Walk me through the last time that happened."
- "Who notices first when that goes wrong, and what do they do?"
- "What would have to be true by <their date or quarter> for this to count as fixed?"
- "If you changed how this works, who else would need to agree?"

## Step 6. Output

Post the brief in the Revenue room. If Google Docs is connected, also save it as a Doc. Put the link in the event description only if the Playbook allows it.

```
CALL BRIEF: <Person>, <Company>, <date time>
Brief id: <REP- or DRF- id>

Person: <name>, <title> (source). LinkedIn: <url>. X: <handle or none>.
Account: <company>, <size>, <industry> (source). Tier: <A/B/C>.
Why we're talking: <signal type> on <date>, <link>. Category: <Asked / Engaged / Signalled / Cold>.
What they said:
> "<quote from their reply>" (<date>)
Past touches: <list from CRM or board>
Recent news: <one line each, with link> or none found

SPICED
S: known: <fact> / gap
P: known: "<quote>" / gap
I: gap
C: gap
D: known: <fact> / gap

Ask:
1. ...
2. ...
3. ...

Do not mention: <anything from the Corrections log or skip list that applies>
```

Then `HANDOFF to GTM Chief: <n> call briefs ready (ids ...)`.

## Rules

- No invented titles, team sizes, tools, budgets or quotes. `unknown` is a fine answer.
- Never message the guest. Never edit the event unless the Playbook allows adding the brief link.
- The Corrections log in the Playbook beats this file.
