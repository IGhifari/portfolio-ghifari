/**
 * Project data structure for portfolio showcase with bilingual support.
 * Separated into Featured Selected Works and Secondary Projects.
 */

export const selectedProjects = [
  {
    id: "akseskita",
    number: "01",
    categoryKey: "fullstack",
    category: {
      id: "PLATFORM WEB / AKSESIBILITAS",
      en: "WEB PLATFORM / ACCESSIBILITY",
    },
    title: "AksesKita",
    subtitle: {
      id: "Sistem Penjelajahan Aksesibilitas Publik",
      en: "Public Accessibility Discovery System",
    },
    description: {
      id: "Aplikasi web berfokus aksesibilitas yang dirancang untuk membantu penyandang disabilitas menemukan dan mengevaluasi ruang publik di area perkotaan berdasarkan fasilitas aksesibilitas terverifikasi, ramp, lift, dan fasilitas inklusif.",
      en: "An accessibility-focused web application designed to help individuals with disabilities discover and evaluate public spaces in urban areas based on verified accessibility facilities, ramps, elevators, and inclusive amenities.",
    },
    details: {
      problem: {
        id: "Informasi mengenai ketersediaan fasilitas ramah disabilitas (seperti ramp, lift, dan toilet aksesibel) di ruang publik perkotaan sering kali tidak terdokumentasi secara terpusat, sehingga menyulitkan perencanaan mobilitas bagi penyandang disabilitas.",
        en: "Information regarding disability-friendly facilities (such as ramps, elevators, and accessible restrooms) in urban public spaces is rarely documented in a centralized manner, making mobility planning difficult for individuals with disabilities.",
      },
      solution: {
        id: "Membangun platform penjelajahan ruang publik berbasis web yang menyajikan informasi fasilitas aksesibilitas terverifikasi dan memungkinkan evaluasi kelayakan lokasi secara transparan.",
        en: "Built a web-based public space discovery platform that presents verified accessibility facility data and enables transparent location evaluations.",
      },
      architecture: {
        id: "Aplikasi full-stack dengan antarmuka React + TypeScript di sisi klien serta RESTful API Express.js, Prisma ORM, dan database relasional PostgreSQL di sisi server.",
        en: "Full-stack architecture pairing a React + TypeScript client interface with an Express.js RESTful API, Prisma ORM, and a PostgreSQL relational database.",
      },
      features: {
        id: [
          "Pencarian dan penjelajahan ruang publik berdasarkan kategori fasilitas aksesibilitas (ramp, lift, fasilitas inklusif)",
          "Halaman detail lokasi dengan indikator fasilitas terverifikasi dan ulasan pengguna",
          "Antarmuka responsif dengan fokus pada keterbacaan kontras dan navigasi yang ramah aksesibilitas",
        ],
        en: [
          "Search and discovery of public spaces filtered by accessibility facilities (ramps, elevators, inclusive amenities)",
          "Detailed venue views with verified facility indicators and community evaluations",
          "Responsive interface with high contrast readability and accessible navigation",
        ],
      },
      contribution: {
        id: "Full-Stack Developer — merancang skema database Prisma/PostgreSQL, membangun endpoint REST API Express, serta mengimplementasikan antarmuka React + TypeScript.",
        en: "Full-Stack Developer — designed the Prisma/PostgreSQL database schema, built Express REST API endpoints, and implemented the React + TypeScript frontend.",
      },
      goals: {
        id: "Membangun direktori fasilitas publik inklusif yang mempermudah penyandang disabilitas dan lansia menemukan lokasi dengan fasilitas ramah aksesibilitas.",
        en: "Build an inclusive public facility directory enabling people with disabilities and the elderly to locate venues with verified accessibility amenities.",
      },
      process: {
        id: [
          "Riset kebutuhan navigasi inklusif dan fasilitas esensial (ramp kursi roda, lift khusus, toilet ramah disabilitas).",
          "Perancangan antarmuka berprinsip aksesibilitas dengan kontras tinggi, navigasi keyboard penuh, dan HTML semantik.",
          "Pengembangan arsitektur web interaktif dan sistem filter kategori fasilitas.",
          "Audit kepatuhan standar aksesibilitas web (WCAG 2.1 AA).",
        ],
        en: [
          "Researched inclusive navigation needs and essential amenities (wheelchair ramps, elevators, accessible restrooms).",
          "Designed accessible interfaces prioritizing high contrast, full keyboard navigation, and semantic HTML.",
          "Engineered interactive web views and multi-facility filter mechanisms.",
          "Conducted web accessibility compliance audits against WCAG 2.1 AA standards.",
        ],
      },
      learnings: {
        id: "Aksesibilitas web bukan sekadar fitur tambahan, melainkan prinsip inti rekayasa perangkat lunak. Menerapkan rasio kontras warna yang tepat, navigasi ramah pembaca layar (screen reader), dan indikator fokus yang jelas menghasilkan produk yang lebih andal untuk semua pengguna.",
        en: "Web accessibility is not an afterthought, but a core software engineering discipline. Enforcing proper color contrast ratios, screen reader compatibility, and clear keyboard focus indicators produces a more resilient product for all users.",
      },
    },
    image: "/images/projects/akseskita.webp",
    tags: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma"],
    github: "https://github.com/IGhifari/akses-kita",
    live: "https://akses-kita.vercel.app",
  },
  {
    id: "project-management",
    number: "02",
    categoryKey: "fullstack",
    category: {
      id: "MAGANG INDUSTRI / FULL-STACK",
      en: "INTERNSHIP / FULL-STACK",
    },
    title: "Project Management System",
    subtitle: {
      id: "Sistem Manajemen Proyek Internal — PT. AMA Salam Indonesia",
      en: "Internal Project Management System — PT. AMA Salam Indonesia",
    },
    description: {
      id: "Sistem manajemen proyek berbasis web yang dikembangkan selama program magang di PT. AMA Salam Indonesia untuk memantau progres tugas, alur kerja tim, dan pelacakan issue secara terpusat melalui papan kanban interaktif.",
      en: "A web-based project management system developed during the internship at PT. AMA Salam Indonesia for tracking task progress, team workflows, and issue monitoring through interactive kanban boards.",
    },
    details: {
      problem: {
        id: "Tim pengembang di PT. AMA Salam Indonesia membutuhkan ruang kerja terpusat untuk memantau status tugas lintas sprint, menetapkan prioritas, dan menyelaraskan progres tim tanpa bergantung pada pencatatan manual yang terfragmentasi.",
        en: "The development team at PT. AMA Salam Indonesia needed a centralized workspace to track task status across sprints, assign priorities, and align team progress without relying on fragmented manual records.",
      },
      solution: {
        id: "Membangun sistem manajemen proyek berbasis web untuk yayasan dengan papan kanban interaktif, alur kerja sprint terstruktur, dan pemantauan issue tim secara terintegrasi.",
        en: "Engineered a web-based project management system for the foundation featuring interactive kanban boards, structured sprint workflows, and integrated team issue monitoring.",
      },
      architecture: {
        id: "Frontend SPA menggunakan React, TypeScript, dan Tailwind CSS yang terhubung ke backend Express.js dengan Prisma ORM dan database PostgreSQL.",
        en: "Single-page application frontend built with React, TypeScript, and Tailwind CSS backed by an Express.js server, Prisma ORM, and PostgreSQL.",
      },
      features: {
        id: [
          "Manajemen tugas berbasis papan kanban dengan pembaruan status progres",
          "Pengorganisasian ruang kerja proyek, manajemen sprint, dan penugasan anggota tim",
          "Pemodelan relasional terstruktur untuk proyek, anggota, dan riwayat aktivitas tugas",
        ],
        en: [
          "Kanban-based task management with workflow status transitions",
          "Project workspace organization, sprint planning, and team member assignments",
          "Structured relational data modeling for projects, members, and task activity",
        ],
      },
      contribution: {
        id: "Frontend Developer Intern — berkolaborasi bersama tim pengembang dalam membangun antarmuka papan kanban responsif, pemantauan status tugas, serta integrasi alur kerja sistem.",
        en: "Frontend Developer Intern — collaborated with the development team to build responsive kanban board interfaces, task status monitoring, and system workflow integration.",
      },
      goals: {
        id: "Membangun sistem pemantauan progres dan issue tracking terpusat untuk tim pengembang internal yayasan selama masa magang di PT. AMA Salam Indonesia.",
        en: "Build a centralized progress and issue tracking system for the foundation's internal development team during the internship at PT. AMA Salam Indonesia.",
      },
      process: {
        id: [
          "Menganalisis alur kerja sprint internal dan kebutuhan pelacakan tugas tim yayasan.",
          "Merancang komponen antarmuka papan kanban interaktif berbasis React dan Tailwind CSS dengan kemudahan transisi status.",
          "Menghubungkan antarmuka ke backend Express.js, Prisma ORM, dan database PostgreSQL.",
          "Melakukan evaluasi performa halaman web dan aksesibilitas berbasis metrik audit Lighthouse.",
        ],
        en: [
          "Analyzed internal sprint workflows and task tracking requirements for the foundation's team.",
          "Designed interactive kanban UI components using React and Tailwind CSS with smooth status transitions.",
          "Connected frontend interfaces with Express.js backend services, Prisma ORM, and PostgreSQL.",
          "Evaluated web performance and accessibility based on Lighthouse audit metrics.",
        ],
      },
      learnings: {
        id: "Mengembangkan sistem manajemen proyek dalam lingkungan tim profesional melatih kedisiplinan koordinasi antarmuka, pemahaman alur kerja kanban nyata, serta kepatuhan terhadap kerahasiaan data internal perusahaan.",
        en: "Engineering a project management system in a professional team environment cultivated discipline in interface modularity, real-world kanban state workflows, and strict adherence to corporate system confidentiality.",
      },
    },
    image: "/images/projects/project_management.webp",
    tags: ["React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Express"],
    github: "https://github.com/mauladhanifadhilsalam/front-end-SLM-task-management",
    live: null,
  },
  {
    id: "id-kit",
    number: "03",
    version: "v1.2.0",
    categoryKey: "library",
    category: {
      id: "OPEN-SOURCE / LIBRARY",
      en: "OPEN-SOURCE / LIBRARY",
    },
    title: "@ghifari29/id-kit",
    subtitle: {
      id: "Library Utilitas TypeScript Offline untuk Data Indonesia",
      en: "Offline Zero-Dependency Indonesian TypeScript Utility Library",
    },
    description: {
      id: "Library utilitas TypeScript offline dan zero-dependency (Author & Maintainer) untuk kebutuhan data dan format Indonesia: Rupiah/terbilang, telepon & operator seluler, NIK, masking data pribadi, NPWP/NITKU, kode bank, hari libur SKB 3 Menteri & hari kerja, zona waktu WIB/WITA/WIT, serta data wilayah Kemendagri.",
      en: "Offline, zero-dependency TypeScript utility library (Author & Maintainer) for Indonesian data & formatting: Rupiah/terbilang, phone numbers & carrier detection, NIK, PII masking, NPWP/NITKU, bank codes, SKB 3 Menteri holidays & working days, WIB/WITA/WIT timezones, and Kemendagri region data.",
    },
    metrics: [
      { value: "0 Deps", label: { id: "Runtime Dependency", en: "Runtime Deps" } },
      { value: "9 Modul", label: { id: "10 Subpath Exports", en: "10 Subpath Exports" } },
      { value: "509 Test", label: { id: "Vitest di 3 Timezone", en: "Vitest across 3 TZ" } },
      { value: "ESM + CJS", label: { id: "Strict TS + .d.ts", en: "Strict TS + .d.ts" } },
    ],
    details: {
      problem: {
        id: "Pengembangan aplikasi Indonesia sering kali bergantung pada utilitas terpisah untuk format Rupiah, validasi NIK/NPWP, daftar hari libur SKB, serta kode wilayah Kemendagri—banyak di antaranya membawa dependensi berat, gagal saat diuji di luar zona waktu Asia/Jakarta (bug DST), atau membocorkan input sensitif pada pesan error.",
        en: "Indonesian software projects frequently rely on fragmented helpers for Rupiah formatting, NIK/NPWP checks, SKB holiday calendars, and Kemendagri region codes—many pulling heavy dependencies, failing outside Asia/Jakarta due to DST/timezone assumptions, or leaking sensitive inputs in error messages.",
      },
      goals: {
        id: "Membangun satu library TypeScript strict dengan 0 runtime dependency yang berjalan 100% offline di Node.js maupun browser, deterministik di berbagai zona waktu, tree-shakeable per modul, serta tervalidasi otomatis lewat unit test dan smoke test ekspor.",
        en: "Build a strict TypeScript library with zero runtime dependencies that executes 100% offline in both Node.js and browsers, behaves deterministically across timezones, supports tree-shakeable subpath imports, and passes automated export smoke tests.",
      },
      solution: {
        id: "Merancang dan mempublikasikan @ghifari29/id-kit berisi 9 modul domain Indonesia (10 subpath exports termasuk root), dikompilasi ke format ganda ESM + CJS + .d.ts lewat tsup dengan sideEffects: false, serta dilengkapi 509 unit test Vitest yang dijalankan di 3 timezone (UTC, America/New_York, Asia/Jakarta).",
        en: "Designed and published @ghifari29/id-kit with 9 Indonesian domain modules (10 subpath exports including root), compiled into dual ESM + CJS + .d.ts outputs via tsup with sideEffects: false, and backed by 509 Vitest unit tests verified across 3 timezones (UTC, America/New_York, Asia/Jakarta).",
      },
      architecture: {
        id: "Arsitektur TypeScript strict dengan tsup dual-output (ESM + CJS + deklarasi .d.ts) dan subpath exports tree-shakeable (@ghifari29/id-kit/<modul>). Seluruh kalkulasi kalender dan zona waktu memakai aritmetika UTC murni tanpa ketergantungan locale host atau DST, serta menerapkan kontrak error konsisten (TypeError/RangeError) tanpa menyertakan nilai input sensitif seperti NIK/NPWP/telepon.",
        en: "Strict TypeScript architecture compiled via tsup to dual ESM + CJS + .d.ts targets with tree-shakeable subpath exports (@ghifari29/id-kit/<module>). Calendar and timezone operations use pure UTC arithmetic immune to host locale/DST shifts, paired with consistent TypeError/RangeError contracts that never echo sensitive inputs.",
      },
      features: {
        id: [
          "format — terbilang, rupiah, parseRupiah, dan rupiahSingkat untuk nominal dan parsing mata uang Indonesia",
          "phone — normalizePhone, isValidPhone, dan detectOperator berdasarkan alokasi awalan operator seluler",
          "nik — parseNIK dan isValidNIK untuk struktur 16 digit (38 provinsi Kemendagri)",
          "mask — mask, maskNIK, maskPhone, dan maskAccount untuk sensor tampilan UI data pribadi",
          "npwp — parseNPWP, isValidNPWP, parseNITKU, dan isValidNITKU (NPWP 15/16 digit & NITKU 22 digit)",
          "bank — getBank dan listBank untuk referensi 31 kode bank 3 digit di Indonesia",
          "libur — cekLibur, daftarLibur, tahunTersedia, hitungHariKerja, dan tambahHariKerja berbasis SKB 3 Menteri 2025–2027",
          "waktu — formatTanggal, formatWaktu, formatTanggalWaktu, keZonaWaktu, dan zonaWaktuProvinsi (WIB/WITA/WIT)",
          "wilayah — getProvinsi, listProvinsi, getKabKota, listKabKota, dan cariWilayah (38 provinsi & 514 kab/kota Kemendagri)",
        ],
        en: [
          "format — terbilang, rupiah, parseRupiah, and rupiahSingkat for Indonesian currency formatting & parsing",
          "phone — normalizePhone, isValidPhone, and detectOperator for mobile number normalization and carrier prefixes",
          "nik — parseNIK and isValidNIK validating 16-digit structure across 38 Kemendagri provinces",
          "mask — mask, maskNIK, maskPhone, and maskAccount for safe UI masking of sensitive strings",
          "npwp — parseNPWP, isValidNPWP, parseNITKU, and isValidNITKU (15/16-digit NPWP & 22-digit NITKU)",
          "bank — getBank and listBank covering 31 official 3-digit Indonesian bank codes",
          "libur — cekLibur, daftarLibur, tahunTersedia, hitungHariKerja, and tambahHariKerja with SKB 3 Menteri 2025–2027 data",
          "waktu — formatTanggal, formatWaktu, formatTanggalWaktu, keZonaWaktu, and zonaWaktuProvinsi (WIB/WITA/WIT)",
          "wilayah — getProvinsi, listProvinsi, getKabKota, listKabKota, and cariWilayah (38 provinces & 514 regencies/cities)",
        ],
      },
      contribution: {
        id: "Author & Maintainer — merancang arsitektur API 9 modul (10 subpath exports), implementasi aritmetika UTC murni bebas bug DST, konsistensi error handling TypeError/RangeError tanpa kebocoran data sensitif, kurasi data Kemendagri & SKB 3 Menteri 2025–2027, serta pipeline GitHub Actions CI (509 unit test di UTC/America-New_York/Asia-Jakarta + smoke test ESM/CJS/DTS) dan rilis ke npm.",
        en: "Author & Maintainer — designed the 9-module API (10 subpath exports), engineered pure UTC arithmetic free of DST bugs, enforced TypeError/RangeError safety without echoing sensitive inputs, curated Kemendagri & SKB 3 Menteri 2025–2027 datasets, and built the GitHub Actions CI pipeline (509 tests across UTC/America-New_York/Asia-Jakarta + ESM/CJS/DTS export smoke tests) and npm release.",
      },
      process: {
        id: [
          "Menetapkan batasan domain dan kontrak tipe strict TypeScript untuk 9 modul utilitas Indonesia tanpa runtime dependency.",
          "Mengimplementasikan algoritma kalender dan zona waktu berbasis UTC murni serta konsistensi error TypeError/RangeError.",
          "Menyusun 509 unit test (Vitest) yang dijalankan pada 3 zona waktu berbeda (UTC, America/New_York, Asia/Jakarta) di GitHub Actions CI.",
          "Mengkonfigurasi build tsup (ESM + CJS + .d.ts), smoke test ekspor package.json, dan mempublikasikan @ghifari29/id-kit ke registry npm.",
        ],
        en: [
          "Defined strict TypeScript contracts and domain boundaries across 9 Indonesian utility modules with zero runtime dependencies.",
          "Implemented pure UTC calendar/timezone arithmetic and safe TypeError/RangeError contracts that mask sensitive inputs.",
          "Authored 509 Vitest unit tests verified across 3 distinct timezones (UTC, America/New_York, Asia/Jakarta) in GitHub Actions CI.",
          "Configured dual ESM + CJS + .d.ts builds with tsup, subpath export smoke tests, and published @ghifari29/id-kit to npm.",
        ],
      },
      learnings: {
        id: "Menguji kode kalender di zona waktu lintas benua (UTC, America/New_York, Asia/Jakarta) mengungkap betapa mudahnya Date lokal JavaScript mengalami pergeseran tanggal akibat DST. Memakai aritmetika UTC murni, memisahkan subpath exports untuk tree-shaking, serta menjaga pesan error agar tidak memantulkan input sensitif menjadi fondasi utama reliabilitas library ini.",
        en: "Running tests across global timezones (UTC, America/New_York, Asia/Jakarta) highlighted how easily local JavaScript Date operations drift around DST boundaries. Pure UTC arithmetic, tree-shakeable subpath exports, and redacting sensitive inputs from error messages became the core reliability pillars of this package.",
      },
    },
    image: "/images/projects/id-kit.webp",
    tags: ["TypeScript", "tsup", "Vitest", "GitHub Actions", "npm"],
    github: "https://github.com/IGhifari/id-kit",
    npm: "https://www.npmjs.com/package/@ghifari29/id-kit",
    live: null,
  },
  {
    id: "food-ecommerce",
    number: "04",
    categoryKey: "fullstack",
    category: {
      id: "E-COMMERCE / FULL-STACK",
      en: "E-COMMERCE / FULL-STACK",
    },
    title: "Food Marketplace",
    subtitle: {
      id: "Platform Produk Pertanian Segar",
      en: "Agricultural Produce Platform",
    },
    description: {
      id: "Platform e-commerce berbasis web modern untuk produk pertanian segar, menampilkan katalog produk lengkap, manajemen keranjang belanja, alur checkout, ulasan terverifikasi, dan pesan langsung pengguna-admin.",
      en: "A web-based e-commerce platform for agricultural produce, featuring product catalogs, cart state management, checkout workflows, customer reviews, and direct user-admin messaging.",
    },
    details: {
      problem: {
        id: "Distribusi produk pertanian segar membutuhkan etalase digital yang memudahkan pembeli menjelajahi katalog, mengelola keranjang belanja, serta berkomunikasi langsung dengan pengelola toko.",
        en: "Fresh agricultural produce distribution requires a clean digital storefront that lets buyers browse catalogs, manage shopping carts, and communicate directly with store administrators.",
      },
      solution: {
        id: "Membangun platform e-commerce end-to-end dengan katalog produk terstruktur, state keranjang belanja yang sinkron, alur checkout, ulasan pelanggan, dan fitur pesan pengguna-admin.",
        en: "Developed an end-to-end e-commerce platform with structured product catalogs, synchronized cart state, checkout workflows, customer reviews, and user-admin messaging.",
      },
      architecture: {
        id: "Aplikasi full-stack dengan React dan TypeScript pada sisi frontend serta Express.js, Prisma ORM, dan PostgreSQL untuk pengelolaan katalog, transaksi, dan pesan.",
        en: "Full-stack application combining a React and TypeScript frontend with Express.js, Prisma ORM, and PostgreSQL for catalog, order, and messaging persistence.",
      },
      features: {
        id: [
          "Katalog produk pertanian dengan pencarian dan penyaringan kategori",
          "Manajemen keranjang belanja dan alur checkout pesanan",
          "Sistem ulasan pelanggan terverifikasi dan komunikasi langsung pengguna-admin",
        ],
        en: [
          "Agricultural product catalog with search and category filtering",
          "Shopping cart state management and order checkout workflow",
          "Verified customer review system and direct user-to-admin messaging",
        ],
      },
      contribution: {
        id: "Full-Stack Developer — mengembangkan antarmuka toko dan manajemen state keranjang, merancang skema database Prisma, serta mengintegrasikan endpoint transaksi dan pesan.",
        en: "Full-Stack Developer — built the storefront UI and cart state management, designed Prisma schemas, and integrated order and messaging APIs.",
      },
    },
    image: "/images/projects/food.webp",
    tags: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    github: "https://github.com/IGhifari/web-food",
    live: "https://food-liart-one.vercel.app",
  },
  {
    id: "internship-journal",
    number: "05",
    categoryKey: "fullstack",
    category: {
      id: "MANAJEMEN / APLIKASI WEB",
      en: "MANAGEMENT / WEB APP",
    },
    title: "Internship Journal Siswa",
    subtitle: {
      id: "Manajemen Aktivitas & Log Siswa",
      en: "Student Activity & Log Management",
    },
    description: {
      id: "Sistem pelaporan berbasis web yang dibuat untuk membantu siswa kejuruan mencatat aktivitas magang harian, mengirimkan dokumentasi progres, serta memfasilitasi tinjauan terstruktur dan evaluasi performa dari mentor.",
      en: "A web-based reporting system created to help vocational students log daily internship activities, submit progress documentation, and facilitate structured mentor reviews and performance evaluations.",
    },
    details: {
      problem: {
        id: "Pencatatan jurnal kegiatan magang siswa secara manual menyulitkan pemantauan berkala, pengumpulan bukti dokumentasi, dan proses validasi oleh pembimbing.",
        en: "Manual paper-based internship logbooks make periodic monitoring, documentation submission, and mentor validation slow and difficult to track.",
      },
      solution: {
        id: "Merancang sistem jurnal magang berbasis web yang mendigitalkan pelaporan harian siswa serta menyediakan alur peninjauan dan evaluasi terstruktur bagi mentor.",
        en: "Created a web-based internship journal system that digitizes daily student reporting and provides a structured review and evaluation workflow for mentors.",
      },
      architecture: {
        id: "Antarmuka web menggunakan React dan Tailwind CSS yang terintegrasi dengan backend Laravel dan database relasional MySQL.",
        en: "Web interface built with React and Tailwind CSS integrated with a Laravel backend and MySQL relational database.",
      },
      features: {
        id: [
          "Pencatatan log aktivitas magang harian beserta unggahan dokumentasi progres",
          "Dasbor pembimbing/mentor untuk meninjau, memvalidasi, dan memberi evaluasi laporan siswa",
          "Rekapitulasi kehadiran dan riwayat kegiatan magang secara terpusat",
        ],
        en: [
          "Daily internship activity logging with progress documentation uploads",
          "Mentor dashboard for reviewing, validating, and evaluating student submissions",
          "Centralized attendance summaries and chronological activity history",
        ],
      },
      contribution: {
        id: "Full-Stack Web Developer — membangun antarmuka pelaporan siswa dan dasbor evaluasi serta mengintegrasikan autentikasi dan CRUD dengan backend Laravel & MySQL.",
        en: "Full-Stack Web Developer — implemented student reporting and mentor evaluation views and integrated authentication and CRUD workflows with Laravel & MySQL.",
      },
    },
    image: "/images/projects/internship.webp",
    tags: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    github: "https://github.com/IGhifari/internship-journal",
    live: null,
  },
  {
    id: "studyflow",
    number: "06",
    categoryKey: "fullstack",
    category: {
      id: "EDUTECH / FULL-STACK & AI",
      en: "EDUTECH / FULL-STACK & AI",
    },
    title: "StudyFlow",
    subtitle: {
      id: "Platform Pembelajaran Digital & AI",
      en: "Digital Learning & AI Platform",
    },
    description: {
      id: "Platform pembelajaran digital yang dirancang untuk membantu siswa mengelola aktivitas belajar, materi, catatan, tugas, dan progres pembelajaran dalam satu tempat.",
      en: "A digital learning platform designed to help students manage study activities, learning materials, notes, assignments, and learning progress all in one place.",
    },
    details: {
      problem: {
        id: "Materi pembelajaran, catatan, jadwal tugas, dan pemantauan progres belajar siswa sering kali terfragmentasi di berbagai aplikasi terpisah, menyulitkan siswa untuk mempertahankan alur belajar yang konsisten serta memahami dokumen materi yang padat secara efisien.",
        en: "Learning materials, study notes, assignment schedules, and student progress tracking are often fragmented across disparate apps, making it difficult for students to maintain a consistent learning rhythm and digest dense study documents efficiently.",
      },
      solution: {
        id: "Membangun platform pembelajaran terpadu dengan dashboard siswa dan admin, manajemen kursus dan tugas terstruktur, serta pemrosesan dokumen berbasis AI yang didukung antrean latar belakang BullMQ dan Redis.",
        en: "Engineered a digital learning platform with student and admin dashboards, structured course and assignment management, and AI-powered document processing using BullMQ background job queues and Redis.",
      },
      architecture: {
        id: "Arsitektur full-stack modern dengan frontend Next.js 15 dan TypeScript yang terhubung ke backend Express.js, Prisma ORM, dan PostgreSQL, diperkuat sistem antrean BullMQ + Redis untuk pemrosesan Gemini AI serta validasi skema Zod.",
        en: "Modern full-stack architecture pairing a Next.js 15 and TypeScript frontend with an Express.js backend, Prisma ORM, and PostgreSQL, enhanced by BullMQ + Redis queue workers for Gemini AI document processing and Zod schema validation.",
      },
      features: {
        id: [
          "Manajemen materi pembelajaran dan pengorganisasian modul kursus terstruktur",
          "Catatan dan tugas belajar interaktif beserta pelacakan progres siswa",
          "Pengelolaan kursus dengan dashboard terpisah untuk siswa dan admin",
          "Pemrosesan dan ekstraksi dokumen pembelajaran cerdas menggunakan Gemini AI secara asinkron",
          "Sistem autentikasi aman, arsitektur REST API modular, dan validasi data ketat dengan Zod",
        ],
        en: [
          "Course curriculum and learning material management with structured notes",
          "Interactive notes and assignment workflows with student progress tracking",
          "Course management with dedicated student and admin dashboards",
          "Intelligent asynchronous learning document processing and extraction using Gemini AI",
          "Secure authentication system, modular REST API services, and strict schema validation with Zod",
        ],
      },
      contribution: {
        id: "Full-Stack & AI Developer — merancang arsitektur aplikasi Next.js 15 & Express.js, memodelkan skema database Prisma/PostgreSQL, mengintegrasikan antrean BullMQ/Redis untuk pemrosesan dokumen Gemini AI, serta membangun sistem autentikasi dan API tervalidasi Zod.",
        en: "Full-Stack & AI Developer — designed the Next.js 15 & Express.js system architecture, modeled Prisma/PostgreSQL database schemas, integrated BullMQ/Redis worker queues for Gemini AI document parsing, and built authenticated REST APIs validated with Zod.",
      },
      goals: {
        id: "Menyediakan ruang belajar terintegrasi yang menggabungkan modul kursus, catatan interaktif, manajemen tugas, dan ekstraksi dokumen cerdas berbasis Gemini AI tanpa membebani performa client.",
        en: "Provide an integrated learning workspace uniting course modules, interactive notes, assignment management, and intelligent Gemini AI document processing without degrading client performance.",
      },
      process: {
        id: [
          "Perancangan skema basis data relasional PostgreSQL dengan Prisma ORM untuk entitas kursus, modul, tugas, dan catatan.",
          "Pembangunan layanan backend RESTful modular menggunakan Express.js dengan validasi skema runtime ketat berbasis Zod.",
          "Implementasi arsitektur asynchronous worker memanfaatkan antrean BullMQ dan Redis untuk menangani pemrosesan dokumen AI.",
          "Integrasi frontend Next.js 15 dengan TypeScript dan Tailwind CSS untuk rendering dashboard yang cepat dan responsif.",
        ],
        en: [
          "Relational schema modeling in PostgreSQL via Prisma ORM covering courses, modules, assignments, and notes.",
          "Modular RESTful backend service engineering in Express.js with strict runtime schema validation via Zod.",
          "Asynchronous worker architecture implementation using BullMQ and Redis queues for long-running AI document tasks.",
          "Next.js 15 frontend engineering with TypeScript and Tailwind CSS for fast, responsive dashboard rendering.",
        ],
      },
      learnings: {
        id: "Pemisahan tugas AI yang berdurasi panjang ke antrean latar belakang BullMQ + Redis terbukti krusial untuk mencegah pemblokiran event loop server HTTP. Selain itu, pengetikan statis menyeluruh dengan TypeScript dan validasi Zod meminimalisir inkonsistensi payload data antara client dan API.",
        en: "Decoupling heavy AI jobs to BullMQ + Redis background workers proved vital to keep the HTTP server event loop non-blocking. Additionally, end-to-end static typing with TypeScript and runtime Zod validation minimized payload inconsistencies across client and API boundaries.",
      },
    },
    image: "/images/projects/studyflow.webp",
    tags: ["Next.js 15", "TypeScript", "Express.js", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Gemini AI", "Zod"],
    github: "https://github.com/IGhifari/study-flow",
    live: null,
  },
  {
    id: "blue-horizon",
    number: "07",
    categoryKey: "webapp",
    category: {
      id: "LOGISTIK / APLIKASI WEB",
      en: "LOGISTICS / WEB APPLICATION",
    },
    title: "Blue Horizon – Portal Logistik",
    subtitle: {
      id: "Manajemen Perlengkapan & Logistik Divisi",
      en: "Divisional Equipment & Logistics Management",
    },
    description: {
      id: "Aplikasi manajemen perlengkapan dan logistik untuk membantu pengelolaan pengajuan kebutuhan, rekap data, serta pemantauan timeline pekerjaan setiap divisi secara terpusat.",
      en: "An equipment and logistics management application designed to centralize resource requisition requests, divisional data rollups, and project timeline monitoring.",
    },
    details: {
      problem: {
        id: "Koordinasi kebutuhan perlengkapan dan logistik antar-divisi yang dilakukan secara manual atau melalui grup pesan sering menyebabkan data pengajuan tercecer, bukti transaksi hilang, dan kendala transparansi pemantauan timeline kerja.",
        en: "Coordinating equipment and logistics needs across divisions manually or via messaging groups frequently leads to scattered requisition records, lost transaction receipts, and poor visibility into job timelines.",
      },
      solution: {
        id: "Mengembangkan portal logistik berbasis web terpusat untuk memfasilitasi pengajuan kebutuhan perlengkapan, rekap data divisi, upload bukti pembayaran, dan monitoring timeline pekerjaan secara transparan.",
        en: "Built a centralized web-based logistics portal to facilitate equipment requisition submissions, divisional data rollups, payment receipt uploads, and transparent job timeline monitoring.",
      },
      architecture: {
        id: "Single Page Application (SPA) berbasis React.js dan Vite yang dideploy di Vercel, terintegrasi dengan backend-as-a-service Supabase dan database PostgreSQL dengan autentikasi berbasis role dan divisi.",
        en: "Single Page Application (SPA) built with React.js and Vite deployed on Vercel, integrated with Supabase backend services and a PostgreSQL database featuring role- and division-based authentication.",
      },
      features: {
        id: [
          "Pengajuan kebutuhan perlengkapan dinamis dengan kategorisasi per divisi",
          "Rekapitulasi dan ringkasan data inventaris logistik berdasarkan divisi",
          "Panel manajemen data oleh admin untuk peninjauan dan persetujuan pengajuan",
          "Timeline dan monitoring linimasa progres pekerjaan setiap divisi secara terpusat",
          "Autentikasi aman dengan kontrol akses berbasis peran (role) dan divisi",
          "Integrasi database relasional dan penyimpanan data dengan Supabase & PostgreSQL",
          "Fitur upload dan verifikasi digital bukti transaksi pembayaran",
        ],
        en: [
          "Dynamic equipment requisition submissions categorized by division",
          "Divisional data summaries and logistics inventory rollups",
          "Administrative management panel for request review and status approval",
          "Centralized timeline tracking and division job progress monitoring",
          "Secure authentication with role-based and division-scoped access control",
          "Relational database integration and data persistence powered by Supabase & PostgreSQL",
          "Digital transaction receipt upload and verification features",
        ],
      },
      contribution: {
        id: "Web Developer — merancang antarmuka komponen React.js + Vite, mengintegrasikan autentikasi dan database Supabase/PostgreSQL, serta mengimplementasikan modul pengajuan kebutuhan, upload bukti transaksi, dan pemantauan timeline divisi.",
        en: "Web Developer — designed the React.js + Vite component architecture, integrated Supabase/PostgreSQL authentication and database services, and implemented requisition workflows, receipt uploads, and division timeline monitoring.",
      },
    },
    image: "/images/projects/bluehorizon.webp",
    tags: ["React.js", "Vite", "Supabase", "PostgreSQL", "JavaScript", "Vercel"],
    github: "https://github.com/IGhifari/blue-horizon-perlap",
    live: "https://blue-horizon-perlap.vercel.app/",
  },
  {
    id: "nusantra",
    number: "08",
    categoryKey: "fullstack",
    category: {
      id: "TRANSPORTASI PUBLIK / FULL-STACK",
      en: "PUBLIC TRANSIT / FULL-STACK",
    },
    title: "Nusantra",
    subtitle: {
      id: "Panduan Transportasi Publik Indonesia",
      en: "Indonesian Public Transit Guide",
    },
    description: {
      id: "Aplikasi web panduan transportasi publik Indonesia untuk pencarian rute, perbandingan waktu tempuh dan tarif, serta informasi kondisi perjalanan transit lintas wilayah Indonesia (Jabodetabek, Bandung Raya, Yogyakarta–Solo, Semarang Raya, dan cakupan regional).",
      en: "An Indonesian public transit guide web application for route search, travel time and fare comparison, and transit journey conditions across Indonesian regions (Jabodetabek, Bandung Raya, Yogyakarta–Solo, Semarang Raya, and regional coverage).",
    },
    metrics: [
      { value: "4+ Area", label: { id: "Cakupan Multi-Wilayah", en: "Multi-Region Coverage" } },
      { value: "Real-Time", label: { id: "Kondisi via WebSocket", en: "WebSocket Conditions" } },
      { value: "Monorepo", label: { id: "TypeScript Workspaces", en: "TypeScript Workspaces" } },
    ],
    details: {
      problem: {
        id: "Informasi rute transportasi publik, estimasi waktu tempuh, perbandingan tarif antar moda, dan kondisi perjalanan di berbagai kawasan metropolitan Indonesia sering kali tersebar di banyak sumber terpisah sehingga menyulitkan penumpang merencanakan perjalanan lintas koridor maupun antar wilayah.",
        en: "Public transit route information, travel time estimates, cross-mode fare comparisons, and journey conditions across Indonesian metropolitan areas are often fragmented across disparate sources, making it difficult for commuters to plan multi-corridor or regional trips.",
      },
      goals: {
        id: "Menyediakan panduan transportasi publik Indonesia terpusat yang memudahkan pencarian rute, perbandingan estimasi waktu dan tarif secara transparan, pemetaan interaktif berbasis Leaflet, serta pembaruan kondisi perjalanan secara real-time.",
        en: "Provide a centralized Indonesian public transit guide that simplifies route search, transparent travel time and fare comparisons, interactive Leaflet mapping, and real-time transit journey condition updates.",
      },
      solution: {
        id: "Membangun aplikasi web full-stack dalam arsitektur TypeScript monorepo (npm workspaces) yang menggabungkan antarmuka Next.js dan React bersama peta interaktif Leaflet + leaflet.markercluster, layanan API Express dengan PostgreSQL, serta pembaruan kondisi transit melalui WebSockets.",
        en: "Built a full-stack web application in a TypeScript monorepo (npm workspaces) combining a Next.js and React interface with interactive Leaflet + leaflet.markercluster maps, an Express and PostgreSQL backend, and WebSockets for live transit condition updates.",
      },
      architecture: {
        id: "Arsitektur TypeScript monorepo berbasis npm workspaces yang memisahkan aplikasi frontend Next.js + React (dengan visualisasi peta Leaflet dan leaflet.markercluster) dari layanan backend Express, basis data relasional PostgreSQL, dan kanal WebSockets, dilengkapi orkestrasi Docker Compose serta pipeline GitHub Actions CI.",
        en: "TypeScript monorepo architecture using npm workspaces separating the Next.js + React frontend (with Leaflet and leaflet.markercluster map visualization) from the Express backend, PostgreSQL relational database, and WebSockets channel, supported by Docker Compose orchestration and GitHub Actions CI.",
      },
      features: {
        id: [
          "Pencarian rute transportasi publik lintas koridor dan cakupan multi-wilayah (Jabodetabek, Bandung Raya, Yogyakarta–Solo, Semarang Raya, serta cakupan regional)",
          "Perbandingan estimasi waktu tempuh dan tarif antar opsi perjalanan transit",
          "Pemetaan halte, stasiun, dan rute interaktif menggunakan Leaflet dan leaflet.markercluster",
          "Pemantauan kondisi perjalanan transit secara langsung melalui koneksi WebSockets",
          "Infrastruktur pengembangan dan pengujian terstandarisasi dengan TypeScript monorepo (npm workspaces), Docker Compose, dan GitHub Actions CI",
        ],
        en: [
          "Public transit route search across corridors and Indonesian regions (Jabodetabek, Bandung Raya, Yogyakarta–Solo, Semarang Raya, and regional coverage)",
          "Side-by-side travel time and fare comparison across transit route options",
          "Interactive stop, station, and route mapping powered by Leaflet and leaflet.markercluster",
          "Live transit journey condition updates delivered over WebSockets",
          "Standardized development and CI workflow powered by a TypeScript monorepo (npm workspaces), Docker Compose, and GitHub Actions CI",
        ],
      },
      contribution: {
        id: "Full-Stack Developer — merancang arsitektur TypeScript monorepo (npm workspaces), membangun antarmuka pencarian rute & peta Leaflet di Next.js/React, mengembangkan API Express + PostgreSQL dan kanal WebSockets, serta menyiapkan Docker Compose dan GitHub Actions CI.",
        en: "Full-Stack Developer — architected the TypeScript monorepo (npm workspaces), built the Next.js/React route search and Leaflet map interface, developed the Express + PostgreSQL API and WebSockets channel, and configured Docker Compose and GitHub Actions CI.",
      },
      process: {
        id: [
          "Memetakan kebutuhan pencarian rute, perbandingan tarif/waktu tempuh, dan struktur data transportasi publik lintas wilayah Indonesia (Jabodetabek, Bandung Raya, Yogyakarta–Solo, Semarang Raya).",
          "Menyusun struktur TypeScript monorepo menggunakan npm workspaces serta lingkungan pengembangan lokal berbasis Docker Compose dan PostgreSQL.",
          "Mengimplementasikan antarmuka peta interaktif Next.js + React dengan Leaflet dan leaflet.markercluster serta layanan backend Express dan WebSockets.",
          "Mengotomatiskan pemeriksaan build dan kualitas kode melalui pipeline GitHub Actions CI.",
        ],
        en: [
          "Mapped route search workflows, fare/travel-time comparison requirements, and multi-region Indonesian transit coverage (Jabodetabek, Bandung Raya, Yogyakarta–Solo, Semarang Raya).",
          "Structured the TypeScript monorepo with npm workspaces alongside a containerized Docker Compose and PostgreSQL development setup.",
          "Implemented the interactive Next.js + React mapping UI using Leaflet and leaflet.markercluster paired with Express APIs and WebSockets.",
          "Automated build and code verification checks using GitHub Actions CI.",
        ],
      },
      learnings: {
        id: "Mengelola aplikasi transit multi-wilayah dalam satu TypeScript monorepo menjaga konsistensi tipe data antara antarmuka peta Next.js/Leaflet dan layanan Express/PostgreSQL. Menggabungkan pemodelan rute yang terstruktur dengan pembaruan WebSockets serta orkestrasi Docker Compose mempermudah pengembangan fitur peta dan kondisi perjalanan secara andal.",
        en: "Managing a multi-region transit application inside a TypeScript monorepo keeps data contracts consistent between the Next.js/Leaflet map UI and Express/PostgreSQL services. Pairing structured route data with WebSockets updates and Docker Compose orchestration enables reliable end-to-end development of mapping and transit condition features.",
      },
    },
    image: "/images/projects/nusantra.svg",
    tags: ["TypeScript", "Next.js", "React", "Leaflet", "Express", "PostgreSQL", "WebSockets", "Docker", "GitHub Actions"],
    github: "https://github.com/IGhifari/nusantra",
    live: null,
  },
];

export const otherProjects = [
  {
    id: "class-1ia08",
    categoryKey: "webapp",
    title: "Class 1IA08 Website",
    category: {
      id: "Aplikasi Web",
      en: "Web Application",
    },
    description: {
      id: "Website informasi kelas untuk mengelola dan menampilkan pengumuman, tugas, mata kuliah, serta informasi akademik Class 1IA08.",
      en: "A class information website for managing and displaying announcements, assignments, courses, and academic information for Class 1IA08.",
    },
    details: {
      problem: {
        id: "Pengumuman akademik, daftar tugas, dan jadwal mata kuliah kelas sering tersebar di berbagai grup pesan sehingga mudah terlewat oleh mahasiswa.",
        en: "Academic announcements, assignment deadlines, and course schedules are often scattered across chat groups, making them easy for students to miss.",
      },
      solution: {
        id: "Menyediakan portal informasi kelas terpusat untuk menampilkan pengumuman, tugas, daftar mata kuliah, dan agenda akademik Class 1IA08 secara rapi.",
        en: "Provided a centralized class portal to organize and display announcements, assignments, courses, and academic schedules for Class 1IA08.",
      },
      architecture: {
        id: "SPA berbasis React + Vite dengan Tailwind CSS, komponen shadcn/ui, React Router, animasi Framer Motion, serta backend-as-a-service Supabase.",
        en: "React + Vite SPA styled with Tailwind CSS, shadcn/ui components, React Router, Framer Motion animations, and Supabase backend services.",
      },
      features: {
        id: [
          "Papan pengumuman kelas dan pelacakan daftar tugas akademik",
          "Direktori jadwal mata kuliah dan informasi struktur kelas",
          "Antarmuka responsif untuk akses cepat melalui perangkat seluler maupun desktop",
        ],
        en: [
          "Class announcement board and academic assignment tracker",
          "Course schedule directory and class structure information",
          "Responsive layout optimized for quick mobile and desktop access",
        ],
      },
      contribution: {
        id: "Frontend / Web Developer — berkontribusi dalam pengembangan antarmuka halaman informasi akademik, komponen UI, dan integrasi data Supabase.",
        en: "Frontend / Web Developer — contributed to academic information views, UI components, and Supabase data integration.",
      },
    },
    image: "/images/projects/class1ia08.webp",
    tags: ["React", "Vite", "JavaScript", "Tailwind CSS", "shadcn/ui", "Supabase", "React Router", "Framer Motion"],
    github: "https://github.com/ikmalz/class-1IA08",
    live: "https://class-gokilll.vercel.app/",
  },
  {
    id: "ecovoyage",
    categoryKey: "game",
    title: "Game EcoVoyage - Pulau Harapan",
    category: {
      id: "Game Web Edukasi",
      en: "Educational Web Game",
    },
    description: {
      id: "Game web edukasi interaktif yang dibangun untuk mengedukasi pemain tentang keberlanjutan ekosistem laut dan konservasi lingkungan di sekitar Pulau Harapan.",
      en: "An interactive educational web game built to educate players on marine ecosystem sustainability and environmental conservation around Pulau Harapan.",
    },
    details: {
      problem: {
        id: "Materi edukasi mengenai konservasi laut dan ekosistem pesisir sering disampaikan secara satu arah sehingga kurang menarik bagi pelajar.",
        en: "Educational material on marine conservation and coastal ecosystems is often presented passively, reducing engagement for younger learners.",
      },
      solution: {
        id: "Membangun game web interaktif bertema Pulau Harapan yang mengajak pemain belajar menjaga kelestarian ekosistem laut melalui simulasi permainan langsung di browser.",
        en: "Built an interactive Pulau Harapan-themed browser game that teaches marine ecosystem conservation through hands-on gameplay.",
      },
      architecture: {
        id: "Aplikasi web ringan berbasis HTML5, CSS3, dan Vanilla JavaScript tanpa dependensi framework berat agar dapat dijalankan langsung di berbagai perangkat.",
        en: "Lightweight browser application built with HTML5, CSS3, and Vanilla JavaScript without heavy framework dependencies for broad device compatibility.",
      },
      features: {
        id: [
          "Alur permainan interaktif bertema pelestarian lingkungan Pulau Harapan",
          "Umpan balik visual dan skor untuk memperkuat pemahaman materi konservasi",
          "Dapat dimainkan langsung melalui browser tanpa instalasi tambahan",
        ],
        en: [
          "Interactive gameplay centered on Pulau Harapan environmental conservation",
          "Visual feedback and scoring mechanics that reinforce learning objectives",
          "Runs directly in the browser with zero installation required",
        ],
      },
      contribution: {
        id: "Game & Web Developer — mengimplementasikan logika permainan JavaScript, interaksi DOM, dan tata letak visual CSS3.",
        en: "Game & Web Developer — implemented JavaScript game logic, DOM interactions, and CSS3 visual layouts.",
      },
    },
    image: "/images/projects/pulauharapan.webp",
    tags: ["HTML5", "JavaScript", "CSS3"],
    github: "https://github.com/IGhifari/EcoVoyage-PulauHarapan",
    live: "https://ighifari.github.io/EcoVoyage-PulauHarapan/views/halamanAwal.html",
  },
  {
    id: "a-day-at-home",
    categoryKey: "game",
    title: "A Day At Home",
    category: {
      id: "Game Web Edukasi",
      en: "Educational Web Game",
    },
    description: {
      id: "Game web visual edukatif yang dibuat khusus untuk anak-anak tunarungu, memanfaatkan penceritaan interaktif dan isyarat visual untuk meningkatkan keterlibatan kognitif.",
      en: "A visual educational web game created specifically for deaf children, leveraging interactive storytelling and visual cues to enhance cognitive engagement.",
    },
    details: {
      problem: {
        id: "Media pembelajaran interaktif untuk anak-anak tunarungu membutuhkan pendekatan yang mengutamakan isyarat visual yang jelas tanpa bergantung pada instruksi audio.",
        en: "Interactive learning media for deaf children requires clear visual-first cues and storytelling without relying on audio instructions.",
      },
      solution: {
        id: "Mengembangkan game edukasi berbasis visual 'A Day At Home' yang mengenalkan benda dan aktivitas sehari-hari di rumah melalui ilustrasi dan interaksi ramah anak.",
        en: "Developed 'A Day At Home', a visual educational game introducing everyday household objects and activities through illustrations and child-friendly interactions.",
      },
      architecture: {
        id: "Aplikasi web interaktif berbasis React dan Tailwind CSS yang dioptimalkan untuk responsivitas visual dan kemudahan navigasi.",
        en: "Interactive web application built with React and Tailwind CSS optimized for visual clarity and straightforward navigation.",
      },
      features: {
        id: [
          "Permainan pengenalan objek dan aktivitas rumah berbasis isyarat visual penuh",
          "Penceritaan interaktif langkah demi langkah yang ramah bagi siswa SLB/tunarungu",
          "Antarmuka bersih dengan tombol aksi berukuran jelas dan mudah dijangkau",
        ],
        en: [
          "Visual-first object recognition and household activity gameplay",
          "Step-by-step interactive storytelling tailored for deaf / special-needs students",
          "Clean interface with accessible, high-visibility action controls",
        ],
      },
      contribution: {
        id: "Frontend Developer (Proyek Kompetisi Clevio) — membangun komponen interaksi permainan dengan React dan menyusun tampilan menggunakan Tailwind CSS.",
        en: "Frontend Developer (Clevio Competition Project) — built interactive game components with React and styled the interface using Tailwind CSS.",
      },
    },
    image: "/images/projects/seharidirumah.webp",
    tags: ["React", "Tailwind CSS"],
    github: "https://github.com/IGhifari/Project-Game-Clevio-SLB",
    live: "https://bendaditempatku.netlify.app/",
  },
  {
    id: "portfolio-ghifari",
    categoryKey: "webapp",
    title: "Portfolio Website",
    category: {
      id: "Aplikasi Web / Portofolio",
      en: "Web Application / Portfolio",
    },
    description: {
      id: "Website portofolio pengembang pribadi yang dirancang dengan estetika editorial gelap modern, mikro-interaksi taktil, tipografi responsif, dan aksen WebGL.",
      en: "Personal developer portfolio designed with modern dark editorial aesthetics, tactile micro-interactions, responsive typography, and WebGL accents.",
    },
    metrics: [
      { value: "ID / EN", label: { id: "Dwibahasa & hreflang", en: "Bilingual & hreflang" } },
      { value: "WCAG 2.1 AA", label: { id: "Audit Aksesibilitas", en: "Accessibility Audit" } },
      { value: "27 Halaman", label: { id: "Static SEO Prerender", en: "Static Prerendered Pages" } },
      { value: "0 CLS", label: { id: "Deferred Code-Split", en: "Deferred Code-Split" } },
    ],
    details: {
      problem: {
        id: "Menyajikan karya rekayasa perangkat lunak, latar belakang akademik, dan sertifikasi dalam satu halaman web yang cepat, responsif, dan mudah ditinjau oleh perekrut.",
        en: "Presenting software engineering work, academic background, and certifications in a single fast, responsive web experience that is easy for recruiters to evaluate.",
      },
      solution: {
        id: "Merancang portofolio interaktif bergaya editorial dengan dukungan dwibahasa (ID/EN), mode tema gelap/terang, studi kasus proyek, dan optimasi performa pemuatan.",
        en: "Designed an interactive editorial portfolio featuring bilingual (ID/EN) support, dark/light themes, project case studies, and lazy-loaded asset optimization.",
      },
      architecture: {
        id: "Aplikasi React 18 + Vite dengan Tailwind CSS, Framer Motion, code-splitting per section, kanvas shader WebGL OGL, dan integrasi formulir EmailJS + Zod.",
        en: "React 18 + Vite application using Tailwind CSS, Framer Motion, section-level code splitting, an OGL WebGL shader canvas, and EmailJS + Zod form integration.",
      },
      features: {
        id: [
          "Dukungan dwibahasa penuh (Indonesia & Inggris) dan tema Gelap/Terang",
          "Modal studi kasus proyek, penyaringan kategori, serta pratinjau sertifikat",
          "Optimasi performa dengan pemuatan audio tertunda, aset WebP, dan code splitting",
        ],
        en: [
          "Full bilingual (Indonesian & English) and Dark/Light theme support",
          "Project case study modal, category filtering, and certificate lightbox preview",
          "Performance-optimized with deferred audio loading, WebP assets, and code splitting",
        ],
      },
      contribution: {
        id: "Perancang & Pengembang Utama — merancang sistem desain, arsitektur komponen, animasi, dan optimasi performa.",
        en: "Sole Designer & Developer — engineered the design system, component architecture, motion interactions, and performance optimizations.",
      },
    },
    image: "/images/projects/portfolio.webp",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/IGhifari/Portfolio-ghifari",
    live: "https://www.ighifari.my.id/",
  },
];

/**
 * Combined list of all portfolio projects (selected + other).
 */
export const allProjects = [...selectedProjects, ...otherProjects];

/**
 * Helper to retrieve a single project by its unique slug ID (case-insensitive).
 * Returns null if not found.
 */
export const getProjectBySlug = (slug) => {
  if (!slug || typeof slug !== 'string') return null;
  const normalized = slug.trim().toLowerCase();
  return allProjects.find((p) => p.id.toLowerCase() === normalized) || null;
};
