"use client";
import React, { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*New Inquiry from Unity Pilling Website*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Project:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/918250063882?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmailSubmit = () => {
    const subject = `Project Inquiry - ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nProject Requirements:\n${formData.message}`;
    const mailtoUrl = `mailto:tarikul0093@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <h2 className={styles.title}>Let&apos;s Discuss Your <span className="text-gradient">Project</span></h2>
        
        <div className={styles.grid}>
          <div className={styles.infoCard}>
            <div className={styles.infoItem}>
              <div className={styles.icon}>📍</div>
              <div className={styles.infoContent}>
                <h4>Our Office</h4>
                <p>R.N park Soc , zalak Road vejalpur<br />Ahemddabad-380051</p>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <div className={styles.icon}>📞</div>
              <div className={styles.infoContent}>
                <h4>Phone Number</h4>
                <p>+91 8250063882</p>
                <p>+91 9832299397</p>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <div className={styles.icon}>📧</div>
              <div className={styles.infoContent}>
                <h4>Email Address</h4>
                <p>tarikul0093@gmail.com</p>
              </div>
            </div>
          </div>
          
          <form className={styles.form} onSubmit={handleWhatsAppSubmit}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Full Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={styles.input} 
                placeholder="Enter your name" 
                required 
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={styles.input} 
                placeholder="your@email.com" 
                required 
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Project Requirements</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={styles.textarea} 
                placeholder="Tell us about your pilling needs..." 
                required
              ></textarea>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <button type="submit" className="btn-primary" style={{ border: 'none', cursor: 'pointer' }}>
                Send Message via WhatsApp
              </button>
              <button 
                type="button" 
                onClick={handleEmailSubmit}
                className="btn-outline" 
                style={{ border: '1px solid #f59e0b', cursor: 'pointer', textAlign: 'center' }}
              >
                Send Inquiry via Gmail
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
