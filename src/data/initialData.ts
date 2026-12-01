import {
  AgendaItem,
  ChatMessage,
  HabitItem,
  LabReport,
  PersonalHealthBriefState,
  ScreeningResult,
  TriagePreview,
} from "../types/medai";

export const ASSETS = {
  amandaAvatar: "/src/assets/images/avatar_amanda_1795686935117.jpg",
  doctorNadiaAvatar: "/src/assets/images/avatar_doctor_nadia_1795686934610.jpg",
  sampleLabSheet: "/src/assets/images/sample_lab_sheet_1795686936512.jpg",
};

export const INITIAL_TRIAGE_PREVIEWS: Record<string, TriagePreview> = {
  "Persistent migraine (3 days)": {
    title: "Tension Headache vs Sinusitis",
    urgency: "Moderate Urgency",
    rationale:
      "Tension-type characteristics detected with mild bilateral temporal pressure, exacerbated by screen luminance. Absence of neck rigidity reduces critical meningitis risk.",
    steps: [
      "1. Targeted hydration (500ml) & magnesium supplementation",
      "2. 20-minute dark room screen rest protocol",
      "3. Physician consultation if pain exceeds 72 continuous hours",
    ],
  },
  "Dull chest tightness": {
    title: "Musculoskeletal Strain vs GERD Reflux",
    urgency: "Moderate Urgency",
    rationale:
      "Localized anterior chest discomfort without radiation to jaw or left arm suggests non-cardiac origin, though baseline ECG screening is recommended if accompanied by dyspnea.",
    steps: [
      "1. Rest in upright 45° posture and avoid heavy meals for 3 hours",
      "2. Monitor resting heart rate and oxygen saturation closely",
      "3. Seek immediate ER care if tightness spreads to arm, neck, or jaw",
    ],
  },
  "Post-meal bloating": {
    title: "Functional Dyspepsia vs Mild Gastritis",
    urgency: "Low Urgency",
    rationale:
      "Postprandial fullness and epigastric bloating typically reflect delayed gastric emptying or acid sensitivity rather than acute abdominal pathology.",
    steps: [
      "1. Sip warm ginger or peppermint water and stay upright for 45 minutes",
      "2. Avoid carbonated drinks, caffeine, and spicy foods today",
      "3. Consult internal medicine if accompanied by persistent vomiting",
    ],
  },
  "Flu & fever 38.2°C": {
    title: "Acute Upper Respiratory Viral Syndrome (ISPA)",
    urgency: "Moderate Urgency",
    rationale:
      "Low-to-moderate pyrexia (38.2°C) paired with upper airway malaise aligns with acute viral rhinosinusitis or seasonal influenza onset.",
    steps: [
      "1. Oral hydration 2.5L/day with electrolyte support and antipyretic 500mg",
      "2. Isolate and monitor body temperature every 4 hours",
      "3. Consult a physician or check CBC lab if fever persists past 72 hours",
    ],
  },
};

