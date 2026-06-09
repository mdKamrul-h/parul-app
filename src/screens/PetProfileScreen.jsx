import { ArrowLeft, MoreHorizontal, Grid3X3 } from 'lucide-react'

const PET_PHOTOS = [
  'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1474918585604-620ab37f09c6?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1490885578174-acda8905c2c6?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?w=120&h=120&fit=crop',
]

const SIBLINGS = [
  { name: 'Stripe', avatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=60&h=60&fit=crop' },
  { name: 'Floof', avatar: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=60&h=60&fit=crop' },
  { name: 'Biscuit', avatar: 'https://images.unsplash.com/photo-1490885578174-acda8905c2c6?w=60&h=60&fit=crop' },
  { name: 'Whisker', avatar: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=60&h=60&fit=crop' },
]

export default function PetProfileScreen({ navigate }) {
  return (
    <div className="flex flex-col min-h-full bg-[#141d21]">
      {/* Dark top section */}
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=390&h=240&fit=crop"
          alt="Parul"
          className="w-full h-52 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141d21] via-transparent to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate('feed')}
          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowLeft size={18} color="white" />
        </button>
        <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <MoreHorizontal size={18} color="white" />
        </button>

        {/* Name overlay */}
        <div className="absolute bottom-4 left-5 right-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl font-800 text-white">Parul</span>
            <div className="w-5 h-5 rounded-full bg-[#00AEEF] flex items-center justify-center">
              <span className="text-[9px] text-white font-800">✓</span>
            </div>
          </div>
          <p className="text-xs text-white/70 font-500">Cat companion</p>
          <p className="text-xs text-white/60 font-500 mt-0.5">@parul</p>
        </div>
      </div>

      {/* White card */}
      <div className="bg-[#f4faff] rounded-t-3xl -mt-4 relative z-10 flex flex-col gap-4 px-5 pt-5 pb-6">
        {/* Bio */}
        <p className="text-sm text-[#3e4850] font-500 leading-relaxed">
          Loves boxes, fish, and quiet corners. 🐟
        </p>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { value: '1.2K', label: 'Followers', icon: '👥' },
            { value: '3.8K', label: 'Pawprints', icon: '🐾' },
            { value: '860', label: 'Treats', icon: '🍪' },
            { value: '47', label: 'Posts', icon: '📝' },
          ].map(s => (
            <div key={s.label} className="flex flex-col items-center gap-0.5 bg-white rounded-2xl py-3 card-shadow border border-[#e6eff5]">
              <span className="text-base">{s.icon}</span>
              <span className="font-800 text-sm text-[#141d21]">{s.value}</span>
              <span className="text-[9px] font-600 text-[#6e7881]">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Current Mood */}
        <div className="bg-white rounded-2xl p-3 card-shadow border border-[#e6eff5] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFD700]/15 flex items-center justify-center">
            <span className="text-xl">😴</span>
          </div>
          <div>
            <p className="text-[10px] font-700 text-[#6e7881] uppercase tracking-wide">Current Mood</p>
            <p className="text-sm font-700 text-[#141d21]">Sleepy but curious 🐾</p>
          </div>
        </div>

        {/* Follow/Treat buttons */}
        <div className="flex gap-3">
          <button className="flex-1 py-3.5 rounded-full border-2 border-[#00AEEF] text-[#00AEEF] font-700 text-sm flex items-center justify-center gap-2">
            <span>👤</span> Follow
          </button>
          <button className="flex-1 py-3.5 rounded-full bg-[#00AEEF] text-white font-700 text-sm shadow-lg shadow-[#00AEEF]/25 flex items-center justify-center gap-2">
            <span>🍪</span> Give Treat
          </button>
        </div>

        {/* Siblings */}
        <div>
          <p className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-3">Siblings</p>
          <div className="flex gap-3">
            {SIBLINGS.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <img src={s.avatar} alt={s.name} className="w-12 h-12 rounded-full border-2 border-[#e6eff5] object-cover" />
                <span className="text-[9px] font-600 text-[#6e7881]">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Posts grid */}
        <div>
          <div className="flex items-center justify-center py-2 border-b-2 border-[#00AEEF] mb-3">
            <Grid3X3 size={16} color="#00AEEF" />
            <span className="text-xs font-700 text-[#00AEEF] ml-1.5">Posts</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {PET_PHOTOS.map((src, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
