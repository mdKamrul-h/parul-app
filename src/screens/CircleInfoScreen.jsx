import { ArrowLeft, MoreHorizontal, ChevronRight, Users, Lock, Bell, LogOut } from 'lucide-react'

const MEMBERS = [
  { name: 'Rabin', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rabin&backgroundColor=b6e3f4' },
  { name: 'Parul', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Parul&backgroundColor=ffc0cb' },
  { name: 'Riya', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Riya&backgroundColor=ffdfbf' },
  { name: 'Aman', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Aman&backgroundColor=d1f4c3' },
  { name: 'Milo', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Milo&backgroundColor=c0aede' },
]

const SHARED_MOMENTS = [
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=120&h=100&fit=crop',
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=120&h=100&fit=crop',
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=120&h=100&fit=crop&sat=-50',
  'https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=120&h=100&fit=crop',
]

export default function CircleInfoScreen({ navigate, circleName = 'Paw Circle' }) {
  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#f0f5f8] sticky top-0 z-10">
        <button onClick={() => navigate('circleChat', { circleName })} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <div className="flex items-center gap-2 flex-1">
          <div className="w-9 h-9 rounded-full bg-[#00AEEF]/10 flex items-center justify-center">
            <span className="text-base">🐾</span>
          </div>
          <div>
            <p className="font-700 text-sm text-[#141d21]">{circleName}</p>
            <p className="text-[10px] text-[#6e7881] font-500">Dhanmondi · 24 members</p>
          </div>
        </div>
        <button onClick={() => navigate('circleSettings', { circleName })}>
          <MoreHorizontal size={20} color="#3e4850" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border-b border-[#f0f5f8]">
        {['Chats', 'Info'].map(tab => (
          <button
            key={tab}
            onClick={() => tab === 'Chats' && navigate('circleChat', { circleName })}
            className={`flex-1 py-3 text-sm font-700 transition-all ${
              tab === 'Info'
                ? 'text-[#00AEEF] border-b-2 border-[#00AEEF]'
                : 'text-[#6e7881]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="px-5 py-4 flex flex-col gap-4">
        {/* About */}
        <div className="bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=80&h=80&fit=crop"
                alt={circleName}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-700 text-base text-[#141d21]">{circleName}</p>
              <p className="text-xs text-[#6e7881] font-500">Dhanmondi, Dhaka</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Users size={10} color="#6e7881" />
                <span className="text-[10px] text-[#6e7881] font-500">24 members</span>
              </div>
            </div>
          </div>
          <p className="text-sm text-[#3e4850] font-500 leading-relaxed">
            A friendly space for pet lovers in Dhanmondi. Share stories, ask questions, get recommendations, and support each other on every paw-some adventure. 💙
          </p>
        </div>

        {/* Members */}
        <div className="bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5]">
          <div className="flex items-center justify-between mb-3">
            <p className="font-700 text-sm text-[#141d21]">Members · 24</p>
            <button
              onClick={() => navigate('circleMembers', { circleName })}
              className="text-xs font-700 text-[#00AEEF]"
            >
              View all
            </button>
          </div>
          <div className="flex gap-2">
            {MEMBERS.map((m, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <img src={m.avatar} alt={m.name} className="w-11 h-11 rounded-full border-2 border-[#e6eff5]" />
                <span className="text-[9px] font-600 text-[#6e7881]">{m.name}</span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-1">
              <div className="w-11 h-11 rounded-full bg-[#f4faff] border-2 border-[#e6eff5] flex items-center justify-center">
                <span className="text-xs font-700 text-[#6e7881]">+19</span>
              </div>
              <span className="text-[9px] font-600 text-[#6e7881]">more</span>
            </div>
          </div>
        </div>

        {/* Shared Moments */}
        <div className="bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5]">
          <div className="flex items-center justify-between mb-3">
            <p className="font-700 text-sm text-[#141d21]">Shared moments</p>
            <button className="text-xs font-700 text-[#00AEEF]">View all</button>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {SHARED_MOMENTS.map((src, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-square relative">
                <img src={src} alt="" className="w-full h-full object-cover" />
                {i === 3 && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-xl">
                    <span className="text-white font-800 text-sm">+7</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Circle Details */}
        <div className="bg-white rounded-2xl overflow-hidden card-shadow border border-[#e6eff5]">
          <p className="px-4 pt-3 pb-1 text-xs font-700 text-[#6e7881] uppercase tracking-wide">Circle details</p>
          {[
            { icon: <Lock size={14} color="#6e7881" />, label: 'Privacy', value: 'Private · Invite only', color: '#6e7881' },
            { icon: <span className="text-sm">📋</span>, label: 'Rules', value: 'Be kind and pet-positive' },
            { icon: <Bell size={14} color="#6e7881" />, label: 'Notifications', value: 'All activity' },
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => navigate('circleSettings', { circleName })}
              className="flex items-center gap-3 px-4 py-3.5 border-t border-[#f0f5f8] w-full"
            >
              <span className="w-5 flex items-center justify-center">{item.icon}</span>
              <span className="font-700 text-sm text-[#141d21] flex-1 text-left">{item.label}</span>
              <span className="text-xs text-[#6e7881] font-500">{item.value}</span>
              <ChevronRight size={14} color="#bdc8d1" />
            </button>
          ))}
        </div>

        {/* Leave button */}
        <button className="flex items-center justify-center gap-2 py-4 rounded-2xl border-2 border-[#FFE4E4] bg-[#FFF8F8] text-[#E74C3C] font-700 text-sm">
          <LogOut size={16} />
          Leave Circle
        </button>
      </div>
    </div>
  )
}
