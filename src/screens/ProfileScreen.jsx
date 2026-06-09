import { Settings, ChevronRight, Shield, Heart, PawPrint, Star } from 'lucide-react'

export default function ProfileScreen({ navigate }) {
  const STATS = [
    { value: 36, label: 'Posts', icon: '📝' },
    { value: 12, label: 'Rescues', icon: '🆘' },
    { value: 8, label: 'Successful\nAdoptions', icon: '🏠' },
    { value: 5, label: 'Adopted', icon: '🐾' },
  ]

  const IMPACT = [
    { value: 12, label: 'Animals Rescued', icon: '🆘', color: '#00AEEF' },
    { value: 8, label: 'Successfully Adopted', icon: '🏠', color: '#27AE60' },
    { value: 5, label: 'Animals Adopted', icon: '🐾', color: '#FF8C00' },
  ]

  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <button onClick={() => navigate('feed')} className="w-9 h-9 flex items-center justify-center rounded-full">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#141d21" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <span className="font-700 text-[#141d21] text-base">My Profile</span>
        <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white card-shadow">
          <Settings size={18} color="#3e4850" />
        </button>
      </div>

      <div className="px-5 pb-6">
        {/* Profile hero */}
        <div className="bg-white rounded-3xl p-5 card-shadow border border-[#e6eff5] mb-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <img
                src="https://api.dicebear.com/9.x/avataaars/svg?seed=Rabin&backgroundColor=b6e3f4&top=shortHair&accessories=nothing"
                alt="Rabin"
                className="w-20 h-20 rounded-full border-3 border-[#00AEEF]/30"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#27AE60] border-2 border-white flex items-center justify-center">
                <span className="text-[9px]">✓</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="font-800 text-xl text-[#141d21]">Rabin</h2>
              </div>
              <p className="text-xs text-[#6e7881] font-500">@rabin</p>
              <p className="text-xs text-[#6e7881] font-500">Pet dad · rescuer · Dhanmondi</p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <div className="flex items-center gap-1 bg-[#00AEEF]/10 rounded-full px-2.5 py-1">
                  <Shield size={10} color="#00AEEF" />
                  <span className="text-[10px] font-700 text-[#00658d]">Trusted</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-4 gap-2">
            {STATS.map(s => (
              <button
                key={s.label}
                onClick={() => {
                  if (s.label === 'Rescues') navigate('rescues')
                  else if (s.label.includes('Adoption')) navigate('successfulAdoptions')
                  else if (s.label === 'Adopted') navigate('adopted')
                }}
                className="flex flex-col items-center gap-0.5 bg-[#f4faff] rounded-2xl py-3 px-1 hover:bg-[#e6eff5] transition-colors"
              >
                <span className="text-lg">{s.icon}</span>
                <span className="font-800 text-base text-[#141d21]">{s.value}</span>
                <span className="text-[9px] font-600 text-[#6e7881] text-center leading-tight whitespace-pre-line">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* My Companion */}
        <button
          onClick={() => navigate('petProfile')}
          className="w-full bg-white rounded-2xl p-4 card-shadow card-shadow-hover border border-[#e6eff5] flex items-center gap-4 mb-4 transition-all"
        >
          <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#00AEEF]/20">
            <img
              src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80&h=80&fit=crop"
              alt="Parul"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-1">My Companion</p>
            <p className="font-800 text-base text-[#141d21]">Parul</p>
            <p className="text-xs text-[#6e7881] font-500">Cat · 2 yrs</p>
          </div>
          <ChevronRight size={18} color="#bdc8d1" />
        </button>

        {/* Quick access */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {[
            { icon: '🆘', label: 'Rescues', target: 'rescues', color: '#FFE4E4' },
            { icon: '🏠', label: 'Adoptions', target: 'successfulAdoptions', color: '#E4FFE9' },
            { icon: '🐾', label: 'Adopted', target: 'adopted', color: '#E4F4FF' },
            { icon: '⭐', label: 'Reviews', target: 'reviews', color: '#FFFAE4' },
          ].map(item => (
            <button
              key={item.label}
              onClick={() => navigate(item.target)}
              className="flex flex-col items-center gap-1.5 rounded-2xl py-3 card-shadow border border-[#e6eff5] transition-all hover:scale-105"
              style={{ background: item.color }}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-[9px] font-700 text-[#3e4850]">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Impact Summary */}
        <div className="bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-700 text-sm text-[#141d21]">Impact Summary</p>
              <p className="text-[11px] text-[#6e7881] font-500">Your kindness is making a real difference.</p>
            </div>
            <button className="text-xs font-700 text-[#00AEEF]">View all</button>
          </div>

          <div className="flex gap-3">
            {IMPACT.map(item => (
              <div
                key={item.label}
                className="flex-1 flex flex-col items-center gap-1 rounded-xl py-3"
                style={{ background: item.color + '15' }}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-800 text-lg" style={{ color: item.color }}>{item.value}</span>
                <span className="text-[9px] font-600 text-[#6e7881] text-center leading-tight">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 bg-[#f4faff] rounded-xl p-3 flex items-start gap-2">
            <span className="text-base">🐾</span>
            <p className="text-[11px] text-[#3e4850] font-500 leading-relaxed">
              Every rescue starts with compassion. Thank you for giving them a second chance. ❤️
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
