import React, { createContext, useContext, useReducer } from 'react'
import { mockUsers, mockDeliveryJobs, mockRoutes, mockVehicles } from '../data/mockData'

const AppContext = createContext()

const initialState = {
  currentUser: mockUsers[0], // Default to first driver
  users: mockUsers,
  deliveryJobs: mockDeliveryJobs,
  routes: mockRoutes,
  vehicles: mockVehicles,
  sidebarCollapsed: false
}

function appReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed }
    
    case 'ADD_JOB':
      return {
        ...state,
        deliveryJobs: [...state.deliveryJobs, action.payload]
      }
    
    case 'UPDATE_JOB':
      return {
        ...state,
        deliveryJobs: state.deliveryJobs.map(job =>
          job.jobId === action.payload.jobId ? { ...job, ...action.payload } : job
        )
      }
    
    case 'DELETE_JOB':
      return {
        ...state,
        deliveryJobs: state.deliveryJobs.filter(job => job.jobId !== action.payload)
      }
    
    case 'ADD_ROUTE':
      return {
        ...state,
        routes: [...state.routes, action.payload]
      }
    
    case 'UPDATE_ROUTE':
      return {
        ...state,
        routes: state.routes.map(route =>
          route.routeId === action.payload.routeId ? { ...route, ...action.payload } : route
        )
      }
    
    case 'SET_CURRENT_USER':
      return {
        ...state,
        currentUser: action.payload
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}