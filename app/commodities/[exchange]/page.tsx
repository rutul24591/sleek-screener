'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CommodityTable } from '@/components/commodities/commodity-table';
import { useCommodityQuotes } from '@/lib/hooks/use-quotes';
import { Exchange } from '@/types';
import { EXCHANGES } from '@/lib/constants';

export default function ExchangePage() {
  const params = useParams();
  const exchangeParam = (params.exchange as string)?.toUpperCase() as Exchange;

  const exchange = ['MCX', 'COMEX', 'SHFE', 'LME'].includes(exchangeParam)
    ? exchangeParam
    : 'MCX';

  const exchangeInfo = EXCHANGES[exchange];
  const { data: quotes, isLoading, error, refetch } = useCommodityQuotes(exchange);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-violet-600 to-purple-600 dark:from-violet-400 dark:to-purple-400 bg-clip-text text-transparent">
            {exchangeInfo.name}
          </h1>
          <p className="text-muted-foreground mt-1">
            {exchangeInfo.fullName} - {exchangeInfo.country}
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
              <CardTitle className="text-lg font-semibold">Commodities</CardTitle>
              <CardDescription>
                Trading hours: {exchangeInfo.tradingHours}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          {error ? (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
              Failed to load data. Please try again.
            </div>
          ) : (
            <CommodityTable
              quotes={quotes || []}
              exchange={exchange}
              isLoading={isLoading}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
