'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ETFTable } from '@/components/etfs/etf-table';
import { useETFQuotes } from '@/lib/hooks/use-quotes';
import { ETFRegion } from '@/types';

const regionInfo: Record<ETFRegion, { name: string; description: string }> = {
  INDIA: {
    name: 'India ETFs',
    description: 'Commodity ETFs traded on NSE/BSE',
  },
  USA: {
    name: 'USA ETFs',
    description: 'Commodity ETFs traded on US exchanges',
  },
};

export default function ETFRegionPage() {
  const params = useParams();
  const regionParam = (params.region as string)?.toUpperCase() as ETFRegion;

  const region: ETFRegion = ['INDIA', 'USA'].includes(regionParam) ? regionParam : 'INDIA';

  const info = regionInfo[region];
  const { data: quotes, isLoading, error } = useETFQuotes(region);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-fuchsia-600 dark:from-purple-400 dark:to-fuchsia-400 bg-clip-text text-transparent">
            {info.name}
          </h1>
          <p className="text-muted-foreground mt-1">{info.description}</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            Live Data
          </span>
        </div>
      </div>

      <Card className="border-0 shadow-lg shadow-purple-500/5 dark:shadow-purple-500/10 bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">ETF Prices</CardTitle>
              <CardDescription>
                Track commodity-backed exchange traded funds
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
            <ETFTable
              quotes={quotes || []}
              region={region}
              isLoading={isLoading}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
