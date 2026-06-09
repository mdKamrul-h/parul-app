import { useState, useRef } from 'react'
import { Search, Bell, Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, MapPin, Image, Tag, X, ChevronDown } from 'lucide-react'

const POST_TAGS = [
  { label: 'Discussion', color: '#FFD700' },
  { label: 'Tips', color: '#00AEEF' },
  { label: 'LOST', color: '#FF4444' },
  { label: 'Found', color: '#27AE60' },
  { label: 'Adoption', color: '#9B59B6' },
  { label: 'Rescue', color: '#FF8C00' },
]

const CIRCLE_FILTERS = [
  { id: 'mine', label: 'My Circle', emoji: '🐾', color: '#00AEEF' },
  { id: 'tips', label: 'Tips', emoji: '💡', color: '#FFD700' },
  { id: 'rabbits', label: 'Rabbits', emoji: '🐰', color: '#E8D5FF' },
  { id: 'hamsters', label: 'Hamsters', emoji: '🐹', color: '#FFE4CC' },
  { id: 'dogs', label: 'Dogs', emoji: '🐶', color: '#D4EDFF' },
]

const POSTS = [
  {
    id: 1,
    user: 'Rabin',
    handle: '@rabin',
    circle: 'Parul',
    circlePill: true,
    location: 'Dhanmondi',
    time: '2h ago',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rabin&backgroundColor=b6e3f4',
    content: 'Parul says hi to everyone! 😄\nShe loves boxes, fish and ignoring me.',
    tag: 'Discussion',
    tagColor: '#FFD700',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop',
    likes: 129,
    comments: 23,
    liked: false,
    saved: false,
  },
  {
    id: 2,
    user: 'Srayoshee',
    handle: '@srayoshee',
    circle: 'Trizon',
    circlePill: true,
    location: 'Gulshan',
    time: 'Just now',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Srayoshee&backgroundColor=ffdfbf',
    content: 'Trizon is missing! He was last seen near the park.\nPlease help us find him. 🙏',
    tag: 'LOST',
    tagColor: '#FF4444',
    image: null,
    likes: 0,
    comments: 5,
    liked: false,
    saved: false,
  },
  {
    id: 3,
    user: 'Mimi',
    handle: '@mimi.loves.pets',
    circle: 'Cat Parents',
    circlePill: true,
    location: 'Mirpur',
    time: '5h ago',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Mimi&backgroundColor=c0aede',
    content: 'Luna had her first vet visit today 🏥 She was so brave! Sharing a few tips for first-time cat owners going to the vet.',
    tag: 'Tips',
    tagColor: '#00AEEF',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&h=300&fit=crop',
    likes: 47,
    comments: 11,
    liked: true,
    saved: true,
  },
]

