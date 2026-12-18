import { content } from '../../content'
import styles from './FilterBar.module.css'

function FilterBar({ active, onChange }) {
  const { filters, filtersLabel } = content.projects

  return (
    <div className={styles.bar} role="group" aria-label={filtersLabel}>
      {Object.entries(filters).map(([key, label]) => (
        <button
          key={key}
          type="button"
          className={`${styles.chip} ${active === key ? styles.active : ''}`}
          aria-pressed={active === key}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export default FilterBar