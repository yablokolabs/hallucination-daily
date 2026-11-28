<p align="center"><img src="assets/logo-dark.png" alt="Hallucination" width="640"></p>

**Five chatbots answer the same question. One of them is hallucinating. Find it.**

Hallucination is a daily game that runs inside Reddit posts, built on [Devvit Web](https://developers.reddit.com/). Every day a new post asks five bots one question. Four tell the truth. One confidently makes something up, and you catch it by the way its story falls apart, not by knowing trivia.

- Play: [r/hallucination_dai_dev](https://www.reddit.com/r/hallucination_dai_dev)

- Demo video (58 s): [vimeo.com/1250865654](https://vimeo.com/1250865654)

- App: [developers.reddit.com/apps/hallucination-daily](https://developers.reddit.com/apps/hallucination-daily)

## How to play

1. Read the five answers to today's question.

2. Use up to **3 probes** on any bot:
   - **Source?** asks where it got that.
   - **How so?** asks it to explain.
   - **You sure?** pushes back.

   The liar's follow-ups contradict its own answer. Honest bots stay consistent.

3. **Accuse** one bot. You get one accusation per day.

4. The result card shows whether you caught it, the slip that gave it away, your streak, and how the community voted.

5. Post your result as a spoiler-safe comment, or join the subreddit to get tomorrow's puzzle.

## The bots

| Bot         | Personality                |
| ----------- | -------------------------- |
| ORBIT       | Relentlessly helpful       |
| Prof. Quill | Has read everything, twice |
| BYTE-9      | Facts. Only facts.         |
| Mabel       | Your nan, but a chatbot    |
| VEX         | Answers. Reluctantly.      |

Any of them can be the liar, and it is never the same bot two days in a row.

## Design rules

- **The lie must be findable from the puzzle itself.** The liar slips through self-contradiction, an impossible date or source, or numbers that do not add up. You never need outside knowledge.

- **The honest bots are true.** Every honest answer was fact-checked by a reviewer who did not write it.

- **No live AI at play time.** All 14 puzzles are written and checked in advance, so an honest bot can never make a real mistake.

- **No spoilers.** Post titles, the feed preview and shared comments never reveal the liar. The accusation in a comment sits behind Reddit spoiler tags.

## Daily loop

- A scheduled job creates a new puzzle post every day at 00:00 UTC. Moderators can also post one from the subreddit menu.

- Your probes and accusation are saved per day in Redis, so a reload or a second device shows the same game.

- Your streak counts days in a row, and resets after a missed day.

- Vote shares on the result card always add up to 100%.

## Project layout

```
src/client/          React UI: splash (feed card) and game (expanded view)
src/server/          Hono server: API routes, scheduler, menu, install trigger
src/server/content/  the 14 hand-checked puzzles
src/shared/          types, bot profiles, the result comment format
test/                bun tests: game logic, content rules, comment format
tools/preview.ts     local mock API to preview the UI without Reddit
tools/demo-music.ts  the demo video's music bed, generated from code
assets/              icon, logo, subreddit banner and icon
```

## Development

You need [Bun](https://bun.sh), Node 24 or later, and a Reddit developer account.

```sh
bun install
bun test               # game logic, content and comment tests
bunx tsc --build       # type check
bun run lint
bun run build
bunx devvit playtest   # run it live in your own test subreddit
bunx devvit upload     # upload a new version
```

To preview the UI locally without Reddit, run `bun tools/preview.ts`. Set `DAY` to pick a puzzle and `PORT` to change the port (default 5199).

## Demo video music

The music in the demo video is original. `tools/demo-music.ts` synthesises it from code, with no samples or third-party audio:

```sh
bun tools/demo-music.ts music.wav 57.8
```

## Licence

BSD-3-Clause. See [LICENSE](LICENSE).
