import type { CollectionEntry } from 'astro:content';
import type { PillarSlug } from './pillars';
import { getPosts } from './posts';

export type Article = CollectionEntry<'articles'>;

export const getArticles = () => getPosts('articles');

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
