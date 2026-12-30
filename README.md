![Sports Data Schemas by Orbistats](assets/banner.svg)

# Sports Data Schemas

[Schemas](#schemas) · [Validate](#validate) · [Design choices](#design-choices) · [Resources](#resources)

JSON Schemas (draft 2020-12) for messages from the [Orbistats Sports Data API](https://orbistats.com/api/sports-data-api.html). Use them to catch payload problems before they reach your database.

> These schemas are written from the public documentation and are not a guaranteed contract. Test them against your own payloads.

## Schemas
```mermaid
flowchart LR
  F[feed-page] --> E[event]
  E --> S[score]
  E --> M[market]
  S --> P[period]
  S --> T[statistic]
  P --> T
```

| File | Describes |
| --- | --- |
| `schemas/feed-page.schema.json` | `cursor` and `messages[]` |
| `schemas/event.schema.json` | Event fields, `score`, `markets[]` |
| `schemas/score.schema.json` | Totals, periods, statistics, clock |
| `schemas/market.schema.json` | Markets and selections |

## Validate
```bash
npm install
node validate.js examples/feed-page.json
npm test
```

## Design choices
- Unknown properties are allowed, so new feed fields do not break you.
- Total scores are numbers, while period scores are strings.
- `score` may be an empty string on messages that carry no score.

Field reference: [score schema](https://docs.orbistats.com/data-dictionary/score-schema.html) and [market schema](https://docs.orbistats.com/data-dictionary/market-schema.html).

## Resources
- [Live Sports Scores API](https://orbistats.com/api/live-scores-api.html)
- [Sports Odds API](https://orbistats.com/api/odds-api.html)
- [Orbistats API Documentation](https://docs.orbistats.com/) · [Pricing](https://orbistats.com/pricing.html)

## License
Code and schemas: MIT. Example data is synthetic. Feed data follows [Orbistats data licensing](https://orbistats.com/data-licensing.html).
