import { Exchange } from '@/types';

export interface ExchangeInfo {
  id: Exchange;
  name: string;
  fullName: string;
  country: string;
  timezone: string;
  tradingHours: string;
}

export const EXCHANGES: Record<Exchange, ExchangeInfo> = {
  MCX: {
    id: 'MCX',
    name: 'MCX',
    fullName: 'Multi Commodity Exchange',
    country: 'India',
    timezone: 'Asia/Kolkata',
    tradingHours: '9:00 AM - 11:30 PM IST',
  },
  COMEX: {
    id: 'COMEX',
    name: 'COMEX',
    fullName: 'Commodity Exchange Inc.',
    country: 'USA',
    timezone: 'America/New_York',
    tradingHours: '6:00 PM - 5:00 PM ET',
  },
  SHFE: {
    id: 'SHFE',
    name: 'SHFE',
    fullName: 'Shanghai Futures Exchange',
    country: 'China',
    timezone: 'Asia/Shanghai',
    tradingHours: '9:00 AM - 3:00 PM CST',
  },
  LME: {
    id: 'LME',
    name: 'LME',
    fullName: 'London Metal Exchange',
    country: 'UK',
    timezone: 'Europe/London',
    tradingHours: '1:00 AM - 7:00 PM GMT',
  },
};

export const EXCHANGE_ORDER: Exchange[] = ['MCX', 'COMEX', 'SHFE', 'LME'];
