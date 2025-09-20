import React from "react"
import { 
  Truck, 
  MapPin, 
  Clock, 
  CheckCircle,
  TrendingUp,
  AlertTriangle
} from "lucide-react"
import { Card, CardHeader, CardContent } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { MapComponent } from "../components/MapComponent"
import { useApp } from "../contexts/AppContext"
import { formatDistance, formatDuration } from "../lib/utils"

function StatCard({ title, value, subtitle, icon: Icon, trend }) {
  return (
    <Card elevated>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-caption">{title}</p>
          <p className="text-headline">{value}</p>
          {subtitle && <p className="text-caption">{subtitle}</p>}
        </div>
        <div className="flex flex-col items-center space-y-1">
          <Icon className="h-6 w-6 text-primary" />
          {trend && (
            <div className="flex items-center text-xs text-accent">
              <TrendingUp className="h-3 w-3 mr-1" />
              {trend}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

function RecentJobsList({ jobs }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "text-accent"
      case "inProgress": return "text-primary" 
      case "assigned": return "text-orange-500"
      default: return "text-gray-500"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed": return CheckCircle
      case "inProgress": return Clock
      case "assigned": return AlertTriangle
      default: return MapPin
    }
  }

  return (
    <Card elevated>
      <CardHeader>
        <h3 className="text-headline">Recent Jobs</h3>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {jobs.slice(0, 5).map((job) => {
            const StatusIcon = getStatusIcon(job.status)
            return (
              <div key={job.jobId} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div className="flex items-center space-x-3">
                  <StatusIcon className={`h-5 w-5 ${getStatusColor(job.status)}`} />
                  <div>
                    <p className="font-medium text-sm">{job.deliveryAddress}</p>
                    <p className="text-caption">
                      {job.deliveryWindowStart} - {job.deliveryWindowEnd}
                    </p>
                  </div>
                </div>
                <span className={`text-sm font-medium capitalize ${getStatusColor(job.status)}`}>
                  {job.status}
                </span>
              </div>
            )
          })}
        </div>
        <Button variant="outline" className="w-full mt-4">
          View All Jobs
        </Button>
      </CardContent>
    </Card>
  )
}

export function Dashboard() {
  const { state } = useApp()
  const { deliveryJobs, routes, currentUser } = state

  // Calculate dashboard stats
  const todayJobs = deliveryJobs.filter(job => job.assignedDriverId === currentUser.userId)
  const completedJobs = todayJobs.filter(job => job.status === "completed")
  const inProgressJobs = todayJobs.filter(job => job.status === "inProgress") 
  const totalDistance = routes.reduce((sum, route) => sum + route.distance, 0)
  const totalDuration = routes.reduce((sum, route) => sum + route.estimatedDuration, 0)

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-display">Dashboard</h1>
          <p className="text-caption">Welcome back, {currentUser.name}</p>
        </div>
        <Button className="sm:w-auto w-full">
          Start New Route
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Jobs"
          value={todayJobs.length}
          subtitle={`${completedJobs.length} completed`}
          icon={Truck}
          trend="+12%"
        />
        <StatCard
          title="Active Routes"
          value={inProgressJobs.length}
          subtitle="In progress"
          icon={MapPin}
        />
        <StatCard
          title="Total Distance"
          value={formatDistance(totalDistance * 1000)}
          subtitle="This week"
          icon={TrendingUp}
          trend="+8%"
        />
        <StatCard
          title="Avg. Time/Stop"
          value={formatDuration(25)}
          subtitle="This week"
          icon={Clock}
          trend="-5%"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <MapComponent 
            variant="interactive"
            routes={todayJobs.map(job => ({
              id: job.jobId,
              address: job.deliveryAddress,
              status: job.status
            }))}
            currentLocation={true}
          />
        </div>

        {/* Recent Jobs */}
        <div className="lg:col-span-1">
          <RecentJobsList jobs={deliveryJobs} />
        </div>
      </div>

      {/* Quick Actions */}
      <Card elevated>
        <CardHeader>
          <h3 className="text-headline">Quick Actions</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Button variant="outline" className="flex items-center justify-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>Plan Route</span>
            </Button>
            <Button variant="outline" className="flex items-center justify-center space-x-2">
              <Truck className="h-4 w-4" />
              <span>Add Job</span>
            </Button>
            <Button variant="outline" className="flex items-center justify-center space-x-2">
              <CheckCircle className="h-4 w-4" />
              <span>Complete Job</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}