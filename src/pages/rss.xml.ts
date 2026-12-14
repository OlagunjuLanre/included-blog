import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticles } from '../lib/articles';
import { site } from '../lib/site';

export async function GET(context: APIContext) {
  const articles = (await getArticles()).filter((a) => !a.data.placeholder);
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.summary,
      pubDate: a.data.publishDate,
      link: `/articles/${a.id}/`,
      categories: a.data.tags,
    })),
    customData: '<language>en-gb</language>',
  });
}
