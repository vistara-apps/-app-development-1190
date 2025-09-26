import React, { useState } from 'react'
import { ArrowRightLeft, Plus, Minus } from 'lucide-react'
import Button from './Button'
import Input from './Input'
import { SUPPORTED_CURRENCIES } from '../constants/currencies'

const ConversionForm = ({ onConvert, onBulkConvert, loading, user }) => {
  const [mode, setMode] = useState('single') // 'single' or 'bulk'
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [amount, setAmount] = useState('100')
  const [bulkCurrencies, setBulkCurrencies] = useState(['EUR', 'GBP'])

  const handleSubmit = (e) => {
    e.preventDefault()
    const parsedAmount = parseFloat(amount)
    
    if (!parsedAmount || parsedAmount <= 0) {
      return
    }
    
    if (mode === 'single') {
      onConvert(fromCurrency, toCurrency, parsedAmount)
    } else {
      onBulkConvert(fromCurrency, bulkCurrencies, parsedAmount)
    }
  }

  const swapCurrencies = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  const addBulkCurrency = () => {
    const availableCurrencies = SUPPORTED_CURRENCIES.filter(
      curr => curr.code !== fromCurrency && !bulkCurrencies.includes(curr.code)
    )
    if (availableCurrencies.length > 0) {
      setBulkCurrencies([...bulkCurrencies, availableCurrencies[0].code])
    }
  }

  const removeBulkCurrency = (index) => {
    setBulkCurrencies(bulkCurrencies.filter((_, i) => i !== index))
  }

  const updateBulkCurrency = (index, value) => {
    const newCurrencies = [...bulkCurrencies]
    newCurrencies[index] = value
    setBulkCurrencies(newCurrencies)
  }

  const isProUser = user?.planTier === 'pro' || user?.planTier === 'enterprise'

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-text-primary">
          Currency Converter
        </h2>
        
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setMode('single')}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              mode === 'single'
                ? 'bg-white text-primary shadow-sm'
                : 'text-text-secondary hover:text-primary'
            }`}
          >
            Single
          </button>
          <button
            onClick={() => setMode('bulk')}
            disabled={!isProUser}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              mode === 'bulk'
                ? 'bg-white text-primary shadow-sm'
                : 'text-text-secondary hover:text-primary disabled:text-gray-400 disabled:cursor-not-allowed'
            }`}
          >
            Bulk {!isProUser && '(Pro)'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Amount Input */}
        <Input
          type="number"
          label="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          step="0.01"
          min="0"
          required
        />

        {/* From Currency */}
        <Input
          variant="select"
          label="From Currency"
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
        >
          {SUPPORTED_CURRENCIES.map(currency => (
            <option key={currency.code} value={currency.code}>
              {currency.code} - {currency.name}
            </option>
          ))}
        </Input>

        {mode === 'single' ? (
          /* Single Currency Conversion */
          <div className="space-y-4">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={swapCurrencies}
                className="p-2 text-text-secondary hover:text-primary transition-colors"
                title="Swap currencies"
              >
                <ArrowRightLeft className="w-5 h-5" />
              </button>
            </div>

            <Input
              variant="select"
              label="To Currency"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {SUPPORTED_CURRENCIES.map(currency => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </Input>
          </div>
        ) : (
          /* Bulk Currency Conversion */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-text-primary">
                To Currencies
              </label>
              <button
                type="button"
                onClick={addBulkCurrency}
                disabled={bulkCurrencies.length >= 10}
                className="flex items-center text-sm text-primary hover:text-blue-600 transition-colors disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Currency
              </button>
            </div>

            <div className="space-y-3">
              {bulkCurrencies.map((currency, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <select
                    value={currency}
                    onChange={(e) => updateBulkCurrency(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    {SUPPORTED_CURRENCIES
                      .filter(curr => curr.code !== fromCurrency)
                      .map(curr => (
                        <option key={curr.code} value={curr.code}>
                          {curr.code} - {curr.name}
                        </option>
                      ))}
                  </select>
                  {bulkCurrencies.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBulkCurrency(index)}
                      className="p-2 text-text-secondary hover:text-red-500 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          loading={loading}
          className="w-full"
          disabled={mode === 'bulk' && !isProUser}
        >
          {loading ? 'Converting...' : `Convert ${mode === 'bulk' ? 'All' : ''}`}
        </Button>

        {mode === 'bulk' && !isProUser && (
          <p className="text-sm text-text-secondary text-center">
            Bulk conversion is available for Pro and Enterprise users.
          </p>
        )}
      </form>
    </div>
  )
}

export default ConversionForm