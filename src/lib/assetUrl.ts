/**
 * Resolves local public asset paths relative to the current Vite base URL so
 * images work identically on localhost, GitHub Pages subpaths
 * (https://user.github.io/repo/), Vercel, and custom root domains.
 */
export function assetUrl(url: string): string {
  if (!url) return url;
  if (/^(https?:|data:|blob:)/i.test(url)) return url;
  const clean = url.replace(/^\.?\//, '');
  const base = import.meta.env.BASE_URL || './';
  if (base === './' || base === '.') return `./${clean}`;
  return `${base.replace(/\/$/, '')}/${clean}`;
}
