import styles from './KeyboardContainer.module.css'

const ROWS = [
  [{ d: '1', l: '' }, { d: '2', l: 'ABC' }, { d: '3', l: 'DEF' }],
  [{ d: '4', l: 'GHI' }, { d: '5', l: 'JKL' }, { d: '6', l: 'MNO' }],
  [{ d: '7', l: 'PQRS' }, { d: '8', l: 'TUV' }, { d: '9', l: 'WXYZ' }],
  [null, { d: '0', l: '+' }, { d: 'backspace', l: '' }],
]

function BackspaceIcon() {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
      <path
        d="M8.5 1H20a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8.5L1 8l7.5-7Z"
        stroke="#111"
        strokeWidth="1.5"
      />
      <path
        d="M13 5.5 17.5 10M17.5 5.5 13 10"
        stroke="#111"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SMSAutoFillBar({ visible, onAutofill, smsCode }) {
  const SUGGESTED = '9685398465'
  const isOTP = !!smsCode
  const value = isOTP ? smsCode : SUGGESTED

  return (
    <div
      className={`${styles.autofillBar} ${visible ? styles.autofillBarVisible : ''}`}
      onClick={() => onAutofill(value)}
    >
      {isOTP ? (
        <>
          <span className={styles.autofillLabel}>From Messages</span>
          <span className={styles.autofillNumber}>{smsCode}</span>
        </>
      ) : (
        <>
          <span className={styles.autofillLabel}>mobile</span>
          <span className={styles.autofillNumber}>+91{SUGGESTED}</span>
        </>
      )}
    </div>
  )
}

function Keypad({ onKey }) {
  return (
    <div className={styles.keypad}>
      {ROWS.map((row, ri) =>
        row.map((key, ki) => {
          if (key === null) {
            return <div key={`${ri}-${ki}`} className={styles.keyEmpty} />
          }
          if (key.d === 'backspace') {
            return (
              <button
                key={`${ri}-${ki}`}
                className={`${styles.key} ${styles.keyBackspace}`}
                type="button"
                onMouseDown={e => e.preventDefault()}
                onClick={() => onKey('backspace')}
              >
                <BackspaceIcon />
              </button>
            )
          }
          return (
            <button
              key={`${ri}-${ki}`}
              className={styles.key}
              type="button"
              onMouseDown={e => e.preventDefault()}
              onClick={() => onKey(key.d)}
            >
              <span className={styles.keyDigit}>{key.d}</span>
              {key.l && <span className={styles.keyLetters}>{key.l}</span>}
            </button>
          )
        })
      )}
    </div>
  )
}

export default function KeyboardContainer({ visible, onKey, onAutofill, showSMSBar, smsCode }) {
  const smsVisible = showSMSBar !== undefined ? showSMSBar : visible
  return (
    <div className={`${styles.container} ${visible ? styles.containerVisible : ''}`}>
      <SMSAutoFillBar visible={smsVisible} onAutofill={onAutofill} smsCode={smsCode} />
      <Keypad onKey={onKey} />
    </div>
  )
}
