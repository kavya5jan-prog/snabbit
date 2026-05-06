import { useState } from 'react'
import styles from './BottomSection.module.css'

export default function BottomSection() {
  const [phone, setPhone] = useState('')
  const isReady = phone.length === 10

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputRow}>
        <button className={styles.countrySelector} type="button">
          <span>🇮🇳</span>
          <span className={styles.dialCode}>+91</span>
          <span className={styles.chevron}>▾</span>
        </button>
        <input
          className={styles.phoneInput}
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="Enter mobile number"
          value={phone}
          onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
        />
      </div>

      <button
        className={styles.cta}
        disabled={!isReady}
        type="button"
      >
        Proceed
      </button>

      <p className={styles.footer}>
        By proceeding, I accept the{' '}
        <a href="#" className={styles.link}>Terms of use</a>
        {' & '}
        <a href="#" className={styles.link}>Privacy policy</a>
      </p>
    </div>
  )
}
