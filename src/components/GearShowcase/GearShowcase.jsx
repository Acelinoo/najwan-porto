import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../lib/i18n';
import './GearShowcase.css';

gsap.registerPlugin(ScrollTrigger);

export default function GearShowcase() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const setupGearScroll = (offsetDist) => {
        const canonCard = stage.querySelector('.gear-card-canon');
        const iphoneCard = stage.querySelector('.gear-card-iphone');
        const labels = stage.querySelectorAll('.gear-card-info');

        // Posisi awal: tersembunyi di sisi kiri (Canon) & kanan (iPhone 15)
        gsap.set(canonCard, {
          x: -offsetDist,
          opacity: 0,
          rotateY: -270,
          scale: 0.85
        });

        gsap.set(iphoneCard, {
          x: offsetDist,
          opacity: 0,
          rotateY: 270,
          scale: 0.85
        });

        gsap.set(labels, { opacity: 0, y: 12 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=1200',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`;
              }
            }
          }
        });

        // Fase 1: Masuk dari kiri & kanan menuju tengah sambil spin horizontal (rotateY)
        tl.to(
          canonCard,
          {
            x: 0,
            opacity: 1,
            rotateY: 360,
            scale: 1,
            duration: 1.2,
            ease: 'power2.out'
          },
          0
        );

        tl.to(
          iphoneCard,
          {
            x: 0,
            opacity: 1,
            rotateY: -360,
            scale: 1,
            duration: 1.2,
            ease: 'power2.out'
          },
          0
        );

        // Fase 2: Label spesifikasi muncul saat kedua perangkat bertemu di tengah
        tl.to(
          labels,
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.1,
            ease: 'power2.out'
          },
          0.9
        );
      };

      mm.add('(min-width: 769px)', () => setupGearScroll(460));
      mm.add('(max-width: 768px)', () => setupGearScroll(240));
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gear"
      className="editorial-section section-gear"
      aria-label="Perangkat Fotografi"
    >
      <div className="editorial-divider" />

      <div ref={stageRef} className="gear-stage">
        <div className="gear-header">
          <span className="gear-eyebrow">{t.gear.eyebrow}</span>
          <h2 className="gear-title">{t.gear.title}</h2>
          <div className="gear-progress-track">
            <div ref={progressRef} className="gear-progress-fill" />
          </div>
        </div>

        <div className="gear-devices-stage">
          {/* Kiri -> Tengah: Canon PowerShot G9 X */}
          <figure className="gear-card gear-card-canon">
            <div className="gear-img-wrap">
              <img
                src="/gear-canon-g9x.jpg"
                alt="Kamera Canon PowerShot G9 X"
                loading="lazy"
                decoding="async"
                className="gear-img"
              />
            </div>
            <figcaption className="gear-card-info">
              <span className="gear-card-tag">{t.gear.canonTag}</span>
              <h3 className="gear-card-name">{t.gear.canonName}</h3>
              <p className="gear-card-spec">{t.gear.canonSpec}</p>
            </figcaption>
          </figure>

          {/* Kanan -> Tengah: iPhone 15 Hitam */}
          <figure className="gear-card gear-card-iphone">
            <div className="gear-img-wrap">
              <img
                src="/gear-iphone-15.jpg"
                alt="Apple iPhone 15 Hitam"
                loading="lazy"
                decoding="async"
                className="gear-img"
              />
            </div>
            <figcaption className="gear-card-info">
              <span className="gear-card-tag">{t.gear.iphoneTag}</span>
              <h3 className="gear-card-name">{t.gear.iphoneName}</h3>
              <p className="gear-card-spec">{t.gear.iphoneSpec}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