export const INITIAL_LAB_REPORTS: LabReport[] = [
  {
    id: "lab-abnormal-wbc",
    testCode: "#LAB-8849-IDN",
    fileName: "Hematologi_Rutin_Diagnostika.pdf",
    fileSize: "2.1 MB",
    title: "Hematologi Rutin Lengkap",
    panelName: "Panel Hematologi & Inflamasi",
    clinicName: "Klinik Diagnostika Medika",
    testDate: "16 Okt 2024, 10:45 WIB",
    accuracy: "99.1% Akurat",
    overallStatus: "abnormal",
    statusHeadline: "Perlu Perhatian Medis",
    summaryTitle: "Telaah Klinis AI",
    summaryText:
      "Hasil pemeriksaan hematologi mendeteksi peningkatan jumlah Leukosit (WBC) di atas ambang normal rujukan (14.800 /µL vs normal maks 11.000 /µL). Leukositosis ini umumnya merupakan respon protektif terhadap kemungkinan infeksi bakteri/virus akut atau reaksi inflamasi jaringan. Parameter eritrosit dan trombosit stabil.",
    triagePriority: "Prioritas Sedang",
    triageTimeframe: "Disarankan konsultasi dokter dalam 24–48 jam",
    insightBadge: "1 Nilai Abnormal • Leukosit 14.800 /µL",
    biomarkers: [
      {
        id: "wbc-abn",
        name: "Leukosit (WBC)",
        subtitle: "Jumlah Sel Darah Putih Imun",
        value: "14.800",
        unit: "/µL",
        referenceRange: "4.500 – 11.000 /µL",
        status: "abnormal",
        statusLabel: "Tinggi • Di Atas Normal",
        indicatorPercent: 86,
        zoneLabels: ["Rendah (<4.500)", "Normal: 4.500 – 11.000", "Tinggi (>11.000)"],
        indication:
          "Respons sistemik imunitas melawan antigen, tanda radang akut, atau infeksi mikroorganisme.",
      },
      {
        id: "esr-watch",
        name: "LED (Laju Endap Darah)",
        subtitle: "Erythrocyte Sedimentation Rate",
        value: "22",
        unit: "mm/jam",
        referenceRange: "0 – 20 mm/jam",
        status: "watch",
        statusLabel: "Batas Atas • Perlu Pantau",
        indicatorPercent: 76,
        zoneLabels: ["Rujukan Normal: 0 – 20 mm/jam", "Zona Pantau", "Elevasi Ringan"],
      },
      {
        id: "hb-norm",
        name: "Hemoglobin (Hb)",
        subtitle: "Protein Pembawa Oksigen Darah",
        value: "13.8",
        unit: "g/dL",
        referenceRange: "13.0 – 17.5 g/dL",
        status: "normal",
        statusLabel: "Optimal (13.0 – 17.5)",
        indicatorPercent: 45,
      },
      {
        id: "hct-norm",
        name: "Hematokrit",
        subtitle: "Persentase Sel Darah Merah",
        value: "41.2",
        unit: "%",
        referenceRange: "40.0 – 52.0 %",
        status: "normal",
        statusLabel: "Normal (40.0 – 52.0)",
        indicatorPercent: 35,
      },
      {
        id: "plt-norm",
        name: "Trombosit (PLT)",
        subtitle: "Keping Darah & Koagulasi",
        value: "260.000",
        unit: "/µL",
        referenceRange: "150rb – 450rb /µL",
        status: "normal",
        statusLabel: "Normal (150rb – 450rb)",
        indicatorPercent: 48,
      },
    ],
    recommendations: [
      {
        title: "Konsultasi Dokter Penyakit Dalam / Umum",
        description:
          "Evaluasi riwayat demam, nyeri menelan, batuk pilek, atau disuria (nyeri saat berkemih) untuk melokalisir fokus infeksi.",
        icon: "medical_services",
      },
      {
        title: "Pertimbangkan Pemeriksaan Penunjang Spesifik",
        description:
          "Uji CRP kuantitatif atau urinalisis lengkap jika gejala demam menetap lebih dari 48 jam.",
        icon: "biotech",
      },
      {
        title: "Hidrasi Aktif & Hindari Swamedikasi",
        description:
          "Cukupi asupan cairan 2.0–2.5 L/hari dan istirahat optimal. Jangan mengonsumsi antibiotik tanpa resep dokter resmi.",
        icon: "water_drop",
      },
    ],
  },
  {
    id: "lab-normal-main",
    testCode: "#LAB-8842-IDN",
    fileName: "Hasil_Lab_&_Resep_Klinik.pdf",
    fileSize: "2.4 MB",
    title: "Panel Hematologi Lengkap",
    panelName: "Hematologi Rutin & Resep Klinik",
    clinicName: "Lab Klinik Sehat Utama",
    testDate: "16 Okt 2024 • 10:45 WIB",
    accuracy: "99.2% Akurat",
    overallStatus: "normal",
    statusHeadline: "Kondisi: Baik & Stabil",
    summaryTitle: "Ringkasan Klinis MedAI",
    summaryText:
      "Hasil pemeriksaan hematologi rutin Anda secara menyeluruh berada dalam batas rujukan normal. Tidak ditemukan indikasi anemia aktif, infeksi akut, atau kelainan pembekuan darah. Daya tahan tubuh terpantau optimal.",
    insightBadge: "5 dari 5 parameter darah rutin berada di zona ideal.",
    biomarkers: [
      {
        id: "hb-1",
        name: "Hemoglobin (Hb)",
        subtitle: "Rujukan: 13.0 - 17.5 g/dL",
        value: "14.2",
        unit: "g/dL",
        referenceRange: "13.0 - 17.5 g/dL",
        status: "normal",
        statusLabel: "Normal",
        indicatorPercent: 50,
        zoneLabels: ["Rendah (<13.0)", "Optimal", "Tinggi (>17.5)"],
      },
      {
        id: "wbc-1",
        name: "Leukosit (WBC)",
        subtitle: "Rujukan: 4.500 - 11.000 /µL",
        value: "7.200",
        unit: "/µL",
        referenceRange: "4.500 - 11.000 /µL",
        status: "normal",
        statusLabel: "Normal",
        indicatorPercent: 45,
        zoneLabels: ["4.500", "Bebas Infeksi", "11.000"],
      },
      {
        id: "hct-1",
        name: "Hematokrit",
        subtitle: "Rujukan: 40.0 - 52.0 %",
        value: "42.5",
        unit: "%",
        referenceRange: "40.0 - 52.0 %",
        status: "normal",
        statusLabel: "Normal",
        indicatorPercent: 42,
        zoneLabels: ["40.0%", "Viskositas Seimbang", "52.0%"],
      },
      {
        id: "plt-1",
        name: "Trombosit (PLT)",
        subtitle: "Rujukan: 150.000 - 450.000 /µL",
        value: "245.000",
        unit: "/µL",
        referenceRange: "150.000 - 450.000 /µL",
        status: "normal",
        statusLabel: "Normal",
        indicatorPercent: 52,
        zoneLabels: ["150.000", "Koagulasi Optimal", "450.000"],
      },
      {
        id: "rbc-1",
        name: "Eritrosit (RBC)",
        subtitle: "Rujukan: 4.50 - 5.90 jt/µL",
        value: "4.95",
        unit: "jt/µL",
        referenceRange: "4.50 - 5.90 jt/µL",
        status: "normal",
        statusLabel: "Normal",
        indicatorPercent: 48,
        zoneLabels: ["4.50 jt", "Sel Sehat", "5.90 jt"],
      },
    ],
    prescriptions: [
      { name: "Paracetamol 500mg", dosage: "3 x 1 tablet sesudah makan", category: "Analgesik" },
      { name: "Ibuprofen 400mg", dosage: "1 tablet bila nyeri tak reda (p.r.n)", category: "NSAID" },
      { name: "Sumatriptan 50mg", dosage: "Terapi migrain akut (bila dianjurkan spesialis)", category: "Spesifik Migrain" },
    ],
    drugInteractionWarning:
      "Hindari mengonsumsi Ibuprofen bersamaan dengan Paracetamol pada waktu yang sama tanpa jeda, serta perhatikan riwayat maag Anda. Ibuprofen wajib diminum segera setelah makan kenyang untuk meminimalkan iritasi asam lambung.",
    recommendations: [
      {
        title: "Gaya Hidup & Nutrisi",
        description:
          "Pertahankan konsumsi zat besi dan hidrasi harian minimal 2.2L untuk menjaga stabilitas hemoglobin.",
        icon: "nutrition",
      },
      {
        title: "Rutinitas Aktivitas",
        description:
          "Latihan kardio ringan hingga sedang 30 menit x 3-4 kali seminggu untuk mendukung suplai oksigen.",
        icon: "fitness_center",
      },
      {
        title: "Saran Jadwal Tes Ulang",
        description:
          "Pemeriksaan darah berkala berikutnya direkomendasikan dalam 6 bulan (April 2025).",
        icon: "event_repeat",
      },
    ],
  },
];

