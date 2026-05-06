import { useState, useEffect } from 'react'
import KeyboardContainer from '../components/KeyboardContainer/KeyboardContainer'
import styles from './OTPScreen.module.css'

const OTP_LENGTH = 4
const SMS_CODE = '3050'

function LockIcon() {
  return (
    <svg width="38" height="42" viewBox="0 0 38 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="18" width="34" height="22" rx="5" fill="#E91E8C" />
      <path
        d="M10 18V13C10 7.477 13.134 4 19 4C24.866 4 28 7.477 28 13V18"
        stroke="#E91E8C"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="5" y="21" width="28" height="16" rx="3" fill="#fce7f3" />
      <text
        x="19"
        y="33"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#E91E8C"
        fontFamily="system-ui, sans-serif"
        letterSpacing="1"
      >
        ***
      </text>
    </svg>
  )
}

function BackArrowIcon() {
  return (
    <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
      <path d="M9 1L1 9L9 17" stroke="#111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PencilIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path
        d="M10.5 1.5L13.5 4.5L4.5 13.5H1.5V10.5L10.5 1.5Z"
        stroke="#E91E8C"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function OTPScreen({ phone, onBack, onEdit, onSuccess }) {
  const [otp, setOtp] = useState('')
  const [showSMSBar, setShowSMSBar] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [resendIn, setResendIn] = useState(24)

  useEffect(() => {
    const t = setTimeout(() => setShowSMSBar(true), 1000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (resendIn <= 0) return
    const t = setTimeout(() => setResendIn(v => Math.max(0, v - 1)), 1000)
    return () => clearTimeout(t)
  }, [resendIn])

  useEffect(() => {
    if (otp.length !== OTP_LENGTH) return
    setIsVerifying(true)
    const delay = 400 + Math.random() * 200 + 500
    const t = setTimeout(() => onSuccess?.(), delay)
    return () => clearTimeout(t)
  // otp is the only meaningful trigger; onSuccess ref is stable during OTP screen lifetime
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp])

  function handleKey(digit) {
    if (isVerifying) return
    if (digit === 'backspace') {
      setOtp(prev => prev.slice(0, -1))
    } else if (otp.length < OTP_LENGTH) {
      setOtp(prev => prev + digit)
    }
  }

  function handleAutofill(code) {
    if (isVerifying) return
    setOtp(code.slice(0, OTP_LENGTH))
  }

  const formattedPhone = phone
    ? `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
    : '+91 XXXXX XXXXX'

  return (
    <div className={styles.shell}>
      <div className={styles.header}>
        <button className={styles.backBtn} type="button" onClick={onBack} aria-label="Back">
          <BackArrowIcon />
        </button>
      </div>

      <div className={styles.content}>
        <div className={styles.otpContent}>
          <div className={styles.lockWrap}>
            <LockIcon />
          </div>

          <h2 className={styles.title}>Enter verification code</h2>

          <p className={styles.subtitle}>
            Sent to {formattedPhone}
            <button className={styles.editBtn} type="button" onClick={onEdit}>
              <PencilIcon />
            </button>
          </p>

          <div className={styles.otpRow}>
            {Array.from({ length: OTP_LENGTH }, (_, i) => {
              const isFilled = i < otp.length
              const isActive = i === otp.length && !isVerifying
              return (
                <div
                  key={i}
                  className={[
                    styles.otpBox,
                    isActive ? styles.otpBoxActive : '',
                    isFilled ? styles.otpBoxFilled : '',
                  ].join(' ')}
                >
                  {isFilled && <span className={styles.otpDot}>●</span>}
                </div>
              )
            })}
          </div>

          <div className={`${styles.loaderWrap} ${isVerifying ? styles.loaderWrapVisible : ''}`}>
            <div className={styles.spinner} />
            <span className={styles.verifyingText}>Verifying...</span>
          </div>

          <p className={styles.resendText}>
            {resendIn > 0 ? `Resend code in ${resendIn}s` : 'Didn’t get it? Resend code'}
          </p>
          <p className={styles.supportText}>Wrong code? Clear and try again.</p>
        </div>
      </div>

      <KeyboardContainer
        visible
        showSMSBar={showSMSBar}
        smsCode={SMS_CODE}
        onKey={handleKey}
        onAutofill={handleAutofill}
      />
    </div>
  )
}
