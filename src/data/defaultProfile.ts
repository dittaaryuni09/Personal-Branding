import { Profile, Project, ServiceItem, ExperienceItem, EducationItem, Testimonial } from '../types';
import heroPortrait from '../assets/images/ditta_hero_portrait_1790214584170.jpg';
import projectFintechApp from '../assets/images/project_fintech_app_1790214611045.jpg';
import projectBrandIdentity from '../assets/images/project_brand_identity_1790214599253.jpg';
import projectCreativeDirection from '../assets/images/project_creative_direction_1790214623697.jpg';
import testimonialClientPortrait from '../assets/images/testimonial_client_portrait_1790214635318.jpg';

export const initialProfile: Profile = {
  name: "Ditta Aryuni",
  role: "Brand Strategist & Creative Director",
  roleEn: "Brand Strategist & Creative Director",
  tagline: "Merancang Identitas Merek Berkelas & Produk Digital Berdaya Saing Tinggi",
  taglineEn: "Architecting Bespoke Brand Identities & High-Impact Digital Experiences",
  bio: "Dengan pengalaman lebih dari 8 tahun di ranah desain strategis dan arsitektur merek, saya berkolaborasi erat dengan para founder, eksekutif inovatif, dan korporasi modern untuk mentransformasikan visi kompleks menjadi produk digital intuitif, narasi merek yang autentik, dan sistem visual yang menghasilkan pertumbuhan bisnis berkelanjutan.",
  bioEn: "With over 8 years of experience in strategic design and brand architecture, I collaborate closely with visionary founders, modern executives, and high-growth ventures to transform intricate visions into intuitive digital products, authentic brand narratives, and timeless visual systems that drive measurable commercial growth.",
  philosophy: "Desain yang kuat bukanlah sekadar pemanis visual, melainkan instrumen strategi bisnis yang menentukan bagaimana nilai, kredibilitas, dan kepercayaan sebuah merek dirasakan pasar.",
  philosophyEn: "Compelling design is not mere decoration; it is a strategic business instrument that dictates how an enterprise's value, authority, and market trust are cemented.",
  location: "Jakarta, Indonesia (WIB · UTC+7)",
  locationEn: "Jakarta, Indonesia (WIB · UTC+7)",
  availability: "Terbuka untuk Kolaborasi Strategis & Konsultasi Q3/Q4",
  availabilityEn: "Available for Strategic Advisory & Selected Q3/Q4 Projects",
  email: "dittaaryuni09@gmail.com",
  phone: "+62 812-9840-5231",
  avatarUrl: heroPortrait,
  socialLinks: {
    linkedin: "https://linkedin.com/in/dittaaryuni",
    instagram: "https://instagram.com/dittaaryuni",
    dribbble: "https://dribbble.com/dittaaryuni",
    github: "https://github.com/dittaaryuni",
    twitter: "https://x.com/dittaaryuni",
    behance: "https://behance.net/dittaaryuni"
  },
  stats: [
    {
      id: "exp",
      value: "8+",
      label: "Tahun Pengalaman",
      labelEn: "Years Crafting Brands",
      context: "Fokus pada industri teknologi, fintech, dan gaya hidup modern.",
      contextEn: "Focused on technology, fintech, and modern lifestyle ventures."
    },
    {
      id: "projects",
      value: "45+",
      label: "Proyek Terwujud",
      labelEn: "Delivered Engagements",
      context: "Mulai dari peluncuran startup awal hingga restrukturisasi merek korporasi.",
      contextEn: "From seed-stage venture launches to corporate brand restructuring."
    },
    {
      id: "reach",
      value: "14M+",
      label: "Jangkauan Pengguna",
      labelEn: "Total User Impressions",
      context: "Dampak langsung pada interaksi pengguna di produk digital binaan.",
      contextEn: "Direct organic reach across deployed digital platforms."
    },
    {
      id: "satisfaction",
      value: "98%",
      label: "Kepuasan Klien",
      labelEn: "Client Retention Rate",
      context: "Kemitraan berulang dengan founder dan tim eksekutif.",
      contextEn: "Recurring strategic partnerships with founders and executive teams."
    }
  ],
  skills: [
    "Brand Strategy & Positioning",
    "Creative & Art Direction",
    "UI/UX Product Architecture",
    "Design Systems & Tokenization",
    "Interaction Design & Prototyping",
    "Executive Pitch & Deck Strategy",
    "User Research & Usability Testing",
    "Editorial & Monograph Typography",
    "Cross-Functional Team Facilitation",
    "Omnichannel Identity Alignment"
  ]
};

