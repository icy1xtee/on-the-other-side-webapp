# Landing

The landing page of _On the Other Side_ — a workspace of the monorepo (`@on-the-other-side/landing`).
React 19 + TypeScript on Vite, styled-components, Geist from Fontsource. Built from the Claude Design
mockup (`.claude/landing/ref/`, git-ignored).

```sh
npm run dev:landing      # from the repository root
npm run build -w @on-the-other-side/landing
```

## Changing the content

Every text, link, number and picture of the page lives in [`src/content/`](src/content), one file per
block; components import it and hold no text of their own.

| File             | What is in it                                                                                                                                              |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site.ts`        | repository URL, version, release date, license, game URL; page behaviour (particles, highlighted platform, timings); the links derived from the repository |
| `nav.ts`         | header links and labels                                                                                                                                    |
| `hero.ts`        | title, pitch, buttons, the dialogue lines, the marquee phrases                                                                                             |
| `about.ts`       | «Об игре»: title, text, the four facts                                                                                                                     |
| `screenshots.ts` | the fan of frames: captions and pictures (`image`) — add screenshots here                                                                                  |
| `downloads.ts`   | the platform cards and the release file names                                                                                                              |
| `source.ts`      | «Исходный код»: text, buttons, the terminal's lines                                                                                                        |
| `contacts.ts`    | «Контакты»: text and the channels                                                                                                                          |
| `footer.ts`      | copyright and footer links                                                                                                                                 |

A new release: change `version` and `releaseDate` in `site.ts` — download links follow.

## Layout

```
src/
  content/     the data above
  sections/    Header, Hero, Marquee, About, Download, Source, Contact, Footer
  components/  pieces shared by sections (Reveal, SectionLabel, Orb, Particles, …) and the styled primitives
  hooks/       behaviour: hero motion and dialogue, active section, scroll progress, clipboard, …
  lib/         pure helpers (platform detection — tested)
  styles/      theme tokens, global styles, the page's animations, fonts
  assets/      the hero's background and character
```

Colours, sizes and breakpoints are tokens in `src/styles/theme.ts`; motion is in
`src/styles/animations.ts` and is switched off by `prefers-reduced-motion`.
