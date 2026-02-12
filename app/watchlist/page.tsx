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
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { PriceBadge, PriceArrow } from '@/components/commodities/price-badge';
import { useWatchlistStore } from '@/lib/stores/watchlist-store';
import { useWatchlistQuotes } from '@/lib/hooks/use-quotes';
import { getCommodityBySymbol, getETFBySymbol, getStockBySymbol, getMutualFundBySymbol } from '@/lib/constants';
import { WatchlistItem } from '@/types';

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-muted-foreground hover:text-destructive"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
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

export default function WatchlistPage() {
  const { items, removeItem, clearWatchlist } = useWatchlistStore();
  const symbols = items.map((item) => item.symbol);
  const { data: quotes, isLoading } = useWatchlistQuotes(symbols);

  const getItemInfo = (item: WatchlistItem) => {
    const { symbol, type, region } = item;
    if (type === 'commodity') {
      const commodity = getCommodityBySymbol(symbol);
      return {
        name: commodity?.name || symbol,
        link: `/commodities/${commodity?.exchange.toLowerCase() || 'mcx'}/${encodeURIComponent(symbol)}`,
        badge: commodity?.exchange || 'Unknown',
      };
    } else if (type === 'etf') {
      const etf = getETFBySymbol(symbol);
      return {
        name: etf?.name || symbol,
        link: `/etfs/${etf?.region.toLowerCase() || 'india'}/${encodeURIComponent(symbol)}`,
        badge: etf?.region || 'Unknown',
      };
    } else if (type === 'stock') {
      const stock = getStockBySymbol(symbol);
      const stockRegion = region || stock?.region || 'INDIA';
      return {
        name: stock?.name || symbol,
        link: `/stocks/${stockRegion.toLowerCase()}/${encodeURIComponent(symbol)}`,
        badge: stockRegion === 'INDIA' ? 'India' : 'USA',
      };
    } else if (type === 'mutual-fund') {
      const fund = getMutualFundBySymbol(symbol);
      const fundRegion = region || fund?.region || 'INDIA';
      return {
        name: fund?.name || symbol,
        link: `/mutual-funds/${fundRegion.toLowerCase()}/${encodeURIComponent(symbol)}`,
        badge: fundRegion === 'INDIA' ? 'India' : 'USA',
      };
    }
    return {
      name: symbol,
      link: '/',
      badge: 'Unknown',
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-amber-500 to-orange-500 dark:from-amber-400 dark:to-orange-400 bg-clip-text text-transparent">
            Watchlist
          </h1>
          <p className="text-muted-foreground mt-1">
            Your saved commodities and ETFs
          </p>
        </div>

        {items.length > 0 && (
          <Button variant="outline" onClick={clearWatchlist} className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50">
            Clear All
          </Button>
        )}
      </div>

      <Card className="border-0 shadow-lg shadow-amber-500/5 dark:shadow-amber-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-lg font-semibold">Tracked Items</CardTitle>
          <CardDescription>
            {items.length} item{items.length !== 1 ? 's' : ''} in watchlist
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          {items.length === 0 ? (
            <div className="rounded-lg border border-dashed border-muted-foreground/30 p-12 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-600 dark:text-amber-400">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
                </svg>
              </div>
              <p className="text-muted-foreground font-medium mb-4">Your watchlist is empty</p>
              <Link href="/">
                <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md">
                  Browse Commodities
                </Button>
              </Link>
            </div>
          ) : isLoading ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">Change</TableHead>
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.symbol}>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-5" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30 border-b border-border/50">
                    <TableHead className="font-semibold text-foreground">Name</TableHead>
                    <TableHead className="font-semibold text-foreground">Type</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Price</TableHead>
                    <TableHead className="text-right font-semibold text-foreground">Change</TableHead>
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item, index) => {
                    const info = getItemInfo(item);
                    const quote = quotes?.find((q) => q.symbol === item.symbol);

                    return (
                      <TableRow
                        key={item.symbol}
                        className={index % 2 === 0 ? "bg-transparent" : "bg-muted/20"}
                      >
                        <TableCell>
                          <Link href={info.link} className="group">
                            <div className="font-medium group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                              {info.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {item.symbol}
                            </div>
                          </Link>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-gradient-to-r from-muted/50 to-muted/30">
                            {info.badge}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-semibold">
                          {quote ? (
                            <div className="flex items-center justify-end gap-1">
                              <PriceArrow change={quote.change} />
                              <span className="tabular-nums">{formatPrice(quote.price, quote.currency)}</span>
                            </div>
                          ) : (
                            '-'
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          {quote ? (
                            <PriceBadge
                              change={quote.change}
                              changePercent={quote.changePercent}
                            />
                          ) : (
                            '-'
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:bg-destructive/10"
                            onClick={() => removeItem(item.symbol)}
                          >
                            <TrashIcon />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
