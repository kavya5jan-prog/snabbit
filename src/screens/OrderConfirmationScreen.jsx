import { useState, useEffect, useRef } from 'react'
import styles from './OrderConfirmationScreen.module.css'

function CheckIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path
        d="M8 16.5L13.5 22L24 11"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MastercardIcon() {
  return (
    <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
      <ellipse cx="14" cy="12" rx="11" ry="11" fill="#EB001B" />
      <ellipse cx="24" cy="12" rx="11" ry="11" fill="#F79E1B" opacity="0.9" />
      <ellipse cx="19" cy="12" rx="5.5" ry="11" fill="#FF5F00" />
    </svg>
  )
}

function ChevronDownSmall() {
  return (
    <svg width="9" height="6" viewBox="0 0 10 7" fill="none">
      <path d="M1 1L5 6L9 1" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#3a7d44" strokeWidth="1.8" />
      <path d="M12 7v5l3 3" stroke="#3a7d44" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" stroke="#3a7d44" strokeWidth="1.8" fill="none" />
      <circle cx="12" cy="9" r="2.5" stroke="#3a7d44" strokeWidth="1.8" fill="none" />
    </svg>
  )
}

function WalletIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="6" width="20" height="13" rx="3" stroke="#3a7d44" strokeWidth="1.8" />
      <path d="M2 11h20" stroke="#3a7d44" strokeWidth="1.8" />
    </svg>
  )
}

export default function OrderConfirmationScreen({ address, amount, paymentMethod, onGoHome, onComplete }) {
  const [mounted, setMounted] = useState(false)
  const [exiting, setExiting] = useState(false)
  const [cardVisible, setCardVisible] = useState(false)
  const firedRef = useRef(false)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const t = setTimeout(() => setCardVisible(true), 1000)
    return () => clearTimeout(t)
  }, [mounted])

  useEffect(() => {
    if (!mounted || !onComplete) return
    const t = setTimeout(() => {
      if (firedRef.current) return
      firedRef.current = true
      setExiting(true)
      setTimeout(() => onComplete(), 300)
    }, 2000)
    return () => clearTimeout(t)
  }, [mounted])

  function handleGoHome() {
    setExiting(true)
    setTimeout(() => onGoHome?.(), 300)
  }

  return (
    <div className={`${styles.shell} ${mounted ? styles.shellVisible : ''} ${exiting ? styles.shellExiting : ''}`}>

      {/* CENTER GROUP: confirmation content + payment card as one visual unit */}
      <div className={styles.centerGroup}>
        <div className={styles.centerContent}>
          <div className={styles.successOuter}>
            <div className={styles.successInner}>
              <CheckIcon />
            </div>
          </div>
          <h1 className={styles.title}>Booking Confirmed</h1>
          <p className={styles.subtitle}>
            Service Location : {(address?.primary || 'Your location').split(',')[0].trim()}
          </p>

        </div>

      </div>

    </div>
  )
}
