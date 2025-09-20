import React from "react"
import { Link, useLocation } from "react-router-dom"
import { 
  LayoutDashboard, 
  MapPin, 
  Truck, 
  BarChart3, 
  Settings,
  Menu,
  X
} from "lucide-react"
import { cn } from "../lib/utils"
import { Button } from "./ui/Button"

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Routes", href: "/routes", icon: MapPin },
  { label: "Jobs", href: "/jobs", icon: Truck },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
]

export function NavSidebar({ collapsed, onToggle }) {
  const location = useLocation()

  return (
    <div className={cn(
      "bg-surface border-r border-gray-200 transition-all duration-base ease-out-cubic",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <h1 className="text-headline font-bold text-primary">RouteRover</h1>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="ml-auto"
          >
            {collapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.href
          
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary text-white" 
                  : "text-textSecondary hover:text-textPrimary hover:bg-gray-100",
                collapsed && "justify-center"
              )}
            >
              <Icon className={cn("h-5 w-5", !collapsed && "mr-3")} />
              {!collapsed && item.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}