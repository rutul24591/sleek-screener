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
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { PriceBadge, PriceArrow } from '@/components/commodities/price-badge';
import { CommodityQuote, StockRegion } from '@/types';
import { getStockBySymbol } from '@/lib/constants';
import { useWatchlistStore } from '@/lib/stores/watchlist-store';
import { cn } from '@/lib/utils';

interface StockTableProps {
  quotes: CommodityQuote[];
  region: StockRegion;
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

export function StockTable({ quotes, region, isLoading }: StockTableProps) {
  const { isInWatchlist, addItem, removeItem } = useWatchlistStore();

  const toggleWatchlist = (symbol: string) => {
    if (isInWatchlist(symbol)) {
      removeItem(symbol);
    } else {
      addItem(symbol, 'stock', region);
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
              <TableHead>Sector</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Change</TableHead>
              <TableHead className="text-right">Volume</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...Array(5)].map((_, i) => (
              <TableRow key={i}>
                <TableCell><Skeleton className="h-5 w-5" /></TableCell>
                <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                <TableCell><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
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
      <div className="rounded-md border p-8 text-center text-muted-foreground">
        No stocks data available.
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10"></TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Sector</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-right">Change</TableHead>
            <TableHead className="text-right">Volume</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotes.map((quote) => {
            const stock = getStockBySymbol(quote.symbol);
            const inWatchlist = isInWatchlist(quote.symbol);

            return (
              <TableRow key={quote.symbol} className="group">
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => toggleWatchlist(quote.symbol)}
                  >
                    <StarIcon filled={inWatchlist} />
                  </Button>
                </TableCell>
                <TableCell>
                  <Link
                    href={`/stocks/${region.toLowerCase()}/${encodeURIComponent(quote.symbol)}`}
                    className="hover:underline"
                  >
                    <div className="font-medium">{stock?.name || quote.name}</div>
                    <div className="text-xs text-muted-foreground">{quote.symbol}</div>
                  </Link>
                </TableCell>
                <TableCell>
                  {stock && (
                    <Badge
                      variant="secondary"
                      className={sectorColors[stock.sector] || ''}
                    >
                      {stock.sector}
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right font-medium">
                  <div className="flex items-center justify-end gap-1">
                    <PriceArrow change={quote.change} />
                    {formatPrice(quote.price, quote.currency)}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <PriceBadge change={quote.change} changePercent={quote.changePercent} />
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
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
