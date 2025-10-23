'use client';

import * as React from 'react';
import Image from 'next/image';
import { Game } from '@/lib/games';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Icons } from './icons';
import { PriceComparisonModal } from './price-comparison-modal';
import { Progress } from './ui/progress';

type GameCardProps = {
  game: Game;
  onDownload?: (gameId: string) => void;
  isDownloading?: boolean;
};

export function GameCard({ game, onDownload, isDownloading }: GameCardProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [downloadProgress, setDownloadProgress] = React.useState(0);
  const [isSimulatingDownload, setIsSimulatingDownload] = React.useState(false);

  const handleFreeDownload = () => {
    if (isDownloading || isSimulatingDownload) return;

    setIsSimulatingDownload(true);
    if (onDownload) {
      onDownload(game.id);
    }
  };

  React.useEffect(() => {
    if (isSimulatingDownload) {
      setDownloadProgress(0);
      const interval = setInterval(() => {
        setDownloadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsSimulatingDownload(false);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [isSimulatingDownload]);

  const showDownloadProgress = isSimulatingDownload || (isDownloading && downloadProgress > 0);

  return (
    <>
      <Card className="flex flex-col h-full overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 group">
        <CardHeader className="p-0 relative">
          <Badge className="absolute top-2 right-2 z-10 bg-black/50 text-white backdrop-blur-sm">
            {game.genre}
          </Badge>
          <div className="overflow-hidden aspect-[3/4]">
            <Image
              src={game.imageUrl || ''}
              alt={game.title}
              width={600}
              height={800}
              data-ai-hint={game.imageHint}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-lg text-accent line-clamp-1">{game.title}</CardTitle>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {game.description}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          {game.price === 0 ? (
             <div className="w-full space-y-2">
              <Button 
                className="w-full" 
                onClick={handleFreeDownload}
                disabled={isSimulatingDownload || isDownloading}
              >
                {isDownloading && !isSimulatingDownload ? (
                  <>
                    <Icons.Check className="mr-2 h-4 w-4" />
                    Downloaded
                  </>
                ) : isSimulatingDownload ? (
                   <>
                    <Icons.Loader className="mr-2 h-4 w-4 animate-spin" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Icons.Download className="mr-2 h-4 w-4" />
                    Free Download
                  </>
                )}
              </Button>
              {showDownloadProgress && (
                <Progress value={downloadProgress} className="h-2 transition-all" />
              )}
            </div>
          ) : (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setIsModalOpen(true)}
            >
              <Icons.Tags className="mr-2 h-4 w-4" />
              Compare Prices (${game.price})
            </Button>
          )}
        </CardFooter>
      </Card>
      {game.price > 0 && (
        <PriceComparisonModal
          gameName={game.title}
          isOpen={isModalOpen}
          onOpenChange={setIsModalOpen}
        />
      )}
    </>
  );
}
