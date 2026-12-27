import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(body = ''): number {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 230));
}

export function formatDate(d: Date, style: 'long' | 'short' = 'long'): string {
  return d.toLocaleDateString('en-GB', {
    day: style === 'long' ? 'numeric' : undefined,
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Primary topics for essays. Each post carries exactly one of these as `tags[0]`. */
export const TAGS = [
  {
    id: 'research',
    label: 'Research',
    description: 'Notes on doing an AI PhD, mental models, and intellectual honesty.',
  },
  {
    id: 'building',
    label: 'Building',
    description: 'Lessons on startups, customer discovery, speed, and distribution.',
  },
  {
    id: 'life',
    label: 'Life',
    description: 'Essays on focus, friction, consistency, and playing the long game.',
  },
] as const;

export type TagId = (typeof TAGS)[number]['id'];

export function primaryTag(post: Post): (typeof TAGS)[number] | undefined {
  return TAGS.find((t) => t.id === post.data.tags[0]);
}

/** Returns chronological neighbours (posts sorted newest-first) plus same-topic suggestions. */
export function getRelatedPosts(
  current: Post,
  all: Post[],
): { prev?: Post; next?: Post; related: Post[] } {
  const idx = all.findIndex((p) => p.id === current.id);
  // all is sorted newest-first, so idx + 1 is older (prev) and idx - 1 is newer (next).
  const prev = idx >= 0 && idx + 1 < all.length ? all[idx + 1] : undefined;
  const next = idx > 0 ? all[idx - 1] : undefined;
  const tag = current.data.tags[0];
  const related = all
    .filter((p) => p.id !== current.id && p.data.tags[0] === tag)
    .slice(0, 2);
  return { prev, next, related };
}