export const INITIAL_SCREENING_RESULT: ScreeningResult = {
  differentialDiagnosis:
    "Kemungkinan Infeksi Saluran Pernapasan Akut (ISPA) ringan atau gejala Common Cold.",
  probabilityPercent: 89,
  riskLevel: "Low - Moderate Risk",
  summaryNote:
    "Hasil skrining awal berdasarkan suhu subfebris 37.8°C dan gejala prodromal selama 2-3 hari.",
  recommendations: [
    { icon: "water_drop", text: "Perbanyak istirahat dan hidrasi cairan minimal 2.5L/hari" },
    { icon: "medication", text: "Parasetamol 500mg bila demam > 38°C" },
    { icon: "hourglass_top", text: "Pantau suhu berkala; konsultasikan jika menetap > 72 jam" },
  ],
  timestamp: "Hari ini, 10:15 WIB",
};

export const INITIAL_AGENDAS: AgendaItem[] = [
  {
    id: "ag-1",
    category: "doctor",
    categoryLabel: "Lab & Doctor Checkup",
    dateNumber: 16,
    dateTimeLabel: "16 Okt, 09:30 WIB",
    title: "Konsultasi Lanjutan Dokter Spesialis Penyakit Dalam",
    subtitle: "RS Medika Sehat · Poliklinik Rawat Jalan B-12",
    doctorName: "Dr. Aisyah Putri, Sp.PD",
    doctorInitials: "AP",
    statusBadge: "Terkonfirmasi",
    actionLabel: "Lihat Tiket & Rekomendasi",
    actionType: "ticket",
  },
  {
    id: "ag-2",
    category: "screening",
    categoryLabel: "Self-Evaluation",
    dateNumber: 18,
    dateTimeLabel: "18 Okt, 20:00 WIB",
    title: "Evaluasi Ulang Gejala Sakit Kepala (AI Screening)",
    subtitle: "Pengecekan perkembangan intensitas nyeri migrain pasca konsumsi terapi medikasi 3 hari.",
    statusBadge: "Mendatang",
    actionLabel: "Mulai Evaluasi",
    actionType: "screening",
  },
  {
    id: "ag-3",
    category: "doctor",
    categoryLabel: "Lab Test",
    dateNumber: 24,
    dateTimeLabel: "24 Okt, 08:00 WIB",
    title: "Pemeriksaan Profil Lipid & Gula Darah Puasa",
    subtitle: "Laboratorium Klinik Sehat Utama (Cab. Thamrin)",
    statusBadge: "Perlu Puasa 10 Jam",
    actionLabel: "Petunjuk Lab",
    actionType: "instructions",
  },
];

