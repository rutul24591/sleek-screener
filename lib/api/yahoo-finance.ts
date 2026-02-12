import YahooFinanceModule from 'yahoo-finance2';
import { CommodityQuote, OHLCData } from '@/types';

// Create Yahoo Finance instance - v3 requires instantiation
let yahooFinance: InstanceType<typeof YahooFinanceModule>;

function getYahooFinance() {
  if (!yahooFinance) {
    yahooFinance = new YahooFinanceModule({
      suppressNotices: ['yahooSurvey'],
    });
  }
  return yahooFinance;
}

// Fetch quotes for multiple symbols
export async function fetchQuotes(symbols: string[]): Promise<CommodityQuote[]> {
  if (symbols.length === 0) return [];

  try {
    const results = await Promise.allSettled(
      symbols.map(async (symbol) => {
        try {
          const quote = await getYahooFinance().quote(symbol);
          return {
            symbol: quote.symbol,
            name: quote.shortName || quote.longName || quote.symbol,
            price: quote.regularMarketPrice || 0,
            change: quote.regularMarketChange || 0,
            changePercent: quote.regularMarketChangePercent || 0,
            high: quote.regularMarketDayHigh || 0,
            low: quote.regularMarketDayLow || 0,
            open: quote.regularMarketOpen || 0,
            previousClose: quote.regularMarketPreviousClose || 0,
            volume: quote.regularMarketVolume || 0,
            timestamp: quote.regularMarketTime
              ? new Date(quote.regularMarketTime).getTime()
              : Date.now(),
            currency: quote.currency || 'USD',
          };
        } catch (err) {
          console.error(`Error fetching quote for ${symbol}:`, err);
          return null;
        }
      })
    );

    return results
      .filter(
        (result): result is PromiseFulfilledResult<CommodityQuote | null> =>
          result.status === 'fulfilled'
      )
      .map((result) => result.value)
      .filter((quote): quote is CommodityQuote => quote !== null);
  } catch (error) {
    console.error('Error fetching quotes:', error);
    throw error;
  }
}

// Fetch single quote
export async function fetchQuote(symbol: string): Promise<CommodityQuote | null> {
  const quotes = await fetchQuotes([symbol]);
  return quotes[0] || null;
}

// Map timeframe to Yahoo Finance parameters
function getChartParams(range: string, interval: string) {
  // Yahoo Finance valid intervals: 1m, 2m, 5m, 15m, 30m, 60m, 90m, 1h, 1d, 5d, 1wk, 1mo, 3mo
  const intervalMap: Record<string, string> = {
    '5m': '5m',
    '15m': '15m',
    '1h': '1h',
    '1d': '1d',
    '1wk': '1wk',
    '1mo': '1mo',
  };

  return {
    period1: getStartDate(range),
    interval: (intervalMap[interval] || '1d') as '1d' | '1wk' | '1mo' | '5m' | '15m' | '1h',
  };
}

function getStartDate(range: string): Date {
  const now = new Date();
  switch (range) {
    case '1d':
      return new Date(now.getTime() - 24 * 60 * 60 * 1000);
    case '5d':
      return new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000);
    case '1mo':
      return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    case '3mo':
      return new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    case '6mo':
      return new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
    case '1y':
      return new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
    case '5y':
      return new Date(now.getTime() - 5 * 365 * 24 * 60 * 60 * 1000);
    case 'max':
      return new Date('1970-01-01');
    default:
      return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  }
}

// Search for stocks/symbols
export async function searchSymbols(query: string): Promise<Array<{
  symbol: string;
  name: string;
  type: string;
  exchange?: string;
}>> {
  try {
    const results = await getYahooFinance().search(query, {
      quotesCount: 10,
      newsCount: 0,
    });

    if (!results || !results.quotes) {
      return [];
    }

    return results.quotes
      .filter((q): q is typeof q & { symbol: string } =>
        typeof q.symbol === 'string' &&
        (q.quoteType === 'EQUITY' || q.quoteType === 'ETF' || q.quoteType === 'MUTUALFUND')
      )
      .map((q) => ({
        symbol: q.symbol as string,
        name: (q.shortname || q.longname || q.symbol) as string,
        type: (q.quoteType || 'EQUITY') as string,
        exchange: (q.exchange as string) || undefined,
      }));
  } catch (error) {
    console.error('Error searching symbols:', error);
    return [];
  }
}

// Fetch historical OHLC data
export async function fetchChartData(
  symbol: string,
  range: string,
  interval: string
): Promise<OHLCData[]> {
  try {
    const params = getChartParams(range, interval);

    const result = await getYahooFinance().chart(symbol, {
      period1: params.period1,
      interval: params.interval,
    });

    if (!result || !result.quotes) {
      return [];
    }

    return result.quotes
      .filter(
        (q) =>
          q.open !== null &&
          q.high !== null &&
          q.low !== null &&
          q.close !== null
      )
      .map((q) => ({
        time: Math.floor(new Date(q.date).getTime() / 1000),
        open: q.open!,
        high: q.high!,
        low: q.low!,
        close: q.close!,
        volume: q.volume ?? undefined,
      }));
  } catch (error) {
    console.error('Error fetching chart data:', error);
    throw error;
  }
}
