import StarIcon from '../ui/StarIcon'
import { content } from '../../content'
import styles from './ProjectCard.module.css'

function ProjectCard({ project }) {
  const text = content.projects

  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        {project.image ? (
          <img
            src={project.image}
            alt={text.imageAlt(project.title)}
            loading="lazy"
          />
        ) : (
          <StarIcon size={48} className={styles.star} />
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.top}>
          <span className={styles.category}>
            {text.filters[project.category]}
          </span>
          <span className={`${styles.status} ${styles[project.status]}`}>
            {text.status[project.status]}
          </span>
        </div>

        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>

        <ul className={styles.tags}>
          {project.tech.map((tech) => (
            <li key={tech} className={styles.tag}>
              {tech}
            </li>
          ))}
        </ul>

        <div className={styles.links}>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label={text.repoLabelFor(project.title)}
          >
            {text.repoLabel}
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              aria-label={text.demoLabelFor(project.title)}
            >
              {text.demoLabel}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard