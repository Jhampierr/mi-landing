'use client';

import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section className={styles.hero} id="about">
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className={styles.badge} variants={itemVariants}>
          👋 Disponible para proyectos
        </motion.div>

        <motion.h1 className={styles.title} variants={itemVariants}>
          Full Stack Developer
          <br />
          <span className={styles.highlight}>construyendo el futuro</span>
        </motion.h1>

        <motion.p className={styles.description} variants={itemVariants}>
          Desarrollador apasionado por crear experiencias web excepcionales.
          Especializado en React, Node.js y arquitecturas escalables.
          Transformo ideas en productos digitales que importan.
        </motion.p>

        <motion.div className={styles.cta} variants={itemVariants}>
          <a href="#contact" className={styles.primaryButton}>
            Contactar
          </a>
          <a href="#projects" className={styles.secondaryButton}>
            Ver proyectos
          </a>
        </motion.div>

        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <motion.div
            className={styles.mouse}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <div className={styles.wheel}></div>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className={styles.backgroundDecoration}>
        <motion.div
          className={styles.circle}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className={styles.circle2}
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>
    </section>
  );
}
