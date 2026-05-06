import { useState, useEffect, useRef } from 'react'
import styles from './HomeScreen.module.css'
import BottomSheet from '../components/BottomSheet/BottomSheet'

const SERVICES = [
  { label: 'House\nCleaning',    img: '/images/everyday-cleaning.png' },
  { label: 'Dusting &\nWiping',  img: '/images/dusting.png'           },
  { label: 'Bathroom\nCleaning', img: '/images/bathroom.png'          },
  { label: 'Laundry &\nIroning', img: '/images/laundry.png'           },
  { label: 'Cleaning\nDishes',   img: '/images/dishes.png'            },
  { label: 'And many\nmore',     img: '/images/and-more.png'          },
]

/* ── Icons ─────────────────────────────────────────────── */

function WalletIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="6" width="20" height="14" rx="3" stroke="#E91E8C" strokeWidth="1.8" />
      <path d="M2 10h20" stroke="#E91E8C" strokeWidth="1.8" />
      <circle cx="17" cy="15" r="1.5" fill="#E91E8C" />
    </svg>
  )
}

function GiftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      {/* box body */}
      <rect x="3" y="10" width="18" height="12" rx="2" fill="#bbf7d0" stroke="#22c55e" strokeWidth="1.4" />
      {/* ribbon band */}
      <rect x="3" y="10" width="18" height="4" rx="1" fill="#86efac" stroke="#22c55e" strokeWidth="1.4" />
      {/* center line */}
      <path d="M12 10V22" stroke="#22c55e" strokeWidth="1.4" />
      {/* bow left */}
      <path d="M12 10C12 10 9 6 7 7C5 8 6.5 10 12 10Z" fill="#4ade80" stroke="#22c55e" strokeWidth="1.1" />
      {/* bow right */}
      <path d="M12 10C12 10 15 6 17 7C19 8 17.5 10 12 10Z" fill="#4ade80" stroke="#22c55e" strokeWidth="1.1" />
    </svg>
  )
}

function ProfileIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke="#444" strokeWidth="1.7" />
      <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="#444" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="17" rx="3" stroke="#E91E8C" strokeWidth="1.8" />
      <path d="M3 10h18" stroke="#E91E8C" strokeWidth="1.8" />
      <path d="M8 3v4M16 3v4" stroke="#E91E8C" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="8" cy="15" r="1" fill="#E91E8C" />
      <circle cx="12" cy="15" r="1" fill="#E91E8C" />
      <circle cx="16" cy="15" r="1" fill="#E91E8C" />
    </svg>
  )
}

function BoltIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M13 2L4.5 13.5H11L10 22L19.5 10H13L13 2Z" fill="#E91E8C" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="6" height="10" viewBox="0 0 7 12" fill="none">
      <path d="M1 1L6 6L1 11" stroke="#bbb" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg width="9" height="6" viewBox="0 0 10 7" fill="none">
      <path d="M1 1L5 6L9 1" stroke="#111" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ── Service tile ───────────────────────────────────────── */

function PlaceholderDots() {
  return (
    <div className={styles.tilePlaceholderDots}>
      {Array.from({ length: 9 }).map((_, i) => <span key={i} />)}
    </div>
  )
}

function ServiceTile({ label, img }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={styles.tileWrap}>
      <div
        className={`${styles.serviceTile}${(!img || !loaded) ? ` ${styles.serviceTilePlaceholder}` : ''}`}
        style={img ? { backgroundImage: `url(${img})` } : {}}
      >
        {img && (
          <img
            src={img}
            alt=""
            style={{ display: 'none' }}
            onLoad={() => setLoaded(true)}
          />
        )}
        {(!img || !loaded) && <PlaceholderDots />}
      </div>
      <p className={styles.serviceLabel}>{label}</p>
    </div>
  )
}

function VerifiedBadgeIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
      <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="18" cy="5" r="2.5" stroke="#3b2f8f" strokeWidth="1.8" />
      <circle cx="6" cy="12" r="2.5" stroke="#3b2f8f" strokeWidth="1.8" />
      <circle cx="18" cy="19" r="2.5" stroke="#3b2f8f" strokeWidth="1.8" />
      <path d="M8.5 10.5L15.5 6.5" stroke="#3b2f8f" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.5 13.5L15.5 17.5" stroke="#3b2f8f" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/* ── Expert On Way Strip ────────────────────────────────── */

