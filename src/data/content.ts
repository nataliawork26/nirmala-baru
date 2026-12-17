export type Language = 'id' | 'en';

export type ServiceId =
  | 'safe-space'
  | 'legal-aid'
  | 'counseling'
  | 'reporting'
  | 'safe-house'
  | 'health-visum';

export type CategoryId =
  | 'consultation'
  | 'legal'
  | 'counseling'
  | 'shelter'
  | 'health'
  | 'children'
  | 'disability';

export const CITIES = [
  'Nasional',
  'Jakarta',
  'Jawa Barat (Depok)',
  'Banten',
  'Yogyakarta',
  'Semarang (Jawa Tengah)',
  'Jawa Timur',
  'Kota Batu (Jawa Timur)',
  'Malang',
  'Jombang',
  'Bali',
  'NTB',
  'Kupang (NTT)',
  'Medan (Sumatera Utara)',
  'Palembang (Sumatera Selatan)',
  'Samarinda (Kalimantan Timur)',
  'Palu (Sulawesi Tengah)',
  'Makassar (Sulawesi Selatan)',
  'Jayapura (Papua)',
] as const;

export type CityName = (typeof CITIES)[number];

export interface LocalizedText {
  id: string;
  en: string;
}

export interface Organization {
  id: string;
  name: LocalizedText;
  category: CategoryId;
  categories: CategoryId[];
  services: ServiceId[];
  city: CityName;
  description: LocalizedText;
  hours: LocalizedText;
  phone?: string;
  phoneDisplay?: string;
  whatsapp?: string;
  whatsappDisplay?: string;
  secondaryWhatsapp?: string;
  secondaryWhatsappLabel?: LocalizedText;
  email?: string;
  portalUrl?: string;
  textFriendlyNote: LocalizedText;
}

export interface HelpCategory {
  id: CategoryId;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GuidePoint {
  id: string;
  icon:
    | 'alert'
    | 'shield'
    | 'users'
    | 'door'
    | 'pin'
    | 'message'
    | 'camera'
    | 'heart'
    | 'scale';
  title: LocalizedText;
  detail: LocalizedText;
}

export interface PhaseGuide {
  id: 'before' | 'during' | 'after';
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  points: GuidePoint[];
}

export interface EducationArticle {
  id: string;
  category: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  paragraphs: {
    id: string[];
    en: string[];
  };
  takeaway: LocalizedText;
}

export interface ReportRecipientAuthority {
  id: string;
  name: LocalizedText;
  region: LocalizedText;
  whatsapp?: string;
  email?: string;
  channelLabel: LocalizedText;
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: 'consultation',
    title: { id: 'Konsultasi Awal', en: 'Initial Consultation' },
    description: {
      id: 'Asesmen awal rahasia untuk penyintas kekerasan seksual fisik, nonfisik, maupun berbasis elektronik (online).',
      en: 'Confidential intake for survivors of physical, non-physical, or online sexual violence.',
    },
  },
  {
    id: 'legal',
    title: { id: 'Bantuan Hukum', en: 'Legal Aid' },
    description: {
      id: 'Pendampingan UU TPKS, pelaporan kepolisian atau Satgas PPKS kampus, dan pemenuhan hak restitusi.',
      en: 'UU TPKS legal advocacy, police or campus Satgas PPKS reporting, and restitution support.',
    },
  },
  {
    id: 'counseling',
    title: { id: 'Konseling', en: 'Counseling' },
    description: {
      id: 'Pemulihan trauma kekerasan seksual bersama psikolog dan konselor yang bebas dari penghakiman.',
      en: 'Sexual trauma recovery with trauma-informed, judgment-free psychologists and counselors.',
    },
  },
  {
    id: 'shelter',
    title: { id: 'Rumah Aman', en: 'Safe House' },
    description: {
      id: 'Tempat tinggal sementara yang terlindungi agar penyintas punya ruang bernapas dan terlindung dari ancaman.',
      en: 'Protected temporary shelter offering breathing room and protection from threats.',
    },
  },
  {
    id: 'health',
    title: { id: 'Kesehatan & Visum', en: 'Healthcare & Forensics' },
    description: {
      id: 'Pemeriksaan medis darurat, visum et repertum, pencegahan infeksi, dan layanan kesehatan reproduksi.',
      en: 'Urgent medical care, forensic visum examination, infection prevention, and reproductive care.',
    },
  },
  {
    id: 'children',
    title: { id: 'Khusus Anak & Remaja', en: 'Children & Youth' },
    description: {
      id: 'Layanan ramah anak dan pelajar untuk perlindungan kekerasan seksual dan pemulihan psikologis.',
      en: 'Child- and youth-friendly sexual violence protection and trauma healing services.',
    },
  },
  {
    id: 'disability',
    title: { id: 'Layanan Disabilitas', en: 'Disability Services' },
    description: {
      id: 'Pendampingan inklusif berbasis teks, aksesibilitas fisik, serta Juru Bahasa Isyarat sesuai UU TPKS.',
      en: 'Inclusive text-first support, accessible facilities, and Sign Language access under UU TPKS.',
    },
  },
];

