import React from "react";
import { AppTab } from "../types/medai";

interface PrototypePageProps {
  onOpenProject: (targetTab?: AppTab) => void;
}

const PROBLEMS = [
  {
    index: "01",
    title: "Bingung Kapan Harus ke Fasilitas Kesehatan",
    description:
      "Banyak pasien menunda pemeriksaan atau justru panik karena sulit membedakan keluhan ringan yang bisa dipantau di rumah dengan tanda bahaya yang memerlukan dokter segera.",
    impact: "Triage klinis awal membantu menentukan tingkat urgensi secara objektif.",
    icon: "emergency_share",
  },
  {
    index: "02",
    title: "Kesulitan Memahami Istilah & Penanganan Medis",
    description:
      "Angka laboratorium seperti leukosit, LED, maupun istilah obat dan aturan jeda konsumsi sering membingungkan pasien awam setelah menerima lembar hasil cetak.",
    impact: "Ekstraksi AI OCR menerjemahkan angka lab dan resep ke bahasa sehari-hari.",
    icon: "biotech",
  },
  {
    index: "03",
    title: "Ragu, Malu, atau Introvert Saat Bercerita",
    description:
      "Pasien yang pendiam atau membahas keluhan sensitif kerap merasa canggung saat bertatap muka langsung, sehingga informasi penting tertahan atau tidak tersampaikan.",
    impact: "Ruang tanya jawab AI privat membantu menyusun narasi tanpa tekanan waktu.",
    icon: "psychology_alt",
  },
  {
    index: "04",
    title: "Persiapan Konsultasi & Catatan Belum Terstruktur",
    description:
      "Saat waktu konsultasi singkat, pasien mudah lupa kronologi gejala, obat yang sudah diminum, serta pertanyaan penting yang seharusnya dikonfirmasi ke dokter.",
    impact: "Personal Health Brief merangkum seluruh konteks dalam satu dokumen siap bawa.",
    icon: "assignment",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Kumpulkan Konteks Klinis",
    detail:
      "Isi skrining gejala mandiri, pantau tanda vital harian, atau unggah foto/PDF hasil lab & resep melalui pemindai AI OCR.",
    targetTab: "skrining" as AppTab,
    actionText: "Coba Skrining",
  },
  {
    step: "02",
    title: "Telaah & Konsultasi Privat AI",
    detail:
      "Diskusikan keluhan secara tenang lewat Live AI Consult atau tindak lanjuti nilai biomarker abnormal seperti leukosit tinggi.",
    targetTab: "ai-consultation" as AppTab,
    actionText: "Buka Live Chat",
  },
  {
    step: "03",
    title: "Susun Personal Health Brief",
    detail:
      "Sistem merangkum keluhan utama, linimasa, gejala penyerta, pemicu, obat, hasil lab, serta daftar pertanyaan prioritas beserta alasannya.",
    targetTab: "health-brief" as AppTab,
    actionText: "Lihat Brief",
  },
  {
    step: "04",
    title: "Mode Konsultasi & Tindak Lanjut",
    detail:
      "Aktifkan Mode Konsultasi untuk mencentang pertanyaan di ruang dokter, mencatat arahan medis, dan mengunduh ringkasan .md.",
    targetTab: "jadwal" as AppTab,
    actionText: "Lihat Jadwal",
  },
];

