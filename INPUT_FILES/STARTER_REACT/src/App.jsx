import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import WhyUrban from './components/WhyUrban.jsx';
import Industries from './components/Industries.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import styles from './styles/App.module.css';

export default function App() {
  return (
    <div id="top" className={styles.shell}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className={styles.main}>
        <Hero />
        <Services />
        <WhyUrban />
        <Industries />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
