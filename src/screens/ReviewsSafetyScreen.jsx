import { ArrowLeft, Star, Shield, ChevronRight } from 'lucide-react'

const REVIEWS = [
  {
    reviewer: 'Parul',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Parul&backgroundColor=ffc0cb',
    type: 'Adoption',
    time: '3 days ago',
    rating: 5,
    text: 'Rabin was so kind and helpful throughout the adoption process. Highly recommend!! 🐾',
  },
  {
    reviewer: 'Meera',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Meera&backgroundColor=ffdfbf',
    type: 'Rescue',
    time: '1 week ago',
    rating: 5,
    text: 'Great communication and very caring. My rabbit is happy and healthy! 🐰',
  },
  {
    reviewer: 'Rohan',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rohan&backgroundColor=d1f4c3',
    type: 'Adoption',
    time: '2 weeks ago',
    rating: 5,
    text: 'Smooth experience from start to finish. Truly responsible adopter.',
  },
]

function Stars({ n }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={12} color={i <= n ? '#FFD700' : '#e6eff5'} fill={i <= n ? '#FFD700' : '#e6eff5'} />
      ))}
    </div>
  )
}

export default function ReviewsSafetyScreen({ navigate }) {
  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4">
        <button onClick={() => navigate('profile')} className="w-9 h-9 flex items-center justify-center rounded-full bg-white card-shadow">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <span className="font-700 text-[#141d21] text-base flex-1 text-center pr-9">Reviews & Safety</span>
      </div>

      <div className="px-5 pb-6 flex flex-col gap-4">
        {/* Standing card */}
        <div className="bg-white rounded-2xl p-5 card-shadow border border-[#e6eff5]">
          <p className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-3">Community Standing</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#00AEEF]/10 rounded-xl px-3 py-2">
              <Shield size={20} color="#00AEEF" />
              <span className="font-700 text-sm text-[#00658d]">Trusted</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-800 text-2xl text-[#141d21]">4.8</span>
              <div className="flex flex-col gap-0.5">
                <Stars n={5} />
                <span className="text-[10px] text-[#6e7881] font-500">128 reviews</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#6e7881] font-500 mt-3">You're a trusted member of the Paw community.</p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 mt-4">
            {[
              { value: 3, label: 'Resolved Reports', color: '#27AE60', bg: '#E4FFE9' },
              { value: 126, label: 'Reviews', color: '#00AEEF', bg: '#E4F4FF' },
              { value: 'Clear', label: 'Current Status', color: '#27AE60', bg: '#E4FFE9' },
            ].map(item => (
              <div key={item.label} className="flex flex-col items-center gap-1 rounded-xl py-2.5" style={{ background: item.bg }}>
                <span className="font-800 text-base" style={{ color: item.color }}>{item.value}</span>
                <span className="text-[9px] font-600 text-[#6e7881] text-center leading-tight">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Feedback */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="font-700 text-sm text-[#141d21]">Recent Feedback</p>
            <button className="text-xs font-700 text-[#00AEEF]">View all reviews</button>
          </div>
          <div className="flex flex-col gap-2">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5]">
                <div className="flex items-start gap-3 mb-2">
                  <img src={r.avatar} alt={r.reviewer} className="w-9 h-9 rounded-full" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-700 text-sm text-[#141d21]">{r.reviewer}</span>
                        <span className="text-[10px] text-[#6e7881] font-500 ml-2">{r.time} · {r.type}</span>
                      </div>
                      <Stars n={r.rating} />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#3e4850] font-500 leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How safety works */}
        <div className="bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5]">
          <p className="font-700 text-sm text-[#141d21] mb-3">How Our Safety System Works</p>
          <p className="text-xs text-[#3e4850] font-500 leading-relaxed mb-4">
            We keep Paw a safe and kind community. Repeated negative reviews or accepted reports can trigger a profile flag for manual review by our team.
          </p>
          {/* Status ladder */}
          <div className="flex gap-2">
            {[
              { label: 'Clear', sub: 'Good standing', color: '#27AE60', bg: '#E4FFE9', active: true },
              { label: 'Watch', sub: 'Keep it up', color: '#FF8C00', bg: '#FFF8EE' },
              { label: 'Flagged', sub: 'Under review', color: '#E74C3C', bg: '#FFE4E4' },
            ].map(s => (
              <div
                key={s.label}
                className="flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl border-2 transition-all"
                style={{
                  background: s.bg,
                  borderColor: s.active ? s.color : 'transparent',
                }}
              >
                <span className="text-xs font-800" style={{ color: s.color }}>{s.label}</span>
                <span className="text-[9px] font-600 text-[#6e7881]">{s.sub}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 bg-[#E4FFE9] rounded-xl p-3">
            <p className="text-[11px] text-[#27AE60] font-600 text-center">
              ✓ Thank you for helping make Paw a safe place for pets and people.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
