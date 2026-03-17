"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${isScrolled ? styles.navScrolled : styles.navDefault}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Image src="/images/unity-logo.png" alt="Unity Pilling Logo" width={40} height={40} style={{ borderRadius: '5px' }} />
          <span><span className={styles.logoAccent}>UNITY</span> PILLING</span>
        </Link>

        {/* Desktop Menu */}
        <div className={styles.links}>
          <Link href="#hero" className={styles.linkItem}>Home</Link>
          <Link href="#about" className={styles.linkItem}>About</Link>
          <Link href="#services" className={styles.linkItem}>Services</Link>
          <Link href="#contact" className="btn-primary">Connect</Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={styles.mobileToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={styles.mobileMenu}>
          <Link href="#hero" className={styles.linkItem} onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="#about" className={styles.linkItem} onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link href="#services" className={styles.linkItem} onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link href="#contact" className="btn-primary" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
