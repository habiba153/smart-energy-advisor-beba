
import { useState } from 'react'
import {
  Zap,
  Coins,
  Bell,
  Activity,
  Clock,
  Save,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react'

function Settings() {
  const [threshold, setThreshold] = useState(3000)
  const [price, setPrice] = useState(4)
  const [alerts, setAlerts] = useState({
    highConsumption: true,
    abnormalReading: true,
    continuousRunning: false,
    connectionIssues: true,
  })
  const [saved, setSaved] = useState(false)

  const toggleAlert = (key) => {
    setAlerts((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
  }

  const handleReset = () => {
    setThreshold(3000)
    setPrice(4)
    setAlerts({
      highConsumption: true,
      abnormalReading: true,
      continuousRunning: false,
      connectionIssues: true,
    })
    setSaved(false)
  }

  const alertOptions = [
    {
      key: 'highConsumption',
      title: 'High Power Consumption',
      description: 'Notify when consumption exceeds the set threshold.',
    },
    {
      key: 'abnormalReading',
      title: 'Abnormal Readings',
      description: 'Notify when voltage, current, or power readings are unusual.',
    },
    {
      key: 'continuousRunning',
      title: 'Continuous Device Operation',
      description: 'Notify when a device runs for an unusually long time.',
    },
    {
      key: 'connectionIssues',
      title: 'Connection Issues',
      description: 'Notify when a device loses its connection.',
    },
  ]

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold tracking-[2px] text-[#A58ADE]">
          SYSTEM PREFERENCES
        </p>

        <h1 className="text-3xl font-extrabold text-[#29263D]">
          Settings
        </h1>

        <p className="mt-2 text-sm text-[#9891A7]">
          Customize your energy monitoring system.
        </p>
      </div>

      {/* Energy Configuration */}
      <section className="mb-7 rounded-[24px] border border-white bg-white p-6 shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1EAFE] text-[#6842B8]">
            <Zap size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#29263D]">
              Energy Configuration
            </h2>
            <p className="text-sm text-[#9891A7]">
              Set your electricity monitoring limits.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Consumption Threshold */}
          <div className="rounded-2xl bg-[#FAF8FF] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex items-center gap-2 text-[#6842B8]">
              <Activity size={19} />
              <h3 className="text-sm font-bold">
                Consumption Threshold
              </h3>
            </div>

            <label className="mb-2 block text-xs text-[#9891A7]">
              Maximum allowed power consumption
            </label>

            <div className="flex items-center gap-3">
              <input
                type="number"
                min="0"
                value={threshold}
                onChange={(e) => {
                  setThreshold(e.target.value)
                  setSaved(false)
                }}
                className="w-full rounded-xl border border-[#E9E2F5] bg-white px-4 py-3 text-lg font-bold text-[#29263D] outline-none transition focus:border-[#A58ADE] focus:ring-2 focus:ring-[#A58ADE]/20"
              />

              <span className="font-bold text-[#9891A7]">W</span>
            </div>

            <p className="mt-3 text-xs text-[#AAA3B9]">
              An alert will be triggered when power exceeds this value.
            </p>
          </div>

          {/* Electricity Price */}
          <div className="rounded-2xl bg-[#FFFBF0] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex items-center gap-2 text-[#C18A16]">
              <Coins size={19} />
              <h3 className="text-sm font-bold">
                Electricity Price
              </h3>
            </div>

            <label className="mb-2 block text-xs text-[#9891A7]">
              Price per kilowatt-hour
            </label>

            <div className="flex items-center gap-3">
              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value)
                  setSaved(false)
                }}
                className="w-full rounded-xl border border-[#F2E8C9] bg-white px-4 py-3 text-lg font-bold text-[#29263D] outline-none transition focus:border-[#E5BD55] focus:ring-2 focus:ring-[#E5BD55]/20"
              />

              <span className="whitespace-nowrap font-bold text-[#9891A7]">
                EGP / kWh
              </span>
            </div>

            <p className="mt-3 text-xs text-[#AAA3B9]">
              Used to calculate the estimated electricity cost.
            </p>
          </div>
        </div>
      </section>

      {/* Alert Preferences */}
      <section className="mb-7 rounded-[24px] border border-white bg-white p-6 shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF3DD] text-[#C18A16]">
            <Bell size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#29263D]">
              Alert Preferences
            </h2>
            <p className="text-sm text-[#9891A7]">
              Choose which notifications you want to receive.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {alertOptions.map((option) => (
            <div
              key={option.key}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#F0EDF5] p-4 transition-all duration-300 hover:border-[#DCCDF4] hover:bg-[#FCFAFF]"
            >
              <div>
                <h3 className="text-sm font-bold text-[#29263D]">
                  {option.title}
                </h3>

                <p className="mt-1 text-xs text-[#9891A7]">
                  {option.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleAlert(option.key)}
                aria-label={`Toggle ${option.title}`}
                aria-pressed={alerts[option.key]}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${
                  alerts[option.key]
                    ? 'bg-[#6842B8]'
                    : 'bg-[#D9D5E1]'
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${
                    alerts[option.key]
                      ? 'left-6'
                      : 'left-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* System Information */}
      <section className="mb-7 rounded-[24px] border border-white bg-white p-6 shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F7EF] text-[#299968]">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#29263D]">
              System Information
            </h2>
            <p className="text-sm text-[#9891A7]">
              Current monitoring system status.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-2xl bg-[#F8FAF9] p-4">
            <div>
              <p className="text-xs text-[#9891A7]">Connection Status</p>
              <p className="mt-1 text-sm font-bold text-[#299968]">
                Connected
              </p>
            </div>
            <span className="h-3 w-3 rounded-full bg-[#299968] shadow-[0_0_10px_rgba(41,153,104,0.4)]" />
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-[#FAF8FF] p-4">
            <div>
              <p className="text-xs text-[#9891A7]">Last Reading</p>
              <p className="mt-1 text-sm font-bold text-[#6842B8]">
                Today, 11:05 AM
              </p>
            </div>
            <Clock size={21} className="text-[#A58ADE]" />
          </div>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 rounded-xl border border-[#E9E2F5] bg-white px-5 py-3 text-sm font-bold text-[#9891A7] transition-all duration-300 hover:border-[#6842B8] hover:text-[#6842B8]"
        >
          <RotateCcw size={17} />
          Reset Defaults
        </button>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-[#6842B8] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(104,66,184,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#57349F] hover:shadow-[0_10px_22px_rgba(104,66,184,0.3)]"
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      {saved && (
        <p className="mt-4 text-right text-sm font-semibold text-[#299968]">
          Settings saved successfully!
        </p>
      )}
    </div>
  )
}

export default Settings