export const defaultProjects: Project[] = [
  {
    id: "aura-wealth",
    title: "Aura Wealth — Private Wealth Management Platform",
    category: "UI/UX & Product Design",
    year: "2025",
    client: "Aura Capital Global",
    role: "Lead Product Designer & Brand Strategist",
    roleEn: "Lead Product Designer & Brand Strategist",
    impact: "+240% Investor Onboarding in 90 Days",
    impactEn: "+240% Investor Onboarding in 90 Days",
    summary: "Perancangan ulang menyeluruh aplikasi mobile dan web wealth management untuk generasi investor modern dengan antarmuka dark-luxe, visualisasi analitik portofolio presisi, dan alur otentikasi biometrik yang seamless.",
    summaryEn: "End-to-end redesign of private wealth management mobile and web applications, introducing dark-luxe aesthetic, precise portfolio visualization, and seamless biometric authentication flows.",
    challenge: "Platform sebelumnya memiliki rasio drop-off 42% pada tahap verifikasi identitas (KYC) dan dikeluhkan investor karena visual grafik portofolio yang padat serta membingungkan.",
    challengeEn: "The previous platform suffered a 42% abandonment rate during KYC verification, with affluent clients expressing friction around cluttered portfolio tables and opaque fee structures.",
    solution: "Menyusun ulang arsitektur informasi dengan pendekatan card-based modular, visualisasi alokasi aset real-time yang interaktif, serta alur verifikasi bertahap dengan asistensi kontekstual.",
    solutionEn: "Restructured the entire information architecture using modular cards, interactive asset allocation charts, and a progressive verification onboarding flow.",
    results: [
      "Penurunan waktu registrasi KYC dari 14 menit menjadi 3.2 menit.",
      "Peningkatan skor kepuasan nasabah (CSAT) ke 4.9/5.0.",
      "Total AUM (Asset Under Management) teregistrasi melampaui $18M dalam 3 bulan pertama."
    ],
    resultsEn: [
      "Reduced KYC completion time from 14 minutes down to 3.2 minutes.",
      "Elevated client satisfaction (CSAT) score to 4.9/5.0.",
      "Total AUM onboarded surpassed $18M within the initial quarter post-launch."
    ],
    tags: ["Product Strategy", "Figma Design System", "Fintech UX", "Data Visualization"],
    imageUrl: projectFintechApp,
    clientQuote: {
      quote: "Ditta adalah perancang langka yang mampu menyeimbangkan kedalaman analitis dan kepekaan estetika tingkat tinggi. Desainnya melipatgandakan kepercayaan investor kami.",
      quoteEn: "Ditta possesses the rare ability to balance rigorous analytical logic with world-class aesthetic nuance. Her design directly elevated investor confidence in our brand.",
      author: "Reza Prasetya",
      companyRole: "Co-Founder & Chief Product Officer, Aura Capital"
    }
  },
  {
    id: "soma-atelier",
    title: "Soma Atelier — Luxury Architectural Living Identity",
    category: "Brand Identity",
    year: "2025",
    client: "Soma Living Group",
    role: "Creative Director",
    roleEn: "Creative Director",
    impact: "+185% International Inquiries",
    impactEn: "+185% International Inquiries",
    summary: "Pengembangan sistem identitas merek komprehensif, pedoman tipografi editorial, packaging berkelanjutan bertekstur, dan panduan pengalaman ruang fisik untuk studio furnitur arsitektural berbasis di Bali dan Tokyo.",
    summaryEn: "Comprehensive visual brand identity system, custom editorial typographic guidelines, tactile sustainable packaging, and physical showroom environmental signage for an architectural living label.",
    challenge: "Brand menghadapi kesulitan saat memasuki pasar ekspor di Jepang dan Eropa karena identitas visual sebelumnya dipandang terlalu generik dan belum mencerminkan nilai craftmanship khas Nusantara.",
    challengeEn: "The studio struggled to penetrate mature design markets in Tokyo and Milan due to fragmented visual cues that failed to convey their exquisite woodwork craftsmanship.",
    solution: "Merumuskan filosofi 'Wabi-Nusantara' ke dalam sistem identitas monokromatik hangat, kurasi tipografi serif kontemporer, dan buku pedoman merek setebal 120 halaman untuk standardisasi global.",
    solutionEn: "Synthesized a bespoke 'Wabi-Nusantara' brand language with warm monochromatic tones, contemporary serif type pairing, and a 120-page global brand guideline.",
    results: [
      "Penerimaan kurasi pameran di Milan Design Week 2025.",
      "Pertumbuhan penjualan wholesale internasional sebesar 185%.",
      "Liputan di 6 media desain arsitektur internasional terkemuka."
    ],
    resultsEn: [
      "Curatorial acceptance at Milan Design Week 2025.",
      "185% surge in international wholesale procurement inquiries.",
      "Featured across 6 premiere international architectural journals."
    ],
    tags: ["Brand Architecture", "Editorial Direction", "Packaging", "Art Direction"],
    imageUrl: projectBrandIdentity,
    clientQuote: {
      quote: "Identitas baru yang dirancang Ditta memberikan bobot kultural dan martabat baru bagi karya-karya kami di mata kolektor mancanegara.",
      quoteEn: "The identity Ditta sculpted instilled profound cultural gravity and sophistication into our creations, opening doors to global collectors.",
      author: "Hendra Kusuma",
      companyRole: "Founder & Master Artisan, Soma Living"
    }
  },
  {
    id: "kine-editorial",
    title: "Kine Monograph — Contemporary Visual Culture Journal",
    category: "Creative Direction",
    year: "2024",
    client: "Kine Culture Collective",
    role: "Art Director & Lead Typographer",
    roleEn: "Art Director & Lead Typographer",
    impact: "3 Edisi Terjual Habis dalam 48 Jam",
    impactEn: "3 Editions Sold Out in 48 Hours",
    summary: "Arahan seni, kurasi visual, dan tata letak publikasi editorial cetak dua tahunan yang mendokumentasikan dialog antara arsitektur tropis, tipografi eksperimental, dan desainer independen Asia Tenggara.",
    summaryEn: "Bespoke art direction, visual curation, and layout architecture for a biannual print and digital publication championing tropical modernism and independent Asian design culture.",
    challenge: "Menciptakan publikasi cetak independen berstandar museum di era dominasi media digital instan dengan biaya produksi yang terkalkulasi cermat.",
    challengeEn: "Creating a museum-grade print monograph in a fast-scrolling digital era while maintaining immaculate print-finish tactile quality.",
    solution: "Mengadopsi grid modular asimetris, teknik cetak duotone pada kertas daur ulang bersertifikat FSC, dan pengalaman digital pendamping yang interaktif.",
    solutionEn: "Developed an asymmetric modular typographic grid, duotone ink separations on textured FSC paper, and an accompanying interactive digital essay.",
    results: [
      "1.500 eksemplar cetak edisi terbatas ludes terjual dalam 48 jam rilis perdana.",
      "Meraih Gold Award kategori Editorial Publication di Asian Design Circuit.",
      "Kemitraan distribusi eksklusif dengan 12 galeri seni independen."
    ],
    resultsEn: [
      "1,500 limited copies sold out within 48 hours of initial release.",
      "Awarded Gold for Editorial Publication at the Asian Design Circuit.",
      "Exclusive distribution placement across 12 prestige contemporary art bookshops."
    ],
    tags: ["Art Direction", "Print Production", "Typography", "Editorial Grid"],
    imageUrl: projectCreativeDirection,
    clientQuote: {
      quote: "Kine bukan sekadar publikasi, melainkan artefak visual yang dibanggakan para kontributor berkat sentuhan kuratorial Ditta.",
      quoteEn: "Kine transcended standard publishing to become a collector's visual artifact, steered by Ditta's immaculate taste.",
      author: "Maya Dewanti",
      companyRole: "Editor-in-Chief, Kine Collective"
    }
  },
  {
    id: "nusa-mobility",
    title: "Nusa EV — Clean Fleet Operations Interface",
    category: "Digital Strategy",
    year: "2024",
    client: "Nusa Mobility Solutions",
    role: "Strategic UX Consultant",
    roleEn: "Strategic UX Consultant",
    impact: "-38% Driver Onboarding Time",
    impactEn: "-38% Driver Onboarding Time",
    summary: "Perancangan sistem dispatching armada kendaraan listrik, monitoring konsumsi energi baterai secara presisi, dan aplikasi mobile pengendara dengan keterbacaan tinggi di segala kondisi pencahayaan.",
    summaryEn: "Strategic design of EV logistics dispatch control interfaces, telemetry energy tracking, and driver mobile apps optimized for high-glare road environments.",
    challenge: "Pengemudi dan operator sering melakukan kesalahan koordinasi rute akibat kontras layar yang buruk di bawah terik matahari serta tampilan dashboard yang terlalu rumit.",
    challengeEn: "Fleet drivers faced route dispatch confusion caused by poor outdoor screen legibility and cluttered battery telemetry.",
    solution: "Menerapkan sistem warna ultra-kontras ergonomis dengan hierarki tipografi tegas dan tombol aksi satu sentuhan yang aman digunakan saat operasional di jalan.",
    solutionEn: "Engineered an ultra-contrast ergonomic UI theme with robust typographic scale and tactile one-touch task triggers for field safety.",
    results: [
      "Efisiensi rute harian meningkat 22% dengan penurunan insiden salah arah.",
      "Waktu adaptasi pengemudi baru terpangkas 38%.",
      "Mendukung target emisi nol bersih klien dengan penghematan 14 ton CO2/bulan."
    ],
    resultsEn: [
      "22% increase in route dispatch efficiency with near-zero rerouting errors.",
      "38% reduction in training onboarding duration for newly registered drivers.",
      "Directly supported client zero-emission targets, offsetting 14 tons of CO2/month."
    ],
    tags: ["Operations UX", "Telemetry Dashboard", "Mobile First", "Ergonomics"],
    imageUrl: projectFintechApp,
    clientQuote: {
      quote: "Pendekatan Ditta yang berlandaskan riset lapangan langsung di lapangan membuat produk kami benar-benar bekerja bagi para operator harian.",
      quoteEn: "Ditta's grounded, field-tested design methodology transformed our software into a dependable daily asset for drivers.",
      author: "Aditya Wardhana",
      companyRole: "Head of Operations, Nusa EV"
    }
  }
];

