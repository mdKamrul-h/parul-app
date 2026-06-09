import { useState } from 'react'
import { ArrowLeft, Bell, Pin, FileText, Flag, LogOut, ChevronRight, Users } from 'lucide-react'

export default function CircleSettingsScreen({ navigate, circleName = 'Dhanmondi Paw Circle' }) {
  const [muted, setMuted] = useState(false)

  const SETTINGS = [
    { icon: <Pin size={18} color="#00AEEF" />, label: 'Pinned media', bg: '#EEF9FF', action: null },
    { icon: <FileText size={18} color="#27AE60" />, label: 'Shared files', bg: '#EDFFF4', action: null },
    { icon: <Flag size={18} color="#FF8C00" />, label: 'Report a problem', bg: '#FFF8EE', action: null },
    { icon: <LogOut size={18} color="#E74C3C" />, label: 'Leave Circle', bg: '#FFF0F0', action: null, danger: true },
  ]

  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#f0f5f8]">
        <button onClick={() => navigate('circleInfo', { circleName })} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <span className="font-700 text-sm text-[#141d21] flex-1 text-center pr-8">Circle Settings</span>
      </div>

      <div className="px-5 py-5 flex flex-col gap-4">
        {/* Circle info card */}
        <div className="bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5] flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=80&h=80&fit=crop"
              alt={circleName}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-700 text-base text-[#141d21]">{circleName}</p>
            <p className="text-xs text-[#6e7881] font-500 mt-0.5">You are a member of this circle</p>
            <div className="flex items-center gap-1 mt-1">
              <Users size={10} color="#6e7881" />
              <span className="text-[10px] text-[#6e7881] font-500">312 members</span>
            </div>
          </div>
        </div>

        {/* Mute toggle */}
        <div className="bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FFF8EE] flex items-center justify-center">
                <Bell size={18} color="#FF8C00" />
              </div>
              <div>
                <p className="font-700 text-sm text-[#141d21]">Mute notifications</p>
                <p className="text-xs text-[#6e7881] font-500">Turn off all notifications for this circle</p>
              </div>
            </div>
            <button
              onClick={() => setMuted(!muted)}
              className={`w-12 h-6 rounded-full transition-colors ${muted ? 'bg-[#00AEEF]' : 'bg-[#bdc8d1]'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform mx-0.5 ${muted ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        {/* Other settings */}
        <div className="bg-white rounded-2xl overflow-hidden card-shadow border border-[#e6eff5]">
          {SETTINGS.map((item, i) => (
            <button
              key={i}
              className="flex items-center gap-3 px-4 py-4 w-full border-b border-[#f0f5f8] last:border-0 hover:bg-[#f4faff] transition-colors"
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: item.bg }}>
                {item.icon}
              </div>
              <span className={`flex-1 text-left text-sm font-700 ${item.danger ? 'text-[#E74C3C]' : 'text-[#141d21]'}`}>
                {item.label}
              </span>
              {!item.danger && <ChevronRight size={16} color="#bdc8d1" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
