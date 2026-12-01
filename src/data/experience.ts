/**
 * Modular work & leadership experience timeline.
 * Add, reorder, or edit objects in `experiences` to update the timeline section.
 */

export interface ExperienceItem {
  id: string;
  role: string;
  subRoles?: string[];
  company: string;
  companyUrl?: string;
  location: string;
  employmentType: 'Leadership' | 'Internship' | 'Full-time' | 'Contract';
  period: string;
  current?: boolean;
  branchTag: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'arcade-game-dev-club',
    role: 'President & Former Tech Lead',
    subRoles: ['President (Aug 2025 – Present)', 'Tech Lead (Sept 2024 – Aug 2025)'],
    company: 'Arcade Game Dev Club, MIT ADT University',
    location: 'Pune, Maharashtra',
    employmentType: 'Leadership',
    period: 'Sept 2024 – Present',
    current: true,
    branchTag: 'HEAD -> main',
    summary:
      'Leading a 45+ member university game development community across collaborative technical builds, workshops, and game jams.',
    achievements: [
      'Leading a university game development club with 45+ active members across collaborative technical projects and game jams.',
      'Managing development workflows, technical mentorship, and team coordination for Unity and Godot projects.',
      'Organizing workshops and mentoring students in game development, debugging, and software architecture.',
      'Mentored junior developers in C#, debugging workflows, and collaborative development practices.',
    ],
    stack: ['Unity', 'Godot', 'C#', 'Git', 'GitHub'],
  },
  {
    id: 'svavas-technologies',
    role: 'Tech Intern (Mobile App & Backend Developer)',
    company: 'Svavas Technologies',
    location: 'Hybrid',
    employmentType: 'Internship',
    period: 'June 2025 – Aug 2025',
    branchTag: 'intern/2025',
    summary:
      'Built cross-platform mobile experiences and Django REST APIs powering client-to-provider service workflows.',
    achievements: [
      'Developed a cross-platform B2C home services application using Flutter.',
      'Built backend order management APIs using Django REST Framework for scheduling and order tracking.',
      'Worked on backend architecture and API integration between clients and service providers.',
    ],
    stack: ['Flutter', 'Django', 'Python', 'REST APIs'],
  },
];