export const defaultServices: ServiceItem[] = [
  {
    number: "01",
    title: "Brand Strategy & Positioning",
    titleEn: "Brand Strategy & Positioning",
    summary: "Mendefinisikan diferensiasi inti, proposisi nilai, dan kepribadian merek agar unggul serta berakar kuat di benak audiens target.",
    summaryEn: "Sculpting core differentiation, value proposition, and brand architecture to establish lasting market dominance and cultural resonance.",
    deliverables: [
      "Audit Merek & Analisis Peta Kompetisi",
      "Formulasi Nilai, Persona & Tone of Voice",
      "Arsitektur Portofolio Produk & Naming",
      "Dokumen Panduan Strategi Merek Komprehensif"
    ],
    deliverablesEn: [
      "Brand Audit & Competitive Landscape Mapping",
      "Value Proposition, Persona & Tone Formulation",
      "Product Architecture & Nomenclature Strategy",
      "Comprehensive Master Brand Strategy Deck"
    ],
    keyMetric: "+80% Brand Recall & Market Clarity",
    keyMetricEn: "+80% Brand Recall & Market Clarity"
  },
  {
    number: "02",
    title: "UI/UX & Digital Product Design",
    titleEn: "UI/UX & Digital Product Design",
    summary: "Merancang antarmuka produk web dan mobile yang elegan, fungsional, dan berpusat pada kenyamanan pengguna dengan metrik konversi terukur.",
    summaryEn: "Architecting web and mobile interfaces that harmonize aesthetic elegance with frictionless user retention and measured conversion lifts.",
    deliverables: [
      "Riset Pengguna & Pemetaan Journey Alur Kerja",
      "Wireframing, Arsitektur Informasi & Prototipe Interaktif",
      "Design System Skalabel dengan Token Komponen",
      "Uji Keterpakaian (Usability Testing) & Iterasi Handoff"
    ],
    deliverablesEn: [
      "User Journey & Heuristic Workflow Mapping",
      "Wireframing, Information Architecture & Prototyping",
      "Enterprise Design Systems & Component Tokens",
      "Usability Validation & Engineering Handoff Specs"
    ],
    keyMetric: "-40% Drop-off & Higher Task Completion",
    keyMetricEn: "-40% Drop-off & Higher Task Completion"
  },
  {
    number: "03",
    title: "Creative Direction & Editorial Identity",
    titleEn: "Creative Direction & Editorial Identity",
    summary: "Mengarahkan identitas visual utuh dari logo, tipografi, palet warna, pengemasan, hingga arahan fotografi berstandar internasional.",
    summaryEn: "Orchestrating bespoke visual identities, typography systems, tactile packaging, and high-end editorial campaigns.",
    deliverables: [
      "Sistem Identitas Visual & Buku Pedoman Merek",
      "Kurasi Tipografi Kustom & Pedoman Tata Letak",
      "Arahan Seni Pemotretan & Kampanye Editorial",
      "Aset Pemasaran & Desain Kemasan Fisik"
    ],
    deliverablesEn: [
      "Visual Identity System & Master Guidelines",
      "Typographic Pairing & Grid Systems",
      "Editorial Photography & Art Direction Direction",
      "Marketing Collateral & Physical Packaging"
    ],
    keyMetric: "Award-Winning Distinction",
    keyMetricEn: "Award-Winning Distinction"
  },
  {
    number: "04",
    title: "Executive Strategic Advisory & Workshops",
    titleEn: "Executive Strategic Advisory & Workshops",
    summary: "Sesi kerja terstruktur bersama founder dan jajaran direksi untuk menyelaraskan arah bisnis, visi produk, dan eksekusi tim internal.",
    summaryEn: "Structured executive advisory and hands-on workshops aligning leadership vision, product roadmaps, and cross-functional teams.",
    deliverables: [
      "Sprint Strategi Desain Merek (2-4 Hari Intensif)",
      "Advisory Bulanan untuk Founder & C-Level",
      "Pelatihan Design System untuk Tim In-House",
      "Penyusunan Pitch Deck Investasi Bernilai Tinggi"
    ],
    deliverablesEn: [
      "Design Strategy Sprints (2-4 Day Intensive)",
      "Monthly Executive Advisory for C-Suite",
      "In-House Design System Governance Training",
      "High-Stakes Investor Pitch Deck Formulation"
    ],
    keyMetric: "Faster Alignment & Board Approval",
    keyMetricEn: "Faster Alignment & Board Approval"
  }
];

