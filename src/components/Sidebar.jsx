
import logo from '../assets/logo.png'

import {
  LayoutDashboard,
  Monitor,
  History,
  Bell,
  Settings,
  Zap,
  Leaf,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Devices', icon: Monitor },
  { name: 'History', icon: History },
  { name: 'Alerts', icon: Bell },
]

function Sidebar({ activePage = 'Dashboard', onNavigate }) {
  const activeStyle =
    'border border-white/40 bg-gradient-to-r from-[#6842B8]/95 to-[#A58ADE]/90 font-semibold text-white shadow-[0_8px_25px_rgba(104,66,184,0.30),inset_0_1px_2px_rgba(255,255,255,0.35)] backdrop-blur-xl'

  const inactiveStyle =
    'border border-transparent text-[#817A91] hover:border-[#E9E0FA] hover:bg-[#F3EFFB]/80 hover:text-[#6842B8]'

  const ActiveIndicator = () => (
    <>
      <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 via-transparent to-white/5" />

      <Zap
        size={18}
        fill="#FFD34E"
        stroke="#FFD34E"
        className="relative z-10 ml-auto drop-shadow-[0_0_6px_rgba(255,211,78,0.7)]"
      />
    </>
  )

  return (
    <aside className="relative m-4 flex min-h-[calc(100vh-32px)] w-64 shrink-0 flex-col overflow-hidden rounded-[28px] border border-white bg-white px-5 py-7 shadow-[0_12px_40px_rgba(76,49,130,0.10)]">

      {/* Decorative background */}
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#E9E0FA] blur-3xl opacity-70" />
      <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#FFF3C5] blur-3xl opacity-50" />

      {/* Logo */}
      <div className="relative mb-14 flex items-center gap-3 px-1">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center">
          <img
            src={logo}
            alt="Smart Energy Advisor Logo"
            className="h-full w-full object-contain"
          />
        </div>

        <div>
          <h1 className="text-[15px] font-extrabold text-[#29263D]">
            Smart Energy
          </h1>
          <p className="mt-1 text-[10px] font-bold tracking-[2.5px] text-[#9875D5]">
            ADVISOR
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="relative">
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#AAA3B9]">
          MAIN MENU
        </p>

        <nav className="flex flex-col gap-2.5">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.name

            return (
              <button
                key={item.name}
                onClick={() => onNavigate?.(item.name)}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl px-4 py-3.5 text-sm transition-all duration-500 hover:-translate-y-0.5 ${
                  isActive ? activeStyle : inactiveStyle
                }`}
              >
                {isActive && (
                  <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 via-transparent to-white/5" />
                )}

                <Icon
                  size={19}
                  strokeWidth={1.8}
                  className="relative z-10 transition-transform duration-300 group-hover:scale-110"
                />

                <span className="relative z-10">{item.name}</span>

                {isActive && <ActiveIndicator />}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="relative mt-auto">
        <div className="mb-5 border-t border-[#F0ECF6]" />

        <button
          onClick={() => onNavigate?.('Settings')}
          className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl px-4 py-3.5 text-sm transition-all duration-500 hover:-translate-y-0.5 ${
            activePage === 'Settings' ? activeStyle : inactiveStyle
          }`}
        >
          {activePage === 'Settings' && (
            <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 via-transparent to-white/5" />
          )}

          <Settings
            size={19}
            className="relative z-10 transition-transform duration-300 group-hover:rotate-12"
          />

          <span className="relative z-10">Settings</span>

          {activePage === 'Settings' && <ActiveIndicator />}
        </button>

        {/* Energy insight */}
        <div className="relative mt-8 overflow-hidden rounded-[22px] border border-[#EDE5FA] bg-linear-to-br from-[#F3EDFF] to-[#FFF9E6] p-4 shadow-sm">
          <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-[#E5D8FA] opacity-60" />

          <div className="relative mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#7652BE] shadow-md shadow-purple-100">
            <Leaf size={21} />
          </div>

          <h3 className="relative text-sm font-bold text-[#49346F]">
            Energy Insight
          </h3>

          <p className="relative mt-2 text-xs leading-relaxed text-[#89809B]">
            Smart energy choices create a brighter future.
          </p>

          <div className="relative mt-4 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFD34E]" />
            <span className="text-[10px] font-semibold text-[#8B75B2]">
              POWER YOUR FUTURE
            </span>
          </div>
        </div>

        <p className="mt-6 text-center text-[10px] font-medium tracking-wider text-[#B0AABD]">
          SMART ENERGY ADVISOR · 2026
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
