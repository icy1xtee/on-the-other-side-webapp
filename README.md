# On the Other Side

A visual novel built as a web application, and its landing page — one monorepo (npm workspaces).

| Workspace                    | What                                                       |
| ---------------------------- | ---------------------------------------------------------- |
| [apps/webapp](apps/webapp)   | the game: React + TypeScript on Vite, MobX, its own engine |
| [apps/landing](apps/landing) | the landing page (just started)                            |

Notes, plans and design references are in [.claude/](.claude/README.md).

## Requirements

- Node.js **24.12.0** (pinned in `.nvmrc` and `engines`; `npm install` refuses other versions)
- npm
- For the game's e2e tests, Chromium for Playwright, once: `npx playwright install chromium`

## Getting started

```sh
nvm use
npm install        # once, from the root
npm run dev:webapp
```

## Scripts (from the root)

| Command               | What it does                                               |
| --------------------- | ---------------------------------------------------------- |
| `npm run dev:webapp`  | Game dev server (`npm run dev` is the same)                |
| `npm run dev:landing` | Landing dev server                                         |
| `npm run build`       | Build every workspace that has a build                     |
| `npm run typecheck`   | TypeScript check in every workspace                        |
| `npm run lint`        | oxlint in every workspace                                  |
| `npm test`            | Unit tests in every workspace                              |
| `npm run e2e`         | Build, then the game's Playwright smoke tests              |
| `npm run format`      | Prettier over the whole repo (`format:check` — check only) |

The game's own docs — how it plays, its layout — are in [apps/webapp/README.md](apps/webapp/README.md).
