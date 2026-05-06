import { useState, useEffect, useRef } from 'react'
import styles from './AssigningExpertScreen.module.css'

function ClockIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="15" stroke="#E91E8C" strokeWidth="2" strokeLinecap="round" />
      <line
        x1="20" y1="20" x2="20" y2="10"
        stroke="#E91E8C" strokeWidth="2" strokeLinecap="round"
        className={styles.minuteHand}
        style={{ transformOrigin: '20px 20px' }}
      />
      <line
        x1="20" y1="20" x2="27" y2="25"
        stroke="#E91E8C" strokeWidth="2" strokeLinecap="round"
        className={styles.hourHand}
        style={{ transformOrigin: '20px 20px' }}
      />
    </svg>
  )
}

export default function AssigningExpertScreen({ onExpertAssigned }) {
  const [mounted, setMounted] = useState(false)
  const [exiting, setExiting] = useState(false)
  const firedRef = useRef(false)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      if (firedRef.current) return
      firedRef.current = true
      setExiting(true)
      setTimeout(() => onExpertAssigned?.(), 300)
    }, 2500)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`${styles.shell} ${mounted ? styles.shellVisible : ''} ${exiting ? styles.shellExiting : ''}`}>

      <div className={styles.centerGroup}>
        <div className={styles.iconWrap}>
          <ClockIcon />
        </div>
        <h1 className={styles.title}>Finding your expert</h1>
        <p className={styles.subtitle}>Usually under 30 seconds</p>
      </div>

    </div>
  )
}
