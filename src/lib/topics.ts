import { getCollection, type CollectionEntry } from 'astro:content';

export type TopicData = CollectionEntry<'topics'>['data'];

export interface TrainerMeta {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  summary: string;
  relatedTopicIds: string[];
}

export const TRAINERS: TrainerMeta[] = [
  {
    slug: 'sistemy-schisleniya',
    title: 'Системы счисления (2 ↔ 8 ↔ 10 ↔ 16)',
    shortTitle: 'Системы счисления',
    badge: 'Гл. 2',
    summary: 'Живой конвертер с разбором триад, тетрад и деления в столбик + режим экзаменационных задач с проверкой.',
    relatedTopicIds: ['glava2-sistemy-schisleniya', 'glava3-kodirovanie'],
  },
  {
    slug: 'excel',
    title: 'Формулы и ссылки Microsoft Excel',
    shortTitle: 'Формулы Excel',
    badge: 'Разд. 9',
    summary: 'Тренажёр копирования относительных, абсолютных и смешанных ссылок ($A$1) и ловушек SUM / AVERAGE / COUNT на живой сетке.',
    relatedTopicIds: ['tablichny-redaktor-excel'],
  },
  {
    slug: 'access',
    title: 'Песочница запросов Microsoft Access',
    shortTitle: 'Запросы Access',
    badge: 'Разд. 10',
    summary: 'Интерактивная таблица БД с живой фильтрацией по AND / OR / NOT, шаблонам * и ?, арифметике и панелью навигации записей.',
    relatedTopicIds: ['bazy-dannykh-access'],
  },
  {
    slug: 'algoritmy',
    title: 'Трассировка алгоритмов и блок-схем',
    shortTitle: 'Алгоритмы',
    badge: 'Разд. 11',
    summary: 'Пошаговый симулятор циклов и алгоритма Евклида с таблицей переменных + практикум по 8 задачам Главы 11.',
    relatedTopicIds: ['algoritmy'],
  },
  {
    slug: 'test',
    title: 'Экзаменационный тренажёр по всему курсу',
    shortTitle: 'Экзамен по курсу',
    badge: '81 вопр.',
    summary: 'Самопроверка в режиме карточек и экзамена по всем 13 темам с выбором разделов и повтором ошибок.',
    relatedTopicIds: [],
  },
];

export async function getAllTopics(): Promise<TopicData[]> {
  const entries = await getCollection('topics');
  return entries.map((e) => e.data).sort((a, b) => (a.order || 999) - (b.order || 999));
}

export function groupTopicsByCategory(topics: TopicData[]): Array<{ category: string; items: TopicData[] }> {
  const map = new Map<string, TopicData[]>();
  for (const t of topics) {
    const cat = t.category || 'Информатика';
    if (!map.has(cat)) map.set(cat, []);
    map.get(cat)!.push(t);
  }
  return [...map.entries()].map(([category, items]) => ({ category, items }));
}

export function pluralRu(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export function stripHtmlServer(html: string): string {
  return String(html || '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getRelatedTrainer(topicId: string): TrainerMeta | undefined {
  return TRAINERS.find((tr) => tr.relatedTopicIds.includes(topicId));
}
