import StarIcon from '../ui/StarIcon'
import Planet from '../home/Planet'
import Hills from '../home/Hills'
import styles from './Background.module.css'

// Posiciones fijas: así las estrellas no cambian de lugar al re-dibujarse
const STARS = [
  { top: '10%', left: '6%', size: 16, delay: '0s', duration: '4s' },
  { top: '18%', left: '42%', size: 10, delay: '1.2s', duration: '5s' },
  { top: '8%', left: '78%', size: 14, delay: '2.1s', duration: '4.5s' },
  { top: '32%', left: '92%', size: 18, delay: '0.6s', duration: '6s' },
  { top: '46%', left: '4%', size: 12, delay: '1.8s', duration: '5.5s' },
  { top: '58%', left: '30%', size: 10, delay: '3s', duration: '4s' },
  { top: '66%', left: '66%', size: 14, delay: '0.3s', duration: '5s' },
  { top: '74%', left: '90%', size: 10, delay: '2.4s', duration: '6s' },
  { top: '84%', left: '12%', size: 16, delay: '1s', duration: '4.5s' },
  { top: '90%', left: '52%', size: 12, delay: '2.7s', duration: '5s' },
]

function Background() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={`${styles.blob} ${styles.blobPink}`} />
      <div className={`${styles.blob} ${styles.blobLavender}`} />
      <div className={`${styles.blob} ${styles.blobSky}`} />

      {/* Las colinas van primero, así el planeta queda por delante */}
      <Hills />

      <div className={styles.planet}>
        <Planet />
      </div>

      {STARS.map((star, index) => (
        <span
          key={index}
          className={styles.star}
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        >
          <StarIcon size={star.size} />
        </span>
      ))}
    </div>
  )
}

export default Background