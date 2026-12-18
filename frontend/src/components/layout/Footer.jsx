import { content } from '../../content'
import { profile } from '../../data/profile'
import StarIcon from '../ui/StarIcon'
import styles from './Footer.module.css'

function Footer() {
  const { footer } = content
  const year = new Date().getFullYear() // se actualiza solo cada año

  return (
    <footer className={styles.footer}>
      <StarIcon size={18} className={styles.star} />
      <p>
        © {year} {profile.name} · Star Code. {footer.rights}
      </p>
      <p>{footer.madeWith}</p>
    </footer>
  )
}

export default Footer
