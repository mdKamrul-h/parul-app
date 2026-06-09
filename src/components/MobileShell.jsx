import { Home, Users, Plus, MessageSquare, User, PawPrint } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'feed', label: 'Home', icon: Home },
  { id: 'circles', label: 'Circles', icon: Users },
  { id: 'create', label: 'Create', icon: Plus, special: true },
  { id: 'chat', label: 'Chats', icon: MessageSquare },
  { id: 'profile', label: 'Profile', icon: User },
]

export default function MobileShell({ children, navTab, onNav }) {
  return (
    <div
      className="relative bg-[#f4faff] overflow-hidden flex flex-col"
      style={{ width: 390, minHeight: 844, maxWidth: '100vw', borderRadius: 40, boxShadow: '0 32px 80px rgba(0,0,0,0.5)' }}
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-50" />

      {/* Status bar */}
      <div className="flex items-center justify-between px-8 pt-3 pb-1 text-[11px] font-700 text-on-surface shrink-0 z-40">
        <span>9:41</span>
        <div className="w-28" />
        <div className="flex items-center gap-1">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
            <rect x="0" y="3" width="3" height="9" rx="1" fill="#141d21" />
            <rect x="4.5" y="2" width="3" height="10" rx="1" fill="#141d21" />
            <rect x="9" y="0" width="3" height="12" rx="1" fill="#141d21" />
            <rect x="13.5" y="0" width="3" height="12" rx="1" fill="#141d21" />
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 2.4C5.6 2.4 3.4 3.4 1.8 5L0 3.2C2.2 1.2 5 0 8 0s5.8 1.2 8 3.2L14.2 5C12.6 3.4 10.4 2.4 8 2.4z" fill="#141d21"/>
            <path d="M8 5.6c-1.4 0-2.7.6-3.6 1.5L2.6 5.3C3.9 4 5.9 3.2 8 3.2s4.1.8 5.4 2.1L11.6 7.1C10.7 6.2 9.4 5.6 8 5.6z" fill="#141d21"/>
            <circle cx="8" cy="11" r="1.5" fill="#141d21"/>
          </svg>
          <div className="flex items-center gap-0.5">
            <div className="w-5.5 h-3 border border-[#141d21] rounded-sm relative">
              <div className="absolute inset-0.5 right-1 bg-[#141d21] rounded-xs" />
            </div>
            <div className="w-0.5 h-1.5 bg-[#141d21] rounded-r-sm" />
          </div>
        </div>
      </div>

      {/* Screen content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none">
        {children}
      </div>

      {/* Bottom Nav */}
      <div className="glass-nav shrink-0 pb-6 pt-2 px-2">
        <div className="flex items-center justify-around">
          {NAV_ITEMS.map(({ id, label, icon: Icon, special }) => {
            const isActive = navTab === id || (id === 'feed' && navTab === 'feed')
            if (special) {
              return (
                <button
                  key={id}
                  onClick={() => onNav('createCircle')}
                  className="flex flex-col items-center gap-0.5"
                >
                  <div className="w-12 h-12 rounded-full bg-[#00AEEF] flex items-center justify-center shadow-lg shadow-[#00AEEF]/30 -mt-5">
                    <Icon size={22} color="white" strokeWidth={2.5} />
                  </div>
                  <span className="text-[10px] font-700 text-[#00AEEF]">{label}</span>
                </button>
              )
            }
            const target = id === 'circles' ? 'circles' : id === 'chat' ? 'circleChat' : id
            return (
              <button
                key={id}
                onClick={() => onNav(target)}
                className="flex flex-col items-center gap-0.5 px-2"
              >
                <Icon
                  size={22}
                  color={isActive ? '#00AEEF' : '#6e7881'}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                <span
                  className={`text-[10px] font-700 ${isActive ? 'text-[#00AEEF]' : 'text-[#6e7881]'}`}
                >
                  {label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
