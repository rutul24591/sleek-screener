import { Timeframe } from '@/types';

export interface TimeframeInfo {
  id: Timeframe;
  label: string;
  shortLabel: string;
  range: string; // Yahoo Finance range parameter
  interval: string; // Yahoo Finance interval parameter
}

export const TIMEFRAMES: TimeframeInfo[] = [
  { id: '1D', label: '1 Day', shortLabel: '1D', range: '1d', interval: '5m' },
  { id: '1W', label: '1 Week', shortLabel: '1W', range: '5d', interval: '15m' },
  { id: '1M', label: '1 Month', shortLabel: '1M', range: '1mo', interval: '1h' },
  { id: '3M', label: '3 Months', shortLabel: '3M', range: '3mo', interval: '1d' },
  { id: '6M', label: '6 Months', shortLabel: '6M', range: '6mo', interval: '1d' },
  { id: '1Y', label: '1 Year', shortLabel: '1Y', range: '1y', interval: '1d' },
  { id: '5Y', label: '5 Years', shortLabel: '5Y', range: '5y', interval: '1wk' },
  { id: 'ALL', label: 'All Time', shortLabel: 'ALL', range: 'max', interval: '1mo' },
];

export const DEFAULT_TIMEFRAME: Timeframe = '1M';

export function getTimeframeInfo(timeframe: Timeframe): TimeframeInfo {
  return TIMEFRAMES.find((t) => t.id === timeframe) || TIMEFRAMES[2]; // Default to 1M
}
