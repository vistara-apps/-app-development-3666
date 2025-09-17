import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import Animals from './pages/Animals'
import AddAnimal from './pages/AddAnimal'
import Volunteers from './pages/Volunteers'
import Adopters from './pages/Adopters'
import Donations from './pages/Donations'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<AppShell />}>
          <Route index element={<Dashboard />} />
          <Route path="animals" element={<Animals />} />
          <Route path="animals/add" element={<AddAnimal />} />
          <Route path="volunteers" element={<Volunteers />} />
          <Route path="adopters" element={<Adopters />} />
          <Route path="donations" element={<Donations />} />
        </Route>
      </Routes>
    </AppProvider>
  )
}

export default App