export default function FeedScreen({ navigate }) {
  const [activeFilter, setActiveFilter] = useState('mine')
  const [posts, setPosts] = useState(POSTS)
  const [showCirclePicker, setShowCirclePicker] = useState(false)
  const [showPetPreview, setShowPetPreview] = useState(false)
  const [showCompose, setShowCompose] = useState(false)
  const feedRef = useRef(null)

  const toggleLike = (id) => {
    setPosts(p => p.map(post =>
      post.id === id
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  const toggleSave = (id) => {
    setPosts(p => p.map(post => post.id === id ? { ...post, saved: !post.saved } : post))
  }

  return (
    <div ref={feedRef} className="flex flex-col min-h-full bg-[#f4faff]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-2 pb-3 bg-[#f4faff] sticky top-0 z-30">
        <button onClick={() => navigate('pawCircleOnboarding')}>
          <img
            src="/parul-logo.png"
            onError={e => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
            alt="Parul"
            className="w-9 h-9"
          />
          <div style={{ display: 'none' }} className="w-9 h-9 rounded-full bg-[#00AEEF] items-center justify-center">
            <span className="text-white font-800 text-sm">P</span>
          </div>
        </button>
        <button
          onClick={() => setShowCirclePicker(!showCirclePicker)}
          className="flex items-center gap-1.5 px-4 py-1.5 bg-white rounded-full border border-[#bdc8d1] card-shadow"
        >
          <span className="font-700 text-[#00658d] text-sm">Parul</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1l4 4 4-4" stroke="#00658d" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <div className="flex items-center gap-3">
          <button className="w-9 h-9 flex items-center justify-center">
            <Search size={20} color="#3e4850" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center relative">
            <Bell size={20} color="#3e4850" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#00AEEF] rounded-full text-white text-[9px] font-800 flex items-center justify-center">3</span>
          </button>
        </div>
      </div>

      {/* Circle Picker Dropdown */}
      {showCirclePicker && (
        <div className="mx-4 mb-2 bg-white rounded-2xl card-shadow border border-[#e6eff5] overflow-hidden z-20 relative">
          {['Paw Circle ✓', 'Dhanmondi Paw Circle', 'Cat Parents', 'Rabbit Lovers', 'Pet Rescue'].map((circle, i) => (
            <button
              key={i}
              onClick={() => setShowCirclePicker(false)}
              className="w-full text-left px-4 py-3 text-sm font-600 text-[#141d21] hover:bg-[#f4faff] flex items-center gap-3 border-b border-[#f0f5f8] last:border-0"
            >
              <span className="w-6 h-6 rounded-full bg-[#00AEEF]/10 flex items-center justify-center text-xs">🐾</span>
              {circle}
            </button>
          ))}
        </div>
      )}

      {/* New Post Bar */}
      <div className="px-4 mb-3">
        <button
          onClick={() => setShowCompose(true)}
          className="w-full flex items-center gap-3 bg-white rounded-full px-4 py-3 card-shadow border border-[#e6eff5] hover:border-[#00AEEF]/40 transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-[#00AEEF]/15 flex items-center justify-center">
            <span className="text-[#00AEEF] font-800 text-xs">+</span>
          </div>
          <span className="text-[#6e7881] text-sm font-500">What's on your mind?</span>
        </button>
      </div>

      {/* Circle Filter Chips */}
      <div className="flex gap-2.5 px-4 pb-3 overflow-x-auto scrollbar-none">
        {CIRCLE_FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`flex flex-col items-center gap-1 shrink-0 transition-all`}
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all ${
                activeFilter === f.id
                  ? 'ring-2 ring-[#00AEEF] ring-offset-2 scale-105'
                  : 'opacity-80'
              }`}
              style={{ background: f.color + '28', border: `2px solid ${activeFilter === f.id ? '#00AEEF' : f.color + '50'}` }}
            >
              {f.emoji}
            </div>
            <span className={`text-[10px] font-700 ${activeFilter === f.id ? 'text-[#00AEEF]' : 'text-[#6e7881]'}`}>
              {f.label}
            </span>
          </button>
        ))}
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-3 px-4 pb-6">
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-2xl card-shadow border border-[#e6eff5] overflow-hidden">
            {/* Post header */}
            <div className="flex items-start justify-between px-4 pt-4 pb-2">
              <div className="flex items-center gap-3">
                <button onClick={() => setShowPetPreview(!showPetPreview)}>
                  <img
                    src={post.avatar}
                    alt={post.user}
                    className="w-10 h-10 rounded-full bg-[#f0f9ff] border-2 border-[#00AEEF]/20"
                  />
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-700 text-sm text-[#141d21]">{post.user}</span>
                    {post.circlePill && (
                      <span className="px-2 py-0.5 rounded-full bg-[#00AEEF]/10 text-[#00658d] text-[10px] font-700">
                        {post.circle} ›
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#6e7881] font-500">
                    <span>{post.time}</span>
                    <span>·</span>
                    <MapPin size={10} />
                    <span>{post.location}</span>
                  </div>
                </div>
              </div>
              <button className="p-1">
                <MoreHorizontal size={18} color="#6e7881" />
              </button>
            </div>

            {/* Content */}
            <div className="px-4 pb-2">
              <p className="text-sm text-[#141d21] leading-relaxed font-500 whitespace-pre-line">
                {post.content}
              </p>
            </div>

            {/* Tag */}
            {post.tag && (
              <div className="px-4 pb-2">
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-700 text-white"
                  style={{ background: post.tagColor }}
                >
                  {post.tag}
                </span>
              </div>
            )}

            {/* Image */}
            {post.image && (
              <div className="mx-4 mb-3 rounded-xl overflow-hidden">
                <img src={post.image} alt="post" className="w-full h-44 object-cover" />
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-[#f0f5f8]">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className="flex items-center gap-1.5"
                >
                  <Heart
                    size={18}
                    color={post.liked ? '#FF4444' : '#6e7881'}
                    fill={post.liked ? '#FF4444' : 'none'}
                  />
                  <span className="text-xs font-700 text-[#6e7881]">{post.likes}</span>
                </button>
                <button className="flex items-center gap-1.5">
                  <MessageCircle size={18} color="#6e7881" />
                  <span className="text-xs font-700 text-[#6e7881]">{post.comments}</span>
                </button>
                <button>
                  <Share2 size={18} color="#6e7881" />
                </button>
              </div>
              <button onClick={() => toggleSave(post.id)}>
                <Bookmark
                  size={18}
                  color={post.saved ? '#00AEEF' : '#6e7881'}
                  fill={post.saved ? '#00AEEF' : 'none'}
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Compose Post Sheet */}
      {showCompose && (
        <ComposeSheet
          onClose={() => setShowCompose(false)}
          onPost={(newPost) => {
            setPosts(p => [newPost, ...p])
            setShowCompose(false)
            setTimeout(() => feedRef.current?.scrollTo({ top: 0, behavior: 'smooth' }), 50)
          }}
        />
      )}

      {/* Pet Quick Profile Popup */}
      {showPetPreview && (
        <div
          className="absolute inset-0 bg-black/40 z-40 flex items-end"
          onClick={() => setShowPetPreview(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-[#bdc8d1] rounded-full mx-auto mb-4" />
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80&h=80&fit=crop"
                alt="Parul"
                className="w-16 h-16 rounded-full object-cover border-3 border-[#00AEEF]/30"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-800 text-lg text-[#141d21]">Parul</span>
                  <span className="text-[#00AEEF] text-sm">✓</span>
                </div>
                <p className="text-xs text-[#6e7881] font-500">Cat companion</p>
                <p className="text-xs text-[#6e7881] mt-0.5">@parul</p>
              </div>
            </div>
            <p className="text-sm text-[#3e4850] mb-4 font-500">
              Loves boxes, fish, and quiet corners. 🐟
            </p>
            <div className="grid grid-cols-4 gap-3 mb-4 text-center">
              {[['1.2K', 'Followers'], ['3.8K', 'Pawprints'], ['860', 'Treats'], ['47', 'Posts']].map(([v, l]) => (
                <div key={l}>
                  <p className="font-800 text-[#141d21] text-base">{v}</p>
                  <p className="text-[10px] text-[#6e7881] font-600">{l}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { setShowPetPreview(false); navigate('petProfile') }}
                className="flex-1 py-3 rounded-full border-2 border-[#00AEEF] text-[#00AEEF] font-700 text-sm"
              >
                View Profile
              </button>
              <button className="flex-1 py-3 rounded-full bg-[#00AEEF] text-white font-700 text-sm">
                Give Treat 🍪
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ComposeSheet({ onClose, onPost }) {
  const [text, setText] = useState('')
  const [selectedTag, setSelectedTag] = useState(null)
  const [selectedCircle, setSelectedCircle] = useState('My Circle')
  const [showTagPicker, setShowTagPicker] = useState(false)
  const [showCirclePicker, setShowCirclePicker] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [showImageInput, setShowImageInput] = useState(false)

  const circles = ['My Circle', 'Dhanmondi Paw Circle', 'Cat Parents', 'Rabbit Lovers']

  const handlePost = () => {
    if (!text.trim()) return
    const tag = selectedTag || POST_TAGS.find(t => t.label === 'Discussion')
    onPost({
      id: Date.now(),
      user: 'Rabin',
      handle: '@rabin',
      circle: selectedCircle,
      circlePill: true,
      location: 'Dhanmondi',
      time: 'Just now',
      avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rabin&backgroundColor=b6e3f4',
      content: text.trim(),
      tag: tag.label,
      tagColor: tag.color,
      image: imageUrl.trim() || null,
      likes: 0,
      comments: 0,
      liked: false,
      saved: false,
    })
  }

  return (
    <div
      className="absolute inset-0 bg-black/50 z-50 flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-3xl flex flex-col"
        style={{ maxHeight: '88%' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-[#bdc8d1] rounded-full mx-auto mt-3 mb-1 shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#f0f5f8] shrink-0">
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#f4faff]">
            <X size={18} color="#6e7881" />
          </button>
          <span className="font-700 text-sm text-[#141d21]">New Post</span>
          <button
            onClick={handlePost}
            disabled={!text.trim()}
            className={`px-5 py-2 rounded-full text-sm font-700 transition-all ${
              text.trim()
                ? 'bg-[#00AEEF] text-white shadow-md shadow-[#00AEEF]/25'
                : 'bg-[#e6eff5] text-[#bdc8d1]'
            }`}
          >
            Post
          </button>
        </div>

        <div className="overflow-y-auto scrollbar-none flex-1">
          {/* Author + circle selector */}
          <div className="flex items-center gap-3 px-5 pt-4 pb-2">
            <img
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=Rabin&backgroundColor=b6e3f4"
              alt="You"
              className="w-10 h-10 rounded-full shrink-0"
            />
            <button
              onClick={() => setShowCirclePicker(!showCirclePicker)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00AEEF]/10 rounded-full"
            >
              <span className="text-xs font-700 text-[#00658d]">{selectedCircle}</span>
              <ChevronDown size={12} color="#00658d" />
            </button>
          </div>

          {/* Circle picker dropdown */}
          {showCirclePicker && (
            <div className="mx-5 mb-2 bg-white rounded-xl border border-[#e6eff5] card-shadow overflow-hidden">
              {circles.map(c => (
                <button
                  key={c}
                  onClick={() => { setSelectedCircle(c); setShowCirclePicker(false) }}
                  className={`w-full text-left px-4 py-2.5 text-sm font-600 border-b border-[#f0f5f8] last:border-0 ${
                    selectedCircle === c ? 'text-[#00AEEF] bg-[#f0f9ff]' : 'text-[#141d21]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* Text input */}
          <textarea
            autoFocus
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Share something with your circle..."
            className="w-full px-5 py-2 text-sm text-[#141d21] font-500 bg-transparent outline-none resize-none leading-relaxed"
            rows={5}
          />

          {/* Image preview */}
          {imageUrl && (
            <div className="mx-5 mb-3 rounded-xl overflow-hidden relative">
              <img src={imageUrl} alt="preview" className="w-full h-40 object-cover" />
              <button
                onClick={() => { setImageUrl(''); setShowImageInput(false) }}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center"
              >
                <X size={12} color="white" />
              </button>
            </div>
          )}

          {/* Image URL input */}
          {showImageInput && !imageUrl && (
            <div className="mx-5 mb-3 flex gap-2">
              <input
                type="url"
                placeholder="Paste image URL..."
                className="flex-1 bg-[#f4faff] rounded-xl px-3 py-2 text-sm font-500 text-[#141d21] outline-none border border-[#e6eff5] focus:border-[#00AEEF]"
                onKeyDown={e => {
                  if (e.key === 'Enter') setImageUrl(e.target.value)
                }}
              />
              <button
                onClick={e => {
                  const input = e.target.closest('div').querySelector('input')
                  if (input.value) setImageUrl(input.value)
                }}
                className="px-3 py-2 bg-[#00AEEF] text-white text-xs font-700 rounded-xl"
              >
                Add
              </button>
            </div>
          )}

          {/* Tag selector */}
          <div className="px-5 pb-2">
            <p className="text-[10px] font-700 text-[#6e7881] uppercase tracking-wide mb-2">Tag your post</p>
            <div className="flex flex-wrap gap-2">
              {POST_TAGS.map(t => (
                <button
                  key={t.label}
                  onClick={() => setSelectedTag(selectedTag?.label === t.label ? null : t)}
                  className="px-3 py-1.5 rounded-full text-xs font-700 transition-all border-2"
                  style={{
                    background: selectedTag?.label === t.label ? t.color : 'transparent',
                    borderColor: t.color,
                    color: selectedTag?.label === t.label ? 'white' : t.color,
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-1 px-5 py-3 border-t border-[#f0f5f8] shrink-0">
          <button
            onClick={() => { setShowImageInput(!showImageInput); setShowTagPicker(false) }}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#f4faff]"
          >
            <Image size={18} color={showImageInput ? '#00AEEF' : '#6e7881'} />
          </button>
          <button
            onClick={() => setShowTagPicker(!showTagPicker)}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#f4faff]"
          >
            <Tag size={18} color={selectedTag ? '#00AEEF' : '#6e7881'} />
          </button>
          <span className="ml-auto text-xs text-[#6e7881] font-500">{text.length}/500</span>
        </div>
      </div>
    </div>
  )
}
