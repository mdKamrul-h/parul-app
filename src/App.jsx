import { useState } from 'react'
import MobileShell from './components/MobileShell'
import FeedScreen from './screens/FeedScreen'
import CirclesScreen from './screens/CirclesScreen'
import CreateCircleScreen from './screens/CreateCircleScreen'
import ManageCirclesScreen from './screens/ManageCirclesScreen'
import CircleChatScreen from './screens/CircleChatScreen'
import CircleInfoScreen from './screens/CircleInfoScreen'
import CircleMembersScreen from './screens/CircleMembersScreen'
import CircleSettingsScreen from './screens/CircleSettingsScreen'
import ProfileScreen from './screens/ProfileScreen'
import ReviewsSafetyScreen from './screens/ReviewsSafetyScreen'
import AdoptedScreen from './screens/AdoptedScreen'
import RescuesScreen from './screens/RescuesScreen'
import SuccessfulAdoptionsScreen from './screens/SuccessfulAdoptionsScreen'
import PawCircleOnboardingScreen from './screens/PawCircleOnboardingScreen'
import PetProfileScreen from './screens/PetProfileScreen'

const SCREENS = {
  feed: FeedScreen,
  circles: CirclesScreen,
  createCircle: CreateCircleScreen,
  manageCircles: ManageCirclesScreen,
  circleChat: CircleChatScreen,
  circleInfo: CircleInfoScreen,
  circleMembers: CircleMembersScreen,
  circleSettings: CircleSettingsScreen,
  profile: ProfileScreen,
  reviews: ReviewsSafetyScreen,
  adopted: AdoptedScreen,
  rescues: RescuesScreen,
  successfulAdoptions: SuccessfulAdoptionsScreen,
  pawCircleOnboarding: PawCircleOnboardingScreen,
  petProfile: PetProfileScreen,
}

export default function App() {
  const [screen, setScreen] = useState('feed')
  const [navTab, setNavTab] = useState('feed')
  const [screenProps, setScreenProps] = useState({})

  const navigate = (to, props = {}) => {
    setScreen(to)
    setScreenProps(props)
    if (['feed', 'circles', 'manageCircles', 'profile'].includes(to)) {
      setNavTab(to === 'manageCircles' ? 'circles' : to)
    }
  }

  const Screen = SCREENS[screen] || FeedScreen

  return (
    <div className="flex items-start justify-center min-h-screen w-full py-0 md:py-8 gap-6">
      <MobileShell navTab={navTab} onNav={navigate}>
        <Screen navigate={navigate} {...screenProps} />
      </MobileShell>

      {/* Screen picker panel */}
      <div className="hidden md:flex flex-col gap-2 mt-8 bg-white rounded-2xl p-4 shadow-lg border border-slate-100 w-52 shrink-0">
        <p className="text-xs font-700 text-slate-400 uppercase tracking-widest mb-1">Screens</p>
        {Object.keys(SCREENS).map(key => (
          <button
            key={key}
            onClick={() => navigate(key)}
            className={`text-left text-sm px-3 py-2 rounded-xl transition-all font-600 ${
              screen === key
                ? 'bg-[#00AEEF] text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            {key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
          </button>
        ))}
      </div>
    </div>
  )
}
