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
import { CommodityQuote, MutualFundRegion } from '@/types';
import { getMutualFundBySymbol } from '@/lib/constants';
import { useWatchlistStore } from '@/lib/stores/watchlist-store';
import { cn } from '@/lib/utils';

interface MutualFundTableProps {
  quotes: CommodityQuote[];
  region: MutualFundRegion;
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

const categoryColors: Record<string, string> = {
  index: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  equity: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  debt: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  hybrid: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
};

export function MutualFundTable({ quotes, region, isLoading }: MutualFundTableProps) {
  const { isInWatchlist, addItem, removeItem } = useWatchlistStore();

  const toggleWatchlist = (symbol: string) => {
    if (isInWatchlist(symbol)) {
      removeItem(symbol);
    } else {
      addItem(symbol, 'mutual-fund', region);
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
              <TableHead>Category</TableHead>
              <TableHead className="text-right">NAV/Price</TableHead>
              <TableHead className="text-right">Change</TableHead>
              <TableHead className="text-right">Expense</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...Array(5)].map((_, i) => (
              <TableRow key={i}>
                <TableCell><Skeleton className="h-5 w-5" /></TableCell>
                <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                <TableCell><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                <TableCell><Skeleton className="h-5 w-12 ml-auto" /></TableCell>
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
        No mutual funds data available.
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
            <TableHead>Category</TableHead>
            <TableHead className="text-right">NAV/Price</TableHead>
            <TableHead className="text-right">Change</TableHead>
            <TableHead className="text-right">Expense</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotes.map((quote) => {
            const fund = getMutualFundBySymbol(quote.symbol);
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
                    href={`/mutual-funds/${region.toLowerCase()}/${encodeURIComponent(quote.symbol)}`}
                    className="hover:underline"
                  >
                    <div className="font-medium">{fund?.name || quote.name}</div>
                    <div className="text-xs text-muted-foreground">{quote.symbol}</div>
                  </Link>
                </TableCell>
                <TableCell>
                  {fund && (
                    <Badge
                      variant="secondary"
                      className={categoryColors[fund.category] || ''}
                    >
                      {fund.category.charAt(0).toUpperCase() + fund.category.slice(1)}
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
                  {fund?.expenseRatio ? `${fund.expenseRatio.toFixed(2)}%` : '-'}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
