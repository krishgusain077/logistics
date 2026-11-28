import React from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>LOGISTICS, SIMPLIFIED</p>
          <h1 id="hero-title" className={styles.title}>
            Move goods.
            <br />
            Move forward.
          </h1>
          <p className={styles.body}>
            Flexible freight, smart storage and dependable last-mile
            coordination for growing businesses.
          </p>
          <div className={styles.actions}>
            <a href="#services" className={styles.primaryCta}>
              Explore services
            </a>
            <a href="#contact" className={styles.secondaryCta}>
              Talk to us
            </a>
          </div>
        </div>

        <div className={styles.media}>
          <img
            src="/assets/logistics_hero.svg"
            alt="Delivery vehicle outside a warehouse with on-time status illustration"
            width={980}
            height={680}
            fetchPriority="high"
            decoding="async"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