function ExpertOnWayStrip({ name, avatar, otp, onClick }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const digits = String(otp).split('')

  return (
    <div className={`${styles.expertStrip} ${visible ? styles.expertStripVisible : ''}`} onClick={onClick}>
      <div className={styles.expertStripAvatarWrap}>
        <img src={avatar} alt={name} className={styles.expertStripAvatar} />
        <div className={styles.expertStripBadge}><VerifiedBadgeIcon /></div>
      </div>
      <span className={styles.expertStripLabel}>Expert is on their way</span>
      <div className={styles.expertStripRight}>
        <div className={styles.expertStripOtp}>
          {digits.map((d, i) => <span key={i} className={styles.expertStripDigit}>{d}</span>)}
        </div>
        <button type="button" className={styles.expertStripShareBtn} aria-label="Share OTP">
          <ShareIcon />
        </button>
      </div>
    </div>
  )
}

/* ── Screen ─────────────────────────────────────────────── */

const SHEET_COLLAPSED = 42
const SHEET_EXPANDED = 8

export default function HomeScreen({ address, sheetState, onSheetStateChange, duration, onDurationChange, onConfirmed, expertOnWay, amount, onExpertStripClick, onChangeAddress }) {
  const [mounted, setMounted] = useState(false)
  const [sheetTopVh, setSheetTopVh] = useState(SHEET_COLLAPSED)
  const [sheetDragging, setSheetDragging] = useState(false)
  const sheetDragRef = useRef({ active: false, startY: 0, startTop: SHEET_COLLAPSED })

  // Home sheet render/visibility — mutually exclusive with the booking BottomSheet.
  // Mirrors the same pattern BottomSheet uses internally so transitions are consistent.
  const [homeSheetRendered, setHomeSheetRendered] = useState(sheetState === null)
  const [homeSheetVisible, setHomeSheetVisible] = useState(false)
  const homeSheetCloseTimer = useRef(null)

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // Show home sheet only when no booking flow is active.
  useEffect(() => {
    if (sheetState === null) {
      clearTimeout(homeSheetCloseTimer.current)
      setSheetTopVh(SHEET_COLLAPSED)   // always reset to peek position on re-entry
      setHomeSheetRendered(true)
      const raf = requestAnimationFrame(() => setHomeSheetVisible(true))
      return () => cancelAnimationFrame(raf)
    } else {
      setHomeSheetVisible(false)
      homeSheetCloseTimer.current = setTimeout(() => setHomeSheetRendered(false), 400)
      return () => clearTimeout(homeSheetCloseTimer.current)
    }
  }, [sheetState === null]) // eslint-disable-line react-hooks/exhaustive-deps

  const shortAddress = address?.primary || 'Your location'

  function onSheetPointerDown(e) {
    sheetDragRef.current = { active: true, startY: e.clientY, startTop: sheetTopVh }
    e.currentTarget.setPointerCapture(e.pointerId)
    setSheetDragging(true)
  }

  function onSheetPointerMove(e) {
    if (!sheetDragRef.current.active) return
    const delta = e.clientY - sheetDragRef.current.startY
    const newTop = Math.max(SHEET_EXPANDED, Math.min(SHEET_COLLAPSED, sheetDragRef.current.startTop + (delta / window.innerHeight) * 100))
    setSheetTopVh(newTop)
  }

  function onSheetPointerUp() {
    if (!sheetDragRef.current.active) return
    sheetDragRef.current.active = false
    setSheetDragging(false)
    setSheetTopVh(sheetTopVh < 25 ? SHEET_EXPANDED : SHEET_COLLAPSED)
  }

  function onSheetPointerCancel() {
    sheetDragRef.current.active = false
    setSheetDragging(false)
    setSheetTopVh(sheetTopVh < 25 ? SHEET_EXPANDED : SHEET_COLLAPSED)
  }

  const isExpanded = sheetTopVh <= SHEET_EXPANDED

  return (
    <div className={`${styles.shell} ${mounted ? styles.shellVisible : ''}`}>

      {/*
        ── LAYER 1: MAP ──────────────────────────────────────
        Static image background — non-interactive.
      */}
      <div className={styles.mapLayer}>
        <img
          src="/images/static-map.png"
          alt=""
          className={styles.staticMap}
          draggable={false}
        />
      </div>

      {/*
        ── LAYER 2: HEADER ───────────────────────────────────
      */}
      <div className={styles.headerOverlay}>
        <div className={styles.headerLeft}>
          <div className={styles.homeRow}>
            <span className={styles.homeLabel}>Home</span>
            <ChevronDown />
          </div>
          <span className={styles.addressLine}>{shortAddress}</span>
        </div>
        <div className={styles.headerRight}>
          <button className={styles.iconBtn} type="button" aria-label="Wallet">
            <WalletIcon />
          </button>
          <button className={styles.iconBtn} type="button" aria-label="Rewards">
            <GiftIcon />
          </button>
          <button className={styles.iconBtn} type="button" aria-label="Profile">
            <ProfileIcon />
          </button>
        </div>
      </div>

      {expertOnWay && (
        <ExpertOnWayStrip
          name={expertOnWay.name}
          avatar={expertOnWay.avatar}
          otp={expertOnWay.otp}
          onClick={onExpertStripClick}
        />
      )}

      {/*
        ── LAYER 3: BOOKING SHEET (BottomSheet component) ────
      */}
      <BottomSheet
        sheetState={sheetState}
        onStateChange={onSheetStateChange}
        address={address}
        duration={duration}
        onDurationChange={onDurationChange}
        price={amount}
        onConfirmed={onConfirmed}
        onChangeAddress={onChangeAddress}
      />

      {/*
        ── LAYER 4: SCROLL-DRIVEN SERVICE SHEET ──────────────
        Only rendered when no booking flow sheet is active.
        Unmounts (with exit animation) the moment sheetState becomes non-null
        so it never sits behind the booking BottomSheet.
      */}
      {homeSheetRendered && (
      <div
        className={`${styles.sheet} ${homeSheetVisible ? styles.sheetVisible : ''}`}
        style={{
          top: `${sheetTopVh}dvh`,
          overflowY: isExpanded ? 'auto' : 'hidden',
          transition: sheetDragging ? 'opacity 400ms 80ms cubic-bezier(0.22,1,0.36,1), transform 400ms 80ms cubic-bezier(0.22,1,0.36,1)' : undefined,
        }}
        onPointerDown={onSheetPointerDown}
        onPointerMove={onSheetPointerMove}
        onPointerUp={onSheetPointerUp}
        onPointerCancel={onSheetPointerCancel}
      >
        {/* Drag affordance */}
        <div className={styles.sheetHandle} />

        {/* All scrollable content in one column */}
        <div className={styles.sheetContent}>

          {/* Cards row */}
          <div className={styles.cardsRow}>
            {/* Schedule card — narrower */}
            <div className={`${styles.card} ${styles.cardSchedule}`}>
              <div className={styles.cardIconWrap}><CalendarIcon /></div>
              <div className={styles.cardTitleRow}>
                <span className={styles.cardTitle}>Schedule</span>
                <ChevronRight />
              </div>
              <span className={styles.cardSub}>Pick your time</span>
            </div>

            {/* Instant card — wider, hero image overflows top of card */}
            <div className={`${styles.card} ${styles.cardInstant}`}>
              <div className={styles.cardInstantContent}>
                <div className={styles.cardIconWrap}><BoltIcon /></div>
                <div className={styles.cardTitleRow}>
                  <span className={styles.cardTitle}>Instant</span>
                  <ChevronRight />
                </div>
                <span className={styles.cardSub}>Get help now</span>
              </div>
              <img
                src="/images/hero-woman.png"
                alt=""
                className={styles.cardHeroImg}
                draggable={false}
              />
            </div>
          </div>

          {/* Services */}
          <div className={styles.servicesSection}>
            <h2 className={styles.sectionTitle}>One Expert who can do it all</h2>
            <div className={styles.servicesGrid}>
              {SERVICES.map((s) => (
                <ServiceTile key={s.label} label={s.label} img={s.img} />
              ))}
            </div>
          </div>

        </div>
      </div>
      )}

    </div>
  )
}
