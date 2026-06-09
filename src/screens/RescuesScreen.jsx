import { ArrowLeft, MapPin, Calendar } from 'lucide-react'
import { useState } from 'react'

const RESCUES = [
  {
    name: 'Milo',
    date: 'Apr 18, 2024',
    location: 'Dhanmondi, Dhaka',
    status: 'Recovered',
    statusColor: '#27AE60',
    statusBg: '#E4FFE9',
    description: 'Rescued from roadside with severe dehydration and weakness. Now healthy and full of energy!',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=200&h=160&fit=crop',
    icon: '🐱',
  },
  {
    name: 'Luna',
    date: 'Apr 25, 2024',
    location: 'Mirpur, Dhaka',
    status: 'Recovered',
    statusColor: '#27AE60',
    statusBg: '#E4FFE9',
    description: 'Had a deep paw injury. Treated with care and rest — now healed and back to her playful self!',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&h=160&fit=crop',
    icon: '🐱',
  },
  {
    name: 'Chhotu',
    date: 'May 7, 2024',
    location: 'Uttara, Dhaka',
    status: 'Under Treatment',
    statusColor: '#FF8C00',
    statusBg: '#FFF8EE',
    description: 'Rescued in poor condition with malnutrition. Currently on a nutritious diet and medications.',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=160&fit=crop',
    icon: '🐶',
  },
]

const TABS = ['All', 'Active', 'Recovered']

export default function RescuesScreen({ navigate }) {
  const [tab, setTab] = useState('All')

  const filtered = RESCUES.filter(r => {
    if (tab === 'All') return true
    if (tab === 'Active') return r.status === 'Under Treatment'
    if (tab === 'Recovered') return r.status === 'Recovered'
    return true
  })

  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4">
        <button onClick={() => navigate('profile')} className="w-9 h-9 flex items-center justify-center rounded-full bg-white card-shadow">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <span className="font-700 text-[#141d21] text-base flex-1 text-center pr-9">Rescues</span>
      </div>

      <div className="px-5 pb-6 flex flex-col gap-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: 12, label: 'Total Rescues', emoji: '🆘', color: '#E74C3C', bg: '#FFE4E4' },
            { value: 9, label: 'Recovered', emoji: '✅', color: '#27AE60', bg: '#E4FFE9' },
            { value: 3, label: 'Under Treatment', emoji: '💊', color: '#FF8C00', bg: '#FFF8EE' },
          ].map(s => (
            <div key={s.label} className="rounded-2xl p-3 flex flex-col items-center gap-1 card-shadow border border-[#e6eff5]" style={{ background: s.bg }}>
              <span className="text-xl">{s.emoji}</span>
              <span className="font-800 text-lg" style={{ color: s.color }}>{s.value}</span>
              <span className="text-[9px] font-600 text-[#6e7881] text-center leading-tight">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-700 transition-all ${
                tab === t ? 'bg-[#00AEEF] text-white shadow-lg shadow-[#00AEEF]/25' : 'bg-white text-[#6e7881] border border-[#e6eff5]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Rescue cards */}
        <div className="flex flex-col gap-3">
          {filtered.map((r, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden card-shadow border border-[#e6eff5]">
              <img src={r.image} alt={r.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-base">{r.icon}</span>
                      <span className="font-700 text-base text-[#141d21]">{r.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-[10px] text-[#6e7881] font-500">
                        <Calendar size={9} />
                        <span>{r.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[#6e7881] font-500">
                        <MapPin size={9} />
                        <span>{r.location}</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-700"
                    style={{ color: r.statusColor, background: r.statusBg }}
                  >
                    {r.status}
                  </span>
                </div>
                <p className="text-xs text-[#3e4850] font-500 leading-relaxed mb-3">{r.description}</p>
                <button className="text-xs font-700 text-[#00AEEF]">View case →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
