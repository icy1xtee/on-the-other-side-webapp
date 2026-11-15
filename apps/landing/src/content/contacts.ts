import { links } from './site';

export const contacts = {
  label: { number: '04', text: 'КОНТАКТЫ' },
  title: 'Напишите нам',
  text: 'Вопросы, отзывы и предложения принимаем на почту и в Telegram. Об ошибках удобнее сообщать через GitHub Issues — так их проще отследить.',
  channels: [
    { label: 'ПОЧТА', value: 'hello@ontheotherside.dev', href: 'mailto:hello@ontheotherside.dev' },
    { label: 'TELEGRAM', value: '@otherside_vn', href: 'https://t.me/otherside_vn' },
    { label: 'DISCORD', value: 'Сервер сообщества', href: 'https://discord.gg/' },
    { label: 'GITHUB', value: 'Issues и обсуждения', href: links.issues },
  ],
} as const;
