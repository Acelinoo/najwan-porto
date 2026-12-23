import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Lock, Unlock, Upload, Trash2, X, ChevronLeft, ChevronRight, ImagePlus, Plus } from 'lucide-react';
import gsap from 'gsap';
import { MOTION_EASE, MOTION_DURATION } from '../../lib/motion';
import { useLanguage } from '../../lib/i18n';
import './GalleryPage.css';

const MAX_PHOTOS = 24;
const MAX_RAW_SIZE_MB = 5;
const MAX_DIMENSION = 1600;
const CREATOR_PIN = '2026';
const DB_NAME = 'najwan_gallery_db';
const STORE_NAME = 'photos';

const DEFAULT_GALLERY_PHOTOS = [
  {
    id: 'default-blue-1',
    src: '/gallery/vespa-blue-cornering.jpg',
    title: 'Misty Curve',
    category: 'Vespa',
    meta: 'VESPA SUPER / MOUNTAIN',
    isDefault: true
  },
  {
    id: 'default-blue-2',
    src: '/gallery/vespa-blue-freedom.jpg',
    title: 'Open Road',
    category: 'Portrait',
    meta: 'VESPA SUPER / MIST',
    isDefault: true
  },
  {
    id: 'default-blue-3',
    src: '/gallery/vespa-blue-rear.jpg',
    title: 'D 2313 AG',
    category: 'Vespa',
    meta: 'DETAIL / CLASSIC BLUE',
    isDefault: true
  },
  {
    id: 'default-blue-4',
    src: '/gallery/vespa-blue-street.jpg',
    title: 'Quiet Suburb',
    category: 'Street',
    meta: 'VESPA SUPER / STREET',
    isDefault: true
  },
  {
    id: 'default-1',
    src: '/gallery/vespa-urban-duo.png',
    title: 'Urban Ride',
    category: 'Street',
    meta: '35MM / STREET',
    isDefault: true
  },
  {
    id: 'default-2',
    src: '/gallery/vespa-tea-plantation.png',
    title: 'Morning Mist',
    category: 'Landscape',
    meta: '50MM / LANDSCAPE',
    isDefault: true
  },
  {
    id: 'default-3',
    src: '/gallery/vespa-portrait-thumb.png',
    title: 'Classic Silhouette',
    category: 'Portrait',
    meta: '35MM / PORTRAIT',
    isDefault: true
  },
  {
    id: 'default-4',
    src: '/gallery/vespa-roadside-scenic.png',
    title: 'Roadside Pause',
    category: 'Vespa',
    meta: '28MM / JOURNEY',
    isDefault: true
  },
  {
    id: 'default-5',
    src: '/gallery/vespa-countryside-mist.png',
    title: 'Quiet Horizon',
    category: 'Landscape',
    meta: '50MM / EDITORIAL',
    isDefault: true
  }
];

const DEFAULT_CATEGORIES = ['Vespa', 'Street', 'Portrait', 'Landscape'];
const CATEGORIES_STORAGE_KEY = 'najwan_gallery_categories';

function loadStoredCategories() {
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!raw) return DEFAULT_CATEGORIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_CATEGORIES;
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

function openGalleryDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadStoredPhotos() {
  const db = await openGalleryDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function saveStoredPhoto(photo) {
  const db = await openGalleryDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(photo);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteStoredPhoto(id) {
  const db = await openGalleryDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Kompres & resize gambar di browser ke WebP agar ukuran ringan & kualitas terjaga
 */
function compressImageToWebP(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
        if (width >= height) {
          height = Math.round((height * MAX_DIMENSION) / width);
          width = MAX_DIMENSION;
        } else {
          width = Math.round((width * MAX_DIMENSION) / height);
          height = MAX_DIMENSION;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      const webpDataUrl = canvas.toDataURL('image/webp', 0.82);
      resolve(webpDataUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Gagal membaca file gambar.'));
    };
    img.src = url;
  });
}

export default function GalleryPage({ onBack }) {
  const { t } = useLanguage();
  const pageRef = useRef(null);
  const [photos, setPhotos] = useState(DEFAULT_GALLERY_PHOTOS);
  const [categories, setCategories] = useState(loadStoredCategories);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [isCreatorMode, setIsCreatorMode] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState(() => loadStoredCategories()[0] || 'Vespa');
  const [uploadMeta, setUploadMeta] = useState('35MM / ARCHIVE');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    loadStoredPhotos()
      .then((stored) => {
        if (stored.length > 0) {
          const sorted = [...stored].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          setPhotos([...sorted, ...DEFAULT_GALLERY_PHOTOS]);
        }
      })
      .catch(() => {
        // Fallback ke foto default jika IndexedDB tidak tersedia
      });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ['.gallery-topbar', '.gallery-header', '.gallery-toolbar'],
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: MOTION_DURATION.base,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform,opacity'
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-card',
        { y: 24, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.055,
          duration: 0.65,
          ease: MOTION_EASE.editorial,
          clearProps: 'transform,opacity,scale'
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [activeCategory, photos.length]);

  const filteredPhotos =
    activeCategory === 'Semua'
      ? photos
      : photos.filter((item) => item.category === activeCategory);

  const remainingSlots = Math.max(0, MAX_PHOTOS - photos.length);

  const handleToggleCreator = () => {
    if (isCreatorMode) {
      setIsCreatorMode(false);
      return;
    }
    setPinInput('');
    setPinError('');
    setShowPinModal(true);
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput.trim() === CREATOR_PIN) {
      setIsCreatorMode(true);
      setShowPinModal(false);
      setPinInput('');
      setPinError('');
    } else {
      setPinError(t.gallery.pinError);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setUploadError('');
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('File harus berupa gambar (JPG, PNG, atau WebP).');
      return;
    }

    if (file.size > MAX_RAW_SIZE_MB * 1024 * 1024) {
      setUploadError(`Ukuran file maksimal ${MAX_RAW_SIZE_MB} MB sebelum kompresi.`);
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setUploadError('Pilih foto terlebih dahulu.');
      return;
    }
    if (photos.length >= MAX_PHOTOS) {
      setUploadError(`Kuota maksimal (${MAX_PHOTOS} foto) sudah tercapai. Hapus foto lama terlebih dahulu.`);
      return;
    }

    try {
      setIsUploading(true);
      const compressedSrc = await compressImageToWebP(selectedFile);
      const newPhoto = {
        id: `upload-${Date.now()}`,
        src: compressedSrc,
        title: uploadTitle.trim() || 'Untitled Frame',
        category: uploadCategory,
        meta: uploadMeta.trim() || '35MM / ARCHIVE',
        createdAt: Date.now(),
        isDefault: false
      };

      await saveStoredPhoto(newPhoto);
      setPhotos((prev) => [newPhoto, ...prev]);
      setShowUploadModal(false);
      setUploadTitle('');
      setSelectedFile(null);
      setPreviewUrl('');
      setUploadError('');
    } catch (err) {
      setUploadError(err.message || 'Terjadi kesalahan saat memproses foto.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeletePhoto = async (photo) => {
    if (photo.isDefault) return;
    if (!window.confirm(`Hapus foto "${photo.title}" dari galeri?`)) return;

    try {
      await deleteStoredPhoto(photo.id);
      setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
    } catch {
      // Ignore error
    }
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    const exists = categories.some((c) => c.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setNewCategoryName('');
      setShowAddCategory(false);
      return;
    }
    const updated = [...categories, trimmed];
    setCategories(updated);
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(updated));
    setUploadCategory(trimmed);
    setNewCategoryName('');
    setShowAddCategory(false);
  };

  const handleDeleteCategory = (cat) => {
    if (categories.length <= 1) {
      window.alert('Minimal harus ada 1 kategori.');
      return;
    }
    if (!window.confirm(`Hapus kategori "${cat}"? Foto tetap tersimpan di tab Semua.`)) return;
    const updated = categories.filter((c) => c !== cat);
    setCategories(updated);
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(updated));
    if (activeCategory === cat) {
      setActiveCategory('Semua');
    }
    if (uploadCategory === cat) {
      setUploadCategory(updated[0] || '');
    }
  };

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevLightbox = () =>
    setLightboxIndex((i) => (i > 0 ? i - 1 : filteredPhotos.length - 1));
  const nextLightbox = () =>
    setLightboxIndex((i) => (i < filteredPhotos.length - 1 ? i + 1 : 0));

  return (
    <div ref={pageRef} className="gallery-page">
      <div className="gallery-page-container">
        {/* Top Navigation Bar */}
        <div className="gallery-topbar">
          <button type="button" className="gallery-back-btn" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>{t.gallery.back}</span>
          </button>

          <div className="gallery-topbar-actions">
            <span className="gallery-quota-badge">
              {photos.length} / {MAX_PHOTOS} {t.gallery.frameLabel}
            </span>

            <button
              type="button"
              className={`gallery-creator-btn ${isCreatorMode ? 'is-active' : ''}`}
              onClick={handleToggleCreator}
            >
              {isCreatorMode ? <Unlock size={14} /> : <Lock size={14} />}
              <span>{isCreatorMode ? t.gallery.manageOn : t.gallery.manageOff}</span>
            </button>
          </div>
        </div>

        {/* Page Header */}
        <header className="gallery-header">
          <span className="section-number">{t.gallery.eyebrow}</span>
          <h1 className="gallery-title">{t.gallery.title}</h1>
          <p className="gallery-subtitle">
            {t.gallery.subtitle}
            {isCreatorMode && (
              <span className="gallery-creator-note">
                {' '}• {t.gallery.creatorNote} ({t.gallery.remainingLabel}: {remainingSlots}).
              </span>
            )}
          </p>
        </header>

        {/* Filter & Upload Toolbar */}
        <div className="gallery-toolbar">
          <div className="gallery-filters" role="tablist" aria-label="Filter kategori foto">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'Semua'}
              className={`gallery-filter-pill ${activeCategory === 'Semua' ? 'is-active' : ''}`}
              onClick={() => setActiveCategory('Semua')}
            >
              {t.gallery.allCategory}
            </button>

            {categories.map((cat) => (
              <div key={cat} className="gallery-filter-item">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`gallery-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
                {isCreatorMode && (
                  <button
                    type="button"
                    className="gallery-cat-remove"
                    onClick={() => handleDeleteCategory(cat)}
                    title={`Hapus kategori ${cat}`}
                    aria-label={`Hapus kategori ${cat}`}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            ))}

            {isCreatorMode && (
              showAddCategory ? (
                <form onSubmit={handleAddCategory} className="gallery-cat-add-form">
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder={t.gallery.categoryPlaceholder}
                    className="gallery-cat-input"
                    maxLength={24}
                    autoFocus
                  />
                  <button type="submit" className="gallery-cat-save-btn">
                    {t.gallery.saveCategory}
                  </button>
                  <button
                    type="button"
                    className="gallery-cat-cancel-btn"
                    onClick={() => {
                      setShowAddCategory(false);
                      setNewCategoryName('');
                    }}
                    aria-label="Batal"
                  >
                    <X size={14} />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  className="gallery-cat-add-btn"
                  onClick={() => setShowAddCategory(true)}
                >
                  <Plus size={13} />
                  <span>{t.gallery.addCategory}</span>
                </button>
              )
            )}
          </div>

          {isCreatorMode && (
            <button
              type="button"
              className="gallery-upload-trigger"
              disabled={remainingSlots === 0}
              onClick={() => setShowUploadModal(true)}
            >
              <Upload size={15} />
              <span>
                {remainingSlots === 0 ? t.gallery.quotaFull : t.gallery.uploadBtn}
              </span>
            </button>
          )}
        </div>

        {/* Gallery Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="gallery-empty">
            <p>{t.gallery.empty}</p>
          </div>
        ) : (
          <div className="gallery-grid">
            {filteredPhotos.map((photo, index) => (
              <article key={photo.id} className="gallery-card">
                <div
                  className="gallery-card-media"
                  onClick={() => openLightbox(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openLightbox(index)}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="gallery-card-img"
                  />
                  <div className="gallery-card-overlay">
                    <span className="gallery-card-zoom">{t.gallery.viewPhoto}</span>
                  </div>
                </div>

                <div className="gallery-card-info">
                  <div className="gallery-card-text">
                    <h2 className="gallery-card-title">{photo.title}</h2>
                    <span className="gallery-card-meta">
                      {photo.category.toUpperCase()} • {photo.meta}
                    </span>
                  </div>

                  {isCreatorMode && !photo.isDefault && (
                    <button
                      type="button"
                      className="gallery-delete-btn"
                      onClick={() => handleDeletePhoto(photo)}
                      title="Hapus foto"
                      aria-label={`Hapus ${photo.title}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Modal PIN Creator */}
      {showPinModal && (
        <div className="gallery-modal-backdrop" onClick={() => setShowPinModal(false)}>
          <div className="gallery-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-modal-header">
              <h3>{t.gallery.pinTitle}</h3>
              <button type="button" onClick={() => setShowPinModal(false)} aria-label="Tutup">
                <X size={18} />
              </button>
            </div>
            <p className="gallery-modal-desc">{t.gallery.pinDesc}</p>
            <form onSubmit={handlePinSubmit} className="gallery-modal-form">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder={t.gallery.pinPlaceholder}
                className="gallery-input"
                autoFocus
              />
              {pinError && <span className="gallery-error">{pinError}</span>}
              <button type="submit" className="gallery-submit-btn">
                {t.gallery.pinSubmit}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Upload Foto */}
      {showUploadModal && (
        <div className="gallery-modal-backdrop" onClick={() => setShowUploadModal(false)}>
          <div className="gallery-modal-card gallery-upload-modal" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-modal-header">
              <h3>{t.gallery.uploadTitle}</h3>
              <button type="button" onClick={() => setShowUploadModal(false)} aria-label="Tutup">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="gallery-modal-form">
              <div
                className="gallery-dropzone"
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  hidden
                />
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="gallery-upload-preview" />
                ) : (
                  <div className="gallery-dropzone-placeholder">
                    <ImagePlus size={28} />
                    <span>{t.gallery.dropzoneTitle}</span>
                    <small>{t.gallery.dropzoneHint}</small>
                  </div>
                )}
              </div>

              <div className="gallery-form-row">
                <label className="gallery-label">
                  {t.gallery.fieldTitle}
                  <input
                    type="text"
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder={t.gallery.fieldTitlePlaceholder}
                    className="gallery-input"
                    required
                  />
                </label>
              </div>

              <div className="gallery-form-two-col">
                <label className="gallery-label">
                  {t.gallery.fieldCategory}
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value)}
                    className="gallery-input"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>

                <label className="gallery-label">
                  {t.gallery.fieldMeta}
                  <input
                    type="text"
                    value={uploadMeta}
                    onChange={(e) => setUploadMeta(e.target.value)}
                    placeholder="35MM / STREET"
                    className="gallery-input"
                  />
                </label>
              </div>

              {uploadError && <span className="gallery-error">{uploadError}</span>}

              <button type="submit" className="gallery-submit-btn" disabled={isUploading}>
                {isUploading ? t.gallery.uploading : t.gallery.publish}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Fullscreen */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div className="gallery-lightbox" onClick={closeLightbox}>
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Tutup lightbox"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              prevLightbox();
            }}
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={filteredPhotos[lightboxIndex].src}
              alt={filteredPhotos[lightboxIndex].title}
              className="lightbox-img"
            />
            <div className="lightbox-caption">
              <strong>{filteredPhotos[lightboxIndex].title}</strong>
              <span>
                {filteredPhotos[lightboxIndex].category.toUpperCase()} • {filteredPhotos[lightboxIndex].meta}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              nextLightbox();
            }}
            aria-label="Foto berikutnya"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </div>
  );
}
