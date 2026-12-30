export type ProjectCategory = 'All' | 'Full-Stack' | 'AI' | 'Embedded / IoT';

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface Profile {
  name: string;
  handle: string;
  github: string;
  headline: string;
  subheadline: string;
  location: string;
  education: string;
  graduationTarget: string;
  email: string;
  resumeUrl: string;
  v1ArchiveUrl: string;
  bio: string[];
  quickPitch: string;
  socials: SocialLink[];
}

export interface ProjectImagePlaceholder {
  id: string;
  label: string;
  caption: string;
  aspectRatio: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  featured: boolean;
  category: Exclude<ProjectCategory, 'All'>[];
  year: string;
  awardOrTag: string;
  oneLiner: string;
  role: string;
  timeline: string;
  stack: string[];
  problem: string;
  architecture: string;
  tradeoffs: string[];
  links: {
    github?: string;
    live?: string;
  };
  images: ProjectImagePlaceholder[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: 'experience' | 'achievement' | 'certification';
  outcome: string;
  highlights: string[];
}

export interface SkillsGroup {
  index: string;
  title: string;
  items: string[];
}

export interface LoreItem {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface DevDiaryEntry {
  id: string;
  hash: string;
  date: string;
  repo: string;
  message: string;
}

export type AchievementCategory = 'hackathons' | 'competitions' | 'certificates';

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  title: string;
  organization: string;
  year: string;
  result: string;
  description?: string;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  timeline: ExperienceItem[];
  achievements: AchievementItem[];
  skills: SkillsGroup[];
  lore: LoreItem[];
  devDiary: DevDiaryEntry[];
  starterPrompts: string[];
}
