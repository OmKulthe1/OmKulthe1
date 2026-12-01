/**
 * Edit this file to personalize your profile, bio, availability status, and links.
 * Everything across the header, sidebar, hero README, contact card, and SEO tags
 * reads directly from this single source of truth.
 */

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: 'github' | 'linkedin' | 'itch' | 'twitter' | 'globe' | 'mail';
}

export interface ProfileHighlight {
  label: string;
  value: string;
}

export interface MilestoneCard {
  value: string;
  label: string;
  sublabel: string;
  icon: 'gamepad' | 'users' | 'trophy' | 'award';
  accent: 'purple' | 'blue' | 'amber' | 'green';
}

export interface ProfileData {
  name: string;
  handle: string;
  monogram: string;
  /** Optional image path inside `public/` (e.g. '/avatar.jpg'). If omitted, displays the monogram avatar. */
  avatarPath?: string;
  role: string;
  tagline: string;
  location: string;
  timezone: string;
  company: string;
  email: string;
  phone?: string;
  website: string;
  status: {
    available: boolean;
    label: string;
    emoji: string;
  };
  bio: string;
  readmeIntro: string[];
  highlights: ProfileHighlight[];
  milestones: MilestoneCard[];
  socials: SocialLink[];
  seo: {
    title: string;
    description: string;
  };
}

export const profile: ProfileData = {
  name: 'Om Kulthe',
  handle: 'OmKulthe1',
  monogram: 'OK',
  avatarPath: '/profile.jpg',
  role: 'Software, Game & Backend Developer',
  tagline:
    'Computer Science student building gameplay systems, scalable REST APIs, and AI-powered applications.',
  location: 'Pune, Maharashtra - 412201',
  timezone: 'IST · UTC+5:30',
  company: 'MIT ADT University · B.Tech CSE (AI & Analytics)',
  email: 'omkulthe90@gmail.com',
  phone: '+91-9075662280',
  website: 'https://github.com/OmKulthe1',
  status: {
    available: true,
    label: 'Open to Internships & Roles',
    emoji: '●',
  },
  bio: 'Computer Science undergraduate with hands-on experience across software development, game engines, and backend systems. Passionate about problem solving, algorithms, and interactive experiences.',
  readmeIntro: [
    'Skilled in C++, Python, Unity, Flutter, and Django with practical experience shipping gameplay systems, cross-platform mobile apps, REST APIs, AI agent workflows, and procedural generation.',
    'Currently serving as President of the Arcade Game Dev Club at MIT ADT University (45+ members), mentoring developers in Unity, Godot, C#, debugging, and software architecture.',
  ],
  highlights: [
    { label: 'Itch.io Games', value: '7+' },
    { label: 'Club Led', value: '45+ devs' },
    { label: 'B.Tech CSE', value: '2023–27' },
  ],
  milestones: [
    {
      value: '7+ Games',
      label: 'Published on Itch.io',
      sublabel: 'AI, procedural & multiplayer',
      icon: 'gamepad',
      accent: 'purple',
    },
    {
      value: '45+ Devs',
      label: 'Arcade Game Dev Club',
      sublabel: 'President & former Tech Lead',
      icon: 'users',
      accent: 'blue',
    },
    {
      value: '1st Place',
      label: 'SHODH 1.0 Hackathon',
      sublabel: 'ESP32 smart water sensor',
      icon: 'trophy',
      accent: 'amber',
    },
    {
      value: 'Certified',
      label: 'Unity Programmer',
      sublabel: 'Unity Certified Associate',
      icon: 'award',
      accent: 'green',
    },
  ],
  socials: [
    {
      label: 'GitHub',
      handle: 'github.com/OmKulthe1',
      href: 'https://github.com/OmKulthe1',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      handle: 'in/omkulthee',
      href: 'https://linkedin.com/in/omkulthee',
      icon: 'linkedin',
    },
    {
      label: 'Itch.io',
      handle: 'omkulthe.itch.io',
      href: 'https://omkulthe.itch.io',
      icon: 'itch',
    },
  ],
  seo: {
    title: 'Om Kulthe — Software, Game & Backend Developer',
    description:
      'Resume and project portfolio of Om Kulthe — Computer Science student skilled in C++, Python, Unity, Flutter, Django, AI workflows, and Game Development.',
  },
};
