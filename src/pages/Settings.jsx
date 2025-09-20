import React, { useState } from "react"
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard,
  Truck,
  Save,
  MapPin,
  Smartphone
} from "lucide-react"
import { Card, CardHeader, CardContent } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { Avatar, AvatarFallback } from "../components/ui/Avatar"
import { useApp } from "../contexts/AppContext"

function ProfileSection() {
  const { state } = useApp()
  const { currentUser } = state
  const [profile, setProfile] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: "+1 (555) 123-4567",
    company: "Express Delivery Co."
  })

  const handleSave = () => {
    // Save profile changes
    console.log("Saving profile:", profile)
  }

  return (
    <Card elevated>
      <CardHeader>
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-lg font-semibold">
              {currentUser.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-headline">Profile Settings</h3>
            <p className="text-caption">Manage your account information</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={profile.name}
            onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
          />
          <Input
            label="Email Address"
            type="email"
            value={profile.email}
            onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Phone Number"
            value={profile.phone}
            onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
          />
          <Input
            label="Company"
            value={profile.company}
            onChange={(e) => setProfile(prev => ({ ...prev, company: e.target.value }))}
          />
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-accent rounded-full"></div>
          <span className="text-sm font-medium capitalize">{currentUser.role}</span>
          <span className="text-caption">•</span>
          <span className="text-sm text-primary capitalize">{currentUser.subscriptionTier}</span>
        </div>
        <Button onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </CardContent>
    </Card>
  )
}

function NotificationSettings() {
  const [notifications, setNotifications] = useState({
    jobAssignments: true,
    routeOptimization: true,
    deliveryUpdates: true,
    systemAlerts: false,
    emailDigest: true,
    pushNotifications: true
  })

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <Card elevated>
      <CardHeader>
        <div className="flex items-center space-x-3">
          <Bell className="h-6 w-6 text-primary" />
          <div>
            <h3 className="text-headline">Notifications</h3>
            <p className="text-caption">Choose what updates you want to receive</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {Object.entries(notifications).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <p className="font-medium capitalize">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </p>
              <p className="text-caption">
                {key === 'jobAssignments' && 'Get notified when new jobs are assigned'}
                {key === 'routeOptimization' && 'Alerts for route optimization suggestions'}
                {key === 'deliveryUpdates' && 'Updates on delivery status changes'}
                {key === 'systemAlerts' && 'Important system maintenance notifications'}
                {key === 'emailDigest' && 'Weekly summary via email'}
                {key === 'pushNotifications' && 'Mobile push notifications'}
              </p>
            </div>
            <button
              onClick={() => handleToggle(key)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                value ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  value ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function VehicleSettings() {
  const { state } = useApp()
  const { vehicles } = state
  const [vehicle, setVehicle] = useState(vehicles[0] || {
    make: "",
    model: "",
    licensePlate: "",
    capacity: "",
    fuelType: "gasoline"
  })

  return (
    <Card elevated>
      <CardHeader>
        <div className="flex items-center space-x-3">
          <Truck className="h-6 w-6 text-primary" />
          <div>
            <h3 className="text-headline">Vehicle Information</h3>
            <p className="text-caption">Manage your delivery vehicle details</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Make"
            value={vehicle.make}
            onChange={(e) => setVehicle(prev => ({ ...prev, make: e.target.value }))}
          />
          <Input
            label="Model"
            value={vehicle.model}
            onChange={(e) => setVehicle(prev => ({ ...prev, model: e.target.value }))}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="License Plate"
            value={vehicle.licensePlate}
            onChange={(e) => setVehicle(prev => ({ ...prev, licensePlate: e.target.value }))}
          />
          <Input
            label="Capacity"
            value={vehicle.capacity}
            onChange={(e) => setVehicle(prev => ({ ...prev, capacity: e.target.value }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-textPrimary mb-1">
            Fuel Type
          </label>
          <select
            value={vehicle.fuelType}
            onChange={(e) => setVehicle(prev => ({ ...prev, fuelType: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface"
          >
            <option value="gasoline">Gasoline</option>
            <option value="diesel">Diesel</option>
            <option value="electric">Electric</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>
        <Button>
          <Save className="h-4 w-4 mr-2" />
          Update Vehicle
        </Button>
      </CardContent>
    </Card>
  )
}

function SubscriptionSettings() {
  const { state } = useApp()
  const { currentUser } = state

  const plans = [
    {
      name: "Basic",
      price: "$29/month",
      features: ["Up to 50 deliveries/month", "Basic route optimization", "Mobile app access"],
      current: currentUser.subscriptionTier === "basic"
    },
    {
      name: "Pro",
      price: "$59/month", 
      features: ["Up to 200 deliveries/month", "Advanced route optimization", "Real-time tracking", "Analytics dashboard"],
      current: currentUser.subscriptionTier === "pro"
    },
    {
      name: "Enterprise",
      price: "$99/month",
      features: ["Unlimited deliveries", "Custom integrations", "Priority support", "Team management"],
      current: currentUser.subscriptionTier === "enterprise"
    }
  ]

  return (
    <Card elevated>
      <CardHeader>
        <div className="flex items-center space-x-3">
          <CreditCard className="h-6 w-6 text-primary" />
          <div>
            <h3 className="text-headline">Subscription Plan</h3>
            <p className="text-caption">Manage your billing and subscription</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`p-4 border rounded-lg ${
                plan.current ? 'border-primary bg-primary/5' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold">{plan.name}</h4>
                {plan.current && (
                  <span className="text-xs bg-primary text-white px-2 py-1 rounded">
                    Current
                  </span>
                )}
              </div>
              <p className="text-lg font-bold text-primary mb-3">{plan.price}</p>
              <ul className="space-y-1 text-sm text-textSecondary">
                {plan.features.map((feature, index) => (
                  <li key={index}>• {feature}</li>
                ))}
              </ul>
              {!plan.current && (
                <Button variant="outline" size="sm" className="w-full mt-3">
                  Upgrade
                </Button>
              )}
            </div>
          ))}
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="text-sm text-textSecondary">Next billing date:</span>
            <span className="text-sm font-medium">January 15, 2024</span>
          </div>
          <Button variant="outline" className="mt-3">
            <CreditCard className="h-4 w-4 mr-2" />
            Update Payment Method
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function Settings() {
  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-display">Settings</h1>
        <p className="text-caption">Manage your account preferences and configuration</p>
      </div>

      <div className="space-y-6">
        <ProfileSection />
        <NotificationSettings />
        <VehicleSettings />
        <SubscriptionSettings />
      </div>
    </div>
  )
}