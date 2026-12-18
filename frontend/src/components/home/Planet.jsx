import StarIcon from '../ui/StarIcon'
import styles from './Planet.module.css'

function Planet() {
  return (
    <div className={styles.wrapper} aria-hidden="true">
      <svg viewBox="0 0 400 400" className={styles.planet}>
        <defs>
          <radialGradient id="planetFill" cx="35%" cy="30%" r="75%">
            <stop offset="0%" style={{ stopColor: 'var(--color-surface-solid)' }} />
            <stop offset="45%" style={{ stopColor: 'var(--note-pink)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-lavender)' }} />
          </radialGradient>

          <linearGradient id="ringFill" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: 'var(--note-pink)' }} />
            <stop offset="50%" style={{ stopColor: 'var(--color-lavender)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-sky)' }} />
          </linearGradient>

          <radialGradient id="moonFill" cx="35%" cy="30%" r="75%">
            <stop offset="0%" style={{ stopColor: 'var(--color-surface-solid)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--color-sky)' }} />
          </radialGradient>
        </defs>

        {/* 1. Mitad de atrás del anillo */}
        <g transform="rotate(-20 200 200)">
          <path
            d="M 10 200 A 190 52 0 0 1 390 200"
            fill="none"
            stroke="url(#ringFill)"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>

        {/* 2. El planeta */}
        <circle cx="200" cy="200" r="100" fill="url(#planetFill)" />

        {/* 3. Mitad de adelante del anillo */}
        <g transform="rotate(-20 200 200)">
          <path
            d="M 10 200 A 190 52 0 0 0 390 200"
            fill="none"
            stroke="url(#ringFill)"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>

        {/* Luna */}
        <circle cx="322" cy="86" r="22" fill="url(#moonFill)" />
      </svg>

      <StarIcon size={30} className={`${styles.spark} ${styles.sparkOne}`} />
      <StarIcon size={20} className={`${styles.spark} ${styles.sparkTwo}`} />
      <StarIcon size={14} className={`${styles.spark} ${styles.sparkThree}`} />
    </div>
  )
}

export default Planet