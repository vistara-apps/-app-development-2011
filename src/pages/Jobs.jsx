import React, { useState } from "react"
import { 
  Plus, 
  Search, 
  Filter,
  Clock,
  MapPin,
  Truck,
  CheckCircle,
  AlertTriangle,
  MoreVertical
} from "lucide-react"
import { Card, CardHeader, CardContent } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Input } from "../components/ui/Input"
import { useApp } from "../contexts/AppContext"
import { generateId } from "../lib/utils"

function JobCard({ job, onUpdate, onDelete, currentUser }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed": return CheckCircle
      case "inProgress": return Clock
      case "assigned": return AlertTriangle
      default: return MapPin
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "text-accent"
      case "inProgress": return "text-primary"
      case "assigned": return "text-orange-500"
      default: return "text-gray-500"
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "low": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const StatusIcon = getStatusIcon(job.status)
  const canUpdate = job.assignedDriverId === currentUser.userId || currentUser.role === "dispatcher"

  const handleStatusUpdate = (newStatus) => {
    onUpdate({ ...job, status: newStatus })
  }

  return (
    <Card elevated className="transition-all hover:shadow-lg">
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <StatusIcon className={`h-5 w-5 mt-1 ${getStatusColor(job.status)}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-sm">Job #{job.jobId.slice(-6)}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(job.priority)}`}>
                  {job.priority}
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center text-sm text-textSecondary">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="truncate">{job.deliveryAddress}</span>
                </div>
                <div className="flex items-center text-sm text-textSecondary">
                  <Clock className="h-4 w-4 mr-2 text-gray-400" />
                  <span>{job.deliveryWindowStart} - {job.deliveryWindowEnd}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className={`text-sm font-medium capitalize ${getStatusColor(job.status)}`}>
              {job.status}
            </span>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-textSecondary">Pickup:</span>
                <p className="font-medium">{job.pickupAddress}</p>
              </div>
              <div>
                <span className="text-textSecondary">Package:</span>
                <p className="font-medium capitalize">{job.packageType}</p>
              </div>
            </div>
            
            {canUpdate && (
              <div className="flex space-x-2">
                {job.status === "assigned" && (
                  <Button 
                    size="sm" 
                    onClick={() => handleStatusUpdate("inProgress")}
                  >
                    Start Job
                  </Button>
                )}
                {job.status === "inProgress" && (
                  <Button 
                    size="sm" 
                    onClick={() => handleStatusUpdate("completed")}
                  >
                    Complete Job
                  </Button>
                )}
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setIsExpanded(false)}
                >
                  Close
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}

function CreateJobForm({ onCreateJob, onCancel }) {
  const [formData, setFormData] = useState({
    pickupAddress: "",
    deliveryAddress: "",
    deliveryWindowStart: "",
    deliveryWindowEnd: "",
    priority: "medium",
    packageType: "standard",
    assignedDriverId: "user1"
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const newJob = {
      jobId: generateId(),
      ...formData,
      status: "assigned",
      estimatedDuration: 30
    }
    onCreateJob(newJob)
    onCancel()
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Card elevated>
      <CardHeader>
        <h3 className="text-headline">Create New Job</h3>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Pickup Address"
              value={formData.pickupAddress}
              onChange={(e) => handleChange("pickupAddress", e.target.value)}
              required
            />
            <Input
              label="Delivery Address"
              value={formData.deliveryAddress}
              onChange={(e) => handleChange("deliveryAddress", e.target.value)}
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Window Start"
              type="time"
              value={formData.deliveryWindowStart}
              onChange={(e) => handleChange("deliveryWindowStart", e.target.value)}
              required
            />
            <Input
              label="Window End"
              type="time"
              value={formData.deliveryWindowEnd}
              onChange={(e) => handleChange("deliveryWindowEnd", e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => handleChange("priority", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-1">
                Package Type
              </label>
              <select
                value={formData.packageType}
                onChange={(e) => handleChange("packageType", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-surface"
              >
                <option value="standard">Standard</option>
                <option value="fragile">Fragile</option>
                <option value="bulk">Bulk</option>
              </select>
            </div>
          </div>

          <div className="flex space-x-3">
            <Button type="submit" className="flex-1">
              Create Job
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export function Jobs() {
  const { state, dispatch } = useApp()
  const { deliveryJobs, currentUser } = state
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  // Filter jobs based on user role
  const userJobs = currentUser.role === "dispatcher" 
    ? deliveryJobs 
    : deliveryJobs.filter(job => job.assignedDriverId === currentUser.userId)

  // Apply search and status filters
  const filteredJobs = userJobs.filter(job => {
    const matchesSearch = job.deliveryAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.pickupAddress.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || job.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleCreateJob = (newJob) => {
    dispatch({ type: 'ADD_JOB', payload: newJob })
    setShowCreateForm(false)
  }

  const handleUpdateJob = (updatedJob) => {
    dispatch({ type: 'UPDATE_JOB', payload: updatedJob })
  }

  const handleDeleteJob = (jobId) => {
    dispatch({ type: 'DELETE_JOB', payload: jobId })
  }

  // Calculate stats
  const completedJobs = userJobs.filter(job => job.status === "completed").length
  const inProgressJobs = userJobs.filter(job => job.status === "inProgress").length
  const assignedJobs = userJobs.filter(job => job.status === "assigned").length

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-display">Jobs</h1>
          <p className="text-caption">Manage delivery assignments and track progress</p>
        </div>
        {currentUser.role === "dispatcher" && (
          <Button onClick={() => setShowCreateForm(!showCreateForm)}>
            <Plus className="h-4 w-4 mr-2" />
            New Job
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-caption">Assigned</p>
              <p className="text-xl font-bold text-orange-500">{assignedJobs}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-caption">In Progress</p>
              <p className="text-xl font-bold text-primary">{inProgressJobs}</p>
            </div>
            <Clock className="h-8 w-8 text-primary" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-caption">Completed</p>
              <p className="text-xl font-bold text-accent">{completedJobs}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-accent" />
          </CardContent>
        </Card>
      </div>

      {showCreateForm && (
        <CreateJobForm 
          onCreateJob={handleCreateJob}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search jobs by address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-surface"
          >
            <option value="all">All Status</option>
            <option value="assigned">Assigned</option>
            <option value="inProgress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Jobs List */}
      <div className="space-y-3">
        {filteredJobs.length === 0 ? (
          <Card elevated>
            <CardContent className="text-center py-12">
              <Truck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-headline mb-2">No jobs found</h3>
              <p className="text-caption mb-4">
                {searchTerm || statusFilter !== "all" 
                  ? "Try adjusting your search filters" 
                  : "No delivery jobs assigned yet"
                }
              </p>
              {currentUser.role === "dispatcher" && (
                <Button onClick={() => setShowCreateForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Job
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          filteredJobs.map((job) => (
            <JobCard
              key={job.jobId}
              job={job}
              onUpdate={handleUpdateJob}
              onDelete={handleDeleteJob}
              currentUser={currentUser}
            />
          ))
        )}
      </div>
    </div>
  )
}