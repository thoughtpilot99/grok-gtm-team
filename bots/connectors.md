# Connectors

Connect tools once in Grok (account level). Grok Bot supports the same MCP servers and plugins as Cursor, plus custom HTTPS MCP servers. Every bot works without its optional tools: it says which step it skipped and why.

## Which bot uses what

| Tool | What for | Bots | Needed? |
|---|---|---|---|
| X (built into Grok) | Buyers asking on X, trends, founder voice | Signal, Content, Chief | Yes |
| Google Sheets + Docs (or Notion) | The GTM Board and the Playbook | All | Yes |
| Gmail + Google Calendar | Replies, call prep, follow-ups (drafts only) | Sales | Yes, for Revenue room |
| Slack | Brief, alerts | Chief, RevOps | Recommended |
| Apollo | Company and people search, job changes | List, Signal | Recommended |
| Prospeo or LeadMagic | Find and verify work emails | List, Signal | Recommended |
| TheirStack | Hiring and tech-stack signals | Signal | Optional |
| PredictLeads | Funding, expansion and news signals | Signal | Optional |
| LinkedIn data tool (Apify, Trigify or PhantomBuster) | Read-only: people who commented on or liked watchlist posts, LinkedIn ask posts | Signal | Optional |
| Exa or Firecrawl | Company research, website changes | List, Chief | Optional |
| HubSpot or Attio | CRM: log touches, pipeline for the scoreboard | RevOps, Sales | Recommended |
| Instantly or HeyReach | Load email or LinkedIn drafts as paused campaigns; read deliverability | Outbound, RevOps | Optional |
| Typefully | Post drafts, unscheduled | Content | Optional |
| Ads exports (LinkedIn, Google, Meta) | Read-only reports | Ads | Optional |

Most of these publish an official MCP server. Add it in Grok's connector settings with your own account or API key. Each tool spends your own credits; every routine states its cap.

## What we never connect

No tool that can send on its own without a paused or draft step. No permission to post on X or LinkedIn. Never your own LinkedIn login or session cookie: the LinkedIn data tool uses its own account, so your profile is never at risk. No admin rights on the ad accounts. No delete rights on the CRM.

## Keys

Never paste an API key into a chat, a profile or the Playbook. Use the connector settings.
