import React from 'react';
import { INDUSTRIES } from '../data/content.js';
import styles from './Industries.module.css';

export default function Industries() {
  return (
    <section
      id="industries"
      className={styles.industries}
      aria-labelledby="industries-title"
    >
      <div className={styles.inner}>
        <h2 id="industries-title" className={styles.title}>
          From first dispatch to final handoff
        </h2>
        <ul className={styles.list}>
          {INDUSTRIES.map((industry, index) => (
            <li key={industry.id} className={styles.item}>
              <span>{industry.label}</span>
              {index < INDUSTRIES.length - 1 && (
                <span className={styles.separator} aria-hidden="true">
                  •
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
