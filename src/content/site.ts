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
  photo: '/me.jpg',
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

const fawazFly: Project = {
  title: 'Fawaz Fly',
  category: { id: 'AI Agent · Web App', en: 'AI Agent · Web App' },
  year: '2026',
  summary: {
    id: 'Asisten maskapai berbasis AI agent: calon penumpang cukup bertanya lewat chat untuk mencari jadwal, membandingkan harga, melihat kursi, dan memahami aturan bagasi.',
    en: 'An AI-agent airline assistant: travellers just ask in chat to find schedules, compare fares, browse seats, and understand baggage rules.',
  },
  role: { id: 'Full-stack & AI Engineer', en: 'Full-stack & AI Engineer' },
  duration: { id: 'Proyek pribadi', en: 'Personal project' },
  team: { id: 'Solo', en: 'Solo' },
  challenge: {
    id: 'Mencari penerbangan biasanya berarti mengisi banyak formulir dan filter. Tantangannya: membuat pengalaman yang terasa seperti bertanya ke petugas maskapai, tapi jawabannya tetap akurat sesuai data jadwal, harga, dan kursi yang sebenarnya.',
    en: 'Searching for flights usually means filling in forms and filters. The challenge: make it feel like asking an airline agent, while keeping every answer accurate to the real schedule, fare, and seat data.',
  },
  solution: {
    id: 'AI agent memahami pertanyaan bahasa alami ("besok ada penerbangan Jakarta ke Bali?") lalu memanggil data penerbangan dan menampilkan hasilnya sebagai kartu interaktif, bukan teks saja. Dari kartu itu pengguna bisa membuka peta kursi (kelas bisnis, pintu darurat, kursi terisi), lalu masuk untuk menahan kursi dan mengecek booking. Prinsipnya: AI mencarikan, pengguna yang memutuskan.',
    en: 'The AI agent understands natural-language questions ("any flights from Jakarta to Bali tomorrow?"), queries the flight data, and returns interactive cards rather than plain text. From a card, users open a seat map (business class, emergency exits, taken seats), then sign in to hold seats and check their booking. The principle: the AI searches, the user decides.',
  },
  result: {
    id: 'Aplikasi sudah live di Vercel dengan alur lengkap dari tanya-jawab, pilih penerbangan, pilih kursi (hingga 4), sampai login dan cek booking.',
    en: 'Live on Vercel with a complete flow: ask, pick a flight, choose seats (up to 4), then sign in and check the booking.',
  },
  tech: ['Next.js', 'React', 'TypeScript', 'AI Agent', 'Tool Calling', 'Vercel'],
  liveUrl: 'https://fawaz-fly-fe.vercel.app/',
  image: '/projects/fawaz-fly-hero.jpg',
  gallery: ['/projects/fawaz-fly-chat.jpg', '/projects/fawaz-fly-seat.jpg'],
  gradient: ['#7B9BFF', '#3A2BFF'],
};

const kopiKita: Project = {
  title: 'Kopi Kita — CS Agent UMKM',
  category: { id: 'AI Agent · Customer Service', en: 'AI Agent · Customer Service' },
  year: '2026',
  summary: {
    id: 'Customer service berbasis AI agent untuk UMKM kedai kopi: pelanggan bisa melihat menu, bertanya harga dan stok, lalu memesan langsung lewat chat dari mejanya.',
    en: 'An AI-agent customer service for a small coffee shop: customers browse the menu, ask about prices and stock, and order straight from their table via chat.',
  },
  role: { id: 'Full-stack & AI Engineer', en: 'Full-stack & AI Engineer' },
  duration: { id: 'Proyek pribadi', en: 'Personal project' },
  team: { id: 'Solo', en: 'Solo' },
  challenge: {
    id: 'UMKM jarang punya staf khusus untuk menjawab pertanyaan pelanggan sambil mencatat pesanan. Tantangannya: membuat CS otomatis yang terasa ramah seperti barista, tapi jawabannya selalu sesuai data menu, harga, dan stok yang sebenarnya.',
    en: 'Small businesses rarely have dedicated staff to answer customer questions while taking orders. The challenge: build an automated CS that feels as friendly as a barista, yet always answers from the real menu, price, and stock data.',
  },
  solution: {
    id: 'AI agent memakai tool calling (misalnya cek_produk) untuk mengambil data menu dan stok sebelum menjawab, dan langkah tool yang dipakai ditampilkan di chat supaya transparan. Layarnya dibagi dua: katalog menu bergambar dengan filter kategori dan label "Habis", serta panel chat dan daftar pesanan. Pelanggan memilih nomor meja agar pesanan diantar ke tempat yang tepat.',
    en: 'The AI agent uses tool calling (e.g. cek_produk) to fetch menu and stock data before answering, and the tool steps are shown in the chat for transparency. The screen is split in two: an illustrated menu catalogue with category filters and "sold out" labels, and a chat panel with the order list. Customers pick a table number so orders reach the right seat.',
  },
  result: {
    id: 'Aplikasi sudah live di Vercel dengan alur lengkap: jelajah menu, tanya CS, pilih meja, sampai pesan lewat chat.',
    en: 'Live on Vercel with a complete flow: browse the menu, ask the CS agent, pick a table, and order via chat.',
  },
  tech: ['Next.js', 'React', 'TypeScript', 'AI Agent', 'Tool Calling', 'Vercel'],
  liveUrl: 'https://cs-agent-umkm-web.vercel.app/',
  image: '/projects/kopi-kita-menu.jpg',
  gallery: ['/projects/kopi-kita-chat.jpg', '/projects/kopi-kita-table.jpg'],
  gradient: ['#E8B48A', '#8A5A3C'],
};

export const projects: Project[] = [fawazFly, kopiKita];

export const socials = [
  { name: 'GitHub', handle: '/FawazHutomiA', url: 'https://github.com/FawazHutomiA' },
  { name: 'LinkedIn', handle: '/in/hutomi98', url: 'https://www.linkedin.com/in/hutomi98' },
  { name: 'Email', handle: 'hutomifawaza@gmail.com', url: 'mailto:hutomifawaza@gmail.com' },
];
