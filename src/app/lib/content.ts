export type Spec = { k: string; v: string };
export type PortfolioItem = {
  title: string;
  year: string;
  fabrics: string[];
  technique: string;
  desc: string;
  images: string[];
};
export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  bullets: string[];
};
export type EducationItem = {
  period: string;
  degree: string;
  org: string;
  bullets: string[];
};
export type AchievementItem = { year: string; text: string };
export type SkillCategory = { name: string; items: string[] };

export type SiteContent = {
  nav: { role: string; about: string; portfolio: string; experience: string; contact: string };
  hero: { eyebrow: string; role: string; tagline: string; ctaPrimary: string; ctaSecondary: string; capLeft: string };
  about: { eyebrow: string; heading: string; specTitle: string; bio: string[]; specs: Spec[] };
  portfolio: { eyebrow: string; heading: string; sub: string; items: PortfolioItem[] };
  experience: { eyebrow: string; heading: string; items: ExperienceItem[] };
  education: { eyebrow: string; heading: string; items: EducationItem[] };
  achievements: { eyebrow: string; heading: string; items: AchievementItem[] };
  skills: { eyebrow: string; heading: string; categories: SkillCategory[] };
  contact: {
    heading: string; blurb: string; label: string;
    phoneLabel: string; emailLabel: string; locationLabel: string;
    location: string; footNote: string;
  };
};

