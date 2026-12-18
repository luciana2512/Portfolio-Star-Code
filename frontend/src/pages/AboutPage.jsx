import { content } from '../content'
import SkillGroups from '../components/about/SkillGroups'
import Timeline from '../components/about/Timeline'
import photo from '../assets/luciana.jpeg'
import styles from './AboutPage.module.css'

function AboutPage() {
  const { about } = content

  return (
    <section className={`section container ${styles.page}`}>
      <p className={styles.eyebrow}>{about.eyebrow}</p>
      <h1 className={styles.title}>
        {about.title} <em className={styles.accent}>{about.titleAccent}</em>
      </h1>

      <div className={styles.intro}>
        <div className={styles.text}>
          {about.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <img
          className={styles.photo}
          src={photo}
          alt={about.photoAlt}
          width="600"
          height="600"
        />
      </div>

      <h2 className={styles.sectionTitle}>{about.skills.title}</h2>
      <SkillGroups />

      <div className={styles.columns}>
        <div>
          <h2 className={styles.sectionTitle}>{about.education.title}</h2>
          <div className={styles.panel}>
            <Timeline items={about.education.items} />
          </div>
        </div>
        <div>
          <h2 className={styles.sectionTitle}>{about.courses.title}</h2>
          <div className={styles.panel}>
            <Timeline
              items={about.courses.items}
              verifyLabel={about.courses.verifyLabel}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPage