// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * GitHub Pages deployment configuration.
 *
 * Replace `CUSTOM_SITE` / `CUSTOM_BASE` below with your own values, OR leave them
 * as `undefined` to automatically infer them from GitHub Actions (`GITHUB_REPOSITORY`)
 * when deployed via `.github/workflows/deploy.yml`.
 *
 * Examples:
 * - User/org site (`https://username.github.io/`):
 *   site: 'https://username.github.io', base: '/'
 * - Project repo site (`https://username.github.io/resume/`):
 *   site: 'https://username.github.io', base: '/resume'
 * - Custom domain (with `public/CNAME`):
 *   site: 'https://yourdomain.com', base: '/'
 */
const CUSTOM_SITE = undefined;
const CUSTOM_BASE = undefined;

function resolveGitHubPagesConfig() {
  const hasCname = fs.existsSync(new URL('./public/CNAME', import.meta.url));
  const repoSlug = process.env.GITHUB_REPOSITORY; // e.g. "octocat/resume"
  const owner = process.env.GITHUB_REPOSITORY_OWNER;

  let site = CUSTOM_SITE ?? 'https://omkulthe1.github.io';
  let base = CUSTOM_BASE ?? '/';

  if (!CUSTOM_SITE && process.env.GITHUB_ACTIONS === 'true' && repoSlug && owner) {
    const [, repoName] = repoSlug.split('/');
    site = `https://${owner}.github.io`;
    const isUserSite = repoName?.toLowerCase() === `${owner.toLowerCase()}.github.io`;
    if (!CUSTOM_BASE && !hasCname && repoName && !isUserSite) {
      base = `/${repoName}`;
    }
  }

  return { site, base };
}

const { site, base } = resolveGitHubPagesConfig();

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: true,
    },
  },
});

