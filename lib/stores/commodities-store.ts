'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Exchange, ETFRegion } from '@/types';
import { COMMODITIES_BY_EXCHANGE, ETFS_BY_REGION } from '@/lib/constants';

interface CommoditiesState {
  // Selected commodities per exchange (symbols)
  selectedCommodities: Record<Exchange, string[]>;
  // Selected ETFs per region (symbols)
  selectedETFs: Record<ETFRegion, string[]>;

  // Actions
  addCommodity: (exchange: Exchange, symbol: string) => void;
  removeCommodity: (exchange: Exchange, symbol: string) => void;
  setCommodities: (exchange: Exchange, symbols: string[]) => void;
  resetToDefaults: (exchange: Exchange) => void;

  addETF: (region: ETFRegion, symbol: string) => void;
  removeETF: (region: ETFRegion, symbol: string) => void;
  setETFs: (region: ETFRegion, symbols: string[]) => void;
  resetETFsToDefaults: (region: ETFRegion) => void;
}

// Default selections (all commodities selected initially)
const getDefaultCommodities = (): Record<Exchange, string[]> => ({
  MCX: COMMODITIES_BY_EXCHANGE.MCX.map((c) => c.symbol),
  COMEX: COMMODITIES_BY_EXCHANGE.COMEX.map((c) => c.symbol),
  SHFE: COMMODITIES_BY_EXCHANGE.SHFE.map((c) => c.symbol),
  LME: COMMODITIES_BY_EXCHANGE.LME.map((c) => c.symbol),
});

const getDefaultETFs = (): Record<ETFRegion, string[]> => ({
  INDIA: ETFS_BY_REGION.INDIA.map((e) => e.symbol),
  USA: ETFS_BY_REGION.USA.map((e) => e.symbol),
});

export const useCommoditiesStore = create<CommoditiesState>()(
  persist(
    (set, get) => ({
      selectedCommodities: getDefaultCommodities(),
      selectedETFs: getDefaultETFs(),

      addCommodity: (exchange, symbol) => {
        const { selectedCommodities } = get();
        if (!selectedCommodities[exchange].includes(symbol)) {
          set({
            selectedCommodities: {
              ...selectedCommodities,
              [exchange]: [...selectedCommodities[exchange], symbol],
            },
          });
        }
      },

      removeCommodity: (exchange, symbol) => {
        const { selectedCommodities } = get();
        set({
          selectedCommodities: {
            ...selectedCommodities,
            [exchange]: selectedCommodities[exchange].filter((s) => s !== symbol),
          },
        });
      },

      setCommodities: (exchange, symbols) => {
        const { selectedCommodities } = get();
        set({
          selectedCommodities: {
            ...selectedCommodities,
            [exchange]: symbols,
          },
        });
      },

      resetToDefaults: (exchange) => {
        const { selectedCommodities } = get();
        set({
          selectedCommodities: {
            ...selectedCommodities,
            [exchange]: COMMODITIES_BY_EXCHANGE[exchange].map((c) => c.symbol),
          },
        });
      },

      addETF: (region, symbol) => {
        const { selectedETFs } = get();
        if (!selectedETFs[region].includes(symbol)) {
          set({
            selectedETFs: {
              ...selectedETFs,
              [region]: [...selectedETFs[region], symbol],
            },
          });
        }
      },

      removeETF: (region, symbol) => {
        const { selectedETFs } = get();
        set({
          selectedETFs: {
            ...selectedETFs,
            [region]: selectedETFs[region].filter((s) => s !== symbol),
          },
        });
      },

      setETFs: (region, symbols) => {
        const { selectedETFs } = get();
        set({
          selectedETFs: {
            ...selectedETFs,
            [region]: symbols,
          },
        });
      },

      resetETFsToDefaults: (region) => {
        const { selectedETFs } = get();
        set({
          selectedETFs: {
            ...selectedETFs,
            [region]: ETFS_BY_REGION[region].map((e) => e.symbol),
          },
        });
      },
    }),
    {
      name: 'commodity-screener-commodities',
    }
  )
);
