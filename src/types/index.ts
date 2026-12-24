export type SocialLabel = "GitHub" | "LinkedIn" | "X" | "Upwork" | "Email";

export interface Social {
  label: SocialLabel;
  href: string;
}

export interface Profile {
  name: string;
  alias: string;
  role: string;
  eyebrow: string;
  headline: string;
  intro: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  education: {
    school: string;
    degree: string;
    period: string;
    detail: string;
  };
  photo: string;
  resumeUrl: string;
  siteUrl: string;
  socials: Social[];
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  mode: "Remote" | "On-site" | "Hybrid";
  highlights: string[];
  tech: string[];
}

export type ProjectGroup = "Products" | "Open source" | "Personal" | "Research";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** cover crops to the frame from the top; contain shows the whole image. */
  fit: "cover" | "contain";
}

export interface Project {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  github?: string;
  href?: string;
  /** A screenshot; projects with one are shown large at the top of /projects. */
  image?: ProjectImage;
  highlight?: string;
  /** Filter group on /projects. */
  group: ProjectGroup;
  category: string;
  featured?: boolean;
}

export interface FocusItem {
  title: string;
  description: string;
  href: string;
}

export interface Publication {
  venue: string;
  year: number;
  title: string;
  authors: string;
  href: string;
  award?: string;
  summary: string;
}

export interface Article {
  title: string;
  summary: string;
  date: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}
