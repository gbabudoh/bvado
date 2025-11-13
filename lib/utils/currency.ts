import { Region } from '@/config/constants';

/**
 * Currency conversion utilities
 * Exchange rates (can be updated from API in production)
 */
const EXCHANGE_RATES: Record<string, number> = {
  'USD_CAD': 1.35, // 1 USD = 1.35 CAD
  'CAD_USD': 0.74, // 1 CAD = 0.74 USD
  'EUR_GBP': 0.85, // 1 EUR = 0.85 GBP
  'GBP_EUR': 1.18, // 1 GBP = 1.18 EUR
};

/**
 * Get available currencies for a region
 */
export function getRegionCurrencies(region: Region): string[] {
  return region === 'us' ? ['USD', 'CAD'] : ['EUR', 'GBP'];
}

/**
 * Get default currency for a region
 */
export function getDefaultCurrency(region: Region): string {
  return region === 'us' ? 'USD' : 'EUR';
}

/**
 * Convert price between currencies
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string
): number {
  if (fromCurrency === toCurrency) return amount;
  
  const rateKey = `${fromCurrency}_${toCurrency}`;
  const rate = EXCHANGE_RATES[rateKey];
  
  if (!rate) {
    // Fallback: return original amount if rate not found
    console.warn(`Exchange rate not found for ${rateKey}`);
    return amount;
  }
  
  return Math.round(amount * rate * 100) / 100; // Round to 2 decimal places
}

/**
 * Format currency amount
 */
export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Get currency symbol
 */
export function getCurrencySymbol(currency: string): string {
  const symbols: Record<string, string> = {
    USD: '$',
    CAD: 'C$',
    EUR: '€',
    GBP: '£',
  };
  return symbols[currency] || currency;
}

