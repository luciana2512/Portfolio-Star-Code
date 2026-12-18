import styles from './Hills.module.css'

// cx, cy = centro del círculo (queda debajo del dibujo)
// r = radio · from/to = colores del degradado
const DOMES = [
  { id: 'back',  cx: 175, cy: 410, r: 175, opacity: 0.6, from: '--note-lilac',  to: '--color-sky' },
  { id: 'green', cx: 290, cy: 460, r: 270, opacity: 1,   from: '--note-yellow', to: '--color-sage' },
  { id: 'big',   cx: 600, cy: 510, r: 340, opacity: 1,   from: '--note-pink',   to: '--color-lavender' },
  { id: 'right', cx: 860, cy: 440, r: 235, opacity: 1,   from: '--note-yellow', to: '--color-sky' },
]

function Hills() {
  return (
    <svg
      className={styles.hills}
      viewBox="0 0 900 360"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      <defs>
        {/* Bordes irregulares */}
        <filter id="hillsWobble" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Difuminado de las pinceladas */}
        <filter id="hillsSoften" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>

        {/* Grano de papel */}
        <filter id="hillsGrain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="speckles" />
          <feColorMatrix
            in="speckles"
            type="matrix"
            values="0 0 0 0 0.55
                    0 0 0 0 0.4
                    0 0 0 0 0.6
                    1.1 0 0 0 -0.45"
          />
        </filter>

        {DOMES.map((d) => (
          <g key={d.id}>
            <linearGradient id={`hillFill-${d.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: `var(${d.from})` }} />
              <stop offset="50%" style={{ stopColor: 'var(--note-pink)' }} />
              <stop offset="100%" style={{ stopColor: `var(${d.to})` }} />
            </linearGradient>
            <clipPath id={`hillClip-${d.id}`}>
              <circle cx={d.cx} cy={d.cy} r={d.r - 8} />
            </clipPath>
          </g>
        ))}
      </defs>

      {DOMES.map((d) => {
        const top = d.cy - d.r
        const left = d.cx - d.r
        const right = d.cx + d.r
        return (
          <g key={d.id} opacity={d.opacity}>
            {/* La cúpula */}
            <g filter="url(#hillsWobble)">
              <circle cx={d.cx} cy={d.cy} r={d.r} fill={`url(#hillFill-${d.id})`} />
            </g>

            {/* Pinceladas y grano, solo dentro de la cúpula */}
            <g clipPath={`url(#hillClip-${d.id})`}>
              <g filter="url(#hillsSoften)" opacity="0.4" fill="none" strokeLinecap="round">
                <path
                  d={`M ${left} ${top + d.r * 0.45} Q ${d.cx - d.r * 0.2} ${top - d.r * 0.05} ${right} ${top + d.r * 0.5}`}
                  strokeWidth="46"
                  style={{ stroke: 'var(--color-sky)' }}
                />
                <path
                  d={`M ${left} ${top + d.r * 0.85} Q ${d.cx} ${top + d.r * 0.35} ${right} ${top + d.r * 0.95}`}
                  strokeWidth="40"
                  style={{ stroke: 'var(--note-yellow)' }}
                />
                <path
                  d={`M ${left} ${top + d.r * 1.2} Q ${d.cx} ${top + d.r * 0.7} ${right} ${top + d.r * 1.3}`}
                  strokeWidth="36"
                  style={{ stroke: 'var(--note-lilac)' }}
                />
              </g>
              <rect
                x={left}
                y={top}
                width={d.r * 2}
                height={d.r * 1.5}
                filter="url(#hillsGrain)"
                opacity="0.3"
              />
            </g>
          </g>
        )
      })}
    </svg>
  )
}

export default Hills