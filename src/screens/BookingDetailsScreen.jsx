import { useState, useEffect } from 'react'
import styles from './BookingDetailsScreen.module.css'

/* ── Icons ──────────────────────────────────────────────── */

function BackArrowIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M15 18L9 12L15 6" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PinDropIcon() {
  return (
    <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
      <path d="M10 0C4.477 0 0 4.477 0 10c0 7.5 10 14 10 14s10-6.5 10-14C20 4.477 15.523 0 10 0Z" fill="#999" />
      <circle cx="10" cy="9.5" r="3.5" fill="white" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.47 11.47 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z"
        stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
        stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StepDoneIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="13" fill="#3a7d44" />
      <path d="M7.5 13L11.5 17L18.5 9.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StepActiveIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="12" stroke="#3a7d44" strokeWidth="2" fill="#fff" />
      <circle cx="13" cy="13" r="7" fill="#3a7d44" />
      <circle cx="13" cy="13" r="3.5" fill="#fff" />
    </svg>
  )
}

function StepPendingIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="12" stroke="#ccc" strokeWidth="1.5" strokeDasharray="4 3" fill="#fff" />
    </svg>
  )
}

function SuccessCheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="12" fill="#3a7d44" />
      <path d="M6.5 12L10.5 16L17.5 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ── Step row sub-component ─────────────────────────────── */

function StepRow({ step, isLast }) {
  const Icon = step.state === 'done'
    ? StepDoneIcon
    : step.state === 'active'
      ? StepActiveIcon
      : StepPendingIcon

  return (
    <div className={styles.stepRow}>
      <div className={styles.stepLeft}>
        <div className={styles.stepIconWrap}>
          <Icon />
        </div>
        {!isLast && (
          <div className={`${styles.stepConnector} ${step.state === 'pending' ? styles.stepConnectorPending : ''}`} />
        )}
      </div>
      <div className={styles.stepContent}>
        <span className={`${styles.stepLabel} ${step.state === 'pending' ? styles.stepLabelPending : ''}`}>
          {step.label}
        </span>
        <span className={styles.stepSub}>
          {step.sub}
        </span>
      </div>
    </div>
  )
}

/* ── Main component ─────────────────────────────────────── */

const DEFAULT_EXPERT = {
  name: 'KAVAN SHREE',
  eta: '1:10 pm',
  avatar: '/images/hero-person.png',
  otp: '465',
}

const STEPS = [
  { label: 'Booking confirmed', sub: 'Just now', state: 'done' },
  { label: 'Expert assigned', sub: '2 min ago', state: 'done' },
  { label: 'Heading to your location', sub: 'In progress', state: 'active' },
  { label: 'Arrived', sub: 'ETA 12 mins', state: 'pending' },
]

export default function BookingDetailsScreen({
  address,
  assignedExpert,
  onBack,
}) {
  const [mounted, setMounted] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  const expert = assignedExpert || DEFAULT_EXPERT

  const displayName = expert.name
    ? expert.name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')
    : 'Expert'

  const firstName = displayName.split(' ')[0]

  function handleBack() {
    setExiting(true)
    setTimeout(() => onBack?.(), 300)
  }

  const fullAddress = address?.full || address?.primary || 'Your location'

  return (
    <div className={`${styles.shell} ${mounted ? styles.shellVisible : ''} ${exiting ? styles.shellExiting : ''}`}>

      {/* ── Top nav bar ─────────────────────────────────── */}
      <nav className={styles.topBar}>
        <button className={styles.backBtn} type="button" onClick={handleBack} aria-label="Back">
          <BackArrowIcon />
        </button>
        <span className={styles.navTitle}>Booking details</span>
        <button className={styles.navHelpBtn} type="button">Help</button>
      </nav>

      {/* ── Pink hero header ── */}
      <div className={styles.header}>
        <div className={styles.headerInner}>
          {/* Avatar */}
          <div className={styles.avatarWrap}>
            <div className={styles.avatarCircle}>
              {expert.avatar
                ? <img src={expert.avatar} alt={expert.name} className={styles.avatarImg}
                  onError={e => { e.currentTarget.style.display = 'none' }} />
                : null}
              <span className={styles.avatarLetter}>{expert.name ? expert.name[0] : 'E'}</span>
            </div>
          </div>

          {/* Expert info */}
          <div className={styles.expertInfo}>
            <span className={styles.expertName}>{displayName}</span>
            <span className={styles.expertEta}>Arriving in 12 mins</span>
          </div>

          {/* OTP card */}
          <div className={styles.otpCard}>
            <span className={styles.otpLabel}>ENTRY OTP</span>
            <span className={styles.otpDigits}>{expert.otp || '465'}</span>
          </div>
        </div>
      </div>

      {/* ── Scrollable body ────────────────────────────── */}
      <div className={styles.scrollBody}>

        {/* Success banner */}
        <div className={styles.successBanner}>
          <SuccessCheckIcon />
          <span className={styles.successText}>Address shared with {firstName}</span>
        </div>

        {/* Heading */}
        <div className={styles.headingPad}>
          <h1 className={styles.heading}>{firstName} is on the way</h1>
          <p className={styles.subheading}>We'll notify you when she's nearby.</p>
        </div>

        {/* Live status stepper */}
        <div className={styles.card}>
          <span className={styles.cardSectionLabel}>LIVE STATUS</span>
          <div className={styles.stepper}>
            {STEPS.map((step, i) => (
              <StepRow key={i} step={step} isLast={i === STEPS.length - 1} />
            ))}
          </div>
        </div>

        {/* Saved address card */}
        <div className={styles.savedCard}>
          <div className={styles.savedCardLeft}>
            <PinDropIcon />
            <div className={styles.savedCardText}>
              <span className={styles.savedCardLabel}>SAVED ADDRESS</span>
              <span className={styles.savedCardValue}>{fullAddress}</span>
            </div>
          </div>
        </div>

        <div className={styles.scrollPad} />
      </div>

      {/* ── Dual CTA footer ─────────────────────────────── */}
      <div className={styles.footer}>

        <button className={styles.chatBtn} type="button" onClick={handleBack}>
          Continue
        </button>
      </div>

    </div>
  )
}
