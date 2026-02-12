'use client';

import { useQuery } from '@tanstack/react-query';
import { OHLCData, Timeframe } from '@/types';
import { getTimeframeInfo } from '@/lib/constants';

interface ChartResponse {
  data: OHLCData[];
  symbol: string;
  range: string;
  interval: string;
  timestamp: number;
}

async function fetchChartFromAPI(
  symbol: string,
  range: string,
  interval: string
): Promise<OHLCData[]> {
  const response = await fetch(
    `/api/chart?symbol=${encodeURIComponent(symbol)}&range=${range}&interval=${interval}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch chart data');
  }
  const result: ChartResponse = await response.json();
  return result.data;
}

// Hook to fetch chart data
export function useChartData(symbol: string, timeframe: Timeframe) {
  const { range, interval } = getTimeframeInfo(timeframe);

  return useQuery({
    queryKey: ['chart', symbol, range, interval],
    queryFn: () => fetchChartFromAPI(symbol, range, interval),
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
    enabled: !!symbol,
  });
}
