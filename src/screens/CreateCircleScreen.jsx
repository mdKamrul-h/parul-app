import { useState } from 'react'
import { ArrowLeft, Bell, MapPin, ChevronDown, Lock, Globe, Check, Link, Copy, X } from 'lucide-react'

const STEPS = ['Basic Info', 'Privacy', 'Rules', 'Invite', 'Done']

const CATEGORY_OPTIONS = ['Dog Lovers', 'Cat Parents', 'Rabbit Care', 'Hamster Club', 'Bird Watchers', 'General Pets', 'Rescue & Rehome']

const SUGGESTED_INVITES = [
  { name: 'Riya', handle: '@riya.paws', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Riya&backgroundColor=ffdfbf', checked: true },
  { name: 'Aman', handle: '@aman.dogdad', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Aman&backgroundColor=b6e3f4', checked: true },
  { name: 'Mimi', handle: '@mimi.loves.pets', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Mimi&backgroundColor=c0aede', checked: false },
  { name: 'Buddy Mama', handle: '@buddymama', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=BuddyMama&backgroundColor=ffc0cb', checked: true },
  { name: 'Cat Uncle', handle: '@cat.uncle', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=CatUncle&backgroundColor=d1f4c3', checked: false },
]

const RULES = [
  { icon: '🤍', text: 'Be kind and respectful' },
  { icon: '🏷️', text: 'No selling without permission' },
  { icon: '💬', text: 'Keep chats and messages pet-related' },
  { icon: '🚫', text: 'No bullying or spam' },
]

export default function CreateCircleScreen({ navigate }) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: 'Golden Paws Dhaka',
    category: 'Dog Lovers',
    location: 'Dhanmondi, Dhaka',
    description: 'A friendly community for dog lovers in Dhanmondi. Let\'s share tips, organize meets, and make happy memories together!',
    privacy: 'private',
    joinApproval: true,
    chatPermissions: 'All members',
    adminTools: 'Only creator for now',
    welcomeMessage: 'Welcome to Golden Paws Dhaka! Share pet tips, arrange meetups, and support each other with kindness.',
  })
  const [invites, setInvites] = useState(SUGGESTED_INVITES)
  const [showCategoryPicker, setShowCategoryPicker] = useState(false)
  const [createdDone, setCreatedDone] = useState(false)

  if (createdDone) return <CircleCreatedScreen navigate={navigate} circleName={form.name} />

  return (
    <div className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <button
          onClick={() => step > 0 ? setStep(step - 1) : navigate('circles')}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white card-shadow"
        >
          <ArrowLeft size={18} color="#141d21" />
        </button>
        <span className="font-700 text-[#141d21] text-base">Create Circle</span>
        <button className="w-9 h-9 flex items-center justify-center">
          <Bell size={20} color="#3e4850" />
        </button>
      </div>

      {/* Step Indicators */}
      <div className="flex items-center justify-center gap-2 px-5 mb-6">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`transition-all rounded-full ${
              i === step
                ? 'w-6 h-2.5 bg-[#00AEEF]'
                : i < step
                ? 'w-2.5 h-2.5 bg-[#00AEEF]/50'
                : 'w-2.5 h-2.5 bg-[#bdc8d1]'
            }`}
          />
        ))}
      </div>
      <p className="text-center text-xs text-[#6e7881] font-600 mb-4">
        Step {step + 1} of {STEPS.length}
      </p>

      <div className="flex-1 overflow-y-auto scrollbar-none px-5 pb-6">
        {step === 0 && <StepBasicInfo form={form} setForm={setForm} showCategoryPicker={showCategoryPicker} setShowCategoryPicker={setShowCategoryPicker} />}
        {step === 1 && <StepPrivacy form={form} setForm={setForm} />}
        {step === 2 && <StepRules form={form} setForm={setForm} />}
        {step === 3 && <StepInvite invites={invites} setInvites={setInvites} circleName={form.name} />}

        <div className="flex gap-3 mt-6">
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 py-4 rounded-full border-2 border-[#bdc8d1] text-[#3e4850] font-700 text-sm"
            >
              Back
            </button>
          )}
          <button
            onClick={() => {
              if (step < STEPS.length - 2) setStep(step + 1)
              else if (step === 3) setCreatedDone(true)
            }}
            className="flex-1 py-4 rounded-full bg-[#00AEEF] text-white font-700 text-sm shadow-lg shadow-[#00AEEF]/25"
          >
            {step === 3 ? 'Create Circle' : 'Next'}
          </button>
        </div>
        {step === 3 && (
          <button
            onClick={() => setCreatedDone(true)}
            className="w-full py-3 text-[#6e7881] font-600 text-sm mt-2"
          >
            Skip
          </button>
        )}
      </div>
    </div>
  )
}

