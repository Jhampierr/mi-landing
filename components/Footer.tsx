'use client';

import { motion } from 'framer-motion';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className={styles.brand}>
            <h3 className={styles.logo}>{'<DEV />'}</h3>
            <p className={styles.tagline}>Construyendo el futuro, una línea de código a la vez.</p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4>Navegación</h4>
              <a href="#about">Sobre mí</a>
              <a href="#stack">Stack</a>
              <a href="#projects">Proyectos</a>
              <a href="#contact">Contacto</a>
            </div>

            <div className={styles.linkGroup}>
              <h4>Social</h4>
              <a href="https://github.com/tuusuario" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://linkedin.com/in/tuusuario" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://twitter.com/tuusuario" target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
            </div>

            <div className={styles.linkGroup}>
              <h4>Contacto</h4>
              <a href="mailto:tu@email.com">tu@email.com</a>
              <a href="tel:+51999999999">+51 999 999 999</a>
            </div>
          </div>
        </motion.div>

        <div className={styles.bottom}>
          <p>© {currentYear} Tu Nombre. Todos los derechos reservados.</p>
          <p className={styles.tech}>Hecho con Next.js, TypeScript y ❤️</p>
        </div>
      </div>
    </footer>
  );
}
