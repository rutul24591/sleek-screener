import { MutualFund, MutualFundRegion } from '@/types';

// Indian Mutual Funds (ETFs on NSE that track mutual fund indices)
export const INDIA_MUTUAL_FUNDS: MutualFund[] = [
  // Index Funds/ETFs
  { symbol: 'NIFTYBEES.NS', name: 'Nippon Nifty 50 BeES', region: 'INDIA', category: 'index', expenseRatio: 0.05, fundFamily: 'Nippon India' },
  { symbol: 'SETFNIF50.NS', name: 'SBI Nifty 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.07, fundFamily: 'SBI' },
  { symbol: 'UTINIFTETF.NS', name: 'UTI Nifty 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.10, fundFamily: 'UTI' },
  { symbol: 'ICICIN50.NS', name: 'ICICI Nifty 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.05, fundFamily: 'ICICI Prudential' },
  { symbol: 'HDFCNIFTY.NS', name: 'HDFC Nifty 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.05, fundFamily: 'HDFC' },
  { symbol: 'KOTAKNIFTY.NS', name: 'Kotak Nifty 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.05, fundFamily: 'Kotak' },
  { symbol: 'JUNIORBEES.NS', name: 'Nippon Nifty Next 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.20, fundFamily: 'Nippon India' },
  { symbol: 'SETFNN50.NS', name: 'SBI Nifty Next 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.12, fundFamily: 'SBI' },
  { symbol: 'ICICINN50.NS', name: 'ICICI Nifty Next 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.10, fundFamily: 'ICICI Prudential' },
  { symbol: 'N100.NS', name: 'Nippon Nifty 100 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.12, fundFamily: 'Nippon India' },
  { symbol: 'BANKBEES.NS', name: 'Nippon Bank BeES', region: 'INDIA', category: 'index', expenseRatio: 0.20, fundFamily: 'Nippon India' },
  { symbol: 'SETFBSE100.NS', name: 'SBI BSE 100 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.10, fundFamily: 'SBI' },
  { symbol: 'ITBEES.NS', name: 'Nippon IT BeES', region: 'INDIA', category: 'index', expenseRatio: 0.25, fundFamily: 'Nippon India' },
  { symbol: 'PSUBANKBEES.NS', name: 'Nippon PSU Bank BeES', region: 'INDIA', category: 'index', expenseRatio: 0.49, fundFamily: 'Nippon India' },
  { symbol: 'PHARMABEES.NS', name: 'Nippon Pharma BeES', region: 'INDIA', category: 'index', expenseRatio: 0.35, fundFamily: 'Nippon India' },
  { symbol: 'MOM100.NS', name: 'Motilal Oswal Nifty 100 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.10, fundFamily: 'Motilal Oswal' },
  { symbol: 'MOM50.NS', name: 'Motilal Oswal Nifty 50 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.05, fundFamily: 'Motilal Oswal' },
  { symbol: 'MOGSEC.NS', name: 'Motilal Oswal G-Sec ETF', region: 'INDIA', category: 'debt', expenseRatio: 0.15, fundFamily: 'Motilal Oswal' },
  { symbol: 'SENSEXETF.NS', name: 'Nippon Sensex ETF', region: 'INDIA', category: 'index', expenseRatio: 0.07, fundFamily: 'Nippon India' },
  { symbol: 'BSE500IETF.NS', name: 'Motilal Oswal BSE 500 ETF', region: 'INDIA', category: 'index', expenseRatio: 0.15, fundFamily: 'Motilal Oswal' },
  // Equity/Growth ETFs
  { symbol: 'LOWVOLIETF.NS', name: 'ICICI Low Volatility ETF', region: 'INDIA', category: 'equity', expenseRatio: 0.20, fundFamily: 'ICICI Prudential' },
  { symbol: 'QUAL30IETF.NS', name: 'ICICI Quality 30 ETF', region: 'INDIA', category: 'equity', expenseRatio: 0.20, fundFamily: 'ICICI Prudential' },
  { symbol: 'NV20IETF.NS', name: 'ICICI NV20 ETF', region: 'INDIA', category: 'equity', expenseRatio: 0.20, fundFamily: 'ICICI Prudential' },
  { symbol: 'MIDCAPIETF.NS', name: 'Motilal Oswal Midcap 100 ETF', region: 'INDIA', category: 'equity', expenseRatio: 0.20, fundFamily: 'Motilal Oswal' },
  { symbol: 'MONIFTY500.NS', name: 'Motilal Oswal Nifty 500 ETF', region: 'INDIA', category: 'equity', expenseRatio: 0.15, fundFamily: 'Motilal Oswal' },
  { symbol: 'AUTOBEES.NS', name: 'Nippon Auto BeES', region: 'INDIA', category: 'equity', expenseRatio: 0.35, fundFamily: 'Nippon India' },
  { symbol: 'INFRABEES.NS', name: 'Nippon Infra BeES', region: 'INDIA', category: 'equity', expenseRatio: 0.35, fundFamily: 'Nippon India' },
  { symbol: 'CONSUMBEES.NS', name: 'Nippon Consumption BeES', region: 'INDIA', category: 'equity', expenseRatio: 0.35, fundFamily: 'Nippon India' },
  { symbol: 'DIVOPPORT.NS', name: 'Nippon Dividend Opp ETF', region: 'INDIA', category: 'equity', expenseRatio: 0.30, fundFamily: 'Nippon India' },
  { symbol: 'FINIETF.NS', name: 'Nippon Financial Services ETF', region: 'INDIA', category: 'equity', expenseRatio: 0.35, fundFamily: 'Nippon India' },
  // Debt ETFs
  { symbol: 'LIQUIDBEES.NS', name: 'Nippon Liquid BeES', region: 'INDIA', category: 'debt', expenseRatio: 0.08, fundFamily: 'Nippon India' },
  { symbol: 'LIQUIDETF.NS', name: 'DSP Liquid ETF', region: 'INDIA', category: 'debt', expenseRatio: 0.25, fundFamily: 'DSP' },
  { symbol: 'LIQUIDCASE.NS', name: 'ICICI Liquid ETF', region: 'INDIA', category: 'debt', expenseRatio: 0.25, fundFamily: 'ICICI Prudential' },
  { symbol: 'SETFGOV.NS', name: 'SBI Nifty G-Sec ETF', region: 'INDIA', category: 'debt', expenseRatio: 0.15, fundFamily: 'SBI' },
  { symbol: 'NETFGILT5Y.NS', name: 'Nippon 5Y Gilt ETF', region: 'INDIA', category: 'debt', expenseRatio: 0.20, fundFamily: 'Nippon India' },
  { symbol: 'EBBETF0425.NS', name: 'Bharat Bond ETF Apr 2025', region: 'INDIA', category: 'debt', expenseRatio: 0.0005, fundFamily: 'Edelweiss' },
  { symbol: 'EBBETF0430.NS', name: 'Bharat Bond ETF Apr 2030', region: 'INDIA', category: 'debt', expenseRatio: 0.0005, fundFamily: 'Edelweiss' },
  { symbol: 'EBBETF0431.NS', name: 'Bharat Bond ETF Apr 2031', region: 'INDIA', category: 'debt', expenseRatio: 0.0005, fundFamily: 'Edelweiss' },
  { symbol: 'EBBETF0432.NS', name: 'Bharat Bond ETF Apr 2032', region: 'INDIA', category: 'debt', expenseRatio: 0.0005, fundFamily: 'Edelweiss' },
  { symbol: 'EBBETF0433.NS', name: 'Bharat Bond ETF Apr 2033', region: 'INDIA', category: 'debt', expenseRatio: 0.0005, fundFamily: 'Edelweiss' },
];

// USA Mutual Funds (major index funds and actively managed funds)
export const USA_MUTUAL_FUNDS: MutualFund[] = [
  // Vanguard Index Funds
  { symbol: 'VTSAX', name: 'Vanguard Total Stock Market Index', region: 'USA', category: 'index', expenseRatio: 0.04, fundFamily: 'Vanguard' },
  { symbol: 'VFIAX', name: 'Vanguard 500 Index Admiral', region: 'USA', category: 'index', expenseRatio: 0.04, fundFamily: 'Vanguard' },
  { symbol: 'VEXAX', name: 'Vanguard Extended Market Index', region: 'USA', category: 'index', expenseRatio: 0.06, fundFamily: 'Vanguard' },
  { symbol: 'VIMAX', name: 'Vanguard Mid-Cap Index Admiral', region: 'USA', category: 'index', expenseRatio: 0.05, fundFamily: 'Vanguard' },
  { symbol: 'VSMAX', name: 'Vanguard Small-Cap Index Admiral', region: 'USA', category: 'index', expenseRatio: 0.05, fundFamily: 'Vanguard' },
  { symbol: 'VTIAX', name: 'Vanguard Total International Stock Index', region: 'USA', category: 'index', expenseRatio: 0.11, fundFamily: 'Vanguard' },
  { symbol: 'VBTLX', name: 'Vanguard Total Bond Market Index', region: 'USA', category: 'debt', expenseRatio: 0.05, fundFamily: 'Vanguard' },
  { symbol: 'VGSLX', name: 'Vanguard Real Estate Index', region: 'USA', category: 'index', expenseRatio: 0.12, fundFamily: 'Vanguard' },
  // Vanguard Growth/Value
  { symbol: 'VWUSX', name: 'Vanguard US Growth Fund', region: 'USA', category: 'equity', expenseRatio: 0.38, fundFamily: 'Vanguard' },
  { symbol: 'VVIAX', name: 'Vanguard Value Index Admiral', region: 'USA', category: 'equity', expenseRatio: 0.05, fundFamily: 'Vanguard' },
  { symbol: 'VIGAX', name: 'Vanguard Growth Index Admiral', region: 'USA', category: 'equity', expenseRatio: 0.05, fundFamily: 'Vanguard' },
  // Vanguard Hybrid
  { symbol: 'VBIAX', name: 'Vanguard Balanced Index Admiral', region: 'USA', category: 'hybrid', expenseRatio: 0.07, fundFamily: 'Vanguard' },
  { symbol: 'VWELX', name: 'Vanguard Wellington', region: 'USA', category: 'hybrid', expenseRatio: 0.24, fundFamily: 'Vanguard' },
  { symbol: 'VWINX', name: 'Vanguard Wellesley Income', region: 'USA', category: 'hybrid', expenseRatio: 0.23, fundFamily: 'Vanguard' },
  // Fidelity Index Funds
  { symbol: 'FXAIX', name: 'Fidelity 500 Index Fund', region: 'USA', category: 'index', expenseRatio: 0.015, fundFamily: 'Fidelity' },
  { symbol: 'FSKAX', name: 'Fidelity Total Market Index', region: 'USA', category: 'index', expenseRatio: 0.015, fundFamily: 'Fidelity' },
  { symbol: 'FXNAX', name: 'Fidelity US Bond Index Fund', region: 'USA', category: 'debt', expenseRatio: 0.025, fundFamily: 'Fidelity' },
  { symbol: 'FSMDX', name: 'Fidelity Mid Cap Index', region: 'USA', category: 'index', expenseRatio: 0.025, fundFamily: 'Fidelity' },
  { symbol: 'FSSNX', name: 'Fidelity Small Cap Index', region: 'USA', category: 'index', expenseRatio: 0.025, fundFamily: 'Fidelity' },
  { symbol: 'FTIHX', name: 'Fidelity Total International Index', region: 'USA', category: 'index', expenseRatio: 0.06, fundFamily: 'Fidelity' },
  // Fidelity Active
  { symbol: 'FBGRX', name: 'Fidelity Blue Chip Growth', region: 'USA', category: 'equity', expenseRatio: 0.48, fundFamily: 'Fidelity' },
  { symbol: 'FCNTX', name: 'Fidelity Contrafund', region: 'USA', category: 'equity', expenseRatio: 0.39, fundFamily: 'Fidelity' },
  { symbol: 'FMAGX', name: 'Fidelity Magellan', region: 'USA', category: 'equity', expenseRatio: 0.52, fundFamily: 'Fidelity' },
  { symbol: 'FDGRX', name: 'Fidelity Growth Company', region: 'USA', category: 'equity', expenseRatio: 0.52, fundFamily: 'Fidelity' },
  { symbol: 'FBALX', name: 'Fidelity Balanced', region: 'USA', category: 'hybrid', expenseRatio: 0.47, fundFamily: 'Fidelity' },
  { symbol: 'FPURX', name: 'Fidelity Puritan', region: 'USA', category: 'hybrid', expenseRatio: 0.48, fundFamily: 'Fidelity' },
  // Schwab Index Funds
  { symbol: 'SWPPX', name: 'Schwab S&P 500 Index Fund', region: 'USA', category: 'index', expenseRatio: 0.02, fundFamily: 'Charles Schwab' },
  { symbol: 'SWTSX', name: 'Schwab Total Stock Market Index', region: 'USA', category: 'index', expenseRatio: 0.03, fundFamily: 'Charles Schwab' },
  { symbol: 'SWSSX', name: 'Schwab Small Cap Index', region: 'USA', category: 'index', expenseRatio: 0.04, fundFamily: 'Charles Schwab' },
  { symbol: 'SWISX', name: 'Schwab International Index', region: 'USA', category: 'index', expenseRatio: 0.06, fundFamily: 'Charles Schwab' },
  { symbol: 'SWAGX', name: 'Schwab US Aggregate Bond Index', region: 'USA', category: 'debt', expenseRatio: 0.04, fundFamily: 'Charles Schwab' },
  // T. Rowe Price
  { symbol: 'TRBCX', name: 'T. Rowe Price Blue Chip Growth', region: 'USA', category: 'equity', expenseRatio: 0.69, fundFamily: 'T. Rowe Price' },
  { symbol: 'PRGFX', name: 'T. Rowe Price Growth Stock', region: 'USA', category: 'equity', expenseRatio: 0.64, fundFamily: 'T. Rowe Price' },
  { symbol: 'PRWCX', name: 'T. Rowe Price Capital Appreciation', region: 'USA', category: 'hybrid', expenseRatio: 0.70, fundFamily: 'T. Rowe Price' },
  { symbol: 'PREIX', name: 'T. Rowe Price Equity Index 500', region: 'USA', category: 'index', expenseRatio: 0.19, fundFamily: 'T. Rowe Price' },
  { symbol: 'PRDSX', name: 'T. Rowe Price Dividend Growth', region: 'USA', category: 'equity', expenseRatio: 0.62, fundFamily: 'T. Rowe Price' },
  // American Funds
  { symbol: 'AGTHX', name: 'American Funds Growth Fund of America', region: 'USA', category: 'equity', expenseRatio: 0.61, fundFamily: 'American Funds' },
  { symbol: 'AIVSX', name: 'American Funds Investment Company of America', region: 'USA', category: 'equity', expenseRatio: 0.56, fundFamily: 'American Funds' },
  { symbol: 'ANCFX', name: 'American Funds Fundamental Investors', region: 'USA', category: 'equity', expenseRatio: 0.59, fundFamily: 'American Funds' },
  { symbol: 'CWGIX', name: 'American Funds Capital World Growth & Income', region: 'USA', category: 'equity', expenseRatio: 0.75, fundFamily: 'American Funds' },
  { symbol: 'ABALX', name: 'American Funds American Balanced', region: 'USA', category: 'hybrid', expenseRatio: 0.57, fundFamily: 'American Funds' },
  // Dodge & Cox
  { symbol: 'DODGX', name: 'Dodge & Cox Stock', region: 'USA', category: 'equity', expenseRatio: 0.51, fundFamily: 'Dodge & Cox' },
  { symbol: 'DODFX', name: 'Dodge & Cox International Stock', region: 'USA', category: 'equity', expenseRatio: 0.62, fundFamily: 'Dodge & Cox' },
  { symbol: 'DODIX', name: 'Dodge & Cox Income', region: 'USA', category: 'debt', expenseRatio: 0.41, fundFamily: 'Dodge & Cox' },
  { symbol: 'DODBX', name: 'Dodge & Cox Balanced', region: 'USA', category: 'hybrid', expenseRatio: 0.51, fundFamily: 'Dodge & Cox' },
  // PIMCO Bond Funds
  { symbol: 'PTTRX', name: 'PIMCO Total Return', region: 'USA', category: 'debt', expenseRatio: 0.71, fundFamily: 'PIMCO' },
  { symbol: 'PTTAX', name: 'PIMCO Total Return A', region: 'USA', category: 'debt', expenseRatio: 0.80, fundFamily: 'PIMCO' },
  { symbol: 'PIMIX', name: 'PIMCO Income', region: 'USA', category: 'debt', expenseRatio: 0.60, fundFamily: 'PIMCO' },
  // Target Date Funds
  { symbol: 'VFFVX', name: 'Vanguard Target Retirement 2055', region: 'USA', category: 'hybrid', expenseRatio: 0.15, fundFamily: 'Vanguard' },
  { symbol: 'VFIFX', name: 'Vanguard Target Retirement 2050', region: 'USA', category: 'hybrid', expenseRatio: 0.15, fundFamily: 'Vanguard' },
  { symbol: 'VFORX', name: 'Vanguard Target Retirement 2040', region: 'USA', category: 'hybrid', expenseRatio: 0.14, fundFamily: 'Vanguard' },
  { symbol: 'VFTNX', name: 'Vanguard Target Retirement 2035', region: 'USA', category: 'hybrid', expenseRatio: 0.14, fundFamily: 'Vanguard' },
  { symbol: 'VTHRX', name: 'Vanguard Target Retirement 2030', region: 'USA', category: 'hybrid', expenseRatio: 0.14, fundFamily: 'Vanguard' },
];

// All mutual funds by region
export const MUTUAL_FUNDS_BY_REGION: Record<MutualFundRegion, MutualFund[]> = {
  INDIA: INDIA_MUTUAL_FUNDS,
  USA: USA_MUTUAL_FUNDS,
};

// Get all mutual funds
export const ALL_MUTUAL_FUNDS: MutualFund[] = [...INDIA_MUTUAL_FUNDS, ...USA_MUTUAL_FUNDS];

// Get mutual fund by symbol
export function getMutualFundBySymbol(symbol: string): MutualFund | undefined {
  return ALL_MUTUAL_FUNDS.find((mf) => mf.symbol === symbol);
}

// Region order (India first)
export const MUTUAL_FUND_REGION_ORDER: MutualFundRegion[] = ['INDIA', 'USA'];
