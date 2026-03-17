import React from 'react';
import styles from './Services.module.css';

const services = [
  {
    title: "Pile Chipping Demolition",
    icon: "🏗️",
    desc: "Expert demolition of concrete pile heads to expose reinforcement for pile caps."
  },
  {
    title: "Pile Cap Making",
    icon: "🔨",
    desc: "Professional construction of reinforced concrete mats that distribute structure load."
  },
  {
    title: "Auger Pilling",
    icon: "🔩",
    desc: "Specialized drilling for large diameter piles using high-performance augers."
  },
  {
    title: "Under Reamer Pile",
    icon: "🧱",
    desc: "Bored cast-in-situ concrete piles with enlarged bases for extra stability in expansive soils."
  },
  {
    title: "Truck Mounted Pile",
    icon: "🚛",
    desc: "Highly mobile pilling solutions for easy access to restricted urban construction sites."
  },
  {
    title: "Tractor Mounted Pile",
    icon: "🚜",
    desc: "Versatile pilling machinery mounted on tractors for rural and difficult terrain."
  },
  {
    title: "DMC Pile",
    icon: "💧",
    desc: "Direct Mud Circulation (DMC) method for reliable pilling in various soil conditions."
  },
  {
    title: "Hydraulic Machine Pile",
    icon: "⚡",
    desc: "State-of-the-art hydraulic rotary drilling for maximum depth and precision."
  }
];

const Services = () => {
  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Our Specialized <span className="text-gradient">Expertise</span></h2>
          <p className="text-muted">Comprehensive foundation solutions tailoured to your construction needs.</p>
        </div>
        
        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardDecoration}></div>
              <div className={styles.icon}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
