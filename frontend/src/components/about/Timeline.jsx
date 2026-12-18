import styles from './Timeline.module.css'

function Timeline({ items, verifyLabel }) {
  return (
    <ol className={styles.list}>
      {items.map((item) => (
        <li key={`${item.title}-${item.date}`} className={styles.item}>
          <span className={styles.date}>{item.date}</span>
          <h3 className={styles.title}>{item.title}</h3>
          {item.place && <p className={styles.meta}>{item.place}</p>}
          {item.detail && <p className={styles.meta}>{item.detail}</p>}
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              {verifyLabel}
            </a>
          )}
        </li>
      ))}
    </ol>
  )
}

export default Timeline