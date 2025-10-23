import type { LucideIcon } from 'lucide-react';
import { Icons } from '@/components/icons';

export type Game = {
  id: string;
  title: string;
  genre: 'Fighting' | 'Racing' | 'Shooting' | 'Mission';
  description: string;
  price: number; // 0 for free
  imageId: string;
  imageUrl?: string;
  imageHint?: string;
};

export type GameCategory = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

export const gameCategories: GameCategory[] = [
  {
    id: 'All',
    name: 'All Games',
    description: 'Browse all available games.',
    icon: Icons.Gamepad,
  },
  {
    id: 'For You',
    name: 'For You',
    description: 'Games recommended just for you by our AI.',
    icon: Icons.Sparkles,
  },
  {
    id: 'Fighting',
    name: 'Fighting',
    description: 'Engage in epic hand-to-hand combat.',
    icon: Icons.Fighting,
  },
  {
    id: 'Racing',
    name: 'Racing',
    description: 'Burn rubber and compete for the finish line.',
    icon: Icons.Racing,
  },
  {
    id: 'Shooting',
    name: 'Shooting',
    description: 'Test your aim and reflexes.',
    icon: Icons.Shooting,
  },
  {
    id: 'Mission',
    name: 'Mission',
    description: 'Embark on epic quests and adventures.',
    icon: Icons.Mission,
  },
];

export const games: Game[] = [
  {
    id: 'sf-ultra',
    title: 'Street Fighter Ultra',
    genre: 'Fighting',
    description: 'The ultimate fighting experience. Choose your champion and fight for glory.',
    price: 0,
    imageId: 'fighting-1',
  },
  {
    id: 'galaxy-brawl',
    title: 'Galaxy Brawl',
    genre: 'Fighting',
    description: 'Futuristic warriors battle for control of the cosmos. Master unique abilities.',
    price: 29.99,
    imageId: 'fighting-2',
  },
  {
    id: 'neon-fists',
    title: 'Neon Fists',
    genre: 'Fighting',
    description: 'A stylish brawler set in a cyberpunk city. Fight through gangs and corrupt corps.',
    price: 0,
    imageId: 'fighting-3',
  },
  {
    id: 'mk-11',
    title: 'Mortal Kombat 11',
    genre: 'Fighting',
    description: 'The latest installment in the iconic franchise. Deeper and more personalized than ever before.',
    price: 49.99,
    imageId: 'fighting-4',
  },
  {
    id: 'velocity-x',
    title: 'Velocity X',
    genre: 'Racing',
    description: 'Hyper-realistic racing with stunning visuals. Push your car to the limit.',
    price: 59.99,
    imageId: 'racing-1',
  },
  {
    id: 'canyon-rush',
    title: 'Canyon Rush',
    genre: 'Racing',
    description: 'Race anti-gravity ships through treacherous canyons at breakneck speeds.',
    price: 0,
    imageId: 'racing-2',
  },
  {
    id: 'dirt-demon',
    title: 'Dirt Demon',
    genre: 'Racing',
    description: 'Off-road rally racing at its most extreme. Master the drift to win.',
    price: 19.99,
    imageId: 'racing-3',
  },
  {
    id: 'grid-legends',
    title: 'Grid Legends',
    genre: 'Racing',
    description: 'A high-stakes driving experience that combines thrilling motorsport action, incredible race variety and an immersive narrative.',
    price: 39.99,
    imageId: 'racing-4',
  },
  {
    id: 'warfront-ops',
    title: 'Warfront Ops',
    genre: 'Shooting',
    description: 'A modern military shooter with intense multiplayer battles and a gripping campaign.',
    price: 0,
    imageId: 'shooting-1',
  },
  {
    id: 'cyber-sniper',
    title: 'Cyber Sniper',
    genre: 'Shooting',
    description: 'Take on contracts as an elite sniper in a sprawling futuristic metropolis.',
    price: 24.99,
    imageId: 'shooting-2',
  },
  {
    id: 'gunslinger-revenge',
    title: 'Gunslingers Revenge',
    genre: 'Shooting',
    description: 'A classic western shooter. Fast draw and faster shooting are key to survival.',
    price: 0,
    imageId: 'shooting-3',
  },
  {
    id: 'cod-mw',
    title: 'Call of Duty: Modern Warfare',
    genre: 'Shooting',
    description: 'Experience a visceral Campaign or assemble your team in the ultimate online playground with a mix of Multiplayer maps and modes.',
    price: 69.99,
    imageId: 'shooting-4',
  },
  {
    id: 'agent-zero',
    title: 'Agent Zero',
    genre: 'Mission',
    description: 'Infiltrate, sabotage, and exfiltrate in this high-stakes stealth action game.',
    price: 39.99,
    imageId: 'mission-1',
  },
  {
    id: 'lost-relic',
    title: 'The Lost Relic',
    genre: 'Mission',
    description: 'Explore forgotten temples and solve ancient puzzles to uncover a legendary artifact.',
    price: 0,
    imageId: 'mission-2',
  },
  {
    id: 'star-voyager',
    title: 'Star Voyager',
    genre: 'Mission',
    description: 'Lead your crew on a perilous journey across the stars to find a new home for humanity.',
    price: 49.99,
    imageId: 'mission-3',
  },
  {
    id: 'elden-ring',
    title: 'Elden Ring',
    genre: 'Mission',
    description: 'A vast world where open fields with a variety of situations and huge dungeons with complex and three-dimensional designs are seamlessly connected.',
    price: 59.99,
    imageId: 'mission-4',
  },
];
