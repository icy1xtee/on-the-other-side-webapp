/**
 * The facts the whole page hangs on. Change the repository, the version or the release date here
 * and every link, download name and caption follows.
 */

export const site = {
  name: 'on the other side',
  /** GitHub repository, no trailing slash. */
  repoUrl: 'https://github.com/otos-team/on-the-other-side',
  version: '0.4.0',
  /** Shown next to the version in the downloads header. */
  releaseDate: '12.10.2026',
  license: 'MIT',
  copyrightYear: 2026,
  /** Where "Играть" leads: the web build of the game. */
  playUrl: '/play/',
} as const;

/** Settings of the page's behaviour (the mockup's «Поведение»). */
export const behavior = {
  /** The hero's falling particles. */
  particles: 'dust' as 'dust' | 'rain' | 'off',
  /** Which platform to highlight; `auto` detects it from the browser. */
  platform: 'auto' as 'auto' | 'windows' | 'mac' | 'linux' | 'web',
  /** How long each hero line stays after it is typed, ms. */
  heroLineHoldMs: 3400,
  /** Typing speed of the hero dialogue, ms per character. */
  heroTypeMs: 32,
  /** How often the screenshot fan turns to the next frame, ms. */
  screenshotIntervalMs: 5200,
};

const repo = site.repoUrl.replace(/\/+$/, '');

/** Everything derived from the repository address. */
export const links = {
  repo,
  releases: `${repo}/releases`,
  issues: `${repo}/issues`,
  newIssue: `${repo}/issues/new`,
  contributing: `${repo}/blob/main/CONTRIBUTING.md`,
  cloneUrl: `${repo}.git`,
  /** Prefix of every release file: `<prefix>-win-x64-setup.exe`. */
  releaseFilePrefix: `${repo}/releases/download/v${site.version}/On-the-other-side-${site.version}`,
} as const;
