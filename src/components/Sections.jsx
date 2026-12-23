import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { MOTION_EASE, MOTION_DURATION, MOTION_STAGGER, SCROLL_REVEAL_DEFAULTS } from '../lib/motion';
import { useLanguage } from '../lib/i18n';
import GearShowcase from './GearShowcase/GearShowcase';
import ScrollShowcase from './ScrollShowcase/ScrollShowcase';
import './Sections.css';

gsap.registerPlugin(ScrollTrigger);



const ABOUT_SLIDES = [
  {
    id: 'najwan',
    src: '/najwan-vespa.png',
    webp: '/najwan-vespa.webp',
    badge: 'ARSIP PERSONAL',
    label: 'Najwan Farisan',
    alt: 'Najwan di atas sepeda motor Vespa klasik',
    objectPosition: 'center 38%'
  },
  {
    id: 'music',
    src: '/about-classic-music.jpg',
    badge: 'CLASSIC MUSIC',
    label: 'Musik Klasik & 90-an',
    alt: 'Turntable vinyl klasik dan pemutar musik era 1990-an',
    objectPosition: 'center center'
  },
  {
    id: 'vespa',
    src: '/about-vespa-studio.jpg',
    badge: 'VESPA KLASIK',
    label: 'Vespa & Skuter Klasik',
    alt: 'Sepeda motor Vespa klasik biru dengan latar studio',
    objectPosition: 'center center'
  }
];

