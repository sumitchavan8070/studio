'use client';

import * as React from 'react';
import { Game } from '@/lib/games';
import { GameCard } from './game-card';
import { AnimatePresence, motion } from 'framer-motion';

type GameGridProps = {
  games: Game[];
  category: string;
  addDownload?: (gameId: string) => void;
};

export default function GameGrid({ games, category, addDownload }: GameGridProps) {
  const filteredGames =
    category === 'All'
      ? games
      : games.filter((game) => game.genre === category);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} onDownload={addDownload} />
        ))}
    </div>
  );
}
