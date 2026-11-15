import { links } from './site';

export const source = {
  label: { number: '03', text: 'ИСХОДНЫЙ КОД' },
  title: 'Код открыт на GitHub',
  text: 'Движок, сценарий и интерфейс лежат в одном репозитории под лицензией MIT. Соберите игру сами, переведите её на свой язык или пришлите исправление.',
  actions: {
    repo: 'Открыть репозиторий',
    reportBug: 'Сообщить об ошибке',
    contribute: 'Как помочь проекту',
  },
  terminal: {
    title: '~/on-the-other-side',
    copy: 'КОПИРОВАТЬ',
    copied: 'СКОПИРОВАНО ✓',
    /** What «Копировать» puts on the clipboard. */
    copyText: `git clone ${links.cloneUrl}`,
    lines: [
      { kind: 'command', text: `git clone ${links.cloneUrl}` },
      { kind: 'comment', text: '# установить зависимости' },
      { kind: 'command', text: 'cd on-the-other-side && npm install' },
      { kind: 'comment', text: '# запустить в режиме разработки' },
      { kind: 'command', text: 'npm run dev' },
      { kind: 'output', text: '  ➜ Local: http://localhost:5173/' },
    ],
  },
} as const;
