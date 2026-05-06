import { useState } from 'react'
import PhoneScreen from './screens/PhoneScreen'
import OTPScreen from './screens/OTPScreen'
import LocationScreen from './screens/LocationScreen'
import LocationConfirmScreen from './screens/LocationConfirmScreen'
import OfferScreen from './screens/OfferScreen'
import HomeScreen from './screens/HomeScreen'
import OrderConfirmationScreen from './screens/OrderConfirmationScreen'
import AssigningExpertScreen from './screens/AssigningExpertScreen'
import BookingDetailsScreen from './screens/BookingDetailsScreen'
import AddressInputScreen from './screens/AddressInputScreen'

export default function App() {
  const [screen, setScreen] = useState('phone')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState({ primary: '', full: '' })
  const [sheetState, setSheetState] = useState(null)
  const [duration, setDuration] = useState(30)
  const [expertOnWay, setExpertOnWay] = useState(null)
  const [amount] = useState('1')
  const [paymentMethod] = useState({
    label: 'HDFC Credit',
    descriptor: '•••• 5176 | CVV Less',
  })

  if (screen === 'otp') {
    return (
      <OTPScreen
        phone={phone}
        onBack={() => setScreen('phone')}
        onEdit={() => setScreen('phone')}
        onSuccess={() => setScreen('location')}
      />
    )
  }

  if (screen === 'location') {
    return (
      <LocationScreen
        onConfirm={(addr) => { setAddress(addr); setScreen('locationConfirm') }}
      />
    )
  }

  if (screen === 'locationConfirm') {
    return (
      <LocationConfirmScreen
        address={address}
        onChangeAddress={() => setScreen('location')}
        onComplete={() => setScreen('offer')}
      />
    )
  }

  if (screen === 'offer') {
    return (
      <OfferScreen
        address={address}
        onSkip={() => setScreen('home')}
        onBook={() => { setScreen('home'); setSheetState('auto-confirm') }}
      />
    )
  }

  if (screen === 'home') {
    return (
      <HomeScreen
        address={address}
        sheetState={sheetState}
        onSheetStateChange={setSheetState}
        duration={duration}
        onDurationChange={setDuration}
        onConfirmed={() => { setSheetState(null); setScreen(s => s === 'home' ? 'orderConfirmation' : s) }}
        expertOnWay={expertOnWay}
        amount={amount}
        onExpertStripClick={() => setScreen('bookingDetails')}
        onChangeAddress={() => { setSheetState(null); setScreen('location') }}
      />
    )
  }

  if (screen === 'orderConfirmation') {
    return (
      <OrderConfirmationScreen
        address={address}
        amount={amount}
        paymentMethod={paymentMethod}
        onGoHome={() => setScreen('home')}
        onComplete={() => setScreen(s => s === 'orderConfirmation' ? 'assigningExpert' : s)}
      />
    )
  }

  if (screen === 'assigningExpert') {
    return (
      <AssigningExpertScreen
        onGoHome={() => setScreen('home')}
        onExpertAssigned={() => setScreen(s => s === 'assigningExpert' ? 'addressInput' : s)}
      />
    )
  }

  if (screen === 'addressInput') {
    return (
      <AddressInputScreen
        address={address}
        assignedExpert={{ name: 'KAVAN SHREE', eta: '1:10 pm', avatar: '/images/hero-person.png', otp: '465' }}
        onSave={(data) => {
          setAddress({
            primary: data.line1,
            full: [data.line1, data.line2, data.line3].filter(Boolean).join(', '),
            line1: data.line1,
            line2: data.line2,
            line3: data.line3,
          })
          setExpertOnWay({ name: 'KAVAN SHREE', avatar: '/images/hero-person.png', otp: '465' })
          setScreen('home')
        }}
        onBack={() => setScreen('assigningExpert')}
      />
    )
  }

  if (screen === 'bookingDetails') {
    return (
      <BookingDetailsScreen
        address={address}
        duration={duration}
        assignedExpert={{ name: 'KAVAN SHREE', eta: '1:10 pm', avatar: '/images/hero-person.png' }}
        onBack={() => {
          setExpertOnWay({ name: 'KAVAN SHREE', avatar: '/images/hero-person.png', otp: '465' })
          setScreen('home')
        }}
      />
    )
  }

  return (
    <PhoneScreen
      initialPhone={phone}
      onProceed={(p) => { setPhone(p); setScreen('otp') }}
    />
  )
}
