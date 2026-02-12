'use client';

import { useQuery } from '@tanstack/react-query';
import { CommodityQuote, Exchange, ETFRegion, StockRegion, MutualFundRegion } from '@/types';
import { useCommoditiesStore } from '@/lib/stores/commodities-store';
import { usePreferencesStore } from '@/lib/stores/preferences-store';
import { COMMODITIES_BY_EXCHANGE, ETFS_BY_REGION, PHYSICAL_COMMODITIES, STOCKS_BY_REGION, MUTUAL_FUNDS_BY_REGION } from '@/lib/constants';

interface QuotesResponse {
  data: CommodityQuote[];
  timestamp: number;
}

async function fetchQuotesFromAPI(symbols: string[]): Promise<CommodityQuote[]> {
  if (symbols.length === 0) return [];

  const response = await fetch(`/api/quotes?symbols=${symbols.join(',')}`);
  if (!response.ok) {
    throw new Error('Failed to fetch quotes');
  }
  const result: QuotesResponse = await response.json();
  return result.data;
}

// Hook to fetch commodity quotes for an exchange
export function useCommodityQuotes(exchange: Exchange) {
  const { selectedCommodities } = useCommoditiesStore();
  const { refreshInterval, autoRefresh } = usePreferencesStore();

  const symbols = selectedCommodities[exchange] || [];

  return useQuery({
    queryKey: ['commodities', exchange, symbols],
    queryFn: () => fetchQuotesFromAPI(symbols),
    staleTime: refreshInterval * 1000,
    refetchInterval: autoRefresh ? refreshInterval * 1000 : false,
    refetchOnWindowFocus: true,
    enabled: symbols.length > 0,
  });
}

// Hook to fetch ETF quotes for a region
export function useETFQuotes(region: ETFRegion) {
  const { selectedETFs } = useCommoditiesStore();
  const { refreshInterval, autoRefresh } = usePreferencesStore();

  const symbols = selectedETFs[region] || [];

  return useQuery({
    queryKey: ['etfs', region, symbols],
    queryFn: () => fetchQuotesFromAPI(symbols),
    staleTime: refreshInterval * 1000,
    refetchInterval: autoRefresh ? refreshInterval * 1000 : false,
    refetchOnWindowFocus: true,
    enabled: symbols.length > 0,
  });
}

// Hook to fetch a single quote
export function useQuote(symbol: string) {
  const { refreshInterval, autoRefresh } = usePreferencesStore();

  return useQuery({
    queryKey: ['quote', symbol],
    queryFn: () => fetchQuotesFromAPI([symbol]).then((quotes) => quotes[0] || null),
    staleTime: refreshInterval * 1000,
    refetchInterval: autoRefresh ? refreshInterval * 1000 : false,
    refetchOnWindowFocus: true,
    enabled: !!symbol,
  });
}

// Hook to fetch watchlist quotes
export function useWatchlistQuotes(symbols: string[]) {
  const { refreshInterval, autoRefresh } = usePreferencesStore();

  return useQuery({
    queryKey: ['watchlist', symbols],
    queryFn: () => fetchQuotesFromAPI(symbols),
    staleTime: refreshInterval * 1000,
    refetchInterval: autoRefresh ? refreshInterval * 1000 : false,
    refetchOnWindowFocus: true,
    enabled: symbols.length > 0,
  });
}

// Hook to fetch physical commodity quotes
export function usePhysicalQuotes() {
  const { refreshInterval, autoRefresh } = usePreferencesStore();

  const symbols = PHYSICAL_COMMODITIES.map((c) => c.symbol);

  return useQuery({
    queryKey: ['physical', symbols],
    queryFn: () => fetchQuotesFromAPI(symbols),
    staleTime: refreshInterval * 1000,
    refetchInterval: autoRefresh ? refreshInterval * 1000 : false,
    refetchOnWindowFocus: true,
    enabled: symbols.length > 0,
  });
}

// Hook to fetch stock quotes for a region
export function useStockQuotes(region: StockRegion) {
  const { refreshInterval, autoRefresh } = usePreferencesStore();

  const symbols = STOCKS_BY_REGION[region]?.map((s) => s.symbol) || [];

  return useQuery({
    queryKey: ['stocks', region, symbols],
    queryFn: () => fetchQuotesFromAPI(symbols),
    staleTime: refreshInterval * 1000,
    refetchInterval: autoRefresh ? refreshInterval * 1000 : false,
    refetchOnWindowFocus: true,
    enabled: symbols.length > 0,
  });
}

// Hook to fetch mutual fund quotes for a region
export function useMutualFundQuotes(region: MutualFundRegion) {
  const { refreshInterval, autoRefresh } = usePreferencesStore();

  const symbols = MUTUAL_FUNDS_BY_REGION[region]?.map((mf) => mf.symbol) || [];

  return useQuery({
    queryKey: ['mutual-funds', region, symbols],
    queryFn: () => fetchQuotesFromAPI(symbols),
    staleTime: refreshInterval * 1000,
    refetchInterval: autoRefresh ? refreshInterval * 1000 : false,
    refetchOnWindowFocus: true,
    enabled: symbols.length > 0,
  });
}
