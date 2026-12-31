export type FocusKey = "embedded" | "iot" | "automation" | "control";

export interface FocusWord {
  key: FocusKey;
  text: string;
}

export type ProjectStatus =
  "FREELANCE" | "INTERNSHIP" | "RESEARCH" | "WORKSHOP" | "UNDERGRADUATE THESIS" | "COMPETITION";

export interface ProjectImage {
  src: string;
  top?: string;
  left?: string;
  width?: string;
  height?: string;
  ratio?: string;
  z?: number;
}

export interface Project {
  id: string;
  status: ProjectStatus;
  statusColor: string;
  year: string;
  org: string;
  orgSize?: string;
  title: string[];
  titleSize?: string;
  summary: string;
  banner: string;
  gallery?: { aspect?: string; back: ProjectImage; front?: ProjectImage };
  detail: {
    title: string;
    responsibilities: string;
    techStack: string[];
    period?: string;
    overview?: string;
    features?: string[];
    problem?: string;
    approach?: string;
    outcome?: string;
    githubUrl: string;
  };
}

export type ExperienceIcon = "team" | "work" | "education";

export interface Experience {
  id: string;
  icon: ExperienceIcon;
  role: string;
  org: string;
  badges: [type: string, status: string];
  start: string;
  end: string;
  achievements: string[];
  image?: { src: string };
  link?: { href: string; label: string };
}

export interface Skill {
  name: string;
  icon: string;
  style?: "brand" | "line";
  color: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: Skill[];
}

export interface Certification {
  title: string;
  label?: string;
  image: string;
  width: number;
  height: number;
  kind: "badge" | "certificate";
  url?: string;
  award?: boolean;
}

export type ContactId = "email" | "linkedin" | "github" | "instagram" | "whatsapp";

export interface ContactItem {
  id: ContactId;
  label: string;
  handle: string;
  description: string;
  href: string;
}
