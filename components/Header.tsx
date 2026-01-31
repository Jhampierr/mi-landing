'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { analytics } from '@/utils/analytics';
import styles from './Header.module.css';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  const handleThemeToggle = () => {
    toggleTheme();
    analytics.trackInteraction('theme_toggle', `switched_to_${theme === 'light' ? 'dark' : 'light'}`);
  };

  const handleNavClick = (section: string) => {
    analytics.trackInteraction('navigation_click', section);
  };

  return (
    <motion.header
      className={styles.header}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className={styles.container}>
        <motion.div
          className={styles.logo}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className={styles.logoText}>{'<DEV />'}</span>
        </motion.div>

        <nav className={styles.nav}>
          <a href="#about" onClick={() => handleNavClick('about')}>Sobre mí</a>
          <a href="#stack" onClick={() => handleNavClick('stack')}>Stack</a>
          <a href="#projects" onClick={() => handleNavClick('projects')}>Proyectos</a>
          <a href="#contact" onClick={() => handleNavClick('contact')}>Contacto</a>
        </nav>

        <motion.button
          className={styles.themeToggle}
          onClick={handleThemeToggle}
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3 }}
          aria-label="Toggle theme"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </motion.button>
      </div>
    </motion.header>
  );
}
