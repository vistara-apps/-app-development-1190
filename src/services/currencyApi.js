// Currency API service with fallback mechanism for high availability
const EXCHANGE_RATE_API_KEY = 'demo'; // In production, this would be from environment variables
const PRIMARY_API_BASE = 'https://v6.exchangerate-api.com/v6';
const FALLBACK_API_BASE = 'https://api.frankfurter.app';

// Supported currencies list
export const SUPPORTED_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr' },
];

// Fetch rates from primary API (ExchangeRate-API)
async function fetchFromPrimaryAPI(baseCurrency = 'USD') {
  try {
    const response = await fetch(`${PRIMARY_API_BASE}/${EXCHANGE_RATE_API_KEY}/latest/${baseCurrency}`);
    
    if (!response.ok) {
      throw new Error(`Primary API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.result !== 'success') {
      throw new Error('Primary API returned error result');
    }
    
    return {
      baseCurrency,
      rates: data.conversion_rates,
      timestamp: data.time_last_update_unix * 1000,
      provider: 'ExchangeRate-API'
    };
  } catch (error) {
    console.warn('Primary API failed:', error.message);
    throw error;
  }
}

// Fetch rates from fallback API (Frankfurter)
async function fetchFromFallbackAPI(baseCurrency = 'USD') {
  try {
    const response = await fetch(`${FALLBACK_API_BASE}/latest?from=${baseCurrency}`);
    
    if (!response.ok) {
      throw new Error(`Fallback API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Frankfurter returns rates relative to base currency
    // Add the base currency with rate 1.0
    const rates = { [baseCurrency]: 1.0, ...data.rates };
    
    return {
      baseCurrency,
      rates,
      timestamp: new Date(data.date).getTime(),
      provider: 'Frankfurter'
    };
  } catch (error) {
    console.warn('Fallback API failed:', error.message);
    throw error;
  }
}

// Main function to fetch exchange rates with automatic fallback
export async function fetchExchangeRates(baseCurrency = 'USD') {
  try {
    // Try primary API first
    return await fetchFromPrimaryAPI(baseCurrency);
  } catch (primaryError) {
    console.log('Primary API failed, trying fallback...');
    
    try {
      // If primary fails, use fallback API
      return await fetchFromFallbackAPI(baseCurrency);
    } catch (fallbackError) {
      // If both APIs fail, throw a comprehensive error
      throw new Error('Both primary and fallback currency APIs are unavailable. Please try again later.');
    }
  }
}

// Convert amount between currencies
export function convertCurrency(amount, fromRate, toRate) {
  if (!fromRate || !toRate || isNaN(amount)) {
    throw new Error('Invalid conversion parameters');
  }
  
  // Convert to base currency first, then to target currency
  const baseAmount = amount / fromRate;
  return baseAmount * toRate;
}

// Format currency amount with proper decimals
export function formatCurrencyAmount(amount, currencyCode, precision = 2) {
  if (isNaN(amount)) return '0.00';
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(amount);
}

// Get currency symbol by code
export function getCurrencySymbol(currencyCode) {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
  return currency ? currency.symbol : currencyCode;
}