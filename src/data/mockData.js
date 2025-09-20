import { generateId } from "../lib/utils"

// Mock users
export const mockUsers = [
  {
    userId: "user1",
    name: "John Driver",
    email: "john@example.com",
    role: "driver",
    subscriptionTier: "pro"
  },
  {
    userId: "user2", 
    name: "Sarah Dispatcher",
    email: "sarah@example.com",
    role: "dispatcher",
    subscriptionTier: "enterprise"
  }
]

// Mock delivery jobs
export const mockDeliveryJobs = [
  {
    jobId: "job1",
    pickupAddress: "123 Warehouse St, City, State",
    deliveryAddress: "456 Customer Ave, City, State", 
    deliveryWindowStart: "09:00",
    deliveryWindowEnd: "12:00",
    status: "assigned",
    assignedDriverId: "user1",
    priority: "high",
    packageType: "fragile",
    estimatedDuration: 30
  },
  {
    jobId: "job2",
    pickupAddress: "789 Distribution Center, City, State",
    deliveryAddress: "321 Business Plaza, City, State",
    deliveryWindowStart: "13:00", 
    deliveryWindowEnd: "17:00",
    status: "inProgress",
    assignedDriverId: "user1",
    priority: "medium",
    packageType: "standard",
    estimatedDuration: 45
  },
  {
    jobId: "job3",
    pickupAddress: "555 Supply Hub, City, State",
    deliveryAddress: "888 Retail Store, City, State",
    deliveryWindowStart: "10:00",
    deliveryWindowEnd: "14:00", 
    status: "completed",
    assignedDriverId: "user1",
    priority: "low",
    packageType: "bulk",
    estimatedDuration: 60
  }
]

// Mock routes
export const mockRoutes = [
  {
    routeId: "route1",
    userId: "user1",
    jobIds: ["job1", "job2"],
    optimizedOrder: ["job1", "job2"],
    startTime: "08:30",
    endTime: "18:00",
    distance: 45.2,
    estimatedDuration: 480
  }
]

// Mock vehicles 
export const mockVehicles = [
  {
    vehicleId: "vehicle1",
    make: "Ford",
    model: "Transit",
    licensePlate: "ABC-123",
    driverId: "user1",
    capacity: "3.5 tons",
    fuelType: "diesel"
  }
]

// Mock analytics data
export const mockAnalytics = {
  totalDeliveries: 127,
  completionRate: 94.5,
  averageTimePerStop: 25,
  totalDistance: 1247.8,
  onTimeDeliveryRate: 89.2,
  fuelEfficiency: 8.5,
  dailyStats: [
    { date: "2024-01-15", deliveries: 12, distance: 85.2, duration: 420 },
    { date: "2024-01-16", deliveries: 15, distance: 102.5, duration: 480 },
    { date: "2024-01-17", deliveries: 18, distance: 95.8, duration: 465 },
    { date: "2024-01-18", deliveries: 14, distance: 78.9, duration: 390 },
    { date: "2024-01-19", deliveries: 16, distance: 112.3, duration: 510 },
  ]
}