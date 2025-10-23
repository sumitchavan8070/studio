'use client';

import * as React from 'react';
import { Game } from '@/lib/games';
import { GameCard } from './game-card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Icons } from './icons';
import { formatDistanceToNow } from 'date-fns';

type DownloadsProps = {
  downloadedGames: (Game & { downloadedAt: number })[];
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
        <div key={game.id} className="flex flex-col gap-2">
            <GameCard game={game} isDownloading={true} />
            <p className="text-xs text-muted-foreground text-center">
              Downloaded {formatDistanceToNow(new Date(game.downloadedAt), { addSuffix: true })}
            </p>
        </div>
      ))}
    </div>
  );
}
