'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserPreferences, Exchange, Timeframe } from '@/types';

interface PreferencesState extends UserPreferences {
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setDefaultExchange: (exchange: Exchange) => void;
  setDefaultTimeframe: (timeframe: Timeframe) => void;
  setRefreshInterval: (interval: 15 | 30 | 60 | 300) => void;
  setAutoRefresh: (enabled: boolean) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      // Default values
      theme: 'system',
      defaultExchange: 'MCX',
      defaultTimeframe: '1M',
      refreshInterval: 30,
      autoRefresh: true,

      // Actions
      setTheme: (theme) => set({ theme }),
      setDefaultExchange: (exchange) => set({ defaultExchange: exchange }),
      setDefaultTimeframe: (timeframe) => set({ defaultTimeframe: timeframe }),
      setRefreshInterval: (interval) => set({ refreshInterval: interval }),
      setAutoRefresh: (enabled) => set({ autoRefresh: enabled }),
    }),
    {
      name: 'commodity-screener-preferences',
    }
  )
);
