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
import { useToast } from '@/hooks/use-toast';

type GameCardProps = {
  game: Game;
  onDownload?: (gameId: string) => void;
};

export function GameCard({ game, onDownload }: GameCardProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const { toast } = useToast();

  const handleFreeDownload = () => {
    toast({
      title: 'Starting Download...',
      description: `A download link for "${game.title}" would be provided here.`,
    });
    if (onDownload) {
      onDownload(game.id);
    }
  };
  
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
            <Button className="w-full" onClick={handleFreeDownload}>
              <Icons.Download className="mr-2 h-4 w-4" />
              Free Download
            </Button>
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
