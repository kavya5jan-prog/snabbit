import { useState, useEffect } from 'react'
import styles from './AddressInputScreen.module.css'


function BackArrowIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M15 18L9 12L15 6" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function VerifiedBadgeIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
      <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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

function CheckCircleIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="13" fill="#fce7f3" />
      <path d="M7.5 13L11.5 17L18.5 9.5" stroke="#E91E8C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function InfoHintIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#bbb" strokeWidth="1.7" />
      <path d="M12 11v5" stroke="#bbb" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="8" r="1" fill="#bbb" />
    </svg>
  )
}

const DEFAULT_EXPERT = { name: 'KAVAN SHREE', eta: '1:10 pm', avatar: '/images/hero-person.png', otp: '465' }

export default function AddressInputScreen({ address, assignedExpert, onSave, onBack }) {
  const [mounted, setMounted] = useState(false)
  const [exiting, setExiting] = useState(false)
  const [line1, setLine1] = useState('')
  const [line1Error, setLine1Error] = useState(false)
  const [landmarkOpen, setLandmarkOpen] = useState(false)
  const [landmark, setLandmark] = useState('')
  const [instructionsOpen, setInstructionsOpen] = useState(false)
  const [instructions, setInstructions] = useState('')
  const [showNudge, setShowNudge] = useState(false)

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
    if (!line1.trim()) {
      setLine1Error(true)
      return
    }
    setShowNudge(true)
  }

  function handleLine1Change(e) {
    setLine1(e.target.value)
    if (line1Error) setLine1Error(false)
  }

  function handleSubmit() {
    if (!line1.trim()) {
      setLine1Error(true)
      return
    }
    const data = {
      line1: line1.trim(),
      line2: address?.primary || '',
      line3: [landmark.trim(), instructions.trim()].filter(Boolean).join(' | '),
    }
    setExiting(true)
    setTimeout(() => onSave?.(data), 300)
  }

  const line1Filled = line1.trim().length > 0
  const line1Valid = line1Filled && !line1Error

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

      {/* ── Green expert header ─────────────────────────── */}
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

          {/* Expert info column — pill sits directly above the name */}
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
        <div className={styles.contentSection}>

          {/* Heading */}
          <div className={styles.contentPad}>
            <h1 className={styles.heading}>
              Help {firstName} find your door
            </h1>
            <p className={styles.subheading}>Add your flat or floor so arrival is smooth.</p>
          </div>


          {/* Flat / House No field */}
          <div className={styles.fieldSection}>
            <label className={styles.fieldLabel}>
              Flat / House No, Floor <span className={styles.requiredStar}>*</span>
            </label>
            <div className={styles.inputCard}>
              <input
                className={`${styles.input} ${line1Error ? styles.inputError : ''} ${line1Valid ? styles.inputValid : ''}`}
                type="text"
                placeholder="e.g. Flat 302, 3rd Floor"
                value={line1}
                onChange={handleLine1Change}
                autoComplete="address-line1"
              />
              {line1Valid && (
                <span className={styles.validIcon}><CheckCircleIcon /></span>
              )}
            </div>
            {line1Error && (
              <p className={styles.helperError}>This is a required field</p>)

            }
          </div>

          {/* Expandable: Landmark */}
          <div className={styles.expandableRow}>
            {!landmarkOpen ? (
              <button className={styles.expandBtn} type="button" onClick={() => setLandmarkOpen(true)}>
                <span className={styles.expandPlusCircle}>+</span>
                <span className={styles.expandLabel}>Add landmark</span>
                <span className={styles.optionalTag}>OPTIONAL</span>
              </button>
            ) : (
              <div className={styles.expandedField}>
                <label className={styles.fieldLabel}>Landmark</label>
                <div className={styles.inputCard}>
                  <input
                    className={styles.input}
                    type="text"
                    placeholder="e.g. Near Apollo Hospital"
                    value={landmark}
                    onChange={e => setLandmark(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>
            )}
          </div>

          {/* Expandable: Additional instructions */}
          <div className={styles.expandableRow}>
            {!instructionsOpen ? (
              <button className={styles.expandBtn} type="button" onClick={() => setInstructionsOpen(true)}>
                <span className={styles.expandPlusCircle}>+</span>
                <span className={styles.expandLabel}>Add entry instructions</span>
                <span className={styles.optionalTag}>OPTIONAL</span>
              </button>
            ) : (
              <div className={styles.expandedField}>
                <label className={styles.fieldLabel}>Additional instructions</label>
                <div className={styles.inputCard}>
                  <input
                    className={styles.input}
                    type="text"
                    placeholder="e.g. Ring bell twice"
                    value={instructions}
                    onChange={e => setInstructions(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>
            )}
          </div>

          <div className={styles.scrollPad} />
        </div>{/* end contentSection */}
      </div>

      {/* ── Sticky CTA ──────────────────────────────────── */}
      <div className={styles.footer}>
        <button
          className={`${styles.cta} ${!line1Filled ? styles.ctaDisabled : ''}`}
          type="button"
          onClick={handleSubmit}
          disabled={!line1Filled}
        >
          Confirm details
        </button>
      </div>

      {showNudge && (
        <>
          <div className={styles.nudgeScrim} onClick={() => setShowNudge(false)} />
          <div className={styles.nudgeModal}>
            <div className={styles.nudgeHeader}>
              <div className={styles.nudgeIconWrap}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M3 9.5L12 3L21 9.5V19.5C21 20.6 20.1 21.5 19 21.5H5C3.9 21.5 3 20.6 3 19.5V9.5Z" stroke="#E91E8C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#FFF5F9" />
                  <path d="M9 21.5V12.5H15V21.5" stroke="#E91E8C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className={styles.nudgeTitle}>Confirm your address?</h2>
              <p className={styles.nudgeText}>
                You have entered your flat details. Confirm them now so <strong>{firstName}</strong> can reach your doorstep!
              </p>
            </div>
            <div className={styles.nudgeActions}>
              <button
                className={styles.nudgeCtaConfirm}
                type="button"
                onClick={() => {
                  setShowNudge(false)
                  handleSubmit()
                }}
              >
                Confirm &amp; Proceed
              </button>
              <button
                className={styles.nudgeCtaCancel}
                type="button"
                onClick={() => setShowNudge(false)}
              >
                Keep editing
              </button>
            </div>
          </div>
        </>
      )}

    </div>
  )
}
