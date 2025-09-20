import React from 'react'
import { clsx } from 'clsx'

const Card = ({ 
  children, 
  variant = 'default',
  className,
  ...props 
}) => {
  const variants = {
    default: 'bg-surface border border-gray-200',
    elevated: 'bg-surface shadow-card'
  }

  return (
    <div
      className={clsx(
        'rounded-lg p-6',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card