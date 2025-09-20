import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import Layout from '../components/Layout'
import Card from '../components/ui/Card'
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  MapPin,
  Truck,
  DollarSign,
  BarChart3,
  Calendar,
  Filter
} from 'lucide-react'

const Analytics = () => {
  const { user } = useAuth()
  const { analytics, jobs } = useData()
  const [timeRange, setTimeRange] = useState('week')

  const performanceMetrics = [
    {
      title: 'Total Deliveries',
      value: analytics.totalDeliveries,
      change: '+12%',
      trend: 'up',
      icon: Truck,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'On-Time Delivery',
      value: `${analytics.onTimePercentage}%`,
      change: '+3%',
      trend: 'up',
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Avg. Time per Stop',
      value: `${analytics.averageTimePerStop}m`,
      change: '-5%',
      trend: 'down',
      icon: BarChart3,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Total Distance',
      value: `${analytics.totalDistance} mi`,
      change: '+8%',
      trend: 'up',
      icon: MapPin,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Fuel Efficiency',
      value: '23.5 mpg',
      change: '+2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      title: 'Customer Rating',
      value: '4.8/5',
      change: '+0.2',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50'
    }
  ]

  const weeklyData = [
    { day: 'Mon', deliveries: 12, onTime: 92 },
    { day: 'Tue', deliveries: 15, onTime: 88 },
    { day: 'Wed', deliveries: 18, onTime: 95 },
    { day: 'Thu', deliveries: 14, onTime: 91 },
    { day: 'Fri', deliveries: 22, onTime: 89 },
    { day: 'Sat', deliveries: 16, onTime: 94 },
    { day: 'Sun', deliveries: 8, onTime: 96 }
  ]

  const topRoutes = [
    { route: 'Downtown Circuit', deliveries: 45, avgTime: '2.3h', efficiency: '94%' },
    { route: 'Suburban Loop', deliveries: 32, avgTime: '3.1h', efficiency: '87%' },
    { route: 'Industrial Zone', deliveries: 28, avgTime: '2.8h', efficiency: '91%' },
    { route: 'Residential North', deliveries: 24, avgTime: '2.5h', efficiency: '89%' },
    { route: 'Commercial District', deliveries: 19, avgTime: '2.0h', efficiency: '96%' }
  ]

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-textPrimary">Analytics Dashboard</h1>
            <p className="text-textSecondary mt-1">
              Track performance metrics and optimize your delivery operations
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="day">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
              </select>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {performanceMetrics.map((metric, index) => {
            const Icon = metric.icon
            const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown
            const trendColor = metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
            
            return (
              <Card key={index} variant="elevated" className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  <div className={`flex items-center space-x-1 ${trendColor}`}>
                    <TrendIcon className="h-4 w-4" />
                    <span className="text-sm font-medium">{metric.change}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-textSecondary mb-1">{metric.title}</p>
                  <p className="text-2xl font-bold text-textPrimary">{metric.value}</p>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Performance Chart */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-textPrimary">Weekly Performance</h2>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-textSecondary">Deliveries</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-textSecondary">On-Time %</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              {weeklyData.map((day, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 text-sm font-medium text-textSecondary">{day.day}</div>
                  <div className="flex-1 flex items-center space-x-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-textSecondary">Deliveries</span>
                        <span className="text-sm font-medium">{day.deliveries}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(day.deliveries / 25) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-textSecondary">On-Time</span>
                        <span className="text-sm font-medium">{day.onTime}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${day.onTime}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Top Routes */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-textPrimary">Top Performing Routes</h2>
              <button className="text-sm text-primary hover:underline">View All</button>
            </div>
            
            <div className="space-y-4">
              {topRoutes.map((route, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-medium text-textPrimary">{route.route}</h3>
                        <p className="text-sm text-textSecondary">{route.deliveries} deliveries</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-textPrimary">{route.efficiency}</div>
                    <div className="text-xs text-textSecondary">{route.avgTime} avg</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Additional Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Delivery Status Breakdown */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Delivery Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-textSecondary">Completed</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  <span className="text-sm font-medium w-8">92%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-textSecondary">In Progress</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '6%' }}></div>
                  </div>
                  <span className="text-sm font-medium w-8">6%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-textSecondary">Failed</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '2%' }}></div>
                  </div>
                  <span className="text-sm font-medium w-8">2%</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Cost Analysis */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Cost Analysis</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-textSecondary">Fuel Costs</span>
                  <span className="font-medium">$847</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-textSecondary">Maintenance</span>
                  <span className="font-medium">$312</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '24%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-textSecondary">Other</span>
                  <span className="font-medium">$143</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: '11%' }}></div>
                </div>
              </div>
              <div className="pt-2 border-t">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-textPrimary">Total</span>
                  <span className="font-bold text-textPrimary">$1,302</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Performance Insights */}
          <Card>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Key Insights</h3>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Great Performance</span>
                </div>
                <p className="text-xs text-green-700">On-time delivery rate improved by 5% this week</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <BarChart3 className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Optimization Tip</span>
                </div>
                <p className="text-xs text-blue-700">Consider grouping downtown deliveries to save 15% time</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <Clock className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">Time Savings</span>
                </div>
                <p className="text-xs text-yellow-700">Route optimization saved 2.3 hours this week</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}

export default Analytics