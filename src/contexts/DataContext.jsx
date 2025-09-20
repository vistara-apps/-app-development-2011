import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const { user } = useAuth()
  const [jobs, setJobs] = useState([])
  const [routes, setRoutes] = useState([])
  const [analytics, setAnalytics] = useState({
    totalDeliveries: 0,
    completedDeliveries: 0,
    averageTimePerStop: 0,
    onTimePercentage: 0,
    totalDistance: 0
  })

  useEffect(() => {
    if (user) {
      // Initialize with sample data
      const sampleJobs = [
        {
          jobId: '1',
          pickupAddress: '123 Main St, City, State',
          deliveryAddress: '456 Oak Ave, City, State',
          deliveryWindowStart: '09:00',
          deliveryWindowEnd: '12:00',
          status: 'assigned',
          assignedDriverId: user.role === 'driver' ? user.userId : null
        },
        {
          jobId: '2',
          pickupAddress: '789 Pine St, City, State',
          deliveryAddress: '321 Elm St, City, State',
          deliveryWindowStart: '13:00',
          deliveryWindowEnd: '16:00',
          status: 'inProgress',
          assignedDriverId: user.role === 'driver' ? user.userId : null
        }
      ]
      
      setJobs(sampleJobs)
      setAnalytics({
        totalDeliveries: 25,
        completedDeliveries: 23,
        averageTimePerStop: 12,
        onTimePercentage: 92,
        totalDistance: 347
      })
    }
  }, [user])

  const addJob = (job) => {
    const newJob = {
      ...job,
      jobId: Date.now().toString(),
      status: 'assigned'
    }
    setJobs(prev => [...prev, newJob])
  }

  const updateJobStatus = (jobId, status) => {
    setJobs(prev => prev.map(job => 
      job.jobId === jobId ? { ...job, status } : job
    ))
  }

  const deleteJob = (jobId) => {
    setJobs(prev => prev.filter(job => job.jobId !== jobId))
  }

  const optimizeRoute = (jobIds) => {
    // Simulate route optimization
    const optimizedRoute = {
      routeId: Date.now().toString(),
      userId: user?.userId,
      jobIds,
      optimisedOrder: [...jobIds].reverse(), // Simple optimization simulation
      startTime: new Date().toISOString(),
      distance: Math.floor(Math.random() * 50) + 10
    }
    
    setRoutes(prev => [...prev, optimizedRoute])
    return optimizedRoute
  }

  const value = {
    jobs,
    routes,
    analytics,
    addJob,
    updateJobStatus,
    deleteJob,
    optimizeRoute
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}