export const INITIAL_HABITS: HabitItem[] = [
  {
    id: "hab-1",
    name: "Vitamin D3 1000 IU",
    scheduleLabel: "Diminum pukul 08:00 WIB (Pagi hari sesudah makan)",
    completed: true,
  },
  {
    id: "hab-2",
    name: "Omega-3 Fish Oil",
    scheduleLabel: "Diminum pukul 12:30 WIB (Makan siang)",
    completed: true,
  },
  {
    id: "hab-3",
    name: "Magnesium Glycinate",
    scheduleLabel: "Mendatang 21:00 WIB (30 menit sebelum tidur)",
    badgeText: "Segera",
    completed: false,
  },
  {
    id: "hab-4",
    name: "Paracetamol 500 mg",
    scheduleLabel: "3x1 tablet sesudah makan (Bila sakit kepala kambuh)",
    badgeText: "Bila Perlu",
    isResepOcr: true,
    completed: false,
  },
];

export const INITIAL_LIVE_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "live-1",
    sender: "ai",
    senderName: "Dr. AI Klinis MedAI",
    time: "10:12 WIB",
    text: "Halo Amanda, saya asisten klinis AI MedAI. Saya telah meninjau riwayat skrining awal Anda mengenai nyeri kepala sejak 2 hari lalu. Apakah ada sensasi berdenyut di satu sisi kepala atau disertai sensitivitas terhadap cahaya (fotofobia)?",
  },
  {
    id: "live-2",
    sender: "user",
    senderName: "Amanda",
    time: "10:14 WIB",
    text: "Iya dokter AI, berdenyut dominan di pelipis kanan, terasa lebih berat kalau lihat layar HP atau ruangan terang. Tadi pagi ada mual sedikit.",
  },
  {
    id: "live-3",
    sender: "ai",
    senderName: "Dr. AI Klinis MedAI",
    time: "10:14 WIB",
    text: "Berdasarkan gejala unilateral dan fotofobia yang Anda deskripsikan, berikut ringkasan evaluasi klinis awal saya:",
    diagnosticCard: {
      badge: "Differential Assessment",
      title: "Kemungkinan Migrain Tanpa Aura",
      probability: 84,
      icdNote: "Catatan AI Klinis (ICD-11: 8A80.0)",
      clinicalNote:
        "Berdasarkan tanda unilateral throbbing dan photophobia yang Anda deskripsikan, pola mengarah pada episode migrain primer akut, bukan sakit kepala tegang biasa (tension headache).",
      urgencyTitle: "Tingkat Urgensi Triage",
      urgencyLevel: "MODERATE (Kuning Amber)",
      steps: [
        "Istirahat di ruangan minim cahaya (redup/gelap) selama 30–45 menit.",
        "Kompres dingin dengan handuk lembap di pelipis kanan atau dahi.",
        "Hidrasi teratur dengan air putih hangat / cairan elektrolit minimal 400ml.",
      ],
      specialist: {
        name: "Dr. dr. Nadia Farina, Sp.S",
        role: "Spesialis Saraf (Neurologi)",
        rating: "4.9 (1.2rb)",
        status: "Online sekarang",
        avatarUrl: ASSETS.doctorNadiaAvatar,
      },
    },
  },
  {
    id: "live-4",
    sender: "user",
    senderName: "Amanda",
    time: "10:15 WIB",
    text: "Dokter AI, ini foto resep dari klinik kemarin dan hasil lab darah rutin terakhir saya. Tolong dicek apakah obatnya aman dikonsumsi bersamaan?",
    attachment: {
      fileName: "Hasil_Lab_&_Resep_Klinik.pdf",
      fileSize: "2.4 MB",
      labId: "lab-normal-main",
    },
  },
  {
    id: "live-5",
    sender: "ai",
    senderName: "Dr. AI Klinis MedAI",
    time: "10:15 WIB",
    text: "Dokumen berhasil dipindai melalui sistem optical character recognition berstandar medis. Berikut rekapitulasi data biomarker serta telaah farmakologi klinis:",
    labOcrCard: {
      accuracy: "Analisis AI OCR Resep & Hasil Lab (Akurasi 98.4%)",
      title: "Hasil Ekstraksi Resep & Uji Laboratorium",
      subtitle: "Pemeriksaan darah rutin terverifikasi klinis.",
      biomarkers: [
        { name: "Hemoglobin (Hb)", value: "12.8 g/dL", ref: "Ref: 12.0 - 15.5 g/dL" },
        { name: "Leukosit (WBC)", value: "7.200 /µL", ref: "Ref: 4.500 - 11.000 /µL" },
      ],
      prescriptions: [
        { name: "Paracetamol 500mg", dosage: "Dosis: 3 x 1 tablet sesudah makan", category: "Analgesik" },
        { name: "Ibuprofen 400mg", dosage: "Dosis: 1 tablet bila nyeri tak reda (p.r.n)", category: "NSAID" },
        { name: "Sumatriptan 50mg", dosage: "Dosis: Terapi migrain akut (bila dianjurkan spesialis)", category: "Spesifik Migrain" },
      ],
      warningTitle: "Peringatan Interaksi & Lambung Cerdas",
      warningText:
        "Hindari mengonsumsi Ibuprofen bersamaan dengan Paracetamol pada waktu yang sama tanpa jeda, serta perhatikan riwayat maag Anda. Ibuprofen wajib diminum segera setelah makan kenyang untuk meminimalkan iritasi asam lambung.",
      integratedRecommendation:
        "Hasil tes darah Anda menunjukkan tidak adanya tanda infeksi sistemik aktif (leukosit normal). Terapi awal analgesik dapat dilanjutkan dengan pengawasan dokter saraf pada sesi telekonsultasi hari ini.",
    },
  },
];

