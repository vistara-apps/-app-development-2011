import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider, useApp } from './contexts/AppContext'
import { NavSidebar } from './components/NavSidebar'
import { Dashboard } from './pages/Dashboard'
import { Routes as RoutesPage } from './pages/Routes'
import { Jobs } from './pages/Jobs'
import { Analytics } from './pages/Analytics'
import { Settings } from './pages/Settings'

function AppLayout() {
  const { state, dispatch } = useApp()

  const toggleSidebar = () => {
    dispatch({ type: 'TOGGLE_SIDEBAR' })
  }

  return (
    <div className="flex h-screen bg-bg">
      <NavSidebar 
        collapsed={state.sidebarCollapsed} 
        onToggle={toggleSidebar}
      />
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/routes" element={<RoutesPage />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  )
}

export default App