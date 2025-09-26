import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, RefreshCw } from 'lucide-react';
import { SUPPORTED_CURRENCIES, fetchExchangeRates, formatCurrencyAmount } from '../services/currencyApi';
import Button from './Button';
import Alert from './Alert';

const RateDisplay = ({ variant = 'single', baseCurrency = 'USD' }) => {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [selectedBase, setSelectedBase] = useState(baseCurrency);

  useEffect(() => {
    loadRates();
  }, [selectedBase]);

  const loadRates = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchExchangeRates(selectedBase);
      setRates(data);
      setLastUpdated(new Date(data.timestamp));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getDisplayCurrencies = () => {
    if (variant === 'single') {
      return SUPPORTED_CURRENCIES.slice(0, 8); // Show top 8 currencies
    }
    return SUPPORTED_CURRENCIES; // Show all currencies
  };

  const displayCurrencies = getDisplayCurrencies();

  if (loading && !rates) {
    return (
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="w-6 h-6 animate-spin text-primary" />
          <span className="ml-2 text-text-secondary">Loading exchange rates...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary">Live Exchange Rates</h2>
          <p className="text-text-secondary">Real-time currency rates</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <select
            value={selectedBase}
            onChange={(e) => setSelectedBase(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
          >
            {SUPPORTED_CURRENCIES.map((currency) => (
              <option key={currency.code} value={currency.code}>
                Base: {currency.code}
              </option>
            ))}
          </select>
          
          <Button
            variant="outline"
            size="sm"
            onClick={loadRates}
            disabled={loading}
            className="flex items-center space-x-2"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="error" className="mb-6">
          {error}
        </Alert>
      )}

      {rates && (
        <div className="space-y-4">
          {/* Rate Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {displayCurrencies
              .filter(currency => currency.code !== selectedBase)
              .map((currency) => {
                const rate = rates.rates[currency.code];
                if (!rate) return null;

                return (
                  <div
                    key={currency.code}
                    className="bg-bg rounded-lg p-4 border border-gray-200 hover:border-primary transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-semibold text-text-primary">
                          {currency.code}
                        </span>
                        <span className="text-text-secondary text-sm">
                          {currency.symbol}
                        </span>
                      </div>
                      {/* Trend indicator (placeholder for future implementation) */}
                      <Minus className="w-4 h-4 text-gray-400" />
                    </div>
                    
                    <div className="space-y-1">
                      <div className="text-xl font-bold text-text-primary">
                        {rate.toFixed(4)}
                      </div>
                      <div className="text-xs text-text-secondary">
                        1 {selectedBase} = {rate.toFixed(4)} {currency.code}
                      </div>
                      <div className="text-xs text-text-secondary">
                        {currency.name}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Provider and Last Updated Info */}
          <div className="border-t border-gray-200 pt-4 mt-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-text-secondary space-y-2 sm:space-y-0">
              <div>
                Data provided by: <span className="font-medium">{rates.provider}</span>
              </div>
              {lastUpdated && (
                <div>
                  Last updated: {lastUpdated.toLocaleString()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RateDisplay;