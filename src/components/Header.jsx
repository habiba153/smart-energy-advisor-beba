
import { Search, Bell, Wifi, ChevronDown } from 'lucide-react'

function Header() {
  return (
    <header className="flex min-h-20 items-center justify-between rounded-2xl border border-white bg-white px-8 py-5 shadow-[0_6px_24px_rgba(104,66,184,0.08)] transition-shadow duration-300 hover:shadow-[0_10px_32px_rgba(104,66,184,0.13)]">

      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-[#29263D]">
          College Energy Overview
        </h2>
        <p className="mt-1 text-xs text-[#A29BAD]">
          Monitor and manage your energy consumption
        </p>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <button className="rounded-xl p-2.5 text-[#9891A7] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F2EDFC] hover:text-[#6842B8] hover:shadow-md hover:shadow-purple-100">
          <Search size={20} />
        </button>

        {/* Notifications */}
        <button className="group relative rounded-xl p-2.5 text-[#9891A7] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F2EDFC] hover:text-[#6842B8] hover:shadow-md hover:shadow-purple-100">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FFD34E] ring-2 ring-white transition-transform duration-300 group-hover:scale-125" />
        </button>

        {/* Connection Status */}
        <div className="flex items-center gap-2 rounded-full border border-[#DDF2E7] bg-[#F0FAF4] px-3 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-green-100">
          <Wifi size={16} className="text-[#32966B]" />
          <span className="text-xs font-semibold text-[#32966B]">
            Demo Mode
          </span>
        </div>

        {/* Profile */}
        <button className="group flex items-center gap-2 border-l border-[#F0ECF5] pl-5 transition-all duration-300 hover:translate-x-0.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEE6FB] font-bold text-[#7656C8] shadow-sm transition-all duration-300 group-hover:bg-[#7656C8] group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-200">
            A
          </div>

          <div className="text-left">
            <p className="text-sm font-semibold text-[#29263D]">
              Admin
            </p>
            <p className="text-xs text-[#A29BAD]">
              Administrator
            </p>
          </div>

          <ChevronDown size={16} className="text-[#A29BAD] transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-[#7656C8]" />
        </button>

      </div>
    </header>
  )
}

export default Header
