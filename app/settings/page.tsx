'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { usePreferencesStore } from '@/lib/stores/preferences-store';
import { useCommoditiesStore } from '@/lib/stores/commodities-store';
import {
  EXCHANGE_ORDER,
  EXCHANGES,
  COMMODITIES_BY_EXCHANGE,
  ETFS_BY_REGION,
  ETF_REGION_ORDER,
  TIMEFRAMES,
} from '@/lib/constants';
import { Exchange, ETFRegion, Timeframe } from '@/types';

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20,6 9,17 4,12" />
    </svg>
  );
}

function CommoditySelector({ exchange }: { exchange: Exchange }) {
  const { selectedCommodities, addCommodity, removeCommodity, resetToDefaults } =
    useCommoditiesStore();

  const allCommodities = COMMODITIES_BY_EXCHANGE[exchange];
  const selected = selectedCommodities[exchange] || [];

  const toggleCommodity = (symbol: string) => {
    if (selected.includes(symbol)) {
      removeCommodity(exchange, symbol);
    } else {
      addCommodity(exchange, symbol);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {selected.length} of {allCommodities.length} selected
        </p>
        <Button variant="outline" size="sm" onClick={() => resetToDefaults(exchange)}>
          Reset to Default
        </Button>
      </div>

      <div className="grid gap-2">
        {allCommodities.map((commodity) => {
          const isSelected = selected.includes(commodity.symbol);
          return (
            <div
              key={commodity.symbol}
              className={`flex items-center justify-between rounded-lg border p-3 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-violet-500/50 bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 shadow-sm'
                  : 'hover:bg-muted/50 hover:border-muted-foreground/30'
              }`}
              onClick={() => toggleCommodity(commodity.symbol)}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-sm'
                      : 'border border-muted-foreground/30'
                  }`}
                >
                  {isSelected && <CheckIcon />}
                </div>
                <div>
                  <div className="font-medium">{commodity.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {commodity.symbol}
                  </div>
                </div>
              </div>
              <Badge variant="outline" className="capitalize bg-muted/30">
                {commodity.category.replace('-', ' ')}
              </Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ETFSelector({ region }: { region: ETFRegion }) {
  const { selectedETFs, addETF, removeETF, resetETFsToDefaults } =
    useCommoditiesStore();

  const allETFs = ETFS_BY_REGION[region];
  const selected = selectedETFs[region] || [];

  const toggleETF = (symbol: string) => {
    if (selected.includes(symbol)) {
      removeETF(region, symbol);
    } else {
      addETF(region, symbol);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {selected.length} of {allETFs.length} selected
        </p>
        <Button variant="outline" size="sm" onClick={() => resetETFsToDefaults(region)}>
          Reset to Default
        </Button>
      </div>

      <div className="grid gap-2">
        {allETFs.map((etf) => {
          const isSelected = selected.includes(etf.symbol);
          return (
            <div
              key={etf.symbol}
              className={`flex items-center justify-between rounded-lg border p-3 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-purple-500/50 bg-gradient-to-r from-purple-50 to-fuchsia-50 dark:from-purple-950/30 dark:to-fuchsia-950/30 shadow-sm'
                  : 'hover:bg-muted/50 hover:border-muted-foreground/30'
              }`}
              onClick={() => toggleETF(etf.symbol)}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-sm'
                      : 'border border-muted-foreground/30'
                  }`}
                >
                  {isSelected && <CheckIcon />}
                </div>
                <div>
                  <div className="font-medium">{etf.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {etf.symbol} • {etf.expenseRatio}% expense
                  </div>
                </div>
              </div>
              <Badge variant="outline" className="capitalize bg-muted/30">
                {etf.category}
              </Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const {
    theme,
    defaultExchange,
    defaultTimeframe,
    refreshInterval,
    autoRefresh,
    setTheme,
    setDefaultExchange,
    setDefaultTimeframe,
    setRefreshInterval,
    setAutoRefresh,
  } = usePreferencesStore();

  const [activeTab, setActiveTab] = useState<'preferences' | 'commodities' | 'etfs'>(
    'preferences'
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-600 to-zinc-600 dark:from-slate-300 dark:to-zinc-300 bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">
          Customize your commodity screener experience
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="preferences" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white data-[state=active]:shadow-md">
            Preferences
          </TabsTrigger>
          <TabsTrigger value="commodities" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white data-[state=active]:shadow-md">
            Commodities
          </TabsTrigger>
          <TabsTrigger value="etfs" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white data-[state=active]:shadow-md">
            ETFs
          </TabsTrigger>
        </TabsList>

        <TabsContent value="preferences" className="mt-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="text-lg font-semibold">General Preferences</CardTitle>
              <CardDescription>
                Configure display and refresh settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Theme */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Theme</div>
                  <div className="text-sm text-muted-foreground">
                    Choose your preferred color scheme
                  </div>
                </div>
                <Select value={theme} onValueChange={(v) => setTheme(v as typeof theme)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Default Exchange */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Default Exchange</div>
                  <div className="text-sm text-muted-foreground">
                    Exchange to show on startup
                  </div>
                </div>
                <Select
                  value={defaultExchange}
                  onValueChange={(v) => setDefaultExchange(v as Exchange)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {EXCHANGE_ORDER.map((exchange) => (
                      <SelectItem key={exchange} value={exchange}>
                        {EXCHANGES[exchange].name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Default Timeframe */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Default Chart Timeframe</div>
                  <div className="text-sm text-muted-foreground">
                    Default period for price charts
                  </div>
                </div>
                <Select
                  value={defaultTimeframe}
                  onValueChange={(v) => setDefaultTimeframe(v as Timeframe)}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TIMEFRAMES.map((tf) => (
                      <SelectItem key={tf.id} value={tf.id}>
                        {tf.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Auto Refresh */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Auto Refresh</div>
                  <div className="text-sm text-muted-foreground">
                    Automatically update prices
                  </div>
                </div>
                <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
              </div>

              {/* Refresh Interval */}
              {autoRefresh && (
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Refresh Interval</div>
                    <div className="text-sm text-muted-foreground">
                      How often to fetch new prices
                    </div>
                  </div>
                  <Select
                    value={refreshInterval.toString()}
                    onValueChange={(v) => setRefreshInterval(parseInt(v) as 15 | 30 | 60 | 300)}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 seconds</SelectItem>
                      <SelectItem value="30">30 seconds</SelectItem>
                      <SelectItem value="60">1 minute</SelectItem>
                      <SelectItem value="300">5 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="commodities" className="mt-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="text-lg font-semibold">Commodity Selection</CardTitle>
              <CardDescription>
                Choose which commodities to track for each exchange
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="MCX">
                <TabsList className="mb-4">
                  {EXCHANGE_ORDER.map((exchange) => (
                    <TabsTrigger key={exchange} value={exchange}>
                      {EXCHANGES[exchange].name}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {EXCHANGE_ORDER.map((exchange) => (
                  <TabsContent key={exchange} value={exchange}>
                    <CommoditySelector exchange={exchange} />
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="etfs" className="mt-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="text-lg font-semibold">ETF Selection</CardTitle>
              <CardDescription>
                Choose which ETFs to track for each region
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="INDIA">
                <TabsList className="mb-4">
                  {ETF_REGION_ORDER.map((region) => (
                    <TabsTrigger key={region} value={region}>
                      {region}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {ETF_REGION_ORDER.map((region) => (
                  <TabsContent key={region} value={region}>
                    <ETFSelector region={region} />
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
