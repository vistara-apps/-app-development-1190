import React, { useState, useEffect } from 'react';
import { ArrowRightLeft, Loader2, RefreshCw } from 'lucide-react';
import { SUPPORTED_CURRENCIES, fetchExchangeRates, convertCurrency, formatCurrencyAmount } from '../services/currencyApi';
import Button from './Button';
import Input from './Input';
import Alert from './Alert';

const ConversionForm = ({ variant = 'single' }) => {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState('100');
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [exchangeRates, setExchangeRates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch exchange rates on component mount and when base currency changes
  useEffect(() => {
    loadExchangeRates();
  }, [fromCurrency]);

  const loadExchangeRates = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchExchangeRates(fromCurrency);
      setExchangeRates(data);
      setLastUpdated(new Date(data.timestamp));
      
      // Auto-convert if amount is entered
      if (amount && !isNaN(amount)) {
        performConversion(data);
      }
    } catch (err) {
      setError(err.message);
      setConvertedAmount(null);
    } finally {
      setLoading(false);
    }
  };

  const performConversion = (rates = exchangeRates) => {
    if (!rates || !amount || isNaN(amount)) {
      setConvertedAmount(null);
      return;
    }

    try {
      const fromRate = rates.rates[fromCurrency] || 1;
      const toRate = rates.rates[toCurrency];
      
      if (!toRate) {
        throw new Error(`Exchange rate not available for ${toCurrency}`);
      }

      const result = convertCurrency(parseFloat(amount), fromRate, toRate);
      setConvertedAmount(result);
      setError(null);
    } catch (err) {
      setError(err.message);
      setConvertedAmount(null);
    }
  };

  const handleAmountChange = (value) => {
    setAmount(value);
    if (value && !isNaN(value) && exchangeRates) {
      performConversion();
    } else {
      setConvertedAmount(null);
    }
  };

  const handleSwapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
    setConvertedAmount(null);
  };

  const getCurrentRate = () => {
    if (!exchangeRates) return null;
    
    const fromRate = exchangeRates.rates[fromCurrency] || 1;
    const toRate = exchangeRates.rates[toCurrency];
    
    if (!toRate) return null;
    
    return convertCurrency(1, fromRate, toRate);
  };

  const currentRate = getCurrentRate();

  return (
    <div className="bg-surface rounded-lg shadow-card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-text-primary">Currency Converter</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={loadExchangeRates}
          disabled={loading}
          className="flex items-center space-x-2"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Refresh</span>
        </Button>
      </div>

      {error && (
        <Alert variant="error" className="mb-6">
          {error}
        </Alert>
      )}

      <div className="space-y-6">
        {/* Amount Input */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Amount
          </label>
          <Input
            type="text"
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            placeholder="Enter amount"
            className="text-lg font-semibold"
          />
        </div>

        {/* Currency Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              From
            </label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
            >
              {SUPPORTED_CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              To
            </label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
            >
              {SUPPORTED_CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={handleSwapCurrencies}
            className="flex items-center space-x-2"
          >
            <ArrowRightLeft className="w-4 h-4" />
            <span>Swap</span>
          </Button>
        </div>

        {/* Conversion Result */}
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="ml-2 text-text-secondary">Loading rates...</span>
          </div>
        ) : convertedAmount !== null ? (
          <div className="bg-bg rounded-lg p-6 animate-slide-up">
            <div className="text-center">
              <div className="text-3xl font-bold text-text-primary mb-2">
                {formatCurrencyAmount(convertedAmount, toCurrency)}
              </div>
              <div className="text-text-secondary">
                {amount} {fromCurrency} = {convertedAmount.toFixed(4)} {toCurrency}
              </div>
              {currentRate && (
                <div className="text-sm text-text-secondary mt-2">
                  1 {fromCurrency} = {currentRate.toFixed(4)} {toCurrency}
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* Last Updated */}
        {lastUpdated && (
          <div className="text-xs text-text-secondary text-center">
            Last updated: {lastUpdated.toLocaleString()}
            {exchangeRates && (
              <span className="ml-2">• Source: {exchangeRates.provider}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversionForm;