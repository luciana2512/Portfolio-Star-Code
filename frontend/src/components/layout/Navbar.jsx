import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { content } from '../../content'
import { profile } from '../../data/profile'
import StarIcon from '../ui/StarIcon'
import styles from './Navbar.module.css'

function Navbar() {
  // ¿El menú del celular está abierto? Empieza cerrado
  const [isOpen, setIsOpen] = useState(false)
  const { nav } = content

  const toggleMenu = () => setIsOpen(!isOpen) // abierto ⇄ cerrado
  const closeMenu = () => setIsOpen(false)    // se cierra al elegir un link

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label={nav.ariaLabel}>
        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={closeMenu}>
          <StarIcon size={26} className={styles.logoStar} />
          Star Code
        </Link>

        {/* Links: si isOpen es true, se agrega la clase "open" */}
        <ul className={`${styles.links} ${isOpen ? styles.open : ''}`}>
          {nav.links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end
                className={({ isActive }) => (isActive ? styles.active : '')}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Redes y botón del menú */}
        <div className={styles.actions}>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={styles.social}
          >
            <FaGithub />
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={styles.social}
          >
            <FaLinkedinIn />
          </a>

          <button
            type="button"
            className={styles.menuButton}
            onClick={toggleMenu}
            aria-label={isOpen ? nav.closeMenu : nav.openMenu}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar