import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllPosts, postUrl } from '../lib/posts';
import { kindOfCollection } from '../lib/kinds';
import { site } from '../lib/site';

// Every kind of post, newest first. Example posts from the design kit stay out.
export async function GET(context: APIContext) {
  const posts = (await getAllPosts()).filter((p) => !p.data.placeholder);
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.publishDate,
      link: postUrl(p),
      categories: [kindOfCollection(p.collection).name, ...p.data.tags],
    })),
    customData: '<language>en-gb</language>',
  });
}
