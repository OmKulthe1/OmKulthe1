/**
 * Modular education, achievements, and certifications entries.
 */

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface AchievementItem {
  title: string;
  description: string;
  tag?: string;
}

export interface CertificationItem {
  name: string;
  issuer?: string;
  highlight?: boolean;
}

export const education: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science Engineering (AI & Analytics Specialization)',
    institution: 'MIT ADT University',
    period: '2023 – 2027',
    location: 'Pune, Maharashtra',
    highlights: [
      'Specializing in Artificial Intelligence & Analytics alongside strong systems and algorithmic foundations.',
      'President (Aug 2025 – Present) & Former Tech Lead of Arcade Game Dev Club.',
    ],
  },
];

export const achievements: AchievementItem[] = [
  {
    title: 'Unity Certified Associate: Programmer',
    description: 'Certification awarded by Unity Technologies.',
    tag: 'Certified',
  },
  {
    title: 'Winner — SHODH 1.0 Hackathon 2025',
    description:
      'Developed a smart water leakage detection system using ESP32 and water flow sensors.',
    tag: '1st Place',
  },
  {
    title: 'Global Game Jam Participant (2 Consecutive Years)',
    description:
      'Contributed collaborative game development projects for Global Game Jam 2025 & 2026.',
    tag: '2025 & 2026',
  },
  {
    title: 'Published 7+ Games on Itch.io',
    description:
      'Shipped indie games involving gameplay systems, AI, procedural generation, and multiplayer mechanics.',
    tag: 'Itch.io',
  },
];

export const certifications: CertificationItem[] = [
  {
    name: 'Unity Certified Associate: Programmer',
    issuer: 'Unity Technologies',
    highlight: true,
  },
  {
    name: 'Introduction to Generative AI Learning Path Specialization',
    issuer: 'Google Cloud',
  },
  {
    name: 'Programming in Python',
    issuer: 'Meta',
  },
  {
    name: 'Introduction to Game Design',
    issuer: 'Epic Games',
  },
  {
    name: 'Computational Thinking for Problem Solving',
    issuer: 'University of Pennsylvania',
  },
  {
    name: 'Design and Analysis of Algorithms',
  },
  {
    name: 'Fundamentals of Visualization in Tableau',
  },
];
