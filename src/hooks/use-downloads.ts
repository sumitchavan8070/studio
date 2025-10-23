'use client';

import * as React from 'react';

const DOWNLOADS_STORAGE_KEY = 'progamer_hub_downloads';

export function useDownloads() {
  const [downloadedGames, setDownloadedGames] = React.useState<string[]>(() => {
    try {
      const storedDownloads = window.localStorage.getItem(DOWNLOADS_STORAGE_KEY);
      return storedDownloads ? JSON.parse(storedDownloads) : [];
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return [];
    }
  });

  const addDownload = (gameId: string) => {
    setDownloadedGames((prevDownloads) => {
      const newDownloads = [...new Set([...prevDownloads, gameId])];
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
      const newDownloads = prevDownloads.filter((id) => id !== gameId);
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