export const INITIAL_LAB_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "wbc-1",
    sender: "ai",
    senderName: "Dr. MedAI",
    time: "10:42 WIB",
    text: "Halo Pak Budi, saya telah meninjau hasil laboratorium Hematologi Rutin terbaru Anda dari Klinik Diagnostika Medika.",
    labHighlightCard: {
      title: "Fokus Hasil: Leukosit Tinggi",
      body: "Nilai Leukosit (Sel Darah Putih) Anda tercatat di angka 14.800 /µL (ambang normal: 4.500 – 11.000 /µL). Peningkatan ini menunjukkan respons alami sistem imun tubuh yang sedang aktif menghadapi kemungkinan inflamasi atau reaksi infeksi ringan.",
      subMeta: "Hb: 13.8 g/dL (Normal) · Trombosit: 260.000 /µL (Normal)",
    },
    triageChecklist: true,
  },
  {
    id: "wbc-2",
    sender: "user",
    senderName: "Pak Budi",
    time: "10:44 WIB",
    text: "Beberapa hari terakhir tenggorokan memang agak nyeri dan badan terasa agak sumer/hangat saat malam hari, Dok. Apakah angka 14.800 ini berbahaya?",
  },
  {
    id: "wbc-3",
    sender: "ai",
    senderName: "Dr. MedAI",
    time: "10:45 WIB",
    text: "Terima kasih atas rinciannya, Pak Budi. Gejala nyeri tenggorokan dan suhu tubuh hangat (demam subfebris) sangat berkorelasi dengan kenaikan leukosit. Kondisi ini adalah respon alami tubuh terhadap faringitis atau infeksi saluran pernapasan atas (ISPA).",
    actionGuidelines: {
      urgencyTitle: "Tingkat Urgensi: Terpantau (Bukan Gawat Darurat)",
      urgencyDesc:
        "Kondisi ini umumnya dapat pulih dengan tatalaksana suportif yang tepat dan istirahat optimal.",
      steps: [
        {
          title: "Hidrasi Intensif",
          desc: "Minum air hangat minimal 2.5 liter per hari untuk melancarkan sirkulasi dan imunitas mukosa.",
        },
        {
          title: "Istirahat Cukup",
          desc: "Hindari aktivitas fisik berat 1-2 hari ke depan untuk memberi energi pada sel imun tubuh.",
        },
        {
          title: "Tanda Bahaya (Kapan ke Dokter)",
          desc: "Bila demam >38.5°C atau nyeri menelan bertahan lebih dari 3 hari, periksakan ke dokter untuk evaluasi resep.",
        },
        {
          title: "Pemeriksaan Ulang Darah",
          desc: "Evaluasi ulang hematologi rutin disarankan 5–7 hari setelah gejala mereda untuk memastikan leukosit kembali normal.",
        },
      ],
      specialistName: "dr. Hendra, Sp.PD",
      specialistSubtitle: "Siap telekonsultasi penyakit dalam hari ini",
    },
  },
];

