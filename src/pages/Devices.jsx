
import {
  Zap,
  Power,
  PowerOff,
  WifiOff,
} from 'lucide-react'

import { devices, deviceStatistics } from '../data/devicesData'

// UI styles for device statistics
const statisticStyles = {
  'Total Devices': {
    icon: Zap,
    color: '#6842B8',
    hover: 'hover:!bg-[#6842B8]',
    shadow: 'rgba(104,66,184,0.20)',
  },
  'Active Devices': {
    icon: Power,
    color: '#299968',
    hover: 'hover:!bg-[#299968]',
    shadow: 'rgba(41,153,104,0.20)',
  },
  'Inactive Devices': {
    icon: PowerOff,
    color: '#C18A16',
    hover: 'hover:!bg-[#C18A16]',
    shadow: 'rgba(193,138,22,0.20)',
  },
  'Disconnected Devices': {
    icon: WifiOff,
    color: '#D65B5B',
    hover: 'hover:!bg-[#D65B5B]',
    shadow: 'rgba(214,91,91,0.20)',
  },
}

function Devices() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-bold tracking-[2px] text-[#A58ADE]">
          ENERGY MANAGEMENT
        </p>

        <h1 className="text-3xl font-extrabold text-[#29263D]">
          Devices
        </h1>

        <p className="mt-2 text-sm text-[#9891A7]">
          Monitor and manage all connected electrical devices.
        </p>
      </div>

      {/* Device Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {deviceStatistics.map((stat) => {
          const style = statisticStyles[stat.title]
          const Icon = style.icon

          return (
            <div
              key={stat.title}
              style={{
                '--card-color': style.color,
                '--card-shadow': style.shadow,
              }}
              className={`group rounded-3xl bg-white p-5 shadow-[0_6px_20px_var(--card-shadow)] transition-all duration-500 hover:-translate-y-2 ${style.hover} hover:shadow-[0_15px_30px_var(--card-shadow)]`}
            >
              <Icon
                className="mb-4 transition-colors duration-500 group-hover:text-white!"
                style={{ color: style.color }}
                size={25}
              />

              <h2
                className="text-2xl font-extrabold transition-colors duration-500 group-hover:text-white!"
                style={{ color: style.color }}
              >
                {stat.value}
              </h2>

              <p className="mt-1 text-sm text-[#9891A7] transition-colors duration-500 group-hover:text-white/85!">
                {stat.title}
              </p>
            </div>
          )
        })}
      </div>

      {/* Devices Table */}
      <div className="mt-10 overflow-hidden rounded-3xl border border-white bg-white shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="text-lg font-bold text-[#29263D]">
              All Devices
            </h2>

            <p className="mt-1 text-sm text-[#9891A7]">
              Monitor electricity consumption for each device
            </p>
          </div>

          <span className="rounded-xl bg-[#F1EAFE] px-4 py-2 text-sm font-semibold text-[#6842B8]">
            {devices.length} Devices
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-162.5 border-separate border-spacing-0 text-left">
            <thead className="bg-[#FAF8FF]">
              <tr className="text-xs font-bold text-[#9891A7]">
                <th className="px-6 py-4">DEVICE NAME</th>
                <th className="px-6 py-4">LOCATION</th>
                <th className="px-6 py-4">POWER</th>
                <th className="px-6 py-4">STATUS</th>
              </tr>
            </thead>

            <tbody>
              {devices.map((device) => {
                const isActive = device.status === 'ON'
                const isInactive = device.status === 'OFF'

                const badgeStyle = isActive
                  ? 'bg-[#E5F6EC] text-[#299968]'
                  : isInactive
                    ? 'bg-[#FFF4D6] text-[#A87912]'
                    : 'bg-[#FCE9E9] text-[#D65B5B]'

                return (
                  <tr
                    key={device.name}
                    className="group transition-all duration-300 hover:bg-[#FAF9FC] hover:shadow-[inset_0_0_0_1px_rgba(104,66,184,0.06),0_4px_12px_rgba(76,49,130,0.07)]"
                  >
                    <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm font-bold text-[#29263D] transition-colors duration-300 group-hover:text-[#6842B8]">
                      {device.name}
                    </td>

                    <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm text-[#9891A7]">
                      {device.location}
                    </td>

                    <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm font-bold text-[#6842B8]">
                      {device.power}
                    </td>

                    <td className="border-t border-[#F0EDF5] px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${badgeStyle}`}
                      >
                        {device.status}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <p className="px-6 py-4 text-xs text-[#AAA3B9]">
          Showing sample device data
        </p>
      </div>
    </div>
  )
}

export default Devices
