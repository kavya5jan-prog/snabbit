import { useState } from 'react'
import ImageGrid from '../components/ImageGrid/ImageGrid'
import HeroText from '../components/HeroText/HeroText'
import KeyboardContainer from '../components/KeyboardContainer/KeyboardContainer'
import styles from './PhoneScreen.module.css'

export default function PhoneScreen({ onProceed, initialPhone = '' }) {
  const [isFocused, setIsFocused] = useState(!!initialPhone)
  const [phone, setPhone] = useState(initialPhone)
  const [error, setError] = useState('')
  const isReady = phone.length === 10

  function handleKey(digit) {
    if (digit === 'backspace') {
      setPhone(prev => prev.slice(0, -1))
      setError('')
    } else if (phone.length < 10) {
      setPhone(prev => prev + digit)
      setError('')
    } else {
      setError('Phone number cannot be more than 10 digits')
    }
  }

  function handleAutofill(value) {
    setPhone(value.replace(/\D/g, '').slice(0, 10))
    setError('')
  }

  function handleInputTap() {
    if (!isFocused) setIsFocused(true)
  }

  const f = isFocused

  return (
    <div className={styles.shell}>
      <div className={styles.upperArea}>

        <div className={`${styles.topGroup} ${f ? styles.topGroupFocused : ''}`}>
          <ImageGrid />
          <HeroText />
        </div>

        <div className={`${styles.inputSection} ${f ? styles.inputSectionFocused : ''}`}>
          <div className={styles.inputRow}>
            <button className={styles.countrySelector} type="button">
              <span>🇮🇳</span>
              <span className={styles.dialCode}>+91</span>
              <span className={styles.chevron}>▾</span>
            </button>
            <div
              className={`${styles.phoneInputWrap} ${error ? styles.phoneInputWrapError : f ? styles.phoneInputWrapFocused : ''}`}
              onClick={handleInputTap}
            >
              {phone
                ? <><span className={styles.phoneValue}>{phone}</span>{f && <span className={styles.cursor} />}</>
                : <>{f && <span className={styles.cursor} />}<span className={styles.placeholder}>Enter mobile number</span></>
              }
            </div>
          </div>

          {error && <p className={styles.errorMsg}>{error}</p>}

          <button className={styles.cta} disabled={!isReady} type="button" onClick={() => onProceed?.(phone)}>
            Continue
          </button>

          <p className={`${styles.terms} ${f ? styles.termsFocused : ''}`}>
            By proceeding, I accept the{' '}
            <a href="#" className={styles.termsLink}>Terms of use</a>
            {' & '}
            <a href="#" className={styles.termsLink}>Privacy policy</a>
          </p>
        </div>

      </div>

      <KeyboardContainer
        visible={isFocused}
        onKey={handleKey}
        onAutofill={handleAutofill}
      />
    </div>
  )
}
