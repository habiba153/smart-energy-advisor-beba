
import StatCard from '../components/StatCard'
import EnergyChart from '../components/EnergyChart'
import DevicesSummary from '../components/DevicesSummary'
import RecentAlerts from '../components/RecentAlerts'

import { dashboardStats } from '../data/dashboardData'

function Dashboard() {
  return (
    <div>
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#A58ADE]">
          OVERVIEW
        </p>

        <h1 className="text-2xl font-extrabold text-[#29263D]">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-[#9891A7]">
          Welcome back! Here's what's happening with your energy.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}
      </div>

      <EnergyChart />

      <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DevicesSummary />
        <RecentAlerts />
      </div>
    </div>
  )
}

export default Dashboard
