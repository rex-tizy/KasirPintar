import { CurrencyCode } from './types';

export const CURRENCY_RATES: Record<CurrencyCode, number> = {
  IDR: 1,
  USD: 16200,
  SGD: 12050,
};

export function fmtMoney(idrAmount: number, currency: CurrencyCode = 'IDR'): string {
  const rate = CURRENCY_RATES[currency] || 1;
  const val = (Number(idrAmount) || 0) / rate;
  if (currency === 'IDR') {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);
}

export function fmtShort(idrAmount: number, currency: CurrencyCode = 'IDR'): string {
  if (currency !== 'IDR') return fmtMoney(idrAmount, currency);
  const v = Number(idrAmount) || 0;
  if (Math.abs(v) >= 1_000_000_000) return 'Rp ' + (v / 1_000_000_000).toFixed(2) + ' M';
  if (Math.abs(v) >= 1_000_000) return 'Rp ' + (v / 1_000_000).toFixed(1) + ' Jt';
  return fmtMoney(v, currency);
}
