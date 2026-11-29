
import { useState } from 'react'

const metrics = {
  Power: {
    title: 'Current Power',
    values: [1200, 1800, 1550, 2300, 1950, 2700, 2450],
    unit: 'W',
    color: '#8055C7',
    min: 0,
    max: 3000,
  },

  Current: {
    title: 'Current Draw',
    values: [5.2, 7.1, 6.5, 8.4, 7.3, 9.2, 8.1],
    unit: 'A',
    color: '#299968',
    min: 0,
    max: 10,
  },

  Voltage: {
    title: 'Voltage Level',
    values: [218, 220, 219, 223, 221, 222, 220],
    unit: 'V',
    color: '#D49A24',
    min: 210,
    max: 230,
  },
}

const times = ['08 AM', '10 AM', '12 PM', '02 PM', '04 PM', '06 PM', '08 PM']

function EnergyChart() {
  const [selectedMetric, setSelectedMetric] = useState('Power')

  const metric = metrics[selectedMetric]

  const points = metric.values.map((value, index) => ({
    x: 45 + index * 105,
    y: 205 - ((value - metric.min) / (metric.max - metric.min)) * 160,
    value,
  }))

  const createSmoothPath = () => {
    let path = `M ${points[0].x} ${points[0].y}`

    for (let i = 1; i < points.length; i++) {
      const previous = points[i - 1]
      const current = points[i]

      const midX = (previous.x + current.x) / 2
      const midY = (previous.y + current.y) / 2

      path += ` Q ${previous.x} ${previous.y} ${midX} ${midY}`
    }

    const last = points[points.length - 1]
    path += ` T ${last.x} ${last.y}`

    return path
  }

  return (
    <div className="mt-8 rounded-[26px] border border-white bg-white p-6 shadow-[0_8px_30px_rgba(76,49,130,0.06)]">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#29263D]">
            Energy Monitoring
          </h2>
          <p className="mt-1 text-xs text-[#A29BAD]">
            Track your electricity measurements
          </p>
        </div>

        <span className="rounded-full bg-[#F1EAFE] px-3 py-1.5 text-xs font-semibold text-[#8055C7]">
          Demo Data
        </span>
      </div>

      {/* Metric Selection */}
      <div className="mt-6 flex flex-wrap gap-2">
        {Object.keys(metrics).map((name) => {
          const isActive = selectedMetric === name

          return (
            <button
              key={name}
              onClick={() => setSelectedMetric(name)}
              className={`rounded-xl px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? 'text-white shadow-md'
                  : 'bg-[#F7F5FA] text-[#91899F] hover:bg-[#F0EBF8]'
              }`}
              style={{
                backgroundColor: isActive ? metrics[name].color : undefined,
              }}
            >
              {name}
            </button>
          )
        })}
      </div>

      {/* Current Value */}
      <div className="mt-7">
        <p className="text-xs font-medium text-[#A29BAD]">
          {metric.title}
        </p>

        <div className="mt-2 flex items-baseline gap-2">
          <h3
            className="text-3xl font-extrabold transition-colors duration-300"
            style={{ color: metric.color }}
          >
            {metric.values[metric.values.length - 1]}
          </h3>

          <span className="text-sm font-semibold text-[#A29BAD]">
            {metric.unit}
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-6 w-full overflow-hidden">
        <svg
          viewBox="0 0 700 250"
          className="h-auto w-full"
        >
          {/* Grid Lines */}
          {[45, 95, 145, 195].map((y) => (
            <line
              key={y}
              x1="45"
              y1={y}
              x2="675"
              y2={y}
              stroke="#F0ECF6"
              strokeDasharray="5 5"
            />
          ))}

          {/* Smooth Line */}
          <path
            d={createSmoothPath()}
            fill="none"
            stroke={metric.color}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points */}
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="4.5"
              fill={metric.color}
              stroke="white"
              strokeWidth="2"
            />
          ))}

          {/* Time Labels */}
          {times.map((time, index) => (
            <text
              key={time}
              x={45 + index * 105}
              y="235"
              textAnchor="middle"
              fontSize="11"
              fill="#AAA3B9"
            >
              {time}
            </text>
          ))}
        </svg>
      </div>

      <p className="mt-2 text-center text-[10px] text-[#AAA3B9]">
        Illustrative demo readings — values are not from real sensors
      </p>

    </div>
  )
}

export default EnergyChart
