import { useState, useEffect, useRef } from 'react'
import styles from './BottomSheet.module.css'

/* ── Icons ──────────────────────────────────────────────── */

function BoltIcon({ fill = '#E91E8C' }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M13 2L4.5 13.5H11L10 22L19.5 10H13L13 2Z" fill={fill} />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" stroke="#E91E8C" strokeWidth="1.8" fill="none" />
      <circle cx="12" cy="9" r="2.5" stroke="#E91E8C" strokeWidth="1.8" fill="none" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="#E91E8C" strokeWidth="1.8" />
      <path d="M12 7v5l3 3" stroke="#E91E8C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ── Constants ──────────────────────────────────────────── */

const SHEET_HEIGHT = 'auto'
const DRAG_THRESHOLD = 48
const VELOCITY_THRESHOLD = 0.4

/* ── BottomSheet ────────────────────────────────────────── */

export default function BottomSheet({
  sheetState,
  onStateChange,
  address,
  price = '1',
  onConfirmed,
}) {
  const [rendered, setRendered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isConfirming, setIsConfirming] = useState(false)

  const sheetRef = useRef(null)
  const dragRef = useRef({ active: false, startY: 0, startH: 0, startTime: 0 })
  const closeTimerRef = useRef(null)
  const confirmedFiredRef = useRef(false)
  const onConfirmedRef = useRef(onConfirmed)
  const onStateChangeRef = useRef(onStateChange)

  useEffect(() => { onConfirmedRef.current = onConfirmed }, [onConfirmed])
  useEffect(() => { onStateChangeRef.current = onStateChange }, [onStateChange])

  /* Mount / unmount with slide animation */
  useEffect(() => {
    if (sheetState !== null) {
      clearTimeout(closeTimerRef.current)
      confirmedFiredRef.current = false
      setIsConfirming(false)
      setRendered(true)
      const raf = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(raf)
    } else {
      setVisible(false)
      closeTimerRef.current = setTimeout(() => setRendered(false), 380)
      return () => clearTimeout(closeTimerRef.current)
    }
  }, [sheetState !== null]) // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Drag to dismiss ──────────────────────────────────── */

  function handlePointerDown(e) {
    const h = sheetRef.current?.offsetHeight ?? 0
    dragRef.current = { active: true, startY: e.clientY, startH: h, startTime: Date.now() }
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
  }

  function handlePointerMove(e) {
    if (!dragRef.current.active) return
    const deltaY = e.clientY - dragRef.current.startY
    if (deltaY <= 0) return // only allow dragging down
    const vh = window.innerHeight
    const newH = Math.max(vh * 0.1, dragRef.current.startH - deltaY)
    if (sheetRef.current) sheetRef.current.style.height = newH + 'px'
  }

  function handlePointerUp(e) {
    if (!dragRef.current.active) return
    const deltaY = e.clientY - dragRef.current.startY
    const elapsed = Date.now() - dragRef.current.startTime
    const velocity = elapsed > 0 ? Math.abs(deltaY) / elapsed : 0
    dragRef.current.active = false
    setIsDragging(false)

    // Reset height back to fixed snap
    if (sheetRef.current) sheetRef.current.style.height = ''

    // Dismiss on sufficient downward drag or flick
    if (deltaY > DRAG_THRESHOLD || (deltaY > 0 && velocity > VELOCITY_THRESHOLD)) {
      onStateChange(null)
    }
  }

  function handlePointerCancel() {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setIsDragging(false)
    if (sheetRef.current) sheetRef.current.style.height = ''
  }

  if (!rendered) return null

  const displayAddress = address?.primary
    ? address.primary.length > 30
      ? address.primary.slice(0, 30) + '…'
      : address.primary
    : 'Your location'

  return (
    <>
      {/* Scrim */}
      <div
        className={`${styles.scrim} ${visible ? styles.scrimVisible : ''}`}
        onClick={() => onStateChange(null)}
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        className={`${styles.sheet} ${visible ? styles.sheetVisible : ''}`}
        style={{
          height: SHEET_HEIGHT,
          transition: isDragging
            ? 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'height 380ms ease-out, transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Handle */}
        <div className={styles.topArea}>
          <div
            className={styles.handle}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          />
        </div>

        {/* Confirmation body */}
        <div className={styles.body} style={{ overflowY: 'hidden' }}>
          <div className={`${styles.section} ${styles.confirmSection} ${styles.sectionActive}`}>
            <p className={styles.confirmTitle}>Confirm Details</p>

            <div className={styles.confirmRow}>
              <div className={styles.confirmIconWrap}><PinIcon /></div>
              <div className={styles.confirmRowText}>
                <span className={styles.confirmAmount}>{displayAddress}</span>
                <span className={styles.confirmAmountLabel}>Flat details collected before arrival</span>
              </div>
            </div>

            <hr className={styles.confirmDivider} />

            <div className={styles.confirmRow}>
              <div className={styles.confirmIconWrap}><ClockIcon /></div>
              <div className={styles.confirmRowText}>
                <span className={styles.confirmAmount}>30 min Basic Cleaning</span>
                <span className={styles.confirmAmountLabel}>Sweeping, Mopping &amp; Dusting</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky CTA */}
        <div className={styles.cta}>
          <div className={`${styles.ctaSection} ${styles.ctaSectionActive}`}>
            <div className={styles.paymentRow}>
              <div className={styles.payLeft}>
                <span className={styles.payLabel}>To Pay</span>
                <span className={styles.payAmount}>₹{price}</span>
              </div>
              <div className={styles.payActionsSecondary}>
                <button
                  className={styles.secondaryBtnCard}
                  type="button"
                >
                  <div className={styles.secondaryBtnCardContent}>
                    <ClockIcon fill="#fff" />
                    <div className={styles.secondaryText}>
                      <span className={styles.secondaryTitle}>Later</span>
                    </div>
                  </div>
                </button>
              </div>
              <div className={styles.payActions}>
                <button
                  className={styles.confirmBtnCard}
                  disabled={isConfirming}
                  type="button"
                  onClick={() => {
                    if (confirmedFiredRef.current) return
                    confirmedFiredRef.current = true
                    setIsConfirming(true)
                    onStateChange(null)
                    onConfirmed?.()
                  }}
                >
                  <div className={styles.confirmBtnCardContent}>
                    <BoltIcon fill="#FFF" />
                    <div className={styles.instantText}>
                      <span className={styles.instantTitle}>Book Now!</span>
                      <span className={styles.instantSub}>Pay after service</span>
                    </div>
                  </div>
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}
