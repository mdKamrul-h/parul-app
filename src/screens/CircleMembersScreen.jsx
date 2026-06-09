import { ArrowLeft, Search } from 'lucide-react'

const MEMBERS = [
  { name: 'You', handle: '@parul', role: 'Member', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Parul&backgroundColor=ffc0cb' },
  { name: 'Riya', handle: '@riya.paws', role: 'Member', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Riya&backgroundColor=ffdfbf' },
  { name: 'Aman', handle: '@aman.petlover', role: 'Member', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Aman&backgroundColor=d1f4c3' },
  { name: 'Mimi', handle: '@mimi.meow', role: 'Member', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Mimi&backgroundColor=c0aede' },
  { name: 'Hammy Lover', handle: '@hamster.enthusiast', role: 'Member', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=HammyLover&backgroundColor=ffe8a3' },
  { name: 'Buddy Mama', handle: '@buddymama', role: 'Member', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=BuddyMama&backgroundColor=ffc0cb', sub: 'Dog Mom' },
  { name: 'Rabin', handle: '@rabin', role: 'Admin', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rabin&backgroundColor=b6e3f4', sub: 'Pet dad · rescuer' },
  { name: 'Farhana Ahmed', handle: '@farhana', role: 'Mod', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Farhana&backgroundColor=d4f4c3' },
  { name: 'Rafi Islam', handle: '@rafi.pets', role: 'Member', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rafi&backgroundColor=b6e3f4' },
  { name: 'Mina Rahman', handle: '@mina', role: 'Member', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Mina&backgroundColor=ffdfbf' },
]

const ROLE_COLOR = { Admin: '#FF8C00', Mod: '#9B59B6', Member: '#00AEEF' }

export default function CircleMembersScreen({ navigate, circleName = 'Dhanmondi Paw Circle' }) {
  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#f0f5f8]">
        <button onClick={() => navigate('circleInfo', { circleName })} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <div className="flex-1">
          <p className="font-700 text-sm text-[#141d21]">{circleName}</p>
        </div>
        <button>
          <Search size={18} color="#3e4850" />
        </button>
      </div>

      <div className="px-5 py-4">
        <div className="flex items-center gap-1.5 mb-4">
          <span className="text-base">👥</span>
          <p className="text-sm font-700 text-[#141d21]">Members</p>
          <span className="text-xs text-[#6e7881] font-500">312 members</span>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2.5 border border-[#e6eff5] card-shadow mb-4">
          <Search size={14} color="#6e7881" />
          <span className="text-sm text-[#6e7881] font-500">Search members</span>
        </div>

        {/* Members list */}
        <div className="flex flex-col gap-2">
          {MEMBERS.map((m, i) => (
            <div key={i} className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 card-shadow border border-[#e6eff5]">
              <img src={m.avatar} alt={m.name} className="w-11 h-11 rounded-full border-2 border-[#e6eff5]" />
              <div className="flex-1">
                <p className="font-700 text-sm text-[#141d21]">{m.name}</p>
                <p className="text-xs text-[#6e7881] font-500">{m.sub || m.handle}</p>
              </div>
              <span
                className="px-2.5 py-1 rounded-full text-[10px] font-700 text-white"
                style={{ background: ROLE_COLOR[m.role] || '#00AEEF' }}
              >
                {m.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
