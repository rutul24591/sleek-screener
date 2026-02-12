'use client';

import { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, IChartApi, ISeriesApi, CandlestickData, LineData, Time } from 'lightweight-charts';
import { Timeframe } from '@/types';
import { useChartData } from '@/lib/hooks/use-chart-data';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TIMEFRAMES } from '@/lib/constants';
import { useTheme } from 'next-themes';

interface PriceChartProps {
  symbol: string;
  initialTimeframe?: Timeframe;
}

type ChartType = 'candlestick' | 'line';

export function PriceChart({ symbol, initialTimeframe = '1M' }: PriceChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | ISeriesApi<'Line'> | null>(null);

  const [timeframe, setTimeframe] = useState<Timeframe>(initialTimeframe);
  const [chartType, setChartType] = useState<ChartType>('candlestick');
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const { data, isLoading, error } = useChartData(symbol, timeframe);

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize chart
  useEffect(() => {
    if (!containerRef.current || !mounted) return;

    const isDark = resolvedTheme === 'dark';

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: isDark ? '#09090b' : '#ffffff' },
        textColor: isDark ? '#a1a1aa' : '#71717a',
      },
      grid: {
        vertLines: { color: isDark ? '#27272a' : '#f4f4f5' },
        horzLines: { color: isDark ? '#27272a' : '#f4f4f5' },
      },
      crosshair: {
        mode: 1,
      },
      rightPriceScale: {
        borderColor: isDark ? '#27272a' : '#e4e4e7',
      },
      timeScale: {
        borderColor: isDark ? '#27272a' : '#e4e4e7',
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        vertTouchDrag: false,
      },
      width: containerRef.current.clientWidth,
      height: 400,
    });

    chart.timeScale().fitContent();
    chartRef.current = chart;

    const handleResize = () => {
      if (containerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: containerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, [resolvedTheme, mounted]);

  // Update series when data or chart type changes
  useEffect(() => {
    if (!chartRef.current || !data || data.length === 0 || !mounted) return;

    // Remove existing series
    if (seriesRef.current) {
      chartRef.current.removeSeries(seriesRef.current);
      seriesRef.current = null;
    }

    const isDark = resolvedTheme === 'dark';

    if (chartType === 'candlestick') {
      const candlestickSeries = chartRef.current.addCandlestickSeries({
        upColor: '#22c55e',
        downColor: '#ef4444',
        borderUpColor: '#22c55e',
        borderDownColor: '#ef4444',
        wickUpColor: '#22c55e',
        wickDownColor: '#ef4444',
      });

      const candleData: CandlestickData<Time>[] = data.map((d) => ({
        time: d.time as Time,
        open: d.open,
        high: d.high,
        low: d.low,
        close: d.close,
      }));

      candlestickSeries.setData(candleData);
      seriesRef.current = candlestickSeries;
    } else {
      const lineSeries = chartRef.current.addLineSeries({
        color: isDark ? '#3b82f6' : '#2563eb',
        lineWidth: 2,
      });

      const lineData: LineData<Time>[] = data.map((d) => ({
        time: d.time as Time,
        value: d.close,
      }));

      lineSeries.setData(lineData);
      seriesRef.current = lineSeries;
    }

    chartRef.current.timeScale().fitContent();
  }, [data, chartType, resolvedTheme, mounted]);

  if (!mounted) {
    return <Skeleton className="h-[400px] w-full" />;
  }

  if (error) {
    return (
      <div className="flex h-[400px] items-center justify-center rounded-md border border-destructive text-destructive">
        Failed to load chart data
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as Timeframe)}>
          <TabsList>
            {TIMEFRAMES.map((tf) => (
              <TabsTrigger key={tf.id} value={tf.id} className="text-xs">
                {tf.shortLabel}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <Tabs value={chartType} onValueChange={(v) => setChartType(v as ChartType)}>
          <TabsList>
            <TabsTrigger value="candlestick" className="text-xs">
              Candlestick
            </TabsTrigger>
            <TabsTrigger value="line" className="text-xs">
              Line
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/80">
            <Skeleton className="h-[400px] w-full" />
          </div>
        )}
        <div ref={containerRef} className="h-[400px] w-full" />
      </div>
    </div>
  );
}
