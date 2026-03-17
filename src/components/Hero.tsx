import React from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bgImage}>
        <Image 
          src="/images/hero.png" 
          alt="Unity Pilling Machinery" 
          fill 
          priority
          sizes="100vw"
        />
      </div>
      <div className={styles.overlay}></div>
      
      <div className={styles.content}>
        <h1 className={`${styles.title} fade-in`}>
          Building Strong <span className="text-gradient">Foundations</span> For Your Future
        </h1>
        <p className={`${styles.subtitle} fade-in`}>
          Premier Pilling and Foundation Services in Ahmedabad. 
          Expertise in specialized pilling solutions with 5+ years of proven excellence.
        </p>
        <div className={`${styles.ctaGroup} fade-in`}>
          <a href="#contact" className="btn-primary">Get a Quote</a>
          <a href="#services" className="btn-outline">Our Services</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