export default function Sections({ onOpenGallery }) {
  const { t } = useLanguage();
  const wrapperRef = useRef(null);
  const [aboutSlide, setAboutSlide] = useState(0);
  const [openJourneyIdx, setOpenJourneyIdx] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const activeSlide = ABOUT_SLIDES[aboutSlide];
  const activeSlideText = t.about.slides[aboutSlide] || activeSlide;
  const handlePrevSlide = () =>
    setAboutSlide((prev) => (prev === 0 ? ABOUT_SLIDES.length - 1 : prev - 1));
  const handleNextSlide = () =>
    setAboutSlide((prev) => (prev === ABOUT_SLIDES.length - 1 ? 0 : prev + 1));

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('najwanfarisan@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
    }, 2200);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      e.target.reset();
    }, 4500);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // --- 1. SECTION 01 / ABOUT (TENTANG SAYA) ANIMATIONS ---
      gsap.fromTo(
        '#about .editorial-divider, #tentang .editorial-divider',
        { scaleX: 0 },
        {
          scrollTrigger: {
            trigger: '#about',
            ...SCROLL_REVEAL_DEFAULTS
          },
          scaleX: 1,
          duration: MOTION_DURATION.editorial,
          ease: MOTION_EASE.editorial,
          clearProps: 'scaleX'
        }
      );

      gsap.fromTo(
        '#about .section-number',
        { x: -35, opacity: 0, letterSpacing: '0.35em' },
        {
          scrollTrigger: {
            trigger: '#about',
            ...SCROLL_REVEAL_DEFAULTS
          },
          x: 0,
          opacity: 1,
          letterSpacing: '0.22em',
          duration: MOTION_DURATION.base,
          ease: MOTION_EASE.editorial,
          clearProps: 'all'
        }
      );

      gsap.fromTo(
        '#about .section-title .editorial-mask-inner',
        { yPercent: 110 },
        {
          scrollTrigger: {
            trigger: '#about',
            ...SCROLL_REVEAL_DEFAULTS
          },
          yPercent: 0,
          duration: MOTION_DURATION.editorial,
          delay: 0.08,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform'
        }
      );

      gsap.fromTo(
        '#about .about-editorial-headline',
        { y: 32, opacity: 0 },
        {
          scrollTrigger: {
            trigger: '#about .about-editorial-grid',
            ...SCROLL_REVEAL_DEFAULTS
          },
          y: 0,
          opacity: 1,
          duration: MOTION_DURATION.editorial,
          ease: MOTION_EASE.smooth,
          clearProps: 'all'
        }
      );

      gsap.fromTo(
        '#about .about-visual-frame',
        { y: 35, opacity: 0, scale: 0.98 },
        {
          scrollTrigger: {
            trigger: '#about .about-visual-frame',
            ...SCROLL_REVEAL_DEFAULTS
          },
          y: 0,
          opacity: 1,
          scale: 1,
          duration: MOTION_DURATION.editorial,
          ease: MOTION_EASE.smooth,
          clearProps: 'all'
        }
      );

      gsap.fromTo(
        '#about .about-narrative .narrative-block',
        { y: 28, opacity: 0 },
        {
          scrollTrigger: {
            trigger: '#about .about-narrative',
            ...SCROLL_REVEAL_DEFAULTS
          },
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: MOTION_DURATION.base,
          ease: MOTION_EASE.smooth,
          clearProps: 'all'
        }
      );

      gsap.to('#about .section-title', {
        x: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });

      // --- 2. SECTION 02 / JOURNEY (PERJALANAN) ANIMATIONS ---
      gsap.fromTo(
        '#journey .editorial-divider',
        { scaleX: 0 },
        {
          scrollTrigger: {
            trigger: '#journey',
            ...SCROLL_REVEAL_DEFAULTS
          },
          scaleX: 1,
          duration: MOTION_DURATION.editorial,
          ease: MOTION_EASE.editorial,
          clearProps: 'scaleX'
        }
      );

      gsap.fromTo(
        '#journey .section-number',
        { x: -35, opacity: 0, letterSpacing: '0.35em' },
        {
          scrollTrigger: {
            trigger: '#journey',
            ...SCROLL_REVEAL_DEFAULTS
          },
          x: 0,
          opacity: 1,
          letterSpacing: '0.22em',
          duration: MOTION_DURATION.base,
          ease: MOTION_EASE.editorial,
          clearProps: 'all'
        }
      );

      gsap.fromTo(
        '#journey .section-title .editorial-mask-inner',
        { yPercent: 110 },
        {
          scrollTrigger: {
            trigger: '#journey',
            ...SCROLL_REVEAL_DEFAULTS
          },
          yPercent: 0,
          duration: MOTION_DURATION.editorial,
          delay: 0.08,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform'
        }
      );

      gsap.fromTo(
        '#journey .journey-headline',
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: '#journey .journey-editorial-grid',
            ...SCROLL_REVEAL_DEFAULTS
          },
          y: 0,
          opacity: 1,
          duration: MOTION_DURATION.editorial,
          ease: MOTION_EASE.smooth,
          clearProps: 'all'
        }
      );

      gsap.fromTo(
        '#journey .journey-intro-text .narrative-paragraph',
        { y: 28, opacity: 0 },
        {
          scrollTrigger: {
            trigger: '#journey .journey-intro-text',
            ...SCROLL_REVEAL_DEFAULTS
          },
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: MOTION_DURATION.base,
          ease: MOTION_EASE.smooth,
          clearProps: 'all'
        }
      );

      gsap.fromTo(
        '#journey .timeline-node',
        { x: -25, opacity: 0 },
        {
          scrollTrigger: {
            trigger: '#journey .journey-timeline',
            ...SCROLL_REVEAL_DEFAULTS
          },
          x: 0,
          opacity: 1,
          stagger: 0.16,
          duration: MOTION_DURATION.base,
          ease: MOTION_EASE.editorial,
          clearProps: 'all'
        }
      );

      gsap.to('#journey .section-title', {
        x: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '#journey',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });

      // --- 3. SECTION KONTAK ANIMATIONS ---
      gsap.fromTo(
        '#kontak .editorial-divider',
        { scaleX: 0 },
        {
          scrollTrigger: {
            trigger: '#kontak',
            ...SCROLL_REVEAL_DEFAULTS
          },
          scaleX: 1,
          duration: MOTION_DURATION.editorial,
          ease: MOTION_EASE.editorial,
          clearProps: 'scaleX'
        }
      );

      gsap.fromTo(
        ['.kontak-meta-col', '.kontak-form-col'],
        { y: 35, opacity: 0 },
        {
          scrollTrigger: {
            trigger: '.kontak-minimal-grid',
            ...SCROLL_REVEAL_DEFAULTS
          },
          y: 0,
          opacity: 1,
          stagger: MOTION_STAGGER.relaxed,
          duration: MOTION_DURATION.editorial,
          ease: MOTION_EASE.smooth,
          clearProps: 'all'
        }
      );

      // --- 5. FOOTER ANIMATIONS ---
      gsap.fromTo(
        '.editorial-footer .editorial-divider',
        { scaleX: 0 },
        {
          scrollTrigger: {
            trigger: '.editorial-footer',
            start: 'top 95%',
            once: true
          },
          scaleX: 1,
          duration: MOTION_DURATION.editorial,
          ease: MOTION_EASE.editorial,
          clearProps: 'scaleX'
        }
      );

      gsap.fromTo(
        ['.editorial-footer .footer-brand', '.editorial-footer .footer-copy'],
        { y: 22, opacity: 0 },
        {
          scrollTrigger: {
            trigger: '.editorial-footer',
            start: 'top 95%',
            once: true
          },
          y: 0,
          opacity: 1,
          duration: MOTION_DURATION.base,
          stagger: MOTION_STAGGER.base,
          ease: MOTION_EASE.editorial,
          clearProps: 'all'
        }
      );

      gsap.fromTo(
        '.editorial-footer .footer-tagline',
        { x: 35, opacity: 0, letterSpacing: '0.3em' },
        {
          scrollTrigger: {
            trigger: '.editorial-footer',
            start: 'top 95%',
            once: true
          },
          x: 0,
          opacity: 1,
          letterSpacing: '0.2em',
          duration: MOTION_DURATION.editorial,
          delay: 0.1,
          ease: MOTION_EASE.editorial,
          clearProps: 'all'
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="editorial-content-wrapper">
      {/* 01 / SECTION ABOUT */}
      <section id="about" className="editorial-section section-about" aria-label="Tentang Saya">
        {/* Anchor alias untuk kompatibilitas tautan internal lama */}
        <span id="tentang" className="section-anchor-alias" aria-hidden="true" />
        <div className="editorial-divider" />

        <div className="section-container">
          {/* Header Utama Section */}
          <div className="section-header">
            <span className="section-number">{t.about.sectionNum}</span>
            <h2 className="section-title">
              <span className="editorial-mask">
                <span className="editorial-mask-inner">{t.about.sectionTitle}</span>
              </span>
            </h2>
          </div>

          {/* Konten Tentang Saya (Dua Kolom Editorial) */}
          <div className="about-editorial-grid">
            {/* Kolom Kiri: Headline Besar & Frame Visual Najwan */}
            <div className="about-hero-col">
              <h3 className="about-editorial-headline">
                Najwan Farisan
              </h3>

              {/* Editorial Visual Media Frame with 3-Slide Switcher */}
              <div className="about-visual-frame">
                <div className="about-image-wrapper">
                  <picture key={activeSlide.id}>
                    {activeSlide.webp && (
                      <source srcSet={activeSlide.webp} type="image/webp" />
                    )}
                    <img
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      className="about-featured-img"
                      style={{ objectPosition: activeSlide.objectPosition }}
                      loading="lazy"
                      decoding="async"
                      width="1200"
                      height="600"
                    />
                  </picture>
                  <div className="about-image-badge">
                    <span className="about-badge-dot" />
                    <span className="about-badge-text">{activeSlideText.badge}</span>
                  </div>
                </div>

                <div className="about-slider-controls">
                  <div className="about-slider-meta">
                    <span className="about-slider-counter">
                      0{aboutSlide + 1} / 0{ABOUT_SLIDES.length}
                    </span>
                    <span className="about-slider-label">{activeSlideText.label}</span>
                  </div>

                  <div className="about-slider-actions">
                    <div className="about-slider-dots" role="tablist" aria-label="Pilih foto">
                      {ABOUT_SLIDES.map((slide, idx) => (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={aboutSlide === idx}
                          aria-label={`Tampilkan ${slide.label}`}
                          className={`about-slider-dot ${aboutSlide === idx ? 'is-active' : ''}`}
                          onClick={() => setAboutSlide(idx)}
                        />
                      ))}
                    </div>

                    <div className="about-slider-arrows">
                      <button
                        type="button"
                        className="about-slide-btn"
                        onClick={handlePrevSlide}
                        aria-label="Foto sebelumnya"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        className="about-slide-btn"
                        onClick={handleNextSlide}
                        aria-label="Foto berikutnya"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Narasi Personal Profesional */}
            <div className="about-narrative-col">
              <div className="about-narrative">
                {t.about.blocks.map((block) => (
                  <div key={block.title} className="narrative-block">
                    <h4 className="narrative-subheading">{block.title}</h4>
                    <p className="narrative-paragraph">{block.body}</p>
                    {block.cta && (
                      <a
                        href="https://open.spotify.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="narrative-inline-link"
                      >
                        <span>{block.cta}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / SECTION JOURNEY */}
      <section id="journey" className="editorial-section section-journey" aria-label="Perjalanan Najwan">
        {/* Alias anchor jika diperlukan */}
        <span id="perjalanan" className="section-anchor-alias" aria-hidden="true" />
        <div className="editorial-divider" />

        <div className="section-container">
          <div className="section-header">
            <span className="section-number">{t.journey.sectionNum}</span>
            <h2 className="section-title">
              <span className="editorial-mask">
                <span className="editorial-mask-inner">{t.journey.sectionTitle}</span>
              </span>
            </h2>
          </div>

          <div className="journey-bento-grid">
            {/* Bento Kiri: Narasi Pembuka */}
            <div className="journey-bento-card journey-intro-col">
              <h3 className="journey-headline">{t.journey.headline}</h3>

              <div className="journey-intro-text">
                {t.journey.paragraphs.map((text, idx) => (
                  <p
                    key={idx}
                    className={`narrative-paragraph ${idx === 0 ? 'narrative-lead' : ''}`}
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>

            {/* Bento Kanan: Dropdown Pendidikan & Kelas Industri + Ringkasan Lintas Disiplin */}
            <div className="journey-bento-stack">
              <div className="journey-timeline-card">
                <div className="timeline-card-header">
                  <span className="timeline-header-dot" />
                  <span className="timeline-header-tag">{t.journey.eduTag}</span>
                </div>

                <div className="journey-accordion-list">
                  {t.journey.nodes.map((node, idx) => {
                    const isOpen = openJourneyIdx === idx;
                    const isLatest = idx === t.journey.nodes.length - 1;
                    return (
                      <div
                        key={node.title}
                        className={`journey-accordion-item ${isOpen ? 'is-open' : ''}`}
                      >
                        <button
                          type="button"
                          className="journey-accordion-trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenJourneyIdx(isOpen ? null : idx)}
                        >
                          <div className="journey-trigger-left">
                            <span className={`node-index ${isLatest ? 'node-index-active' : ''}`}>
                              0{idx + 1}
                            </span>
                            <div className="journey-trigger-titles">
                              <span className="node-category">{node.category}</span>
                              <h4 className="node-title">{node.title}</h4>
                            </div>
                          </div>
                          <ChevronDown
                            size={18}
                            className={`journey-accordion-chevron ${isOpen ? 'is-rotated' : ''}`}
                          />
                        </button>

                        <div className="journey-accordion-panel">
                          <div className="journey-accordion-inner">
                            {node.paragraphs.map((p, pIdx) => (
                              <p
                                key={pIdx}
                                className={`node-description ${pIdx > 0 ? 'node-sub-description' : ''}`}
                              >
                                {p}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="journey-bento-summary">
                <span className="journey-bento-label">{t.journey.bentoLabel}</span>
                <p className="journey-bento-value">{t.journey.bentoValue}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERANGKAT FOTOGRAFI (Sebelum Arsip Visual) */}
      <GearShowcase />

      {/* SHOWCASE SCROLL FOTO (Setelah 02 / Perjalanan) */}
      <ScrollShowcase onOpenGallery={onOpenGallery} />

      {/* 03 / SECTION KONTAK (Desain Eksak Sesuai Gambar 1) */}
      <section id="kontak" className="editorial-section section-kontak" aria-label="Kontak dan Kolaborasi">
        <div className="editorial-divider" />
        <div className="section-container">
          <div className="kontak-minimal-grid">
            {/* Kolom Kiri: (EMAIL) & (TAUTAN LAINNYA) */}
            <div className="kontak-meta-col">
              <div className="kontak-meta-group">
                <span className="kontak-mono-tag">{t.contact.emailTag}</span>
                <button
                  type="button"
                  className="kontak-email-btn"
                  onClick={handleCopyEmail}
                  title={t.contact.copyHint}
                >
                  <span className="kontak-email-val">najwanfarisan@gmail.com</span>
                </button>
                <span className="kontak-copy-hint" onClick={handleCopyEmail}>
                  {copiedEmail ? t.contact.copiedHint : t.contact.copyHint}
                </span>
              </div>

              <div className="kontak-meta-group elsewhere-spacing">
                <span className="kontak-mono-tag">{t.contact.elsewhereTag}</span>
                <nav className="kontak-social-stack" aria-label="Media Sosial">
                  <a
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kontak-social-item"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://tiktok.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kontak-social-item"
                  >
                    TikTok
                  </a>
                  <a
                    href="https://spotify.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kontak-social-item"
                  >
                    Spotify
                  </a>
                </nav>
              </div>
            </div>

            {/* Kolom Kanan: Minimalist Underline Form */}
            <div className="kontak-form-col">
              <form className="editorial-minimal-form" onSubmit={handleContactSubmit}>
                <div className="minimal-form-group">
                  <label htmlFor="user-name" className="minimal-form-label">{t.contact.nameLabel}</label>
                  <input
                    type="text"
                    id="user-name"
                    name="name"
                    required
                    className="minimal-line-input"
                  />
                </div>

                <div className="minimal-form-group">
                  <label htmlFor="user-email" className="minimal-form-label">{t.contact.emailLabel}</label>
                  <input
                    type="email"
                    id="user-email"
                    name="email"
                    required
                    className="minimal-line-input"
                  />
                </div>

                <div className="minimal-form-group">
                  <label htmlFor="user-project" className="minimal-form-label">{t.contact.projectLabel}</label>
                  <textarea
                    id="user-project"
                    name="project"
                    rows="3"
                    required
                    className="minimal-line-input minimal-line-textarea"
                  ></textarea>
                </div>

                <div className="minimal-form-actions">
                  <button type="submit" className="minimal-submit-btn">
                    <span>{formSubmitted ? t.contact.submitSent : t.contact.submitIdle}</span>
                    <ArrowUpRight size={16} />
                  </button>
                  {formSubmitted && (
                    <span className="minimal-submitted-note">{t.contact.submittedNote}</span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="editorial-footer">
        <div className="editorial-divider" />
        <div className="footer-container">
          <div className="footer-left">
            <span className="footer-brand">Najwan Photography</span>
            <span className="footer-copy">{t.footer.copy}</span>
          </div>
          <div className="footer-right">
            <span className="footer-tagline">{t.footer.tagline}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
