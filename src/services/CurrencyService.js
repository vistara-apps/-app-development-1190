// Mock API service for currency exchange rates
export class CurrencyService {
  static primaryApiKey = 'demo-key' // In production, use environment variable
  static primaryBaseUrl = 'https://v6.exchangerate-api.com/v6'
  static fallbackBaseUrl = 'https://api.frankfurter.app'

  static async getExchangeRates(baseCurrency = 'USD', targetCurrencies = []) {
    try {
      // Try primary API first (ExchangeRate-API)
      const response = await this.fetchFromPrimary(baseCurrency)
      return response
    } catch (error) {
      console.warn('Primary API failed, trying fallback:', error.message)
      
      try {
        // Fallback to Frankfurter API
        const response = await this.fetchFromFallback(baseCurrency, targetCurrencies)
        return response
      } catch (fallbackError) {
        console.error('Both APIs failed:', fallbackError.message)
        // Return mock data as last resort
        return this.getMockRates(baseCurrency)
      }
    }
  }

  static async fetchFromPrimary(baseCurrency) {
    // For demo purposes, we'll simulate API responses since we can't make real API calls
    // In production, you would use:
    // const response = await fetch(`${this.primaryBaseUrl}/${this.primaryApiKey}/latest/${baseCurrency}`)
    
    return this.getMockRates(baseCurrency, 'ExchangeRate-API')
  }

  static async fetchFromFallback(baseCurrency, targetCurrencies) {
    // For demo purposes, we'll simulate API responses
    // In production, you would use:
    // const targetParam = targetCurrencies.length ? `&to=${targetCurrencies.join(',')}` : ''
    // const response = await fetch(`${this.fallbackBaseUrl}/latest?from=${baseCurrency}${targetParam}`)
    
    return this.getMockRates(baseCurrency, 'Frankfurter')
  }

  static getMockRates(baseCurrency, provider = 'Mock API') {
    // Mock exchange rates - in production, these would come from real APIs
    const rates = {
      'USD': {
        'EUR': 0.85 + (Math.random() - 0.5) * 0.02,
        'GBP': 0.73 + (Math.random() - 0.5) * 0.02,
        'JPY': 110.25 + (Math.random() - 0.5) * 2,
        'CAD': 1.25 + (Math.random() - 0.5) * 0.02,
        'AUD': 1.35 + (Math.random() - 0.5) * 0.02,
        'CHF': 0.92 + (Math.random() - 0.5) * 0.02,
        'CNY': 6.45 + (Math.random() - 0.5) * 0.1,
        'INR': 74.5 + (Math.random() - 0.5) * 1,
      },
      'EUR': {
        'USD': 1.18 + (Math.random() - 0.5) * 0.02,
        'GBP': 0.86 + (Math.random() - 0.5) * 0.02,
        'JPY': 129.8 + (Math.random() - 0.5) * 2,
        'CAD': 1.47 + (Math.random() - 0.5) * 0.02,
        'AUD': 1.59 + (Math.random() - 0.5) * 0.02,
        'CHF': 1.08 + (Math.random() - 0.5) * 0.02,
      }
    }

    const baseRates = rates[baseCurrency] || rates['USD']
    
    return {
      result: 'success',
      base_code: baseCurrency,
      conversion_rates: baseRates,
      time_last_update_utc: new Date().toISOString(),
      provider: provider
    }
  }

  static async convertCurrency(fromCurrency, toCurrency, amount) {
    const ratesData = await this.getExchangeRates(fromCurrency)
    const rate = ratesData.conversion_rates[toCurrency]
    
    if (!rate) {
      throw new Error(`Exchange rate not available for ${fromCurrency} to ${toCurrency}`)
    }
    
    const convertedAmount = amount * rate
    
    return {
      convertedAmount: parseFloat(convertedAmount.toFixed(4)),
      rate: parseFloat(rate.toFixed(6)),
      provider: ratesData.provider || 'Mock API'
    }
  }

  static async bulkConvert(fromCurrency, toCurrencies, amount) {
    const ratesData = await this.getExchangeRates(fromCurrency)
    
    const results = toCurrencies.map(toCurrency => {
      const rate = ratesData.conversion_rates[toCurrency]
      
      if (!rate) {
        return {
          to: toCurrency,
          error: 'Rate not available'
        }
      }
      
      return {
        to: toCurrency,
        rate: parseFloat(rate.toFixed(6)),
        convertedAmount: parseFloat((amount * rate).toFixed(4)),
        provider: ratesData.provider || 'Mock API'
      }
    })
    
    return results
  }

  static async getHistoricalRates(baseCurrency, targetCurrency, date) {
    // Mock historical data - in production, this would fetch from APIs that support historical data
    const baseRate = await this.convertCurrency(baseCurrency, targetCurrency, 1)
    const variation = (Math.random() - 0.5) * 0.1 // ±5% variation
    
    return {
      date: date,
      rate: parseFloat((baseRate.rate * (1 + variation)).toFixed(6)),
      provider: 'Historical Mock API'
    }
  }
}