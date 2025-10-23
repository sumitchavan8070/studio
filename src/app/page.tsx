'use client';

import * as React from 'react';
import { games, Game, gameCategories } from '@/lib/games';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import GameGrid from '@/components/game-grid';
import Recommendations from '@/components/recommendations';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function Home() {
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [searchTerm, setSearchTerm] = React.useState('');

  const fullGameData: Game[] = games.map((game) => {
    const imageData = PlaceHolderImages.find((img) => img.id === game.imageId);
    return {
      ...game,
      imageUrl: imageData?.imageUrl || '',
      imageHint: imageData?.imageHint || '',
    };
  });

  const searchedGames = fullGameData.filter((game) =>
    game.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SidebarProvider>
      <AppSidebar
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <SidebarInset>
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <main className="p-4 md:p-6 lg:p-8">
          <div className="mb-6">
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              {searchTerm ? `Searching for "${searchTerm}"` : gameCategories.find((c) => c.id === activeCategory)?.name || activeCategory}
            </h1>
            <p className="text-muted-foreground mt-1">
              {searchTerm ? `${searchedGames.length} games found.` : gameCategories.find((c) => c.id === activeCategory)?.description || ''}
            </p>
          </div>
          {activeCategory === 'For You' && !searchTerm ? (
            <Recommendations allGames={searchedGames} />
          ) : (
            <GameGrid games={searchedGames} category={searchTerm ? 'All' : activeCategory} />
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
