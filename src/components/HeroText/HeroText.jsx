import styles from './HeroText.module.css'

export default function HeroText() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.brand}>Snabbit</h1>
      <p className={styles.subtitle}>House help in 10 minutes</p>
    </div>
  )
}
