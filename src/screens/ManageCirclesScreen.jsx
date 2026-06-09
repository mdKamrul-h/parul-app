import { ArrowLeft, MapPin, Users, ChevronRight } from 'lucide-react'

const CIRCLES = [
  {
    id: 1,
    name: 'Dhanmondi Paw Circle',
    location: 'Dhanmondi, Dhaka',
    members: 312,
    emoji: '🏡',
    color: '#00AEEF',
    img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=80&h=80&fit=crop',
  },
  {
    id: 2,
    name: 'Cat Parents BD',
    location: 'Dhaka, Bangladesh',
    members: 486,
    emoji: '🐱',
    color: '#9B59B6',
    img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80&h=80&fit=crop',
  },
  {
    id: 3,
    name: 'Rabbit Lovers',
    location: 'Mirpur, Dhaka',
    members: 198,
    emoji: '🐰',
    color: '#FF8C00',
    img: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=80&h=80&fit=crop',
  },
  {
    id: 4,
    name: 'Hamster Hangout',
    location: 'Uttara, Dhaka',
    members: 156,
    emoji: '🐹',
    color: '#FFD700',
    img: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=80&h=80&fit=crop',
  },
  {
    id: 5,
    name: 'Pet Rescue',
    location: 'Dhaka, Bangladesh',
    members: 274,
    emoji: '🆘',
    color: '#E74C3C',
    img: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=80&h=80&fit=crop',
  },
]

export default function ManageCirclesScreen({ navigate }) {
  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <button onClick={() => navigate('circles')} className="w-9 h-9 flex items-center justify-center rounded-full bg-white card-shadow">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <span className="font-700 text-[#141d21] text-base">Manage Circles</span>
        <button className="w-9 h-9 flex items-center justify-center relative">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3e4850" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
      </div>

      <div className="px-5 pb-6">
        <p className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-4">Circles you're in</p>

        <div className="flex flex-col gap-3">
          {CIRCLES.map(circle => (
            <button
              key={circle.id}
              onClick={() => navigate('circleChat', { circleName: circle.name })}
              className="flex items-center gap-4 bg-white rounded-2xl p-4 card-shadow card-shadow-hover border border-[#e6eff5] transition-all"
            >
              <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 border-2"
                   style={{ borderColor: circle.color + '40' }}>
                <img src={circle.img} alt={circle.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-700 text-sm text-[#141d21] leading-tight mb-1">{circle.name}</p>
                <div className="flex items-center gap-1 text-[11px] text-[#6e7881] font-500 mb-1">
                  <MapPin size={10} />
                  <span>{circle.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-[#6e7881] font-500">
                  <Users size={10} />
                  <span>{circle.members} members</span>
                </div>
              </div>
              <ChevronRight size={18} color="#bdc8d1" />
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-2 bg-[#00AEEF]/5 rounded-xl p-3 border border-[#00AEEF]/15">
          <span className="text-base mt-0.5">ℹ️</span>
          <p className="text-[11px] text-[#3e4850] font-500 leading-relaxed">
            Requests to join circles are handled by admins. You can only manage the circles you're already in.
          </p>
        </div>
      </div>
    </div>
  )
}
