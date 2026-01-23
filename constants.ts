import { Member, Event, Stat, FaqItem, Tweet, Partner } from './types';

export const MEMBERS: Member[] = [
  {
    id: '1',
    name: 'Ana Silva',
    role: 'Core Contributor',
    company: 'Superteam Brazil',
    image: 'https://picsum.photos/200/200?random=1',
    twitter: 'https://twitter.com',
    tags: ['Core Team', 'Growth'],
    isCore: true,
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    role: 'Senior Rust Dev',
    company: 'Solana Labs',
    image: 'https://picsum.photos/200/200?random=2',
    twitter: 'https://twitter.com',
    tags: ['Rust', 'Dev'],
  },
  {
    id: '3',
    name: 'Beatriz Costa',
    role: 'Product Designer',
    company: 'Freelance',
    image: 'https://picsum.photos/200/200?random=3',
    twitter: 'https://twitter.com',
    tags: ['Design', 'Frontend'],
  },
  {
    id: '4',
    name: 'João Santos',
    role: 'Community Manager',
    company: 'Superteam Brazil',
    image: 'https://picsum.photos/200/200?random=4',
    twitter: 'https://twitter.com',
    tags: ['Core Team', 'Content'],
    isCore: true,
  },
  {
    id: '5',
    name: 'Mariana Oliveira',
    role: 'Content Creator',
    company: 'Web3 Daily',
    image: 'https://picsum.photos/200/200?random=5',
    twitter: 'https://twitter.com',
    tags: ['Content'],
  },
  {
    id: '6',
    name: 'Pedro Alvares',
    role: 'Founder',
    company: 'DeFi Brazil',
    image: 'https://picsum.photos/200/200?random=6',
    twitter: 'https://twitter.com',
    tags: ['BizDev', 'Rust'],
  },
   {
    id: '7',
    name: 'Lucas Ferreira',
    role: 'Frontend Engineer',
    company: 'Metaplex',
    image: 'https://picsum.photos/200/200?random=7',
    twitter: 'https://twitter.com',
    tags: ['Frontend', 'Dev'],
  },
];

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Solana São Paulo Meetup',
    date: 'Feb 07, 2026',
    location: 'São Paulo, SP',
    type: 'IRL',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1932&auto=format&fit=crop',
    link: '#'
  },
  {
    id: '2',
    title: 'Rust Bootcamp Brazil',
    date: 'Feb 14, 2026',
    location: 'Online',
    type: 'Online',
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1931&auto=format&fit=crop',
    link: '#'
  },
  {
    id: '3',
    title: 'Rio Web3 Social',
    date: 'Feb 21, 2026',
    location: 'Rio de Janeiro, RJ',
    type: 'IRL',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1770&auto=format&fit=crop',
    link: '#'
  }
];

export const STATS: Stat[] = [
  { label: 'Members', value: '1,200', suffix: '+' },
  { label: 'Bounties Won', value: '450', suffix: '+' },
  { label: 'Events Hosted', value: '50', suffix: '+' },
  { label: 'Community GDP', value: '2.5', prefix: '$', suffix: 'M' },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is Superteam Brazil?',
    answer: 'Superteam Brazil is a community of developers, creatives, and founders working together to build the Solana ecosystem in Brazil. We provide mentorship, funding opportunities, and a network for growth.'
  },
  {
    question: 'How do I become a member?',
    answer: 'You can join our Discord to start contributing. Membership is earned through contribution—whether by winning bounties, receiving grants, or consistently adding value to the community.'
  },
  {
    question: 'Do I need to be a developer to join?',
    answer: 'No! We welcome designers, writers, marketers, and founders. Web3 needs diverse skill sets, and there are bounties and opportunities for everyone.'
  },
  {
    question: 'What opportunities are available?',
    answer: 'We offer access to global hackathons, project grants, paid bounties (freelance tasks), and job placements within the Solana ecosystem.'
  }
];

export const PARTNERS: Partner[] = [
  { 
    name: 'Solana Foundation', 
    logo: 'https://unavatar.io/twitter/solana',
    url: 'https://solana.org' 
  },
  {
    name: 'Metaplex',
    logo: 'https://unavatar.io/twitter/metaplex',
    url: 'https://www.metaplex.com'
  },
  {
    name: 'Pyth',
    logo: 'https://unavatar.io/twitter/PythNetwork',
    url: 'https://pyth.network'
  },
  {
    name: 'Drift',
    logo: 'https://unavatar.io/twitter/DriftProtocol',
    url: 'https://www.drift.trade'
  },
  {
    name: 'Jupiter',
    logo: 'https://unavatar.io/twitter/JupiterExchange',
    url: 'https://jup.ag'
  },
  {
    name: 'Magic Eden',
    logo: 'https://unavatar.io/twitter/MagicEden',
    url: 'https://magiceden.io'
  }
];

export const TWEETS: Tweet[] = [
  {
    id: '1',
    handle: '@kauenet',
    name: 'Kauê',
    avatar: 'https://picsum.photos/200/200?random=20',
    content: "Just submitted my first bounty through Superteam Brazil! The support from the community has been unreal. 🇧🇷 If you're a dev in Brazil, you need to join. #Solana",
    date: '2h ago',
    link: 'https://x.com/kauenet/status/2012222007966892291?s=20',
    likes: '42',
    retweets: '12'
  },
  {
    id: '2',
    handle: '@TryNoahAI',
    name: 'Noah AI',
    avatar: 'https://picsum.photos/200/200?random=21',
    content: "Watching the Brazilian Solana ecosystem explode thanks to Superteam Brazil. The talent density here is world-class. 🌎🚀",
    date: '5h ago',
    link: 'https://x.com/TryNoahAI/status/2013290982205440482?s=20',
    likes: '128',
    retweets: '34'
  },
  {
    id: '3',
    handle: '@SuperteamBR',
    name: 'Superteam Brasil',
    avatar: 'https://picsum.photos/200/200?random=22',
    content: "Another successful Hacker House in the books! Over 200 builders, 50 projects shipped, and infinite vibes. We are just getting started. 🇧🇷🔥",
    date: '1d ago',
    link: 'https://x.com/SuperteamBR/status/2013669905497800844?s=20',
    likes: '500',
    retweets: '89'
  }
];