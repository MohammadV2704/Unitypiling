import React from 'react';
import Image from 'next/image';
import styles from './About.module.css';

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.flex}>
          <div className={styles.imageSide}>
            <Image 
              src="/images/pile-cap.png" 
              alt="Pile Cap Construction" 
              fill 
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          
          <div className={styles.contentSide}>
            <p className={styles.tagline}>Experienced Professionals</p>
            <h2 className={styles.title}>5+ Years of <span className="text-gradient">Proven</span> Precision</h2>
            <p className={styles.text}>
              At Unity Pilling, we bring half a decade of hands-on experience in the most challenging pilling projects across Gujarat. 
              Our commitment to structural integrity and engineering excellence has made us a trusted name in foundation works.
            </p>
            <p className={styles.text}>
              We specialize in everything from complex pile chipping demolition to high-tech hydraulic pilling, ensuring your building stands on a bedrock of quality.
            </p>
            
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>5+</span>
                <span className={styles.statLabel}>Years Exp.</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>100%</span>
                <span className={styles.statLabel}>Reliability</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>50+</span>
                <span className={styles.statLabel}>Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
