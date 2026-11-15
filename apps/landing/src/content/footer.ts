import { links, site } from './site';

export const footer = {
  copyright: `© ${site.copyrightYear} On the other side · ${site.license}`,
  links: [
    { label: 'GitHub', href: links.repo },
    { label: 'Релизы', href: links.releases },
    { label: 'Issues', href: links.issues },
  ],
  toTop: 'Наверх ↑',
};
