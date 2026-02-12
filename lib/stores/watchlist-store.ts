'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WatchlistItem } from '@/types';

interface WatchlistState {
  items: WatchlistItem[];
  addItem: (symbol: string, type: 'commodity' | 'etf' | 'stock' | 'mutual-fund', region?: 'INDIA' | 'USA') => void;
  removeItem: (symbol: string) => void;
  isInWatchlist: (symbol: string) => boolean;
  clearWatchlist: () => void;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (symbol, type, region) => {
        const { items } = get();
        if (!items.find((item) => item.symbol === symbol)) {
          const item: WatchlistItem = { symbol, type, addedAt: Date.now() };
          if (region && (type === 'stock' || type === 'mutual-fund')) {
            item.region = region;
          }
          set({
            items: [...items, item],
          });
        }
      },

      removeItem: (symbol) => {
        set({
          items: get().items.filter((item) => item.symbol !== symbol),
        });
      },

      isInWatchlist: (symbol) => {
        return get().items.some((item) => item.symbol === symbol);
      },

      clearWatchlist: () => {
        set({ items: [] });
      },
    }),
    {
      name: 'commodity-screener-watchlist',
    }
  )
);
