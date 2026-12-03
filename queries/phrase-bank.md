# Phrase bank

The exact phrases buyers use when they raise their hand on X. Both the Grok bot and the script use these (`src/core/queries.js`). Swap `{category}`, `{competitor}` and `{problem}` for your own words.

Search tips for X:
- Quote every phrase: `"anyone recommend"`.
- Group with `OR` inside brackets: `("anyone recommend" OR "looking for a")`.
- Always add `-is:retweet`. Add `lang:en` if you only sell in English.
- Sort by **Latest**, not Top. Hand-raisers are rarely viral.
- Exclude your own team: `-from:yourhandle`.

## Ask: asking for a recommendation (strongest signal)

| Phrase | Pair with |
|---|---|
| `"anyone recommend"` / `"can anyone recommend"` | `{category}` |
| `"any recommendations for"` | `{category}` |
| `"looking for a"` / `"looking for an"` | `{category}` |
| `"who do you use for"` / `"what do you use for"` | `{category}` or `{problem}` |
| `"need a good"` | `{category}` |
| `"suggestions for"` | `{category}` |
| `"best {category}"` + `?` | |

## Switch: leaving a competitor

| Phrase |
|---|
| `"alternative to {competitor}"` / `"alternatives to {competitor}"` |
| `"switching from {competitor}"` / `"moving off {competitor}"` |
| `"leaving {competitor}"` / `"replacing {competitor}"` |
| `"cancelled {competitor}"` / `"done with {competitor}"` |

## Pain: complaining about the problem you solve

| Phrase |
|---|
| `"{problem}"` in the buyer's own words, e.g. `"cold email not working"`, `"emails going to spam"` |
| `"frustrated with {competitor}"` |
| `"{competitor} is down"` / `"{competitor} support"` / `"{competitor} keeps"` |
| `"burned by"` / `"wasted money on"` + `{category}` |

## Write your own problems the way buyers talk

Bad (vendor words): "suboptimal deliverability", "pipeline generation challenges".
Good (buyer words): "all our emails go to spam", "outbound stopped working", "we need more demos".

Look at five real complaints in your category on X and copy their wording.
