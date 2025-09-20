import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import Layout from '../components/Layout'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Table from '../components/ui/Table'
import { 
  Plus, 
  Search, 
  Filter,
  MapPin,
  Clock,
  User,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2
} from 'lucide-react'

const JobManagement = () => {
  const { user } = useAuth()
  const { jobs, addJob, updateJobStatus, deleteJob } = useData()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [newJob, setNewJob] = useState({
    pickupAddress: '',
    deliveryAddress: '',
    deliveryWindowStart: '',
    deliveryWindowEnd: '',
    assignedDriverId: user?.role === 'driver' ? user.userId : ''
  })

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.pickupAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.deliveryAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.jobId.includes(searchTerm)
    
    const matchesStatus = filterStatus === 'all' || job.status === filterStatus
    
    const matchesUser = user?.role === 'driver' 
      ? job.assignedDriverId === user.userId 
      : true

    return matchesSearch && matchesStatus && matchesUser
  })

  const handleCreateJob = (e) => {
    e.preventDefault()
    addJob(newJob)
    setNewJob({
      pickupAddress: '',
      deliveryAddress: '',
      deliveryWindowStart: '',
      deliveryWindowEnd: '',
      assignedDriverId: user?.role === 'driver' ? user.userId : ''
    })
    setShowCreateForm(false)
  }

  const handleStatusChange = (jobId, newStatus) => {
    updateJobStatus(jobId, newStatus)
  }

  const handleDeleteJob = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      deleteJob(jobId)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'inProgress':
        return 'bg-blue-100 text-blue-800'
      case 'assigned':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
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
      case 'failed':
        return 'Failed'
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
            <h1 className="text-2xl font-bold text-textPrimary">Job Management</h1>
            <p className="text-textSecondary mt-1">
              {user?.role === 'driver' 
                ? 'View and manage your assigned delivery jobs'
                : 'Create, assign, and track delivery jobs across your fleet'
              }
            </p>
          </div>
          {user?.role === 'dispatcher' && (
            <div className="mt-4 sm:mt-0">
              <Button
                variant="gradient"
                onClick={() => setShowCreateForm(true)}
                className="w-full sm:w-auto"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Job
              </Button>
            </div>
          )}
        </div>

        {/* Create Job Form */}
        {showCreateForm && user?.role === 'dispatcher' && (
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-textPrimary">Create New Job</h2>
              <Button
                variant="ghost"
                onClick={() => setShowCreateForm(false)}
                className="p-2"
              >
                ×
              </Button>
            </div>

            <form onSubmit={handleCreateJob} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Pickup Address"
                  value={newJob.pickupAddress}
                  onChange={(e) => setNewJob(prev => ({ ...prev, pickupAddress: e.target.value }))}
                  placeholder="Enter pickup address"
                  required
                />
                <Input
                  label="Delivery Address"
                  value={newJob.deliveryAddress}
                  onChange={(e) => setNewJob(prev => ({ ...prev, deliveryAddress: e.target.value }))}
                  placeholder="Enter delivery address"
                  required
                />
                <Input
                  label="Delivery Window Start"
                  type="time"
                  value={newJob.deliveryWindowStart}
                  onChange={(e) => setNewJob(prev => ({ ...prev, deliveryWindowStart: e.target.value }))}
                  required
                />
                <Input
                  label="Delivery Window End"
                  type="time"
                  value={newJob.deliveryWindowEnd}
                  onChange={(e) => setNewJob(prev => ({ ...prev, deliveryWindowEnd: e.target.value }))}
                  required
                />
              </div>

              <div className="flex justify-end space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="gradient">
                  Create Job
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Filters and Search */}
        <Card>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="assigned">Assigned</option>
                  <option value="inProgress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* Jobs Table */}
        <Card>
          <div className="overflow-x-auto">
            <Table>
              <Table.Header>
                <Table.Row>
                  <Table.Head>Job ID</Table.Head>
                  <Table.Head>Pickup Location</Table.Head>
                  <Table.Head>Delivery Location</Table.Head>
                  <Table.Head>Time Window</Table.Head>
                  <Table.Head>Status</Table.Head>
                  <Table.Head>Actions</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => (
                    <Table.Row key={job.jobId}>
                      <Table.Cell>
                        <div className="font-medium">#{job.jobId}</div>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-green-600" />
                          <span className="text-sm">{job.pickupAddress}</span>
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-red-600" />
                          <span className="text-sm">{job.deliveryAddress}</span>
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">
                            {job.deliveryWindowStart} - {job.deliveryWindowEnd}
                          </span>
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                          {getStatusText(job.status)}
                        </span>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center space-x-2">
                          {user?.role === 'driver' && job.status === 'assigned' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleStatusChange(job.jobId, 'inProgress')}
                            >
                              Start
                            </Button>
                          )}
                          {user?.role === 'driver' && job.status === 'inProgress' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleStatusChange(job.jobId, 'completed')}
                            >
                              Complete
                            </Button>
                          )}
                          {user?.role === 'dispatcher' && (
                            <>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteJob(job.jobId)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </Table.Cell>
                    </Table.Row>
                  ))
                ) : (
                  <Table.Row>
                    <Table.Cell colSpan={6} className="text-center py-8">
                      <div className="text-textSecondary">
                        {jobs.length === 0 ? 'No jobs created yet' : 'No jobs match your filters'}
                      </div>
                    </Table.Cell>
                  </Table.Row>
                )}
              </Table.Body>
            </Table>
          </div>
        </Card>
      </div>
    </Layout>
  )
}

export default JobManagement