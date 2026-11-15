import { links, site } from './site';

export type PlatformId = 'windows' | 'mac' | 'linux' | 'web';

interface DownloadLink {
  label: string;
  /** What follows `links.releaseFilePrefix`. */
  fileSuffix: string;
}

export interface PlatformCard {
  id: PlatformId;
  /** The three letters in the icon. */
  badge: string;
  name: string;
  description: string;
  /** The main button. A web card plays instead of downloading. */
  primary: { label: string; arrow: string } & ({ fileSuffix: string } | { href: string });
  /** Smaller links under the button. */
  secondary: readonly DownloadLink[];
  /** A line instead of links (the web card). */
  note?: string;
}

export const downloads = {
  label: { number: '02', text: 'СКАЧАТЬ' },
  title: 'Выберите платформу',
  versionLabel: 'ВЕРСИЯ',
  allReleases: 'Все релизы и контрольные суммы →',
  yourSystem: 'ВАША СИСТЕМА',
};

/** The cards, in the order they appear. The names are also used in the hero's «Скачать для …». */
export const platformCards: readonly PlatformCard[] = [
  {
    id: 'windows',
    badge: 'WIN',
    name: 'Windows',
    description: 'Windows 10 и новее, 64-бит',
    primary: { label: 'Скачать .exe', arrow: '↓', fileSuffix: '-win-x64-setup.exe' },
    secondary: [{ label: 'ПОРТАТИВНАЯ .ZIP', fileSuffix: '-win-x64-portable.zip' }],
  },
  {
    id: 'mac',
    badge: 'MAC',
    name: 'macOS',
    description: 'macOS 12 и новее, Apple Silicon и Intel',
    primary: { label: 'Скачать .dmg', arrow: '↓', fileSuffix: '-mac-universal.dmg' },
    secondary: [{ label: 'АРХИВ .ZIP', fileSuffix: '-mac-universal.zip' }],
  },
  {
    id: 'linux',
    badge: 'LNX',
    name: 'Linux',
    description: 'x86_64, большинство дистрибутивов',
    primary: { label: 'Скачать .AppImage', arrow: '↓', fileSuffix: '-linux-x86_64.AppImage' },
    secondary: [
      { label: '.DEB', fileSuffix: '-linux-amd64.deb' },
      { label: '.TAR.GZ', fileSuffix: '-linux-x86_64.tar.gz' },
    ],
  },
  {
    id: 'web',
    badge: 'WEB',
    name: 'Браузер',
    description: 'Без установки. Сохранения хранятся в браузере.',
    primary: { label: 'Играть онлайн', arrow: '→', href: site.playUrl },
    secondary: [],
    note: 'CHROME · FIREFOX · SAFARI',
  },
];

export function fileUrl(fileSuffix: string): string {
  return `${links.releaseFilePrefix}${fileSuffix}`;
}

/** Where a card's main button leads. */
export function primaryHref(card: PlatformCard): string {
  return 'href' in card.primary ? card.primary.href : fileUrl(card.primary.fileSuffix);
}