export const INITIAL_HEALTH_BRIEF: PersonalHealthBriefState = {
  mainComplaint:
    "Nyeri kepala berdenyut dominan di pelipis kanan (suspek migrain tanpa aura) disertai peningkatan Leukosit pada hasil lab terbaru.",
  timeline:
    "Dimulai 2–3 hari lalu dengan pusing ringan & suhu subfebris 37.8°C; memberat pagi ini dengan mual ringan serta hasil lab 16 Okt 2024.",
  accompanyingSymptoms: [
    "Sensitif terhadap cahaya terang / layar (fotofobia)",
    "Mual ringan di pagi hari",
    "Tenggorokan agak kering & badan pegal linu",
    "Suhu tubuh terpantau 37.8°C (subfebris)",
  ],
  triggers: [
    "Paparan layar monitor/HP dalam durasi lama",
    "Pencahayaan ruangan lampu neon yang terang",
    "Kurang istirahat & jeda hidrasi di jam kerja",
  ],
  actionsTakenNotes:
    "Istirahat di ruang redup 30 menit, kompres dingin di pelipis, serta pemantauan suhu berkala.",
  questions: [
    {
      id: "q-1",
      priority: "Tinggi",
      checked: false,
      question:
        "Dengan nilai Leukosit 14.800 /µL dan LED 22 mm/jam, apakah diperlukan pemeriksaan lanjutan (seperti CRP) untuk memastikan sumber infeksi?",
      reason:
        "Nilai leukosit berada di atas rentang normal (4.500–11.000 /µL) dan berkorelasi dengan keluhan tenggorokan serta suhu subfebris.",
    },
    {
      id: "q-2",
      priority: "Tinggi",
      checked: false,
      question:
        "Apakah nyeri kepala berdenyut sebelah dengan fotofobia ini memerlukan terapi spesifik migrain (Sumatriptan 50mg) atau cukup analgesik?",
      reason:
        "Resep klinik sebelumnya mencantumkan Paracetamol, Ibuprofen, dan Sumatriptan; perlu arahan dokter untuk kombinasi atau urutan pemakaian paling aman.",
    },
    {
      id: "q-3",
      priority: "Tinggi",
      checked: false,
      question:
        "Bagaimana jeda konsumsi yang aman antara Paracetamol 500mg dan Ibuprofen 400mg mengingat sempat ada keluhan mual?",
      reason:
        "NSAID seperti Ibuprofen berisiko mengiritasi lambung apabila dikonsumsi bersamaan atau saat kondisi perut belum terisi.",
    },
    {
      id: "q-4",
      priority: "Sedang",
      checked: false,
      question:
        "Tanda bahaya spesifik apa yang harus membuat saya segera kembali ke klinik atau IGD dalam 48 jam ke depan?",
      reason:
        "Membantu memastikan batas aman observasi mandiri di rumah dibanding kebutuhan penanganan medis lanjutan.",
    },
  ],
  doctorNotes: "",
  consultationMode: false,
  lastUpdated: "16 Okt 2024 · Tersinkron otomatis",
};

