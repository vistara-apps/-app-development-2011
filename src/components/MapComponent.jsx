import React from "react"
import { MapPin, Navigation } from "lucide-react"
import { Card } from "./ui/Card"

export function MapComponent({ variant = "interactive", routes = [], currentLocation = null }) {
  // Mock map component - in production, integrate with Google Maps or Mapbox
  const mockRoutes = routes.length > 0 ? routes : [
    { id: 1, address: "123 Main St", status: "pending", lat: 40.7128, lng: -74.0060 },
    { id: 2, address: "456 Oak Ave", status: "completed", lat: 40.7589, lng: -73.9851 },
    { id: 3, address: "789 Pine Rd", status: "in-progress", lat: 40.7505, lng: -73.9934 },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "text-accent"
      case "in-progress": return "text-primary"
      default: return "text-gray-400"
    }
  }

  return (
    <Card className="h-96 relative overflow-hidden" elevated>
      {/* Mock map background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" viewBox="0 0 400 300">
            {/* Mock streets */}
            <path d="M0,100 L400,100" stroke="#ddd" strokeWidth="2" />
            <path d="M0,200 L400,200" stroke="#ddd" strokeWidth="2" />
            <path d="M100,0 L100,300" stroke="#ddd" strokeWidth="2" />
            <path d="M300,0 L300,300" stroke="#ddd" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Route points */}
      <div className="absolute inset-4 flex flex-col justify-between">
        {mockRoutes.map((route, index) => (
          <div
            key={route.id}
            className={`flex items-center space-x-2 p-2 bg-surface rounded-md shadow-sm ${
              index % 2 === 0 ? "self-start" : "self-end"
            }`}
          >
            <MapPin className={`h-4 w-4 ${getStatusColor(route.status)}`} />
            <span className="text-sm font-medium">{route.address}</span>
          </div>
        ))}
      </div>

      {/* Current location indicator */}
      {currentLocation && (
        <div className="absolute bottom-4 left-4 flex items-center space-x-2 p-2 bg-primary text-white rounded-md shadow-sm">
          <Navigation className="h-4 w-4" />
          <span className="text-sm font-medium">Current Location</span>
        </div>
      )}

      {variant === "interactive" && (
        <div className="absolute top-4 right-4 space-y-2">
          <Button size="sm" variant="outline" className="bg-surface">
            Center Map
          </Button>
          <Button size="sm" variant="outline" className="bg-surface">
            Optimize Route
          </Button>
        </div>
      )}
    </Card>
  )
}