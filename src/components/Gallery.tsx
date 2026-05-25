"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';

const mediaItems = [
  { id: 1, type: 'video', src: '/images/Newpilling.mp4', title: 'New Pilling Video' },
  { id: 2, type: 'video', src: '/images/new_1.mp4', title: 'Foundation Video 1' },
  { id: 3, type: 'video', src: '/images/new_3.mp4', title: 'Foundation Video 3' },
  { id: 4, type: 'video', src: '/images/video6.mp4', title: 'Foundation Video 6' },
  { id: 5, type: 'video', src: '/images/video2.mp4', title: 'Site Work Video' },
  { id: 6, type: 'image', src: '/images/neww1.jpeg', title: 'New Construction Site' },
  { id: 7, type: 'image', src: '/images/gallery1.jpeg', title: 'Construction Site 1' },
  { id: 8, type: 'image', src: '/images/gallery3.jpeg', title: 'Construction Site 3' },
  { id: 9, type: 'image', src: '/images/pile_making.png', title: 'Pile Making Process' },
  { id: 10, type: 'image', src: '/images/dmc_pilling.png', title: 'DMC Pilling Rig' },
  { id: 11, type: 'image', src: '/images/general_pilling.png', title: 'General Foundation Work' },
  { id: 12, type: 'image', src: '/images/heavy_machinery.png', title: 'Heavy Machinery' },
  { id: 13, type: 'image', src: '/images/pile-cap.png', title: 'Pile Cap Work' },
  { id: 14, type: 'image', src: '/images/auger.png', title: 'Auger Machine' },
];

const Gallery = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'video' | 'image'>('all');

  const filteredItems = mediaItems.filter(item => filter === 'all' || item.type === filter);

  return (
    <section id="gallery" className={styles.gallery}>
      <div className="container">
        <div className={styles.header}>
          <p className={styles.tagline}>Our Portfolio</p>
          <h2 className={styles.title}>Precision in <span className="text-gradient">Action</span></h2>
          <p className={styles.description}>
            Explore our recent pilling and foundation projects. We bring state-of-the-art machinery and decades of combined expertise to every site.
          </p>
        </div>

        <div className={styles.tabs}>
          <button 
            className={`${styles.tabButton} ${filter === 'all' ? styles.activeTab : ''}`}
            onClick={() => setFilter('all')}
          >
            All Works
          </button>
          <button 
            className={`${styles.tabButton} ${filter === 'video' ? styles.activeTab : ''}`}
            onClick={() => setFilter('video')}
          >
            Videos
          </button>
          <button 
            className={`${styles.tabButton} ${filter === 'image' ? styles.activeTab : ''}`}
            onClick={() => setFilter('image')}
          >
            Images
          </button>
        </div>

        <div className={styles.gridContainer}>
          <div className={styles.grid}>
            {filteredItems.map((item) => (
            <div key={item.id} className={styles.gridItem}>
              {item.type === 'image' ? (
                <div className={styles.imageWrapper}>
                  <Image 
                    src={item.src} 
                    alt={item.title} 
                    fill 
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              ) : (
                <div className={styles.videoPlaceholder} onClick={() => setActiveVideo(item.src)}>
                  <video 
                    src={item.src} 
                    className={styles.bgVideo}
                    muted 
                    loop 
                    playsInline 
                    autoPlay
                  />
                  <div className={styles.overlay}>
                    <button className={styles.playButton} aria-label="Play video">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div className={styles.modalOverlay} onClick={() => setActiveVideo(null)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={() => setActiveVideo(null)}>✕</button>
            <div className={styles.videoWrapper}>
              <video 
                width="100%" 
                height="100%" 
                src={activeVideo} 
                controls 
                autoPlay 
                playsInline
                style={{ objectFit: 'contain' }}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
