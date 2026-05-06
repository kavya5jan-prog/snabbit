import styles from './ImageGrid.module.css'

const columns = [
  [
    { img: '/images/everyday-cleaning.png', label: 'Everyday\nCleaning' },
    { img: '/images/laundry.png', label: 'Laundry' },
  ],
  [
    { img: '/images/dusting.png', label: 'Dusting' },
    { img: '/images/bathroom.png', label: 'Bathroom' },
  ],
  [
    { img: '/images/laundry.png', label: 'Folding' },
    { img: '/images/everyday-cleaning.png', label: 'Deep Clean' },
  ],
]

function Tile({ img, label }) {
  return (
    <div
      className={styles.tile}
      style={{ backgroundImage: `url(${img})` }}
    >
      <span className={styles.label}>{label}</span>
    </div>
  )
}

export default function ImageGrid() {
  return (
    <div className={styles.grid}>
      {columns.map((tiles, ci) => (
        <div
          key={ci}
          className={`${styles.col} ${ci === 1 ? styles.colMid : ''}`}
        >
          {tiles.map((tile, ti) => (
            <Tile key={ti} {...tile} />
          ))}
        </div>
      ))}
    </div>
  )
}
