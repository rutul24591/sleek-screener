import { ETF, ETFRegion } from '@/types';

// India ETFs (NSE)
export const INDIA_ETFS: ETF[] = [
  // Gold ETFs
  { symbol: 'GOLDBEES.NS', name: 'Nippon Gold BeES', region: 'INDIA', category: 'gold', expenseRatio: 0.50 },
  { symbol: 'SETFGOLD.NS', name: 'SBI Gold ETF', region: 'INDIA', category: 'gold', expenseRatio: 0.50 },
  { symbol: 'HDFCGOLD.NS', name: 'HDFC Gold ETF', region: 'INDIA', category: 'gold', expenseRatio: 0.45 },
  { symbol: 'IKILOSILETF.NS', name: 'ICICI Gold ETF', region: 'INDIA', category: 'gold', expenseRatio: 0.50 },
  { symbol: 'AXISGOLD.NS', name: 'Axis Gold ETF', region: 'INDIA', category: 'gold', expenseRatio: 0.50 },
  { symbol: 'KOTAKGOLD.NS', name: 'Kotak Gold ETF', region: 'INDIA', category: 'gold', expenseRatio: 0.50 },
  // Silver ETFs
  { symbol: 'SILVERBEES.NS', name: 'Nippon Silver BeES', region: 'INDIA', category: 'silver', expenseRatio: 0.45 },
  { symbol: 'ICICISILVER.NS', name: 'ICICI Silver ETF', region: 'INDIA', category: 'silver', expenseRatio: 0.45 },
  { symbol: 'HDFCSILVER.NS', name: 'HDFC Silver ETF', region: 'INDIA', category: 'silver', expenseRatio: 0.45 },
];

// USA ETFs
export const USA_ETFS: ETF[] = [
  // Gold ETFs
  { symbol: 'GLD', name: 'SPDR Gold Shares', region: 'USA', category: 'gold', expenseRatio: 0.40 },
  { symbol: 'IAU', name: 'iShares Gold Trust', region: 'USA', category: 'gold', expenseRatio: 0.25 },
  { symbol: 'SGOL', name: 'Aberdeen Physical Gold', region: 'USA', category: 'gold', expenseRatio: 0.17 },
  { symbol: 'GLDM', name: 'SPDR Gold MiniShares', region: 'USA', category: 'gold', expenseRatio: 0.10 },
  // Silver ETFs
  { symbol: 'SLV', name: 'iShares Silver Trust', region: 'USA', category: 'silver', expenseRatio: 0.50 },
  { symbol: 'SIVR', name: 'Aberdeen Physical Silver', region: 'USA', category: 'silver', expenseRatio: 0.30 },
  // Energy ETFs
  { symbol: 'USO', name: 'US Oil Fund', region: 'USA', category: 'energy', expenseRatio: 0.79 },
  { symbol: 'UNG', name: 'US Natural Gas Fund', region: 'USA', category: 'energy', expenseRatio: 1.06 },
  { symbol: 'BNO', name: 'US Brent Oil Fund', region: 'USA', category: 'energy', expenseRatio: 0.84 },
  // Broad Commodity ETFs
  { symbol: 'DBC', name: 'Invesco DB Commodity', region: 'USA', category: 'broad', expenseRatio: 0.85 },
  { symbol: 'PDBC', name: 'Invesco Optimum Yield', region: 'USA', category: 'broad', expenseRatio: 0.59 },
  { symbol: 'GSG', name: 'iShares S&P GSCI', region: 'USA', category: 'broad', expenseRatio: 0.75 },
];

// All ETFs by region
export const ETFS_BY_REGION: Record<ETFRegion, ETF[]> = {
  INDIA: INDIA_ETFS,
  USA: USA_ETFS,
};

// Get all ETFs
export const ALL_ETFS: ETF[] = [...INDIA_ETFS, ...USA_ETFS];

// Get ETF by symbol
export function getETFBySymbol(symbol: string): ETF | undefined {
  return ALL_ETFS.find((e) => e.symbol === symbol);
}

// Region order (India first)
export const ETF_REGION_ORDER: ETFRegion[] = ['INDIA', 'USA'];
