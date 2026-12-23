import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
    desktop: { x: '-34vw', y: '-18vh', rotate: -7, scale: 0.96 },
    tablet: { x: '-30vw', y: '-22vh', rotate: -6, scale: 0.88 },
    mobile: { x: '-26vw', y: '-30vh', rotate: -5, scale: 0.85 }
  },
  {
    id: '02',
    src: '/gallery/vespa-tea-plantation.png',
    caption: 'Morning Mist',
    meta: '50MM / LANDSCAPE',
    desktop: { x: '34vw', y: '-17vh', rotate: 6, scale: 0.98 },
    tablet: { x: '30vw', y: '-21vh', rotate: 5, scale: 0.88 },
    mobile: { x: '26vw', y: '-28vh', rotate: 5, scale: 0.85 }
  },
  {
    id: '03',
    src: '/gallery/vespa-portrait-thumb.png',
    caption: 'Classic Silhouette',
    meta: '35MM / PORTRAIT',
    desktop: { x: '-31vw', y: '20vh', rotate: 5, scale: 0.94 },
    tablet: { x: '-28vw', y: '23vh', rotate: 4, scale: 0.86 },
    mobile: { x: '-25vw', y: '30vh', rotate: 4, scale: 0.84 }
  },
  {
    id: '04',
    src: '/gallery/vespa-roadside-scenic.png',
    caption: 'Roadside Pause',
    meta: '28MM / JOURNEY',
    desktop: { x: '32vw', y: '19vh', rotate: -5, scale: 0.96 },
    tablet: { x: '29vw', y: '22vh', rotate: -4, scale: 0.88 },
    mobile: { x: '25vw', y: '29vh', rotate: -4, scale: 0.84 }
  },
  {
    id: '05',
    src: '/gallery/vespa-countryside-mist.png',
    caption: 'Quiet Horizon',
    meta: '50MM / EDITORIAL',
    desktop: { x: '-21vw', y: '-2vh', rotate: -3, scale: 0.9 },
    tablet: { x: '24vw', y: '0vh', rotate: 3, scale: 0.82 },
    mobile: { x: '0vw', y: '-35vh', rotate: 2, scale: 0.78 }
  }
];

export default function ScrollShowcase({ onOpenGallery }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const cards = gsap.utils.toArray('.showcase-float-card', stage);
      const total = cards.length;
      const scrollDistance = total * 380;

      const buildTimeline = (bp) => {
        cards.forEach((card, idx) => {
          const target = ARCHIVE_PHOTOS[idx][bp];
          gsap.set(card, {
            x: 0,
            y: 36,
            scale: 0.42,
            rotation: target.rotate * 0.4,
            opacity: 0,
            zIndex: idx + 1
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: `+=${scrollDistance}`,
            pin: true,
            scrub: 0.85,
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

        cards.forEach((card, idx) => {
          const target = ARCHIVE_PHOTOS[idx][bp];
          const startAt = idx * 0.65;

          tl.to(
            card,
            {
              x: target.x,
              y: target.y,
              scale: target.scale,
              rotation: target.rotate,
              opacity: 1,
              duration: 0.9,
              ease: 'power2.out'
            },
            startAt
          );

          tl.to(
            card,
            {
              y: `calc(${target.y} - 14px)`,
              duration: 0.8,
              ease: 'none'
            },
            startAt + 0.9
          );
        });
      };

      mm.add('(min-width: 1025px)', () => buildTimeline('desktop'));
      mm.add('(min-width: 641px) and (max-width: 1024px)', () => buildTimeline('tablet'));
      mm.add('(max-width: 640px)', () => buildTimeline('mobile'));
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
        {/* Center Editorial Title, Scroll Progress & CTA ke Page 2 */}
        <div className="showcase-center-hud">
          <div className="showcase-progress-wrap">
            <span className="showcase-progress-label">GULIR UNTUK MENJELAJAHI ARSIP</span>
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
              Dokumentasi perjalanan, potret jalanan, dan arsip visual yang terekam secara autentik.
            </p>
          </div>

          <button
            type="button"
            className="showcase-cta-btn"
            onClick={onOpenGallery}
          >
            <span>JELAJAHI DOKUMENTASI FOTO</span>
            <ArrowUpRight size={16} />
          </button>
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
