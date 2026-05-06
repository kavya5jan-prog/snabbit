import { useState, useEffect } from 'react'
import styles from './LocationConfirmScreen.module.css'

function AddressPinIcon() {
  return (
    <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
      <path
        d="M10 0C4.477 0 0 4.477 0 10C0 16.5 10 24 10 24C10 24 20 16.5 20 10C20 4.477 15.523 0 10 0Z"
        fill="#E91E8C"
      />
      <circle cx="10" cy="10" r="3.5" fill="white" />
    </svg>
  )
}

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

export default function LocationConfirmScreen({ address, onChangeAddress, onComplete }) {
  const [mounted, setMounted] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    if (!onComplete) return
    const t = setTimeout(() => {
      setExiting(true)
      setTimeout(onComplete, 300)
    }, 2000)
    return () => clearTimeout(t)
  }, [onComplete])

  return (
    <div className={`${styles.shell} ${mounted ? styles.shellVisible : ''} ${exiting ? styles.shellExiting : ''}`}>
      <div className={styles.content}>

        <div className={styles.successOuter}>
          <div className={styles.successInner}>
            <CheckIcon />
          </div>
        </div>

        <h1 className={styles.title}>Location saved</h1>
        <p className={styles.expertText}>Expert Available in 12 minutes</p>

        <div className={styles.divider} />

        <div className={styles.addressBlock}>
          <div className={styles.addressRow}>
            <AddressPinIcon />
            <p className={styles.addressPrimary}>{address.primary || '—'}</p>
          </div>
        </div>

      </div>
    </div>
  )
}
