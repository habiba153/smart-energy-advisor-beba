
import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Activity,
  Wifi,
  Clock,
  Zap,
} from 'lucide-react'

import {
  statistics,
  alerts,
  flaggedReadings,
} from '../data/alertsData'

// UI styles for statistics cards
const statStyles = {
  'Total Alerts': {
    icon: AlertTriangle,
    color: '#6842B8',
    bg: '#F1EAFE',
    hover: 'hover:!bg-[#6842B8]',
  },
  'Critical Alerts': {
    icon: AlertCircle,
    color: '#D65B5B',
    bg: '#FCE9E9',
    hover: 'hover:!bg-[#D65B5B]',
  },
  Warnings: {
    icon: Zap,
    color: '#C18A16',
    bg: '#FFF4D6',
    hover: 'hover:!bg-[#C18A16]',
  },
  Resolved: {
    icon: CheckCircle2,
    color: '#299968',
    bg: '#E5F6EC',
    hover: 'hover:!bg-[#299968]',
  },
}

// UI styles for alert types and icons
const alertStyles = {
  'High Power Consumption': {
    icon: Zap,
    color: '#D65B5B',
    bg: '#FCE9E9',
  },
  'Abnormal Voltage Reading': {
    icon: Activity,
    color: '#C18A16',
    bg: '#FFF4D6',
  },
  'Device Running Continuously': {
    icon: Clock,
    color: '#C18A16',
    bg: '#FFF4D6',
  },
  'Connection Restored': {
    icon: Wifi,
    color: '#299968',
    bg: '#E5F6EC',
  },
}

// UI styles for flagged reading statuses
const readingStyles = {
  Abnormal: {
    color: '#D65B5B',
    bg: '#FCE9E9',
  },
  Exceeded: {
    color: '#C18A16',
    bg: '#FFF4D6',
  },
}

