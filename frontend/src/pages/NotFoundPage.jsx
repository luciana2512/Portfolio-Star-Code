import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="container section">
      <h2>Esta página no existe</h2>
      <p>La dirección que escribiste no se encuentra.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  )
}

export default NotFoundPage
