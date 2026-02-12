// Exchange types
export type Exchange = 'MCX' | 'COMEX' | 'SHFE' | 'LME';
export type ETFRegion = 'INDIA' | 'USA';
export type StockRegion = 'INDIA' | 'USA';
export type MutualFundRegion = 'INDIA' | 'USA';

// Commodity types
export interface Commodity {
  symbol: string;
  name: string;
  exchange: Exchange;
  category: 'precious-metals' | 'energy' | 'industrial-metals';
  currency: string;
}

// Physical commodity types
export interface PhysicalCommodity {
  symbol: string;
  name: string;
  category: 'precious-metals' | 'industrial-metals';
  unit: string;
  currency: string;
}

export interface CommodityQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
  volume: number;
  timestamp: number;
  currency: string;
}

// ETF types
export interface ETF {
  symbol: string;
  name: string;
  region: ETFRegion;
  category: 'gold' | 'silver' | 'energy' | 'broad';
  expenseRatio: number;
}

export interface ETFQuote extends CommodityQuote {
  nav?: number;
  aum?: number;
  expenseRatio: number;
}

// Stock types
export interface Stock {
  symbol: string;
  name: string;
  region: StockRegion;
  sector: string;
  industry: string;
  currency: string;
}

// Mutual Fund types
export interface MutualFund {
  symbol: string;
  name: string;
  region: MutualFundRegion;
  category: 'equity' | 'debt' | 'hybrid' | 'index';
  expenseRatio?: number;
  fundFamily?: string;
}

// Chart types
export type Timeframe = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y' | 'ALL';

export interface OHLCData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

// User preferences
export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  defaultExchange: Exchange;
  defaultTimeframe: Timeframe;
  refreshInterval: 15 | 30 | 60 | 300; // seconds
  autoRefresh: boolean;
}

// Watchlist item
export interface WatchlistItem {
  symbol: string;
  type: 'commodity' | 'etf' | 'stock' | 'mutual-fund';
  region?: 'INDIA' | 'USA';
  addedAt: number;
}
