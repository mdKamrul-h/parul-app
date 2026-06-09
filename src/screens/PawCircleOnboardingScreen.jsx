import { MapPin, Users } from 'lucide-react'

export default function PawCircleOnboardingScreen({ navigate }) {
  return (
    <div className="flex flex-col items-center min-h-full bg-[#f4faff] px-6 pt-8 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-8">
        <div className="w-9 h-9 rounded-full bg-[#00AEEF]/10 flex items-center justify-center">
          <span className="text-lg">🐾</span>
        </div>
        <span className="font-800 text-[#141d21] text-lg">Parul</span>
        <button className="w-9 h-9 flex items-center justify-center relative">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3e4850" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-[#FF8C00] rounded-full text-white text-[8px] font-800 flex items-center justify-center">1</span>
        </button>
      </div>

      {/* Logo */}
      <div className="mb-6 relative">
        <div className="w-28 h-28 rounded-full bg-white card-shadow border-4 border-[#00AEEF]/20 flex items-center justify-center">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-4 border-[#141d21]" />
            <div className="absolute top-2 left-2 right-2 bottom-0">
              <div className="w-10 h-10 rounded-full bg-[#6BB8D4] absolute top-1 right-0" />
              <div className="w-8 h-8 rounded-full bg-[#DB8056] absolute bottom-0 left-0" />
            </div>
          </div>
        </div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#FFD700] border-2 border-white flex items-center justify-center">
          <span className="text-sm">✨</span>
        </div>
      </div>

      <h1 className="text-3xl font-800 text-[#141d21] mb-2">Paw Circle</h1>
      <p className="text-[#6e7881] font-500 text-center text-sm mb-8">
        Connect with pet parents around you.
      </p>

      {/* Local Circle Card */}
      <div className="w-full bg-white rounded-2xl p-5 card-shadow border border-[#e6eff5] mb-6">
        <div className="flex items-center gap-2 mb-3">
          <MapPin size={14} color="#00AEEF" />
          <span className="text-xs font-700 text-[#00AEEF] uppercase tracking-wide">Your Local Circle</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="font-800 text-[#141d21] text-lg mb-0.5">Dhanmondi Paw Circle</h3>
            <p className="text-xs text-[#6e7881] font-500">Pet lovers near you · 24 members</p>

            {/* Member avatars */}
            <div className="flex items-center gap-1 mt-3">
              {['Rabin', 'Parul', 'Riya', 'Aman'].map((name, i) => (
                <img
                  key={name}
                  src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${name}&backgroundColor=b6e3f4,ffdfbf,c0aede,d1f4c3`}
                  alt={name}
                  className="w-8 h-8 rounded-full border-2 border-white"
                  style={{ marginLeft: i > 0 ? -8 : 0 }}
                />
              ))}
              <div
                className="w-8 h-8 rounded-full bg-[#e6eff5] border-2 border-white flex items-center justify-center"
                style={{ marginLeft: -8 }}
              >
                <span className="text-[10px] font-700 text-[#6e7881]">+21</span>
              </div>
            </div>
          </div>

          {/* Map illustration */}
          <div className="w-20 h-20 rounded-xl bg-[#e6eff5] flex items-center justify-center shrink-0 ml-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-[#d4edff] flex items-center justify-center">
                <MapPin size={20} color="#00AEEF" fill="#00AEEF" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FF8C00] flex items-center justify-center">
                <span className="text-[8px] text-white font-800">3</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <button
        onClick={() => navigate('circles')}
        className="w-full py-4 rounded-full bg-[#00AEEF] text-white font-700 text-base shadow-lg shadow-[#00AEEF]/30 mb-3 flex items-center justify-center gap-2"
      >
        <span className="text-lg">🐾</span>
        Join Circle
      </button>
      <button
        onClick={() => navigate('feed')}
        className="w-full py-3 rounded-full text-[#141d21] font-700 text-sm"
      >
        Not Now
      </button>

      <p className="text-[11px] text-[#6e7881] font-500 mt-4 flex items-center gap-1">
        <span>🤍</span> You can join now or explore later.
      </p>
    </div>
  )
}
