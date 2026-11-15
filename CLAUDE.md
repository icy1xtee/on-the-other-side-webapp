# CLAUDE.md

Monorepo of **On the Other Side** (a visual novel and its site), npm workspaces:

| Workspace      | What                               | Notes                                                                                                      |
| -------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `apps/webapp`  | the game (React, Vite, own engine) | [apps/webapp/CLAUDE.md](apps/webapp/CLAUDE.md) — read it before touching the game                          |
| `apps/landing` | the landing page                   | [apps/landing/README.md](apps/landing/README.md) — React + Vite, all page text and links in `src/content/` |

Work on a workspace follows that workspace's CLAUDE.md. This file holds only what is shared.

## `.claude/` — notes, plans, design references

```
.claude/
  project-brief.md   the vision of the whole project
  webapp/            plans (plan-<version>.md), engine-research.md, tasks/ (per-version stage specs,
                     task-registry, progress, tech-debt.md), ref/ (git-ignored Claude Design export)
  landing/           the same, for the landing
```

Per-product material goes into that product's folder; only what concerns the whole project stays at
the top. `.claude/*/ref/` is git-ignored (design exports, mockups).

## Commands (from the root)

```sh
npm run dev:webapp    # game dev server (`npm run dev` is the same)
npm run dev:landing   # landing dev server (once it has one)
npm run lint | typecheck | test | build | e2e   # forwarded to every workspace that has the script
npm run format        # prettier --write . (format:check for CI-style check), the whole repo
```

Single workspace: `npm run <script> -w @on-the-other-side/webapp`, or `cd apps/webapp`.

## Shared setup

- Node **24.12.0**, pinned in `.nvmrc` + `engines`; `.npmrc` has `engine-strict=true`.
- One `package-lock.json` at the root; `npm install` from the root only. Tooling shared by all
  workspaces (prettier, oxlint, typescript) is a root devDependency; each app keeps its own
  libraries.
- Prettier and `.editorconfig` are root-level, so the code style is one. oxlint and tsconfigs are
  per workspace.
- CI (`.github/workflows/ci.yml`) runs lint, typecheck, test, format:check, build and e2e on every
  PR into `main` and on `main` itself.

## How we work

Same in every workspace: small atomic steps, **Pavel commits** (don't commit unless asked, propose a
message), Conventional Commits, one branch per stage, anything that shapes structure is asked as a
question first. Code, identifiers, comments, commits — English; docs under `.claude/` — Russian.
Commit scopes: `webapp`, `landing`, or none for repo-wide changes (e.g. `feat(landing): …`).
