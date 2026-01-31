'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { analytics } from '@/utils/analytics';
import styles from './Projects.module.css';

const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description:
      'Plataforma de comercio electrónico completa con carrito, pagos integrados y panel de administración. Construida con Next.js, Stripe y PostgreSQL.',
    image: '🛒',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
    github: 'https://github.com/tuusuario/ecommerce',
    demo: 'https://demo-ecommerce.vercel.app',
    stats: { users: '5K+', uptime: '99.9%' },
  },
  {
    id: 2,
    title: 'Task Management App',
    description:
      'Aplicación de gestión de tareas con colaboración en tiempo real. Incluye autenticación, notificaciones push y sincronización offline.',
    image: '✅',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    github: 'https://github.com/tuusuario/taskmanager',
    demo: 'https://taskmanager-demo.vercel.app',
    stats: { tasks: '50K+', teams: '200+' },
  },
  {
    id: 3,
    title: 'AI Content Generator',
    description:
      'Generador de contenido impulsado por IA para marketing y redes sociales. Integración con OpenAI API y análisis de sentimientos.',
    image: '🤖',
    tags: ['Next.js', 'OpenAI', 'TailwindCSS', 'Vercel'],
    github: 'https://github.com/tuusuario/ai-content',
    demo: 'https://ai-content-demo.vercel.app',
    stats: { generated: '100K+', accuracy: '94%' },
  },
  {
    id: 4,
    title: 'Real-time Analytics Dashboard',
    description:
      'Dashboard de analytics en tiempo real con visualización de datos, KPIs y reportes exportables. Optimizado para grandes volúmenes de datos.',
    image: '📊',
    tags: ['React', 'D3.js', 'Express', 'Redis'],
    github: 'https://github.com/tuusuario/analytics',
    demo: 'https://analytics-demo.vercel.app',
    stats: { metrics: '1M+/día', latency: '<100ms' },
  },
];

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleProjectClick = (projectTitle: string, linkType: string) => {
    analytics.trackInteraction('project_link_click', `${projectTitle}_${linkType}`);
  };

  return (
    <section className={styles.projects} id="projects" ref={ref}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>Proyectos Destacados</h2>
          <p className={styles.subtitle}>
            Algunos de los proyectos en los que he trabajado recientemente
          </p>
        </motion.div>

        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={styles.projectCard}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className={styles.projectImage}>{project.image}</div>

              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>

                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={styles.stats}>
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className={styles.stat}>
                      <span className={styles.statValue}>{value}</span>
                      <span className={styles.statLabel}>{key}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.projectLinks}>
                  <motion.a
                    href={project.github}
                    className={styles.link}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleProjectClick(project.title, 'github')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>GitHub</span>
                    <span>→</span>
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    className={styles.linkPrimary}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleProjectClick(project.title, 'demo')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Ver Demo</span>
                    <span>→</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
