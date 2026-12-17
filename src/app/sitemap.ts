import { NAV, FOOTER, LEADERBOARDS, POSTS, slugify } from '@/lib/site';
export default function sitemap() {
  const b = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const paths = new Set<string>(['/', '/pricing', '/signup', '/login']);
  [...NAV.flatMap(g => g.items.map(i => i.href)), ...FOOTER.flatMap(c => c.links.map(l => l[1]))].forEach(h => paths.add(h.split('#')[0]));
  LEADERBOARDS.forEach(l => paths.add(`/leaderboard/${l.slug}`)); POSTS.forEach(p => paths.add(`/blog/${slugify(p[1])}`));
  return [...paths].map(p => ({ url: b + p }));
}
