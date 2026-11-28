import React from 'react';
import { WHY_BULLETS } from '../data/content.js';
import styles from './WhyUrban.module.css';

export default function WhyUrban() {
  return (
    <section
      id="why-urban"
      className={styles.section}
      aria-labelledby="why-urban-title"
    >
      <div className={styles.panel}>
        <div className={styles.content}>
          <h2 id="why-urban-title" className={styles.title}>
            Why teams choose Urban
          </h2>
          <ul className={styles.list}>
            {WHY_BULLETS.map((item) => (
              <li key={item.id} className={styles.item}>
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.action}>
          <a href="#contact" className={styles.cta}>
            Request a callback
          </a>
        </div>
      </div>
    </section>
  );
}
