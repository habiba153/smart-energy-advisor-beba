
import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Devices from './pages/Devices'
import History from './pages/History'
import Alerts from './pages/Alerts'
import Settings from './pages/Settings'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  return (
    <div className="flex min-h-screen bg-[#F8F7FC]">

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="min-w-0 flex-1 py-4 pr-4">
        <Header />

        <div className="px-5 py-8">
          {activePage === 'Dashboard' && <Dashboard />}
          {activePage === 'Devices' && <Devices />}
             {activePage === 'History' && <History />}
               {activePage === 'Alerts' && <Alerts />}
               {activePage === 'Settings' && <Settings />}
        </div>
      </main>

    </div>
  )
}

export default App
