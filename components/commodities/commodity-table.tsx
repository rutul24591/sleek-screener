'use client';

import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { PriceBadge, PriceArrow } from './price-badge';
import { CommodityQuote, Exchange } from '@/types';
import { getCommodityBySymbol } from '@/lib/constants';
import { useWatchlistStore } from '@/lib/stores/watchlist-store';
import { cn } from '@/lib/utils';

interface CommodityTableProps {
  quotes: CommodityQuote[];
  exchange: Exchange;
  isLoading?: boolean;
}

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

export function CommodityTable({ quotes, exchange, isLoading }: CommodityTableProps) {
  const { isInWatchlist, addItem, removeItem } = useWatchlistStore();

  const toggleWatchlist = (symbol: string) => {
    if (isInWatchlist(symbol)) {
      removeItem(symbol);
    } else {
      addItem(symbol, 'commodity');
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10"></TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Change</TableHead>
              <TableHead className="text-right">High</TableHead>
              <TableHead className="text-right">Low</TableHead>
              <TableHead className="text-right">Volume</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...Array(5)].map((_, i) => (
              <TableRow key={i}>
                <TableCell><Skeleton className="h-5 w-5" /></TableCell>
                <TableCell><Skeleton className="h-5 w-32" /></TableCell>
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
    );
  }

  if (quotes.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-muted-foreground/30 p-12 text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
            <path d="M3 3v18h18" />
            <path d="m19 9-5 5-4-4-3 3" />
          </svg>
        </div>
        <p className="text-muted-foreground font-medium">No commodities found</p>
        <p className="text-sm text-muted-foreground/70 mt-1">Add commodities in Settings to start tracking.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border-0 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30 hover:bg-muted/30 border-b border-border/50">
            <TableHead className="w-10"></TableHead>
            <TableHead className="font-semibold text-foreground">Name</TableHead>
            <TableHead className="text-right font-semibold text-foreground">Price</TableHead>
            <TableHead className="text-right font-semibold text-foreground">Change</TableHead>
            <TableHead className="text-right font-semibold text-foreground">High</TableHead>
            <TableHead className="text-right font-semibold text-foreground">Low</TableHead>
            <TableHead className="text-right font-semibold text-foreground">Volume</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotes.map((quote, index) => {
            const commodity = getCommodityBySymbol(quote.symbol);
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
                    href={`/commodities/${exchange.toLowerCase()}/${encodeURIComponent(quote.symbol)}`}
                    className="group/link"
                  >
                    <div className="font-medium group-hover/link:text-violet-600 dark:group-hover/link:text-violet-400 transition-colors">
                      {commodity?.name || quote.name}
                    </div>
                    <div className="text-xs text-muted-foreground">{quote.symbol}</div>
                  </Link>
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
  );
}
