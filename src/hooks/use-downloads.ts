'use client';

import * as React from 'react';

const DOWNLOADS_STORAGE_KEY = 'progamer_hub_downloads_v2';

export type DownloadedGameInfo = {
  gameId: string;
  downloadedAt: number; // UTC timestamp
};

export function useDownloads() {
  const [downloadedGames, setDownloadedGames] = React.useState<DownloadedGameInfo[]>(() => {
    try {
      if (typeof window === 'undefined') return [];
      const storedDownloads = window.localStorage.getItem(DOWNLOADS_STORAGE_KEY);
      return storedDownloads ? JSON.parse(storedDownloads) : [];
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return [];
    }
  });

  const addDownload = (gameId: string) => {
    setDownloadedGames((prevDownloads) => {
      // Avoid adding duplicates
      if (prevDownloads.some(g => g.gameId === gameId)) {
        return prevDownloads;
      }
      const newDownload: DownloadedGameInfo = { gameId, downloadedAt: Date.now() };
      const newDownloads = [newDownload, ...prevDownloads];
      try {
        window.localStorage.setItem(DOWNLOADS_STORAGE_KEY, JSON.stringify(newDownloads));
      } catch (error) {
        console.error('Error writing to localStorage', error);
      }
      return newDownloads;
    });
  };

  const removeDownload = (gameId: string) => {
    setDownloadedGames((prevDownloads) => {
      const newDownloads = prevDownloads.filter((g) => g.gameId !== gameId);
      try {
        window.localStorage.setItem(DOWNLOADS_STORAGE_KEY, JSON.stringify(newDownloads));
      } catch (error) {
        console.error('Error writing to localStorage', error);
      }
      return newDownloads;
    });
  };

  return {
    downloadedGames,
    addDownload,
    removeDownload,
  };
}