export const defaultExperiences: ExperienceItem[] = [
  {
    id: "exp-1",
    period: "2023 — Sekarang",
    role: "Principal Brand & UX Consultant",
    roleEn: "Principal Brand & UX Consultant",
    company: "Aryuni Advisory / Independent Practice",
    location: "Jakarta · Remote Asia Pacific",
    description: "Menjadi penasihat strategis dan memimpin perancangan merek serta pengalaman digital untuk portofolio perusahaan teknologi, modal ventura, dan label arsitektur terpilih di kawasan Asia Tenggara.",
    descriptionEn: "Serving as lead strategic consultant advising high-growth tech ventures, private funds, and architectural practices across Southeast Asia.",
    highlights: [
      "Membimbing 18+ peluncuran merek baru dengan total valuasi gabungan >$60M.",
      "Menyusun sistem desain multi-platform yang diadopsi oleh 4 tim engineering independen.",
      "Mendapat kepercayaan klien multinasional dari Singapura, Jepang, dan Indonesia."
    ],
    highlightsEn: [
      "Guided 18+ venture brand rollouts with combined enterprise valuation >$60M.",
      "Engineered multi-brand design tokens adopted by 4 independent engineering divisions.",
      "Retained by cross-border enterprise clients in Singapore, Japan, and Indonesia."
    ]
  },
  {
    id: "exp-2",
    period: "2021 — 2023",
    role: "Senior Product Design Lead",
    roleEn: "Senior Product Design Lead",
    company: "Aura Capital Tech",
    location: "Jakarta, Indonesia",
    description: "Memimpin tim perancang antarmuka beranggotakan 6 desainer dan berkolaborasi langsung dengan VP Product serta CTO dalam membangun platform wealth-tech kelas institusi.",
    descriptionEn: "Headed a multidisciplinary design team of 6, partnering with VP of Product and CTO to construct enterprise wealth-tech platforms.",
    highlights: [
      "Mendesain ulang alur onboarding yang meningkatkan retensi 90 hari sebesar 34%.",
      "Mendirikan standar Design Tokens pertama di perusahaan, memangkas waktu rilis UI 40%.",
      "Meraih penghargaan internal Innovation of the Year 2022."
    ],
    highlightsEn: [
      "Architected redesigned onboarding flows lifting 90-day user retention by 34%.",
      "Established company-wide Design Token library, reducing front-end sprint debt by 40%.",
      "Recipient of the internal 2022 Innovation Leadership Award."
    ]
  },
  {
    id: "exp-3",
    period: "2019 — 2021",
    role: "Visual Systems & Brand Lead",
    roleEn: "Visual Systems & Brand Lead",
    company: "Monolith Creative Bureau",
    location: "Bandung / Jakarta",
    description: "Mengembangkan identitas visual, kampanye digital, dan buku panduan merek untuk berbagai klien ritel, F&B modern, dan institusi budaya.",
    descriptionEn: "Developed brand systems, digital launch campaigns, and comprehensive brand books for consumer goods, modern hospitality, and cultural institutions.",
    highlights: [
      "Mengelola 25+ kampanye visual dengan apresiasi publik luas.",
      "Memimpin pengarahan seni fotografi produk komersial berskala nasional."
    ],
    highlightsEn: [
      "Directed 25+ creative identity sprints with widespread critical acclaim.",
      "Managed commercial photography sets and production budgets for regional campaigns."
    ]
  },
  {
    id: "exp-4",
    period: "2017 — 2019",
    role: "Interaction Designer & Researcher",
    roleEn: "Interaction Designer & Researcher",
    company: "Veloce Digital Lab",
    location: "Jakarta, Indonesia",
    description: "Melakukan riset pengguna kualitatif, wireframing, dan pengetesan prototipe antarmuka aplikasi web responsif dan mobile.",
    descriptionEn: "Executed qualitative user field interviews, information architecture mapping, and rapid interactive prototyping for responsive web and mobile applications.",
    highlights: [
      "Melakukan 120+ wawancara pengguna mendalam di berbagai kota besar di Indonesia.",
      "Membantu transformasi digital perbankan retail konvensional ke platform digital."
    ],
    highlightsEn: [
      "Conducted 120+ in-depth contextual inquiry interviews across Indonesian tier-1/2 markets.",
      "Assisted legacy retail banking migration towards modern cloud-native customer portals."
    ]
  }
];

