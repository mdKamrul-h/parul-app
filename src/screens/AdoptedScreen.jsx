import { ArrowLeft, Heart, Calendar, Dog, Cat } from 'lucide-react'

const ADOPTED_PETS = [
  {
    name: 'Parul',
    type: 'Cat',
    date: 'Feb 12, 2024',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&h=180&fit=crop',
    note: 'Part of the family now. She rules the house!',
    icon: '🐱',
    color: '#9B59B6',
  },
  {
    name: 'Bruno',
    type: 'Dog',
    date: 'Nov 3, 2023',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=180&fit=crop',
    note: 'Gentle soul and my best walking buddy.',
    icon: '🐶',
    color: '#FF8C00',
  },
  {
    name: 'Milo',
    type: 'Cat',
    date: 'Aug 23, 2023',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=200&h=180&fit=crop',
    note: 'Purrs, naps and zoomies. Makes every day better.',
    icon: '🐱',
    color: '#00AEEF',
  },
  {
    name: 'Cookie',
    type: 'Rabbit',
    date: 'May 18, 2023',
    image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=200&h=180&fit=crop',
    note: 'Sweet, stubborn and full of little hops.',
    icon: '🐰',
    color: '#27AE60',
  },
]

const TYPE_ICONS = { Cat: '🐱', Dog: '🐶', Rabbit: '🐰', Bird: '🐦' }

export default function AdoptedScreen({ navigate }) {
  const counts = { total: 5, cats: 2, dogs: 2, rabbits: 1 }

  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4">
        <button onClick={() => navigate('profile')} className="w-9 h-9 flex items-center justify-center rounded-full bg-white card-shadow">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <span className="font-700 text-[#141d21] text-base flex-1 text-center pr-9">Adopted</span>
      </div>

      <div className="px-5 pb-6 flex flex-col gap-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { value: counts.total, label: 'Adopted', emoji: '🐾', color: '#00AEEF' },
            { value: counts.cats, label: 'Cats', emoji: '🐱', color: '#9B59B6' },
            { value: counts.dogs, label: 'Dogs', emoji: '🐶', color: '#FF8C00' },
            { value: counts.rabbits, label: 'Rabbit', emoji: '🐰', color: '#27AE60' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-3 card-shadow border border-[#e6eff5] flex flex-col items-center gap-1">
              <span className="text-xl">{s.emoji}</span>
              <span className="font-800 text-lg" style={{ color: s.color }}>{s.value}</span>
              <span className="text-[9px] font-600 text-[#6e7881]">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Banner */}
        <div className="bg-[#00AEEF]/8 rounded-2xl p-3 flex items-center gap-2 border border-[#00AEEF]/15">
          <span className="text-lg">🐾</span>
          <p className="text-xs font-600 text-[#00658d]">
            Thank you for choosing adoption. You're changing lives every day. 💙
          </p>
        </div>

        {/* Pet grid */}
        <div className="grid grid-cols-2 gap-3">
          {ADOPTED_PETS.map((pet, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden card-shadow border border-[#e6eff5]">
              <div className="relative">
                <img src={pet.image} alt={pet.name} className="w-full h-36 object-cover" />
                <div
                  className="absolute top-2 left-2 w-7 h-7 rounded-full flex items-center justify-center border-2 border-white"
                  style={{ background: pet.color }}
                >
                  <Heart size={12} color="white" fill="white" />
                </div>
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#27AE60] flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="text-[9px] text-white font-700">Adopted</span>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-sm">{TYPE_ICONS[pet.type]}</span>
                  <span className="font-700 text-sm text-[#141d21]">{pet.name}</span>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  <Calendar size={9} color="#6e7881" />
                  <span className="text-[10px] text-[#6e7881] font-500">Adopted on {pet.date}</span>
                </div>
                <p className="text-[10px] text-[#3e4850] font-500 leading-tight">{pet.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
