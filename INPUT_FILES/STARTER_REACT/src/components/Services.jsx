import React from 'react';
import { SERVICES } from '../data/content.js';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section
      id="services"
      className={styles.services}
      aria-labelledby="services-title"
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 id="services-title" className={styles.title}>
            Built for everyday business momentum
          </h2>
          <p className={styles.subtitle}>
            A coordinated service network with clear updates at every step.
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <article key={service.id} className={styles.card}>
              <div className={styles.iconWrap}>
                <img
                  src={service.icon}
                  alt={service.alt}
                  width={256}
                  height={200}
                  loading="lazy"
                  decoding="async"
                  className={styles.icon}
                />
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardBody}>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