export const PrototypePage: React.FC<PrototypePageProps> = ({ onOpenProject }) => {
  return (
    <div className="flex flex-col gap-12 lg:gap-16 pb-10">
      {/* Hero Section: Proposition + Brief Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-tertiary">
              <span>Konsep Prototipe MedAI</span>
              <span aria-hidden="true">·</span>
              <span>AI Health Assistant</span>
              <span aria-hidden="true">·</span>
              <span>Persiapan Konsultasi Medis</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-on-surface leading-[1.15] text-balance">
              Siapkan Konsultasi Medis Lebih Tenang, Jelas, dan Terstruktur.
            </h1>

            <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
              MedAI adalah asisten persiapan konsultasi dan pencatatan kesehatan personal berbasis AI
              untuk masyarakat Indonesia. Sebelum bertemu dokter, pasien dapat mengevaluasi gejala,
              memahami hasil lab lewat AI OCR, dan menyusun{" "}
              <strong className="font-semibold text-on-surface">Personal Health Brief</strong> yang
              siap dibawa ke ruang praktik.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenProject("ai-workspace")}
              className="px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-sm font-semibold flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Buka Halaman Project</span>
              <span className="material-symbols-outlined text-[19px]">arrow_forward</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenProject("health-brief")}
              className="px-5 py-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 hover:bg-surface-container-low text-on-surface text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[19px] text-primary">summarize</span>
              <span>Lihat Personal Health Brief</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-outline-variant/25">
            <div>
              <div className="font-display text-xl font-bold text-on-surface tabular-nums">
                4 Modul
              </div>
              <div className="text-xs text-on-surface-variant mt-0.5">
                Skrining, OCR Lab, Live Chat &amp; Tracker
              </div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-primary tabular-nums">
                1 Ringkasan
              </div>
              <div className="text-xs text-on-surface-variant mt-0.5">
                Personal Health Brief + Checklist Dokter
              </div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-tertiary tabular-nums">
                Salin / .md
              </div>
              <div className="text-xs text-on-surface-variant mt-0.5">
                Ekspor instan untuk arsip &amp; faskes
              </div>
            </div>
          </div>
        </div>

        {/* Right Hero Anchor: Live Clinical Brief Snapshot */}
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-xs">
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-outline-variant/20">
            <div>
              <div className="text-xs font-semibold text-primary">
                Pratinjau Output Utama
              </div>
              <h2 className="font-display text-lg font-bold text-on-surface mt-0.5">
                Personal Health Brief
              </h2>
            </div>
            <span className="text-xs font-mono tabular-nums text-on-surface-variant">
              Siap Konsultasi
            </span>
          </div>

          <div className="flex flex-col gap-3.5 text-xs">
            <div className="bg-surface-container-low/80 p-3 rounded-xl space-y-1">
              <span className="font-semibold text-on-surface-variant block">
                Keluhan Utama &amp; Linimasa
              </span>
              <p className="text-on-surface leading-relaxed font-medium">
                Nyeri kepala berdenyut pelipis kanan sejak 2–3 hari, suhu 37.8°C, disertai nilai
                Leukosit 14.800 /µL pada lab 16 Okt.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-surface-container-low/80 p-3 rounded-xl space-y-1">
                <span className="font-semibold text-on-surface-variant block">
                  Gejala &amp; Pemicu
                </span>
                <p className="text-on-surface">Fotofobia, mual ringan, paparan layar lama</p>
              </div>
              <div className="bg-surface-container-low/80 p-3 rounded-xl space-y-1">
                <span className="font-semibold text-on-surface-variant block">
                  Obat &amp; Lab Terkait
                </span>
                <p className="text-on-surface tabular-nums">
                  Paracetamol 500mg · Leukosit 14.800 /µL
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <span className="font-semibold text-on-surface block">
                Contoh Checklist Pertanyaan Prioritas:
              </span>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-container-low/60">
                <span className="material-symbols-outlined text-primary text-[18px] shrink-0">
                  check_box
                </span>
                <div>
                  <span className="font-semibold text-on-surface block">
                    Apakah perlu tes CRP lanjutan untuk Leukosit 14.800 /µL?
                  </span>
                  <span className="text-on-surface-variant">
                    Alasan: Memastikan fokus infeksi di balik suhu subfebris.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-container-low/60">
                <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                  check_box_outline_blank
                </span>
                <div>
                  <span className="font-semibold text-on-surface block">
                    Bagaimana jeda aman Paracetamol dan Ibuprofen bila mual?
                  </span>
                  <span className="text-on-surface-variant">
                    Alasan: Menghindari iritasi lambung akibat NSAID.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenProject("health-brief")}
            className="w-full py-2.5 px-4 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Coba Mode Konsultasi di Project</span>
            <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          </button>
        </div>
      </section>

      {/* Section 2: Masalah Nyata di Masyarakat Indonesia */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <span className="text-xs font-semibold text-primary">
            Latar Belakang Masalah di Indonesia
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface tracking-tight text-balance">
            Empat Hambatan Umum Pasien Sebelum &amp; Saat Konsultasi Medis
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROBLEMS.map((item) => (
            <article
              key={item.index}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant/25 p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                    {item.index}. Masalah Lapangan
                  </span>
                  <span className="material-symbols-outlined text-tertiary text-[20px]">
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-on-surface">
                  {item.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 text-xs text-primary font-medium">
                Solusi MedAI: {item.impact}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Solusi Alur Kerja AI Personal & Ringkasan Sistem */}
      <section id="alur-kerja" className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="text-xs font-semibold text-tertiary">
              Solusi Alur Kerja AI Personal
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface tracking-tight text-balance">
              Dari Keluhan Mentah Menjadi Ringkasan Konsultasi Siap Bawa
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenProject("ai-workspace")}
            className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Masuk ke Workspace Project</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((wf) => (
            <div
              key={wf.step}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant/25 p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <span className="font-display text-2xl font-bold text-primary tabular-nums">
                  {wf.step}
                </span>
                <h3 className="font-display text-base font-bold text-on-surface">
                  {wf.title}
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {wf.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenProject(wf.targetTab)}
                className="w-full py-2 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary text-xs font-semibold flex items-center justify-between transition-colors"
              >
                <span>{wf.actionText}</span>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Batas Peran & Primary Entry CTA */}
      <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
            <span className="material-symbols-outlined text-primary text-[18px]">shield</span>
            <span>Batas Peran &amp; Etika Klinis</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface">
            Pendamping Persiapan Konsultasi, Bukan Pengganti Dokter
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Seluruh fitur di dalam MedAI dirancang untuk membantu persiapan konsultasi, pemahaman
            istilah kesehatan, serta pencatatan kesehatan personal secara terstruktur—bukan
            pengganti diagnosis, resep, maupun keputusan medis dari dokter dan tenaga kesehatan
            berlisensi.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenProject("ai-workspace")}
          className="px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-sm font-semibold flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0"
        >
          <span>Buka Halaman Project</span>
          <span className="material-symbols-outlined text-[19px]">arrow_forward</span>
        </button>
      </section>
    </div>
  );
};
