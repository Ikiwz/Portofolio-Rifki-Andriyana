/*
 * ============================================================================
 *  PORTFOLIO DATA — PANDUAN EDIT
 * ============================================================================
 *
 *  File ini berisi SELURUH konten website portofolio Anda dalam dua bahasa
 *  (Bahasa Indonesia = 'id', English = 'en').
 *
 *  CARA MENGEDIT:
 *  1. Cari bagian yang ingin diubah (hero, about, experience, dll.)
 *  2. Ganti teks sesuai kebutuhan Anda
 *  3. Pastikan kedua versi bahasa (id & en) diperbarui
 *  4. Untuk proyek: tambah/hapus objek di array 'projects'
 *  5. Untuk skills: tambah/hapus item di masing-masing kategori
 *
 *  BAGIAN-BAGIAN:
 *  - hero          → Nama, peran, tagline, CTA buttons
 *  - status        → Ketersediaan kerja & lokasi
 *  - metrics       → Angka pencapaian / fokus utama
 *  - about         → Tentang saya (paragraf)
 *  - experience    → Riwayat kerja, riset, pendidikan
 *  - skills        → Keahlian terkategori (Web & Backend, IoT & AR, dll.)
 *  - projects      → Proyek unggulan + studi kasus lengkap
 *  - contact       → Info kontak, media sosial, label form
 *  - navLinks      → Label navigasi (Beranda, Proyek, dll.)
 *  - footer        → Teks footer / copyright
 *
 *  TIP: Gunakan Ctrl+F untuk mencari bagian yang ingin diedit.
 * ============================================================================
 */

