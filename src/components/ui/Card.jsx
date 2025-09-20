import React from "react"
import { cn } from "../../lib/utils"

export function Card({ className, elevated = false, children, ...props }) {
  return (
    <div
      className={cn(
        "bg-surface border border-gray-200 rounded-lg p-4",
        elevated && "shadow-card",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn("pb-4 border-b border-gray-200", className)} {...props}>
      {children}
    </div>
  )
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn("pt-4", className)} {...props}>
      {children}
    </div>
  )
}