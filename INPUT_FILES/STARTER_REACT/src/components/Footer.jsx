import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <section id="privacy" className={styles.privacy} aria-label="Privacy notice">
        <div className={styles.inner}>
          <p className={styles.privacyText}>
            This page does not transmit enquiry details to an external service.
          </p>
        </div>
      </section>

      <div className={styles.bar}>
        <div className={styles.inner}>
          <div className={styles.row}>
            <small className={styles.copyright}>© 2026 Urban Logistics</small>
            <span className={styles.sep} aria-hidden="true">
              •
            </span>
            <a href="#privacy" className={styles.link}>
              Privacy
            </a>
            <span className={styles.sep} aria-hidden="true">
              •
            </span>
            <a href="#contact" className={styles.link}>
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
