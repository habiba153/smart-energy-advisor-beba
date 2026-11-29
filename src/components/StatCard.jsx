
import {
  Zap,
  Leaf,
  Wallet,
  Monitor,
} from 'lucide-react'

// UI styles for each dashboard card
const cardStyles = {
  'Current Power': {
    icon: Zap,
    bgColor: 'bg-[#F1EAFE]',
    iconColor: 'text-[#8055C7]',
    valueColor: 'text-[#6842B8]',
    hoverColor: 'hover:!bg-[#8055C7]',
  },

  "Today's Energy": {
    icon: Leaf,
    bgColor: 'bg-[#E5F6EC]',
    iconColor: 'text-[#299968]',
    valueColor: 'text-[#23865B]',
    hoverColor: 'hover:!bg-[#299968]',
  },

  'Estimated Cost': {
    icon: Wallet,
    bgColor: 'bg-[#FFF4D6]',
    iconColor: 'text-[#C18A16]',
    valueColor: 'text-[#A87912]',
    hoverColor: 'hover:!bg-[#C18A16]',
  },

  'Active Devices': {
    icon: Monitor,
    bgColor: 'bg-[#E5F1FF]',
    iconColor: 'text-[#4386CB]',
    valueColor: 'text-[#3476B8]',
    hoverColor: 'hover:!bg-[#4386CB]',
  },
}

function StatCard({ title, value, unit, note }) {
  const style = cardStyles[title]
  const Icon = style.icon

  return (
    <div
      className={`group rounded-[24px] border border-white bg-white p-5 shadow-[0_8px_28px_rgba(76,49,130,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_35px_rgba(76,49,130,0.18)] ${style.hoverColor}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#9891A7] transition-colors duration-500 group-hover:text-white/80">
            {title}
          </p>

          <div className="mt-4 flex items-baseline gap-2">
            <h3 className={`text-2xl font-extrabold transition-colors duration-500 ${style.valueColor} group-hover:text-white!`}>
              {value}
            </h3>

            <span className="text-xs font-semibold text-[#A29BAD] transition-colors duration-500 group-hover:text-white/80">
              {unit}
            </span>
          </div>
        </div>

        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-500 ${style.bgColor} ${style.iconColor} group-hover:bg-white/20 group-hover:text-white group-hover:rotate-6 group-hover:scale-110`}>
          <Icon size={23} strokeWidth={2} />
        </div>
      </div>

      <p className="mt-5 text-xs text-[#AAA3B9] transition-colors duration-500 group-hover:text-white/80">
        {note}
      </p>
    </div>
  )
}

export default StatCard