export const CONTENT: Record<'en' | 'id', SiteContent> = {
  en: {
    nav: { role: 'Fashion Designer & Dressmaker', about: 'About', portfolio: 'Portfolio', experience: 'Experience', contact: 'Contact' },
    hero: {
      eyebrow: 'Custom-Made Atelier — Medan, Indonesia',
      role: 'Fashion Designer & Custom-Made Dressmaker',
      tagline: "Made-to-measure bridal wear, kebaya and occasion pieces, cut and fitted by hand for every client's own measurements.",
      ctaPrimary: 'View the portfolio',
      ctaSecondary: 'Get in touch',
      capLeft: 'Modern bridal gown',
    },
    about: {
      eyebrow: 'About',
      heading: 'Three years of made-to-measure work',
      specTitle: 'Atelier notes',
      bio: [
        'Fashion designer and custom-made dressmaker with 3+ years of experience creating made-to-measure garments for private clients — including graduation gowns, complete bridal wear, modified kebaya, and childrenswear.',
        'Currently completing a degree in Fashion Design Education at Universitas Negeri Medan (2026), with skills in pattern-making, digital design (CAD Richpeace, IbisPaint X), and custom garment construction fitted to individual client measurements.',
        'Comfortable working independently or as part of a team, disciplined, and detail-oriented in every stage of construction.',
      ],
      specs: [
        { k: 'Experience', v: '3+ years' },
        { k: 'Based in', v: 'Medan, Indonesia' },
        { k: 'Specialty', v: 'Bridal & custom-made' },
        { k: 'Pattern tools', v: 'CAD Richpeace' },
        { k: 'Digital design', v: 'IbisPaint X' },
        { k: 'Education', v: 'Fashion Design Ed., UNIMED — 2026' },
      ],
    },
    portfolio: {
      eyebrow: 'Portfolio',
      heading: 'Selected made-to-measure commissions',
      sub: "Each piece below is cut, fitted and finished to the wearer's own measurements — from first consultation to final stitch.",
      items: [
        { title: 'Student Fashion Show — Casual & Party Wear', year: '2025', fabrics: ['Mixed fabrics'], technique: 'Custom-made', desc: 'Designed and sewn for the student fashion show at Universitas Negeri Medan, June 2025 — a casual look and an evening-wear look, both built with custom-made construction.', images: ['/busana_01.jpeg', '/busana_02.jpeg', '/busana_03.jpeg'] },
        { title: 'Graduation Gown', year: '2022', fabrics: ['Brocade', 'Tulle'], technique: 'Custom-made', desc: "A graduation gown made for a client's convocation, custom-made to her exact body measurements in brocade and tulle.", images: ['/busana_04.jpeg', '/ChatGPT Image Aug 20, 2026, 07_03_37 PM.png'] },
        { title: 'Complete Bridal Wear', year: '2024', fabrics: ['Beading', 'Lace'], technique: 'Custom-made', desc: 'A full bridal ensemble — kebaya, a beaded shawl (selendang dironce), and an uncut wrap skirt (rok sarung) — finished with hand-applied beadwork, fitted to the bride\'s measurements.', images: ['/ChatGPT Image Aug 20, 2026, 07_02_22 PM.png', '/ChatGPT Image Aug 21, 2026, 01_25_12 AM.png'] },
        { title: 'Beaded Kebaya & Batik Wrap Skirt', year: '2024', fabrics: ['Lace', 'Batik'], technique: 'Custom-made', desc: 'A beaded lace kebaya top paired with a batik wrap skirt, made to measure for the wearer.', images: ['/ChatGPT Image Aug 20, 2026, 07_12_56 PM.png'] },
        { title: 'Satin Occasion Dress', year: '2024', fabrics: ['Satin'], technique: 'Custom-made', desc: "A satin dress built entirely to the wearer's own measurements, with a fitted bodice and draped puff sleeves.", images: ['/ChatGPT Image Aug 20, 2026, 06_50_19 PM.png'] },
        { title: 'Modern Bridal Gown', year: '2025', fabrics: ['Satin', 'Lace'], technique: 'Custom-made', desc: 'A coursework project for bridal-wear construction — a modern mermaid gown inspired by British bridal fashion, built from dress to bustier, entirely custom-made.', images: ['/busana_09.jpeg', '/busana_13.jpeg'] },
        { title: 'Modified Kebaya with Bustier', year: '2026', fabrics: ['Beading', 'Lace'], technique: 'Custom-made', desc: "A modified kebaya finished with semi-beading, a matching bustier, and an uncut wrap skirt, fitted to the wearer's measurements.", images: ['/ChatGPT Image Aug 20, 2026, 06_48_25 PM.png', '/ChatGPT Image Aug 20, 2026, 06_48_30 PM.png'] },
        { title: 'Childrenswear', year: '2024 – 2026', fabrics: ['Satin', 'Lace'], technique: 'Custom-made', desc: 'Custom-made garments for young clients — a red satin dress and a blue lace-and-satin dress, both fitted to measure.', images: ['/ChatGPT Image Aug 20, 2026, 06_53_30 PM.png', '/ChatGPT Image Aug 20, 2026, 06_59_53 PM.png', '/ChatGPT Image Aug 21, 2026, 01_26_24 AM.png'] },
        { title: 'Satin & Lace Dress', year: '2025', fabrics: ['Satin', 'Lace'], technique: 'Custom-made', desc: "A dress built from satin and lace, custom-made to the wearer's measurements.", images: ['/ChatGPT Image Aug 20, 2026, 06_53_51 PM.png'] },
      ],
    },
    experience: {
      eyebrow: 'Experience',
      heading: 'Where the work has taken place',
      items: [
        { period: '2022 — Present', role: 'Freelance Fashion Designer / Custom-Made Dressmaker', org: 'Independent', bullets: [
          'Creates made-to-measure garments fitted to individual client measurements, including graduation gowns, complete bridal wear (kebaya, beaded shawl, wrap skirt), beaded modified kebaya, satin/lace dresses, and childrenswear',
          'Works across a range of materials: brocade, tulle, lace, and satin',
          'Adapts design and pattern to each client\'s specific requirements and body measurements, from initial consultation through to final fitting',
        ]},
        { period: 'Feb 2025 — Nov 2025', role: 'Researcher, Student Grant Program 2025', org: 'Universitas Negeri Medan', bullets: [
          'Researched the effectiveness of using CAD (Richpeace Digital) for garment pattern grading, in a study on the Fashion Design Education program at PKK FT UNIMED',
        ]},
        { period: 'Sep 2025 — Nov 2025', role: 'Teaching Practicum (PLP)', org: 'SMK N 8 Medan', bullets: [
          'Completed a school-environment teaching practicum as part of the education program curriculum',
        ]},
        { period: 'Dec 2025 — Feb 2026', role: 'Industry Field Placement', org: 'Modiste (Dressmaking Studio)', bullets: [
          'Completed an industry field placement in dressmaking, supporting custom-garment production',
        ]},
      ],
    },
    education: {
      eyebrow: 'Education',
      heading: 'Training in pattern & construction',
      items: [
        { period: '2022 — 2026', degree: 'Fashion Design Education', org: 'Universitas Negeri Medan', bullets: [
          'Coursework in fashion design, pattern-making, garment design, and sewing techniques',
          'Proficient with CAD Richpeace for pattern-making and IbisPaint X for digital fashion design',
        ]},
        { period: '2019 — 2021', degree: 'Fashion Design', org: 'SMK Negeri 1 Lima Puluh', bullets: [] },
      ],
    },
    achievements: {
      eyebrow: 'Achievements',
      heading: 'Shows & showcases',
      items: [
        { year: 'June 2025', text: 'Presented casual and evening wear designs at a student fashion show, Universitas Negeri Medan.' },
        { year: '2025', text: 'Designed and constructed a modern bridal gown inspired by British bridal fashion, as a coursework project in bridal-wear construction.' },
      ],
    },
    skills: {
      eyebrow: 'Skills',
      heading: 'What goes into every piece',
      categories: [
        { name: 'Technical', items: ['Pattern-Making', 'Garment Design', 'Custom-Made / Made-to-Measure Sewing', 'Complete Bridal Wear Construction', 'Beading & Embroidery', 'Modified Kebaya', 'Childrenswear', 'CAD Richpeace', 'IbisPaint X'] },
        { name: 'Administrative', items: ['Document Management', 'Time Management', 'Operational Coordination'] },
        { name: 'Communication & Teamwork', items: ['Professional Communication', 'Teamwork', 'Problem-Solving'] },
        { name: 'Personal', items: ['Disciplined', 'Detail-Oriented', 'Honest', 'Adaptable', 'Fast Learner'] },
      ],
    },
    contact: {
      heading: "Let's talk about your piece",
      blurb: 'Graduation gowns, bridal wear, modified kebaya or childrenswear — every commission starts with a conversation about the occasion and a set of measurements.',
      label: 'Contact',
      phoneLabel: 'Phone', emailLabel: 'Email', locationLabel: 'Studio',
      location: 'Jln. Sering, Gang Horas No. 11, Medan Tembung',
      footNote: 'Made-to-measure, always.',
    },
  },

  id: {
    nav: { role: 'Perancang Busana & Penjahit', about: 'Tentang', portfolio: 'Portofolio', experience: 'Pengalaman', contact: 'Kontak' },
    hero: {
      eyebrow: 'Atelier Custom-Made — Medan, Indonesia',
      role: 'Perancang Busana & Penjahit Custom-Made',
      tagline: 'Busana pengantin, kebaya, dan busana pesta yang dijahit sesuai ukuran tubuh setiap pelanggan, dari konsultasi awal hingga hasil akhir.',
      ctaPrimary: 'Lihat portofolio',
      ctaSecondary: 'Hubungi saya',
      capLeft: 'Busana pengantin modern',
    },
    about: {
      eyebrow: 'Tentang',
      heading: 'Tiga tahun mengerjakan busana custom-made',
      specTitle: 'Catatan atelier',
      bio: [
        'Perancang busana dan penjahit custom-made dengan pengalaman lebih dari 3 tahun mengerjakan busana pesanan pelanggan — mulai dari gaun wisuda, busana pengantin lengkap, kebaya modifikasi, hingga busana anak.',
        'Saat ini menyelesaikan studi Pendidikan Tata Busana di Universitas Negeri Medan (2026), dengan penguasaan pembuatan pola, desain digital (CAD Richpeace, IbisPaint X), dan konstruksi busana custom-made sesuai ukuran tubuh pelanggan.',
        'Terbiasa bekerja secara mandiri maupun dalam tim, disiplin, dan teliti dalam setiap detail jahitan.',
      ],
      specs: [
        { k: 'Pengalaman', v: '3+ tahun' },
        { k: 'Berdomisili di', v: 'Medan, Indonesia' },
        { k: 'Spesialisasi', v: 'Pengantin & custom-made' },
        { k: 'Alat pola', v: 'CAD Richpeace' },
        { k: 'Desain digital', v: 'IbisPaint X' },
        { k: 'Pendidikan', v: 'Pendidikan Tata Busana, UNIMED — 2026' },
      ],
    },
    portfolio: {
      eyebrow: 'Portofolio',
      heading: 'Karya custom-made pilihan',
      sub: 'Setiap busana di bawah ini dipotong, disesuaikan, dan diselesaikan sesuai ukuran tubuh pemakainya — dari konsultasi awal hingga jahitan terakhir.',
      items: [
        { title: 'Peragaan Busana Mahasiswa — Busana Kasual & Pesta', year: '2025', fabrics: ['Bahan campuran'], technique: 'Custom-made', desc: 'Dirancang dan dijahit untuk peragaan busana mahasiswa Universitas Negeri Medan, Juni 2025 — busana kasual dan busana pesta, keduanya dibuat dengan teknik jahit custom-made.', images: ['/busana_01.jpeg', '/busana_02.jpeg', '/busana_03.jpeg'] },
        { title: 'Gaun Wisuda', year: '2022', fabrics: ['Brokat', 'Tile'], technique: 'Custom-made', desc: 'Gaun wisuda yang dibuat untuk acara kelulusan pelanggan, dijahit custom-made sesuai ukuran tubuhnya menggunakan bahan brokat dan tile.', images: ['/busana_04.jpeg', '/ChatGPT Image Aug 20, 2026, 07_03_37 PM.png'] },
        { title: 'Busana Pengantin Lengkap', year: '2024', fabrics: ['Payet', 'Brokat'], technique: 'Custom-made', desc: 'Busana pengantin lengkap — kebaya, selendang dironce berhias payet, dan rok sarung tanpa potongan — diselesaikan dengan hiasan payet tangan, sesuai ukuran badan pengantin.', images: ['/ChatGPT Image Aug 20, 2026, 07_02_22 PM.png', '/ChatGPT Image Aug 21, 2026, 01_25_12 AM.png'] },
        { title: 'Kebaya Payet & Rok Sarung Batik', year: '2024', fabrics: ['Brokat', 'Batik'], technique: 'Custom-made', desc: 'Atasan kebaya brokat berhias payet dipadukan dengan rok sarung batik, dijahit sesuai ukuran pemakai.', images: ['/ChatGPT Image Aug 20, 2026, 07_12_56 PM.png'] },
        { title: 'Dress Pesta Satin', year: '2024', fabrics: ['Satin'], technique: 'Custom-made', desc: 'Dress berbahan satin yang dibuat sepenuhnya sesuai ukuran tubuh pemakai, dengan bodice pas badan dan lengan puff berdrape.', images: ['/ChatGPT Image Aug 20, 2026, 06_50_19 PM.png'] },
        { title: 'Busana Pengantin Modern', year: '2025', fabrics: ['Satin', 'Lace'], technique: 'Custom-made', desc: 'Proyek mata kuliah pembuatan busana pengantin — gaun mermaid modern terinspirasi busana pengantin Inggris, dibuat dari dress hingga bustier, sepenuhnya custom-made.', images: ['/busana_09.jpeg', '/busana_13.jpeg'] },
        { title: 'Kebaya Modifikasi dengan Bustier', year: '2026', fabrics: ['Payet', 'Lace'], technique: 'Custom-made', desc: 'Kebaya modifikasi dengan hiasan semi payet, bustier serasi, dan rok sarung tanpa potongan, sesuai ukuran badan pemakai.', images: ['/ChatGPT Image Aug 20, 2026, 06_48_25 PM.png', '/ChatGPT Image Aug 20, 2026, 06_48_30 PM.png'] },
        { title: 'Busana Anak', year: '2024 – 2026', fabrics: ['Satin', 'Lace'], technique: 'Custom-made', desc: 'Busana custom-made untuk pelanggan cilik — dress satin merah dan dress biru berbahan lace dan satin, keduanya sesuai ukuran pemakai.', images: ['/ChatGPT Image Aug 20, 2026, 06_53_30 PM.png', '/ChatGPT Image Aug 20, 2026, 06_59_53 PM.png', '/ChatGPT Image Aug 21, 2026, 01_26_24 AM.png'] },
        { title: 'Dress Satin & Lace', year: '2025', fabrics: ['Satin', 'Lace'], technique: 'Custom-made', desc: 'Dress berbahan satin dan lace, dijahit custom-made sesuai ukuran pemakai.', images: ['/ChatGPT Image Aug 20, 2026, 06_53_51 PM.png'] },
      ],
    },
    experience: {
      eyebrow: 'Pengalaman',
      heading: 'Rekam jejak pekerjaan',
      items: [
        { period: '2022 — Sekarang', role: 'Perancang Busana Lepas / Penjahit Custom-Made', org: 'Mandiri', bullets: [
          'Membuat busana custom-made sesuai ukuran tubuh pelanggan, termasuk gaun wisuda, busana pengantin lengkap (kebaya, selendang dironce, rok sarung), kebaya modifikasi berhias payet, dress satin/lace, dan busana anak',
          'Mengerjakan konstruksi busana dengan berbagai bahan: brokat, tile, lace, dan satin',
          'Menyesuaikan desain dan pola dengan kebutuhan serta ukuran tubuh spesifik setiap pelanggan, dari konsultasi awal hingga hasil akhir',
        ]},
        { period: 'Feb 2025 — Nov 2025', role: 'Peneliti, Program Student Grant 2025', org: 'Universitas Negeri Medan', bullets: [
          'Meneliti efektivitas penggunaan CAD (Richpeace Digital) dalam grading pola busana, pada Program Studi Pendidikan Tata Busana PKK FT UNIMED',
        ]},
        { period: 'Sep 2025 — Nov 2025', role: 'Praktik Mengajar (PLP)', org: 'SMK N 8 Medan', bullets: [
          'Melaksanakan praktik pengenalan lingkungan persekolahan sebagai bagian dari program pendidikan keguruan',
        ]},
        { period: 'Des 2025 — Feb 2026', role: 'Praktik Kerja Lapangan Industri', org: 'Modiste', bullets: [
          'Melaksanakan praktik kerja industri di bidang modiste, mendukung proses produksi busana custom-made',
        ]},
      ],
    },
    education: {
      eyebrow: 'Pendidikan',
      heading: 'Pelatihan pola & konstruksi busana',
      items: [
        { period: '2022 — 2026', degree: 'Pendidikan Tata Busana', org: 'Universitas Negeri Medan', bullets: [
          'Kompetensi dalam bidang tata busana, pembuatan pola, desain busana, dan teknik menjahit',
          'Menggunakan CAD Richpeace untuk pembuatan pola dan IbisPaint X untuk desain busana digital',
        ]},
        { period: '2019 — 2021', degree: 'Tata Busana', org: 'SMK Negeri 1 Lima Puluh', bullets: [] },
      ],
    },
    achievements: {
      eyebrow: 'Pencapaian',
      heading: 'Pameran & peragaan karya',
      items: [
        { year: 'Juni 2025', text: 'Menampilkan rancangan busana kasual dan pesta pada peragaan busana mahasiswa Universitas Negeri Medan.' },
        { year: '2025', text: 'Merancang dan menjahit busana pengantin modern terinspirasi busana pengantin Inggris sebagai proyek mata kuliah pembuatan busana pengantin.' },
      ],
    },
    skills: {
      eyebrow: 'Kemampuan',
      heading: 'Yang ada di setiap busana',
      categories: [
        { name: 'Teknis', items: ['Pembuatan Pola', 'Desain Busana', 'Jahit Custom-Made / Made-to-Measure', 'Konstruksi Busana Pengantin Lengkap', 'Hiasan Payet & Bordir', 'Kebaya Modifikasi', 'Busana Anak', 'CAD Richpeace', 'IbisPaint X'] },
        { name: 'Administratif', items: ['Pengelolaan Dokumen', 'Manajemen Waktu', 'Koordinasi Operasional'] },
        { name: 'Komunikasi & Kerja Sama', items: ['Komunikasi Profesional', 'Kerja Sama Tim', 'Penyelesaian Masalah'] },
        { name: 'Personal', items: ['Disiplin', 'Teliti', 'Jujur', 'Adaptif', 'Cepat Belajar'] },
      ],
    },
    contact: {
      heading: 'Mari bicarakan busana Anda',
      blurb: 'Gaun wisuda, busana pengantin, kebaya modifikasi, atau busana anak — setiap pesanan dimulai dari konsultasi mengenai acara dan ukuran tubuh.',
      label: 'Kontak',
      phoneLabel: 'Telepon', emailLabel: 'Email', locationLabel: 'Studio',
      location: 'Jln. Sering, Gang Horas No. 11, Medan Tembung',
      footNote: 'Selalu custom-made, selalu pas di badan.',
    },
  },
};
