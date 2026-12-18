import StarIcon from '../ui/StarIcon'
import styles from './Planet.module.css'

function Planet() {
  return (
    <div className={styles.wrapper} aria-hidden="true">
      <svg viewBox="0 50 400 270" className={styles.planet}>
        <defs>
          {/* Degradados (igual que antes) */}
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

          {/* Plantilla: solo se ve lo que cae dentro del círculo */}
          <clipPath id="planetClip">
            <circle cx="200" cy="200" r="100" />
          </clipPath>

          {/* Bordes irregulares, como acuarela */}
          <filter id="wobble" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02"
              numOctaves="2"
              seed="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="4"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Difuminado para las pinceladas */}
          <filter id="soften" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" />
          </filter>

          {/* Grano de papel */}
          <filter id="grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              seed="7"
              result="speckles"
            />
            <feColorMatrix
              in="speckles"
              type="matrix"
              values="0 0 0 0 0.55
                      0 0 0 0 0.4
                      0 0 0 0 0.6
                      1.1 0 0 0 -0.45"
            />
          </filter>
        </defs>

        {/* 1. Mitad de atrás del anillo */}
        <g transform="rotate(-20 200 200)" filter="url(#wobble)">
          <path
            d="M 10 200 A 190 52 0 0 1 390 200"
            fill="none"
            stroke="url(#ringFill)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Aro pequeño, atrás */}
          <path
            d="M 52 200 A 148 40 0 0 1 348 200"
            fill="none"
            stroke="url(#ringFill)"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>

        {/* 2. El planeta */}
        <g filter="url(#wobble)">
          <circle cx="200" cy="200" r="100" fill="url(#planetFill)" />
        </g>

        {/* Pinceladas y grano, recortados dentro del planeta */}
        <g clipPath="url(#planetClip)">
          <g filter="url(#soften)" opacity="0.55">
            <path
              d="M 90 150 C 150 110 230 140 310 100"
              fill="none"
              strokeWidth="34"
              strokeLinecap="round"
              style={{ stroke: 'var(--color-sky)' }}
            />
            <path
              d="M 100 230 C 170 190 240 250 320 210"
              fill="none"
              strokeWidth="30"
              strokeLinecap="round"
              style={{ stroke: 'var(--note-lilac)' }}
            />
            <path
              d="M 110 290 C 180 260 250 300 320 270"
              fill="none"
              strokeWidth="26"
              strokeLinecap="round"
              style={{ stroke: 'var(--note-yellow)' }}
            />
            <path
              d="M 120 120 C 160 180 140 230 190 290"
              fill="none"
              strokeWidth="24"
              strokeLinecap="round"
              style={{ stroke: 'var(--note-pink)' }}
            />
          </g>
          <rect
            x="90"
            y="90"
            width="220"
            height="220"
            filter="url(#grain)"
            opacity="0.35"
          />
        </g>

        {/* 3. Mitad de adelante del anillo */}
        <g transform="rotate(-20 200 200)" filter="url(#wobble)">
          <path
            d="M 10 200 A 190 52 0 0 0 390 200"
            fill="none"
            stroke="url(#ringFill)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Aro pequeño, adelante */}
          <path
            d="M 52 200 A 148 40 0 0 0 348 200"
            fill="none"
            stroke="url(#ringFill)"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>

        {/* Luna grande */}
        <g filter="url(#wobble)">
          <circle cx="322" cy="86" r="22" fill="url(#moonFill)" />
        </g>

        {/* Luna pequeña, abajo */}
        <g filter="url(#wobble)">
          <circle cx="305" cy="292" r="13" fill="url(#moonFill)" />
        </g>
      </svg>

      <StarIcon size={30} className={`${styles.spark} ${styles.sparkOne}`} />
      <StarIcon size={20} className={`${styles.spark} ${styles.sparkTwo}`} />
      <StarIcon size={14} className={`${styles.spark} ${styles.sparkThree}`} />
    </div>
  )
}

export default Planet