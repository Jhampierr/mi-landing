'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './Stack.module.css';

const stackData = {
  frontend: [
    { name: 'React', level: 95 },
    { name: 'Next.js', level: 90 },
    { name: 'TypeScript', level: 88 },
    { name: 'Tailwind CSS', level: 92 },
    { name: 'Framer Motion', level: 85 },
  ],
  backend: [
    { name: 'Node.js', level: 90 },
    { name: 'Express', level: 88 },
    { name: 'PostgreSQL', level: 85 },
    { name: 'MongoDB', level: 87 },
    { name: 'REST APIs', level: 93 },
  ],
  tools: [
    { name: 'Git', level: 92 },
    { name: 'Docker', level: 80 },
    { name: 'AWS', level: 75 },
    { name: 'Vercel', level: 90 },
    { name: 'Jest', level: 82 },
  ],
};

export default function Stack() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <section className={styles.stack} id="stack" ref={ref}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>Stack Tecnológico</h2>
          <p className={styles.subtitle}>
            Herramientas y tecnologías que domino para construir productos excepcionales
          </p>
        </motion.div>

        <div className={styles.stackGrid}>
          {Object.entries(stackData).map(([category, skills], categoryIndex) => (
            <motion.div
              key={category}
              className={styles.categoryCard}
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              transition={{ delay: categoryIndex * 0.2 }}
            >
              <h3 className={styles.categoryTitle}>
                {category === 'frontend'
                  ? '🎨 Frontend'
                  : category === 'backend'
                  ? '⚙️ Backend'
                  : '🛠️ Herramientas'}
              </h3>
              <div className={styles.skillsList}>
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className={styles.skillItem}
                    variants={itemVariants}
                  >
                    <div className={styles.skillHeader}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillLevel}>{skill.level}%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <motion.div
                        className={styles.skillProgress}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: categoryIndex * 0.2 + index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
