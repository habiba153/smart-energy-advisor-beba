
import { useState } from 'react'
import {
  CalendarDays,
  TrendingUp,
  Zap,
  Wallet,
} from 'lucide-react'

import { historyData, records } from '../data/historyData'

// Chart design colors
const barColors = [
  ['#A855F7', '#6D28D9'],
  ['#38BDF8', '#0369A1'],
  ['#4ADE80', '#15803D'],
  ['#FBBF24', '#D97706'],
  ['#FB7185', '#E11D48'],
  ['#2DD4BF', '#0F766E'],
  ['#818CF8', '#4338CA'],
  ['#F97316', '#C2410C'],
  ['#E879F9', '#A21CAF'],
  ['#A3E635', '#4D7C0F'],
  ['#F472B6', '#BE185D'],
  ['#60A5FA', '#1D4ED8'],
]

function History() {
  const [period, setPeriod] = useState('Weekly')

  const currentData = historyData[period]
  const maxValue = Math.max(...currentData.values) * 1.2

  const statistics = [
    {
      title: `${period} Consumption`,
      value: currentData.total,
      unit: 'kWh',
      icon: Zap,
      color: '#6842B8',
      bg: '#F1EAFE',
    },
    {
      title: period === 'Daily' ? 'Average Hourly Usage' : 'Average Daily Usage',
      value: currentData.average,
      unit: 'kWh',
      icon: TrendingUp,
      color: '#299968',
      bg: '#E5F6EC',
    },
    {
      title: `Estimated ${period} Cost`,
      value: currentData.cost,
      unit: 'EGP',
      icon: Wallet,
      color: '#C18A16',
      bg: '#FFF4D6',
    },
  ]

  return (
    <div>
      {/* Page Header */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-bold tracking-[2px] text-[#A58ADE]">
          ENERGY ANALYTICS
        </p>

        <h1 className="text-3xl font-extrabold text-[#29263D]">
          Consumption History
        </h1>

        <p className="mt-2 text-sm text-[#9891A7]">
          Track and compare electricity consumption over time.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {statistics.map((stat) => {
          const Icon = stat.icon

          const hoverColors = {
            '#6842B8': 'hover:!bg-[#6842B8]',
            '#299968': 'hover:!bg-[#299968]',
            '#C18A16': 'hover:!bg-[#C18A16]',
          }

          return (
            <div
              key={stat.title}
              className={`group rounded-[24px] border border-white bg-white p-5 shadow-[0_8px_28px_rgba(76,49,130,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_35px_rgba(76,49,130,0.18)] ${hoverColors[stat.color]}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#9891A7] transition-colors duration-500 group-hover:text-white/80">
                    {stat.title}
                  </p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <h2
                      className="text-2xl font-extrabold transition-colors duration-500 group-hover:!text-white"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </h2>

                    <span className="text-xs text-[#9891A7] transition-colors duration-500 group-hover:text-white/80">
                      {stat.unit}
                    </span>
                  </div>
                </div>

                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-white/20 group-hover:text-white"
                  style={{
                    backgroundColor: stat.bg,
                    color: stat.color,
                  }}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Energy Consumption Chart */}
      <div className="mt-8 rounded-[24px] border border-white bg-white p-6 shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#29263D]">
              Energy Consumption
            </h2>

            <p className="mt-1 text-sm text-[#9891A7]">
              Compare electricity usage across different periods.
            </p>
          </div>

          {/* Period Selector */}
          <div className="flex gap-2 rounded-xl bg-[#F7F4FC] p-1">
            {['Daily', 'Weekly', 'Monthly'].map((item) => (
              <button
                key={item}
                onClick={() => setPeriod(item)}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition-all duration-300 ${
                  period === item
                    ? 'bg-[#6842B8] text-white shadow-md'
                    : 'text-[#9891A7] hover:bg-white hover:text-[#6842B8]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Chart Area */}
        <div className="mt-8 rounded-2xl bg-[#FCFAFF] p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-[#29263D]">
                {period} Usage Overview
              </p>

              <p className="mt-1 text-xs text-[#9891A7]">
                Electricity consumption (kWh)
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 shadow-sm">
              <CalendarDays size={15} className="text-[#6842B8]" />
              <span className="text-xs font-semibold text-[#9891A7]">
                {period} View
              </span>
            </div>
          </div>

          {/* Background Grid */}
          <div className="relative h-64">
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map((line) => (
                <div
                  key={line}
                  className="w-full border-t border-dashed border-[#E5DEEF]"
                />
              ))}
            </div>

            {/* Colored Bars */}
            <div className="relative flex h-full items-end justify-around gap-2 border-b border-[#E5DEEF] px-1 sm:gap-3">
              {currentData.values.map((value, index) => {
                const colors = barColors[index % barColors.length]

                return (
                  <div
                    key={currentData.labels[index]}
                    className="group relative flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                  >
                    {/* Tooltip */}
                    <div
                      className="pointer-events-none absolute z-20 whitespace-nowrap rounded-lg bg-[#29263D] px-3 py-2 text-xs font-bold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:-translate-y-2 group-hover:opacity-100"
                      style={{
                        bottom: `calc(${(value / maxValue) * 75}% + 28px)`,
                      }}
                    >
                      {value} kWh
                    </div>

                    {/* Bar */}
                    <div
                      className="w-full max-w-[48px] rounded-t-xl shadow-[0_5px_15px_rgba(76,49,130,0.15)] transition-all duration-300 group-hover:scale-x-110 group-hover:brightness-110"
                      style={{
                        height: `${(value / maxValue) * 75}%`,
                        minHeight: '8px',
                        background: `linear-gradient(to top, ${colors[1]}, ${colors[0]})`,
                      }}
                    />

                    {/* X Axis Label */}
                    <span className="mt-3 whitespace-nowrap pb-1 text-[10px] font-semibold text-[#9891A7] transition-colors group-hover:text-[#6842B8] sm:text-xs">
                      {currentData.labels[index]}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Chart Footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-gradient-to-r from-[#A855F7] to-[#38BDF8]" />
              <span className="text-xs font-medium text-[#9891A7]">
                Consumption per {period === 'Daily' ? 'time' : period === 'Weekly' ? 'day' : 'month'}
              </span>
            </div>

            <p className="text-xs text-[#AAA3B9]">
              Hover over a bar to see its value
            </p>
          </div>
        </div>
      </div>

      {/* Consumption Records */}
      <div className="mt-8 overflow-hidden rounded-[24px] border border-white bg-white shadow-[0_8px_28px_rgba(76,49,130,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-3 p-6">
          <div>
            <h2 className="text-lg font-bold text-[#29263D]">
              Consumption Records
            </h2>

            <p className="mt-1 text-sm text-[#9891A7]">
              Detailed electricity usage and cost records.
            </p>
          </div>

          <span className="rounded-xl bg-[#F1EAFE] px-4 py-2 text-sm font-semibold text-[#6842B8]">
            {records.length} Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[550px] border-separate border-spacing-0 text-left">
            <thead className="bg-[#FAF8FF]">
              <tr className="text-xs font-bold text-[#9891A7]">
                <th className="px-6 py-4">DATE</th>
                <th className="px-6 py-4">CONSUMPTION</th>
                <th className="px-6 py-4">COST</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => (
                <tr
                  key={record.date}
                  className="group transition-all duration-300 hover:bg-[#FAF9FC] hover:shadow-[inset_0_0_0_1px_rgba(104,66,184,0.06),0_4px_12px_rgba(76,49,130,0.07)]"
                >
                  <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm font-semibold text-[#29263D] transition-colors group-hover:text-[#6842B8]">
                    {record.date}
                  </td>

                  <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm font-bold text-[#6842B8]">
                    {record.consumption}
                  </td>

                  <td className="border-t border-[#F0EDF5] px-6 py-5 text-sm font-semibold text-[#299968]">
                    {record.cost}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="px-6 py-4 text-xs text-[#AAA3B9]">
          Showing sample consumption data
        </p>
      </div>
    </div>
  )
}

export default History
