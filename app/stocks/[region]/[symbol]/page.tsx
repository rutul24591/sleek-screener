'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { PriceChart } from '@/components/charts/price-chart';
import { PriceBadge } from '@/components/commodities/price-badge';
import { useQuote } from '@/lib/hooks/use-quotes';
import { StockRegion } from '@/types';
import { getStockBySymbol } from '@/lib/constants';
import { useWatchlistStore } from '@/lib/stores/watchlist-store';

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      className={filled ? 'text-yellow-500' : 'text-muted-foreground'}
    >
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
    </svg>
  );
}

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

function formatVolume(volume: number): string {
  if (volume >= 1000000) {
    return `${(volume / 1000000).toFixed(2)}M`;
  }
  if (volume >= 1000) {
    return `${(volume / 1000).toFixed(2)}K`;
  }
  return volume.toLocaleString();
}

const regionNames: Record<StockRegion, string> = {
  INDIA: 'Indian Stocks',
  USA: 'US Stocks',
};

const sectorColors: Record<string, string> = {
  Technology: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  Financials: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  Energy: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  Healthcare: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
  'Consumer Staples': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  'Consumer Discretionary': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  Communication: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
  Industrials: 'bg-gray-100 text-gray-800 dark:bg-gray-800/50 dark:text-gray-300',
};

export default function StockDetailPage() {
  const params = useParams();
  const regionParam = (params.region as string)?.toUpperCase() as StockRegion;
  const symbol = decodeURIComponent(params.symbol as string);

  const region: StockRegion = ['INDIA', 'USA'].includes(regionParam) ? regionParam : 'INDIA';

  const stock = getStockBySymbol(symbol);

  const { data: quote, isLoading, error } = useQuote(symbol);
  const { isInWatchlist, addItem, removeItem } = useWatchlistStore();

  const inWatchlist = isInWatchlist(symbol);

  const toggleWatchlist = () => {
    if (inWatchlist) {
      removeItem(symbol);
    } else {
      addItem(symbol, 'stock', region);
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Dashboard
        </Link>
        <span>/</span>
        <Link href="/stocks" className="hover:text-foreground">
          Stocks
        </Link>
        <span>/</span>
        <Link href={`/stocks?tab=${region.toLowerCase()}`} className="hover:text-foreground">
          {regionNames[region]}
        </Link>
        <span>/</span>
        <span className="text-foreground">{stock?.name || symbol}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">
              {stock?.name || symbol}
            </h1>
            {stock && (
              <Badge
                variant="secondary"
                className={sectorColors[stock.sector] || ''}
              >
                {stock.sector}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground">
            {symbol}
            {stock && ` · ${stock.industry}`}
          </p>
        </div>

        <Button
          variant={inWatchlist ? 'default' : 'outline'}
          onClick={toggleWatchlist}
        >
          <StarIcon filled={inWatchlist} />
          <span className="ml-2">
            {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
          </span>
        </Button>
      </div>

      {/* Price Card */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Current Price
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-40" />
              <Skeleton className="h-6 w-24" />
            </div>
          ) : error ? (
            <div className="text-destructive">Failed to load price data</div>
          ) : quote ? (
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold">
                  {formatPrice(quote.price, quote.currency)}
                </span>
                <PriceBadge
                  change={quote.change}
                  changePercent={quote.changePercent}
                  size="lg"
                />
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <div>
                  <span className="font-medium">Open:</span>{' '}
                  {formatPrice(quote.open, quote.currency)}
                </div>
                <div>
                  <span className="font-medium">High:</span>{' '}
                  {formatPrice(quote.high, quote.currency)}
                </div>
                <div>
                  <span className="font-medium">Low:</span>{' '}
                  {formatPrice(quote.low, quote.currency)}
                </div>
                <div>
                  <span className="font-medium">Prev Close:</span>{' '}
                  {formatPrice(quote.previousClose, quote.currency)}
                </div>
                <div>
                  <span className="font-medium">Volume:</span>{' '}
                  {formatVolume(quote.volume)}
                </div>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Price Chart</CardTitle>
          <CardDescription>Historical price data</CardDescription>
        </CardHeader>
        <CardContent>
          <PriceChart symbol={symbol} />
        </CardContent>
      </Card>
    </div>
  );
}
