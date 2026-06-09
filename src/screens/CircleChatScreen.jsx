import { useState } from 'react'
import { ArrowLeft, MoreHorizontal, Send, Smile, Paperclip, Mic } from 'lucide-react'

const MESSAGES = [
  {
    id: 1,
    type: 'system',
    text: '🎉 Welcome to Paw Circle!\nLet\'s share pet stories, ask questions and support each other 💙',
  },
  {
    id: 2,
    type: 'date',
    text: 'Today',
  },
  {
    id: 3,
    sender: 'Rabin',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rabin&backgroundColor=b6e3f4',
    text: 'Hi everyone! 👋\nThis is Milo\'s first day at the new park..\nHe had so much fun! 🌿🐶',
    time: '10:30 AM',
    reactions: [{ emoji: '❤️', count: 4 }],
  },
  {
    id: 4,
    sender: 'Parul',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Parul&backgroundColor=ffc0cb',
    text: 'Aww Milo looks so happy! 😍\nWhat\'s his favorite activity there?',
    time: '10:32 AM',
    reactions: [{ emoji: '🐾', count: 2 }],
  },
  {
    id: 5,
    sender: 'Riya',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Riya&backgroundColor=ffdfbf',
    text: 'We\'re planning a playdate this Saturday morning. Anyone joining with their pups? 🐕',
    time: '10:35 AM',
    reactions: [{ emoji: '🐾', count: 3 }],
  },
  {
    id: 6,
    sender: 'Aman',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Aman&backgroundColor=d1f4c3',
    text: 'Count me in! Bruno can\'t wait to meet new friends. 🙌',
    time: '10:37 AM',
    reactions: [{ emoji: '👍', count: 2 }],
  },
  {
    id: 7,
    type: 'me',
    text: 'I\'ll bring extra water and poop bags. See you all there! 💙🌿',
    time: '10:25 AM',
    reactions: [{ emoji: '🐾', count: 3 }],
  },
]

export default function CircleChatScreen({ navigate, circleName = 'Paw Circle' }) {
  const [messages, setMessages] = useState(MESSAGES)
  const [input, setInput] = useState('')
  const [activeTab, setActiveTab] = useState('chats')

  return (
    <div className="flex flex-col h-full" style={{ minHeight: 'calc(100vh - 80px)' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#f0f5f8] sticky top-0 z-10">
        <button onClick={() => navigate('manageCircles')} className="w-8 h-8 flex items-center justify-center rounded-full">
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <div className="flex items-center gap-2 flex-1">
          <div className="w-9 h-9 rounded-full bg-[#00AEEF]/10 flex items-center justify-center">
            <span className="text-base">🐾</span>
          </div>
          <div>
            <p className="font-700 text-sm text-[#141d21] leading-tight">{circleName}</p>
            <p className="text-[10px] text-[#6e7881] font-500">Dhanmondi · 24 members</p>
          </div>
        </div>
        <button onClick={() => navigate('circleInfo', { circleName })}>
          <MoreHorizontal size={20} color="#3e4850" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border-b border-[#f0f5f8]">
        {['Chats', 'Info'].map(tab => (
          <button
            key={tab}
            onClick={() => {
              if (tab === 'Info') navigate('circleInfo', { circleName })
              setActiveTab(tab.toLowerCase())
            }}
            className={`flex-1 py-3 text-sm font-700 transition-all ${
              activeTab === tab.toLowerCase()
                ? 'text-[#00AEEF] border-b-2 border-[#00AEEF]'
                : 'text-[#6e7881]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-none px-4 py-4 flex flex-col gap-3 bg-[#f4faff]">
        {messages.map(msg => {
          if (msg.type === 'system') {
            return (
              <div key={msg.id} className="bg-[#00AEEF]/8 rounded-xl p-3 text-center">
                <p className="text-xs font-600 text-[#00658d] whitespace-pre-line leading-relaxed">{msg.text}</p>
              </div>
            )
          }
          if (msg.type === 'date') {
            return (
              <div key={msg.id} className="flex items-center gap-2">
                <div className="flex-1 h-px bg-[#e6eff5]" />
                <span className="text-[10px] font-700 text-[#6e7881]">{msg.text}</span>
                <div className="flex-1 h-px bg-[#e6eff5]" />
              </div>
            )
          }
          if (msg.type === 'me') {
            return (
              <div key={msg.id} className="flex flex-col items-end gap-1">
                <div className="bg-[#00AEEF] text-white rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[78%]">
                  <p className="text-sm leading-relaxed whitespace-pre-line font-500">{msg.text}</p>
                </div>
                <div className="flex items-center gap-2 pr-1">
                  {msg.reactions?.map((r, i) => (
                    <span key={i} className="bg-white rounded-full px-2 py-0.5 text-[10px] font-700 border border-[#e6eff5] card-shadow">
                      {r.emoji} {r.count}
                    </span>
                  ))}
                  <span className="text-[10px] text-[#6e7881] font-500">{msg.time} ✓✓</span>
                </div>
              </div>
            )
          }
          return (
            <div key={msg.id} className="flex items-start gap-2.5">
              <img src={msg.avatar} alt={msg.sender} className="w-8 h-8 rounded-full shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1 max-w-[78%]">
                <span className="text-[10px] font-700 text-[#6e7881] ml-1">{msg.sender}</span>
                <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-2.5 card-shadow border border-[#e6eff5]">
                  <p className="text-sm text-[#141d21] leading-relaxed whitespace-pre-line font-500">{msg.text}</p>
                </div>
                <div className="flex items-center gap-2 ml-1">
                  {msg.reactions?.map((r, i) => (
                    <span key={i} className="bg-white rounded-full px-2 py-0.5 text-[10px] font-700 border border-[#e6eff5] card-shadow">
                      {r.emoji} {r.count}
                    </span>
                  ))}
                  <span className="text-[10px] text-[#6e7881] font-500">{msg.time}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Input bar */}
      <div className="px-4 py-3 bg-white border-t border-[#f0f5f8] flex items-center gap-2">
        <button className="w-8 h-8 flex items-center justify-center">
          <Paperclip size={18} color="#6e7881" />
        </button>
        <div className="flex-1 flex items-center gap-2 bg-[#f4faff] rounded-full px-4 py-2 border border-[#e6eff5]">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-sm font-500 text-[#141d21] outline-none"
            onKeyDown={e => {
              if (e.key === 'Enter' && input.trim()) {
                setMessages(m => [...m, {
                  id: Date.now(),
                  type: 'me',
                  text: input.trim(),
                  time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                }])
                setInput('')
              }
            }}
          />
          <button><Smile size={16} color="#6e7881" /></button>
        </div>
        <button
          onClick={() => {
            if (input.trim()) {
              setMessages(m => [...m, {
                id: Date.now(),
                type: 'me',
                text: input.trim(),
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
              }])
              setInput('')
            }
          }}
          className="w-10 h-10 rounded-full bg-[#00AEEF] flex items-center justify-center shadow-lg shadow-[#00AEEF]/30"
        >
          <Send size={16} color="white" />
        </button>
      </div>
    </div>
  )
}
