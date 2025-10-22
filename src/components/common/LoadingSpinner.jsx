import React from 'react'
import { FaSpinner } from 'react-icons/fa'

const LoadingSpinner = ({ size = 'md', text = 'جاري التحميل...' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6', 
    lg: 'w-8 h-8'
  }

  return (
    <div className="flex items-center justify-center space-x-2 space-x-reverse">
      <FaSpinner className={`animate-spin ${sizeClasses[size]} text-primary`} />
      {text && <span className="text-gray-600">{text}</span>}
    </div>
  )
}

export default LoadingSpinner