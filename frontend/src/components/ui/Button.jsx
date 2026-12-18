import { Link } from 'react-router-dom'
import styles from './Button.module.css'

function Button({ to, variant = 'primary', children, ...rest }) {
  const className = `${styles.button} ${styles[variant]}`

  // Si recibe "to", es un enlace a otra pestaña
  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }

  // Si no, es un botón normal (por ejemplo, para enviar un formulario)
  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  )
}

export default Button