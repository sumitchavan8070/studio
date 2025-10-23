'use client';

import * as React from 'react';
import { getRecommendations } from '@/app/actions';
import { Game } from '@/lib/games';
import { GameCard } from './game-card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Icons } from './icons';
import { Skeleton } from './ui/skeleton';

type RecommendationsProps = {
  allGames: Game[];
  addDownload: (gameId: string) => void;
  downloadedGameIds: string[];
};

function RecommendationSkeleton() {
  return (
    <div className="flex flex-col h-full overflow-hidden rounded-lg border">
      <Skeleton className="aspect-[3/4] w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      <div className="p-4 pt-0">
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export default function Recommendations({ allGames, addDownload, downloadedGameIds }: RecommendationsProps) {
  const [recommendedGames, setRecommendedGames] = React.useState<Game[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function fetchRecommendations() {
      setIsLoading(true);
      setError(null);
      // Mock user data for personalized recommendations
      const mockUserData = {
        downloadHistory: ['Street Fighter Ultra', 'Warfront Ops'],
        genrePreferences: ['Racing', 'Shooting'],
      };

      const result = await getRecommendations(mockUserData);

      if ('error' in result) {
        setError(result.error);
      } else if (result.recommendations) {
        const foundGames = result.recommendations
          .map((recTitle) =>
            allGames.find(
              (game) => game.title.toLowerCase() === recTitle.toLowerCase()
            )
          )
          .filter((game): game is Game => !!game);
        setRecommendedGames(foundGames);
      }
      setIsLoading(false);
    }

    fetchRecommendations();
  }, [allGames]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <RecommendationSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <Icons.X className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }
  
  if (recommendedGames.length === 0) {
    return (
       <Alert>
        <Icons.Gamepad className="h-4 w-4" />
        <AlertTitle>No Recommendations</AlertTitle>
        <AlertDescription>We couldn't find any recommendations for you right now. Try exploring other categories!</AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-in fade-in-50">
      {recommendedGames.map((game) => (
        <GameCard 
          key={game.id} 
          game={game} 
          onDownload={addDownload} 
          isDownloading={downloadedGameIds.includes(game.id)}
        />
      ))}
    </div>
  );
}
