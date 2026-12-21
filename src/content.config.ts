// Content collections: folders of Markdown files that Astro loads as typed data.
// Every file's frontmatter is checked against its schema at build time, so a missing
// title or a mistyped date fails the build on my machine before it can reach the site.
// Docs: https://docs.astro.build/en/guides/content-collections/
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Published posts live in src/content/blog/; unfinished ones in src/content/blog/_drafts/,
  // which is gitignored, so drafts never reach GitHub. Both are loaded, so drafts can be
  // previewed with `npm run dev`; the pages leave out `draft: true` posts in production builds.
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
    // The entry id becomes the post's URL (/blog/<id>). Dropping the "_drafts/" folder
    // keeps a draft's preview URL identical to the permanent URL it gets once published.
    generateId: ({ entry }) => entry.replace(/^_drafts\//, '').replace(/\.mdx?$/, ''),
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
        // Optional cover: shown on the post and used as its share image. image() checks the
        // file exists and lets Astro optimise it; every cover needs alt text.
        cover: image().optional(),
        coverAlt: z.string().optional(),
      })
      .refine((post) => !post.cover || post.coverAlt, {
        message: 'A post with a cover needs coverAlt (alt text for the image).',
        path: ['coverAlt'],
      }),
});

export const collections = { blog };
