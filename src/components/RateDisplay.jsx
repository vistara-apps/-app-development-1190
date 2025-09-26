import React from 'react'
import { Clock, TrendingUp, TrendingDown } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const RateDisplay = ({ result, variant = 'single' }) => {
  if (!result) return null

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 4
    }).format(amount)
  }

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 4,
      maximumFractionDigits: 6
    }).format(num)
  }

  if (variant === 'bulk') {
    return (
      <div className="bg-surface rounded-lg shadow-card p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-text-primary">
            Bulk Conversion Results
          </h3>
          <div className="flex items-center text-sm text-text-secondary">
            <Clock className="w-4 h-4 mr-1" />
            {formatDistanceToNow(new Date(result.timestamp), { addSuffix: true })}
          </div>
        </div>

        <div className="mb-4 p-3 bg-gray-50 rounded-md">
          <p className="text-lg font-medium text-text-primary">
            {formatCurrency(result.amount, result.from)}
          </p>
        </div>

        <div className="space-y-3">
          {result.bulkResults?.map((conversion, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
              <div>
                <p className="font-medium text-text-primary">
                  {formatCurrency(conversion.convertedAmount, conversion.to)}
                </p>
                <p className="text-sm text-text-secondary">
                  Rate: 1 {result.from} = {formatNumber(conversion.rate)} {conversion.to}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary">
                  {conversion.to}
                </p>
                <p className="text-xs text-text-secondary">
                  {conversion.provider}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-text-primary">
          Conversion Result
        </h3>
        <div className="flex items-center text-sm text-text-secondary">
          <Clock className="w-4 h-4 mr-1" />
          {formatDistanceToNow(new Date(result.timestamp), { addSuffix: true })}
        </div>
      </div>

      <div className="text-center space-y-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-lg text-text-secondary mb-2">
            {formatCurrency(result.amount, result.from)}
          </p>
          <div className="text-3xl font-bold text-primary">
            {formatCurrency(result.result, result.to)}
          </div>
        </div>

        <div className="flex items-center justify-center space-x-4 text-sm">
          <div className="text-center">
            <p className="text-text-secondary">Exchange Rate</p>
            <p className="font-medium">
              1 {result.from} = {formatNumber(result.rate)} {result.to}
            </p>
          </div>
          {result.provider && (
            <div className="text-center">
              <p className="text-text-secondary">Data Source</p>
              <p className="font-medium">{result.provider}</p>
            </div>
          )}
        </div>

        {/* Mock trend indicator */}
        <div className="flex items-center justify-center space-x-2 text-sm">
          {Math.random() > 0.5 ? (
            <>
              <TrendingUp className="w-4 h-4 text-accent" />
              <span className="text-accent">+0.12% from yesterday</span>
            </>
          ) : (
            <>
              <TrendingDown className="w-4 h-4 text-red-500" />
              <span className="text-red-500">-0.08% from yesterday</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default RateDisplay