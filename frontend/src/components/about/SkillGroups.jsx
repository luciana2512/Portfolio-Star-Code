import { skills } from '../../data/profile'
import { content } from '../../content'
import styles from './SkillGroups.module.css'

function SkillGroups() {
  const { groups } = content.about.skills

  return (
    <div className={styles.grid}>
      {Object.entries(skills).map(([key, items]) => (
        <div key={key} className={styles.card}>
          <h3 className={styles.groupTitle}>{groups[key]}</h3>
          <ul className={styles.chips}>
            {items.map((item) => (
              <li key={item} className={styles.chip}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default SkillGroups