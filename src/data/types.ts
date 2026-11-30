import type { ImageMetadata } from 'astro';

export type Locale = 'en' | 'fr';

export interface Link {
  label: string;
  href: string;
}

export interface Bullet {
  /** Optional bold lead-in, e.g. "Early warning." */
  lead?: string;
  text: string;
}

export interface Job {
  role: string;
  org: string;
  orgHref?: string;
  dates: string;
  place: string;
  title: string;
  stack: string[];
  intro?: string;
  bullets: Bullet[];
  note?: string;
  /** Optional link to the project's source code */
  codeHref?: string;
}

export interface Featured {
  name: string;
  href: string;
  tagline: string;
  status: string;
  stack: string[];
  intro: string;
  bullets: Bullet[];
}

export interface Degree {
  name: string;
  school: string;
  schoolHref: string;
  dates: string;
  place: string;
  highlight?: string;
  coursework: string;
  note?: string;
}

export interface Event {
  date: string;
  name: string;
  href?: string;
  organiser: string;
  organiserHref?: string;
  result?: string;
  /** 1 = gold, 2 = silver */
  place?: 1 | 2;
  images: ImageMetadata[];
}

export interface CommunityItem {
  role: string;
  org: string;
  orgHref: string;
  dates: string;
  text: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: { work: string; experience: string; education: string; events: string; skills: string };
  hero: {
    greeting: string;
    role: string;
    status: string;
    pitch: string;
    cvLabel: string;
    cvHref: string;
    contactLabel: string;
  };
  sections: {
    featured: string;
    experience: string;
    education: string;
    events: string;
    eventsIntro: string;
    community: string;
    skills: string;
    languages: string;
    beyond: string;
    contact: string;
  };
  labels: { stack: string; coursework: string; viewCode: string; participant: string; photos: string };
  featured: Featured;
  jobs: Job[];
  degrees: Degree[];
  events: Event[];
  community: CommunityItem[];
  skills: { group: string; items: string }[];
  languages: { name: string; level: string }[];
  beyond: string[];
  contact: { text: string; email: string; links: Link[] };
}
