// ============================================================
//  KONTEN WEBSITE — ubah isi file ini dengan data kamu sendiri.
//  Setiap teks punya versi Indonesia (id) dan English (en).
//  Gambar: taruh file di folder /public lalu tulis path-nya, mis. '/projects/app-1.jpg'.
// ============================================================

export type Lang = 'id' | 'en';
export type Text = Record<Lang, string>;

export const tx = (t: Text, lang: Lang) => t[lang];

export const site = {
  name: 'Fawaz Hutomi Abdurahman',
  /** Nama pendek: dipakai di sapaan dan papan gerbang taman */
  shortName: 'Fawaz',
  initials: 'FH',
  email: 'hutomifawaza@gmail.com',
  location: 'Tangerang, Indonesia',
  /** Warna aksen utama situs */
  accent: '#FF4F8B',
  role: { id: 'AI Engineer · Product Engineer · Software Engineer', en: 'AI Engineer · Product Engineer · Software Engineer' } as Text,
  description: {
    id: 'Portofolio Fawaz Hutomi Abdurahman — Full Stack Software Engineer & Product Engineer dengan pengalaman 6+ tahun.',
    en: 'Portfolio of Fawaz Hutomi Abdurahman — Full Stack Software Engineer & Product Engineer with 6+ years of experience.',
  } as Text,
  /** Link file CV di folder /public — kosongkan '' untuk menyembunyikan tombol */
  cvUrl: '/cv.pdf',
  /** Foto profil, mis. '/me.jpg' — kosongkan '' untuk placeholder inisial */
  photo: '',
};

export const about = {
  paragraphs: [
    {
      id: 'Full Stack Software Engineer dengan pengalaman 6+ tahun (2020–sekarang) merancang, membangun, dan merawat aplikasi web yang skalabel dari ujung ke ujung. Kuat di frontend maupun backend dengan JavaScript, React.js, Vue.js, Next.js, Nuxt.js, NestJS, Golang, dan PostgreSQL: membangun antarmuka responsif yang pixel-perfect, mengembangkan RESTful API, dan merancang database relasional.',
      en: 'Full Stack Software Engineer with 6+ years of experience (2020–present) designing, building and maintaining scalable web applications end to end. Strong across frontend and backend with JavaScript, React.js, Vue.js, Next.js, Nuxt.js, NestJS, Golang and PostgreSQL: building responsive, pixel-perfect interfaces, developing RESTful APIs and designing relational databases.',
    },
    {
      id: 'Kini berperan sebagai Product Engineer, menerjemahkan kebutuhan bisnis menjadi fitur yang berpusat pada pengguna bersama tim lintas fungsi. Berlatar belakang akademis di bidang Kecerdasan Buatan, dengan skripsi yang menerapkan algoritma Forward Chaining untuk penalaran dan pengambilan keputusan berbasis aturan.',
      en: 'Now working as a Product Engineer, turning business requirements into user-centric features with cross-functional teams. Academic background in Artificial Intelligence, with a thesis implementing the Forward Chaining algorithm for rule-based reasoning and decision-making.',
    },
  ] as Text[],
  skills: ['React.js', 'Vue.js', 'Next.js', 'Nuxt.js', 'NestJS', 'Golang', 'PostgreSQL', 'RESTful API', 'Full Stack', 'AI & Rule-Based Systems', 'Product Engineering'],
  languages: ['JavaScript', 'Golang', 'SQL', 'Python'],
};

export type Experience = {
  period: Text;
  position: string;
  company: string;
  location: string;
  description?: Text;
  highlights?: Text[];
};

