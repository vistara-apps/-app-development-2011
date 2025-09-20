import React, { useState } from "react"
import { 
  MapPin, 
  Clock, 
  Truck, 
  Navigation,
  Plus,
  MoreVertical,
  Play,
  Square
} from "lucide-react"
import { Card, CardHeader, CardContent } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { MapComponent } from "../components/MapComponent"
import { useApp } from "../contexts/AppContext"
import { generateId, formatDistance, formatDuration } from "../lib/utils"

function RouteCard({ route, jobs, onOptimize, onStart }) {
  const routeJobs = jobs.filter(job => route.jobIds.includes(job.jobId))
  const completedJobs = routeJobs.filter(job => job.status === "completed")
  const progress = (completedJobs.length / routeJobs.length) * 100

  return (
    <Card elevated>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Route #{route.routeId.slice(-4)}</h3>
            <p className="text-caption">{routeJobs.length} stops</p>
          </div>
          <Button variant="ghost" size="sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-caption">Distance</p>
            <p className="font-semibold">{formatDistance(route.distance * 1000)}</p>
          </div>
          <div>
            <p className="text-caption">Duration</p>
            <p className="font-semibold">{formatDuration(route.estimatedDuration)}</p>
          </div>
          <div>
            <p className="text-caption">Progress</p>
            <p className="font-semibold">{Math.round(progress)}%</p>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-accent h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-2">
          {routeJobs.slice(0, 3).map((job, index) => (
            <div key={job.jobId} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
              <span className="w-6 h-6 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{job.deliveryAddress}</p>
                <p className="text-caption">{job.deliveryWindowStart} - {job.deliveryWindowEnd}</p>
              </div>
              <div className={`w-2 h-2 rounded-full ${
                job.status === "completed" ? "bg-accent" : 
                job.status === "inProgress" ? "bg-primary" : "bg-gray-300"
              }`} />
            </div>
          ))}
          {routeJobs.length > 3 && (
            <p className="text-caption text-center">+{routeJobs.length - 3} more stops</p>
          )}
        </div>

        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={() => onOptimize(route.routeId)} className="flex-1">
            <Navigation className="h-4 w-4 mr-2" />
            Optimize
          </Button>
          <Button size="sm" onClick={() => onStart(route.routeId)} className="flex-1">
            <Play className="h-4 w-4 mr-2" />
            Start
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function CreateRouteForm({ onCreateRoute, availableJobs }) {
  const [selectedJobs, setSelectedJobs] = useState([])
  const [routeName, setRouteName] = useState("")

  const handleJobToggle = (jobId) => {
    setSelectedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedJobs.length === 0) return

    const newRoute = {
      routeId: generateId(),
      userId: "user1", // Current user
      jobIds: selectedJobs,
      optimizedOrder: selectedJobs,
      startTime: new Date().toTimeString().slice(0, 5),
      endTime: "",
      distance: Math.random() * 50 + 10, // Mock calculation
      estimatedDuration: selectedJobs.length * 30 + Math.random() * 60
    }

    onCreateRoute(newRoute)
    setSelectedJobs([])
    setRouteName("")
  }

  return (
    <Card elevated>
      <CardHeader>
        <h3 className="text-headline">Create New Route</h3>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Route Name (Optional)"
            value={routeName}
            onChange={(e) => setRouteName(e.target.value)}
            placeholder="Morning deliveries"
          />
          
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Select Jobs ({selectedJobs.length} selected)
            </label>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {availableJobs.map((job) => (
                <div 
                  key={job.jobId}
                  className={`p-3 border rounded-md cursor-pointer transition-colors ${
                    selectedJobs.includes(job.jobId) 
                      ? "border-primary bg-primary/5" 
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => handleJobToggle(job.jobId)}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                      selectedJobs.includes(job.jobId) 
                        ? "border-primary bg-primary" 
                        : "border-gray-300"
                    }`}>
                      {selectedJobs.includes(job.jobId) && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{job.deliveryAddress}</p>
                      <p className="text-caption">{job.deliveryWindowStart} - {job.deliveryWindowEnd}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      job.priority === "high" ? "bg-red-100 text-red-800" :
                      job.priority === "medium" ? "bg-yellow-100 text-yellow-800" :
                      "bg-green-100 text-green-800"
                    }`}>
                      {job.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={selectedJobs.length === 0} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Create Route
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export function Routes() {
  const { state, dispatch } = useApp()
  const { routes, deliveryJobs, currentUser } = state
  const [showCreateForm, setShowCreateForm] = useState(false)

  const userRoutes = routes.filter(route => route.userId === currentUser.userId)
  const availableJobs = deliveryJobs.filter(job => 
    job.assignedDriverId === currentUser.userId && 
    job.status === "assigned" &&
    !routes.some(route => route.jobIds.includes(job.jobId))
  )

  const handleCreateRoute = (newRoute) => {
    dispatch({ type: 'ADD_ROUTE', payload: newRoute })
    setShowCreateForm(false)
  }

  const handleOptimizeRoute = (routeId) => {
    // Mock optimization - in production, call route optimization API
    const route = routes.find(r => r.routeId === routeId)
    if (route) {
      const optimizedRoute = {
        ...route,
        optimizedOrder: [...route.jobIds].reverse(), // Mock optimization
        distance: route.distance * 0.9, // 10% improvement
        estimatedDuration: route.estimatedDuration * 0.85 // 15% improvement
      }
      dispatch({ type: 'UPDATE_ROUTE', payload: optimizedRoute })
    }
  }

  const handleStartRoute = (routeId) => {
    // Mark route jobs as in progress
    const route = routes.find(r => r.routeId === routeId)
    if (route && route.jobIds.length > 0) {
      const firstJobId = route.optimizedOrder[0]
      dispatch({ 
        type: 'UPDATE_JOB', 
        payload: { jobId: firstJobId, status: 'inProgress' }
      })
    }
  }

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-display">Routes</h1>
          <p className="text-caption">Manage and optimize your delivery routes</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="h-4 w-4 mr-2" />
          New Route
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Routes List */}
        <div className="lg:col-span-2 space-y-4">
          {userRoutes.length === 0 ? (
            <Card elevated>
              <CardContent className="text-center py-12">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-headline mb-2">No routes yet</h3>
                <p className="text-caption mb-4">Create your first optimized delivery route</p>
                <Button onClick={() => setShowCreateForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Route
                </Button>
              </CardContent>
            </Card>
          ) : (
            userRoutes.map((route) => (
              <RouteCard
                key={route.routeId}
                route={route}
                jobs={deliveryJobs}
                onOptimize={handleOptimizeRoute}
                onStart={handleStartRoute}
              />
            ))
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {showCreateForm && (
            <CreateRouteForm
              onCreateRoute={handleCreateRoute}
              availableJobs={availableJobs}
            />
          )}

          {/* Route Overview Map */}
          <div>
            <MapComponent
              variant="static"
              routes={userRoutes.flatMap(route => 
                deliveryJobs
                  .filter(job => route.jobIds.includes(job.jobId))
                  .map(job => ({
                    id: job.jobId,
                    address: job.deliveryAddress,
                    status: job.status
                  }))
              )}
            />
          </div>

          {/* Quick Stats */}
          <Card elevated>
            <CardHeader>
              <h3 className="text-headline">Today's Summary</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-caption">Active Routes</span>
                <span className="font-semibold">{userRoutes.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-caption">Total Stops</span>
                <span className="font-semibold">
                  {userRoutes.reduce((sum, route) => sum + route.jobIds.length, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-caption">Est. Distance</span>
                <span className="font-semibold">
                  {formatDistance(userRoutes.reduce((sum, route) => sum + route.distance, 0) * 1000)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-caption">Est. Duration</span>
                <span className="font-semibold">
                  {formatDuration(userRoutes.reduce((sum, route) => sum + route.estimatedDuration, 0))}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}