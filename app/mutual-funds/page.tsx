'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MutualFundTable } from '@/components/mutual-funds/mutual-fund-table';
import { StockSearch } from '@/components/ui/stock-search';
import { useMutualFundQuotes } from '@/lib/hooks/use-quotes';
import { MutualFundRegion } from '@/types';

export default function MutualFundsPage() {
  const router = useRouter();
  const [activeRegion, setActiveRegion] = useState<MutualFundRegion>('INDIA');

  const { data: indiaQuotes, isLoading: indiaLoading, error: indiaError } = useMutualFundQuotes('INDIA');
  const { data: usaQuotes, isLoading: usaLoading, error: usaError } = useMutualFundQuotes('USA');

  const handleSearchSelect = (symbol: string) => {
    // Determine region based on symbol suffix
    const region = symbol.endsWith('.NS') || symbol.endsWith('.BO') ? 'india' : 'usa';
    router.push(`/mutual-funds/${region}/${encodeURIComponent(symbol)}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
            Mutual Funds
          </h1>
          <p className="text-muted-foreground mt-1">
            Track mutual funds from Indian and US markets
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
            Live Data
          </span>
        </div>
      </div>

      {/* Search */}
      <Card className="border-0 shadow-lg shadow-indigo-500/5 dark:shadow-indigo-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Search Any Fund</CardTitle>
          <CardDescription>
            Search for mutual funds by name or symbol
          </CardDescription>
        </CardHeader>
        <CardContent>
          <StockSearch
            onSelect={handleSearchSelect}
            placeholder="Search mutual funds (e.g., VTSAX, Nifty Index)..."
            className="max-w-md"
          />
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg shadow-indigo-500/5 dark:shadow-indigo-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Fund NAV & Prices</CardTitle>
              <CardDescription>
                Popular mutual funds - Real-time NAV and performance data
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <Tabs defaultValue="india" onValueChange={(v) => setActiveRegion(v.toUpperCase() as MutualFundRegion)}>
            <TabsList className="mb-4">
              <TabsTrigger value="india">Indian MF</TabsTrigger>
              <TabsTrigger value="usa">US MF</TabsTrigger>
            </TabsList>
            <TabsContent value="india">
              {indiaError ? (
                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
                  Failed to load data. Please try again.
                </div>
              ) : (
                <MutualFundTable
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
                <MutualFundTable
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
