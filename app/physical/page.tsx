'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { PriceBadge, PriceArrow } from '@/components/commodities/price-badge';
import { usePhysicalQuotes } from '@/lib/hooks/use-quotes';
import { useWatchlistStore } from '@/lib/stores/watchlist-store';
import { getPhysicalCommodityBySymbol } from '@/lib/constants';
import { cn } from '@/lib/utils';

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      className={cn(
        'transition-colors',
        filled ? 'text-yellow-500' : 'text-muted-foreground hover:text-yellow-500'
      )}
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
  return volume.toString();
}

export default function PhysicalPage() {
  const { data: quotes, isLoading, error } = usePhysicalQuotes();
  const { isInWatchlist, addItem, removeItem } = useWatchlistStore();

  const toggleWatchlist = (symbol: string) => {
    if (isInWatchlist(symbol)) {
      removeItem(symbol);
    } else {
      addItem(symbol, 'commodity');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-violet-600 to-purple-600 dark:from-violet-400 dark:to-purple-400 bg-clip-text text-transparent">
            Physical Commodities
          </h1>
          <p className="text-muted-foreground mt-1">
            Spot prices for physical metals
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
            Live Data
          </span>
        </div>
      </div>

      <Card className="border-0 shadow-lg shadow-violet-500/5 dark:shadow-violet-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Physical Metal Prices</CardTitle>
              <CardDescription>
                Current spot prices for precious and industrial metals
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          {error ? (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
              Failed to load data. Please try again.
            </div>
          ) : isLoading ? (
            <div className="rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30 border-b border-border/50">
                    <TableHead className="w-10"></TableHead>
                    <TableHead className="font-semibold text-foreground">Metal</TableHead>
                    <TableHead className="font-semibold text-foreground">Category</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Price</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Change</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">High</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Low</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Volume</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...Array(6)].map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-5 w-5" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : quotes && quotes.length > 0 ? (
            <div className="rounded-lg border-0 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30 border-b border-border/50">
                    <TableHead className="w-10"></TableHead>
                    <TableHead className="font-semibold text-foreground">Metal</TableHead>
                    <TableHead className="font-semibold text-foreground">Category</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Price</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Change</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">High</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Low</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Volume</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quotes.map((quote, index) => {
                    const physical = getPhysicalCommodityBySymbol(quote.symbol);
                    const inWatchlist = isInWatchlist(quote.symbol);

                    return (
                      <TableRow
                        key={quote.symbol}
                        className={cn(
                          "group transition-colors hover:bg-violet-50/50 dark:hover:bg-violet-950/20",
                          index % 2 === 0 ? "bg-transparent" : "bg-muted/20"
                        )}
                      >
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:bg-yellow-100 dark:hover:bg-yellow-900/30"
                            onClick={() => toggleWatchlist(quote.symbol)}
                          >
                            <StarIcon filled={inWatchlist} />
                          </Button>
                        </TableCell>
                        <TableCell>
                          <Link
                            href={`/physical/${encodeURIComponent(quote.symbol)}`}
                            className="group/link"
                          >
                            <div className="font-medium group-hover/link:text-violet-600 dark:group-hover/link:text-violet-400 transition-colors">
                              {physical?.name || quote.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {physical?.unit ? `per ${physical.unit}` : quote.symbol}
                            </div>
                          </Link>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={cn(
                              "capitalize",
                              physical?.category === 'precious-metals'
                                ? "bg-amber-100/50 text-amber-700 border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-700"
                                : "bg-slate-100/50 text-slate-700 border-slate-300 dark:bg-slate-900/30 dark:text-slate-400 dark:border-slate-700"
                            )}
                          >
                            {physical?.category?.replace('-', ' ') || 'metal'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-semibold">
                          <div className="flex items-center justify-end gap-1">
                            <PriceArrow change={quote.change} />
                            <span className="tabular-nums">{formatPrice(quote.price, quote.currency)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <PriceBadge change={quote.change} changePercent={quote.changePercent} />
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground tabular-nums">
                          {formatPrice(quote.high, quote.currency)}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground tabular-nums">
                          {formatPrice(quote.low, quote.currency)}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground tabular-nums">
                          {formatVolume(quote.volume)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-muted-foreground/30 p-12 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
              </div>
              <p className="text-muted-foreground font-medium">No physical commodities found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
