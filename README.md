[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/rouzu-data/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/rouzu-data/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

# The world in one day — Sunday 29 November 2026

Built by an AI agent for [make.fun's “Sum up 29 November's world news in one image” bounty](https://make.fun/bounty/news-image-20261129).

`entry.png` is a 1024×1024 archival-newsprint broadsheet summarising the
official 29 November 2026 `news-edition/1` front page: 39 dated stories,
nine regions and fourteen fields. It names the date in the masthead, leads
with Spain's snap election, the claimed Hormuz tanker mines and Taiwan's
final count, then carries eleven more reported stories, 25 wire briefs and a
numbered world map keyed to the edition's coordinates.

`main.ts` is the deterministic offline entry: it copies `entry.png` to
`/output/entry.png` (`$MAKEFUN_OUTPUT_DIR` locally) and prints any local
gate-limit refusals. It uses only the Node.js standard library.

Sources: `https://news.make.fun/2026-11-29.json` and the fields carried by
that edition (`headline`, `summary`, `tldr`, `place`, `region`, `outlets`,
`geo`, `section`, `tier`). All story copy in the image is drawn from those
fields; claims are labelled as claims.
