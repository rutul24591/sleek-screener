'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StockTable } from '@/components/stocks/stock-table';
import { StockSearch } from '@/components/ui/stock-search';
import { useStockQuotes } from '@/lib/hooks/use-quotes';
import { StockRegion } from '@/types';

export default function StocksPage() {
  const router = useRouter();
  const [activeRegion, setActiveRegion] = useState<StockRegion>('INDIA');

  const { data: indiaQuotes, isLoading: indiaLoading, error: indiaError } = useStockQuotes('INDIA');
  const { data: usaQuotes, isLoading: usaLoading, error: usaError } = useStockQuotes('USA');

  const handleSearchSelect = (symbol: string) => {
    // Determine region based on symbol suffix
    const region = symbol.endsWith('.NS') || symbol.endsWith('.BO') ? 'india' : 'usa';
    router.push(`/stocks/${region}/${encodeURIComponent(symbol)}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
            Stocks
          </h1>
          <p className="text-muted-foreground mt-1">
            Track stocks from Indian and US markets
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Data
          </span>
        </div>
      </div>

      {/* Search */}
      <Card className="border-0 shadow-lg shadow-emerald-500/5 dark:shadow-emerald-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Search Any Stock</CardTitle>
          <CardDescription>
            Search for stocks by name or symbol from any exchange
          </CardDescription>
        </CardHeader>
        <CardContent>
          <StockSearch
            onSelect={handleSearchSelect}
            placeholder="Search stocks (e.g., AAPL, Reliance, TSLA)..."
            className="max-w-md"
          />
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg shadow-emerald-500/5 dark:shadow-emerald-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Stock Prices</CardTitle>
              <CardDescription>
                Top 200 stocks by market cap - Real-time prices and performance
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <Tabs defaultValue="india" onValueChange={(v) => setActiveRegion(v.toUpperCase() as StockRegion)}>
            <TabsList className="mb-4">
              <TabsTrigger value="india">Indian Stocks</TabsTrigger>
              <TabsTrigger value="usa">US Stocks</TabsTrigger>
            </TabsList>
            <TabsContent value="india">
              {indiaError ? (
                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
                  Failed to load data. Please try again.
                </div>
              ) : (
                <StockTable
                  quotes={indiaQuotes || []}
                  region="INDIA"
                  isLoading={indiaLoading}
                />
              )}
            </TabsContent>
            <TabsContent value="usa">
              {usaError ? (
                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
                  Failed to load data. Please try again.
                </div>
              ) : (
                <StockTable
                  quotes={usaQuotes || []}
                  region="USA"
                  isLoading={usaLoading}
                />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
