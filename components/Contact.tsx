'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { analytics } from '@/utils/analytics';
import styles from './Contact.module.css';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    analytics.trackInteraction('contact_form_submit', 'form_submitted');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al enviar el mensaje');
      }

      setStatus('success');
      analytics.trackInteraction('contact_form_success', 'form_sent_successfully');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Error desconocido');
      analytics.trackInteraction('contact_form_error', 'form_failed');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className={styles.contact} id="contact" ref={ref}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>Hablemos</h2>
          <p className={styles.subtitle}>
            ¿Tienes un proyecto en mente? Me encantaría escucharte
          </p>
        </motion.div>

        <div className={styles.contactWrapper}>
          <motion.div
            className={styles.contactInfo}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className={styles.infoTitle}>Información de contacto</h3>
            <p className={styles.infoText}>
              Estoy disponible para proyectos freelance, colaboraciones y oportunidades de empleo.
              No dudes en contactarme.
            </p>

            <div className={styles.infoItems}>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📧</span>
                <div>
                  <div className={styles.infoLabel}>Email</div>
                  <a href="mailto:tu@email.com" className={styles.infoValue}>
                    tu@email.com
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.icon}>💼</span>
                <div>
                  <div className={styles.infoLabel}>LinkedIn</div>
                  <a
                    href="https://linkedin.com/in/tuusuario"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.infoValue}
                  >
                    linkedin.com/in/tuusuario
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.icon}>💻</span>
                <div>
                  <div className={styles.infoLabel}>GitHub</div>
                  <a
                    href="https://github.com/tuusuario"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.infoValue}
                  >
                    github.com/tuusuario
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className={styles.formGroup}>
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={status === 'loading'}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={status === 'loading'}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="subject">Asunto</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                disabled={status === 'loading'}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                disabled={status === 'loading'}
              />
            </div>

            {status === 'success' && (
              <div className={styles.successMessage}>
                ✅ ¡Mensaje enviado con éxito! Te responderé pronto.
              </div>
            )}

            {status === 'error' && (
              <div className={styles.errorMessage}>❌ {errorMessage}</div>
            )}

            <motion.button
              type="submit"
              className={styles.submitButton}
              disabled={status === 'loading'}
              whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
              whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
            >
              {status === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
