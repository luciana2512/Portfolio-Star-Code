import { ArrowRight } from 'lucide-react'
import { content } from '../content'
import { profile } from '../data/profile'
import Button from '../components/ui/Button'
import StarIcon from '../components/ui/StarIcon'
import styles from './HomePage.module.css'
import Planet from '../components/home/Planet'
import Hills from '../components/home/Hills'

function HomePage() {
  const { home } = content

  return (
    <section className={styles.hero}>
      <Hills />
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <p className={styles.greeting}>
            {home.greeting} {profile.firstName}
            <StarIcon size={16} className={styles.greetingStar} />
          </p>

          <h1 className={styles.title}>
            Star <em className={styles.brand}>Code</em>
          </h1>

          <p className={styles.role}>{home.role}</p>
          <p className={styles.tagline}>{home.tagline}</p>

          <div className={styles.actions}>
            <Button to="/projects">
              {home.ctaProjects} <ArrowRight size={18} />
            </Button>
            <Button to="/about" variant="secondary">
              {home.ctaAbout}
            </Button>
          </div>
        </div>

        <div className={styles.visual}>
            <Planet />
        </div>
        <div className={styles.visual} aria-hidden="true" />
      </div>
    </section>
  )
}

export default HomePage