function Alerts() {
  return (
    <div>
      {/* Page Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-bold tracking-[2px] text-[#A58ADE]">
          SYSTEM MONITORING
        </p>

        <h1 className="text-3xl font-extrabold text-[#29263D]">
          Alerts & Notifications
        </h1>

        <p className="mt-2 text-sm text-[#9891A7]">
          Monitor important events and abnormal energy readings.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => {
          const style = statStyles[stat.title]
          const Icon = style.icon

          return (
            <div
              key={stat.title}
              className={`group rounded-[24px] border border-white bg-white p-5 shadow-[0_8px_28px_rgba(76,49,130,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_35px_rgba(76,49,130,0.18)] ${style.hover}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#9891A7] transition-colors duration-500 group-hover:text-white/80">
                    {stat.title}
                  </p>

                  <h2
                    className="mt-3 text-2xl font-extrabold transition-colors duration-500 group-hover:!text-white"
                    style={{ color: style.color }}
                  >
                    {stat.value}
                  </h2>
                </div>

                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-white/20 group-hover:text-white"
                  style={{
                    backgroundColor: style.bg,
                    color: style.color,
                  }}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Active Alerts */}
      <div className="mt-10 rounded-3xl border border-white bg-white p-6 shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#29263D]">
              Recent Alerts
            </h2>

            <p className="mt-1 text-sm text-[#9891A7]">
              Important system notifications and events.
            </p>
          </div>

          <span className="rounded-xl bg-[#F1EAFE] px-4 py-2 text-sm font-semibold text-[#6842B8]">
            {alerts.length} Notifications
          </span>
        </div>

        <div className="space-y-4">
          {alerts.map((alert) => {
            const style = alertStyles[alert.title]
            const Icon = style.icon

            return (
              <div
                key={alert.title}
                className="group flex flex-wrap items-start gap-4 rounded-2xl border border-[#F0EDF5] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#E1D5F5] hover:bg-[#FAF8FF] hover:shadow-[0_8px_20px_rgba(76,49,130,0.08)]"
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-6 group-hover:scale-110"
                  style={{
                    backgroundColor: style.bg,
                    color: style.color,
                  }}
                >
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-[#29263D] transition-colors group-hover:text-[#6842B8]">
                      {alert.title}
                    </h3>

                    <span
                      className="rounded-full px-3 py-1 text-[10px] font-bold"
                      style={{
                        backgroundColor: style.bg,
                        color: style.color,
                      }}
                    >
                      {alert.type}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[#9891A7]">
                    {alert.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#AAA3B9]">
                    <span>{alert.device}</span>

                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      {alert.time}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Flagged Readings */}
      <div className="mt-8 overflow-hidden rounded-[24px] border border-white bg-white shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="text-lg font-bold text-[#29263D]">
              Flagged Readings
            </h2>

            <p className="mt-1 text-sm text-[#9891A7]">
              Abnormal measurements detected by the monitoring system.
            </p>
          </div>

          <span className="rounded-xl bg-[#FCE9E9] px-4 py-2 text-sm font-semibold text-[#D65B5B]">
            {flaggedReadings.length} Flagged
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] border-separate border-spacing-0 text-left">
            <thead className="bg-[#FAF8FF]">
              <tr className="text-xs font-bold text-[#9891A7]">
                <th className="px-6 py-4">PARAMETER</th>
                <th className="px-6 py-4">READING</th>
                <th className="px-6 py-4">EXPECTED VALUE</th>
                <th className="px-6 py-4">DEVICE</th>
                <th className="px-6 py-4">TIME</th>
                <th className="px-6 py-4">STATUS</th>
              </tr>
            </thead>

            <tbody>
              {flaggedReadings.map((reading) => {
                const style = readingStyles[reading.status]

                return (
                  <tr
                    key={`${reading.parameter}-${reading.time}`}
                    className="group transition-all duration-300 hover:bg-[#FAF9FC] hover:shadow-[inset_0_0_0_1px_rgba(104,66,184,0.06),0_4px_12px_rgba(76,49,130,0.07)]"
                  >
                    <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm font-bold text-[#29263D] transition-colors group-hover:text-[#6842B8]">
                      {reading.parameter}
                    </td>

                    <td
                      className="border-t border-[#F0EDF5] px-6 py-5 text-sm font-extrabold"
                      style={{ color: style.color }}
                    >
                      {reading.value}
                    </td>

                    <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm text-[#9891A7]">
                      {reading.expected}
                    </td>

                    <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm text-[#9891A7]">
                      {reading.device}
                    </td>

                    <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm text-[#9891A7]">
                      {reading.time}
                    </td>

                    <td className="border-t border-[#F0EDF5] px-6 py-5">
                      <span
                        className="rounded-full px-3 py-1.5 text-xs font-bold"
                        style={{
                          backgroundColor: style.bg,
                          color: style.color,
                        }}
                      >
                        {reading.status}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <p className="px-6 py-4 text-xs text-[#AAA3B9]">
          Showing sample flagged readings
        </p>
      </div>

      {/* Connection Status */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="group flex items-center gap-4 rounded-[24px] border border-white bg-white p-5 shadow-[0_8px_28px_rgba(76,49,130,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(41,153,104,0.12)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5F6EC] text-[#299968] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
            <Wifi size={24} />
          </div>

          <div>
            <p className="text-sm text-[#9891A7]">
              System Connection
            </p>

            <p className="mt-1 flex items-center gap-2 font-bold text-[#299968]">
              <span className="h-2 w-2 rounded-full bg-[#299968]" />
              Connected
            </p>
          </div>
        </div>

        <div className="group flex items-center gap-4 rounded-[24px] border border-white bg-white p-5 shadow-[0_8px_28px_rgba(76,49,130,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(76,49,130,0.12)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1EAFE] text-[#6842B8] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
            <Clock size={24} />
          </div>

          <div>
            <p className="text-sm text-[#9891A7]">
              Last Reading
            </p>

            <p className="mt-1 font-bold text-[#29263D]">
              Today, 11:05 AM
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Alerts
