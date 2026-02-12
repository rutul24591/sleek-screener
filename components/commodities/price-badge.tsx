'use client';

import { cn } from '@/lib/utils';

interface PriceBadgeProps {
  change: number;
  changePercent: number;
  showPercent?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceBadge({
  change,
  changePercent,
  showPercent = true,
  size = 'md',
}: PriceBadgeProps) {
  const isPositive = change >= 0;
  const sign = isPositive ? '+' : '';

  const sizeClasses = {
    sm: 'text-xs px-1.5 py-0.5',
    md: 'text-sm px-2 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-semibold tabular-nums shadow-sm',
        sizeClasses[size],
        isPositive
          ? 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 dark:from-emerald-900/40 dark:to-green-900/40 dark:text-emerald-400'
          : 'bg-gradient-to-r from-red-100 to-rose-100 text-red-700 dark:from-red-900/40 dark:to-rose-900/40 dark:text-red-400'
      )}
    >
      {showPercent ? (
        <span>
          {sign}
          {changePercent.toFixed(2)}%
        </span>
      ) : (
        <span>
          {sign}
          {change.toFixed(2)}
        </span>
      )}
    </span>
  );
}

// Arrow indicator for price direction
export function PriceArrow({ change }: { change: number }) {
  const isPositive = change >= 0;

  return (
    <span
      className={cn(
        'inline-flex items-center',
        isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
      )}
    >
      {isPositive ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      )}
    </span>
  );
}