export const portfolioData = {
  // ── NAVIGASI ──────────────────────────────────────────────────────────
  navLinks: {
    id: [
      { label: "Beranda", href: "#hero" },
      { label: "Proyek", href: "#projects" },
      { label: "Pengalaman", href: "#experience" },
      { label: "Keahlian", href: "#skills" },
      { label: "Kontak", href: "#contact" },
    ],
    en: [
      { label: "Home", href: "#hero" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
  },

  // ── HERO SECTION ──────────────────────────────────────────────────────
  hero: {
    photo: "/profile.jpg",
    id: {
      greeting: "Halo, saya",
      name: "Rifki Andriyana",
      role: "Software Engineer • IoT Developer • Data Analyst Enthusiast",
      tagline:
        "Lulusan Teknik Informatika Universitas Muhammadiyah Sukabumi yang berfokus pada pengembangan aplikasi web, integrasi sistem IoT, serta pengolahan data untuk menghasilkan informasi yang akurat. Terbiasa juga menangani kendala teknis perangkat lunak maupun keras untuk mendukung kelancaran operasional.",
      cta_projects: "Lihat Proyek",
      cta_cv: "Unduh CV",
    },
    en: {
      greeting: "Hi, I'm",
      name: "Rifki Andriyana",
      role: "Software Engineer • IoT Developer • Data Analyst Enthusiast",
      tagline:
        "Informatics Engineering graduate from Universitas Muhammadiyah Sukabumi focusing on web application development, IoT system integration, and data processing to generate accurate insights. Also accustomed to handling software and hardware technical issues to support smooth daily operations.",
      cta_projects: "View Projects",
      cta_cv: "Download CV",
    },
  },

  // ── STATUS & LOKASI ───────────────────────────────────────────────────
  status: {
    id: {
      available: true,
      label: "Terbuka untuk Peluang Baru",
      location: "Sukabumi, Jawa Barat, Indonesia",
      timezone: "GMT+7 (WIB)",
    },
    en: {
      available: true,
      label: "Open to Opportunities",
      location: "Sukabumi, West Java, Indonesia",
      timezone: "GMT+7 (WIB)",
    },
  },

  // ── METRIK / FOKUS UTAMA ──────────────────────────────────────────────
  metrics: {
    id: [
      { value: "3.95", label: "IPK Cumlaude" },
      { value: "100+", label: "Mahasiswa Dibimbing" },
      { value: "SINTA 3", label: "Publikasi Riset IoT" },
    ],
    en: [
      { value: "3.95", label: "Cumlaude GPA" },
      { value: "100+", label: "Students Mentored" },
      { value: "SINTA 3", label: "IoT Research Paper" },
    ],
  },

  // ── TENTANG SAYA ──────────────────────────────────────────────────────
  about: {
    id: {
      title: "Tentang Saya",
      paragraphs: [
        "Lulusan S1 Teknik Informatika Universitas Muhammadiyah Sukabumi (IPK 3.95, Cumlaude) yang terbiasa menangani kendala teknis perangkat lunak maupun keras secara sistematis. Pengalaman sebagai pengembang web, asisten praktikum, dan peneliti membentuk ketelitian saya dalam membangun sistem sekaligus mengolah data menjadi informasi yang bermanfaat.",
        "Memiliki fokus utama pada pengembangan aplikasi web berbasis PHP (Laravel, FilamentPHP, MySQL) serta sistem Internet of Things (ESP32, Arduino, kalibrasi sensor, protokol MQTT/HTTP). Selain itu, saya juga aktif mendalami pengolahan, analisis, dan visualisasi data menggunakan SQL, Microsoft Excel, dan Looker Studio untuk mendukung pengambilan keputusan.",
      ],
    },
    en: {
      title: "About Me",
      paragraphs: [
        "A Cumlaude Informatics Engineering graduate from Universitas Muhammadiyah Sukabumi (3.95 GPA) accustomed to systematically resolving both software and hardware technical issues. My experiences as a web developer, teaching assistant, and researcher have shaped my attention to detail in building systems and processing data into useful insights.",
        "Primarily focused on PHP-based web application development (Laravel, FilamentPHP, MySQL) and Internet of Things systems (ESP32, Arduino, sensor calibration, MQTT/HTTP protocols). Additionally, I actively explore data processing, analysis, and visualization using SQL, Microsoft Excel, and Looker Studio to support data-driven decision-making.",
      ],
    },
  },

  // ── PENGALAMAN KERJA & PENDIDIKAN ─────────────────────────────────────
  experience: {
    id: {
      title: "Pengalaman & Pendidikan",
      items: [
        {
          type: "work",
          role: "Full Stack Developer",
          company: "UPT Laboratorium Terpadu Universitas Muhammadiyah Sukabumi",
          period: "Jul 2026 — Agu 2026",
          description:
            "Merancang dan mengembangkan TUTUT (TOEFL Untuk Tunanetra), platform ujian TOEFL berbasis web yang inklusif dan aksesibel untuk mahasiswa tunanetra.",
          achievements: [
            "Membangun arsitektur backend dan sistem manajemen modul ujian menggunakan Laravel, FilamentPHP, dan MySQL dengan fitur Role-Based Access Control (RBAC)",
            "Mengintegrasikan antarmuka aplikasi web dengan hardware kustom Braille USB Macropad 12-tombol untuk navigasi ujian secara taktil",
            "Melakukan pengujian sistem dan perbaikan bug agar aplikasi berjalan lancar saat digunakan peserta ujian",
          ],
          documentation: {
            buttonLabel: "Lihat Dokumentasi",
            title: "Dokumentasi Proyek TUTUT — UPT Laboratorium Terpadu UMMI",
            images: [
              "/documentation/Tutut_1.jpeg",
              "/documentation/Tutut_2.jpeg",
              "/documentation/Tutut_3.jpeg",
              "/documentation/Tutut_4.jpeg",
            ],
            caption:
              "Dokumentasi implementasi dan pengujian platform ujian TOEFL berbasis web TUTUT bersama hardware Braille USB Macropad.",
            externalUrl: "",
            externalLabel: "Lihat Tautan",
          },
        },
        {
          type: "work",
          role: "Asisten Praktikum",
          company: "Universitas Muhammadiyah Sukabumi",
          period: "Sep 2025 — Jul 2026",
          description:
            "Membimbing lebih dari 100 mahasiswa dalam mata kuliah praktikum Mikrokontroler, IoT, dan Pemrograman Game (C/C++ dan C#).",
          achievements: [
            "Melakukan troubleshooting dan debugging langsung pada perakitan komponen hardware (ESP32/Arduino), komunikasi data (MQTT/HTTP), serta logika program dan game engine (Unity)",
            "Menyusun modul panduan praktikum, mengevaluasi tugas, UTS, UAS proyek akhir, serta merekap nilai akhir mahasiswa",
            "Mendata inventaris alat praktikum (jumlah, kondisi baik/rusak, dan kebutuhan pengadaan) di awal semester, serta memeriksa kesiapan perangkat beberapa hari sebelum sesi praktikum untuk meminimalkan kendala teknis",
            "Melakukan Quality Control (QC) pada proyek akhir mahasiswa melalui pengujian fungsionalitas alat saat presentasi UAS, serta menangani kendala teknis (troubleshooting) secara langsung",
          ],
          documentations: [
            {
              buttonLabel: "Lihat Dokumentasi",
              title: "Dokumentasi Kegiatan Asisten Praktikum",
              images: [
                "/documentation/Asistensi_1.jpeg",
                "/documentation/Asistensi_2.jpeg",
                "/documentation/Asistensi_3.jpeg",
                "/documentation/Asistensi_4.jpeg",
                "/documentation/Asistensi_5.jpeg",
                "/documentation/Asistensi_6.jpeg",
              ],
              caption:
                "Dokumentasi kegiatan bimbingan praktikum Mikrokontroler, IoT, dan Pemrograman Game di Universitas Muhammadiyah Sukabumi.",
              externalUrl: "",
              externalLabel: "Lihat Tautan",
            },
            {
              type: "certificate",
              buttonLabel: "Lihat Sertifikat",
              title: "Sertifikat & Surat Tugas Asisten Praktikum",
              images: [
                "/certificate/Certificate_Mikro.jpg",
                "/certificate/Certificate_IoT.jpg",
                "/certificate/Certificate_Pemgame.jpg",
              ],
              caption:
                "Bukti sertifikat dan penugasan resmi sebagai Asisten Praktikum di Universitas Muhammadiyah Sukabumi.",
              externalUrl: "",
              externalLabel: "Verifikasi Kredensial",
            },
          ],
        },
        {
          type: "work",
          role: "Full-Stack Web Developer",
          company: "Perpustakaan Universitas Muhammadiyah Sukabumi",
          period: "Apr 2025 — Sep 2025",
          description:
            "Membangun aplikasi e-Arsip (DokarDigi) berbasis web menggunakan Laravel untuk memusatkan penyimpanan dokumen akreditasi perpustakaan yang sebelumnya tersebar di Google Drive.",
          achievements: [
            "Merancang sistem manajemen hak akses (RBAC) untuk 4 peran pengguna: Admin, Pustakawan, Gugus Mutu, dan Kepala Perpustakaan",
            "Membangun alur persetujuan bertingkat (setuju/revisi) untuk 3 kategori dokumen: Dokumen Mutu, Surat Menyurat, dan Laporan",
          ],
          documentation: {
            buttonLabel: "Lihat Dokumentasi",
            title: "Dokumentasi Pengembangan Sistem DokarDigi",
            images: [
              "/documentation/Dokardigi_1.jpg",
              "/documentation/Dokardigi_2.jpg",
              "/documentation/Dokardigi_3.jpg",
              "/documentation/Dokardigi_4.jpg",
              "/documentation/Dokardigi_5.jpeg",
            ],
            caption:
              "Dokumentasi serah terima dan implementasi aplikasi e-Arsip DokarDigi untuk pengelolaan dokumen akreditasi Perpustakaan UMMI.",
            externalUrl: "",
            externalLabel: "Lihat Tautan",
          },
        },
        {
          type: "research",
          role: "Peneliti IoT & AR",
          company: "Risetmu Batch VIII",
          period: "Des 2024 — Apr 2025",
          description:
            "Merancang dan merakit sistem irigasi dan penyiraman otomatis SIRAMI berbasis mikrokontroler ESP32, sensor DHT22, RTC, dan relay menggunakan protokol komunikasi MQTT.",
          achievements: [
            "Mengembangkan antarmuka Augmented Reality (AR) menggunakan Unity dan Vuforia untuk pemantauan data sensor dan kontrol penyiraman",
            "Melakukan pengujian integrasi hardware-software serta evaluasi usabilitas (USE Questionnaire) yang meraih skor 90,7%",
            "Menyusun artikel ilmiah hasil riset dan mempublikasikannya pada Jurnal TELKA terakreditasi SINTA 3",
          ],
          documentation: {
            buttonLabel: "Lihat Dokumentasi",
            title: "Dokumentasi Riset & Publikasi Jurnal — Risetmu Batch VIII",
            images: [
              "/documentation/Sirami_1.jpeg",
              "/documentation/Sirami_2.jpeg",
              "/documentation/Sirami_3.jpeg",
              "/documentation/Sirami_4.jpeg",
              "/documentation/Sirami_5.jpeg",
              "/documentation/Sirami_6.png",
            ],
            caption:
              "Dokumentasi riset sistem penyiraman otomatis IoT & Augmented Reality (SIRAMI) beserta publikasi pada Jurnal TELKA terakreditasi SINTA 3.",
            externalUrl: "https://doi.org/10.15575/telka.v11n3.411-421",
            externalLabel: "Baca Jurnal",
          },
        },
        {
          type: "education",
          role: "S1 Teknik Informatika",
          company: "Universitas Muhammadiyah Sukabumi",
          period: "Sep 2022 — Jul 2026",
          description: "IPK: 3.95 / 4.00 — Lulus dalam 4 tahun dengan predikat Cumlaude",
          achievements: [
            "Aktif dalam kegiatan akademik dan riset teknologi sebagai Asisten Praktikum dan Peneliti IoT & AR",
            "Kepanitiaan kampus: Divisi Pemandu pada kegiatan Masa Orientasi",
            "Bahasa: Indonesia (Native), Sunda (Native), Inggris (TOEFL EPT 460)",
          ],
          documentation: {
            type: "certificate",
            buttonLabel: "Lihat Ijazah",
            title: "Ijazah S1 Teknik Informatika — UMMI",
            // Isi path foto ijazah di dalam array images (misal: ["/images/ijazah-s1.jpg"]). Jika kosong [], tombol tidak tampil.
            images: [],
            caption:
              "Ijazah kelulusan Sarjana Teknik Informatika Universitas Muhammadiyah Sukabumi dengan IPK 3.95 / 4.00 (Predikat Cumlaude).",
            externalUrl: "",
            externalLabel: "Verifikasi Kredensial",
          },
        },
        {
          type: "education",
          role: "Jurusan MIPA",
          company: "SMA Negeri 1 Cikembar",
          period: "Jul 2019 — Jun 2022",
          description: "Pendidikan Menengah Atas — Matematika dan Ilmu Pengetahuan Alam",
          achievements: [
            "Menyelesaikan pendidikan menengah atas dengan fokus pada bidang sains dan teknologi",
          ],
          documentation: {
            type: "certificate",
            buttonLabel: "Lihat Ijazah",
            title: "Ijazah SMA Negeri 1 Cikembar",
            // Isi path foto ijazah di dalam array images (misal: ["/images/ijazah-sma.jpg"]). Jika kosong [], tombol tidak tampil.
            images: [],
            caption:
              "Ijazah kelulusan Pendidikan Menengah Atas jurusan Matematika dan Ilmu Pengetahuan Alam (MIPA) di SMA Negeri 1 Cikembar.",
            externalUrl: "",
            externalLabel: "Verifikasi Kredensial",
          },
        },
      ],
    },
    en: {
      title: "Experience & Education",
      items: [
        {
          type: "work",
          role: "Full Stack Developer",
          company: "Integrated Laboratory Unit, Universitas Muhammadiyah Sukabumi",
          period: "Jul 2026 — Aug 2026",
          description:
            "Designed and developed TUTUT (TOEFL Untuk Tunanetra), an inclusive and accessible web-based TOEFL exam platform for visually impaired students.",
          achievements: [
            "Built backend architecture and exam module management using Laravel, FilamentPHP, and MySQL with Role-Based Access Control (RBAC)",
            "Integrated the web interface with custom 12-button Braille USB Macropad hardware for tactile exam navigation",
            "Conducted system testing and bug fixing to ensure smooth operation during live student examinations",
          ],
          documentation: {
            buttonLabel: "View Documentation",
            title: "TUTUT Project Documentation — UMMI Integrated Laboratory",
            images: [
              "/documentation/Tutut_1.jpeg",
              "/documentation/Tutut_2.jpeg",
              "/documentation/Tutut_3.jpeg",
              "/documentation/Tutut_4.jpeg",
            ],
            caption:
              "Documentation of the implementation and testing of the TUTUT web-based TOEFL exam platform with the Braille USB Macropad hardware.",
            externalUrl: "",
            externalLabel: "View Link",
          },
        },
        {
          type: "work",
          role: "Lab Practical Assistant",
          company: "Universitas Muhammadiyah Sukabumi",
          period: "Sep 2025 — Jul 2026",
          description:
            "Mentored 100+ students in Microcontroller, IoT, and Game Programming lab courses (C/C++ and C#).",
          achievements: [
            "Performed hands-on troubleshooting and debugging for hardware assembly (ESP32/Arduino), protocol communication (MQTT/HTTP), and Unity game logic",
            "Authored practical lab modules, evaluated assignments, midterm/final projects, and compiled final student grades",
            "Audited laboratory equipment inventory (quantity, functional/damaged condition, and procurement needs) at the start of the semester, and conducted pre-lab hardware readiness checks to minimize technical disruptions",
            "Performed Quality Control (QC) on students' final projects by testing hardware functionality during final exam (UAS) presentations and executing real-time technical troubleshooting",
          ],
          documentations: [
            {
              buttonLabel: "View Documentation",
              title: "Lab Practical Assistant Activity Documentation",
              images: [
                "/documentation/Asistensi_1.jpeg",
                "/documentation/Asistensi_2.jpeg",
                "/documentation/Asistensi_3.jpeg",
                "/documentation/Asistensi_4.jpeg",
                "/documentation/Asistensi_5.jpeg",
                "/documentation/Asistensi_6.jpeg",
              ],
              caption:
                "Documentation of mentoring sessions in Microcontroller, IoT, and Game Programming lab courses at Universitas Muhammadiyah Sukabumi.",
              externalUrl: "",
              externalLabel: "View Link",
            },
            {
              type: "certificate",
              buttonLabel: "View Certificate",
              title: "Lab Practical Assistant Certificate & Assignment Letter",
              images: [
                "/certificate/Certificate_Mikro.jpg",
                "/certificate/Certificate_IoT.jpg",
                "/certificate/Certificate_Pemgame.jpg",
              ],
              caption:
                "Official certificate and assignment proof as a Lab Practical Assistant at Universitas Muhammadiyah Sukabumi.",
              externalUrl: "",
              externalLabel: "Verify Credential",
            },
          ],
        },
        {
          type: "work",
          role: "Full-Stack Web Developer",
          company: "Library of Universitas Muhammadiyah Sukabumi",
          period: "Apr 2025 — Sep 2025",
          description:
            "Built the DokarDigi web-based e-Archive application using Laravel to centralize library accreditation documents previously scattered across Google Drive.",
          achievements: [
            "Designed Role-Based Access Control (RBAC) for 4 user roles: Admin, Librarian, Quality Assurance Team, and Head of Library",
            "Implemented multi-tier approval workflows (approve/revise) for 3 document categories: Quality Documents, Correspondence, and Reports",
          ],
          documentation: {
            buttonLabel: "View Documentation",
            title: "DokarDigi System Development Documentation",
            images: [
              "/documentation/Dokardigi_1.jpg",
              "/documentation/Dokardigi_2.jpg",
              "/documentation/Dokardigi_3.jpg",
              "/documentation/Dokardigi_4.jpg",
              "/documentation/Dokardigi_5.jpeg",
            ],
            caption:
              "Handover and implementation documentation of the DokarDigi e-Archive application for UMMI Library accreditation document management.",
            externalUrl: "",
            externalLabel: "View Link",
          },
        },
        {
          type: "research",
          role: "IoT & AR Researcher",
          company: "Risetmu Batch VIII",
          period: "Dec 2024 — Apr 2025",
          description:
            "Designed and assembled SIRAMI, an automated irrigation and watering system based on ESP32 microcontroller, DHT22 sensor, RTC, and relay using MQTT protocol.",
          achievements: [
            "Developed an Augmented Reality (AR) interface using Unity and Vuforia for sensor monitoring and watering control",
            "Executed hardware-software integration testing and usability evaluation (USE Questionnaire) achieving a 90.7% score",
            "Authored and published the research paper in Jurnal TELKA (SINTA 3 accredited)",
          ],
          documentation: {
            buttonLabel: "View Documentation",
            title: "Research Documentation & Journal Publication — Risetmu Batch VIII",
            images: [
              "/documentation/Sirami_1.jpeg",
              "/documentation/Sirami_2.jpeg",
              "/documentation/Sirami_3.jpeg",
              "/documentation/Sirami_4.jpeg",
              "/documentation/Sirami_5.jpeg",
              "/documentation/Sirami_6.png",
            ],
            caption:
              "Research documentation of the IoT & Augmented Reality automated watering system (SIRAMI) and its publication in SINTA 3 accredited Jurnal TELKA.",
            externalUrl: "https://doi.org/10.15575/telka.v11n3.411-421",
            externalLabel: "Read Journal",
          },
        },
        {
          type: "education",
          role: "B.Sc. in Computer Science",
          company: "Universitas Muhammadiyah Sukabumi",
          period: "Sep 2022 — Jul 2026",
          description: "GPA: 3.95 / 4.00 — Graduated in 4 years with Cumlaude honors",
          achievements: [
            "Active in academic and technology research activities as Lab Practical Assistant and IoT/AR Researcher",
            "Campus Committee: Mentor Division for Student Orientation Program",
            "Languages: Indonesian (Native), Sundanese (Native), English (TOEFL EPT 460)",
          ],
          documentation: {
            type: "certificate",
            buttonLabel: "View Diploma",
            title: "B.Sc. in Computer Science Diploma — UMMI",
            // Add diploma photo paths inside images (e.g. ["/images/ijazah-s1.jpg"]). If empty [], the button stays hidden.
            images: [],
            caption:
              "Graduation diploma for Bachelor of Informatics Engineering at Universitas Muhammadiyah Sukabumi with a 3.95 / 4.00 GPA (Cumlaude).",
            externalUrl: "",
            externalLabel: "Verify Credential",
          },
        },
        {
          type: "education",
          role: "Mathematics & Natural Sciences (MIPA)",
          company: "SMA Negeri 1 Cikembar",
          period: "Jul 2019 — Jun 2022",
          description: "Senior High School — Mathematics and Natural Sciences",
          achievements: [
            "Completed secondary education with a strong foundation in science and mathematics",
          ],
          documentation: {
            type: "certificate",
            buttonLabel: "View Diploma",
            title: "SMA Negeri 1 Cikembar High School Diploma",
            // Add diploma photo paths inside images (e.g. ["/images/ijazah-sma.jpg"]). If empty [], the button stays hidden.
            images: [],
            caption:
              "Graduation diploma from Senior High School majoring in Mathematics and Natural Sciences (MIPA) at SMA Negeri 1 Cikembar.",
            externalUrl: "",
            externalLabel: "Verify Credential",
          },
        },
      ],
    },
  },

  // ── KEAHLIAN TEKNIS ───────────────────────────────────────────────────
  skills: {
    id: {
      title: "Keahlian",
      categories: [
        {
          name: "Software Engineer",
          icon: "Server",
          items: [
            "PHP",
            "Laravel",
            "FilamentPHP",
            "RESTful API",
            "JavaScript",
            "C#",
            "RBAC",
            "MySQL",
            "DBeaver",
            "Git",
          ],
        },
        {
          name: "IoT, AR & Embedded",
          icon: "Cpu",
          items: [
            "ESP32",
            "Arduino",
            "C / C++",
            "Protokol MQTT",
            "Protokol HTTP",
            "Sensor & Aktuator",
            "Kalibrasi Sensor",
            "Unity & Vuforia AR",
          ],
        },
        {
          name: "Data Analyst",
          icon: "BarChart3",
          items: [
            "Microsoft Excel",
            "Pivot Table & Slicer",
            "Calculated Fields",
            "Looker Studio",
            "Google Sheets",
            "MySQL",
            "Pembersihan & Validasi Data",
            "Visualisasi Data",
          ],
        },
        {
          name: "IT Support",
          icon: "Wrench",
          items: [
            "Windows & Linux Dual-Boot",
            "Troubleshooting Hardware",
            "Troubleshooting Software",
            "Upgrade RAM & SSD",
            "Instalasi & Konfigurasi OS",
            "Perakitan Mikrokontroler",
          ],
        },
      ],
    },
    en: {
      title: "Skills",
      categories: [
        {
          name: "Software Engineer",
          icon: "Server",
          items: [
            "PHP",
            "Laravel",
            "FilamentPHP",
            "RESTful API",
            "JavaScript",
            "C#",
            "RBAC",
            "MySQL",
            "DBeaver",
            "Git",
          ],
        },
        {
          name: "IoT, AR & Embedded",
          icon: "Cpu",
          items: [
            "ESP32",
            "Arduino",
            "C / C++",
            "MQTT Protocol",
            "HTTP Protocol",
            "Sensors & Actuators",
            "Sensor Calibration",
            "Unity & Vuforia AR",
          ],
        },
        {
          name: "Data Analyst",
          icon: "BarChart3",
          items: [
            "Microsoft Excel",
            "Pivot Table & Slicer",
            "Calculated Fields",
            "Looker Studio",
            "Google Sheets",
            "MySQL",
            "Data Cleaning & Validation",
            "Data Visualization",
          ],
        },
        {
          name: "IT Support",
          icon: "Wrench",
          items: [
            "Windows & Linux Dual-Boot",
            "Hardware Troubleshooting",
            "Software Troubleshooting",
            "RAM & SSD Upgrades",
            "OS Installation & Setup",
            "Microcontroller Assembly",
          ],
        },
      ],
    },
  },

  // ── PROYEK UNGGULAN ───────────────────────────────────────────────────
  projects: {
    id: {
      title: "Proyek Unggulan",
      filterLabels: {
        all: "Semua",
        web: "Software Engineer",
        iot: "IoT & AR",
        dataviz: "Data Visualization",
      },
      items: [
        {
          id: 1,
          title: "TUTUT — Platform Ujian TOEFL Untuk Tunanetra",
          category: "web",
          shortDesc:
            "Platform ujian TOEFL berbasis web yang inklusif dan aksesibel dengan integrasi perangkat keras Braille USB Macropad 12-tombol.",
          thumbnail: "/projects/Tutut.jpg",
          techStack: ["Laravel", "FilamentPHP", "MySQL", "RBAC", "Braille USB Macropad"],
          impactMetric: "Aksesibel & Taktil",
          caseStudy: {
            background:
              "Mahasiswa tunanetra membutuhkan platform ujian TOEFL yang aksesibel secara mandiri tanpa hambatan navigasi antarmuka visual standar.",
            solution:
              "Merancang arsitektur backend dan manajemen modul ujian menggunakan Laravel, FilamentPHP, dan MySQL dengan Role-Based Access Control (RBAC), serta mengintegrasikan antarmuka web dengan hardware kustom Braille USB Macropad 12-tombol.",
            role: "Full Stack Developer — merancang arsitektur web, sistem RBAC, integrasi hardware macropad, serta pengujian dan perbaikan bug.",
            results: [
              "Memfasilitasi navigasi ujian secara taktil bagi peserta tunanetra melalui Braille USB Macropad 12-tombol",
              "Manajemen modul soal dan hak akses pengguna terstruktur dengan FilamentPHP & RBAC",
              "Berjalan stabil selama pelaksanaan ujian peserta setelah pengujian dan perbaikan bug menyeluruh",
            ],
          },
          liveUrl: "https://tutut-toefl.com/login",
          videoUrl: "https://www.youtube.com/watch?v=LtTagMP4sjk",
          githubUrl: "https://github.com/Ikiwz/tutut",
        },
        {
          id: 2,
          title: "TIRTA — Sistem Irigasi Cerdas Berbasis ESP32 & AR",
          category: "iot",
          shortDesc:
            "Sistem irigasi cerdas berbasis ESP32 dengan sensor kelembapan tanah, ultrasonik level air, 3 mode penyiraman, dan antarmuka AR.",
          thumbnail: "/projects/Tirta.png",
          techStack: ["ESP32", "MQTT", "Unity", "Vuforia AR", "Ultrasonik", "Soil Moisture"],
          impactMetric: "Kelayakan 89,74%",
          caseStudy: {
            background:
              "Sebagai penyempurnaan proyek SIRAMI untuk tugas akhir skripsi, dibutuhkan sistem irigasi yang lebih presisi dengan pemantauan level air, kelembapan tanah, serta minim delay transmisi data.",
            solution:
              "Mengintegrasikan sensor kelembapan tanah dan sensor ultrasonik level air pada ESP32, mengoptimalkan delay transmisi data, serta menghadirkan 3 mode penyiraman (otomatis, manual, terjadwal) dan notifikasi real-time pada antarmuka Augmented Reality.",
            role: "Peneliti & IoT Engineer — kalibrasi sensor fisik, integrasi hardware-software, pengembangan antarmuka AR, serta validasi usabilitas.",
            results: [
              "Meraih skor kelayakan rata-rata 89,74% (kategori sangat setuju) dari 50 responden melalui USE Questionnaire",
              "Mendukung 3 mode kontrol penyiraman (otomatis, manual, terjadwal) dengan notifikasi real-time di AR",
              "Kalibrasi sensor fisik dan optimasi delay transmisi data berhasil tervalidasi",
            ],
          },
          liveUrl: null,
          videoUrl: null,
          githubUrl: null,
        },
        {
          id: 3,
          title: "DokarDigi — e-Arsip Akreditasi Perpustakaan",
          category: "web",
          shortDesc:
            "Aplikasi e-Arsip berbasis Laravel untuk memusatkan dokumen akreditasi perpustakaan dengan alur persetujuan bertingkat.",
          thumbnail: "/projects/Dokardigi.png",
          techStack: ["Laravel", "PHP", "MySQL", "RBAC"],
          impactMetric: "4 Peran • 3 Kategori",
          caseStudy: {
            background:
              "Dokumen akreditasi Perpustakaan Universitas Muhammadiyah Sukabumi sebelumnya tersebar di berbagai folder Google Drive sehingga menyulitkan pencarian dan pelacakan status persetujuan.",
            solution:
              "Membangun aplikasi e-Arsip terpusat berbasis Laravel dengan manajemen hak akses (RBAC) untuk 4 peran pengguna dan alur persetujuan bertingkat (setuju/revisi) untuk 3 kategori dokumen.",
            role: "Full-Stack Web Developer — perancangan database MySQL, implementasi logika persetujuan bertingkat, dan antarmuka web Laravel.",
            results: [
              "Memusatkan seluruh dokumen akreditasi dari penyimpanan terpisah ke satu platform terintegrasi",
              "Mendukung 4 peran pengguna: Admin, Pustakawan, Gugus Mutu, dan Kepala Perpustakaan",
              "Mengelola alur persetujuan bertingkat untuk Dokumen Mutu, Surat Menyurat, dan Laporan",
            ],
          },
          liveUrl: null,
          videoUrl: null,
          githubUrl: "https://github.com/Ikiwz/dokar-digi",
        },
        {
          id: 4,
          title: "ArtoZ — Comprehensive Financial Tracking",
          category: "web",
          shortDesc:
            "Backend RESTful API Laravel yang dikontainerisasi dan di-deploy serverless ke Google Cloud Run untuk pencatatan keuangan.",
          thumbnail: "/projects/Artoz.jpeg",
          techStack: ["Laravel", "RESTful API", "GCP Cloud Run", "Cloud SQL", "Docker"],
          impactMetric: "Serverless GCP",
          caseStudy: {
            background:
              "Tim lintas disiplin (Backend, Mobile Development, dan Machine Learning) membutuhkan backend API yang skalabel untuk menangani autentikasi, pencatatan transaksi keuangan, dan integrasi rekomendasi ML.",
            solution:
              "Mengembangkan RESTful API menggunakan Laravel, melakukan kontainerisasi dengan Docker, serta men-deploy service secara serverless ke Google Cloud Platform (GCP) Cloud Run dengan basis data Google Cloud SQL.",
            role: "Backend & Cloud Developer — pengembangan RESTful API Laravel, kontainerisasi Docker, konfigurasi GCP Cloud Run & Cloud SQL.",
            results: [
              "Berhasil melakukan deployment backend serverless pada GCP Cloud Run dan integrasi Cloud SQL",
              "Menghubungkan endpoint API secara mulus dengan aplikasi Mobile Development dan model rekomendasi Machine Learning",
            ],
          },
          liveUrl: null,
          videoUrl: null,
          githubUrl: "https://github.com/C242-PS044-ArtoZ/server",
        },
        {
          id: 5,
          title: "SIRAMI — Sistem Penyiraman Otomatis IoT & AR",
          category: "iot",
          shortDesc:
            "Sistem penyiraman otomatis berbasis ESP32, DHT22, RTC, dan MQTT yang terhubung ke antarmuka pemantauan Augmented Reality.",
          thumbnail: "/projects/Sirami.png",
          techStack: ["ESP32", "DHT22", "RTC", "MQTT", "Unity", "Vuforia AR"],
          impactMetric: "Skor 90,7% • SINTA 3",
          caseStudy: {
            background:
              "Proyek riset Risetmu Batch VIII untuk menciptakan solusi penyiraman tanaman otomatis yang interaktif dan mudah dipantau secara visual menggunakan teknologi Augmented Reality.",
            solution:
              "Merancang rangkaian hardware ESP32 dengan sensor suhu/kelembapan DHT22, modul RTC, dan relay berbasis komunikasi MQTT, lalu membangun aplikasi AR menggunakan Unity dan Vuforia.",
            role: "Peneliti IoT & AR — perancangan hardware, pemrograman mikrokontroler & komunikasi MQTT, pengembangan AR, serta penulisan publikasi ilmiah.",
            results: [
              "Meraih skor evaluasi usabilitas 90,7% melalui pengujian USE Questionnaire",
              "Artikel ilmiah hasil riset berhasil dipublikasikan di Jurnal TELKA terakreditasi SINTA 3",
            ],
          },
          liveUrl: null,
          videoUrl: "https://www.youtube.com/watch?v=ZM2YUme82pc",
          journalUrl: "https://doi.org/10.15575/telka.v11n3.411-421",
          githubUrl: null,
        },
        {
          id: 6,
          title: "Sales Analytics Dashboard — Visualisasi & Analisis Performa Penjualan",
          category: "dataviz",
          shortDesc:
            "Dashboard analisis penjualan interaktif berbasis Microsoft Excel untuk memantau KPI bisnis, tren pendapatan bulanan, serta performa produk secara dinamis.",
          thumbnail: "/projects/Sales_Analytics_Dashboard.png",
          techStack: [
            "Microsoft Excel",
            "Pivot Table",
            "Slicer",
            "Calculated Field",
            "Data Visualization",
          ],
          impactMetric: "Interaktif & Dinamis",
          caseStudy: {
            background:
              "Data transaksi ritel sebanyak hampir 10.000 baris masih tersimpan dalam format tabel mentah sehingga sulit dibaca untuk mengevaluasi tren penjualan bulanan, margin keuntungan, maupun performa per wilayah dan segmen pelanggan secara cepat.",
            solution:
              "Merancang arsitektur olah data terstruktur menggunakan sheet bantu (Helper Practice) berbasis Pivot Table dan Calculated Field untuk menghitung Profit Margin, lalu menghubungkannya ke antarmuka Dashboard Practice yang dilengkapi 5 Slicer interaktif (Year, Calendar, Segment, Region, State) serta filter bulan dinamis.",
            role: "Data Analyst — mengolah dan membersihkan dataset transaksi, membangun relasi Pivot Table, merancang tata letak KPI cards, serta memvisualisasikan grafik tren penjualan, komposisi segmen, dan peringkat produk terlaris.",
            results: [
              "Merangkum 9.994 transaksi penjualan menjadi 4 indikator KPI utama secara real-time ($2,297,201 Total Sales, $286,397 Total Profit, 37,873 Quantity, dan 12,47% Profit Margin)",
              "Memungkinkan penyaringan data multi-dimensi secara instan berdasarkan tahun (2014–2017), tanggal, wilayah, negara bagian, hingga segmen pelanggan",
              "Mengidentifikasi pola lonjakan penjualan di akhir tahun (puncak pada bulan November sebesar $352,461) serta 10 produk penyumbang pendapatan tertinggi",
            ],
          },
          liveUrl: "https://docs.google.com/spreadsheets/d/1Un0kR2wpYYWDa9y1MOoRxauGFsqcdoH5/edit?usp=sharing&ouid=116965850641117189180&rtpof=true&sd=true",
          videoUrl: null,
          githubUrl: null,
        },
        {
          id: 7,
          title: "Transaction Dashboard — Analisis Transaksi E-Commerce Interaktif",
          category: "dataviz",
          shortDesc:
            "Dashboard interaktif berbasis Looker Studio untuk memantau tren pendapatan, profitabilitas kategori produk, dan preferensi metode pembayaran pelanggan secara real-time.",
          thumbnail: "/projects/Transaction_Dashboard.png",
          techStack: [
            "Looker Studio",
            "Google Sheets / Excel",
            "Calculated Fields",
            "Data Visualization",
            "Business Intelligence",
          ],
          impactMetric: "Interaktif & Real-Time",
          caseStudy: {
            background:
              "Data transaksi e-commerce sebanyak 5.884 baris dengan 19 variabel masih tersimpan dalam format spreadsheet mentah, sehingga menyulitkan pemantauan tren pendapatan bulanan, perbandingan profit per kategori produk, serta efektivitas metode pembayaran secara cepat.",
            solution:
              "Menghubungkan dataset transaksi dari Excel/Spreadsheet ke Looker Studio dengan menambahkan Calculated Fields (seperti perhitungan Profit dari selisih Revenue dan COGS), lalu merancang tata letak dashboard interaktif yang dilengkapi filter rentang tanggal (Date Range), Kategori, dan Metode Pembayaran.",
            role: "Data Analyst — membersihkan dan memvalidasi dataset transaksi, merumuskan metrik turunan (Profit & Revenue), merancang scorecard KPI, serta membangun berbagai visualisasi tren waktu, komposisi kategori, hingga tabel ringkasan produk dan pelanggan teratas.",
            results: [
              "Merangkum 5.884 transaksi dari 4.000 pelanggan (periode 2021–2022) ke dalam 5 scorecard KPI utama ($8.69B Revenue, $2.03B Profit, $33.83M Discount, dan 13.6K Quantity)",
              "Mengungkap dominasi kategori Mobiles & Tablets sebagai penyumbang pendapatan terbesar (39,8%) serta metode pembayaran COD sebagai opsi transaksi paling populer",
              "Mempermudah eksplorasi data secara mandiri melalui fitur filter dinamis dan tabel detail Top Products serta Top Customers",
            ],
          },
          liveUrl: "https://datastudio.google.com/reporting/d0ec13fa-7132-4aaf-95a8-01d8cb2af6cc",
          videoUrl: null,
          datasetUrl: "https://docs.google.com/spreadsheets/d/1zBycPBGQMfIPXY8o64rw1D7tRiYuFL_tzJ7Fp6MAJY8/edit?usp=sharing",
          githubUrl: null,
        },
      ],
    },
    en: {
      title: "Featured Projects",
      filterLabels: {
        all: "All",
        web: "Software Engineer",
        iot: "IoT & AR",
        dataviz: "Data Visualization",
      },
      items: [
        {
          id: 1,
          title: "TUTUT — TOEFL Platform for Visually Impaired",
          category: "web",
          shortDesc:
            "Inclusive and accessible web-based TOEFL exam platform integrated with custom 12-button Braille USB Macropad hardware.",
          thumbnail: "/projects/Tutut.jpg",
          techStack: ["Laravel", "FilamentPHP", "MySQL", "RBAC", "Braille USB Macropad"],
          impactMetric: "Accessible & Tactile",
          caseStudy: {
            background:
              "Visually impaired university students needed an independent, accessible TOEFL exam platform without standard visual interface navigation barriers.",
            solution:
              "Designed backend architecture and exam module management using Laravel, FilamentPHP, and MySQL with Role-Based Access Control (RBAC), and integrated the web interface with a custom 12-button Braille USB Macropad.",
            role: "Full Stack Developer — web architecture, RBAC system, macropad hardware integration, testing, and bug fixing.",
            results: [
              "Enabled tactile exam navigation for visually impaired test-takers via 12-button Braille USB Macropad",
              "Structured exam module and user access management using FilamentPHP & RBAC",
              "Delivered stable exam execution after comprehensive system testing and bug resolution",
            ],
          },
          liveUrl: "https://tutut-toefl.com/login",
          videoUrl: "https://www.youtube.com/watch?v=LtTagMP4sjk",
          githubUrl: "https://github.com/Ikiwz/tutut",
        },
        {
          id: 2,
          title: "TIRTA — ESP32 & AR Smart Irrigation System",
          category: "iot",
          shortDesc:
            "ESP32-based smart irrigation system with soil moisture & ultrasonic water-level sensors, 3 watering modes, and AR interface.",
          thumbnail: "/projects/Tirta.png",
          techStack: ["ESP32", "MQTT", "Unity", "Vuforia AR", "Ultrasonic", "Soil Moisture"],
          impactMetric: "89.74% Usability",
          caseStudy: {
            background:
              "Built as an undergraduate thesis enhancement of the SIRAMI project, requiring higher precision water-level & soil moisture sensing and minimal data transmission delay.",
            solution:
              "Integrated soil moisture and ultrasonic water-level sensors on ESP32, optimized data transmission delay, and implemented 3 watering modes (automatic, manual, scheduled) with real-time notifications in an AR interface.",
            role: "Researcher & IoT Engineer — physical sensor calibration, hardware-software integration, AR interface development, and usability validation.",
            results: [
              "Achieved an average usability score of 89.74% (strongly agree) across 50 respondents via USE Questionnaire",
              "Supported 3 watering control modes (automatic, manual, scheduled) with real-time AR notifications",
              "Successfully validated physical sensor calibration and transmission latency optimization",
            ],
          },
          liveUrl: null,
          videoUrl: null,
          githubUrl: null,
        },
        {
          id: 3,
          title: "DokarDigi — Library Accreditation e-Archive",
          category: "web",
          shortDesc:
            "Laravel-based e-Archive web app centralizing library accreditation documents with multi-tier approval workflows.",
          thumbnail: "/projects/Dokardigi.png",
          techStack: ["Laravel", "PHP", "MySQL", "RBAC"],
          impactMetric: "4 Roles • 3 Categories",
          caseStudy: {
            background:
              "Accreditation documents at the Universitas Muhammadiyah Sukabumi Library were previously scattered across Google Drive folders, making retrieval and approval tracking difficult.",
            solution:
              "Built a centralized Laravel e-Archive application featuring Role-Based Access Control (RBAC) for 4 user roles and multi-tier approval workflows (approve/revise) across 3 document categories.",
            role: "Full-Stack Web Developer — MySQL database design, multi-tier approval workflow logic, and Laravel web interface.",
            results: [
              "Centralized all accreditation documents into a single integrated platform",
              "Supported 4 user roles: Admin, Librarian, Quality Assurance Team, and Head of Library",
              "Streamlined tiered approvals for Quality Documents, Correspondence, and Reports",
            ],
          },
          liveUrl: null,
          videoUrl: null,
          githubUrl: "https://github.com/Ikiwz/dokar-digi",
        },
        {
          id: 4,
          title: "ArtoZ — Comprehensive Financial Tracking",
          category: "web",
          shortDesc:
            "Containerized Laravel RESTful API deployed serverless to Google Cloud Run for financial tracking and ML integration.",
          thumbnail: "/projects/Artoz.jpeg",
          techStack: ["Laravel", "RESTful API", "GCP Cloud Run", "Cloud SQL", "Docker"],
          impactMetric: "Serverless GCP",
          caseStudy: {
            background:
              "A cross-functional team (Backend, Mobile Development, and Machine Learning) needed a scalable backend API for user authentication, transaction logging, and ML recommendation integration.",
            solution:
              "Developed a RESTful API using Laravel, containerized the backend service with Docker, and deployed it serverless to Google Cloud Platform (GCP) Cloud Run connected to Google Cloud SQL.",
            role: "Backend & Cloud Developer — Laravel RESTful API development, Docker containerization, GCP Cloud Run & Cloud SQL configuration.",
            results: [
              "Successfully deployed a serverless backend service on GCP Cloud Run with Cloud SQL integration",
              "Integrated API endpoints seamlessly with Mobile Development and Machine Learning recommendation models",
            ],
          },
          liveUrl: null,
          videoUrl: null,
          githubUrl: "https://github.com/C242-PS044-ArtoZ/server",
        },
        {
          id: 5,
          title: "SIRAMI — IoT & AR Automated Watering System",
          category: "iot",
          shortDesc:
            "Automated plant watering system using ESP32, DHT22, RTC, and MQTT connected to an Augmented Reality monitoring interface.",
          thumbnail: "/projects/Sirami.png",
          techStack: ["ESP32", "DHT22", "RTC", "MQTT", "Unity", "Vuforia AR"],
          impactMetric: "90.7% Score • SINTA 3",
          caseStudy: {
            background:
              "A Risetmu Batch VIII research project aimed at creating an interactive automated plant watering solution visually monitored through Augmented Reality.",
            solution:
              "Built an ESP32 hardware setup with DHT22 temperature/humidity sensor, RTC module, and relay communicating via MQTT, paired with a Unity and Vuforia AR monitoring app.",
            role: "IoT & AR Researcher — hardware assembly, microcontroller & MQTT programming, AR development, and scientific paper authoring.",
            results: [
              "Achieved a 90.7% usability evaluation score via USE Questionnaire testing",
              "Published research findings in Jurnal TELKA (SINTA 3 accredited)",
            ],
          },
          liveUrl: null,
          videoUrl: "https://www.youtube.com/watch?v=ZM2YUme82pc",
          journalUrl: "https://doi.org/10.15575/telka.v11n3.411-421",
          githubUrl: null,
        },
        {
          id: 6,
          title: "Sales Analytics Dashboard — Interactive Sales Performance Visualization",
          category: "dataviz",
          shortDesc:
            "An interactive Microsoft Excel sales analytics dashboard designed to dynamically monitor business KPIs, monthly revenue trends, and top-performing products.",
          thumbnail: "/projects/Sales_Analytics_Dashboard.png",
          techStack: [
            "Microsoft Excel",
            "Pivot Table",
            "Slicer",
            "Calculated Field",
            "Data Visualization",
          ],
          impactMetric: "Interactive & Dynamic",
          caseStudy: {
            background:
              "Nearly 10,000 rows of retail transaction records were stored in raw tabular format, making it difficult to quickly evaluate monthly sales trends, profit margins, and performance across regions and customer segments.",
            solution:
              "Designed a structured data processing workflow using a dedicated helper sheet (Helper Practice) powered by Pivot Tables and Calculated Fields to compute Profit Margin, connected to the Dashboard Practice interface featuring 5 interactive Slicers (Year, Calendar, Segment, Region, State) and dynamic month filters.",
            role: "Data Analyst — processed and structured the transaction dataset, configured interconnected Pivot Tables, designed executive KPI cards, and visualized sales trends, segment composition, and top product rankings.",
            results: [
              "Consolidated 9,994 sales transactions into 4 real-time executive KPIs ($2,297,201 Total Sales, $286,397 Total Profit, 37,873 Quantity, and 12.47% Profit Margin)",
              "Enabled instant multi-dimensional data filtering across years (2014–2017), calendar dates, regions, states, and customer segments",
              "Identified year-end revenue surges (peaking in November at $352,461) alongside the top 10 highest-grossing products",
            ],
          },
          liveUrl: "https://docs.google.com/spreadsheets/d/1Un0kR2wpYYWDa9y1MOoRxauGFsqcdoH5/edit?usp=sharing&ouid=116965850641117189180&rtpof=true&sd=true",
          videoUrl: null,
          githubUrl: null,
        },
        {
          id: 7,
          title: "Transaction Dashboard — Interactive E-Commerce Transaction Analytics",
          category: "dataviz",
          shortDesc:
            "An interactive Looker Studio dashboard built to monitor revenue trends, product category profitability, and customer payment preferences in real time.",
          thumbnail: "/projects/Transaction_Dashboard.png",
          techStack: [
            "Looker Studio",
            "Google Sheets / Excel",
            "Calculated Fields",
            "Data Visualization",
            "Business Intelligence",
          ],
          impactMetric: "Interactive & Real-Time",
          caseStudy: {
            background:
              "A raw spreadsheet containing 5,884 e-commerce transaction records across 19 attributes made it challenging to quickly track monthly revenue trends, compare profit margins across product categories, and evaluate payment method performance.",
            solution:
              "Connected the Excel/Spreadsheet transaction dataset to Looker Studio, configured custom Calculated Fields (such as deriving Profit from Revenue and COGS), and designed an interactive report equipped with dynamic Date Range, Category, and Payment Method controls.",
            role: "Data Analyst — cleaned and validated the transaction dataset, defined derived KPI metrics, designed executive scorecards, and built time-series charts, category breakdowns, and top product/customer summary tables.",
            results: [
              "Consolidated 5,884 transactions across 4,000 customers (2021–2022) into 5 executive KPI scorecards ($8.69B Revenue, $2.03B Profit, $33.83M Discount, and 13.6K Quantity)",
              "Identified Mobiles & Tablets as the top revenue-generating category (39.8%) and Cash on Delivery (COD) as the most frequently used payment method",
              "Enabled self-service data exploration through multi-dimensional filters alongside detailed Top Products and Top Customers breakdown tables",
            ],
          },
          liveUrl: "https://datastudio.google.com/reporting/d0ec13fa-7132-4aaf-95a8-01d8cb2af6cc",
          videoUrl: null,
          datasetUrl: "https://docs.google.com/spreadsheets/d/1zBycPBGQMfIPXY8o64rw1D7tRiYuFL_tzJ7Fp6MAJY8/edit?usp=sharing",
          githubUrl: null,
        },
      ],
    },
  },

  // ── KONTAK & MEDIA SOSIAL ─────────────────────────────────────────────
  contact: {
    id: {
      title: "Kontak & Sosial Media",
      subtitle:
        "Mari terhubung dan mulai diskusi melalui salah satu kanal komunikasi di bawah ini.",
      email: "rifki.andriyana@gmail.com",
      copySuccess: "Email berhasil disalin!",
    },
    en: {
      title: "Contact & Social Media",
      subtitle:
        "Let’s connect and start a conversation via any of the channels below.",
      email: "rifki.andriyana@gmail.com",
      copySuccess: "Email copied to clipboard!",
    },
    social: [
      {
        platform: "WhatsApp",
        url: "https://wa.me/6281299710210",
        icon: "Whatsapp",
      },
      {
        platform: "LinkedIn",
        url: "https://www.linkedin.com/in/rifki-andriyana-1a962126a/",
        icon: "Linkedin",
      },
      {
        platform: "Instagram",
        url: "https://www.instagram.com/ikiwsz2719/",
        icon: "Instagram",
      },
      {
        platform: "GitHub",
        url: "https://github.com/Ikiwz?tab=repositories",
        icon: "Github",
      },
    ],
  },

  // ── FOOTER ────────────────────────────────────────────────────────────
  footer: {
    id: {
      copyright: "© 2026 Rifki Andriyana. Dibuat dengan",
      builtWith: "React & Tailwind CSS",
    },
    en: {
      copyright: "© 2026 Rifki Andriyana. Built with",
      builtWith: "React & Tailwind CSS",
    },
  },
};
