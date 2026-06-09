import { Plus, Compass, Users } from 'lucide-react'

export default function CirclesScreen({ navigate }) {
  return (
    <div className="flex flex-col items-center min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center justify-between w-full px-5 py-4">
        <div className="w-9 h-9 rounded-full bg-[#00AEEF]/10 flex items-center justify-center">
          <span className="text-lg">🐾</span>
        </div>
        <span className="font-800 text-[#141d21] text-lg">Parul</span>
        <button className="w-9 h-9 flex items-center justify-center relative">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3e4850" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
        {/* Paw Circle icon */}
        <div className="mb-6">
          <div className="w-24 h-24 rounded-full bg-white card-shadow border-2 border-[#00AEEF]/20 flex items-center justify-center">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#00AEEF]/15 flex items-center justify-center">
                <span className="text-2xl">🐾</span>
              </div>
              <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#FFD700] flex items-center justify-center border-2 border-white">
                <span className="text-[9px]">✨</span>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-800 text-[#141d21] mb-8">Paw Circle</h2>

        {/* Action Cards */}
        <div className="flex gap-4 w-full justify-center">
          <button
            onClick={() => navigate('createCircle')}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-16 h-16 rounded-2xl bg-white card-shadow border border-[#e6eff5] flex items-center justify-center transition-all hover:scale-105">
              <div className="w-10 h-10 rounded-full border-2 border-[#FF8C00] flex items-center justify-center">
                <Plus size={20} color="#FF8C00" strokeWidth={2.5} />
              </div>
            </div>
            <span className="text-xs font-700 text-[#3e4850]">Create</span>
          </button>

          <button
            onClick={() => navigate('feed')}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-16 h-16 rounded-2xl bg-white card-shadow border border-[#e6eff5] flex items-center justify-center transition-all hover:scale-105">
              <div className="w-10 h-10 rounded-full border-2 border-[#00AEEF] flex items-center justify-center">
                <Compass size={18} color="#00AEEF" />
                <span className="absolute text-[8px] text-[#00AEEF] font-700" style={{ marginTop: 2 }}>
                </span>
              </div>
            </div>
            <span className="text-xs font-700 text-[#3e4850]">Explore</span>
          </button>

          <button
            onClick={() => navigate('manageCircles')}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-16 h-16 rounded-2xl bg-white card-shadow border border-[#e6eff5] flex items-center justify-center transition-all hover:scale-105">
              <div className="w-10 h-10 rounded-full border-2 border-[#9B59B6] flex items-center justify-center">
                <Users size={18} color="#9B59B6" />
              </div>
            </div>
            <span className="text-xs font-700 text-[#3e4850]">Manage Circles</span>
          </button>
        </div>

        {/* My circles preview */}
        <div className="w-full mt-8 bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5]">
          <p className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-3">Your circles</p>
          {['Dhanmondi Paw Circle', 'Cat Parents BD', 'Rabbit Lovers'].map((name, i) => (
            <button
              key={i}
              onClick={() => navigate('circleChat', { circleName: name })}
              className="flex items-center gap-3 w-full py-2.5 border-b border-[#f0f5f8] last:border-0"
            >
              <div className="w-9 h-9 rounded-full bg-[#00AEEF]/10 flex items-center justify-center text-base">
                {['🐾', '🐱', '🐰'][i]}
              </div>
              <span className="font-600 text-sm text-[#141d21]">{name}</span>
              <div className="ml-auto w-5 h-5 rounded-full bg-[#00AEEF] flex items-center justify-center">
                <span className="text-[9px] text-white font-800">{[3, 7, 2][i]}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
