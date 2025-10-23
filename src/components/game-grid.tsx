'use client';

import * as React from 'react';
import { Game } from '@/lib/games';

type GameGridProps = {
  games: Game[];
  category: string;
  renderGameCard: (game: Game) => React.ReactNode;
};

export default function GameGrid({ games, category, renderGameCard }: GameGridProps) {
  const filteredGames =
    category === 'All'
      ? games
      : games.filter((game) => game.genre === category);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredGames.map((game) => renderGameCard(game))}
    </div>
  );
}
