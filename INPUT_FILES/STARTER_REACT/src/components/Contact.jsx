import React, { useRef, useState } from 'react';
import styles from './Contact.module.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  shipmentNeed: '',
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(fieldName, value) {
  if (fieldName === 'name') {
    if (String(value).trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    return '';
  }

  if (fieldName === 'email') {
    if (!EMAIL_PATTERN.test(String(value).trim())) {
      return 'Please enter a valid business email address.';
    }
    return '';
  }

  if (fieldName === 'shipmentNeed') {
    if (String(value).trim().length < 10) {
      return 'Please describe your shipment need (at least 10 characters).';
    }
    return '';
  }

  if (fieldName === 'consent') {
    if (!value) {
      return 'Please confirm consent before submitting this draft request.';
    }
    return '';
  }

  return '';
}

function validateAll(values) {
  const nextErrors = {};
  ['name', 'email', 'shipmentNeed', 'consent'].forEach((field) => {
    const message = validateField(field, values[field]);
    if (message) {
      nextErrors[field] = message;
    }
  });
  return nextErrors;
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const shipmentNeedRef = useRef(null);
  const consentRef = useRef(null);

  const fieldRefs = {
    name: nameRef,
    email: emailRef,
    shipmentNeed: shipmentNeedRef,
    consent: consentRef,
  };

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setValues((prev) => ({ ...prev, [name]: nextValue }));

    if (isConfirmed) {
      setIsConfirmed(false);
    }

    if (hasSubmitted) {
      const errorMessage = validateField(name, nextValue);
      setErrors((prev) => {
        const next = { ...prev };
        if (errorMessage) {
          next[name] = errorMessage;
        } else {
          delete next[name];
        }
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setHasSubmitted(true);

    const nextErrors = validateAll(values);
    setErrors(nextErrors);

    const firstInvalid = ['name', 'email', 'shipmentNeed', 'consent'].find(
      (key) => Boolean(nextErrors[key])
    );

    if (firstInvalid) {
      setIsConfirmed(false);
      fieldRefs[firstInvalid]?.current?.focus();
      return;
    }

    setIsConfirmed(true);
    setValues(INITIAL_VALUES);
    setErrors({});
    setHasSubmitted(false);
  }

  return (
    <section
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-title"
    >
      <div className={styles.inner}>
        <div className={styles.banner}>
          <h2 id="contact-title" className={styles.title}>
            Ready for a smoother delivery day?
          </h2>
          <p className={styles.subtitle}>
            Tell us what you move. We will help map the next step.
          </p>
        </div>

        <div className={styles.card}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.label}>
                  Name
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`${styles.input} ${
                    errors.name ? styles.inputError : ''
                  }`}
                  required
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className={styles.error}
                    role="alert"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Business email
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  className={`${styles.input} ${
                    errors.email ? styles.inputError : ''
                  }`}
                  required
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className={styles.error}
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-shipment" className={styles.label}>
                Shipment need
              </label>
              <textarea
                ref={shipmentNeedRef}
                id="contact-shipment"
                name="shipmentNeed"
                rows={3}
                value={values.shipmentNeed}
                onChange={handleChange}
                aria-invalid={Boolean(errors.shipmentNeed)}
                aria-describedby={
                  errors.shipmentNeed ? 'contact-shipment-error' : undefined
                }
                className={`${styles.textarea} ${
                  errors.shipmentNeed ? styles.inputError : ''
                }`}
                required
              />
              {errors.shipmentNeed && (
                <p
                  id="contact-shipment-error"
                  className={styles.error}
                  role="alert"
                >
                  {errors.shipmentNeed}
                </p>
              )}
            </div>

            <div className={styles.checkboxField}>
              <div className={styles.checkboxRow}>
                <input
                  ref={consentRef}
                  id="contact-consent"
                  name="consent"
                  type="checkbox"
                  checked={values.consent}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={
                    errors.consent ? 'contact-consent-error' : undefined
                  }
                  className={styles.checkbox}
                  required
                />
                <label htmlFor="contact-consent" className={styles.checkboxLabel}>
                  I agree to be contacted about this enquiry.
                </label>
              </div>
              {errors.consent && (
                <p
                  id="contact-consent-error"
                  className={styles.error}
                  role="alert"
                >
                  {errors.consent}
                </p>
              )}
            </div>

            <button type="submit" className={styles.submit}>
              Get in touch
            </button>

            <div role="status" aria-live="polite" className={styles.status}>
              {isConfirmed && (
                <p className={styles.confirmation}>
                  Thanks. Your draft request is ready on this page. It has not
                  been sent anywhere.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
