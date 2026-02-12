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
import { getPhysicalCommodityBySymbol } from '@/lib/constants';
import { useWatchlistStore } from '@/lib/stores/watchlist-store';
import { cn } from '@/lib/utils';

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

export default function PhysicalDetailPage() {
  const params = useParams();
  const symbol = decodeURIComponent(params.symbol as string);

  const physical = getPhysicalCommodityBySymbol(symbol);

  const { data: quote, isLoading, error } = useQuote(symbol);
  const { isInWatchlist, addItem, removeItem } = useWatchlistStore();

  const inWatchlist = isInWatchlist(symbol);

  const toggleWatchlist = () => {
    if (inWatchlist) {
      removeItem(symbol);
    } else {
      addItem(symbol, 'commodity');
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Dashboard
        </Link>
        <span>/</span>
        <Link href="/physical" className="hover:text-foreground transition-colors">
          Physical
        </Link>
        <span>/</span>
        <span className="text-foreground">{physical?.name || symbol}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-violet-600 to-purple-600 dark:from-violet-400 dark:to-purple-400 bg-clip-text text-transparent">
              {physical?.name || symbol}
            </h1>
            <Badge
              variant="outline"
              className={cn(
                "capitalize",
                physical?.category === 'precious-metals'
                  ? "bg-amber-100/50 text-amber-700 border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-700"
                  : "bg-slate-100/50 text-slate-700 border-slate-300 dark:bg-slate-900/30 dark:text-slate-400 dark:border-slate-700"
              )}
            >
              {physical?.category?.replace('-', ' ') || 'Physical'}
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1">
            {physical?.unit ? `Price per ${physical.unit}` : symbol}
          </p>
        </div>

        <Button
          variant={inWatchlist ? 'default' : 'outline'}
          onClick={toggleWatchlist}
          className={inWatchlist ? 'bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600' : ''}
        >
          <StarIcon filled={inWatchlist} />
          <span className="ml-2">
            {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
          </span>
        </Button>
      </div>

      {/* Price Card */}
      <Card className="border-0 shadow-lg shadow-violet-500/5 dark:shadow-violet-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-2 border-b border-border/50">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Current Spot Price
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-40" />
              <Skeleton className="h-6 w-24" />
            </div>
          ) : error ? (
            <div className="text-destructive">Failed to load price data</div>
          ) : quote ? (
            <div className="space-y-4">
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
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                <div className="bg-muted/30 rounded-lg p-3">
                  <div className="text-muted-foreground text-xs uppercase tracking-wide">Open</div>
                  <div className="font-semibold mt-1">{formatPrice(quote.open, quote.currency)}</div>
                </div>
                <div className="bg-muted/30 rounded-lg p-3">
                  <div className="text-muted-foreground text-xs uppercase tracking-wide">High</div>
                  <div className="font-semibold mt-1 text-green-600 dark:text-green-400">{formatPrice(quote.high, quote.currency)}</div>
                </div>
                <div className="bg-muted/30 rounded-lg p-3">
                  <div className="text-muted-foreground text-xs uppercase tracking-wide">Low</div>
                  <div className="font-semibold mt-1 text-red-600 dark:text-red-400">{formatPrice(quote.low, quote.currency)}</div>
                </div>
                <div className="bg-muted/30 rounded-lg p-3">
                  <div className="text-muted-foreground text-xs uppercase tracking-wide">Prev Close</div>
                  <div className="font-semibold mt-1">{formatPrice(quote.previousClose, quote.currency)}</div>
                </div>
                <div className="bg-muted/30 rounded-lg p-3">
                  <div className="text-muted-foreground text-xs uppercase tracking-wide">Volume</div>
                  <div className="font-semibold mt-1">{formatVolume(quote.volume)}</div>
                </div>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Chart */}
      <Card className="border-0 shadow-lg shadow-violet-500/5 dark:shadow-violet-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="border-b border-border/50">
          <CardTitle className="text-lg font-semibold">Price Chart</CardTitle>
          <CardDescription>Historical price data with multiple timeframes</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <PriceChart symbol={symbol} />
        </CardContent>
      </Card>
    </div>
  );
}
