// Blog posts as the site shows them. One place for the rules, so the home page's Notes section and
// the menu's "Notes" link always agree.
import { getCollection, type CollectionEntry } from 'astro:content';

// The Notes section and the "Notes" menu link appear only from this many published posts on.
export const NOTES_MIN_POSTS = 2;

/** Published posts, newest first. Drafts show while developing (npm run dev), never in a production build. */
export async function getPublishedPosts(): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** True once there are enough published posts to show Notes on the home page and in the menu. */
export async function hasNotes(): Promise<boolean> {
  return (await getPublishedPosts()).length >= NOTES_MIN_POSTS;
}
