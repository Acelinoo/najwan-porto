import React, { createContext, useContext, useState, useEffect } from 'react';

const LANG_STORAGE_KEY = 'najwan_lang';

const TRANSLATIONS = {
  id: {
    nav: {
      about: 'TENTANG',
      journey: 'PERJALANAN',
      contact: 'KONTAK',
      gallery: 'DOKUMENTASI'
    },
    hero: {
      scroll: 'GULIR',
      portfolio: "PORTOFOLIO '26",
      role: 'FOTOGRAFI'
    },
    about: {
      sectionNum: '01 / TENTANG',
      sectionTitle: 'TENTANG',
      slides: [
        { badge: 'ARSIP PERSONAL', label: 'Najwan Farisan' },
        { badge: 'MUSIK KLASIK', label: 'Musik Klasik & Era 1990-an' },
        { badge: 'VESPA KLASIK', label: 'Vespa & Skuter Klasik' }
      ],
      blocks: [
        {
          title: 'Vespa & Skuter Klasik',
          body: 'Saya memiliki ketertarikan pada Vespa dan sepeda motor klasik karena nilai kebebasan, solidaritas, serta kebersamaan yang terjalin dalam komunitasnya. Bagi saya, Vespa bukan sekadar alat transportasi, melainkan bagian dari identitas dan ekspresi diri.'
        },
        {
          title: 'Musik Klasik & Era 1990-an',
          body: 'Saya menggemari musik era 1990-an dan dekade sebelumnya, khususnya karya dari The Beatles, Joy Division, New Order, Oasis, Suede, Pulp, dan Blur. Referensi musik tersebut menjadi bagian penting dalam keseharian serta selera artistik saya.',
          cta: 'Dengarkan Playlist Spotify'
        },
        {
          title: 'Fotografi',
          body: 'Saya memandang fotografi sebagai medium seni dan ekspresi visual. Saya menikmati proses mengabadikan momen, mengeksplorasi sudut pandang, serta merangkum cerita dan atmosfer melalui setiap bingkai gambar.'
        }
      ]
    },
    journey: {
      sectionNum: '02 / PERJALANAN',
      sectionTitle: 'PERJALANAN',
      headline: 'SETIAP PERJALANAN MEMILIKI ARAH DAN MAKNA.',
      paragraphs: [
        'Perjalanan akademik saya tidak selalu berada pada satu jalur yang linear. Saya mengawali pendidikan di bidang teknologi, lalu melanjutkan studi ke disiplin ilmu yang berbeda. Dari proses tersebut, saya memahami bahwa pengembangan diri dapat ditempuh melalui berbagai perspektif.',
        'Saya meyakini bahwa proses belajar merupakan komitmen jangka panjang. Semakin luas wawasan yang dipelajari, semakin besar pula kapasitas seseorang untuk berkembang dan memberikan kontribusi positif bagi lingkungan sekitar.',
        'Setiap individu memiliki titik awal, peluang, dan ritme perkembangan yang berbeda. Hal terpenting adalah menjaga konsistensi dalam belajar, menghargai setiap proses, serta terus berupaya menjadi pribadi yang bermanfaat.'
      ],
      eduTag: 'PENDIDIKAN & INDUSTRI',
      bentoLabel: 'FOKUS LINTAS DISIPLIN',
      bentoValue: 'Teknologi • Industri • Pemerintahan',
      nodes: [
        {
          category: 'PENDIDIKAN MENENGAH KEJURUAN',
          title: 'SMK — Rekayasa Perangkat Lunak (RPL)',
          paragraphs: [
            'Menempuh pendidikan kejuruan di bidang Rekayasa Perangkat Lunak dengan mempelajari dasar-dasar pengembangan situs web dan aplikasi. Pengalaman ini membentuk pemahaman awal saya mengenai logika sistem serta rekayasa digital.'
          ]
        },
        {
          category: 'KELAS INDUSTRI • 1 TAHUN',
          title: 'PT Nusantech — Program Kelas Industri',
          paragraphs: [
            'Mengikuti program kelas industri selama satu tahun di PT Nusantech sebelum melanjutkan pendidikan tinggi. Melalui program ini, saya memperoleh pengalaman langsung mengenai standar kerja industri teknologi, alur pengembangan perangkat lunak, serta kolaborasi tim secara profesional.'
          ]
        },
        {
          category: 'PENDIDIKAN TINGGI (S1)',
          title: 'S1 — Ilmu Pemerintahan',
          paragraphs: [
            'Saat ini sedang menempuh pendidikan strata satu (S1) pada program studi Ilmu Pemerintahan. Perpindahan disiplin ilmu ini menjadi bagian dari upaya memperluas perspektif sosial, tata kelola, dan kepemimpinan.',
            'Latar belakang pendidikan bukanlah batasan mutlak dalam menentukan arah masa depan. Dengan kemauan belajar yang konsisten, setiap kesempatan dapat menjadi ruang untuk bertumbuh dan berkarya secara profesional.'
          ]
        }
      ]
    },
    gear: {
      eyebrow: 'PERANGKAT & OPTIK',
      title: 'ALAT DOKUMENTASI.',
      canonTag: 'KAMERA UTAMA',
      canonName: 'Canon PowerShot G9 X',
      canonSpec: '1.0" CMOS • 28–84mm f/2.0–4.9',
      iphoneTag: 'PERANGKAT MOBILITAS',
      iphoneName: 'iPhone 15 — Hitam',
      iphoneSpec: '48MP Main • 26mm f/1.6'
    },
    showcase: {
      progressLabel: 'GULIR UNTUK MENJELAJAHI ARSIP',
      headline: 'ARSIP VISUAL.',
      subcopy: 'Dokumentasi perjalanan, potret jalanan, dan arsip visual yang terekam secara autentik.',
      cta: 'JELAJAHI DOKUMENTASI FOTO'
    },
    contact: {
      emailTag: '(EMAIL)',
      copyHint: 'Klik untuk menyalin.',
      copiedHint: 'Alamat email berhasil disalin.',
      elsewhereTag: '(TAUTAN LAINNYA)',
      nameLabel: 'NAMA LENGKAP',
      emailLabel: 'ALAMAT EMAIL',
      projectLabel: 'PESAN / DESKRIPSI PROYEK',
      submitIdle: 'KIRIM PESAN',
      submitSent: 'PESAN TERKIRIM ✓',
      submittedNote: 'Terima kasih. Pesan Anda telah berhasil dikirim.'
    },
    footer: {
      copy: '© 2026. Hak cipta dilindungi.',
      tagline: 'FOTOGRAFI EDITORIAL & DOKUMENTER'
    },
    gallery: {
      back: 'KEMBALI KE BERANDA',
      frameLabel: 'FRAME',
      manageOff: 'KELOLA GALERI',
      manageOn: 'MODE KELOLA AKTIF',
      eyebrow: 'ARSIP VISUAL / DOKUMENTASI',
      title: 'DOKUMENTASI FOTO',
      subtitle: 'Koleksi arsip fotografi, dokumentasi perjalanan, dan eksplorasi visual oleh Najwan Farisan.',
      creatorNote: 'Mode Kelola aktif',
      remainingLabel: 'sisa kuota',
      allCategory: 'Semua',
      addCategory: 'Kategori',
      categoryPlaceholder: 'Nama kategori...',
      saveCategory: 'Tambah',
      uploadBtn: 'UPLOAD FOTO BARU',
      quotaFull: 'KUOTA PENUH',
      empty: 'Belum ada foto pada kategori ini.',
      viewPhoto: 'LIHAT FOTO',
      pinTitle: 'Masuk Mode Kelola',
      pinDesc: 'Masukkan PIN untuk mengunggah atau menghapus foto di galeri (PIN default: 2026).',
      pinPlaceholder: 'Masukkan PIN...',
      pinSubmit: 'BUKA AKSES',
      pinError: 'PIN tidak sesuai. Silakan coba kembali.',
      uploadTitle: 'Unggah Foto Baru',
      dropzoneTitle: 'Pilih berkas foto (maksimal 5 MB)',
      dropzoneHint: 'Foto akan dioptimalkan otomatis ke format WebP untuk menjaga performa situs.',
      fieldTitle: 'JUDUL FOTO',
      fieldTitlePlaceholder: 'Contoh: Sore di Jalan Braga',
      fieldCategory: 'KATEGORI',
      fieldMeta: 'INFO KAMERA / TAG',
      uploading: 'MEMPROSES & MENYIMPAN...',
      publish: 'UNGGAH FOTO'
    }
  },
  en: {
    nav: {
      about: 'ABOUT',
      journey: 'JOURNEY',
      contact: 'CONTACT',
      gallery: 'ARCHIVE'
    },
    hero: {
      scroll: 'SCROLL',
      portfolio: "PORTFOLIO '26",
      role: 'PHOTOGRAPHY'
    },
    about: {
      sectionNum: '01 / ABOUT',
      sectionTitle: 'ABOUT',
      slides: [
        { badge: 'PERSONAL ARCHIVE', label: 'Najwan Farisan' },
        { badge: 'CLASSIC MUSIC', label: 'Classic & 90s Music' },
        { badge: 'CLASSIC VESPA', label: 'Vespa & Classic Scooter' }
      ],
      blocks: [
        {
          title: 'Vespa & Classic Scooter',
          body: 'I have a deep appreciation for Vespa and classic scooters because of the values of freedom, solidarity, and camaraderie within the community. For me, Vespa is more than transportation—it is a reflection of identity and personal expression.'
        },
        {
          title: 'Classic & 90s Music',
          body: 'I enjoy music from the 1990s and earlier decades, particularly works by The Beatles, Joy Division, New Order, Oasis, Suede, Pulp, and Blur. These timeless records shape both my daily routine and artistic sensibility.',
          cta: 'Listen on Spotify'
        },
        {
          title: 'Photography',
          body: 'I approach photography as an art medium and visual expression. I enjoy the process of observing moments, exploring perspectives, and preserving stories and atmosphere within every frame.'
        }
      ]
    },
    journey: {
      sectionNum: '02 / JOURNEY',
      sectionTitle: 'JOURNEY',
      headline: 'EVERY JOURNEY CARRIES ITS OWN DIRECTION.',
      paragraphs: [
        'My academic journey has never followed a single linear path. I began my education in technology before transitioning into a different discipline. Through that transition, I learned that personal growth can be cultivated from many perspectives.',
        'I believe learning is a lifelong commitment. The broader the knowledge we pursue, the greater our capacity to grow and contribute meaningfully to the people and communities around us.',
        'Every individual starts from a different place with their own pace and opportunities. What matters most is staying consistent in learning, respecting the process, and striving to remain purposeful.'
      ],
      eduTag: 'EDUCATION & INDUSTRY',
      bentoLabel: 'CROSS-DISCIPLINARY PATH',
      bentoValue: 'Technology • Industry • Governance',
      nodes: [
        {
          category: 'VOCATIONAL HIGH SCHOOL',
          title: 'SMK — Software Engineering (RPL)',
          paragraphs: [
            'Completed vocational studies in Software Engineering, focusing on the fundamentals of web and application development. This experience built my early foundation in systems logic and digital craftsmanship.'
          ]
        },
        {
          category: 'INDUSTRY CLASS • 1 YEAR',
          title: 'PT Nusantech — Industry Class Program',
          paragraphs: [
            'Completed a one-year industry class program at PT Nusantech prior to university. Through this program, I gained hands-on exposure to technology industry standards, software development workflows, and professional team collaboration.'
          ]
        },
        {
          category: 'UNDERGRADUATE DEGREE (B.A.)',
          title: 'Bachelor — Government Science',
          paragraphs: [
            'Currently pursuing an undergraduate degree in Government Science. This shift in academic focus is part of my effort to broaden my perspective on society, governance, and leadership.',
            'Educational background is never an absolute boundary for the future. With consistent curiosity and discipline, every opportunity becomes a space to grow and create professionally.'
          ]
        }
      ]
    },
    gear: {
      eyebrow: 'GEAR & OPTICS',
      title: 'DOCUMENTATION TOOLS.',
      canonTag: 'PRIMARY CAMERA',
      canonName: 'Canon PowerShot G9 X',
      canonSpec: '1.0" CMOS • 28–84mm f/2.0–4.9',
      iphoneTag: 'MOBILE GEAR',
      iphoneName: 'iPhone 15 — Black',
      iphoneSpec: '48MP Main • 26mm f/1.6'
    },
    showcase: {
      progressLabel: 'SCROLL TO EXPLORE ARCHIVE',
      headline: 'VISUAL ARCHIVE.',
      subcopy: 'Travel documentation, street portraits, and visual frames recorded authentically over time.',
      cta: 'EXPLORE PHOTO ARCHIVE'
    },
    contact: {
      emailTag: '(EMAIL)',
      copyHint: 'Click to copy.',
      copiedHint: 'Email address copied.',
      elsewhereTag: '(ELSEWHERE)',
      nameLabel: 'FULL NAME',
      emailLabel: 'EMAIL ADDRESS',
      projectLabel: 'PROJECT BRIEF / MESSAGE',
      submitIdle: 'SEND MESSAGE',
      submitSent: 'MESSAGE SENT ✓',
      submittedNote: 'Thank you. Your message has been sent.'
    },
    footer: {
      copy: '© 2026. All rights reserved.',
      tagline: 'EDITORIAL & DOCUMENTARY PHOTOGRAPHY'
    },
    gallery: {
      back: 'BACK TO HOME',
      frameLabel: 'FRAMES',
      manageOff: 'MANAGE GALLERY',
      manageOn: 'MANAGE MODE ACTIVE',
      eyebrow: 'VISUAL ARCHIVE / DOCUMENTATION',
      title: 'PHOTO ARCHIVE',
      subtitle: 'Curated photography archive, travel documentation, and visual explorations by Najwan Farisan.',
      creatorNote: 'Manage Mode active',
      remainingLabel: 'remaining slots',
      allCategory: 'All',
      addCategory: 'Category',
      categoryPlaceholder: 'Category name...',
      saveCategory: 'Add',
      uploadBtn: 'UPLOAD NEW PHOTO',
      quotaFull: 'QUOTA FULL',
      empty: 'No photos in this category yet.',
      viewPhoto: 'VIEW PHOTO',
      pinTitle: 'Enter Manage Mode',
      pinDesc: 'Enter PIN to upload or delete photos in the gallery (default PIN: 2026).',
      pinPlaceholder: 'Enter PIN...',
      pinSubmit: 'UNLOCK ACCESS',
      pinError: 'Incorrect PIN. Please try again.',
      uploadTitle: 'Upload New Photo',
      dropzoneTitle: 'Select photo file (max 5 MB)',
      dropzoneHint: 'Photos are automatically optimized to WebP to keep the site fast.',
      fieldTitle: 'PHOTO TITLE',
      fieldTitlePlaceholder: 'Example: Afternoon on Braga Street',
      fieldCategory: 'CATEGORY',
      fieldMeta: 'CAMERA INFO / TAG',
      uploading: 'PROCESSING & SAVING...',
      publish: 'UPLOAD PHOTO'
    }
  }
};

const LanguageContext = createContext({
  lang: 'id',
  setLang: () => {},
  toggleLang: () => {},
  t: TRANSLATIONS.id
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' ? 'en' : 'id';
    } catch {
      return 'id';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage error
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'id' ? 'en' : 'id'));
  const t = TRANSLATIONS[lang] || TRANSLATIONS.id;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
