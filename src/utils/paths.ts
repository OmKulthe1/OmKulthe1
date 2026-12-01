/**
 * Builds base-aware URLs so every route and asset works both at root
 * (`https://user.github.io/`) and subpath (`https://user.github.io/repo/`).
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');

  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Normalizes a pathname by stripping the configured Astro base prefix
 * for clean active-route comparisons.
 */
export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const trimmedBase = base.replace(/\/+$/, '');

  if (trimmedBase && pathname.startsWith(trimmedBase)) {
    const rest = pathname.slice(trimmedBase.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }

  return pathname || '/';
}

