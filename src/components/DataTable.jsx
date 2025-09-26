import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const DataTable = ({ data, variant = 'basic' }) => {
  const formatChange = (change) => {
    const percentage = (change * 100).toFixed(2)
    const isPositive = change >= 0
    
    return (
      <div className={`flex items-center space-x-1 ${isPositive ? 'text-accent' : 'text-red-500'}`}>
        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        <span className="text-xs">
          {isPositive ? '+' : ''}{percentage}%
        </span>
      </div>
    )
  }

  if (variant === 'basic') {
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 text-sm font-medium text-text-secondary">Currency</th>
              <th className="text-right py-2 text-sm font-medium text-text-secondary">Rate (USD)</th>
              <th className="text-right py-2 text-sm font-medium text-text-secondary">24h Change</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-3">
                  <div className="font-medium text-text-primary">{item.currency}</div>
                </td>
                <td className="text-right py-3">
                  <div className="font-mono text-text-primary">{item.rate}</div>
                </td>
                <td className="text-right py-3">
                  {formatChange(item.change)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  // Paginated variant would go here
  return (
    <div className="text-center py-8 text-text-secondary">
      Paginated table variant coming soon...
    </div>
  )
}

export default DataTable