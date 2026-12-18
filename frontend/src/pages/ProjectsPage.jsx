import { useState } from 'react'
import { content } from '../content'
import { projects } from '../data/projects'
import FilterBar from '../components/projects/FilterBar'
import ProjectCard from '../components/projects/ProjectCard'
import styles from './ProjectsPage.module.css'

function ProjectsPage() {
  const text = content.projects
  const [active, setActive] = useState('all')

  const visible =
    active === 'all'
      ? projects
      : projects.filter((project) => project.category === active)

  return (
    <section className={`section container ${styles.page}`}>
      <p className={styles.eyebrow}>{text.eyebrow}</p>
      <h1 className={styles.title}>
        {text.title} <em className={styles.accent}>{text.titleAccent}</em>
      </h1>
      <p className={styles.intro}>{text.intro}</p>

      <FilterBar active={active} onChange={setActive} />
      <p className={styles.count} aria-live="polite">
        {text.count(visible.length)}
      </p>

      {visible.length > 0 ? (
        <div className={styles.grid}>
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p>{text.empty}</p>
      )}
    </section>
  )
}

export default ProjectsPage