import React from "react"
import { cn } from "../../lib/utils"

const buttonVariants = {
  primary: "bg-primary text-white hover:bg-primary/90",
  secondary: "bg-gray-200 text-textPrimary hover:bg-gray-300",
  outline: "border border-gray-300 bg-surface text-textPrimary hover:bg-gray-50",
  ghost: "text-textPrimary hover:bg-gray-100",
  destructive: "bg-red-500 text-white hover:bg-red-600"
}

const buttonSizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg"
}

export function Button({ 
  variant = "primary", 
  size = "md", 
  className, 
  children, 
  ...props 
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none",
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}