export const ORGANIZATIONS: Organization[] = [
  // [Layanan Darurat Medis & Kepolisian Nasional]
  {
    id: 'polri-110',
    name: {
      id: 'Panggilan Darurat Kepolisian RI (110)',
      en: 'Indonesian National Police Emergency (110)',
    },
    category: 'health',
    categories: ['health', 'legal', 'consultation'],
    services: ['health-visum'],
    city: 'Nasional',
    description: {
      id: 'Layanan darurat kepolisian 24 jam bebas pulsa untuk penanganan situasi bahaya segera serta penerbitan surat pengantar resmi Visum et Repertum.',
      en: '24/7 toll-free police emergency line for immediate danger response and official Visum et Repertum forensic referral letters.',
    },
    hours: { id: '24 Jam · Darurat Nasional', en: '24 Hours · National Emergency' },
    phone: '110',
    phoneDisplay: '110',
    textFriendlyNote: {
      id: 'Bebas pulsa 24 jam; mintalah didampingi LBH APIK, UPTD PPA, atau keluarga tepercaya saat mengurus surat pengantar visum.',
      en: 'Toll-free 24/7 line; you may request accompaniment from LBH APIK, UPTD PPA, or a trusted ally when requesting a visum referral letter.',
    },
  },
  {
    id: 'kemenkes-119',
    name: {
      id: 'Ambulans & Darurat Medis Kemenkes (119)',
      en: 'Ministry of Health Emergency & Ambulance (119)',
    },
    category: 'health',
    categories: ['health'],
    services: ['health-visum'],
    city: 'Nasional',
    description: {
      id: 'Layanan gawat darurat medis nasional (PSC 119) untuk pertolongan luka fisik mendesak, rujukan IGD rumah sakit, dan evakuasi medis cepat.',
      en: 'National emergency medical service (PSC 119) for urgent injury care, hospital ER referrals, and rapid medical evacuation.',
    },
    hours: { id: '24 Jam · Darurat Medis', en: '24 Hours · Medical Emergency' },
    phone: '119',
    phoneDisplay: '119',
    textFriendlyNote: {
      id: 'Dapat diakses 24 jam di seluruh Indonesia untuk ambulans dan pertolongan pertama menuju IGD terdekat.',
      en: 'Available 24/7 across Indonesia for emergency ambulance dispatch and nearest ER medical care.',
    },
  },

  // [Layanan Nasional]
  {
    id: 'sapa-129',
    name: {
      id: 'SAPA 129 (KemenPPPA)',
      en: 'SAPA 129 (Ministry of Women’s Empowerment & Child Protection)',
    },
    category: 'consultation',
    categories: ['consultation', 'legal', 'counseling', 'shelter', 'children', 'disability'],
    services: ['safe-space', 'reporting', 'safe-house', 'health-visum', 'counseling'],
    city: 'Nasional',
    description: {
      id: 'Layanan pengaduan resmi nasional KemenPPPA untuk penanganan kasus kekerasan seksual, rujukan rumah aman, visum/medis, dan perlindungan perempuan serta anak.',
      en: 'Official national Ministry helpline for sexual violence reporting, safe house referrals, medical/visum aid, and survivor protection.',
    },
    hours: { id: '24 Jam · Layanan Nasional', en: '24 Hours · National Hotline' },
    phone: '129',
    phoneDisplay: '129',
    whatsapp: '628111129129',
    whatsappDisplay: '08111-129-129',
    portalUrl: 'https://laporsapa129.kemenpppa.go.id',
    textFriendlyNote: {
      id: 'Mendukung pesan teks WhatsApp 08111-129-129 dan formulir aduan daring resmi.',
      en: 'Supports text-based WhatsApp at 08111-129-129 and the official online reporting portal.',
    },
  },
  {
    id: 'komnas-perempuan',
    name: {
      id: 'Komnas Perempuan',
      en: 'Komnas Perempuan (National Commission on Violence Against Women)',
    },
    category: 'consultation',
    categories: ['consultation', 'legal', 'disability'],
    services: ['legal-aid', 'reporting'],
    city: 'Nasional',
    description: {
      id: 'Lembaga independen nasional untuk pengaduan, pemantauan pelanggaran hak penyintas kekerasan seksual, dan rujukan pendampingan hukum.',
      en: 'National independent commission handling sexual violence complaints, rights monitoring, and legal referrals.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WIB', en: 'Mon–Fri · Office Hours WIB' },
    phone: '+62213903963',
    phoneDisplay: '021-3903963',
    email: 'petugaspengaduan@komnasperempuan.go.id',
    textFriendlyNote: {
      id: 'Pengaduan tertulis juga diterima melalui email petugaspengaduan@komnasperempuan.go.id atau mail@komnasperempuan.go.id.',
      en: 'Written complaints are also received via petugaspengaduan@komnasperempuan.go.id or mail@komnasperempuan.go.id.',
    },
  },
  {
    id: 'tepsa-kemensos',
    name: {
      id: 'TePSA (Kementerian Sosial RI)',
      en: 'TePSA (Ministry of Social Affairs)',
    },
    category: 'children',
    categories: ['children', 'consultation', 'counseling', 'shelter'],
    services: ['safe-space', 'reporting', 'safe-house'],
    city: 'Nasional',
    description: {
      id: 'Telepon Pelayanan Sosial Anak dan layanan dukungan sosial 24 jam untuk perlindungan darurat, rujukan rumah aman, dan pemulihan psikososial.',
      en: '24-hour social service helpline for urgent protection, safe shelter referrals, child safeguarding, and psychosocial support.',
    },
    hours: { id: '24 Jam · Setiap Hari', en: '24 Hours · Daily' },
    phone: '1500771',
    phoneDisplay: '1500-771',
    textFriendlyNote: {
      id: 'Layanan telepon 24 jam bebas diakses dari seluruh Indonesia untuk situasi darurat.',
      en: '24-hour phone line accessible across Indonesia for urgent protection needs.',
    },
  },
  {
    id: 'asosiasi-lbh-apik',
    name: {
      id: 'Asosiasi LBH APIK Indonesia (Nasional)',
      en: 'LBH APIK Indonesia Association (National)',
    },
    category: 'legal',
    categories: ['legal', 'consultation', 'disability'],
    services: ['legal-aid'],
    city: 'Nasional',
    description: {
      id: 'Koordinasi nasional jaringan lembaga bantuan hukum berperspektif korban kekerasan seksual dan pendampingan kebijakan UU TPKS.',
      en: 'National coordination network of survivor-centered legal aid clinics for sexual violence and UU TPKS advocacy.',
    },
    hours: { id: 'Senin–Jumat · Koordinasi Nasional', en: 'Mon–Fri · National Network' },
    email: 'asosiasilbhapik@gmail.com',
    textFriendlyNote: {
      id: 'Hubungi via email tertulis untuk rujukan LBH APIK terdekat atau pendampingan kasus lintas wilayah.',
      en: 'Contact via written email for regional LBH APIK referrals or cross-region case advocacy.',
    },
  },

  // [Konseling & Pendampingan Psikologis Daerah]
  {
    id: 'yayasan-pulih',
    name: {
      id: 'Yayasan PULIH (Jakarta / Daring)',
      en: 'Yayasan PULIH (Jakarta / Online)',
    },
    category: 'counseling',
    categories: ['counseling', 'consultation'],
    services: ['counseling'],
    city: 'Jakarta',
    description: {
      id: 'Layanan konseling psikologis profesional untuk pemulihan trauma kekerasan seksual secara tatap muka maupun daring (seluruh Indonesia).',
      en: 'Professional psychological counseling for sexual trauma recovery available in-person in Jakarta or online nationwide.',
    },
    hours: { id: 'Senin–Sabtu · Layanan Daring & Tatap Muka', en: 'Mon–Sat · Online & In-Person' },
    phone: '+622178842580',
    phoneDisplay: '021-7884-2580',
    whatsapp: '628118436633',
    whatsappDisplay: '0811-843-6633 (WA Reguler · Chat Only)',
    secondaryWhatsapp: '628132156692',
    secondaryWhatsappLabel: {
      id: 'WA REFRESH (Chat Only): 0813-215-6692',
      en: 'WA REFRESH (Chat Only): 0813-215-6692',
    },
    textFriendlyNote: {
      id: 'Chat Only via WA Reguler 0811-843-6633 atau WA REFRESH 0813-215-6692—ramah penyintas Tuli dan situasi senyap.',
      en: 'Chat-only intake via WA Regular 0811-843-6633 or WA REFRESH 0813-215-6692.',
    },
  },
  {
    id: 'rifka-annisa',
    name: {
      id: "Rifka Annisa Women's Crisis Center",
      en: "Rifka Annisa Women's Crisis Center",
    },
    category: 'counseling',
    categories: ['counseling', 'consultation', 'legal', 'shelter'],
    services: ['counseling', 'safe-house', 'safe-space', 'reporting'],
    city: 'Yogyakarta',
    description: {
      id: 'Pendampingan psikologis, konsultasi hukum, dan rujukan perlindungan bagi penyintas di DIY maupun luar DIY (termasuk mahasiswa).',
      en: 'Psychological counseling, legal consultation, and protection referrals for survivors in Yogyakarta and beyond (including students).',
    },
    hours: { id: 'Senin–Jumat · Konseling & Portal Aduan', en: 'Mon–Fri · Counseling & Portal' },
    phone: '+6281225353533',
    phoneDisplay: '0812-2535-3533 (Office)',
    whatsapp: '6285799057765',
    whatsappDisplay: '0857-9905-7765 (WA Konseling)',
    email: 'konsultasi.rifka.annisa@gmail.com',
    portalUrl: 'https://aduan.rifka-annisa.org/aduan',
    textFriendlyNote: {
      id: 'Konseling lewat WA 0857-9905-7765, email, atau formulir aduan daring resmi.',
      en: 'Counseling available via WA 0857-9905-7765, email, or the official online intake form.',
    },
  },
  {
    id: 'uptd-ppa-jatim',
    name: {
      id: 'UPTD PPA Provinsi Jawa Timur',
      en: 'East Java Provincial UPTD PPA',
    },
    category: 'shelter',
    categories: ['shelter', 'counseling', 'health', 'legal', 'children'],
    services: ['counseling', 'safe-house', 'health-visum', 'safe-space', 'reporting'],
    city: 'Jawa Timur',
    description: {
      id: 'Unit Pelaksana Teknis Daerah Perlindungan Perempuan dan Anak Jawa Timur untuk layanan psikologis, medis, dan rumah aman.',
      en: 'East Java provincial protection unit providing psychological counseling, medical referrals, and safe shelter.',
    },
    hours: { id: 'Jam Operasional & Rujukan Krisis', en: 'Office Hours & Crisis Referral' },
    phone: '+62318282700',
    phoneDisplay: '(031) 8282700',
    textFriendlyNote: {
      id: 'Hubungi telepon resmi (031) 8282700 atau akses SAPA 129 untuk rujukan berbasis teks.',
      en: 'Call (031) 8282700 directly or reach SAPA 129 for text-assisted provincial referrals.',
    },
  },
  {
    id: 'wcc-dian-mutiara',
    name: {
      id: 'WCC Dian Mutiara Malang',
      en: 'WCC Dian Mutiara Malang',
    },
    category: 'counseling',
    categories: ['counseling', 'consultation', 'legal', 'shelter'],
    services: ['counseling', 'safe-space', 'reporting'],
    city: 'Malang',
    description: {
      id: 'Women’s Crisis Center di Malang yang mendampingi penyintas kekerasan seksual, termasuk mahasiswi dan masyarakat Jawa Timur.',
      en: 'Malang Women’s Crisis Center supporting sexual violence survivors, including university students across East Java.',
    },
    hours: { id: 'Senin–Jumat · Pendampingan Terpadu', en: 'Mon–Fri · Integrated Support' },
    phone: '+62341571999',
    phoneDisplay: '(0341) 571999',
    textFriendlyNote: {
      id: 'Layanan telepon resmi (0341) 571999 untuk konsultasi, konseling, dan rujukan aman.',
      en: 'Official helpline (0341) 571999 for consultation, counseling, and safe referrals.',
    },
  },
  {
    id: 'wcc-jombang',
    name: {
      id: 'WCC Jombang',
      en: 'WCC Jombang',
    },
    category: 'counseling',
    categories: ['counseling', 'consultation', 'legal'],
    services: ['counseling', 'safe-space', 'reporting'],
    city: 'Jombang',
    description: {
      id: 'Pusat layanan krisis perempuan di Jombang untuk pendampingan psikologis, konsultasi hak, dan advokasi kasus.',
      en: 'Jombang women’s crisis center offering psychological support, rights consultation, and case advocacy.',
    },
    hours: { id: 'Senin–Jumat · Layanan Wilayah Jombang', en: 'Mon–Fri · Jombang Regional Aid' },
    phone: '+62321861555',
    phoneDisplay: '(0321) 861555',
    textFriendlyNote: {
      id: 'Hubungi (0321) 861555 untuk konsultasi awal serta rujukan perlindungan wilayah Jombang.',
      en: 'Call (0321) 861555 for initial consultation and local protection referrals in Jombang.',
    },
  },
  {
    id: 'uptd-ppa-banten',
    name: {
      id: 'UPTD PPA Provinsi Banten',
      en: 'Banten Provincial UPTD PPA',
    },
    category: 'health',
    categories: ['health', 'counseling', 'shelter', 'legal', 'children'],
    services: ['counseling', 'safe-house', 'health-visum', 'safe-space', 'reporting'],
    city: 'Banten',
    description: {
      id: 'Layanan pemerintah daerah Banten untuk pendampingan psikologis, pemeriksaan medis/visum, rumah aman, dan bantuan hukum.',
      en: 'Banten provincial support center for psychological counseling, medical/visum care, shelter, and legal aid.',
    },
    hours: { id: 'Jam Kerja & Tanggap Kasus', en: 'Office Hours & Case Response' },
    phone: '+622548491535',
    phoneDisplay: '(0254) 8491535',
    textFriendlyNote: {
      id: 'Tersedia koordinasi rujukan medis dan rumah aman melalui telepon resmi (0254) 8491535.',
      en: 'Coordinates confidential medical and shelter referrals via (0254) 8491535.',
    },
  },
  {
    id: 'uptd-ppa-bali',
    name: {
      id: 'UPTD PPA Provinsi Bali',
      en: 'Bali Provincial UPTD PPA',
    },
    category: 'shelter',
    categories: ['shelter', 'counseling', 'health', 'children'],
    services: ['counseling', 'safe-house', 'health-visum', 'safe-space', 'reporting'],
    city: 'Bali',
    description: {
      id: 'Unit layanan terpadu Provinsi Bali untuk perlindungan, konseling pemulihan trauma, dan rujukan medis bagi penyintas.',
      en: 'Bali provincial integrated unit for survivor protection, trauma counseling, and medical referrals.',
    },
    hours: { id: 'Senin–Jumat · Layanan WITA', en: 'Mon–Fri · WITA Hours' },
    phone: '+62361224553',
    phoneDisplay: '(0361) 224553',
    textFriendlyNote: {
      id: 'Dapat diakses melalui (0361) 224553 atau berkoordinasi dengan LBH APIK Bali lewat WhatsApp.',
      en: 'Reachable via (0361) 224553 or coordinated via LBH APIK Bali on WhatsApp.',
    },
  },
  {
    id: 'uptd-ppa-ntb',
    name: {
      id: 'UPTD PPA Provinsi NTB',
      en: 'NTB Provincial UPTD PPA',
    },
    category: 'health',
    categories: ['health', 'counseling', 'shelter', 'children'],
    services: ['counseling', 'safe-house', 'health-visum', 'safe-space', 'reporting'],
    city: 'NTB',
    description: {
      id: 'Layanan terpadu Provinsi Nusa Tenggara Barat untuk pendampingan psikologis, medis, dan rumah aman bagi penyintas.',
      en: 'West Nusa Tenggara provincial integrated unit for psychological, medical, and safe shelter services.',
    },
    hours: { id: 'Senin–Jumat · Layanan WITA', en: 'Mon–Fri · WITA Hours' },
    phone: '+62370633741',
    phoneDisplay: '(0370) 633741',
    textFriendlyNote: {
      id: 'Hubungi (0370) 633741 untuk rujukan layanan medis dan pendampingan di wilayah NTB.',
      en: 'Call (0370) 633741 for medical referrals and survivor protection across NTB.',
    },
  },

  // [Bantuan Hukum & Advokasi Daerah – Jaringan LBH APIK Indonesia]
  {
    id: 'lbh-apik-jakarta',
    name: {
      id: 'LBH APIK Jakarta',
      en: 'LBH APIK Jakarta',
    },
    category: 'legal',
    categories: ['legal', 'consultation', 'disability'],
    services: ['legal-aid', 'reporting'],
    city: 'Jakarta',
    description: {
      id: 'Bantuan hukum gratis berperspektif korban untuk kasus kekerasan seksual fisik, nonfisik, KBGO, dan pendampingan hukum mahasiswa.',
      en: 'Pro bono survivor-centered legal aid for physical, non-physical, online sexual violence (OGBV), and campus cases.',
    },
    hours: { id: 'Senin–Jumat · 09.00–17.00 WIB', en: 'Mon–Fri · 09:00–17:00 WIB' },
    phone: '+622187797289',
    phoneDisplay: '021-87797289',
    whatsapp: '6281388822669',
    whatsappDisplay: '0813-8882-2669',
    textFriendlyNote: {
      id: 'Pengaduan awal dapat dikirim melalui pesan teks WhatsApp 0813-8882-2669.',
      en: 'Initial legal intake can be sent via text message on WhatsApp 0813-8882-2669.',
    },
  },
  {
    id: 'lbh-apik-jabar',
    name: {
      id: 'LBH APIK Jawa Barat (Depok & sekitarnya)',
      en: 'LBH APIK West Java (Depok & surrounding areas)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Jawa Barat (Depok)',
    description: {
      id: 'Layanan bantuan hukum, penyusunan kronologi hukum, dan advokasi kasus kekerasan seksual wilayah Depok, Bogor, dan Jawa Barat.',
      en: 'Legal aid, chronology preparation, and sexual violence case advocacy across Depok, Bogor, and West Java.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WIB', en: 'Mon–Fri · WIB Hours' },
    phone: '+6281380304852',
    phoneDisplay: '0813-8030-4852',
    whatsapp: '6281380304852',
    whatsappDisplay: '0813-8030-4852',
    textFriendlyNote: {
      id: 'Mendukung konsultasi tertulis dan pengiriman bukti awal melalui WhatsApp.',
      en: 'Supports written intake and initial evidence consultation via WhatsApp.',
    },
  },
  {
    id: 'lbh-apik-semarang',
    name: {
      id: 'LBH APIK Semarang (Jawa Tengah)',
      en: 'LBH APIK Semarang (Central Java)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Semarang (Jawa Tengah)',
    description: {
      id: 'Pendampingan hukum, advokasi hak UU TPKS, dan dukungan akses pemulihan bagi penyintas di Semarang serta Jawa Tengah.',
      en: 'Legal accompaniment, UU TPKS rights advocacy, and recovery access across Semarang and Central Java.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WIB', en: 'Mon–Fri · WIB Hours' },
    phone: '+62243510499',
    phoneDisplay: '(024) 3510499',
    whatsapp: '6282124117070',
    whatsappDisplay: '0821-2411-7070',
    textFriendlyNote: {
      id: 'Tersedia jalur pesan teks WhatsApp 0821-2411-7070 tanpa wajib menelepon terlebih dahulu.',
      en: 'Text-first WhatsApp line at 0821-2411-7070 with no voice call required.',
    },
  },
  {
    id: 'lbh-apik-yogyakarta',
    name: {
      id: 'LBH APIK Yogyakarta',
      en: 'LBH APIK Yogyakarta',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Yogyakarta',
    description: {
      id: 'Bantuan hukum bagi penyintas kekerasan seksual, termasuk pendampingan pelaporan kampus/Satgas PPKS dan kepolisian di DIY.',
      en: 'Legal aid for sexual violence survivors, including campus Satgas PPKS and police reporting in Yogyakarta.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WIB', en: 'Mon–Fri · WIB Hours' },
    phone: '+6287739743440',
    phoneDisplay: '0877-3974-3440',
    whatsapp: '6287739743440',
    whatsappDisplay: '0877-3974-3440',
    textFriendlyNote: {
      id: 'Hubungi melalui chat WhatsApp 0877-3974-3440 untuk konsultasi hukum rahasia.',
      en: 'Reach out via WhatsApp chat 0877-3974-3440 for confidential legal consultation.',
    },
  },
  {
    id: 'lbh-apik-batu',
    name: {
      id: 'LBH APIK Kota Batu (Jawa Timur)',
      en: 'LBH APIK Kota Batu (East Java)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Kota Batu (Jawa Timur)',
    description: {
      id: 'Pendampingan hukum dan konsultasi hak korban kekerasan seksual untuk wilayah Kota Batu dan sekitarnya.',
      en: 'Legal accompaniment and survivor rights consultation for Kota Batu and surrounding areas.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WIB', en: 'Mon–Fri · WIB Hours' },
    phone: '+6281336554420',
    phoneDisplay: '0813-3655-4420',
    whatsapp: '6281336554420',
    whatsappDisplay: '0813-3655-4420',
    textFriendlyNote: {
      id: 'Layanan chat tertulis tersedia di WhatsApp 0813-3655-4420.',
      en: 'Written chat intake available via WhatsApp at 0813-3655-4420.',
    },
  },
  {
    id: 'lbh-apik-medan',
    name: {
      id: 'LBH APIK Medan (Sumatera Utara)',
      en: 'LBH APIK Medan (North Sumatra)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Medan (Sumatera Utara)',
    description: {
      id: 'Bantuan hukum dan advokasi penguatan korban kekerasan seksual di Medan serta wilayah Sumatera Utara.',
      en: 'Legal aid and survivor-centered sexual violence advocacy across Medan and North Sumatra.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WIB', en: 'Mon–Fri · WIB Hours' },
    phone: '+6282115063359',
    phoneDisplay: '0821-1506-3359',
    whatsapp: '6282115063359',
    whatsappDisplay: '0821-1506-3359',
    textFriendlyNote: {
      id: 'Dapat dihubungi langsung melalui pesan teks WhatsApp 0821-1506-3359.',
      en: 'Directly reachable via WhatsApp text message at 0821-1506-3359.',
    },
  },
  {
    id: 'lbh-apik-sumsel',
    name: {
      id: 'LBH APIK Sumatera Selatan (Palembang)',
      en: 'LBH APIK South Sumatra (Palembang)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Palembang (Sumatera Selatan)',
    description: {
      id: 'Pendampingan hukum, perlindungan identitas penyintas, dan advokasi kasus kekerasan seksual di Sumatera Selatan.',
      en: 'Legal accompaniment, identity protection, and sexual violence advocacy in South Sumatra.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WIB', en: 'Mon–Fri · WIB Hours' },
    phone: '+6285366178051',
    phoneDisplay: '0853-6617-8051',
    whatsapp: '6285366178051',
    whatsappDisplay: '0853-6617-8051',
    textFriendlyNote: {
      id: 'Konsultasi awal tersedia melalui chat WhatsApp 0853-6617-8051.',
      en: 'Initial consultation available via WhatsApp chat at 0853-6617-8051.',
    },
  },
  {
    id: 'lbh-apik-kaltim',
    name: {
      id: 'LBH APIK Kalimantan Timur (Samarinda)',
      en: 'LBH APIK East Kalimantan (Samarinda)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Samarinda (Kalimantan Timur)',
    description: {
      id: 'Advokasi hukum dan pendampingan korban kekerasan seksual berbasis UU TPKS di Samarinda dan Kalimantan Timur.',
      en: 'Legal advocacy and UU TPKS survivor support across Samarinda and East Kalimantan.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WITA', en: 'Mon–Fri · WITA Hours' },
    phone: '+628125822715',
    phoneDisplay: '0812-5822-715',
    whatsapp: '628125822715',
    whatsappDisplay: '0812-5822-715',
    textFriendlyNote: {
      id: 'Komunikasi berbasis teks tersedia melalui WhatsApp 0812-5822-715.',
      en: 'Text-based communication available via WhatsApp 0812-5822-715.',
    },
  },
  {
    id: 'lbh-apik-sulteng',
    name: {
      id: 'LBH APIK Sulawesi Tengah (Palu)',
      en: 'LBH APIK Central Sulawesi (Palu)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Palu (Sulawesi Tengah)',
    description: {
      id: 'Layanan bantuan hukum dan rujukan pemulihan bagi penyintas kekerasan seksual di Palu serta Sulawesi Tengah.',
      en: 'Legal aid and recovery referrals for sexual violence survivors in Palu and Central Sulawesi.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WITA', en: 'Mon–Fri · WITA Hours' },
    phone: '+6282344493020',
    phoneDisplay: '0823-4449-3020',
    whatsapp: '6282344493020',
    whatsappDisplay: '0823-4449-3020',
    textFriendlyNote: {
      id: 'Kirim pesan kronologi singkat melalui WhatsApp 0823-4449-3020.',
      en: 'Send a brief chronology via WhatsApp text at 0823-4449-3020.',
    },
  },
  {
    id: 'lbh-apik-makassar',
    name: {
      id: 'LBH APIK Makassar (Sulawesi Selatan)',
      en: 'LBH APIK Makassar (South Sulawesi)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Makassar (Sulawesi Selatan)',
    description: {
      id: 'Bantuan hukum gratis, pendampingan pemeriksaan polisi dan pengadilan, serta jejaring layanan kampus di Sulawesi Selatan.',
      en: 'Free legal aid, police/court accompaniment, and campus support network in South Sulawesi.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WITA', en: 'Mon–Fri · WITA Hours' },
    phone: '+628115863444',
    phoneDisplay: '0811-5863-444',
    whatsapp: '628115863444',
    whatsappDisplay: '0811-5863-444',
    textFriendlyNote: {
      id: 'Prioritas konsultasi tertulis melalui WhatsApp 0811-5863-444.',
      en: 'Written consultation supported via WhatsApp 0811-5863-444.',
    },
  },
  {
    id: 'lbh-apik-bali',
    name: {
      id: 'LBH APIK Bali (Denpasar)',
      en: 'LBH APIK Bali (Denpasar)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Bali',
    description: {
      id: 'Pendampingan hukum penyintas kekerasan seksual, perlindungan saksi, dan advokasi hak pemulihan di Denpasar dan Bali.',
      en: 'Sexual violence legal accompaniment, witness protection, and recovery advocacy in Denpasar and Bali.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WITA', en: 'Mon–Fri · WITA Hours' },
    phone: '+6281999982064',
    phoneDisplay: '0819-9998-2064',
    whatsapp: '6281999982064',
    whatsappDisplay: '0819-9998-2064',
    textFriendlyNote: {
      id: 'Hubungi via pesan teks WhatsApp 0819-9998-2064 kapan pun dibutuhkan.',
      en: 'Contact via WhatsApp text at 0819-9998-2064 whenever needed.',
    },
  },
  {
    id: 'lbh-apik-ntb',
    name: {
      id: 'LBH APIK NTB (Mataram)',
      en: 'LBH APIK NTB (Mataram)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'NTB',
    description: {
      id: 'Bantuan hukum bagi penyintas kekerasan seksual dan pemenuhan hak restitusi di Mataram serta Nusa Tenggara Barat.',
      en: 'Legal aid and restitution advocacy for sexual violence survivors in Mataram and West Nusa Tenggara.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WITA', en: 'Mon–Fri · WITA Hours' },
    phone: '+628175768496',
    phoneDisplay: '0817-5768-496 / 0823-3959-3221',
    whatsapp: '628175768496',
    whatsappDisplay: '0817-5768-496',
    secondaryWhatsapp: '6282339593221',
    secondaryWhatsappLabel: {
      id: 'Nomor alternatif: 0823-3959-3221',
      en: 'Alternative line: 0823-3959-3221',
    },
    textFriendlyNote: {
      id: 'Dapat menghubungi WhatsApp 0817-5768-496 atau nomor alternatif 0823-3959-3221.',
      en: 'Message via WhatsApp 0817-5768-496 or alternative line 0823-3959-3221.',
    },
  },
  {
    id: 'lbh-apik-ntt',
    name: {
      id: 'LBH APIK NTT (Kupang)',
      en: 'LBH APIK NTT (Kupang)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Kupang (NTT)',
    description: {
      id: 'Pendampingan hukum dan advokasi hak korban kekerasan seksual di Kupang serta Nusa Tenggara Timur.',
      en: 'Legal accompaniment and survivor rights advocacy in Kupang and East Nusa Tenggara.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WITA', en: 'Mon–Fri · WITA Hours' },
    phone: '+6281339438487',
    phoneDisplay: '0813-3943-8487 / 0812-3843-4787',
    whatsapp: '6281339438487',
    whatsappDisplay: '0813-3943-8487',
    secondaryWhatsapp: '6281238434787',
    secondaryWhatsappLabel: {
      id: 'Nomor alternatif: 0812-3843-4787',
      en: 'Alternative line: 0812-3843-4787',
    },
    textFriendlyNote: {
      id: 'Mendukung pesan teks WhatsApp 0813-3943-8487 atau 0812-3843-4787.',
      en: 'Supports WhatsApp text intake at 0813-3943-8487 or 0812-3843-4787.',
    },
  },
  {
    id: 'lbh-apik-jayapura',
    name: {
      id: 'LBH APIK Jayapura (Papua)',
      en: 'LBH APIK Jayapura (Papua)',
    },
    category: 'legal',
    categories: ['legal', 'consultation'],
    services: ['legal-aid', 'reporting'],
    city: 'Jayapura (Papua)',
    description: {
      id: 'Layanan bantuan hukum, pendampingan pelaporan, dan perlindungan hak penyintas kekerasan seksual di Jayapura dan Papua.',
      en: 'Legal aid, reporting accompaniment, and sexual violence rights protection in Jayapura and Papua.',
    },
    hours: { id: 'Senin–Jumat · Jam Kerja WIT', en: 'Mon–Fri · WIT Hours' },
    phone: '+6281294007696',
    phoneDisplay: '0812-9400-7696',
    whatsapp: '6281294007696',
    whatsappDisplay: '0812-9400-7696',
    textFriendlyNote: {
      id: 'Tersedia layanan chat tertulis melalui WhatsApp 0812-9400-7696.',
      en: 'Written chat support available via WhatsApp at 0812-9400-7696.',
    },
  },
];

export const REPORT_RECIPIENTS: ReportRecipientAuthority[] = [
  {
    id: 'sapa-129',
    name: { id: 'SAPA 129 (KemenPPPA)', en: 'SAPA 129 (Ministry of Women & Child Protection)' },
    region: { id: 'Nasional · 24 Jam', en: 'National · 24/7' },
    whatsapp: '628111129129',
    channelLabel: { id: 'WhatsApp 08111-129-129', en: 'WhatsApp 08111-129-129' },
  },
  {
    id: 'komnas-perempuan',
    name: { id: 'Komnas Perempuan', en: 'Komnas Perempuan' },
    region: { id: 'Nasional', en: 'National' },
    email: 'petugaspengaduan@komnasperempuan.go.id',
    channelLabel: { id: 'Email Pengaduan Resmi', en: 'Official Complaint Email' },
  },
  {
    id: 'asosiasi-lbh-apik',
    name: { id: 'Asosiasi LBH APIK Indonesia', en: 'LBH APIK Indonesia Association' },
    region: { id: 'Nasional', en: 'National' },
    email: 'asosiasilbhapik@gmail.com',
    channelLabel: { id: 'Email Resmi', en: 'Official Email' },
  },
  {
    id: 'yayasan-pulih',
    name: { id: 'Yayasan PULIH (Konseling)', en: 'Yayasan PULIH (Counseling)' },
    region: { id: 'Jakarta / Daring Seluruh Indonesia', en: 'Jakarta / Online Nationwide' },
    whatsapp: '628118436633',
    channelLabel: { id: 'WhatsApp Chat Only 0811-843-6633', en: 'WhatsApp Chat Only 0811-843-6633' },
  },
  {
    id: 'rifka-annisa',
    name: { id: "Rifka Annisa Women's Crisis Center", en: "Rifka Annisa Women's Crisis Center" },
    region: { id: 'Yogyakarta (DIY & Luar DIY)', en: 'Yogyakarta & Nationwide' },
    whatsapp: '6285799057765',
    channelLabel: { id: 'WhatsApp Konseling 0857-9905-7765', en: 'WhatsApp Counseling 0857-9905-7765' },
  },
  {
    id: 'lbh-apik-jakarta',
    name: { id: 'LBH APIK Jakarta', en: 'LBH APIK Jakarta' },
    region: { id: 'Jakarta', en: 'Jakarta' },
    whatsapp: '6281388822669',
    channelLabel: { id: 'WhatsApp 0813-8882-2669', en: 'WhatsApp 0813-8882-2669' },
  },
  {
    id: 'lbh-apik-jabar',
    name: { id: 'LBH APIK Jawa Barat', en: 'LBH APIK West Java' },
    region: { id: 'Depok & sekitarnya', en: 'Depok & surroundings' },
    whatsapp: '6281380304852',
    channelLabel: { id: 'WhatsApp 0813-8030-4852', en: 'WhatsApp 0813-8030-4852' },
  },
  {
    id: 'lbh-apik-semarang',
    name: { id: 'LBH APIK Semarang', en: 'LBH APIK Semarang' },
    region: { id: 'Jawa Tengah', en: 'Central Java' },
    whatsapp: '6282124117070',
    channelLabel: { id: 'WhatsApp 0821-2411-7070', en: 'WhatsApp 0821-2411-7070' },
  },
  {
    id: 'lbh-apik-yogyakarta',
    name: { id: 'LBH APIK Yogyakarta', en: 'LBH APIK Yogyakarta' },
    region: { id: 'Yogyakarta', en: 'Yogyakarta' },
    whatsapp: '6287739743440',
    channelLabel: { id: 'WhatsApp 0877-3974-3440', en: 'WhatsApp 0877-3974-3440' },
  },
  {
    id: 'lbh-apik-batu',
    name: { id: 'LBH APIK Kota Batu', en: 'LBH APIK Kota Batu' },
    region: { id: 'Jawa Timur', en: 'East Java' },
    whatsapp: '6281336554420',
    channelLabel: { id: 'WhatsApp 0813-3655-4420', en: 'WhatsApp 0813-3655-4420' },
  },
  {
    id: 'lbh-apik-medan',
    name: { id: 'LBH APIK Medan', en: 'LBH APIK Medan' },
    region: { id: 'Sumatera Utara', en: 'North Sumatra' },
    whatsapp: '6282115063359',
    channelLabel: { id: 'WhatsApp 0821-1506-3359', en: 'WhatsApp 0821-1506-3359' },
  },
  {
    id: 'lbh-apik-sumsel',
    name: { id: 'LBH APIK Sumatera Selatan', en: 'LBH APIK South Sumatra' },
    region: { id: 'Palembang', en: 'Palembang' },
    whatsapp: '6285366178051',
    channelLabel: { id: 'WhatsApp 0853-6617-8051', en: 'WhatsApp 0853-6617-8051' },
  },
  {
    id: 'lbh-apik-kaltim',
    name: { id: 'LBH APIK Kalimantan Timur', en: 'LBH APIK East Kalimantan' },
    region: { id: 'Samarinda', en: 'Samarinda' },
    whatsapp: '628125822715',
    channelLabel: { id: 'WhatsApp 0812-5822-715', en: 'WhatsApp 0812-5822-715' },
  },
  {
    id: 'lbh-apik-sulteng',
    name: { id: 'LBH APIK Sulawesi Tengah', en: 'LBH APIK Central Sulawesi' },
    region: { id: 'Palu', en: 'Palu' },
    whatsapp: '6282344493020',
    channelLabel: { id: 'WhatsApp 0823-4449-3020', en: 'WhatsApp 0823-4449-3020' },
  },
  {
    id: 'lbh-apik-makassar',
    name: { id: 'LBH APIK Makassar', en: 'LBH APIK Makassar' },
    region: { id: 'Sulawesi Selatan', en: 'South Sulawesi' },
    whatsapp: '628115863444',
    channelLabel: { id: 'WhatsApp 0811-5863-444', en: 'WhatsApp 0811-5863-444' },
  },
  {
    id: 'lbh-apik-bali',
    name: { id: 'LBH APIK Bali', en: 'LBH APIK Bali' },
    region: { id: 'Denpasar', en: 'Denpasar' },
    whatsapp: '6281999982064',
    channelLabel: { id: 'WhatsApp 0819-9998-2064', en: 'WhatsApp 0819-9998-2064' },
  },
  {
    id: 'lbh-apik-ntb',
    name: { id: 'LBH APIK NTB', en: 'LBH APIK NTB' },
    region: { id: 'Mataram', en: 'Mataram' },
    whatsapp: '628175768496',
    channelLabel: { id: 'WhatsApp 0817-5768-496', en: 'WhatsApp 0817-5768-496' },
  },
  {
    id: 'lbh-apik-ntt',
    name: { id: 'LBH APIK NTT', en: 'LBH APIK NTT' },
    region: { id: 'Kupang', en: 'Kupang' },
    whatsapp: '6281339438487',
    channelLabel: { id: 'WhatsApp 0813-3943-8487', en: 'WhatsApp 0813-3943-8487' },
  },
  {
    id: 'lbh-apik-jayapura',
    name: { id: 'LBH APIK Jayapura', en: 'LBH APIK Jayapura' },
    region: { id: 'Papua', en: 'Papua' },
    whatsapp: '6281294007696',
    channelLabel: { id: 'WhatsApp 0812-9400-7696', en: 'WhatsApp 0812-9400-7696' },
  },
];

export const THREE_PHASE_GUIDE: PhaseGuide[] = [
  {
    id: 'before',
    number: '01',
    title: {
      id: 'Sebelum Kejadian',
      en: 'Before an Incident',
    },
    subtitle: {
      id: 'Pencegahan & Kesiapsiagaan',
      en: 'Prevention & Preparedness',
    },
    summary: {
      id: 'Mengenali batas aman diri, tanda kekerasan seksual (fisik, nonfisik, hingga online), serta menyiapkan kontak perlindungan sejak dini.',
      en: 'Recognize personal boundaries, warning signs of sexual violence (physical, non-physical, and online), and prepare trusted safety contacts.',
    },
    points: [
      {
        id: 'b1',
        icon: 'alert',
        title: {
          id: 'Kenali Tanda Bahaya & Pelecehan',
          en: 'Recognize Harassment & Red Flags',
        },
        detail: {
          id: 'Waspadai gurauan atau tatapan bernuansa seksual, permintaan foto intim tanpa persetujuan, manipulasi kuasa dosen/atasan, serta pemaksaan relasi seksual.',
          en: 'Watch for sexualized remarks or stares, non-consensual requests for intimate photos, abuse of authority on campus or work, and sexual coercion.',
        },
      },
      {
        id: 'b2',
        icon: 'shield',
        title: {
          id: 'Lindungi Privasi Digital & Rencana Aman',
          en: 'Protect Digital Privacy & Safety Plan',
        },
        detail: {
          id: 'Aktifkan verifikasi dua langkah pada akun media sosial, hindari pertemuan privat di ruang tertutup jika merasa ragu, dan ketahui lokasi Satgas PPKS kampusmu.',
          en: 'Enable two-factor authentication on social accounts, avoid isolated private meetings when uncomfortable, and locate your campus Satgas PPKS.',
        },
      },
      {
        id: 'b3',
        icon: 'users',
        title: {
          id: 'Simpan Kontak Resmi & Sahabat Tepercaya',
          en: 'Save Official Hotlines & Trusted Allies',
        },
        detail: {
          id: 'Simpan SAPA 129 (08111-129-129), nomor LBH APIK daerah, atau teman dekat yang siap dihubungi dengan kode singkat bila situasimu mendadak tidak aman.',
          en: 'Save SAPA 129 (08111-129-129), regional LBH APIK contacts, or a trusted friend with a brief code word if a situation turns unsafe.',
        },
      },
    ],
  },
  {
    id: 'during',
    number: '02',
    title: {
      id: 'Saat Kejadian',
      en: 'During an Incident',
    },
    subtitle: {
      id: 'Langkah Darurat',
      en: 'Emergency Steps',
    },
    summary: {
      id: 'Keselamatan nyawa dan tubuhmu adalah prioritas utama. Jauhi pelaku, cari ruang ramai yang terang, dan hubungi bantuan dengan cara paling aman.',
      en: 'Your physical safety comes first. Move away from danger toward a bright, populated space and seek help quietly if needed.',
    },
    points: [
      {
        id: 'd1',
        icon: 'door',
        title: {
          id: 'Utamakan Keselamatan Fisik & Cari Jalan Keluar',
          en: 'Prioritize Physical Safety & Exit Routes',
        },
        detail: {
          id: 'Jika masih di lokasi kejadian, utamakan keselamatan fisik dan menjauh menuju pintu keluar atau area terbuka yang mudah dilihat orang lain.',
          en: 'Prioritize immediate physical safety and move toward unlocked exits or open areas visible to others.',
        },
      },
      {
        id: 'd2',
        icon: 'pin',
        title: {
          id: 'Pindah ke Tempat Aman Terdekat',
          en: 'Move to the Nearest Safe Space',
        },
        detail: {
          id: 'Segera menuju pos satpam kampus, rumah teman/tetangga tepercaya, klinik, minimarket 24 jam, atau ruang publik yang terang dan ramai.',
          en: 'Go immediately to campus security, a trusted friend’s home, clinic, 24-hour store, or a well-lit public area.',
        },
      },
      {
        id: 'd3',
        icon: 'message',
        title: {
          id: 'Hubungi Bantuan Tanpa Memicu Bahaya',
          en: 'Reach Help Safely Without Escalating Risk',
        },
        detail: {
          id: 'Jika belum bisa bersuara, senyapkan notifikasi ponsel dan kirim pesan WhatsApp ke SAPA 129 (08111-129-129), sahabat, atau lembaga resmi.',
          en: 'If speaking aloud is unsafe, mute notifications and send a silent WhatsApp message to SAPA 129 (08111-129-129), a friend, or an advocate.',
        },
      },
    ],
  },
  {
    id: 'after',
    number: '03',
    title: {
      id: 'Setelah Kejadian',
      en: 'After an Incident',
    },
    subtitle: {
      id: 'Pemulihan & Advokasi',
      en: 'Recovery & Advocacy',
    },
    summary: {
      id: 'Apa yang terjadi bukan salahmu. Kamu berhak atas pemeriksaan medis, pemulihan psikologis, ruang aman, dan perlindungan hukum UU TPKS.',
      en: 'What happened is never your fault. You have the right to medical care, trauma counseling, safe shelter, and legal protection under UU TPKS.',
    },
    points: [
      {
        id: 'a1',
        icon: 'camera',
        title: {
          id: 'Amankan Bukti & Catat Kronologi Singkat',
          en: 'Preserve Evidence & Note Chronology',
        },
        detail: {
          id: 'Simpan tangkapan layar chat/konten online, catat waktu/lokasi/saksi. Untuk kekerasan fisik, segera ke RS/puskesmas untuk visum sebelum membersihkan diri bila memungkinkan.',
          en: 'Save chat/online screenshots and note time, place, and witnesses. For physical violence, seek medical/visum care before washing up if possible.',
        },
      },
      {
        id: 'a2',
        icon: 'heart',
        title: {
          id: 'Akses Konseling & Ruang Aman',
          en: 'Seek Counseling & Safe Spaces',
        },
        detail: {
          id: 'Hubungi Yayasan PULIH, Rifka Annisa, atau UPTD PPA untuk memulihkan rasa aman dan menenangkan trauma tanpa penghakiman.',
          en: 'Connect with Yayasan PULIH, Rifka Annisa, or UPTD PPA to restore emotional safety and process trauma without judgment.',
        },
      },
      {
        id: 'a3',
        icon: 'scale',
        title: {
          id: 'Hubungi Pendamping Hukum Sebelum Melapor',
          en: 'Contact Legal Advocates Before Reporting',
        },
        detail: {
          id: 'Didampingi LBH APIK, UPTD PPA, atau Satgas PPKS kampus saat melapor membantu melindungi identitas dan memastikan hakmu sesuai UU TPKS terpenuhi.',
          en: 'Having LBH APIK, UPTD PPA, or campus Satgas PPKS beside you protects your identity and secures your rights under UU TPKS.',
        },
      },
    ],
  },
];

export const EDUCATION_ARTICLES: EducationArticle[] = [
  {
    id: 'sexual-violence-forms',
    category: { id: 'Pemahaman Kekerasan Seksual', en: 'Understanding Sexual Violence' },
    readTime: { id: '3 menit baca', en: '3 min read' },
    title: {
      id: 'Mengenal Bentuk Kekerasan Seksual: Fisik, Nonfisik, hingga Online',
      en: 'Forms of Sexual Violence: Physical, Non-Physical, and Online',
    },
    excerpt: {
      id: 'Kekerasan seksual bukan hanya serangan fisik—pelecehan verbal, tatapan merendahkan, dan penyebaran konten intim daring juga melanggar hukum.',
      en: 'Sexual violence goes beyond physical assault—non-physical harassment and online image-based abuse are recognized offenses under law.',
    },
    paragraphs: {
      id: [
        'Berdasarkan UU Tindak Pidana Kekerasan Seksual (UU TPKS No. 12 Tahun 2022), kekerasan seksual mencakup pelecehan seksual nonfisik (ucapan, isyarat, atau sentuhan tanpa persetujuan yang merendahkan martabat), pelecehan fisik, pemaksaan kontrasepsi atau hubungan seksual, hingga eksploitasi seksual.',
        'Di kalangan pelajar dan mahasiswa, Kekerasan Seksual Berbasis Elektronik (KSBE/KBGO) seperti ancaman penyebaran foto/video pribadi (sextortion), perekaman diam-diam, dan penguntitan digital sering membuat korban takut bersuara karena malu atau diancam.',
        'Ingat: persetujuan (consent) tidak dapat diperoleh melalui paksaan, ancaman nilai akademik, relasi kuasa, atau saat seseorang tidak berdaya. Kesalahan selalu berada pada pelaku, bukan penyintas.',
      ],
      en: [
        'Under Indonesia’s Sexual Violence Crimes Law (UU TPKS No. 12 of 2022), sexual violence includes non-physical harassment (unwanted sexualized remarks, gestures, or acts demeaning dignity), physical sexual assault, sexual exploitation, and forced sexual acts.',
        'Among university students and young people, Electronic-Based Sexual Violence (KSBE/OGBV)—such as non-consensual sharing or threats to leak intimate images (sextortion), covert recording, and digital stalking—often silences survivors through fear and intimidation.',
        'Remember: genuine consent cannot exist under coercion, academic grade threats, abuse of authority, or incapacity. Responsibility always rests with the perpetrator, never the survivor.',
      ],
    },
    takeaway: {
      id: 'Pelecehan fisik, nonfisik, dan kekerasan seksual berbasis elektronik semuanya diakui dan dilindungi penanganannya oleh UU TPKS.',
      en: 'Physical, non-physical, and online sexual violence are all legally recognized and protected under UU TPKS.',
    },
  },
  {
    id: 'campus-satgas-ppks',
    category: { id: 'Hak Mahasiswa & Kampus', en: 'Student & Campus Rights' },
    readTime: { id: '4 menit baca', en: '4 min read' },
    title: {
      id: 'Hak Mahasiswa Melapor Melalui Satgas PPKS & Perlindungan Akademik',
      en: 'Student Rights to Report via Campus Satgas PPKS & Academic Protection',
    },
    excerpt: {
      id: 'Mahasiswa berhak atas ruang pelaporan rahasia di kampus, penguatan psikologis, serta perlindungan dari ancaman nilai atau DO.',
      en: 'Students have the right to confidential campus reporting, psychological care, and protection from academic retaliation.',
    },
    paragraphs: {
      id: [
        'Jika kamu mahasiswa dan mengalami pelecehan atau kekerasan seksual oleh dosen, tenaga kependidikan, atau sesama mahasiswa, kamu berhak melapor melalui Satuan Tugas Pencegahan dan Penanganan Kekerasan Seksual (Satgas PPKS) di perguruan tinggi.',
        'Satgas PPKS wajib menjaga kerahasiaan identitas pelapor, menyediakan layanan penguatan psikologis, serta memberikan perlindungan sementara agar proses kuliah, bimbingan skripsi, maupun beasiswamu tidak terganggu atau terancam.',
        'Selain melapor di kampus, kamu tetap berhak berkonsultasi secara rahasia ke LBH APIK daerah, Rifka Annisa, Yayasan PULIH, atau SAPA 129 apabila menginginkan pendampingan eksternal independen.',
      ],
      en: [
        'If you are a university student experiencing sexual harassment or assault by faculty, staff, or peers, you have the right to report confidentially through your campus Task Force for Sexual Violence Prevention and Handling (Satgas PPKS).',
        'Satgas PPKS is mandated to protect your identity, facilitate psychological support, and arrange temporary safeguards so your classes, thesis supervision, and scholarships remain protected from retaliation.',
        'Alongside campus channels, you also have every right to seek independent external support from regional LBH APIK clinics, Rifka Annisa, Yayasan PULIH, or SAPA 129.',
      ],
    },
    takeaway: {
      id: 'Kamu berhak mendapatkan pendidikan yang aman tanpa takut kehilangan nilai, skripsi, atau status akademik saat melapor.',
      en: 'You deserve a safe education without fearing academic retaliation when speaking up.',
    },
  },
  {
    id: 'digital-safety',
    category: { id: 'Keamanan Digital', en: 'Digital Safety' },
    readTime: { id: '4 menit baca', en: '4 min read' },
    title: {
      id: 'Mengamankan Bukti Kekerasan Seksual Online & Privasi Perangkat',
      en: 'Securing Online Sexual Violence Evidence & Device Privacy',
    },
    excerpt: {
      id: 'Cara aman mendokumentasikan bukti KBGO (tangkapan layar, tautan URL) sambil menjaga privasi layar dengan Mode Resep.',
      en: 'How to safely preserve online sexual violence evidence (screenshots, URLs) while protecting your screen with Recipe Mode.',
    },
    paragraphs: {
      id: [
        'Pada kasus kekerasan seksual berbasis elektronik (KBGO), jangan langsung menghapus pesan ancaman atau akun pelaku sebelum mendokumentasikannya. Ambil tangkapan layar yang memperlihatkan nama akun, tautan URL, serta tanggal dan jam kejadian.',
        'Simpan salinan bukti di folder cloud pribadi atau titipkan pada pendamping tepercaya, lalu catat kronologi singkat secara runtut agar memudahkan pendamping hukum dan pengajuan penghapusan konten bermuatan seksual sesuai Pasal 68 UU TPKS.',
        'Saat menelusuri bantuan dari perangkat bersama, gunakan mode penyamaran browser, bersihkan riwayat setelah selesai, dan tekan tombol Esc dua kali di Nirmala kapan saja untuk langsung menyamarkan layar ke Mode Resep.',
      ],
      en: [
        'In online sexual violence cases, avoid deleting threatening chats before documenting them. Capture screenshots clearly showing usernames, profile URLs, timestamps, and dates.',
        'Back up copies in a private cloud folder or with a trusted advocate, and write a brief chronology so legal advocates can pursue content takedown under Article 68 of UU TPKS.',
        'When browsing on shared devices, use private browsing windows, clear history afterward, and press Esc twice on Nirmala anytime to switch instantly to Recipe Mode.',
      ],
    },
    takeaway: {
      id: 'Bukti tangkapan layar beserta URL dan waktu kejadian adalah kunci kuat untuk penanganan dan penghapusan konten KBGO.',
      en: 'Screenshots showing usernames, URLs, and timestamps are vital for legal handling and content removal.',
    },
  },
];

export const LEGAL_AND_COUNSELING_CONTENT = {
  id: {
    legalSectionHeading: 'Panduan Bantuan Hukum & Hak Korban Kekerasan Seksual',
    legalSectionIntro:
      'Mencari bantuan hukum bukan sekadar soal nomor telepon—tetapi memastikan keselamatan, martabat, dan pemulihanmu dilindungi oleh hukum negara.',
    readLegalBtn: 'Bacakan Hak Hukum',
    whyLegalTitle: 'Mengapa Bantuan Hukum Penting?',
    whyLegalPoints: [
      'Melindungi korban dari intimidasi pelaku maupun upaya pembalikan status hukum terhadap pelapor.',
      'Memastikan hak pemulihan medis, psikologis, hingga restitusi (ganti rugi) benar-benar terpenuhi.',
      'Mencegah pelaku mengulangi perbuatannya terhadap korban lain di lingkungan kampus, kerja, maupun masyarakat.',
    ],
    legalBasesTitle: 'Dasar Hukum Khusus Kekerasan Seksual',
    legalBases: [
      {
        id: 'uu-tpks-12-2022',
        regulation: 'Undang-Undang Nomor 12 Tahun 2022',
        about: 'tentang Tindak Pidana Kekerasan Seksual (UU TPKS)',
        summary:
          'Dasar hukum utama mengenai jenis tindak pidana kekerasan seksual (fisik, nonfisik, hingga berbasis elektronik), hak korban atas penanganan, pelindungan, dan pemulihan, serta restitusi.',
      },
      {
        id: 'permendikbudristek-55-2024',
        regulation: 'Permendikbudristek Nomor 55 Tahun 2024',
        about:
          'tentang Pencegahan dan Penanganan Kekerasan di Lingkungan Perguruan Tinggi (PPKPT)',
        summary:
          'Dasar hukum pencegahan, pelaporan, dan perlindungan khusus bagi mahasiswa dan sivitas akademika di kampus.',
      },
      {
        id: 'uu-lpsk-31-2014',
        regulation: 'Undang-Undang Nomor 31 Tahun 2014',
        about:
          'tentang Perubahan atas Undang-Undang Nomor 13 Tahun 2006 tentang Perlindungan Saksi dan Korban',
        summary:
          'Dasar hukum perlindungan keamanan fisik, kerahasiaan identitas, serta bantuan medis dan psikologis bagi korban/saksi kekerasan seksual.',
      },
    ],
    rightsTitle: 'Hak-Hak Korban Menurut Hukum (UU TPKS No. 12 Tahun 2022)',
    rightsGroups: [
      {
        id: 'pasal-68',
        label: 'Hak atas Penanganan (Pasal 68)',
        items: [
          'Informasi yang jelas mengenai seluruh proses penanganan perkara.',
          'Memperoleh dokumen hasil penanganan dan pemeriksaan.',
          'Layanan pendampingan hukum dan penguatan psikologis.',
          'Pemeriksaan kesehatan serta layanan medis yang aman.',
          'Fasilitas khusus yang layak sesuai kebutuhan penyandang disabilitas.',
          'Penghapusan konten bermuatan seksual pada kasus kekerasan seksual berbasis elektronik.',
        ],
      },
      {
        id: 'pasal-69',
        label: 'Hak atas Pelindungan (Pasal 69)',
        items: [
          'Kerahasiaan penuh atas identitas korban dan saksi.',
          'Perlindungan dari ancaman atau intimidasi pelaku maupun pihak terkait.',
          'Perlindungan dari sikap serta pertanyaan aparat yang merendahkan atau menyalahkan korban.',
          'Perlindungan agar tidak kehilangan hak pendidikan maupun pekerjaan.',
          'Perlindungan dari tuntutan balik pidana maupun gugatan perdata atas laporan yang diajukan.',
        ],
      },
      {
        id: 'recovery-campus',
        label: 'Hak Pemulihan & Perlindungan Khusus Mahasiswa',
        items: [
          'Hak atas Pemulihan: rehabilitasi medis, rehabilitasi mental dan sosial, tempat tinggal sementara yang aman, serta restitusi/ganti rugi.',
          'Khusus Mahasiswa: hak melapor secara rahasia melalui Satgas PPKS di kampus untuk memperoleh ruang laporan aman, penguatan psikologis, serta perlindungan sementara atas studi.',
        ],
      },
    ],
    legalStepsTitle: '5 Langkah Hukum Jika Mengalami Pelecehan atau Kekerasan Seksual',
    legalSteps: [
      {
        num: '01',
        title: 'Utamakan Keselamatan Diri',
        desc: 'Segera menjauh dari pelaku dan pindah ke tempat yang aman, terang, serta mudah menjangkau orang tepercaya.',
      },
      {
        num: '02',
        title: 'Amankan Bukti Seawal Mungkin',
        desc: 'Simpan tangkapan layar chat/konten, foto, waktu/lokasi kejadian, dan daftar saksi. Untuk kekerasan fisik, segera lakukan visum/pemeriksaan medis di RS atau puskesmas sebelum membersihkan diri jika memungkinkan.',
      },
      {
        num: '03',
        title: 'Tulis Kronologi Singkat',
        desc: 'Catat urutan kejadian secara ringkas (siapa, kapan, di mana, apa yang terjadi) agar fakta tetap runtut dan tidak terlupakan.',
      },
      {
        num: '04',
        title: 'Hubungi Pendamping Hukum Terlebih Dahulu',
        desc: 'Kontak LBH APIK, UPTD PPA, atau Satgas PPKS kampus sebelum melapor ke kepolisian agar kamu tidak menghadapi proses hukum sendirian.',
      },
      {
        num: '05',
        title: 'Gunakan Hak Kerahasiaan & Pendampingan',
        desc: 'Tegaskan hakmu atas kerahasiaan identitas dan kehadiran pendamping tepercaya sepanjang seluruh proses pemeriksaan.',
      },
    ],
    filterLegalCta: 'Lihat Lembaga Bantuan Hukum Resmi',
    counselingSectionHeading: 'Mengapa Konseling & Ruang Aman Sama Pentingnya?',
    readCounselingBtn: 'Bacakan Konseling & Ruang Aman',
    whyCounselingTitle: 'Mengapa Konseling Penting?',
    whyCounselingDesc:
      'Kekerasan seksual sering meninggalkan luka psikologis berupa rasa bersalah yang tidak seharusnya, kecemasan mendalam, mimpi buruk, atau trauma. Konseling bersama tenaga profesional membantu memvalidasi bahwa kejadian tersebut bukan salahmu, memulihkan rasa aman, serta mengembalikan kendali atas dirimu tanpa penghakiman.',
    whySafeSpaceTitle: 'Mengapa Ruang Aman Penting?',
    whySafeSpaceDesc:
      'Ruang aman—baik berupa ruang aman digital yang menjaga privasi layar dan bebas pelacakan maupun rumah aman (safe house) fisik sementara—memberi tempat berlindung dari tekanan atau ancaman sehingga penyintas memiliki waktu bernapas sebelum mengambil keputusan berikutnya.',
    filterCounselingCta: 'Cari Layanan Konseling',
    filterShelterCta: 'Cari Rumah Aman',
  },
  en: {
    legalSectionHeading: 'Legal Aid Guide & Survivor Rights Under Law',
    legalSectionIntro:
      'Legal support is far more than a phone number—it protects your safety, dignity, and full recovery under Indonesian law.',
    readLegalBtn: 'Read Legal Rights Aloud',
    whyLegalTitle: 'Why Does Legal Aid Matter?',
    whyLegalPoints: [
      'Protects survivors from perpetrator intimidation or retaliatory counter-accusations.',
      'Ensures medical recovery, psychological rehabilitation, and financial restitution rights are fulfilled.',
      'Helps prevent perpetrators from harming others on campus, at work, or in the community.',
    ],
    legalBasesTitle: 'Specific Legal Foundations Against Sexual Violence',
    legalBases: [
      {
        id: 'uu-tpks-12-2022',
        regulation: 'Law Number 12 of 2022',
        about: 'on Sexual Violence Crimes (UU TPKS)',
        summary:
          'Primary statutory framework defining types of sexual violence crimes (physical, non-physical, and electronic-based), survivor rights to handling, protection, and recovery, as well as restitution.',
      },
      {
        id: 'permendikbudristek-55-2024',
        regulation: 'Ministerial Regulation (Permendikbudristek) Number 55 of 2024',
        about:
          'on Prevention and Handling of Violence in Higher Education Environments (PPKPT)',
        summary:
          'Legal basis for prevention, confidential reporting, and special safeguards for university students and academic communities on campus.',
      },
      {
        id: 'uu-lpsk-31-2014',
        regulation: 'Law Number 31 of 2014',
        about:
          'amending Law Number 13 of 2006 on Witness and Victim Protection',
        summary:
          'Legal basis for physical security protection, identity confidentiality, and medical and psychological assistance for sexual violence survivors and witnesses.',
      },
    ],
    rightsTitle: 'Survivor Rights Under Indonesian Law (UU TPKS No. 12 of 2022)',
    rightsGroups: [
      {
        id: 'pasal-68',
        label: 'Right to Case Handling (Article 68)',
        items: [
          'Clear information on every stage of the legal handling process.',
          'Access to official handling and examination documents.',
          'Legal accompaniment and psychological strengthening services.',
          'Safe medical examinations and healthcare services.',
          'Reasonable accommodations tailored for survivors with disabilities.',
          'Takedown and removal of sexual content in online sexual violence cases.',
        ],
      },
      {
        id: 'pasal-69',
        label: 'Right to Protection (Article 69)',
        items: [
          'Strict confidentiality of survivor and witness identities.',
          'Protection from threats or intimidation by perpetrators or third parties.',
          'Protection from demeaning or victim-blaming treatment by authorities.',
          'Protection against losing educational enrollment or employment.',
          'Immunity from retaliatory criminal or civil lawsuits over a good-faith report.',
        ],
      },
      {
        id: 'recovery-campus',
        label: 'Right to Recovery & Campus Student Safeguards',
        items: [
          'Right to Recovery: medical, mental, and social rehabilitation, safe temporary shelter, and restitution.',
          'For University Students: right to report confidentially via campus Satgas PPKS for safe reporting rooms, psychological support, and temporary academic protection.',
        ],
      },
    ],
    legalStepsTitle: '5 Legal Steps After Sexual Harassment or Sexual Violence',
    legalSteps: [
      {
        num: '01',
        title: 'Prioritize Your Safety',
        desc: 'Distance yourself immediately from the perpetrator and move to a safe, well-lit space near trusted people.',
      },
      {
        num: '02',
        title: 'Preserve Evidence Early',
        desc: 'Save screenshots of chats/content, photos, dates/locations, and witnesses. For physical assault, seek a medical/visum exam at a hospital or clinic before washing up if possible.',
      },
      {
        num: '03',
        title: 'Write a Brief Chronology',
        desc: 'Record key facts in order (who, when, where, what occurred) so details remain clear and consistent.',
      },
      {
        num: '04',
        title: 'Contact Legal Advocates First',
        desc: 'Reach out to LBH APIK, UPTD PPA, or campus Satgas PPKS before reporting to the police so you never face the process alone.',
      },
      {
        num: '05',
        title: 'Exercise Confidentiality & Accompaniment Rights',
        desc: 'Assert your legal rights to identity confidentiality and having an advocate present during questioning.',
      },
    ],
    filterLegalCta: 'Browse Official Legal Aid Clinics',
    counselingSectionHeading: 'Why Counseling & Safe Spaces Matter Just as Much',
    readCounselingBtn: 'Read Counseling & Safe Spaces Aloud',
    whyCounselingTitle: 'Why Is Counseling Important?',
    whyCounselingDesc:
      'Sexual violence deeply impacts mental and emotional wellbeing—causing undeserved guilt, anxiety, hypervigilance, or trauma. Professional counseling validates that what happened was never your fault, restores emotional safety, and helps you regain control over your life without judgment.',
    whySafeSpaceTitle: 'Why Is a Safe Space Important?',
    whySafeSpaceDesc:
      'A safe space—whether a privacy-preserving, zero-tracking digital sanctuary or a protected physical safe house—gives survivors refuge from pressure and threats, creating breathing room before deciding any next steps.',
    filterCounselingCta: 'Find Counseling Services',
    filterShelterCta: 'Find Safe Houses',
  },
} as const;

export const ABOUT_CONTENT = {
  id: {
    title: 'Tentang Kami',
    subtitle: 'Profil proyek Nirmala, identitas tim penyusun, serta teknologi AI yang digunakan',
    backBtn: 'Kembali ke Beranda',
    readAboutBtn: 'Bacakan Halaman Tentang Kami',
    profileTitle: 'Profil Singkat Nirmala',
    profileParagraphs: [
      'Nirmala hadir sebagai ruang informasi dan perlindungan digital untuk menjawab permasalahan hukum kekerasan seksual—baik kekerasan seksual fisik, nonfisik, maupun kekerasan seksual berbasis elektronik (KSBE/KBGO)—yang masih sering membuat penyintas ragu melapor akibat rasa takut, intimidasi, stigma, atau kurangnya pemahaman atas hak hukumnya.',
      'Platform ini ditujukan bagi masyarakat umum, khususnya mahasiswa dan kelompok rentan, agar dapat mengakses panduan keamanan diri, dasar hukum UU TPKS dan PPKPT kampus, dukungan konseling, layanan kesehatan/visum, serta rujukan langsung ke lembaga resmi tanpa pelacakan atau penyimpanan data.',
    ],
    identityLabel: 'Identitas Kelompok',
    teamNameLabel: 'Nama Kelompok',
    teamName: 'Kelompok Nirmala',
    membersTitle: 'Daftar Anggota Kelompok',
    members: [
      { num: '01', name: 'Jessika Novita', npm: '250515786' },
      { num: '02', name: 'Maria Oktaviani Bethinia Dika', npm: '250515813' },
      { num: '03', name: 'Amelia Putri Nurjenna', npm: '250515814' },
      { num: '04', name: 'Natalia Emmanuela Yanida', npm: '250515822' },
    ],
    toolsTitle: 'Alat Kecerdasan Buatan (AI) & Teknologi yang Digunakan',
    tools: [
      {
        id: 'gemini',
        name: 'Gemini (AI Assistant)',
        role: 'Perancangan Konsep, Materi Hukum, & Aset Visual',
        desc: 'Digunakan untuk merancang konsep aplikasi, menyusun struktur materi dan dasar hukum kekerasan seksual, membuat logo/aset visual Nirmala, serta menyusun prompt pengembangan.',
      },
      {
        id: 'ai-studio',
        name: 'Google AI Studio (Build Mode)',
        role: 'Pengembangan Antarmuka Interaktif Berbasis AI',
        desc: 'Digunakan untuk membangun dan menghasilkan kode antarmuka website Nirmala secara interaktif berbasis AI.',
      },
      {
        id: 'github-vercel',
        name: 'GitHub & Vercel (Platform Pengembangan & Hosting)',
        role: 'Repositori Kode Sumber & Publikasi Daring',
        desc: 'Digunakan untuk menyimpan repositori kode sumber (GitHub) dan mempublikasikan website Nirmala agar dapat diakses secara online oleh publik (Vercel).',
      },
    ],
  },
  en: {
    title: 'About Us',
    subtitle: 'Nirmala project profile, team identity, and AI & web technologies used',
    backBtn: 'Back to Home',
    readAboutBtn: 'Read About Us Aloud',
    profileTitle: 'Brief Profile of Nirmala',
    profileParagraphs: [
      'Nirmala serves as a digital information and protection sanctuary addressing legal challenges surrounding sexual violence—including physical, non-physical, and electronic-based sexual violence (KSBE/OGBV)—where survivors frequently hesitate to report due to fear, intimidation, stigma, or limited awareness of their legal rights.',
      'Designed for the general public, especially university students and vulnerable groups, Nirmala provides immediate access to personal safety guidance, UU TPKS and campus PPKPT legal foundations, counseling resources, medical/visum steps, and direct referrals to official authorities without any tracking or data storage.',
    ],
    identityLabel: 'Team Identity',
    teamNameLabel: 'Group Name',
    teamName: 'Kelompok Nirmala',
    membersTitle: 'Team Members',
    members: [
      { num: '01', name: 'Jessika Novita', npm: '250515786' },
      { num: '02', name: 'Maria Oktaviani Bethinia Dika', npm: '250515813' },
      { num: '03', name: 'Amelia Putri Nurjenna', npm: '250515814' },
      { num: '04', name: 'Natalia Emmanuela Yanida', npm: '250515822' },
    ],
    toolsTitle: 'Artificial Intelligence (AI) Tools & Technologies Used',
    tools: [
      {
        id: 'gemini',
        name: 'Gemini (AI Assistant)',
        role: 'Concept Design, Legal Content Structure, & Visual Assets',
        desc: 'Used to design the application concept, structure sexual violence educational materials and legal foundations, generate the Nirmala logo/visual assets, and craft development prompts.',
      },
      {
        id: 'ai-studio',
        name: 'Google AI Studio (Build Mode)',
        role: 'AI-Assisted Interactive UI Engineering',
        desc: 'Used to build and generate the interactive frontend codebase for the Nirmala website using AI-assisted development.',
      },
      {
        id: 'github-vercel',
        name: 'GitHub & Vercel (Development & Hosting Platforms)',
        role: 'Source Code Repository & Public Web Hosting',
        desc: 'Used to store and version the source code repository (GitHub) and deploy the Nirmala website so it can be accessed publicly online (Vercel).',
      },
    ],
  },
} as const;

export interface ServiceCardItem {
  id: ServiceId;
  group: 'core' | 'urgent';
  title: LocalizedText;
  shortDesc: LocalizedText;
}

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: 'safe-space',
    group: 'core',
    title: { id: 'Ruang Aman', en: 'Safe Space' },
    shortDesc: {
      id: 'Perlindungan privasi & panduan keamanan diri',
      en: 'Privacy protection & personal safety guide',
    },
  },
  {
    id: 'legal-aid',
    group: 'core',
    title: { id: 'Konsultasi Hukum', en: 'Legal Consultation' },
    shortDesc: {
      id: 'Hak korban menurut UU TPKS & langkah hukum',
      en: 'Survivor rights under UU TPKS & legal steps',
    },
  },
  {
    id: 'counseling',
    group: 'core',
    title: { id: 'Konseling', en: 'Counseling' },
    shortDesc: {
      id: 'Dukungan mental, emosional, & pendampingan',
      en: 'Mental, emotional care, & trauma support',
    },
  },
  {
    id: 'reporting',
    group: 'core',
    title: { id: 'Pelaporan', en: 'Reporting' },
    shortDesc: {
      id: 'Panduan melapor & formulir kronologi langsung ke lembaga resmi',
      en: 'Reporting guide & chronology form to official authorities',
    },
  },
  {
    id: 'safe-house',
    group: 'urgent',
    title: { id: 'Rumah Aman (Safe House)', en: 'Safe House' },
    shortDesc: {
      id: 'Perlindungan tempat tinggal sementara yang dirahasiakan',
      en: 'Confidential protected temporary shelter',
    },
  },
  {
    id: 'health-visum',
    group: 'urgent',
    title: { id: 'Kesehatan & Visum', en: 'Healthcare & Visum' },
    shortDesc: {
      id: 'Pemeriksaan medis, pencegahan dampak kesehatan, & panduan visum',
      en: 'Medical care, health protection, & forensic visum guide',
    },
  },
];

export const SERVICE_DETAILS = {
  id: {
    'safe-space': {
      title: 'Ruang Aman',
      subtitle: 'Perlindungan privasi digital & panduan keamanan diri',
      partATitle: 'Pengertian & Mengapa Ruang Aman Penting',
      partADesc:
        'Ruang Aman adalah perlindungan menyeluruh—baik secara digital di layar perangkatmu maupun langkah menjaga keselamatan fisik—agar penyintas kekerasan seksual memiliki ruang bernapas yang tenang, bebas dari intimidasi, dan tanpa jejak riwayat.',
      partAPoints: [
        'Melindungi privasi saat mencari informasi bantuan di perangkat pribadi maupun bersama.',
        'Memberikan langkah konkret menghadapi ancaman sebelum, saat, dan sesudah kejadian.',
        'Menenangkan rasa panik dan memastikan kamu selalu memegang kendali atas keamananmu.',
      ],
      partBTitle: 'Panduan Lengkap Keamanan Diri & Privasi Layar',
      disguiseTitle: 'Cara Menggunakan Mode Resep & Keluar Cepat',
      disguiseSteps: [
        {
          title: 'Mode Resep (Penyamaran Instan)',
          desc: 'Klik tombol "Mode Resep" di bagian atas layar atau tekan tombol Esc dua kali kapan saja untuk langsung menyulap tampilan halaman dan tab browser menjadi blog resep masakan rumahan.',
        },
        {
          title: 'Keluar Cepat (Quick Exit)',
          desc: 'Jika situasi mendadak tidak aman, tekan tombol merah "Keluar Cepat" untuk langsung meninggalkan website ini menuju halaman pencarian Google tanpa menyimpan riwayat form.',
        },
      ],
      tryRecipeBtn: 'Coba Aktifkan Mode Resep Sekarang',
      partCTitle: 'Kontak Rujukan Nasional & Daerah',
      partCDesc:
        'Jika kamu membutuhkan rujukan cepat yang aman diakses lewat pesan teks maupun telepon 24 jam, hubungi layanan resmi berikut:',
    },
    'legal-aid': {
      title: 'Konsultasi Hukum',
      subtitle: 'Hak korban menurut UU TPKS No. 12 Tahun 2022 & langkah hukum',
      partATitle: 'Pengertian & Mengapa Bantuan Hukum Penting',
      partADesc:
        'Konsultasi Hukum menghubungkan penyintas dengan advokat dan pendamping berperspektif korban sehingga proses hukum—baik lewat kepolisian, lembaga hukum, maupun Satgas PPKS kampus—tidak harus dihadapi sendirian.',
      partAPoints: [
        'Melindungi korban dari intimidasi pelaku maupun upaya pembalikan status hukum terhadap pelapor.',
        'Memastikan hak pemulihan medis, psikologis, hingga restitusi (ganti rugi) benar-benar terpenuhi.',
        'Mencegah pelaku mengulangi perbuatannya terhadap korban lain di lingkungan kampus, kerja, maupun masyarakat.',
      ],
      partBTitle: 'Hak Korban (UU TPKS No. 12 Tahun 2022) & 5 Langkah Hukum',
      partCTitle: 'Daftar Lembaga Bantuan Hukum Resmi (LBH APIK & Komnas Perempuan)',
      partCDesc:
        'Pilih kota atau wilayah terdekat di bawah ini untuk terhubung langsung dengan jaringan LBH APIK dan Komnas Perempuan.',
    },
    counseling: {
      title: 'Konseling',
      subtitle: 'Dukungan mental, emosional, & pemulihan trauma tanpa penghakiman',
      partATitle: 'Pengertian & Mengapa Konseling Penting',
      partADesc:
        'Konseling adalah pendampingan bersama psikolog atau konselor terlatih yang memahami trauma kekerasan seksual. Tujuannya bukan menghakimi, melainkan memvalidasi bahwa kejadian tersebut bukan salahmu dan memulihkan rasa aman.',
      partAPoints: [
        'Membantu meredakan rasa bersalah yang tidak seharusnya, cemas berlebihan, dan mimpi buruk.',
        'Memberi ruang aman untuk bercerita sesuai kesiapanmu tanpa paksaan untuk langsung melapor.',
        'Mendampingi pemulihan mental mahasiswa dan masyarakat agar bisa kembali beraktivitas dengan aman.',
      ],
      partBTitle: 'Memahami Dampak Trauma & Alur Sesi Konseling Pertama',
      impactsTitle: 'Dampak Mental & Emosional yang Wajar Dirasakan Penyintas',
      impacts: [
        'Merasa sangat kaget, mati rasa emosional, atau sulit mempercayai apa yang baru saja terjadi.',
        'Muncul rasa bersalah atau malu yang tidak seharusnya—ingat, kesalahan selalu ada pada pelaku.',
        'Sulit tidur, mimpi buruk, jantung berdebar tiba-tiba, atau teringat ulang pada kejadian (flashback).',
        'Takut bertemu orang, sulit berkonsentrasi kuliah/bekerja, atau menarik diri dari lingkungan.',
      ],
      signsTitle: 'Tanda Kamu Perlu Segera Mengakses Konseling',
      signs: [
        'Pikiran terus-menerus dihantui rasa takut, panik, atau cemas yang mengganggu aktivitas harian.',
        'Merasa sendirian dan tidak punya orang tepercaya untuk diajak bercerita secara rahasia.',
        'Muncul dorongan menyakiti diri sendiri atau merasa putus asa—segera hubungi konselor profesional.',
      ],
      firstSessionTitle: 'Apa yang Terjadi Saat Sesi Konseling Pertama?',
      firstSessionSteps: [
        {
          num: '01',
          title: 'Penerimaan Hangat & Menjamin Kerahasiaan',
          desc: 'Konselor memperkenalkan diri, memastikan privasimu, dan tidak menyalahkan atau menghakimi ceritamu.',
        },
        {
          num: '02',
          title: 'Bercerita Sesuai Batas Nyamanmu',
          desc: 'Kamu tidak dipaksa menceritakan detail yang belum siap diucapkan; kamu bebas mengatur ritme percakapan.',
        },
        {
          num: '03',
          title: 'Validasi Emosi & Teknik Penenangan',
          desc: 'Konselor membantu menstabilkan rasa panik atau cemas melalui teknik pernapasan dan penguatan emosional.',
        },
        {
          num: '04',
          title: 'Menyusun Rencana Dukungan Lanjutan',
          desc: 'Bersama-sama menentukan langkah berikutnya, baik sesi lanjutan, rujukan medis, maupun pendampingan hukum.',
        },
      ],
      partCTitle: 'Layanan Konseling Resmi (Yayasan PULIH, Rifka Annisa, WCC, & UPTD PPA)',
      partCDesc:
        'Layanan di bawah ini menyediakan konseling daring (Chat Only / online) maupun tatap muka sesuai wilayahmu.',
    },
    reporting: {
      title: 'Pelaporan',
      subtitle: 'Panduan melapor & formulir kronologi langsung ke lembaga resmi',
      partATitle: 'Pengertian & Mengapa Pelaporan Aman Penting',
      partADesc:
        'Pelaporan adalah langkah meneruskan kronologi kejadian kepada lembaga berwenang agar penyintas mendapatkan perlindungan hukum, penghentian ancaman, serta pendampingan resmi tanpa identitasnya disebarkan.',
      partAPoints: [
        'Bisa dilakukan langsung oleh penyintas maupun oleh saksi/teman yang mengetahui kejadian.',
        'Nirmala tidak menyimpan data apa pun; formulir langsung meneruskan teks ke WhatsApp, Email, atau portal resmi.',
        'Dapat diisi secara anonim menggunakan inisial sebelum kamu siap berbicara lebih lanjut.',
      ],
      partBTitle: 'Panduan Melapor, Daftar Bukti, & Formulir Kronologi Anonim',
      rolesGuideTitle: 'Panduan Melapor untuk Penyintas & Saksi',
      rolesGuide: [
        {
          title: 'Jika Kamu Mengalami Langsung (Penyintas)',
          desc: 'Kamu berhak melapor secara rahasia, meminta pendampingan hukum/psikologis, serta merahasiakan identitas aslimu saat konsultasi awal.',
        },
        {
          title: 'Jika Kamu Menyaksikan / Mengetahui (Saksi)',
          desc: 'Pastikan penyintas menyetujui langkah yang diambil, bantu kumpulkan bukti digital atau catatan waktu, dan rujuk penyintas ke lembaga resmi atau Satgas PPKS.',
        },
      ],
      evidenceTitle: 'Daftar Bukti yang Sebaiknya Disiapkan (Jika Ada)',
      evidenceList: [
        'Tangkapan layar percakapan (chat), ancaman, akun media sosial, dan tautan URL untuk kasus online/KBGO.',
        'Catatan urutan waktu kejadian (tanggal, jam perkiraan, lokasi/kampus, dan saksi yang melihat).',
        'Bukti fisik atau dokumen medis/visum apabila terjadi kekerasan seksual fisik.',
        'Rekaman suara/video atau pesan ancaman yang masih tersimpan di perangkat.',
      ],
      partCTitle: 'Kontak Layanan Pengaduan Resmi (SAPA 129, TePSA, & Rujukan Daerah)',
      partCDesc:
        'Selain melalui formulir di atas, kamu dapat langsung menghubungi nomor pengaduan resmi nasional maupun daerah berikut:',
    },
    'safe-house': {
      title: 'Rumah Aman (Safe House)',
      subtitle: 'Perlindungan tempat tinggal sementara yang dirahasiakan',
      partATitle: 'Pengertian & Mengapa Rumah Aman Penting',
      partADesc:
        'Rumah Aman (Safe House) adalah tempat tinggal sementara yang aman dan terjaga kerahasiaannya bagi penyintas kekerasan seksual yang menghadapi ancaman lanjutan dari pelaku, keluarga, atau lingkungan sekitar.',
      partAPoints: [
        'Lokasi Rumah Aman dirahasiakan sepenuhnya dari pelaku dan publik demi menjamin keselamatanmu.',
        'Memberi waktu istirahat dan pemulihan psikologis yang tenang sebelum mengambil keputusan hukum atau masa depan.',
        'Dilengkapi pendampingan kebutuhan dasar, layanan konseling, serta rujukan medis jika diperlukan.',
      ],
      partBTitle: 'Tahapan Mengakses Rumah Aman & Persiapan Darurat',
      secrecyNotice:
        'Kerahasiaan Lokasi Terjamin: Demi keamanan penghuni, alamat fisik Rumah Aman tidak pernah dipublikasikan secara terbuka dan hanya diberikan setelah proses asesmen oleh petugas resmi.',
      accessStepsTitle: '3 Tahapan Mengakses Rumah Aman',
      accessSteps: [
        {
          num: '01',
          title: 'Hubungi Layanan Rujukan Resmi',
          desc: 'Kontak SAPA 129 (WA 08111-129-129 / Telepon 129), TePSA 1500-771, Rifka Annisa, atau UPTD PPA provinsi/kabupaten terdekat.',
        },
        {
          num: '02',
          title: 'Asesmen Bahaya & Kebutuhan',
          desc: 'Petugas akan menanyakan situasi ancaman saat ini secara singkat dan rahasia untuk memastikan kebutuhan penempatan darurat.',
        },
        {
          num: '03',
          title: 'Penempatan Aman & Pendampingan',
          desc: 'Kamu akan diarahkan atau dijemput menuju lokasi aman sementara bersama pendampingan psikologis dan hukum berkelanjutan.',
        },
      ],
      packingTitle: 'Daftar Barang Penting Jika Memungkinkan Dibawa',
      packingSafetyNote:
        'Ingat: Keselamatan nyawamu adalah prioritas di atas segalanya. Jika situasi mendesak atau berbahaya, segera pergi menyelamatkan diri tanpa perlu menunda demi mengambil barang.',
      packingList: [
        'Dokumen identitas seadanya (KTP, Kartu Mahasiswa/KTM, KK, atau foto dokumen di ponsel).',
        'Ponsel, pengisi daya (charger), dan daftar nomor kontak orang tepercaya.',
        'Obat-obatan pribadi rutin atau catatan riwayat alergi/kesehatan.',
        'Pakaian ganti secukupnya dan uang tunai darurat bila mudah dijangkau.',
      ],
      partCTitle: 'Lembaga Rujukan Rumah Aman (SAPA 129, TePSA, Rifka Annisa, & UPTD PPA)',
      partCDesc:
        'Hubungi salah satu lembaga resmi berikut untuk mendapatkan asesmen dan rujukan Rumah Aman sesuai wilayahmu:',
    },
    'health-visum': {
      title: 'Kesehatan & Visum',
      subtitle: 'Pemeriksaan medis darurat, pencegahan dampak kesehatan, & panduan visum',
      partATitle: 'Pengertian & Mengapa Pemeriksaan Medis & Visum Penting',
      partADesc:
        'Layanan Kesehatan & Visum memastikan luka fisik dan risiko kesehatan akibat kekerasan seksual segera ditangani dokter, sekaligus mendokumentasikan Visum et Repertum sebagai alat bukti medis yang sah di mata hukum.',
      partAPoints: [
        'Menangani luka fisik segera dan mencegah risiko Infeksi Menular Seksual (IMS) maupun kehamilan tidak diinginkan.',
        'Pemberian profilaksis pasca-pajanan (PEP) lebih efektif bila diberikan sedini mungkin (idealnya dalam 72 jam).',
        'Visum et Repertum menjadi dokumen pembuktian hukum yang sangat penting jika kamu memutuskan melapor.',
      ],
      partBTitle: '4 Tahapan Pemeriksaan Kesehatan & Pengurusan Visum',
      stepsTitle: 'Langkah Tepat Menuju Layanan Medis & Visum',
      steps: [
        {
          num: '01',
          title: 'Hindari Membersihkan Diri Dulu & Simpan Pakaian',
          desc: 'Jika masih memungkinkan dan aman, tunda mandi, mencuci rambut, atau membuang pakaian yang dikenakan saat kejadian; simpan pakaian dalam kantong kertas bersih (bukan plastik) agar jejak bukti tetap terjaga.',
        },
        {
          num: '02',
          title: 'Segera ke IGD Rumah Sakit atau Puskesmas',
          desc: 'Utamakan penanganan medis darurat terlebih dahulu (atau hubungi 119 untuk ambulans). Sampaikan kepada tenaga medis bahwa kamu mengalami kekerasan seksual agar mendapat perawatan ramah korban.',
        },
        {
          num: '03',
          title: 'Urus Surat Pengantar Visum Melalui Kepolisian / Pendamping',
          desc: 'Agar dokter dapat menerbitkan Visum et Repertum resmi untuk proses hukum, mintalah surat pengantar visum ke kepolisian (110) dengan didampingi petugas UPTD PPA, LBH APIK, atau Satgas PPKS.',
        },
        {
          num: '04',
          title: 'Ikuti Jadwal Kontrol Medis & Pemulihan',
          desc: 'Pastikan kamu menyelesaikan pengobatan pencegahan infeksi, menerima salinan catatan medis, dan melanjutkan pemeriksaan kontrol fisik maupun dukungan psikologis.',
        },
      ],
      partCTitle: 'Kontak Darurat 110, 119, SAPA 129, & UPTD PPA Daerah',
      partCDesc:
        'Gunakan kontak darurat di bawah ini untuk pertolongan medis, pengantar visum kepolisian, maupun pendampingan UPTD PPA di daerahmu:',
    },
  },
  en: {
    'safe-space': {
      title: 'Safe Space',
      subtitle: 'Digital privacy protection & personal safety guidance',
      partATitle: 'What It Is & Why a Safe Space Matters',
      partADesc:
        'A Safe Space protects both your digital privacy on screen and your physical safety—giving sexual violence survivors calm breathing room free from intimidation and zero tracking history.',
      partAPoints: [
        'Protects your screen privacy when seeking help on personal or shared devices.',
        'Provides clear action steps before, during, and after a dangerous incident.',
        'Helps restore calm and keeps you in full control of your own pace and safety.',
      ],
      partBTitle: 'Complete Personal Safety & Screen Privacy Guide',
      disguiseTitle: 'How to Use Recipe Mode & Quick Exit',
      disguiseSteps: [
        {
          title: 'Recipe Mode (Instant Screen Disguise)',
          desc: 'Click the "Recipe Mode" button at the top or press the Esc key twice anytime to instantly disguise the page and browser tab title as a home cooking blog.',
        },
        {
          title: 'Quick Exit',
          desc: 'If someone approaches unexpectedly, press the red "Quick Exit" button to leave immediately to Google with zero saved form data.',
        },
      ],
      tryRecipeBtn: 'Try Recipe Mode Now',
      partCTitle: 'National & Regional Referral Contacts',
      partCDesc:
        'If you need 24/7 text-friendly or phone referrals right away, reach these official organizations:',
    },
    'legal-aid': {
      title: 'Legal Consultation',
      subtitle: 'Survivor rights under UU TPKS No. 12 of 2022 & legal steps',
      partATitle: 'What It Is & Why Legal Aid Matters',
      partADesc:
        'Legal Consultation connects survivors with trauma-informed advocates so navigating police reports, legal remedies, or campus Satgas PPKS procedures never has to be faced alone.',
      partAPoints: [
        'Protects survivors from perpetrator intimidation or retaliatory counter-accusations.',
        'Ensures medical recovery, psychological rehabilitation, and financial restitution rights are fulfilled.',
        'Helps prevent perpetrators from harming others on campus, at work, or in the community.',
      ],
      partBTitle: 'Survivor Rights (UU TPKS No. 12 of 2022) & 5 Legal Steps',
      partCTitle: 'Official Legal Aid Directory (LBH APIK Network & Komnas Perempuan)',
      partCDesc:
        'Filter by city or region below to connect directly with regional LBH APIK legal aid clinics or Komnas Perempuan.',
    },
    counseling: {
      title: 'Counseling',
      subtitle: 'Mental, emotional care, & judgment-free trauma recovery',
      partATitle: 'What It Is & Why Counseling Matters',
      partADesc:
        'Counseling pairs you with trained psychologists and trauma counselors who understand sexual violence—validating that what happened was never your fault and helping rebuild emotional safety.',
      partAPoints: [
        'Eases undeserved guilt, overwhelming anxiety, panic, and recurring nightmares.',
        'Offers a confidential space at your own pace without pressuring you to file a legal report.',
        'Supports students and community members in regaining stability and daily confidence.',
      ],
      partBTitle: 'Understanding Trauma Impacts & Your First Counseling Session',
      impactsTitle: 'Common Mental & Emotional Impacts Survivors Experience',
      impacts: [
        'Feeling shocked, emotionally numb, or struggling to process what just occurred.',
        'Carrying undeserved guilt or shame—remember, responsibility always belongs solely to the perpetrator.',
        'Trouble sleeping, nightmares, sudden racing heart, or intrusive flashbacks.',
        'Fear of crowds, difficulty focusing on studies or work, or withdrawing from loved ones.',
      ],
      signsTitle: 'Signs You Should Reach Out for Counseling Soon',
      signs: [
        'Persistent fear, panic, or anxiety interfering with sleep, classes, or everyday routines.',
        'Feeling isolated without anyone trustworthy to confide in safely.',
        'Experiencing thoughts of self-harm or hopelessness—please reach a professional counselor immediately.',
      ],
      firstSessionTitle: 'What Happens During Your First Counseling Session?',
      firstSessionSteps: [
        {
          num: '01',
          title: 'Warm Welcome & Confidentiality Assurance',
          desc: 'Your counselor introduces themselves, explains privacy rules, and listens without judgment or blame.',
        },
        {
          num: '02',
          title: 'Share Only at Your Comfortable Pace',
          desc: 'You are never forced to recount painful details before you feel ready; you set the boundaries.',
        },
        {
          num: '03',
          title: 'Emotional Validation & Grounding Techniques',
          desc: 'Your counselor helps calm acute panic or distress using gentle grounding and stabilization exercises.',
        },
        {
          num: '04',
          title: 'Co-Designing Your Next Support Plan',
          desc: 'Together you decide next steps—ongoing sessions, medical referrals, or legal advocacy if desired.',
        },
      ],
      partCTitle: 'Official Counseling Services (Yayasan PULIH, Rifka Annisa, WCC, & UPTD PPA)',
      partCDesc:
        'These verified centers offer chat-only online counseling or in-person support across Indonesia.',
    },
    reporting: {
      title: 'Reporting',
      subtitle: 'Reporting guide & direct chronology form to official authorities',
      partATitle: 'What It Is & Why Safe Reporting Matters',
      partADesc:
        'Reporting lets you forward an organized chronology directly to official authorities so survivors receive legal protection, threat intervention, and formal accompaniment with safeguarded identity.',
      partAPoints: [
        'Can be submitted directly by survivors or by witnesses/allies who know about an incident.',
        'Nirmala stores zero data; reports route straight from your device to official WhatsApp, Email, or web portals.',
        'Can be filled out anonymously using initials until you feel ready to speak further.',
      ],
      partBTitle: 'How to Report, Evidence Checklist, & Anonymous Chronology Form',
      rolesGuideTitle: 'Reporting Guide for Survivors & Witnesses',
      rolesGuide: [
        {
          title: 'If You Experienced It Directly (Survivor)',
          desc: 'You have the right to confidential reporting, legal and psychological accompaniment, and identity protection during initial intake.',
        },
        {
          title: 'If You Witnessed or Know About It (Witness)',
          desc: 'Respect the survivor’s consent, help preserve timestamps or digital evidence, and refer them to official centers or campus Satgas PPKS.',
        },
      ],
      evidenceTitle: 'Evidence Checklist to Prepare (If Available)',
      evidenceList: [
        'Screenshots of chats, threats, social profiles, and full URLs for online sexual violence (OGBV).',
        'Brief timeline notes (approximate dates, times, campus/location, and any witnesses).',
        'Physical evidence or hospital/visum medical records for physical sexual assault.',
        'Saved voice notes, recordings, or threatening messages still on your device.',
      ],
      partCTitle: 'Official Complaint Hotlines (SAPA 129, TePSA, & Regional Referrals)',
      partCDesc:
        'Alongside the form above, you can contact national and regional official reporting channels directly:',
    },
    'safe-house': {
      title: 'Safe House',
      subtitle: 'Confidential protected temporary shelter',
      partATitle: 'What It Is & Why Safe Houses Matter',
      partADesc:
        'A Safe House provides secure, confidential temporary housing for sexual violence survivors facing ongoing threats from perpetrators, family members, or their surrounding environment.',
      partAPoints: [
        'Exact Safe House addresses remain strictly hidden from perpetrators and the public.',
        'Offers calm rest and trauma recovery away from pressure before deciding next steps.',
        'Includes basic necessities, counseling care, and medical coordination when needed.',
      ],
      partBTitle: 'How to Access a Safe House & Emergency Preparation',
      secrecyNotice:
        'Strict Address Confidentiality: To protect every resident’s safety, physical Safe House locations are never published publicly and are shared only after official intake assessment.',
      accessStepsTitle: '3 Steps to Access a Safe House',
      accessSteps: [
        {
          num: '01',
          title: 'Contact an Official Referral Center',
          desc: 'Reach SAPA 129 (WA 08111-129-129 / Call 129), TePSA 1500-771, Rifka Annisa, or your provincial UPTD PPA unit.',
        },
        {
          num: '02',
          title: 'Safety & Risk Assessment',
          desc: 'A caseworker conducts a brief, confidential risk assessment to determine immediate shelter placement needs.',
        },
        {
          num: '03',
          title: 'Secure Placement & Ongoing Support',
          desc: 'You are guided or safely escorted to temporary shelter along with psychological and legal support.',
        },
      ],
      packingTitle: 'Essential Items to Bring If Safe & Possible',
      packingSafetyNote:
        'Remember: Your physical safety comes above everything else. If danger is immediate, leave immediately without delaying to pack belongings.',
      packingList: [
        'Basic ID documents if reachable (National ID/KTP, Student ID, or photos of IDs on your phone).',
        'Mobile phone, charger, and trusted emergency contact numbers.',
        'Personal prescription medications and allergy/health notes.',
        'A spare change of clothes and emergency cash if easily accessible.',
      ],
      partCTitle: 'Official Safe House Referral Centers (SAPA 129, TePSA, Rifka Annisa, & UPTD PPA)',
      partCDesc:
        'Reach one of these verified agencies for confidential Safe House intake and regional coordination:',
    },
    'health-visum': {
      title: 'Healthcare & Visum',
      subtitle: 'Urgent medical checkups, health protection, & forensic visum guide',
      partATitle: 'What It Is & Why Medical Care & Visum Matter',
      partADesc:
        'Healthcare & Visum services ensure physical injuries and health risks from sexual assault are treated promptly by doctors while documenting a Visum et Repertum as valid legal evidence.',
      partAPoints: [
        'Treats injuries immediately and helps prevent STIs and unintended pregnancy.',
        'Post-exposure prophylaxis (PEP) works best when started as early as possible (ideally within 72 hours).',
        'A Visum et Repertum serves as vital forensic medical proof should you decide to pursue legal action.',
      ],
      partBTitle: '4 Steps for Medical Care & Obtaining a Visum',
      stepsTitle: 'Clear Steps Toward Medical Care & Forensic Documentation',
      steps: [
        {
          num: '01',
          title: 'Hold Off Washing Up & Store Clothing in Paper',
          desc: 'If safe and possible, wait before showering or washing, and place worn clothes inside a clean paper bag (not plastic) to preserve forensic evidence.',
        },
        {
          num: '02',
          title: 'Go Immediately to a Hospital ER or Puskesmas',
          desc: 'Prioritize urgent medical care first (or call 119 for an ambulance). Inform medical staff that you experienced sexual assault for survivor-sensitive care.',
        },
        {
          num: '03',
          title: 'Obtain a Visum Referral Letter via Police / Advocates',
          desc: 'For doctors to issue an official legal Visum et Repertum, request a referral letter via Police (110) accompanied by UPTD PPA, LBH APIK, or Satgas PPKS.',
        },
        {
          num: '04',
          title: 'Attend Follow-Up Care & Recovery Checkups',
          desc: 'Complete preventive medications, retain copies of medical documentation, and continue follow-up physical and psychological care.',
        },
      ],
      partCTitle: 'Emergency Contacts: 110, 119, SAPA 129, & Provincial UPTD PPA',
      partCDesc:
        'Use the verified emergency and regional links below for urgent medical care, police visum referrals, and local support:',
    },
  },
} as const;

export const INCIDENT_CATEGORIES = [
  {
    id: 'physical_sv',
    label: {
      id: 'Kekerasan Seksual Fisik',
      en: 'Physical Sexual Violence',
    },
  },
  {
    id: 'nonphysical_sv',
    label: {
      id: 'Pelecehan Seksual Nonfisik / Verbal',
      en: 'Non-Physical / Verbal Sexual Harassment',
    },
  },
  {
    id: 'online_sv',
    label: {
      id: 'Kekerasan Seksual Berbasis Elektronik / Online (KSBE / KBGO)',
      en: 'Online / Electronic Sexual Violence (OGBV)',
    },
  },
  {
    id: 'coercion_sv',
    label: {
      id: 'Pemaksaan atau Eksploitasi Seksual',
      en: 'Sexual Coercion or Exploitation',
    },
  },
  {
    id: 'campus_sv',
    label: {
      id: 'Kekerasan Seksual di Lingkungan Kampus / Pendidikan',
      en: 'Sexual Violence in Campus / Educational Setting',
    },
  },
  {
    id: 'other_sv',
    label: {
      id: 'Bentuk Kekerasan Seksual Lainnya',
      en: 'Other Forms of Sexual Violence',
    },
  },
] as const;

export const REPORTER_ROLES = [
  {
    id: 'survivor',
    label: {
      id: 'Saya mengalami langsung (Penyintas)',
      en: 'I experienced this directly (Survivor)',
    },
  },
  {
    id: 'witness',
    label: {
      id: 'Saya mengetahui/menyaksikan kejadian (Saksi)',
      en: 'I witnessed or know about the incident (Witness)',
    },
  },
] as const;

export const NEEDED_ASSISTANCE_OPTIONS = [
  { id: 'counseling', label: { id: 'Konseling Psikologis', en: 'Psychological Counseling' } },
  { id: 'legal', label: { id: 'Bantuan Hukum (UU TPKS)', en: 'Legal Aid (UU TPKS)' } },
  { id: 'shelter', label: { id: 'Rumah Aman', en: 'Safe House' } },
  { id: 'medical', label: { id: 'Layanan Medis & Visum', en: 'Medical Care & Visum' } },
  {
    id: 'disability',
    label: { id: 'Pendampingan Disabilitas', en: 'Disability Support' },
  },
] as const;

export const SAFE_CONTACT_OPTIONS = [
  { id: 'whatsapp', label: { id: 'WhatsApp', en: 'WhatsApp' } },
  { id: 'email', label: { id: 'Email', en: 'Email' } },
  {
    id: 'save_only',
    label: {
      id: 'Saya hanya ingin menyimpan ringkasan laporan saja',
      en: 'I only want to save the report summary for myself',
    },
  },
] as const;

export const UI_COPY = {
  id: {
    skipToContent: 'Lompat ke Konten Utama',
    brand: 'Nirmala',
    tagline: 'Suaka, Pendampingan, dan Advokasi Kekerasan Seksual',
    nav: {
      home: 'Beranda',
      safeSpace: 'Ruang Aman',
      legalAid: 'Konsultasi Hukum',
      counseling: 'Konseling',
      reporting: 'Pelaporan',
      safeHouse: 'Rumah Aman',
      healthVisum: 'Kesehatan & Visum',
      about: 'Tentang Kami',
      menuBtn: 'Menu Layanan',
    },
    privacyNotice: 'Kerahasiaan terjamin: kami tidak menyimpan data Anda.',
    recipeModeBtn: 'Mode Resep',
    recipeModeShort: 'Resep',
    recipeModeAria: 'Aktifkan Mode Resep untuk menyamarkan halaman menjadi blog resep masakan',
    quickExitBtn: 'Keluar Cepat',
    quickExitShort: 'Keluar',
    quickExitAria: 'Keluar Cepat dan langsung buka Google',
    accessibilityToggle: 'Aksesibilitas',
    accessibilityTitle: 'Panel Aksesibilitas Inklusif',
    accessibilitySubtitle:
      'Sesuaikan tampilan, suara pembaca layar, dan mode baca nyaman sesuai kebutuhanmu.',
    ttsControls: {
      heading: 'Pembaca Suara (Text-to-Speech)',
      playPage: 'Bacakan Halaman',
      pause: 'Jeda',
      resume: 'Lanjutkan',
      stop: 'Berhenti',
      speedLabel: 'Kecepatan Suara',
      speedSlow: 'Lambat',
      speedNormal: 'Normal',
      statusIdle: 'Siap membacakan informasi halaman dalam Bahasa Indonesia.',
      statusSpeaking: 'Sedang membacakan:',
      statusPaused: 'Pembacaan dijeda:',
      unsupported: 'Browser ini belum mendukung fitur pembaca suara otomatis.',
      readCardAria: 'Bacakan informasi kartu ini',
    },
    visualCognitiveControls: {
      largerText: 'Perbesar Teks',
      highContrast: 'Kontras Tinggi',
      dyslexiaMode: 'Mode Baca Nyaman',
      reduceMotion: 'Kurangi Animasi',
    },
    hero: {
      kicker: 'Ruang aman penyintas kekerasan seksual · Untuk masyarakat & mahasiswa',
      headline: 'Kamu Tidak Sendirian',
      subheadline:
        'Nirmala adalah ruang informasi dan bantuan kekerasan seksual yang aman serta bebas pelacakan untuk masyarakat dan mahasiswa—pilih layanan sesuai kebutuhanmu dengan tenang.',
      slogan: 'Berani Bersuara, Berhak Dilindungi!',
      readOverviewBtn: 'Bacakan Ringkasan Layanan',
      heroImgAlt:
        'Sudut ruangan tenang dengan cahaya pagi lembut, tirai linen krem, dan bunga kering merah muda pucat',
      coreHeading: 'Pilih Layanan yang Kamu Butuhkan',
      coreSubheading:
        'Klik salah satu layanan utama di bawah ini untuk melihat penjelasan lengkap, tahapan panduan, serta kontak lembaga resmi yang relevan.',
      urgentHeading: 'Layanan Pendukung Darurat',
      urgentSubheading:
        'Akses perlindungan tempat tinggal rahasia serta penanganan medis dan panduan Visum et Repertum.',
      chooseServiceBtn: 'Pilih Layanan',
      backToServicesBtn: 'Kembali ke Pilih Layanan',
      partALabel: 'Bagian A',
      partBLabel: 'Bagian B',
      partCLabel: 'Bagian C',
      readServiceBtn: 'Bacakan Panduan Layanan Ini',
      cityFilterLabel: 'Saring Kota / Wilayah',
      allCities: 'Semua Wilayah & Nasional',
      resetBtn: 'Atur Ulang',
    },
    directory: {
      heading: 'Daftar Kontak Resmi',
      subheading:
        'Hubungi langsung lembaga resmi yang relevan melalui Telepon, WhatsApp, Email, maupun Portal Resmi.',
      resultsCount: 'layanan resmi tersedia',
      activeFilterLabel: 'Filter aktif:',
      emptyTitle: 'Belum ada layanan daerah untuk wilayah yang dipilih',
      emptyDesc:
        'Kamu tetap dapat menghubungi layanan nasional (SAPA 129, TePSA, Komnas Perempuan, Polri 110, Kemenkes 119) atau menampilkan semua wilayah.',
      showAllBtn: 'Tampilkan Semua Wilayah',
      callBtn: 'Telepon',
      whatsappBtn: 'WhatsApp / Chat',
      emailBtn: 'Email',
      portalBtn: 'Portal Resmi',
      textBadge: 'Akses Teks & Kontak',
    },
    guide: {
      heading: 'Panduan Penanganan Kekerasan Seksual Tiga Fase',
      subheading:
        'Langkah praktis melindungi keselamatan diri sebelum, saat, dan setelah mengalami pelecehan atau kekerasan seksual.',
      readPhaseBtn: 'Bacakan Fase Ini',
      emergencyBoxTitle: 'Akses Darurat Cepat',
      emergencyBoxDesc:
        'Hubungi saluran darurat resmi atau salin pesan teks siap kirim jika tidak dapat bersuara.',
      sapaCall: 'Hubungi SAPA 129',
      nationalEmergency: 'Darurat Nasional 112',
      copyEmergencyMsg: 'Salin Pesan Darurat Teks',
      copiedEmergencyMsg: 'Pesan darurat disalin',
      emergencyTemplate:
        'Halo, saya sedang mengalami situasi darurat kekerasan seksual dan membutuhkan bantuan aman segera. Mohon balas melalui pesan teks saja.',
    },
    helpCenter: {
      heading: 'Pusat Bantuan Berdasarkan Kebutuhan',
      subheading:
        'Pilih salah satu dari tujuh kategori layanan di bawah ini untuk langsung menyaring daftar lembaga resmi di atas.',
      selectHint: 'Klik untuk saring direktori',
    },
    howItWorks: {
      heading: 'Cara Kerja Nirmala',
      subheading: 'Tiga langkah tenang menuju perlindungan hukum, konseling, dan ruang aman.',
      steps: [
        {
          num: '01',
          title: 'Kenali Hak & Pilih Wilayahmu',
          desc: 'Pahami hakmu di bawah UU TPKS atau Satgas PPKS kampus, lalu saring lembaga resmi terdekat tanpa membuat akun.',
        },
        {
          num: '02',
          title: 'Hubungi via Teks, Telepon, atau Form',
          desc: 'Gunakan tombol WhatsApp/Telepon/Email langsung pada kartu lembaga atau susun kronologi lewat formulir pelaporan aman.',
        },
        {
          num: '03',
          title: 'Dapatkan Pendampingan Berkelanjutan',
          desc: 'Terhubung dengan konselor, advokat LBH APIK, maupun unit layanan resmi tanpa ada data yang disimpan di website ini.',
        },
      ],
    },
    education: {
      heading: 'Edukasi Singkat Kekerasan Seksual & Hak Penyintas',
      subheading:
        'Bacaan ringkas seputar kekerasan seksual fisik, nonfisik, KSBE/KBGO, dan hak mahasiswa di kampus.',
      readMoreBtn: 'Baca Artikel',
      closeModalBtn: 'Tutup Jendela',
      readArticleBtn: 'Bacakan Artikel',
      keyTakeawayLabel: 'Poin Utama',
      articleImgAlt: 'Dua orang duduk tenang di dekat jendela bercahaya hangat sambil memegang cangkir teh',
    },
    chatModal: {
      title: 'Kirim Pesan Aman (WhatsApp / Teks)',
      subtitle:
        'Kamu tidak perlu menjelaskan semuanya sekaligus. Gunakan contoh pesan singkat di bawah ini atau ubah sesuai kondisimu.',
      messageLabel: 'Pesan Siap Kirim',
      copyBtn: 'Salin Teks',
      copiedBtn: 'Tersalin ke Papan Klip',
      openWhatsappBtn: 'Buka WhatsApp',
      secondaryWhatsappBtn: 'Buka Nomor Alternatif',
      closeBtn: 'Tutup',
      defaultTemplate:
        'Halo, saya membutuhkan konsultasi awal yang rahasia terkait kasus kekerasan seksual. Saat ini saya lebih nyaman berkomunikasi melalui pesan teks.',
    },
    footer: {
      closingSlogan: 'Berani Bersuara, Berhak Dilindungi!',
      statement:
        'Nirmala — Kamu Tidak Sendirian. Ruang informasi keselamatan, bantuan hukum UU TPKS, konseling, dan advokasi kekerasan seksual tanpa pelacakan.',
      shortcutHint:
        'Pintasan keamanan: tekan tombol Esc dua kali kapan saja untuk langsung mengaktifkan Mode Resep.',
    },
    welcome: {
      title: 'Selamat Datang di Nirmala',
      message:
        'Kamu aman di sini. Ruang ini hadir untuk mendengarkan, mendampingi, dan membantumu mencari perlindungan dari kekerasan seksual—tanpa menyimpan data atau riwayatmu.',
      listenBtn: 'Dengarkan Pesan Ini',
      stopListenBtn: 'Hentikan Suara',
      enterBtn: 'Masuk ke Nirmala',
      recipeLink: 'Buka Mode Resep',
      quickExitLink: 'Keluar Cepat',
      dialogAria: 'Selamat Datang di Nirmala',
    },
    reportForm: {
      heading: 'Formulir Pelaporan Kronologi & Permintaan Bantuan',
      privacyNote:
        'Kamu boleh mengisi secara anonim (tanpa nama asli). Data tidak disimpan otomatis di website ini.',
      readGuideBtn: 'Bacakan Petunjuk Formulir',
      quickDisguiseBtn: 'Mode Resep',
      quickDisguiseAria: 'Aktifkan Mode Resep segera untuk menyamarkan layar saat menulis',
      roleLabel: 'Peran Pelapor',
      recipientLabel: 'Pilih Lembaga Tujuan Laporan',
      recipientHint:
        'Pilih lembaga resmi tujuan (SAPA 129, Komnas Perempuan, Jaringan LBH APIK, Rifka Annisa, atau Yayasan PULIH).',
      nameLabel: 'Nama / Inisial (opsional)',
      nameHint: 'Boleh dikosongkan atau diisi inisial saja, misalnya "M" atau "Anonim".',
      namePlaceholder: 'Contoh: S. / Boleh dikosongkan',
      categoryLabel: 'Jenis Kekerasan Seksual',
      timeLocationLabel: 'Perkiraan Waktu & Lokasi Kejadian (kota / kampus / tempat)',
      timeLocationPlaceholder: 'Contoh: 2 hari lalu, lingkungan kampus / Yogyakarta',
      chronologyLabel: 'Ceritakan Kronologi Kejadian',
      chronologyHint:
        'Tuliskan sesuai kenyamananmu. Kamu juga bisa menekan tombol mikrofon untuk bercerita dengan suara.',
      chronologyPlaceholder:
        'Ceritakan apa yang terjadi, kapan berlangsung, saksi atau bukti yang dimiliki, serta kebutuhan mendesak saat ini...',
      voiceStartBtn: 'Rekam Suara jadi Teks',
      voiceStopBtn: 'Hentikan Rekam Suara',
      voiceListening: 'Sedang mendengarkan suara Anda (Bahasa Indonesia)... Silakan berbicara perlahan.',
      voiceStopped: 'Perekaman suara selesai dan teks ditambahkan.',
      voiceUnsupported:
        'Browser ini belum mendukung fitur Rekam Suara jadi Teks. Kamu tetap dapat mengetik secara langsung.',
      voiceError:
        'Mikrofon tidak dapat diakses atau izin ditolak. Pastikan izin mikrofon aktif atau lanjutkan mengetik.',
      assistanceLabel: 'Bantuan yang Dibutuhkan Saat Ini (boleh pilih lebih dari satu)',
      safeContactLabel: 'Cara Aman Menghubungi Kembali',
      safeContactDetailWhatsapp: 'Nomor WhatsApp Aman (opsional)',
      safeContactDetailEmail: 'Alamat Email Aman (opsional)',
      safeContactPlaceholderWhatsapp: 'Contoh: 0812xxxxxxxx (pastikan perangkat aman)',
      safeContactPlaceholderEmail: 'Contoh: nama@email.com',
      sendAuthorityWhatsappBtn: 'Kirim Laporan ke Lembaga Tujuan (WhatsApp)',
      sendAuthorityEmailBtn: 'Kirim Laporan ke Lembaga Tujuan (Email)',
      emailSubject: 'Pengaduan Kekerasan Seksual',
      sapaPortalBtn: 'Salin & Buka Portal Resmi SAPA 129',
      rifkaPortalBtn: 'Salin & Buka Form Aduan Rifka Annisa',
      portalCopiedNotice: 'Kronologi sudah disalin—tinggal tempel di formulir resmi.',
      copyBtn: 'Salin Teks',
      copiedInline: 'Teks kronologi disalin',
      downloadBtn: 'Unduh Ringkasan (.txt)',
      transparencyNote:
        'Nirmala tidak menyimpan atau membaca isi laporan Anda. Laporan diteruskan langsung dari perangkat Anda ke kontak resmi lembaga berwenang yang Anda pilih.',
      emptyWarning:
        'Silakan isi sedikit kronologi kejadian atau pilih bantuan yang dibutuhkan terlebih dahulu sebelum mengirim atau menyimpan.',
      reportDocTitle: 'RINGKASAN LAPORAN KRONOLOGI KEKERASAN SEKSUAL — NIRMALA',
      anonymousValue: 'Anonim (tanpa nama)',
      notFilledValue: 'Belum diisi',
      filePrefix: 'ringkasan-laporan-nirmala',
    },
    reportConfirmation: {
      title: 'Kamu Tidak Sendirian — Laporanmu Siap Diteruskan',
      bodyWhatsapp:
        'Ringkasan kronologimu telah disiapkan untuk dikirim langsung ke WhatsApp lembaga berwenang pilihanmu. Nirmala tidak menyimpan satu pun data yang kamu ketik.',
      bodyEmail:
        'Draf pengaduan telah dibuka pada aplikasi email perangkatmu menuju lembaga resmi pilihanmu. Nirmala tidak menyimpan isi laporanmu.',
      bodyPortal:
        'Kronologi sudah disalin ke papan klip dan portal resmi dibuka di tab baru—kamu tinggal menempelkannya pada formulir resmi. Nirmala tidak menyimpan datamu.',
      bodyCopy:
        'Teks kronologimu sudah disalin ke papan klip (clipboard). Kamu dapat menempelkannya ke chat atau formulir resmi lembaga bantuan tepercaya.',
      bodyDownload:
        'Berkas ringkasan (.txt) telah diunduh ke perangkatmu. Simpan di tempat aman atau serahkan kepada pendamping hukum/konselor tepercaya.',
      historyReminderTitle: 'Menggunakan perangkat bersama?',
      historyReminderDesc:
        'Untuk keamanan ekstra setelah selesai, bersihkan isi formulir dan hapus riwayat browser (Chrome/Safari/Edge: tekan Ctrl+H atau Riwayat > Hapus Data Penjelajahan) serta hapus berkas unduhan bila perlu.',
      showStepsBtn: 'Lihat Cara Hapus Riwayat Browser',
      hideStepsBtn: 'Tutup Panduan Hapus Riwayat',
      browserSteps: [
        'Di komputer (Chrome / Edge / Firefox): tekan Ctrl + Shift + Delete (atau Cmd + Shift + Delete di Mac), pilih Riwayat Penjelajahan, lalu Hapus.',
        'Di HP (Chrome / Safari): buka menu Riwayat / History, pilih Hapus Data Penjelajahan untuk jam terakhir.',
        'Jika mengunduh file .txt, pindahkan ke folder aman atau hapus dari daftar Unduhan setelah dikirim.',
      ],
      clearFormBtn: 'Bersihkan Isi Formulir Sekarang',
      clearedNotice: 'Isi formulir telah dibersihkan dari layar.',
      recipeModeBtn: 'Beralih ke Mode Resep',
      closeBtn: 'Tutup Pesan Ini',
    },
    recipe: {
      docTitle: 'Resep Masakan Rumahan Praktis',
      blogName: 'Dapur Sederhana',
      blogNav: ['Beranda Resep', 'Menu Harian', 'Lauk Praktis', 'Tips Dapur'],
      categoryLabel: 'Lauk Keluarga · Masakan Nusantara',
      title: 'Resep Ayam Kecap & Tumis Buncis Praktis untuk Makan Malam',
      authorLine: 'Oleh Ratna Sari · Diperbarui minggu ini',
      imgAlt:
        'Sepiring ayam kecap hangat dan tumis buncis bawang putih di atas meja kayu dapur bersama nasi putih',
      stats: [
        { label: 'Waktu Persiapan', value: '15 menit' },
        { label: 'Waktu Memasak', value: '25 menit' },
        { label: 'Porsi', value: '4 porsi' },
      ],
      intro:
        'Kombinasi ayam kecap manis yang empuk dengan tumis buncis bawang putih renyah selalu menjadi menu andalan keluarga di hari sibuk. Bahan-bahannya mudah ditemukan di pasar atau warung terdekat, dan seluruh prosesnya hanya memakan waktu sekitar 40 menit.',
      ingredientsTitle: 'Bahan-Bahan yang Dibutuhkan',
      ingredientsNote: 'Centang bahan yang sudah disiapkan:',
      ingredients: [
        '500 gram paha atau dada ayam, potong 8 bagian',
        '200 gram buncis segar, siangi dan potong serong',
        '4 siung bawang putih, memarkan lalu cincang halus',
        '5 butir bawang merah, iris tipis',
        '4 sdm kecap manis berkualitas',
        '1 sdm saus tiram dan 1/2 sdt merica bubuk',
        '1 buah tomat merah, potong dadu besar',
        '200 ml air matang, garam, dan gula secukupnya',
      ],
      stepsTitle: 'Langkah Memasak Praktis',
      steps: [
        'Lumuri potongan ayam dengan sedikit garam dan air jeruk nipis, diamkan 10 menit lalu goreng setengah matang agar bumbu lebih meresap.',
        'Tumis irisan bawang merah dan sebagian bawang putih hingga harum keemasan, lalu masukkan ayam, kecap manis, saus tiram, merica, dan air.',
        'Masak dengan api kecil sambil ditutup hingga kuah menyusut mengental dan ayam empuk, masukkan potongan tomat sesaat sebelum diangkat.',
        'Di wajan bersih, tumis sisa bawang putih hingga wangi, masukkan potongan buncis dengan sejumput garam, aduk cepat 3 menit agar tetap hijau renyah.',
      ],
      tipTitle: 'Catatan Dapur',
      tipText:
        'Tambahkan satu batang daun bawang atau taburan bawang goreng sebelum disajikan bersama nasi hangat.',
      returnBtn: 'Kembali ke tampilan sebelumnya',
      returnHint: 'Atau klik ganda judul resep di atas bila situasi sudah aman.',
    },
  },
  en: {
    skipToContent: 'Skip to Main Content',
    brand: 'Nirmala',
    tagline: 'Sexual Violence Sanctuary, Support & Advocacy',
    nav: {
      home: 'Home',
      safeSpace: 'Safe Space',
      legalAid: 'Legal Aid',
      counseling: 'Counseling',
      reporting: 'Reporting',
      safeHouse: 'Safe House',
      healthVisum: 'Health & Visum',
      about: 'About Us',
      menuBtn: 'Services Menu',
    },
    privacyNotice: 'Privacy guaranteed: we do not store your data.',
    recipeModeBtn: 'Recipe Mode',
    recipeModeShort: 'Recipes',
    recipeModeAria: 'Switch to Recipe Mode to disguise this page as a home cooking blog',
    quickExitBtn: 'Quick Exit',
    quickExitShort: 'Exit',
    quickExitAria: 'Quick Exit and immediately open Google',
    accessibilityToggle: 'Accessibility',
    accessibilityTitle: 'Inclusive Accessibility Panel',
    accessibilitySubtitle:
      'Customize display contrast, screen read-aloud voice, and comfortable reading settings.',
    ttsControls: {
      heading: 'Voice Reader (Text-to-Speech)',
      playPage: 'Read Page Aloud',
      pause: 'Pause',
      resume: 'Resume',
      stop: 'Stop',
      speedLabel: 'Reading Speed',
      speedSlow: 'Slow',
      speedNormal: 'Normal',
      statusIdle: 'Ready to read page information aloud in English.',
      statusSpeaking: 'Reading aloud:',
      statusPaused: 'Playback paused:',
      unsupported: 'Your browser does not support automatic text-to-speech.',
      readCardAria: 'Read this card aloud',
    },
    visualCognitiveControls: {
      largerText: 'Larger Text',
      highContrast: 'High Contrast',
      dyslexiaMode: 'Dyslexia-Friendly',
      reduceMotion: 'Reduce Motion',
    },
    hero: {
      kicker: 'Safe sanctuary for sexual violence survivors · Public & university students',
      headline: 'You Are Not Alone',
      subheadline:
        'Nirmala is a zero-tracking sexual violence information and support sanctuary for the general public and university students—choose the service you need at your own pace.',
      slogan: 'Speak Up Safely, Deserve Protection!',
      readOverviewBtn: 'Read Services Overview',
      heroImgAlt:
        'Calm sunlit sanctuary corner with soft cream linen curtains and pale blush botanicals on an oak table',
      coreHeading: 'Choose the Service You Need',
      coreSubheading:
        'Select any core service below to view clear guidance, step-by-step instructions, and relevant official support contacts.',
      urgentHeading: 'Urgent Support Services',
      urgentSubheading:
        'Access confidential temporary safe housing as well as emergency medical care and forensic visum steps.',
      chooseServiceBtn: 'Select Service',
      backToServicesBtn: 'Back to Services',
      partALabel: 'Part A',
      partBLabel: 'Part B',
      partCLabel: 'Part C',
      readServiceBtn: 'Read This Service Guide Aloud',
      cityFilterLabel: 'Filter by City / Region',
      allCities: 'All Regions & National',
      resetBtn: 'Reset',
    },
    directory: {
      heading: 'Relevant Official Contacts',
      subheading:
        'Reach verified national and regional institutions directly via Phone, WhatsApp, Email, or Official Portal.',
      resultsCount: 'official services available',
      activeFilterLabel: 'Active filters:',
      emptyTitle: 'No regional service matches this selected city',
      emptyDesc:
        'You can still contact national services (SAPA 129, TePSA, Komnas Perempuan, Police 110, Health 119) or show all regions.',
      showAllBtn: 'Show All Regions',
      callBtn: 'Call',
      whatsappBtn: 'WhatsApp / Chat',
      emailBtn: 'Email',
      portalBtn: 'Official Portal',
      textBadge: 'Text & Contact Access',
    },
    guide: {
      heading: 'Three-Phase Sexual Violence Safety Guide',
      subheading:
        'Practical, survivor-centered steps to protect your safety before, during, and after sexual harassment or sexual violence.',
      readPhaseBtn: 'Read This Phase Aloud',
      emergencyBoxTitle: 'Quick Emergency Access',
      emergencyBoxDesc:
        'Contact official emergency lines or copy a silent text alert if speaking aloud is unsafe.',
      sapaCall: 'Call SAPA 129',
      nationalEmergency: 'National Emergency 112',
      copyEmergencyMsg: 'Copy Emergency Text',
      copiedEmergencyMsg: 'Emergency text copied',
      emergencyTemplate:
        'Hello, I am facing an urgent sexual violence situation and need safe help right away. Please reply via text message only.',
    },
    helpCenter: {
      heading: 'Help Center by Need',
      subheading:
        'Select any of the seven service categories below to automatically filter the official directory above.',
      selectHint: 'Click to filter directory',
    },
    howItWorks: {
      heading: 'How Nirmala Works',
      subheading: 'Three calm steps toward legal protection, counseling, and safe refuge.',
      steps: [
        {
          num: '01',
          title: 'Know Your Rights & Choose Region',
          desc: 'Review your UU TPKS or campus Satgas PPKS protections and filter nearby official organizations with zero login required.',
        },
        {
          num: '02',
          title: 'Reach Out via Text, Call, or Form',
          desc: 'Use direct WhatsApp, Phone, Email, or official portal links—or prepare a structured chronology safely on your device.',
        },
        {
          num: '03',
          title: 'Receive Confidential Accompaniment',
          desc: 'Connect directly with trauma counselors, LBH APIK advocates, or official units while Nirmala stores zero personal data.',
        },
      ],
    },
    education: {
      heading: 'Sexual Violence Education & Survivor Rights',
      subheading:
        'Concise guides on physical, non-physical, and online sexual violence, plus student rights on campus.',
      readMoreBtn: 'Read Article',
      closeModalBtn: 'Close Window',
      readArticleBtn: 'Read Article Aloud',
      keyTakeawayLabel: 'Key Takeaway',
      articleImgAlt: 'Two people sitting calmly by a sunlit window over warm ceramic cups of tea',
    },
    chatModal: {
      title: 'Send a Safe Message (WhatsApp / Text)',
      subtitle:
        'You do not have to explain everything at once. Use the ready-to-send message below or edit it to fit your situation.',
      messageLabel: 'Ready-to-Send Message',
      copyBtn: 'Copy Text',
      copiedBtn: 'Copied to Clipboard',
      openWhatsappBtn: 'Open WhatsApp',
      secondaryWhatsappBtn: 'Open Alternative Line',
      closeBtn: 'Close',
      defaultTemplate:
        'Hello, I am seeking confidential initial support regarding a sexual violence incident. Right now I prefer communicating via text message.',
    },
    footer: {
      closingSlogan: 'Speak Up Safely, Deserve Protection!',
      statement:
        'Nirmala — You Are Not Alone. Zero-tracking sexual violence safety guide, UU TPKS legal rights, counseling, and official advocacy directory.',
      shortcutHint:
        'Safety shortcut: press the Esc key twice anytime to switch immediately to Recipe Mode.',
    },
    welcome: {
      title: 'Welcome to Nirmala',
      message:
        'You are safe here. This space exists to listen, support, and help you find protection from sexual violence—without saving your data or history.',
      listenBtn: 'Listen to This Message',
      stopListenBtn: 'Stop Audio',
      enterBtn: 'Enter Nirmala',
      recipeLink: 'Open Recipe Mode',
      quickExitLink: 'Quick Exit',
      dialogAria: 'Welcome to Nirmala',
    },
    reportForm: {
      heading: 'Incident Chronology & Support Request Form',
      privacyNote:
        'You may fill this out anonymously (no real name required). Data is never automatically saved on this website.',
      readGuideBtn: 'Read Form Instructions Aloud',
      quickDisguiseBtn: 'Recipe Mode',
      quickDisguiseAria: 'Activate Recipe Mode immediately to disguise the screen while typing',
      roleLabel: 'Reporter Role',
      recipientLabel: 'Select Recipient Authority',
      recipientHint:
        'Choose an official organization (SAPA 129, Komnas Perempuan, LBH APIK Network, Rifka Annisa, or Yayasan PULIH).',
      nameLabel: 'Name / Initials (optional)',
      nameHint: 'You may leave this blank or enter only initials, such as "M" or "Anonymous".',
      namePlaceholder: 'Example: S. / Optional',
      categoryLabel: 'Type of Sexual Violence',
      timeLocationLabel: 'Approximate Time & Location (city / campus / place)',
      timeLocationPlaceholder: 'Example: 2 days ago, on campus / Yogyakarta',
      chronologyLabel: 'Describe the Incident Chronology',
      chronologyHint:
        'Write at your own pace. You can also use the microphone button to speak your chronology into text.',
      chronologyPlaceholder:
        'Share what happened, when it occurred, any witnesses or evidence you have, and urgent support needed right now...',
      voiceStartBtn: 'Voice to Text',
      voiceStopBtn: 'Stop Voice Recording',
      voiceListening: 'Listening in English... Please speak clearly at your own pace.',
      voiceStopped: 'Voice recording stopped and added to your text.',
      voiceUnsupported:
        'This browser does not support Voice-to-Text. You can continue typing directly.',
      voiceError:
        'Microphone could not be accessed or permission was denied. Please check permissions or continue typing.',
      assistanceLabel: 'Support Needed Right Now (select one or more)',
      safeContactLabel: 'Safe Way to Contact You Back',
      safeContactDetailWhatsapp: 'Safe WhatsApp Number (optional)',
      safeContactDetailEmail: 'Safe Email Address (optional)',
      safeContactPlaceholderWhatsapp: 'Example: +62812xxxxxxxx (ensure device is safe)',
      safeContactPlaceholderEmail: 'Example: name@email.com',
      sendAuthorityWhatsappBtn: 'Send Report to Selected Authority (WhatsApp)',
      sendAuthorityEmailBtn: 'Send Report to Selected Authority (Email)',
      emailSubject: 'Sexual Violence Report',
      sapaPortalBtn: 'Copy & Open Official SAPA 129 Portal',
      rifkaPortalBtn: 'Copy & Open Rifka Annisa Complaint Form',
      portalCopiedNotice: 'Chronology copied—simply paste it into the official form.',
      copyBtn: 'Copy Text',
      copiedInline: 'Chronology copied',
      downloadBtn: 'Download Summary (.txt)',
      transparencyNote:
        'Nirmala does not store or read your report. Your report is sent directly from your device to the official authority contact you choose.',
      emptyWarning:
        'Please write a brief chronology or select the support you need before sending or saving.',
      reportDocTitle: 'SEXUAL VIOLENCE CHRONOLOGY SUMMARY — NIRMALA',
      anonymousValue: 'Anonymous (no name provided)',
      notFilledValue: 'Not provided',
      filePrefix: 'nirmala-chronology-summary',
    },
    reportConfirmation: {
      title: 'You Are Not Alone — Your Report Is Ready',
      bodyWhatsapp:
        'Your chronology summary is ready to send directly via WhatsApp to the official organization you selected. Nirmala never stores any data you enter.',
      bodyEmail:
        'Your email app has been opened with a prepared report addressed to the official organization you selected. Nirmala never stores your report.',
      bodyPortal:
        'Your chronology has been copied to your clipboard and the official portal opened in a new tab—simply paste it into the form. Nirmala stores zero data.',
      bodyCopy:
        'Your chronology text has been copied to your clipboard. You can paste it safely into a trusted support center chat or official form.',
      bodyDownload:
        'Your summary file (.txt) has been downloaded to your device. Keep it somewhere safe or share it with a trusted legal advocate or counselor.',
      historyReminderTitle: 'Using a shared device?',
      historyReminderDesc:
        'For extra safety once finished, clear this form and remove this visit from your browser history (press Ctrl+H or open History > Clear Browsing Data), and remove downloaded files if needed.',
      showStepsBtn: 'Show How to Clear Browser History',
      hideStepsBtn: 'Hide History Clearing Steps',
      browserSteps: [
        'On desktop (Chrome / Edge / Firefox): press Ctrl + Shift + Delete (or Cmd + Shift + Delete on Mac), select Browsing History, and clear.',
        'On mobile (Chrome / Safari): open History, tap Clear Browsing Data for the last hour.',
        'If you downloaded the .txt summary, move it to a safe location or remove it from Downloads once sent.',
      ],
      clearFormBtn: 'Clear Form Inputs Now',
      clearedNotice: 'Form inputs have been cleared from this screen.',
      recipeModeBtn: 'Switch to Recipe Mode',
      closeBtn: 'Close This Message',
    },
    recipe: {
      docTitle: 'Easy Home Cooking Recipes',
      blogName: 'Everyday Kitchen',
      blogNav: ['Home Recipes', 'Weeknight Meals', 'Quick Sides', 'Kitchen Tips'],
      categoryLabel: 'Family Dinner · Indonesian Home Cooking',
      title: 'Easy Soy-Glazed Chicken & Garlic Green Beans for Dinner',
      authorLine: 'By Ratna Sari · Updated this week',
      imgAlt:
        'Home-cooked plate of braised sweet soy chicken and garlic green beans with steamed rice on a wooden table',
      stats: [
        { label: 'Prep Time', value: '15 mins' },
        { label: 'Cook Time', value: '25 mins' },
        { label: 'Servings', value: '4 servings' },
      ],
      intro:
        'Tender braised sweet soy chicken paired with crisp garlic green beans is a comforting weeknight staple. Using pantry-friendly ingredients, this balanced meal comes together cleanly in about 40 minutes.',
      ingredientsTitle: 'Ingredients Checklist',
      ingredientsNote: 'Check off ingredients as you prep:',
      ingredients: [
        '500g chicken thighs or drumsticks, cut into 8 pieces',
        '200g fresh green beans, trimmed and sliced diagonally',
        '4 cloves garlic, finely minced',
        '5 shallots, thinly sliced',
        '4 tbsp Indonesian sweet soy sauce (kecap manis)',
        '1 tbsp oyster sauce and 1/2 tsp ground white pepper',
        '1 ripe tomato, roughly diced',
        '200 ml water, salt, and pinch of sugar to taste',
      ],
      stepsTitle: 'Step-by-Step Instructions',
      steps: [
        'Lightly season chicken pieces with salt and lime juice, rest for 10 minutes, then sear briefly until golden so the glaze clings well.',
        'Sauté sliced shallots and half the garlic until fragrant, then add chicken, sweet soy sauce, oyster sauce, pepper, and water.',
        'Simmer covered over low heat until the sauce thickens into a glossy glaze and chicken is tender; fold in diced tomato right before serving.',
        'In a clean skillet, sauté remaining garlic until aromatic, toss in green beans with a pinch of salt, and stir-fry briskly for 3 minutes.',
      ],
      tipTitle: 'Kitchen Note',
      tipText:
        'Finish with sliced scallions or crispy fried shallots and serve immediately alongside steamed jasmine rice.',
      returnBtn: 'Return to previous view',
      returnHint: 'Or double-click the recipe heading above when it is safe.',
    },
  },
} as const;
