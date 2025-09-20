import React, { useState } from "react"
import { 
  TrendingUp, 
  Clock, 
  MapPin, 
  Truck,
  Calendar,
  Download
} from "lucide-react"
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts"
import { Card, CardHeader, CardContent } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { useApp } from "../contexts/AppContext"
import { mockAnalytics } from "../data/mockData"
import { formatDistance, formatDuration } from "../lib/utils"

function MetricCard({ title, value, subtitle, icon: Icon, trend }) {
  return (
    <Card elevated>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-caption">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
            {subtitle && <p className="text-caption">{subtitle}</p>}
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Icon className="h-8 w-8 text-primary" />
            {trend && (
              <div className="flex items-center text-sm text-accent">
                <TrendingUp className="h-4 w-4 mr-1" />
                {trend}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DeliveryTrendsChart({ data }) {
  return (
    <Card elevated>
      <CardHeader>
        <h3 className="text-headline">Delivery Trends</h3>
        <p className="text-caption">Daily performance over the last week</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
            <YAxis />
            <Tooltip 
              labelFormatter={(date) => new Date(date).toLocaleDateString()}
              formatter={(value, name) => {
                if (name === "distance") return [formatDistance(value * 1000), "Distance"]
                if (name === "duration") return [formatDuration(value), "Duration"]
                return [value, name.charAt(0).toUpperCase() + name.slice(1)]
              }}
            />
            <Line 
              type="monotone" 
              dataKey="deliveries" 
              stroke="hsl(210, 70%, 50%)" 
              strokeWidth={2}
              name="deliveries"
            />
            <Line 
              type="monotone" 
              dataKey="distance" 
              stroke="hsl(130, 70%, 50%)" 
              strokeWidth={2}
              name="distance"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

function PerformanceChart({ data }) {
  const chartData = [
    { name: "On Time", value: 89, color: "hsl(130, 70%, 50%)" },
    { name: "Delayed", value: 11, color: "hsl(0, 70%, 50%)" }
  ]

  return (
    <Card elevated>
      <CardHeader>
        <h3 className="text-headline">On-Time Performance</h3>
        <p className="text-caption">Delivery punctuality this week</p>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, ""]} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

function EfficiencyChart({ data }) {
  return (
    <Card elevated>
      <CardHeader>
        <h3 className="text-headline">Weekly Efficiency</h3>
        <p className="text-caption">Average time per delivery</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
            />
            <YAxis />
            <Tooltip 
              labelFormatter={(date) => new Date(date).toLocaleDateString()}
              formatter={(value) => [formatDuration(value / data.find(d => d.date === date)?.deliveries || 1), "Avg Time"]}
            />
            <Bar 
              dataKey="duration" 
              fill="hsl(210, 70%, 50%)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export function Analytics() {
  const { state } = useApp()
  const { deliveryJobs, routes, currentUser } = state
  const [timeRange, setTimeRange] = useState("week")

  // Calculate analytics from actual data
  const userJobs = deliveryJobs.filter(job => job.assignedDriverId === currentUser.userId)
  const completedJobs = userJobs.filter(job => job.status === "completed")
  const totalDistance = routes.reduce((sum, route) => sum + route.distance, 0)
  const completionRate = userJobs.length > 0 ? (completedJobs.length / userJobs.length) * 100 : 0

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-display">Analytics</h1>
          <p className="text-caption">Track performance and optimize operations</p>
        </div>
        <div className="flex space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-surface"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Deliveries"
          value={completedJobs.length}
          subtitle="This week"
          icon={Truck}
          trend="+12%"
        />
        <MetricCard
          title="Completion Rate"
          value={`${completionRate.toFixed(1)}%`}
          subtitle="Success rate"
          icon={TrendingUp}
          trend="+5%"
        />
        <MetricCard
          title="Avg. Time/Stop"
          value={formatDuration(mockAnalytics.averageTimePerStop)}
          subtitle="Per delivery"
          icon={Clock}
          trend="-8%"
        />
        <MetricCard
          title="Total Distance"
          value={formatDistance(totalDistance * 1000)}
          subtitle="This week"
          icon={MapPin}
          trend="+15%"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DeliveryTrendsChart data={mockAnalytics.dailyStats} />
        <PerformanceChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EfficiencyChart data={mockAnalytics.dailyStats} />
        
        {/* Additional Stats */}
        <Card elevated>
          <CardHeader>
            <h3 className="text-headline">Performance Summary</h3>
            <p className="text-caption">Key metrics overview</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{mockAnalytics.totalDeliveries}</p>
                <p className="text-caption">Total Deliveries</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-accent">{mockAnalytics.onTimeDeliveryRate}%</p>
                <p className="text-caption">On-Time Rate</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-caption">Fuel Efficiency</span>
                <span className="font-semibold">{mockAnalytics.fuelEfficiency} L/100km</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-caption">Total Distance</span>
                <span className="font-semibold">{formatDistance(mockAnalytics.totalDistance * 1000)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-caption">Active Days</span>
                <span className="font-semibold">{mockAnalytics.dailyStats.length} days</span>
              </div>
            </div>

            <Button className="w-full" variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              View Detailed Report
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}