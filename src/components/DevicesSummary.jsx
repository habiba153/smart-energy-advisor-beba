
import { AirVent, Lightbulb, Monitor, Zap, ArrowUpRight } from 'lucide-react'

const devices = [
  {
    name: 'Air Conditioner',
    location: 'Lecture Hall 1',
    power: '1,500 W',
    status: 'ON',
    icon: AirVent,
    highest: true,
  },
  {
    name: 'Lighting System',
    location: 'Main Corridor',
    power: '350 W',
    status: 'ON',
    icon: Lightbulb,
    highest: false,
  },
  {
    name: 'Desktop Computer',
    location: 'Computer Lab',
    power: '250 W',
    status: 'ON',
    icon: Monitor,
    highest: false,
  },
]

function DevicesSummary() {
  return (
    <div className="rounded-3xl border border-white bg-white p-6 shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#29263D]">
            Devices Overview
          </h2>
          <p className="mt-1 text-sm text-[#9891A7]">
            Quick look at your active devices
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#F1EAFE] px-3 py-2 text-sm font-semibold text-[#6842B8]">
          <Zap size={16} />
          3 Active
        </div>
      </div>

      <div className="space-y-3">
        {devices.map((device) => {
          const Icon = device.icon

          return (
            <div
              key={device.name}
              className="group flex items-center justify-between rounded-2xl border border-[#F0EDF5] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9C9F5] hover:bg-[#FAF8FF] hover:shadow-[0_8px_20px_rgba(104,66,184,0.08)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EAFE] text-[#8055C7] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#8055C7] group-hover:text-white">
                  <Icon size={21} />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-[#29263D]">
                      {device.name}
                    </h3>

                    {device.highest && (
                      <span className="rounded-full bg-[#ff8971] px-2 py-1 text-[10px] font-bold text-[#b32020]">
                        Highest Usage
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-[#9891A7]">
                    {device.location}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm font-extrabold text-[#6842B8]">
                  {device.power}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#299968]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#299968]" />
                  {device.status}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-4 text-center text-xs text-[#AAA3B9]">
        Showing sample device data
      </p>
    </div>
  )
}

export default DevicesSummary
