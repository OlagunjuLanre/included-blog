import { getCollection, type CollectionEntry } from 'astro:content';
import type { PillarSlug } from './pillars';

export type Article = CollectionEntry<'articles'>;

export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles', (a) => import.meta.env.DEV || !a.data.draft);
  return all.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

export async function getArticlesInPillar(pillar: PillarSlug) {
  return (await getArticles()).filter((a) => a.data.pillar === pillar);
}

/** Same pillar first, then shared tags, then newest. */
export function relatedTo(article: Article, all: Article[], count = 3) {
  const score = (a: Article) =>
    (a.data.pillar === article.data.pillar ? 10 : 0) + a.data.tags.filter((t) => article.data.tags.includes(t)).length;
  return all
    .filter((a) => a.id !== article.id)
    .sort((a, b) => score(b) - score(a) || b.data.publishDate.valueOf() - a.data.publishDate.valueOf())
    .slice(0, count);
}
