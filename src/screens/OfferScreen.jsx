import { useEffect, useState } from 'react'
import styles from './OfferScreen.module.css'

function ShieldIcon({ size = 14, color = 'var(--offer-primary)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2L4 5v6.5c0 4.7 3.3 9 8 10.5 4.7-1.5 8-5.8 8-10.5V5l-8-3z" fill={color} />
      <path d="M8.5 12.5l2.3 2.3L15.8 9.8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BoltIcon({ size = 16, color = 'var(--offer-primary)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill={color} />
    </svg>
  )
}

function ClockIcon({ size = 16, color = 'var(--offer-ink-2)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <path d="M12 7v5l3 2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function BadgeIcon({ size = 16, color = 'var(--offer-ink-2)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2l2.5 2 3.5-.5.5 3.5 2 2.5-2 2.5-.5 3.5-3.5-.5L12 18l-2.5-2-3.5.5-.5-3.5L3.5 10.5 5.5 8 6 4.5 9.5 5 12 2z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 11.5l2 2L15 9.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowRightIcon({ size = 18, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FeatureRow({ icon, title, sub, last = false }) {
  return (
    <>
      <div className={styles.featureRow}>
        <div className={styles.featureIcon}>{icon}</div>
        <div className={styles.featureBody}>
          <div className={styles.featureTitle}>{title}</div>
          {sub && <div className={styles.featureSub}>{sub}</div>}
        </div>
      </div>
      {!last && <div className={styles.divider} />}
    </>
  )
}

export default function OfferScreen({ onSkip, onBook }) {
  const [mounted, setMounted] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  function leave(next) {
    setExiting(true)
    setTimeout(() => next?.(), 260)
  }

  return (
    <main className={`${styles.screen} ${mounted ? styles.visible : ''} ${exiting ? styles.exiting : ''}`}>
      <div className={styles.contentWrap}>
        <div className={styles.contentInner}>
          <section className={styles.headerBlock}>
            <h1 className={styles.headline}>
              A spotless home in <span className={styles.priceAccent}>₹1</span>
            </h1>
            <p className={styles.subhead}>
              Expert at your doorstep in 12 minutes.
            </p>
          </section>

          <section className={styles.heroWrap} aria-label="Verified Snabbit cleaning expert">
            <img src="/images/offer-hero.webp" alt="Snabbit cleaning expert" className={styles.heroImage} />
            <div className={styles.verifiedBadge}>
              <ShieldIcon size={14} />
              <span>Verified Expert</span>
            </div>
            <div className={styles.priceTag}>
              <span className={styles.priceTagStrike}>₹99</span>
              <span className={styles.priceTagPrice}>₹1</span>
            </div>
          </section>

          <section className={styles.featureCard} aria-label="Offer details">
            <FeatureRow
              icon={<ClockIcon size={16} color="var(--offer-primary)" />}
              title="30-minute cleaning session"
              sub="Can help with sweeping, mopping, dusting or bathroom cleaning"
            />
            <FeatureRow
              icon={<BoltIcon size={16} />}
              title="Arrives in 12 minutes"
              sub="Live tracking"
            />
            <FeatureRow
              icon={<BadgeIcon size={16} color="var(--offer-primary)" />}
              title="Trained, background-checked"
              sub="Aadhar verified experts"
              last
            />
          </section>
        </div>
      </div>

      <footer className={styles.footer}>
        <button className={styles.cta} type="button" onClick={() => leave(onBook)}>
          Book now
          <ArrowRightIcon size={18} />
        </button>
        <button className={styles.skip} type="button" onClick={() => leave(onSkip)}>
          Skip
        </button>
      </footer>
    </main>
  )
}
