import React from 'react'

const Input = ({ 
  type = 'text',
  variant = 'text',
  label,
  error,
  className = '',
  children,
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors'
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'
  
  if (variant === 'select') {
    return (
      <div className={className}>
        {label && (
          <label className="block text-sm font-medium text-text-primary mb-2">
            {label}
          </label>
        )}
        <select className={`${baseClasses} ${errorClasses}`} {...props}>
          {children}
        </select>
        {error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    )
  }
  
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-2">
          {label}
        </label>
      )}
      <input 
        type={type}
        className={`${baseClasses} ${errorClasses}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default Input