import { NextRequest, NextResponse } from 'next/server';
import { fetchQuotes } from '@/lib/api/yahoo-finance';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const symbols = searchParams.get('symbols');

  if (!symbols) {
    return NextResponse.json(
      { error: 'Missing symbols parameter' },
      { status: 400 }
    );
  }

  try {
    const symbolList = symbols.split(',').filter(Boolean);
    const quotes = await fetchQuotes(symbolList);

    return NextResponse.json({
      data: quotes,
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quotes' },
      { status: 500 }
    );
  }
}
