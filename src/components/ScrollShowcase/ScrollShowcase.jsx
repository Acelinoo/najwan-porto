import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollShowcase.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Daftar foto untuk seksi scroll arsip visual.
 * Ganti atau tambahkan item di array ini ketika foto asli sudah siap.
 */
const ARCHIVE_PHOTOS = [
  {
    id: '01',
    src: '/gallery/vespa-urban-duo.png',
    caption: 'Urban Ride',
    meta: '35MM / STREET',
    // Posisi target di layar desktop (% dari tengah/stage) & rotasi natural
    x: '-30vw',
    y: '-18vh',
    rotate: -6,
    scale: 1
  },
  {
    id: '02',
    src: '/gallery/vespa-tea-plantation.png',
    caption: 'Morning Mist',
    meta: '50MM / LANDSCAPE',
    x: '29vw',
    y: '-14vh',
    rotate: 5,
    scale: 1.04
  },
  {
    id: '03',
    src: '/gallery/vespa-portrait-thumb.png',
    caption: 'Classic Silhouette',
    meta: '35MM / PORTRAIT',
    x: '-27vw',
    y: '20vh',
    rotate: 4,
    scale: 0.96
  },
  {
    id: '04',
    src: '/gallery/vespa-roadside-scenic.png',
    caption: 'Roadside Pause',
    meta: '28MM / JOURNEY',
    x: '28vw',
    y: '19vh',
    rotate: -5,
    scale: 1.02
  },
  {
    id: '05',
    src: '/gallery/vespa-countryside-mist.png',
    caption: 'Quiet Horizon',
    meta: '50MM / EDITORIAL',
    x: '0vw',
    y: '-26vh',
    rotate: 2,
    scale: 0.95
  }
];

export default function ScrollShowcase() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.showcase-float-card', stage);
      const total = cards.length;

      // Set posisi awal setiap kartu: tersembunyi di tengah belakang (skala kecil, transparan)
      cards.forEach((card, idx) => {
        const photo = ARCHIVE_PHOTOS[idx];
        gsap.set(card, {
          x: 0,
          y: 40,
          scale: 0.45,
          rotation: photo.rotate * 0.4,
          opacity: 0,
          zIndex: idx + 1
        });
      });

      const scrollDistance = total * 420;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: `+=${scrollDistance}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            if (counterRef.current) {
              const current = Math.min(
                total,
                Math.max(1, Math.ceil(self.progress * total))
              );
              counterRef.current.textContent = `${String(current).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            }
          }
        }
      });

      // Tiap foto muncul berurutan saat user scroll hingga semua foto tampil
      cards.forEach((card, idx) => {
        const photo = ARCHIVE_PHOTOS[idx];
        const startAt = idx * 0.65;

        // Fase 1: Muncul dari kedalaman menuju posisi tersebar
        tl.to(
          card,
          {
            x: photo.x,
            y: photo.y,
            scale: photo.scale,
            rotation: photo.rotate,
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out'
          },
          startAt
        );

        // Fase 2: Sedikit drift halus setelah muncul agar terasa hidup
        tl.to(
          card,
          {
            y: `calc(${photo.y} - 18px)`,
            duration: 0.8,
            ease: 'none'
          },
          startAt + 0.9
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="editorial-section section-showcase"
      aria-label="Arsip Visual Najwan"
    >
      <div className="editorial-divider" />

      <div ref={stageRef} className="showcase-stage">
        {/* Center Editorial Title & Scroll Progress */}
        <div className="showcase-center-hud">
          <div className="showcase-progress-wrap">
            <span className="showcase-progress-label">SCROLL UNTUK MELIHAT ARSIP</span>
            <div className="showcase-progress-track">
              <div ref={progressBarRef} className="showcase-progress-fill" />
            </div>
          </div>

          <div className="showcase-brand-lockup">
            <span ref={counterRef} className="showcase-counter">
              01 / {String(ARCHIVE_PHOTOS.length).padStart(2, '0')}
            </span>
            <h2 className="showcase-headline">MOMEN DALAM BINGKAI.</h2>
            <p className="showcase-subcopy">
              Potongan perjalanan, suasana jalanan, dan bingkai personal yang direkam sepanjang waktu.
            </p>
          </div>
        </div>

        {/* Floating Photo Cards */}
        <div className="showcase-cards-layer" aria-hidden="false">
          {ARCHIVE_PHOTOS.map((photo) => (
            <figure key={photo.id} className="showcase-float-card">
              <div className="showcase-card-frame">
                <div className="showcase-card-img-wrap">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    decoding="async"
                    className="showcase-card-img"
                  />
                </div>
                <figcaption className="showcase-card-footer">
                  <span className="showcase-card-title">{photo.caption}</span>
                  <span className="showcase-card-meta">{photo.meta}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
