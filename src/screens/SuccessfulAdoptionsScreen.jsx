import { ArrowLeft, Calendar, MapPin, Heart } from 'lucide-react'

const ADOPTIONS = [
  {
    name: 'Coco',
    type: 'Cat',
    date: 'May 15, 2025',
    status: 'Adopted',
    statusColor: '#27AE60',
    with: 'Now with Nila & family',
    note: 'Found a loving home',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&h=180&fit=crop',
    icon: '🐱',
  },
  {
    name: 'Oreo',
    type: 'Rabbit',
    date: 'May 6, 2025',
    status: 'Adopted',
    statusColor: '#27AE60',
    with: 'Found a loving home',
    note: 'Found a loving home',
    image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=200&h=180&fit=crop',
    icon: '🐰',
  },
  {
    name: 'Tuffy',
    type: 'Hamster',
    date: 'Apr 20, 2025',
    status: 'Adopted',
    statusColor: '#27AE60',
    with: 'Now with Arjun & family',
    note: 'Found a loving home',
    image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=200&h=180&fit=crop',
    icon: '🐹',
  },
  {
    name: 'Bella',
    type: 'Dog',
    date: 'Apr 3, 2025',
    status: 'Adopted',
    statusColor: '#27AE60',
    with: 'Found a loving home',
    note: 'Found a loving home',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=180&fit=crop',
    icon: '🐶',
  },
]

export default function SuccessfulAdoptionsScreen({ navigate }) {
  const stats = [
    { value: 8, label: 'Total', emoji: '🏠' },
    { value: 5, label: 'This Year', emoji: '📅' },
    { value: 3, label: 'Recently\nAdopted', emoji: '🎉' },
  ]

  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4">
        <button onClick={() => navigate('profile')} className="w-9 h-9 flex items-center justify-center rounded-full bg-white card-shadow">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <span className="font-700 text-[#141d21] text-base flex-1 text-center pr-9">Successful Adoptions</span>
      </div>

      <div className="px-5 pb-6 flex flex-col gap-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-3 card-shadow border border-[#e6eff5] flex flex-col items-center gap-1">
              <span className="text-xl">{s.emoji}</span>
              <span className="font-800 text-xl text-[#00AEEF]">{s.value}</span>
              <span className="text-[9px] font-600 text-[#6e7881] text-center whitespace-pre-line leading-tight">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Banner */}
        <div className="bg-gradient-to-r from-[#00AEEF]/10 to-[#27AE60]/10 rounded-2xl p-3 flex items-center gap-2 border border-[#00AEEF]/15">
          <span className="text-xl">🐾</span>
          <div>
            <p className="text-xs font-700 text-[#141d21]">Every adoption is a new beginning. 🐾💙</p>
            <p className="text-[10px] text-[#6e7881] font-500">Thank you for giving them a second chance.</p>
          </div>
        </div>

        {/* Adoption grid */}
        <div className="grid grid-cols-2 gap-3">
          {ADOPTIONS.map((pet, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden card-shadow border border-[#e6eff5]">
              <div className="relative">
                <img src={pet.image} alt={pet.name} className="w-full h-36 object-cover" />
                <div className="absolute top-2 right-2 px-2 py-1 rounded-full bg-[#27AE60] flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-[9px] text-white font-700">Adopted</span>
                </div>
                <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center">
                  <Heart size={12} color="#E74C3C" fill="#E74C3C" />
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-sm">{pet.icon}</span>
                  <span className="font-700 text-sm text-[#141d21]">{pet.name}</span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                  <Calendar size={9} color="#6e7881" />
                  <span className="text-[10px] text-[#6e7881] font-500">{pet.date}</span>
                </div>
                <p className="text-[10px] text-[#3e4850] font-500 leading-tight">{pet.with}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
