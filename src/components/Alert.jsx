import React from 'react'
import { CheckCircle, XCircle, Info, AlertTriangle } from 'lucide-react'

const Alert = ({ type = 'info', message, className = '' }) => {
  const variants = {
    success: {
      icon: CheckCircle,
      classes: 'bg-green-50 border-green-200 text-green-800',
      iconColor: 'text-green-500'
    },
    error: {
      icon: XCircle,
      classes: 'bg-red-50 border-red-200 text-red-800',
      iconColor: 'text-red-500'
    },
    info: {
      icon: Info,
      classes: 'bg-blue-50 border-blue-200 text-blue-800',
      iconColor: 'text-blue-500'
    },
    warning: {
      icon: AlertTriangle,
      classes: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      iconColor: 'text-yellow-500'
    }
  }
  
  const { icon: Icon, classes, iconColor } = variants[type]
  
  return (
    <div className={`border rounded-md p-4 flex items-start space-x-3 animate-fade-in ${classes} ${className}`}>
      <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${iconColor}`} />
      <p className="text-sm font-medium">{message}</p>
    </div>
  )
}

export default Alert