/** The header's links. `id` is the section's `id` on the page. */
export const navItems = [
  { id: 'about', label: 'Об игре' },
  { id: 'download', label: 'Скачать' },
  { id: 'source', label: 'Исходный код' },
  { id: 'contact', label: 'Контакты' },
] as const;

export type SectionId = (typeof navItems)[number]['id'];

export const header = {
  homeAria: 'На главную',
  githubLabel: 'GitHub',
  playLabel: 'Играть',
};
