import { Commodity, Exchange, PhysicalCommodity } from "@/types";

// Physical Commodities - Spot/Physical prices using futures as proxies
export const PHYSICAL_COMMODITIES: PhysicalCommodity[] = [
  // Precious Metals
  {
    symbol: "GC=F",
    name: "Gold",
    category: "precious-metals",
    unit: "oz",
    currency: "USD",
  },
  {
    symbol: "SI=F",
    name: "Silver",
    category: "precious-metals",
    unit: "oz",
    currency: "USD",
  },
  {
    symbol: "PL=F",
    name: "Platinum",
    category: "precious-metals",
    unit: "oz",
    currency: "USD",
  },
  {
    symbol: "PA=F",
    name: "Palladium",
    category: "precious-metals",
    unit: "oz",
    currency: "USD",
  },
  // Industrial Metals
  {
    symbol: "HG=F",
    name: "Copper",
    category: "industrial-metals",
    unit: "lb",
    currency: "USD",
  },
  {
    symbol: "ALI=F",
    name: "Aluminum",
    category: "industrial-metals",
    unit: "lb",
    currency: "USD",
  },
];

// MCX (India) Commodities - Using ETFs and available tickers
// Note: Direct MCX futures not available on Yahoo Finance, using related ETFs/proxies
export const MCX_COMMODITIES: Commodity[] = [
  // Precious Metals via ETFs
  {
    symbol: "GOLDBEES.NS",
    name: "Gold (ETF)",
    exchange: "MCX",
    category: "precious-metals",
    currency: "INR",
  },
  {
    symbol: "SILVERBEES.NS",
    name: "Silver (ETF)",
    exchange: "MCX",
    category: "precious-metals",
    currency: "INR",
  },
  // International Gold/Silver prices in INR context
  {
    symbol: "GC=F",
    name: "Gold (COMEX Ref)",
    exchange: "MCX",
    category: "precious-metals",
    currency: "USD",
  },
  {
    symbol: "SI=F",
    name: "Silver (COMEX Ref)",
    exchange: "MCX",
    category: "precious-metals",
    currency: "USD",
  },
  // Energy - International references
  {
    symbol: "CL=F",
    name: "Crude Oil (WTI Ref)",
    exchange: "MCX",
    category: "energy",
    currency: "USD",
  },
  {
    symbol: "NG=F",
    name: "Natural Gas (Ref)",
    exchange: "MCX",
    category: "energy",
    currency: "USD",
  },
  // Industrial Metals - International references
  {
    symbol: "HG=F",
    name: "Copper (COMEX Ref)",
    exchange: "MCX",
    category: "industrial-metals",
    currency: "USD",
  },
];

// COMEX/NYMEX (USA) Commodities
export const COMEX_COMMODITIES: Commodity[] = [
  // Precious Metals
  {
    symbol: "GC=F",
    name: "Gold",
    exchange: "COMEX",
    category: "precious-metals",
    currency: "USD",
  },
  {
    symbol: "SI=F",
    name: "Silver",
    exchange: "COMEX",
    category: "precious-metals",
    currency: "USD",
  },
  {
    symbol: "PL=F",
    name: "Platinum",
    exchange: "COMEX",
    category: "precious-metals",
    currency: "USD",
  },
  {
    symbol: "PA=F",
    name: "Palladium",
    exchange: "COMEX",
    category: "precious-metals",
    currency: "USD",
  },
  // Energy
  {
    symbol: "CL=F",
    name: "Crude Oil WTI",
    exchange: "COMEX",
    category: "energy",
    currency: "USD",
  },
  {
    symbol: "BZ=F",
    name: "Brent Crude",
    exchange: "COMEX",
    category: "energy",
    currency: "USD",
  },
  {
    symbol: "NG=F",
    name: "Natural Gas",
    exchange: "COMEX",
    category: "energy",
    currency: "USD",
  },
  {
    symbol: "HO=F",
    name: "Heating Oil",
    exchange: "COMEX",
    category: "energy",
    currency: "USD",
  },
  {
    symbol: "RB=F",
    name: "Gasoline",
    exchange: "COMEX",
    category: "energy",
    currency: "USD",
  },
  // Industrial Metals
  {
    symbol: "HG=F",
    name: "Copper",
    exchange: "COMEX",
    category: "industrial-metals",
    currency: "USD",
  },
  {
    symbol: "ALI=F",
    name: "Aluminum",
    exchange: "COMEX",
    category: "industrial-metals",
    currency: "USD",
  },
];

// SHFE (China) Commodities - Using international proxies
export const SHFE_COMMODITIES: Commodity[] = [
  // Precious Metals
  {
    symbol: "GC=F",
    name: "Gold (Intl Ref)",
    exchange: "SHFE",
    category: "precious-metals",
    currency: "USD",
  },
  {
    symbol: "SI=F",
    name: "Silver (Intl Ref)",
    exchange: "SHFE",
    category: "precious-metals",
    currency: "USD",
  },
  // Energy
  {
    symbol: "CL=F",
    name: "Crude Oil (WTI Ref)",
    exchange: "SHFE",
    category: "energy",
    currency: "USD",
  },
  // Industrial Metals
  {
    symbol: "HG=F",
    name: "Copper (Intl Ref)",
    exchange: "SHFE",
    category: "industrial-metals",
    currency: "USD",
  },
  {
    symbol: "ALI=F",
    name: "Aluminum (Intl Ref)",
    exchange: "SHFE",
    category: "industrial-metals",
    currency: "USD",
  },
];

// LME (London) Commodities - Using COMEX equivalents as proxies
export const LME_COMMODITIES: Commodity[] = [
  {
    symbol: "HG=F",
    name: "Copper (COMEX Proxy)",
    exchange: "LME",
    category: "industrial-metals",
    currency: "USD",
  },
  {
    symbol: "ALI=F",
    name: "Aluminum (COMEX Proxy)",
    exchange: "LME",
    category: "industrial-metals",
    currency: "USD",
  },
  {
    symbol: "GC=F",
    name: "Gold (COMEX Proxy)",
    exchange: "LME",
    category: "precious-metals",
    currency: "USD",
  },
  {
    symbol: "SI=F",
    name: "Silver (COMEX Proxy)",
    exchange: "LME",
    category: "precious-metals",
    currency: "USD",
  },
];

// All commodities by exchange
export const COMMODITIES_BY_EXCHANGE: Record<Exchange, Commodity[]> = {
  MCX: MCX_COMMODITIES,
  COMEX: COMEX_COMMODITIES,
  SHFE: SHFE_COMMODITIES,
  LME: LME_COMMODITIES,
};

// Get all commodities
export const ALL_COMMODITIES: Commodity[] = [
  ...MCX_COMMODITIES,
  ...COMEX_COMMODITIES,
  ...SHFE_COMMODITIES,
  ...LME_COMMODITIES,
];

// Get commodity by symbol
export function getCommodityBySymbol(symbol: string): Commodity | undefined {
  return ALL_COMMODITIES.find((c) => c.symbol === symbol);
}

// Get physical commodity by symbol
export function getPhysicalCommodityBySymbol(symbol: string): PhysicalCommodity | undefined {
  return PHYSICAL_COMMODITIES.find((c) => c.symbol === symbol);
}
