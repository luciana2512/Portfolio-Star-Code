export const es = {
  nav: {
    ariaLabel: 'Navegación principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    links: [
          { to: '/', label: 'Inicio' },
          { to: '/about', label: 'Sobre mí' },
          { to: '/projects', label: 'Proyectos' },
          { to: '/journey', label: 'Mi camino' },
          { to: '/community', label: 'Comunidad' },
          { to: '/contact', label: 'Contacto' },
],
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    madeWith: 'Hecho con React y FastAPI.',
  },
  home: {
  greeting: 'Hola, soy',
  role: 'Estudiante de Ingeniería de Sistemas | Aspirante a Desarrolladora Full Stack y Analista de Datos',
  tagline: 'Construyendo cosas pequeñas hoy para llegar a las estrellas mañana.',
  ctaProjects: 'Ver mis proyectos',
  ctaAbout: 'Sobre mí',
  },
  about: {
    eyebrow: '// 01',
    title: 'Sobre',
    titleAccent: 'mí',
    intro: [
      'Soy Luciana Belandria, estudiante de Ingeniería de Sistemas en la Universidad de los Llanos.',
      'Me motiva crear programas que ayuden a las personas, diseñar páginas interactivas y agradables a la vista, y encontrar soluciones digitales que de otra forma no se me habrían ocurrido. También disfruto aprender nuevas maneras de resolver problemas a través de la programación.',
      'A futuro quiero enfocarme en la ciencia y el análisis de datos.',
    ],
    photoAlt: 'Foto de Luciana Belandria',
    skills: {
      title: 'Lo que sé hacer',
      groups: {
        confident: 'Con experiencia',
        basic: 'Base',
        learning: 'Aprendiendo ahora',
        next: 'En mi radar',
      },
    },
        education: {
      title: 'Formación',
      items: [
        {
          date: 'En curso · grado estimado 2028',
          title: 'Ingeniería de Sistemas',
          place: 'Universidad de los Llanos',
          detail: 'Semestre 8',
        },
        {
          date: 'Diciembre de 2026',
          title: 'Inglés, nivel C1 (avanzado)',
          place: 'Centro de Idiomas, Universidad de los Llanos',
        },
        {
          date: 'Noviembre de 2022',
          title: 'Bachiller Académico',
          place: 'Colegio Adventista de Villavicencio',
        },
      ],
    },
    courses: {
      title: 'Cursos y certificaciones',
      verifyLabel: 'Verificar certificado',
      items: [
        {
          date: 'Junio de 2026',
          title: 'Python',
          place: 'Santander Open Academy',
        },
        {
          date: 'Junio de 2026',
          title: 'Desarrollar una página web de lista de tareas interactiva',
          place: 'IBM SkillsBuild',
        },
        {
          date: 'Febrero de 2026',
          title: 'Data Fundamentals',
          place: 'IBM SkillsBuild',
          url: 'https://www.credly.com/badges/c73a46b8-97b9-429d-8974-5a7dac0c7b9b',
        },
      ],
    },
  },
    projects: {
    eyebrow: '// 02',
    title: 'Mis',
    titleAccent: 'proyectos',
    intro:
      'Proyectos reales, de la universidad y personales. Cada uno enlaza a su código en GitHub.',
    filtersLabel: 'Filtrar proyectos por categoría',
    filters: {
      all: 'Todos',
      data: 'Datos y optimización',
      hardware: 'Hardware y redes',
      mobile: 'Móvil',
      web: 'Web',
    },
    status: {
      done: 'Terminado',
      wip: 'En progreso',
    },
    repoLabel: 'Ver código',
    repoLabelFor: (title) => `Ver código de ${title}`,
    demoLabel: 'Ver demo',
    demoLabelFor: (title) => `Ver demo de ${title}`,
    imageAlt: (title) => `Captura de ${title}`,
    count: (n) => (n === 1 ? '1 proyecto' : `${n} proyectos`),
    empty: 'Todavía no hay proyectos en esta categoría.',
  },
}