function StepBasicInfo({ form, setForm, showCategoryPicker, setShowCategoryPicker }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-800 text-xl text-[#141d21]">Basic Info</h2>

      <div>
        <label className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-1.5 block">Circle name</label>
        <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-[#e6eff5] card-shadow">
          <span className="text-base">🐾</span>
          <input
            className="flex-1 text-sm font-600 text-[#141d21] bg-transparent outline-none"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Circle name"
          />
        </div>
      </div>

      <div className="relative">
        <label className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-1.5 block">Category</label>
        <button
          onClick={() => setShowCategoryPicker(!showCategoryPicker)}
          className="w-full flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-[#e6eff5] card-shadow"
        >
          <span className="text-base">👥</span>
          <span className="flex-1 text-left text-sm font-600 text-[#141d21]">{form.category}</span>
          <ChevronDown size={16} color="#6e7881" />
        </button>
        {showCategoryPicker && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl card-shadow border border-[#e6eff5] z-20 overflow-hidden">
            {CATEGORY_OPTIONS.map(opt => (
              <button
                key={opt}
                className="w-full text-left px-4 py-3 text-sm font-600 text-[#141d21] hover:bg-[#f4faff] border-b border-[#f0f5f8] last:border-0"
                onClick={() => { setForm({ ...form, category: opt }); setShowCategoryPicker(false) }}
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <label className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-1.5 block">Location</label>
        <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-[#e6eff5] card-shadow">
          <MapPin size={16} color="#00AEEF" />
          <input
            className="flex-1 text-sm font-600 text-[#141d21] bg-transparent outline-none"
            value={form.location}
            onChange={e => setForm({ ...form, location: e.target.value })}
            placeholder="City, Area"
          />
          <MapPin size={16} color="#FF8C00" />
        </div>
      </div>

      <div>
        <label className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-1.5 block">Short description</label>
        <div className="bg-white rounded-xl px-4 pt-3 pb-2 border border-[#e6eff5] card-shadow">
          <div className="flex items-start gap-2">
            <span className="text-base mt-0.5">💬</span>
            <textarea
              className="flex-1 text-sm font-500 text-[#141d21] bg-transparent outline-none resize-none leading-relaxed"
              rows={3}
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              maxLength={150}
              placeholder="Describe your circle..."
            />
          </div>
          <p className="text-right text-[10px] text-[#6e7881] mt-1">{form.description.length}/150</p>
        </div>
      </div>
    </div>
  )
}

function StepPrivacy({ form, setForm }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-800 text-xl text-[#141d21]">Privacy & Access</h2>

      <div>
        <p className="text-sm font-700 text-[#141d21] mb-1">Privacy</p>
        <p className="text-xs text-[#6e7881] mb-3">Decide who can discover and view this circle.</p>
        <div className="flex gap-3">
          {['private', 'public'].map(type => (
            <button
              key={type}
              onClick={() => setForm({ ...form, privacy: type })}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                form.privacy === type
                  ? 'border-[#00AEEF] bg-[#00AEEF]/8'
                  : 'border-[#e6eff5] bg-white'
              }`}
            >
              {type === 'private' ? <Lock size={16} color={form.privacy === type ? '#00AEEF' : '#6e7881'} /> : <Globe size={16} color={form.privacy === type ? '#00AEEF' : '#6e7881'} />}
              <span className={`text-sm font-700 capitalize ${form.privacy === type ? 'text-[#00AEEF]' : 'text-[#6e7881]'}`}>
                {type}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Toggle rows */}
      <div className="bg-white rounded-2xl divide-y divide-[#f0f5f8] card-shadow border border-[#e6eff5]">
        <div className="flex items-center justify-between px-4 py-4">
          <div>
            <p className="text-sm font-700 text-[#141d21]">Join approval</p>
            <p className="text-xs text-[#6e7881] mt-0.5">Approve new members before they join.</p>
          </div>
          <button
            onClick={() => setForm({ ...form, joinApproval: !form.joinApproval })}
            className={`w-12 h-6 rounded-full transition-colors ${form.joinApproval ? 'bg-[#00AEEF]' : 'bg-[#bdc8d1]'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform mx-0.5 ${form.joinApproval ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        {[
          { label: 'Chat permissions', sub: 'Choose who can send messages in the circle chat.', value: form.chatPermissions },
          { label: 'Admin tools', sub: 'Set who can manage members, messages, and settings.', value: form.adminTools },
        ].map(item => (
          <div key={item.label} className="flex items-center justify-between px-4 py-4">
            <div>
              <p className="text-sm font-700 text-[#141d21]">{item.label}</p>
              <p className="text-xs text-[#6e7881] mt-0.5">{item.sub}</p>
            </div>
            <button className="flex items-center gap-1.5 bg-[#f4faff] rounded-lg px-3 py-1.5">
              <span className="text-xs font-600 text-[#3e4850]">{item.value}</span>
              <ChevronDown size={12} color="#6e7881" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function StepRules({ form, setForm }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#00AEEF]/10 flex items-center justify-center">
          <span className="text-xl">🛡️</span>
        </div>
        <h2 className="font-800 text-xl text-[#141d21]">Rules & Welcome</h2>
      </div>

      <div>
        <p className="text-sm font-700 text-[#141d21] mb-3">Circle rules</p>
        <div className="flex flex-col gap-2">
          {RULES.map((rule, i) => (
            <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 card-shadow border border-[#e6eff5]">
              <span className="text-lg">{rule.icon}</span>
              <span className="text-sm font-600 text-[#3e4850]">{rule.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-700 text-[#141d21] mb-2">Welcome message</p>
        <div className="bg-white rounded-xl px-4 pt-3 pb-2 border border-[#e6eff5] card-shadow">
          <textarea
            className="w-full text-sm font-500 text-[#3e4850] bg-transparent outline-none resize-none leading-relaxed"
            rows={4}
            value={form.welcomeMessage}
            onChange={e => setForm({ ...form, welcomeMessage: e.target.value })}
            maxLength={250}
          />
          <p className="text-right text-[10px] text-[#6e7881]">{form.welcomeMessage.length}/250</p>
        </div>
      </div>
    </div>
  )
}

function StepInvite({ invites, setInvites, circleName }) {
  const slug = circleName.toLowerCase().replace(/\s+/g, '')
  const link = `pawcircle.app/invite/${slug}`

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#9B59B6]/10 flex items-center justify-center">
          <span className="text-xl">👥</span>
        </div>
        <div>
          <h2 className="font-800 text-xl text-[#141d21]">Invite Members</h2>
          <p className="text-xs text-[#6e7881] font-500">Invite friends and fellow pet lovers to join.</p>
        </div>
      </div>

      {/* Invite link */}
      <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-[#e6eff5] card-shadow">
        <Link size={14} color="#6e7881" />
        <span className="flex-1 text-xs font-600 text-[#3e4850] truncate">{link}</span>
        <button className="px-3 py-1.5 rounded-lg bg-[#00AEEF] text-white text-xs font-700">
          Copy link
        </button>
      </div>
      <p className="text-[11px] text-[#6e7881] font-500 flex items-center gap-1.5 -mt-3">
        <span>🔗</span> Anyone with this link can request to join.
      </p>

      {/* Suggested invites */}
      <div>
        <p className="text-xs font-700 text-[#6e7881] uppercase tracking-wide mb-2">Suggested invites</p>
        <div className="flex flex-col gap-2">
          {invites.map((person, i) => (
            <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 card-shadow border border-[#e6eff5]">
              <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-700 text-[#141d21]">{person.name}</p>
                <p className="text-xs text-[#6e7881] font-500">{person.handle}</p>
              </div>
              <button
                onClick={() => {
                  const next = [...invites]
                  next[i] = { ...person, checked: !person.checked }
                  setInvites(next)
                }}
                className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                  person.checked ? 'bg-[#00AEEF] border-[#00AEEF]' : 'border-[#bdc8d1]'
                }`}
              >
                {person.checked && <Check size={12} color="white" strokeWidth={3} />}
              </button>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-[#6e7881] font-500 flex items-center gap-1.5">
        <span>👥</span> You can always invite more later.
      </p>
    </div>
  )
}

function CircleCreatedScreen({ navigate, circleName }) {
  return (
    <div className="flex flex-col items-center min-h-full bg-[#f4faff] px-5 pt-6 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-6">
        <div className="w-9" />
        <span className="font-700 text-[#00AEEF] text-base">Circle Created</span>
        <button className="w-9 h-9 flex items-center justify-center">
          <Bell size={20} color="#3e4850" />
        </button>
      </div>

      {/* Success icon */}
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-full bg-[#f0f9ff] border-4 border-[#00AEEF]/20 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-[#00AEEF]/10 flex items-center justify-center">
            <span className="text-3xl">🐾</span>
          </div>
        </div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#00AEEF] border-2 border-white flex items-center justify-center">
          <Check size={14} color="white" strokeWidth={3} />
        </div>
      </div>

      <h2 className="font-800 text-xl text-[#141d21] text-center mb-1">{circleName} is ready!</h2>
      <p className="text-sm text-[#6e7881] font-500 text-center mb-6">Your circle has been created successfully.</p>

      {/* Circle details card */}
      <div className="w-full bg-white rounded-2xl p-4 card-shadow border border-[#e6eff5] mb-5">
        {[
          { icon: '🐾', label: 'Circle name', value: circleName },
          { icon: '👥', label: 'Category', value: 'Dog Lovers' },
          { icon: '📍', label: 'Location', value: 'Dhanmondi, Dhaka' },
          { icon: '🔒', label: 'Privacy', value: 'Private · Join approval on' },
          { icon: '👤', label: 'Members', value: null, avatars: true },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 py-2.5 border-b border-[#f0f5f8] last:border-0">
            <span className="text-base w-5 text-center">{item.icon}</span>
            <div className="flex-1">
              <p className="text-[10px] font-700 text-[#6e7881] uppercase tracking-wide">{item.label}</p>
              {item.avatars ? (
                <div className="flex mt-0.5">
                  {['Rabin', 'Riya', 'Aman', 'BuddyMama'].map((seed, j) => (
                    <img key={j} src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4`} className="w-6 h-6 rounded-full border-2 border-white" style={{ marginLeft: j > 0 ? -6 : 0 }} />
                  ))}
                  <div className="w-6 h-6 rounded-full bg-[#e6eff5] border-2 border-white flex items-center justify-center text-[8px] font-700 text-[#6e7881]" style={{ marginLeft: -6 }}>+2</div>
                </div>
              ) : (
                <p className="text-sm font-600 text-[#141d21]">{item.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex gap-3 w-full mb-5">
        {[
          { icon: '💬', label: 'Open Chat', sub: 'Start chatting with your circle', color: '#00AEEF' },
          { icon: 'ℹ️', label: 'View Circle Info', sub: 'See details, rules & settings', color: '#6e7881' },
          { icon: '📣', label: 'Invite More', sub: 'Grow your community of dog lovers', color: '#9B59B6' },
        ].map((action, i) => (
          <button
            key={i}
            onClick={() => {
              if (i === 0) navigate('circleChat')
              else if (i === 1) navigate('circleInfo')
            }}
            className="flex-1 bg-white rounded-2xl p-3 card-shadow border border-[#e6eff5] flex flex-col items-center gap-1.5"
          >
            <span className="text-xl">{action.icon}</span>
            <p className="text-[10px] font-700 text-[#141d21] text-center leading-tight">{action.label}</p>
            <p className="text-[9px] text-[#6e7881] text-center leading-tight">{action.sub}</p>
          </button>
        ))}
      </div>

      {/* Creator tools */}
      <div className="w-full bg-white rounded-2xl card-shadow border border-[#e6eff5] overflow-hidden mb-5">
        <p className="px-4 pt-3 pb-2 text-xs font-700 text-[#6e7881] uppercase tracking-wide">Creator tools</p>
        {['Edit circle', 'Manage members', 'Pending requests'].map((item, i) => (
          <button key={i} className="w-full flex items-center justify-between px-4 py-3 border-t border-[#f0f5f8] hover:bg-[#f4faff]">
            <span className="text-sm font-600 text-[#141d21]">{item}</span>
            <div className="flex items-center gap-2">
              {i === 2 && <span className="w-5 h-5 rounded-full bg-[#FF8C00] text-white text-[9px] font-800 flex items-center justify-center">3</span>}
              <svg width="8" height="13" viewBox="0 0 8 13" fill="none"><path d="M1.5 1.5l5 5-5 5" stroke="#bdc8d1" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={() => navigate('circleChat')}
        className="w-full py-4 rounded-full bg-[#00AEEF] text-white font-700 text-base shadow-lg shadow-[#00AEEF]/25"
      >
        Go to Circle
      </button>
    </div>
  )
}
