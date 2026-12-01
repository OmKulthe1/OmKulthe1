export interface SiteFeatures {
  defaultTheme: 'dark' | 'light';
  showHighlightsStrip: boolean;
  showCommandPalette: boolean;
  showPrintButton: boolean;
  /** Optional path inside `public/` (e.g. '/resume.pdf'). Leave undefined to use the built-in Print/PDF stylesheet. */
  resumePdfPath?: string;
}

export const siteConfig: SiteFeatures = {
  defaultTheme: 'dark',
  showHighlightsStrip: true,
  showCommandPalette: true,
  showPrintButton: true,
  resumePdfPath: '/resume.pdf',
};

/**
 * GitHub Linguist language & stack colors for repository and skill badges.
 */
export const languageColors: Record<string, string> = {
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  Python: '#3572A5',
  Java: '#b07219',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Unity: '#222c37',
  'Unreal Engine 5': '#0e1128',
  Godot: '#478cbf',
  Flutter: '#02569B',
  Django: '#092e20',
  Flask: '#8b949e',
  'React.js': '#61dafb',
  PyTorch: '#ee4c2c',
  n8n: '#ea4b71',
  Astro: '#ff5d01',
  Tailwind: '#38bdf8',
  HTML: '#e34c26',
  CSS: '#663399',
  Git: '#f05032',
  GitHub: '#8b949e',
  'REST APIs': '#3fb950',
};

export function getLanguageColor(language: string): string {
  return languageColors[language] ?? '#8b949e';
}