export const defaultEducations: EducationItem[] = [
  {
    id: "edu-1",
    period: "2013 — 2017",
    degree: "Sarjana Desain Komunikasi Visual (S.Ds)",
    degreeEn: "Bachelor of Visual Communication Design (B.Des)",
    institution: "Institut Teknologi Bandung (ITB)",
    honors: "Lulusan dengan Predikat Pujian (Cum Laude) · Fokus Desain Interaksi & Tipografi",
    honorsEn: "Graduated with Highest Honors (Cum Laude) · Interaction Design & Typography Focus"
  },
  {
    id: "edu-2",
    period: "2022",
    degree: "Executive Certificate in Brand Architecture & Design Leadership",
    degreeEn: "Executive Certificate in Brand Architecture & Design Leadership",
    institution: "Nielsen Norman Group & Central Saint Martins Online",
    honors: "Certified UX Master (NN/g UXMC) & Strategic Design Leadership",
    honorsEn: "Certified UX Master (NN/g UXMC) & Strategic Design Leadership"
  }
];

export const defaultTestimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Reza Prasetya",
    role: "Co-Founder & Chief Product Officer",
    company: "Aura Capital Global",
    avatarUrl: testimonialClientPortrait,
    content: "Ditta adalah perancang langka yang mampu menyeimbangkan kedalaman analitis dan kepekaan estetika tingkat tinggi. Desainnya melipatgandakan kepercayaan investor kami dan berhasil membawa AUM platform melampaui $18M dalam 3 bulan pertama.",
    contentEn: "Ditta is a rare breed of designer who operates with equal ease in commercial spreadsheets and exquisite typographic grids. Her redesign cemented immediate trust with high-net-worth investors, driving our onboarded AUM past $18M in 90 days.",
    metric: "+240% Investor Adoption",
    metricEn: "+240% Investor Adoption"
  },
  {
    id: "test-2",
    name: "Hendra Kusuma",
    role: "Founder & Master Craftsman",
    company: "Soma Architectural Living",
    avatarUrl: testimonialClientPortrait,
    content: "Transformasi identitas visual yang digagas Ditta membuka pintu bagi kami untuk masuk ke pasar Tokyo dan Milan. Kami tidak lagi dipandang sebagai sekadar produsen lokal, melainkan atelier desain bertaraf internasional.",
    contentEn: "The brand transformation engineered by Ditta unlocked international wholesale relationships in Tokyo and Milan. We are no longer positioned as a local producer, but as an internationally recognized design atelier.",
    metric: "+185% International Wholesale",
    metricEn: "+185% International Wholesale"
  },
  {
    id: "test-3",
    name: "Maya Dewanti",
    role: "Editor-in-Chief & Founder",
    company: "Kine Culture Collective",
    avatarUrl: testimonialClientPortrait,
    content: "Standar ketelitian Ditta terhadap tata letak, ritme spasial, dan narasi visual adalah yang terbaik yang pernah saya temui. Setiap halaman yang ia sentuh terasa memiliki jiwa dan berbobot kultural tinggi.",
    contentEn: "Ditta's mastery over spatial pacing, typographic hierarchy, and visual storytelling is unparalleled. Every spread she curates carries both immense cultural weight and contemporary elegance.",
    metric: "Sold Out 3 Editions",
    metricEn: "Sold Out 3 Editions"
  }
];
