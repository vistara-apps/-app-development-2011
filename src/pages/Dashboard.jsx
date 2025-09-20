import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'
import Layout from '../components/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { 
  MapPin, 
  Clock, 
  CheckCircle, 
  TrendingUp,
  Truck,
  Package,
  Route,
  BarChart3
} from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()
  const { jobs, analytics } = useData()

  const todayJobs = jobs.filter(job => 
    user.role === 'driver' ? job.assignedDriverId === user.userId : true
  )

  const quickStats = [
    {
      title: 'Total Deliveries',
      value: analytics.totalDeliveries,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Completed Today',
      value: analytics.completedDeliveries,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Avg. Time/Stop',
      value: `${analytics.averageTimePerStop}m`,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'On-Time Rate',
      value: `${analytics.onTimePercentage}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'inProgress':
        return 'bg-blue-100 text-blue-800'
      case 'assigned':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed'
      case 'inProgress':
        return 'In Progress'
      case 'assigned':
        return 'Assigned'
      default:
        return 'Unknown'
    }
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-textPrimary">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-textSecondary mt-1">
              {user?.role === 'driver' 
                ? 'Here\'s your delivery overview for today'
                : 'Monitor your fleet\'s performance and manage operations'
              }
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button variant="gradient">
              <MapPin className="h-4 w-4 mr-2" />
              {user?.role === 'driver' ? 'View Routes' : 'Manage Fleet'}
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} variant="elevated" className="p-6">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-textSecondary">{stat.title}</p>
                    <p className="text-2xl font-bold text-textPrimary">{stat.value}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Jobs */}
          <div className="lg:col-span-2">
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-textPrimary">
                  {user?.role === 'driver' ? 'Your Jobs Today' : 'Active Jobs'}
                </h2>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </div>
              
              <div className="space-y-4">
                {todayJobs.length > 0 ? (
                  todayJobs.map((job) => (
                    <div key={job.jobId} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                              {getStatusText(job.status)}
                            </span>
                            <span className="text-sm text-textSecondary">#{job.jobId}</span>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center text-sm">
                              <Truck className="h-4 w-4 text-textSecondary mr-2" />
                              <span className="text-textSecondary">Pickup:</span>
                              <span className="ml-2 text-textPrimary">{job.pickupAddress}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <MapPin className="h-4 w-4 text-textSecondary mr-2" />
                              <span className="text-textSecondary">Delivery:</span>
                              <span className="ml-2 text-textPrimary">{job.deliveryAddress}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <Clock className="h-4 w-4 text-textSecondary mr-2" />
                              <span className="text-textSecondary">Window:</span>
                              <span className="ml-2 text-textPrimary">
                                {job.deliveryWindowStart} - {job.deliveryWindowEnd}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="ml-4">
                          <Button variant="outline" size="sm">
                            {job.status === 'assigned' ? 'Start' : 'View'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-textSecondary">No jobs assigned for today</p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Route className="h-4 w-4 mr-3" />
                  Optimize Routes
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Package className="h-4 w-4 mr-3" />
                  {user?.role === 'driver' ? 'Report Issue' : 'Add New Job'}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="h-4 w-4 mr-3" />
                  View Analytics
                </Button>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card>
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-textSecondary">Delivery completed</span>
                  <span className="ml-auto text-textSecondary">2 min ago</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-textSecondary">Route optimized</span>
                  <span className="ml-auto text-textSecondary">15 min ago</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                  <span className="text-textSecondary">Job assigned</span>
                  <span className="ml-auto text-textSecondary">1 hour ago</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Dashboard