export const experience: Experience[] = [
  {
    period: { id: 'Jul 2026 — Sekarang', en: 'Jul 2026 — Present' },
    position: 'Product Engineer',
    company: 'Sprout Digital Labs',
    location: 'Tangerang',
    description: {
      id: 'Menerjemahkan kebutuhan bisnis dan pengguna menjadi fitur produk yang skalabel, bersama tim lintas fungsi.',
      en: 'Translating business requirements and user needs into scalable product features with cross-functional teams.',
    },
  },
  {
    period: { id: 'Nov 2025 — Jun 2026', en: 'Nov 2025 — Jun 2026' },
    position: 'Software Engineer',
    company: 'Sprout Digital Labs',
    location: 'Tangerang',
    highlights: [
      {
        id: 'Qinerja — Full stack: mengembangkan dan merawat fitur end-to-end, dari antarmuka frontend, layanan backend, hingga desain database relasional.',
        en: 'Qinerja — Full stack: developed and maintained end-to-end features covering frontend interfaces, backend services and relational database design.',
      },
      {
        id: 'SIMMedia — Computer vision: membangun klasifikasi kualitas gambar (deteksi blur) dengan metode Laplacian Variance dan ambang yang bisa diatur, terintegrasi ke alur validasi gambar.',
        en: 'SIMMedia — Computer vision: built image-quality classification (blur detection) using the Laplacian Variance method with a configurable threshold, integrated into the image validation workflow.',
      },
      {
        id: 'Spectra — Frontend: antarmuka responsif dan pixel-perfect dengan perhatian tinggi pada detail UI/UX dan konsistensi visual.',
        en: 'Spectra — Frontend: responsive, pixel-perfect interfaces with close attention to UI/UX detail and visual consistency.',
      },
      {
        id: 'Intelligence Platform — Fitur pencarian identitas berbasis nomor telepon, mencakup integrasi frontend-backend dan pemrosesan data.',
        en: 'Intelligence Platform — Phone-number-based identity lookup features, covering frontend-backend integration and data processing.',
      },
      {
        id: 'Labamu — Sistem POS: fitur frontend, integrasi backend, dan alur bisnis untuk operasional merchant dan manajemen transaksi.',
        en: 'Labamu — POS system: frontend features, backend integrations and business workflows for merchant operations and transaction management.',
      },
    ],
  },
  {
    period: { id: 'Jan 2023 — Nov 2025', en: 'Jan 2023 — Nov 2025' },
    position: 'Developer',
    company: 'PT Motiolabs Digital Indonesia',
    location: 'Bandung',
    highlights: [
      {
        id: 'Mengembangkan frontend platform dengan Vue.js dan Pinia untuk interaksi yang mulus dan responsif.',
        en: "Developed the platform's frontend using Vue.js with Pinia for smooth, responsive user interactions.",
      },
      { id: 'Membangun API Golang yang dioptimalkan untuk performa dan keandalan.', en: 'Created Golang APIs optimized for performance and reliability.' },
    ],
  },
  {
    period: { id: 'Jul 2022 — Des 2022', en: 'Jul 2022 — Dec 2022' },
    position: 'Frontend Developer',
    company: 'PT. Whalez Digital Technology',
    location: 'Bandung',
    description: {
      id: 'Mengembangkan frontend platform dengan Vue.js dan Pinia untuk interaksi yang mulus dan responsif.',
      en: "Developed the platform's frontend using Vue.js with Pinia for smooth, responsive user interactions.",
    },
  },
  {
    period: { id: 'Mar 2021 — Jun 2022', en: 'Mar 2021 — Jun 2022' },
    position: 'Fullstack Developer',
    company: 'Dimy Tech',
    location: 'Bandung',
    highlights: [
      {
        id: 'Mengembangkan frontend platform dengan Vue.js dan Pinia.',
        en: "Developed the platform's frontend using Vue.js with Pinia.",
      },
      {
        id: 'Merancang dan merawat RESTful API dengan Laravel (PHP): logika bisnis, integrasi database, dan pemrosesan data.',
        en: 'Designed and maintained RESTful APIs with Laravel (PHP): business logic, database integrations and data processing.',
      },
    ],
  },
];

export const education = {
  school: 'Universitas Islam Negeri Sunan Gunung Djati Bandung',
  degree: { id: 'S.T. — Teknik Informatika · IPK 3.44 / 4.00', en: 'B.Eng. — Informatics Engineering · GPA 3.44 / 4.00' } as Text,
  period: { id: 'Sep 2016 — Jun 2020', en: 'Sep 2016 — Jun 2020' } as Text,
};

export type Project = {
  title: string;
  category: Text;
  year: string;
  summary: Text;
  role: Text;
  duration: Text;
  team: Text;
  challenge: Text;
  solution: Text;
  result: Text;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Gambar utama & galeri (opsional). Kosong = placeholder gradien. */
  image?: string;
  gallery?: string[];
  gradient: [string, string];
};

const placeholderProject = (n: number, gradient: [string, string]): Project => ({
  title: `[Nama Proyek ${n}]`,
  category: { id: '[Kategori]', en: '[Category]' },
  year: '[Tahun]',
  summary: {
    id: '[Ringkasan satu-dua kalimat: masalah apa yang diselesaikan proyek ini, dan untuk siapa.]',
    en: '[A one- or two-sentence summary: what problem this project solves, and for whom.]',
  },
  role: { id: '[Peran kamu]', en: '[Your role]' },
  duration: { id: '[x bulan]', en: '[x months]' },
  team: { id: '[Solo / x orang]', en: '[Solo / x people]' },
  challenge: {
    id: '[Masalah atau batasan utama yang harus dipecahkan.]',
    en: '[The main problem or constraint you had to solve.]',
  },
  solution: {
    id: '[Pendekatan yang kamu ambil dan keputusan penting di baliknya.]',
    en: '[The approach you took and the key decisions behind it.]',
  },
  result: {
    id: '[Dampak nyata: angka, umpan balik pengguna, atau apa yang kamu pelajari.]',
    en: '[Real impact: numbers, user feedback, or what you learned.]',
  },
  tech: ['[Teknologi]', '[Teknologi]', '[Teknologi]'],
  liveUrl: '#',
  repoUrl: '#',
  gradient,
});

export const projects: Project[] = [
  placeholderProject(1, ['#FF9EB8', '#FF4F8B']),
  placeholderProject(2, ['#7FE0D6', '#2EC4B6']),
  placeholderProject(3, ['#FFE08A', '#FF9F1C']),
  placeholderProject(4, ['#C9B8FF', '#7B5CFF']),
];

export const socials = [
  { name: 'GitHub', handle: '/FawazHutomiA', url: 'https://github.com/FawazHutomiA' },
  { name: 'LinkedIn', handle: '/in/hutomi98', url: 'https://www.linkedin.com/in/hutomi98' },
  { name: 'Website', handle: 'fawazhutomia.github.io', url: 'https://fawazhutomia.github.io' },
  { name: 'Email', handle: 'hutomifawaza@gmail.com', url: 'mailto:hutomifawaza@gmail.com' },
];
