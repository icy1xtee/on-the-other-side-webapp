import heroBackground from '@/assets/hero-bg.webp';

export interface Screenshot {
  caption: string;
  /** The frame's picture; without one the slot shows a placeholder. */
  image?: string;
  /** Put the character's art over the frame. */
  withCharacter?: boolean;
}

/** The fan of frames in «Об игре». Add a picture to `image` as soon as there is a screenshot. */
export const screenshots: readonly Screenshot[] = [
  { caption: 'Тихая станция', image: heroBackground, withCharacter: true },
  { caption: 'Мост в тумане' },
  { caption: 'Набережная' },
];

export const screenshotsText = {
  frameWord: 'КАДР',
  frameAria: (n: number, caption: string) => `Кадр ${n}: ${caption}`,
  placeholder: (caption: string) => `Скриншот · ${caption}`,
};
