'use client';

import * as React from 'react';
import { Game } from '@/lib/games';
import { GameCard } from './game-card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Icons } from './icons';

type DownloadsProps = {
  downloadedGames: Game[];
};

export default function Downloads({ downloadedGames }: DownloadsProps) {
  if (downloadedGames.length === 0) {
    return (
      <Alert>
        <Icons.Download className="h-4 w-4" />
        <AlertTitle>No Downloads Yet</AlertTitle>
        <AlertDescription>
          You haven't downloaded any games. Free games you download will appear here.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-in fade-in-50">
      {downloadedGames.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
