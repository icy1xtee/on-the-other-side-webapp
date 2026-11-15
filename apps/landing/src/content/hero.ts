/** The first screen: the title, the pitch, the buttons and the dialogue box at the bottom. */

export const hero = {
  eyebrow: 'ВИЗУАЛЬНАЯ НОВЕЛЛА · В РАЗРАБОТКЕ',
  /** The title, word by word; the accent word comes on its own line with the shine. */
  titleWords: ['on', 'the', 'other'],
  titleAccent: 'side',
  lede: 'Город под бесконечным дождём, пустая станция и голос, который зовёт с другого берега реки.',
  meta: { versionLabel: 'ВЕРСИЯ', otherPlatforms: 'ДРУГИЕ ПЛАТФОРМЫ ↓' },
  cta: {
    /** `{platform}` is replaced with the detected system's name. */
    download: 'Скачать для {platform}',
    play: 'Играть в браузере',
    allPlatforms: 'Все платформы',
    githubAria: 'Исходный код на GitHub',
  },
  scrollHint: 'ЛИСТАЙТЕ',
  scrollAria: 'Листать вниз',
  nextLineAria: 'Следующая реплика',
  /** The dialogue box cycles through these; an empty `name` is the narrator. */
  dialogue: [
    {
      name: 'Мила',
      scene: 'ГЛАВА 1 · ТИХАЯ СТАНЦИЯ',
      text: 'Ты ведь тоже это слышишь? Будто кто-то зовёт с другой стороны реки.',
    },
    {
      name: '',
      scene: 'ГЛАВА 1 · МОСТ В ТУМАНЕ',
      text: 'Мост тонет в тумане. Фонари на том берегу горят ровно, не мигая.',
    },
    {
      name: 'Мила',
      scene: 'ГЛАВА 1 · МОСТ В ТУМАНЕ',
      text: 'Тогда держись рядом. Я не знаю, что нас ждёт на той стороне.',
    },
  ],
} as const;

/** The phrases running along under the first screen. */
export const marquee = [
  'Ты ведь тоже это слышишь?',
  'Фонари на том берегу горят ровно, не мигая',
  'Я не знаю, что нас ждёт на той стороне',
] as const;
