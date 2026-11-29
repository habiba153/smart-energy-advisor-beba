
import {
  AlertTriangle,
  Activity,
  Clock,
  ArrowUpRight,
} from 'lucide-react'

const alerts = [
  {
    title: 'High Power Consumption',
    description: 'Power usage exceeded the 3000 W threshold.',
    time: '10 minutes ago',
    type: 'warning',
    icon: AlertTriangle,
  },
  {
    title: 'Abnormal Reading',
    description: 'An unusual voltage reading was detected.',
    time: '25 minutes ago',
    type: 'danger',
    icon: Activity,
  },
]

function RecentAlerts() {
  return (
    <div className="rounded-3xl border border-white bg-white p-6 shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#29263D]">
            Recent Alerts
          </h2>
          <p className="mt-1 text-sm text-[#9891A7]">
            Latest energy system notifications
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4D6] text-[#C18A16]">
          <AlertTriangle size={20} />
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const Icon = alert.icon
          const isWarning = alert.type === 'warning'

          return (
            <div
              key={alert.title}
              className="group flex gap-3 rounded-2xl border border-[#F0EDF5] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(76,49,130,0.08)]"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${
                  isWarning
                    ? 'bg-[#FFF4D6] text-[#C18A16]'
                    : 'bg-[#FCE9E9] text-[#D65B5B]'
                }`}
              >
                <Icon size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-[#29263D]">
                  {alert.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#9891A7]">
                  {alert.description}
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#AAA3B9]">
                  <Clock size={13} />
                  {alert.time}
                </div>
              </div>

              <span
                className={`h-fit rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  isWarning
                    ? 'bg-[#FFF4D6] text-[#A87912]'
                    : 'bg-[#FCE9E9] text-[#C34D4D]'
                }`}
              >
                {isWarning ? 'Warning' : 'Critical'}
              </span>
            </div>
          )
        })}
      </div>

      <p className="mt-4 text-center text-xs text-[#AAA3B9]">
        Showing sample alert data
      </p>
    </div>
  )
}

export default RecentAlerts
