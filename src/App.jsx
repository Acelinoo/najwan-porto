import React, { useState, useEffect, useCallback } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSmoothScroll } from './lib/smoothScroll';
import { LanguageProvider } from './lib/i18n';
import Preloader from './components/Preloader/Preloader';
import ProgressBar from './components/ProgressBar/ProgressBar';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Sections from './components/Sections';
import GalleryPage from './components/GalleryPage/GalleryPage';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [currentPage, setCurrentPage] = useState(() =>
    window.location.hash === '#dokumentasi' ? 'gallery' : 'home'
  );

  useEffect(() => {
    // 1. Initialize Lenis Smooth Scrolling integrated with GSAP Ticker
    const smoothScroll = initSmoothScroll();

    // 2. Refresh ScrollTrigger once window is loaded to prevent any layout offset
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };

    const handleHashChange = () => {
      const next = window.location.hash === '#dokumentasi' ? 'gallery' : 'home';
      setCurrentPage(next);
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    window.addEventListener('load', handleLoad);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('hashchange', handleHashChange);
      smoothScroll?.destroy();
    };
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIsReady(true);
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
  }, []);

  const navigateTo = useCallback((page, sectionId = '') => {
    if (page === 'gallery') {
      if (window.location.hash !== '#dokumentasi') {
        window.location.hash = '#dokumentasi';
      }
      setCurrentPage('gallery');
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (window.location.hash === '#dokumentasi') {
      window.history.pushState(null, '', sectionId || '#');
    }
    setCurrentPage('home');

    setTimeout(() => {
      ScrollTrigger.refresh();
      if (sectionId) {
        const el = document.querySelector(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }, 80);
  }, []);

  return (
    <LanguageProvider>
      <div className="editorial-app">
        {/* 1. Preloader with Tabular Counter & Curtain Reveal */}
        <Preloader onComplete={handlePreloaderComplete} />

        {/* 2. Top Scroll Progress Bar */}
        <ProgressBar />

        {/* 3. Custom Follower Cursor with Context Badges */}
        <CustomCursor />

        {/* 4. Editorial Navigation Header */}
        <Header isReady={isReady} currentPage={currentPage} onNavigate={navigateTo} />

        <main id="main-content">
          {currentPage === 'gallery' ? (
            <GalleryPage onBack={() => navigateTo('home')} />
          ) : (
            <>
              {/* 5. Hero Section with Masked Typography, Depth Layering, & Parallax */}
              <Hero isReady={isReady} />

              {/* 6. Editorial Content Sections (Tentang, Perjalanan, Gear, Showcase, Kontak) */}
              <Sections onOpenGallery={() => navigateTo('gallery')} />
            </>
          )}
        </main>
      </div>
    </LanguageProvider>
  );
}
