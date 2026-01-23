export interface Member {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  twitter: string;
  tags: string[];
  isCore?: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  type: 'IRL' | 'Online';
  image: string;
  link: string;
}

export interface Stat {
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Tweet {
  id: string;
  handle: string;
  name: string;
  avatar: string;
  content: string;
  date: string;
  link: string;
  likes?: string;
  retweets?: string;
}

export interface Partner {
  name: string;
  logo: string;
  url: string;
}

export type FilterType = 'All' | 'Core Team' | 'Rust' | 'Frontend' | 'Design' | 'Content' | 'Growth' | 'BizDev';