import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import Layout from '../components/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { 
  MapPin, 
  Route, 
  Clock, 
  Fuel,
  CheckCircle,
  AlertCircle,
  Navigation
} from 'lucide-react'

const RouteOptimizer = () => {
  const { user } = useAuth()
  const { jobs, optimizeRoute } = useData()
  const [selectedJobs, setSelectedJobs] = useState([])
  const [optimizedRoute, setOptimizedRoute] = useState(null)
  const [isOptimizing, setIsOptimizing] = useState(false)

  const availableJobs = jobs.filter(job => 
    job.status === 'assigned' && 
    (user.role === 'dispatcher' || job.assignedDriverId === user.userId)
  )

  const handleJobSelect = (jobId) => {
    setSelectedJobs(prev => {
      if (prev.includes(jobId)) {
        return prev.filter(id => id !== jobId)
      } else {
        return [...prev, jobId]
      }
    })
  }

  const handleOptimizeRoute = async () => {
    if (selectedJobs.length === 0) return
    
    setIsOptimizing(true)
    // Simulate optimization delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const route = optimizeRoute(selectedJobs)
    setOptimizedRoute(route)
    setIsOptimizing(false)
  }

  const getJobById = (jobId) => jobs.find(job => job.jobId === jobId)

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-textPrimary">Route Optimizer</h1>
            <p className="text-textSecondary mt-1">
              Select jobs and optimize your delivery route for maximum efficiency
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Button
              variant="gradient"
              onClick={handleOptimizeRoute}
              disabled={selectedJobs.length === 0 || isOptimizing}
              className="w-full sm:w-auto"
            >
              <Route className="h-4 w-4 mr-2" />
              {isOptimizing ? 'Optimizing...' : 'Optimize Route'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Job Selection */}
          <div className="lg:col-span-2">
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-textPrimary">
                  Available Jobs ({availableJobs.length})
                </h2>
                <div className="text-sm text-textSecondary">
                  {selectedJobs.length} selected
                </div>
              </div>

              <div className="space-y-4">
                {availableJobs.length > 0 ? (
                  availableJobs.map((job) => (
                    <div
                      key={job.jobId}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        selectedJobs.includes(job.jobId)
                          ? 'border-primary bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleJobSelect(job.jobId)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                              selectedJobs.includes(job.jobId)
                                ? 'border-primary bg-primary'
                                : 'border-gray-300'
                            }`}>
                              {selectedJobs.includes(job.jobId) && (
                                <CheckCircle className="h-3 w-3 text-white" />
                              )}
                            </div>
                            <span className="font-medium text-textPrimary">Job #{job.jobId}</span>
                          </div>
                          
                          <div className="space-y-1 ml-6">
                            <div className="flex items-center text-sm">
                              <MapPin className="h-4 w-4 text-green-600 mr-2" />
                              <span className="text-textSecondary">Pickup:</span>
                              <span className="ml-2 text-textPrimary">{job.pickupAddress}</span>
                            </div>
                            <div className="flex items-center text-sm">
                              <MapPin className="h-4 w-4 text-red-600 mr-2" />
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
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-textSecondary">No available jobs for route optimization</p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Route Preview & Stats */}
          <div className="space-y-6">
            {/* Route Stats */}
            <Card>
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Route Statistics</h3>
              {optimizedRoute ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-textSecondary">Total Stops</span>
                    <span className="font-medium">{selectedJobs.length}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-textSecondary">Distance</span>
                    <span className="font-medium">{optimizedRoute.distance} miles</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-textSecondary">Est. Time</span>
                    <span className="font-medium">{Math.floor(optimizedRoute.distance * 2.5)} min</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-textSecondary">Fuel Saved</span>
                    <span className="font-medium text-green-600">~23%</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <Route className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-textSecondary">Select jobs to see route statistics</p>
                </div>
              )}
            </Card>

            {/* Optimized Route Order */}
            {optimizedRoute && (
              <Card>
                <h3 className="text-lg font-semibold text-textPrimary mb-4">Optimized Route Order</h3>
                <div className="space-y-3">
                  {optimizedRoute.optimisedOrder.map((jobId, index) => {
                    const job = getJobById(jobId)
                    if (!job) return null
                    
                    return (
                      <div key={jobId} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-textPrimary">
                            Job #{job.jobId}
                          </div>
                          <div className="text-xs text-textSecondary">
                            {job.deliveryWindowStart} - {job.deliveryWindowEnd}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
                
                <div className="mt-6">
                  <Button variant="gradient" className="w-full">
                    <Navigation className="h-4 w-4 mr-2" />
                    Start Navigation
                  </Button>
                </div>
              </Card>
            )}

            {/* Optimization Tips */}
            <Card>
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Optimization Tips</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p className="text-sm text-textSecondary">Group nearby deliveries together</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p className="text-sm text-textSecondary">Consider delivery time windows</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                  <p className="text-sm text-textSecondary">Account for traffic patterns</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <p className="text-sm text-textSecondary">Minimize backtracking routes</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default RouteOptimizer