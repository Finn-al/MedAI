import React, { useState } from "react";
import { INITIAL_TRIAGE_PREVIEWS } from "../data/initialData";
import { LabReport, PersonalHealthBriefState, TriagePreview } from "../types/medai";

interface DashboardViewProps {
  labReports: LabReport[];
  hydrationLiters: number;
  onAddHydration: () => void;
  medReminderTaken: boolean;
  onToggleMedReminder: () => void;
  onOpenUploadModal: () => void;
  onOpenLabDetail: (labId: string) => void;
  onStartConsultationWithPrompt: (promptText: string) => void;
  healthBrief: PersonalHealthBriefState;
  onToggleConsultationMode: () => void;
  onOpenHealthBrief: () => void;
  onCopyBrief: () => void;
  onDownloadBriefMd: () => void;
  onNotify: (msg: string) => void;
}

const SPECIALTY_TOPICS = [
  { id: "All Topics", label: "All Topics", icon: "check" },
  { id: "Internal Medicine", label: "Internal Medicine", icon: "medical_services" },
  { id: "Cardiology", label: "Cardiology", icon: "favorite" },
  { id: "Nutrition", label: "Nutrition", icon: "nutrition" },
  { id: "Sleep Health", label: "Sleep Health", icon: "bedtime" },
  { id: "Neurology", label: "Neurology", icon: "neurology" },
];

const QUICK_SYMPTOM_CHIPS = [
  { label: "Dull chest tightness", topic: "Cardiology" },
  { label: "Persistent migraine (3 days)", topic: "Neurology" },
  { label: "Post-meal bloating", topic: "Nutrition" },
  { label: "Flu & fever 38.2°C", topic: "Internal Medicine" },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  labReports,
  hydrationLiters,
  onAddHydration,
  medReminderTaken,
  onToggleMedReminder,
  onOpenUploadModal,
  onOpenLabDetail,
  onStartConsultationWithPrompt,
  healthBrief,
  onToggleConsultationMode,
  onOpenHealthBrief,
  onCopyBrief,
  onDownloadBriefMd,
  onNotify,
}) => {
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [selectedSymptom, setSelectedSymptom] = useState("Persistent migraine (3 days)");
  const [triagePreview, setTriagePreview] = useState<TriagePreview>(
    INITIAL_TRIAGE_PREVIEWS["Persistent migraine (3 days)"]
  );
  const [isLoadingTriage, setIsLoadingTriage] = useState(false);
  const [showAllLabs, setShowAllLabs] = useState(false);

  const hydrationPct = Math.min(100, Math.round((hydrationLiters / 2.5) * 100));

  const handleSelectSymptom = async (symptom: string) => {
    setSelectedSymptom(symptom);
    if (INITIAL_TRIAGE_PREVIEWS[symptom]) {
      setTriagePreview(INITIAL_TRIAGE_PREVIEWS[symptom]);
    }
    setIsLoadingTriage(true);
    try {
      const res = await fetch("/api/ai/triage-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptom, specialty: selectedTopic }),
      });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data?.error || "Gagal memperbarui pratinjau triage AI.");
        return;
      }
      if (data.title && data.steps) {
        setTriagePreview(data as TriagePreview);
      }
    } catch {
      onNotify("Gagal terhubung ke layanan AI.");
    } finally {
      setIsLoadingTriage(false);
    }
  };

  const handleDownloadLab = (report: LabReport) => {
    const content = [
      `MEDAI HEALTH WORKSPACE — RINGKASAN HASIL LAB`,
      `Kode Uji: ${report.testCode}`,
      `Judul: ${report.title}`,
      `Klinik: ${report.clinicName}`,
      `Tanggal: ${report.testDate}`,
      `Status: ${report.statusHeadline}`,
      ``,
      `RINGKASAN KLINIS AI:`,
      report.summaryText,
      ``,
      `BIOMARKER:`,
      ...report.biomarkers.map(
        (b) => `- ${b.name}: ${b.value} ${b.unit} (Rujukan: ${b.referenceRange}) [${b.statusLabel}]`
      ),
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.fileName.replace(/\.[^/.]+$/, "")}_ringkasan.txt`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Mengunduh ringkasan ${report.fileName}`);
  };

  const visibleLabs = showAllLabs ? labReports : labReports.slice(0, 2);

  return (
    <div className="flex flex-col gap-6">
      {/* Specialty Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {SPECIALTY_TOPICS.map((topic) => {
          const active = selectedTopic === topic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopic(topic.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold shrink-0 whitespace-nowrap transition-all active:scale-95 ${
                active
                  ? "bg-primary text-on-primary shadow-sm"
                  : "bg-surface-container-lowest text-on-surface-variant border border-outline-variant/30 hover:bg-surface-container-low"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {active ? "check" : topic.icon}
              </span>
              <span>{topic.label}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop 12-Col / Mobile Stack Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Column (7 cols on desktop) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Vitals & Activity Bento Grid */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">ecg_heart</span>
                <h2 className="font-display text-lg font-semibold text-on-surface">
                  Vitals &amp; Activity
                </h2>
              </div>
              <span className="text-xs text-primary font-medium tabular-nums">
                HealthKit Sync · Hari Ini
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3">
              {/* Wellness Index */}
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/25 shadow-xs flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-on-surface-variant">Wellness Index</span>
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                </div>
                <div>
                  <div className="flex items-baseline gap-1 tabular-nums">
                    <span className="font-display text-2xl font-bold text-on-surface">88</span>
                    <span className="text-xs text-on-surface-variant">/100</span>
                  </div>
                  <span className="text-[11px] font-semibold text-primary tabular-nums">
                    +4% vs last week
                  </span>
                </div>
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full" style={{ width: "88%" }} />
                </div>
              </div>

              {/* Resting Heart Rate */}
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/25 shadow-xs flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-on-surface-variant">Heart Rate</span>
                  <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    Sinus
                  </span>
                </div>
                <div>
                  <div className="flex items-baseline gap-1 tabular-nums">
                    <span className="font-display text-2xl font-bold text-on-surface">68</span>
                    <span className="text-xs text-on-surface-variant">bpm</span>
                  </div>
                  <span className="text-[11px] text-on-surface-variant tabular-nums">
                    Range 60–100
                  </span>
                </div>
                <svg className="w-full h-4 text-emerald-600 dark:text-emerald-400" fill="none" preserveAspectRatio="none" viewBox="0 0 100 20">
                  <path
                    d="M0,10 L25,10 L30,3 L35,17 L40,6 L45,14 L50,10 L100,10"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              {/* Sleep Quality */}
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/25 shadow-xs flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-on-surface-variant">Sleep Rest</span>
                  <span className="material-symbols-outlined text-tertiary text-[18px]">nights_stay</span>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-on-surface tabular-nums">
                    7h 45m
                  </div>
                  <span className="text-[11px] text-on-surface-variant tabular-nums">
                    Deep: 2h 10m (28%)
                  </span>
                </div>
                <div className="flex gap-0.5 h-1.5 w-full rounded-full overflow-hidden bg-surface-container">
                  <div className="bg-tertiary w-1/4" />
                  <div className="bg-tertiary-fixed-dim w-1/2" />
                  <div className="bg-secondary-fixed-dim w-1/4" />
                </div>
              </div>

              {/* Hydration */}
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/25 shadow-xs flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-on-surface-variant">Hydration</span>
                  <button
                    type="button"
                    onClick={onAddHydration}
                    title="Tambah +250ml"
                    className="text-[11px] font-semibold text-primary hover:underline flex items-center gap-0.5"
                  >
                    +250ml
                  </button>
                </div>
                <div>
                  <div className="flex items-baseline gap-1 tabular-nums">
                    <span className="font-display text-2xl font-bold text-on-surface">
                      {hydrationLiters.toFixed(1)}
                    </span>
                    <span className="text-xs text-on-surface-variant">/ 2.5L</span>
                  </div>
                  <span className="text-[11px] text-primary font-medium tabular-nums">
                    {hydrationPct}% Completed
                  </span>
                </div>
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full transition-all duration-300"
                    style={{ width: `${hydrationPct}%` }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* AI Clinical Copilot Workspace */}
          <section className="bg-surface-container-lowest rounded-xl p-5 border border-outline-variant/25 shadow-xs flex flex-col gap-4">
            <div className="flex items-start gap-3 p-3.5 bg-surface-container-low rounded-xl">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0 text-on-primary shadow-xs">
                <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                  smart_toy
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display text-base font-semibold text-on-surface truncate">
                    AI Clinical Copilot
                  </h3>
                  <span className="material-symbols-outlined text-[16px] text-tertiary">
                    verified_user
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Ready to evaluate symptoms with structured clinical triage protocols.
                </p>
              </div>
            </div>

            {/* Quick Action Prompt Chips */}
            <div className="flex flex-col gap-2">
              <span className="text-xs text-on-surface-variant font-medium">
                Common Inquiries &amp; Symptoms
              </span>
              <div className="flex gap-2 overflow-x-auto no-scrollbar py-0.5">
                {QUICK_SYMPTOM_CHIPS.map((item) => {
                  const isActive = selectedSymptom === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleSelectSymptom(item.label)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium shrink-0 whitespace-nowrap flex items-center gap-1.5 transition-all active:scale-95 ${
                        isActive
                          ? "bg-primary text-on-primary shadow-xs"
                          : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[14px] ${
                          isActive ? "text-on-primary" : "text-primary"
                        }`}
                      >
                        {isActive ? "check_circle" : "add_circle"}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Structured Diagnostic Preview */}
            <div className="bg-surface-container-low/80 rounded-xl p-4 flex flex-col gap-3 border border-outline-variant/20">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-tertiary flex items-center gap-1 font-semibold">
                    <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
                    <span>Clinical Triage Preview</span>
                  </span>
                  <span className="text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-900/40 px-2.5 py-0.5 rounded-md">
                    {isLoadingTriage ? "Updating..." : triagePreview.urgency}
                  </span>
                </div>
                <h4 className="font-display text-lg font-semibold text-on-surface">
                  {triagePreview.title}
                </h4>
              </div>

              <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/20 flex flex-col gap-1">
                <span className="text-xs text-on-surface-variant font-medium">
                  Diagnostic Rationale
                </span>
                <p className="text-sm text-on-surface leading-relaxed">{triagePreview.rationale}</p>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs text-on-surface-variant font-semibold">
                  Recommended Protocol:
                </span>
                <ul className="flex flex-col gap-1.5 text-sm text-on-surface">
                  {triagePreview.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-[16px] mt-0.5 shrink-0">
                        check_circle
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onStartConsultationWithPrompt(selectedSymptom)}
                className="w-full mt-1 bg-primary hover:bg-primary-container text-on-primary py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.99]"
              >
                <span className="material-symbols-outlined text-[18px]">forum</span>
                <span>Start Live AI Consultation</span>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column (5 cols on desktop) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Personal Health Brief Summary Panel */}
          <section className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/25 shadow-xs flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <span className="material-symbols-outlined text-[17px]">summarize</span>
                  <span>Personal Health Brief</span>
                </div>
                <h3 className="font-display text-base font-bold text-on-surface mt-0.5">
                  Ringkasan Siap Konsultasi
                </h3>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={healthBrief.consultationMode}
                onClick={onToggleConsultationMode}
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 shrink-0 transition-colors ${
                  healthBrief.consultationMode
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface-container-low text-on-surface border-outline-variant/30 hover:bg-surface-container"
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">checklist</span>
                <span>Mode Konsultasi</span>
              </button>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
              <strong className="text-on-surface font-semibold">Keluhan:</strong>{" "}
              {healthBrief.mainComplaint}
            </p>

            <div className="flex items-center justify-between text-xs bg-surface-container-low/80 px-3 py-2 rounded-lg tabular-nums">
              <span className="text-on-surface-variant">
                {healthBrief.questions.length} Pertanyaan Prioritas ·{" "}
                {healthBrief.questions.filter((q) => q.checked).length} Terbahas
              </span>
              <button
                type="button"
                onClick={onOpenHealthBrief}
                className="text-primary font-semibold hover:underline flex items-center gap-0.5 shrink-0"
              >
                <span>Buka Panel</span>
                <span className="material-symbols-outlined text-[15px]">chevron_right</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onCopyBrief}
                className="py-2 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px] text-primary">
                  content_copy
                </span>
                <span>Salin Brief</span>
              </button>
              <button
                type="button"
                onClick={onDownloadBriefMd}
                className="py-2 px-3 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px] text-tertiary">
                  download
                </span>
                <span>Unduh .md</span>
              </button>
            </div>

            <p className="text-[11px] text-on-surface-variant leading-snug pt-1 border-t border-outline-variant/20">
              Membantu persiapan konsultasi &amp; catatan personal, bukan pengganti diagnosis dokter.
            </p>
          </section>

          {/* Clinical Alerts & Schedule */}
          <section className="flex flex-col gap-3">
            <h3 className="font-display text-lg font-semibold text-on-surface">
              Clinical Alerts &amp; Schedule
            </h3>

            <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/25 shadow-xs flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-on-secondary-container">
                <span className="material-symbols-outlined text-[20px]">air</span>
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-on-surface truncate">
                    Seasonal Allergy Warning
                  </span>
                  <span className="text-xs text-amber-700 dark:text-amber-300 font-semibold shrink-0">
                    Index: High
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant truncate mt-0.5">
                  Elevated oak &amp; cedar pollen today. Keep inhaler on hand.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/25 shadow-xs flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 text-on-primary-fixed">
                <span className="material-symbols-outlined text-[20px]">medication</span>
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-semibold truncate ${
                      medReminderTaken
                        ? "line-through text-on-surface-variant"
                        : "text-on-surface"
                    }`}
                  >
                    Medication Reminder
                  </span>
                  <span className="text-xs text-primary font-semibold tabular-nums shrink-0">
                    12:30 PM
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant truncate mt-0.5">
                  Vitamin D3 (2000 IU) + Omega-3 EPA/DHA with meal.
                </p>
              </div>
              <button
                type="button"
                aria-label="Mark medication as taken"
                onClick={onToggleMedReminder}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                  medReminderTaken
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-primary hover:bg-primary hover:text-on-primary"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">done</span>
              </button>
            </div>
          </section>

          {/* Riwayat Hasil Lab & Biomarker Section */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  vital_signs
                </span>
                <h3 className="font-display text-lg font-semibold text-on-surface truncate">
                  Riwayat Hasil Lab &amp; Biomarker
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAllLabs((v) => !v)}
                className="text-xs text-primary font-semibold hover:underline flex items-center gap-0.5 shrink-0 whitespace-nowrap"
              >
                <span>
                  {showAllLabs ? "Tampilkan Ringkas" : `Lihat Semua (${labReports.length})`}
                </span>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
            </div>

            {/* Upload Lab CTA Box */}
            <div
              onClick={onOpenUploadModal}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onOpenUploadModal();
              }}
              className="bg-surface-container-lowest border-2 border-dashed border-primary/40 hover:border-primary p-4 rounded-xl shadow-xs transition-all hover:bg-surface-container-low/50 group cursor-pointer flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed/40 text-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[24px]">upload_file</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                      Unggah Hasil Lab Baru
                    </span>
                    <span className="text-[11px] font-semibold text-primary">AI OCR</span>
                  </div>
                  <p className="text-xs text-on-surface-variant truncate">
                    Klik untuk unggah PDF / Foto hasil lab &amp; resep dokter
                  </p>
                </div>
              </div>
              <span className="shrink-0 bg-primary text-on-primary group-hover:bg-primary-container px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 shadow-xs whitespace-nowrap">
                <span className="material-symbols-outlined text-[16px]">add</span>
                <span>Upload Lab</span>
              </span>
            </div>

            {/* Lab Report Cards */}
            {visibleLabs.map((report) => {
              const isAbnormal = report.overallStatus === "abnormal";
              const keyBiomarkers = report.biomarkers.slice(0, 2);

              return (
                <div
                  key={report.id}
                  className="bg-surface-container-lowest p-4 rounded-xl shadow-xs border border-outline-variant/25 flex flex-col gap-3.5"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                          isAbnormal
                            ? "bg-error-container text-on-error-container"
                            : "bg-surface-container-low text-primary"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[22px]">
                          {isAbnormal ? "clinical_notes" : "picture_as_pdf"}
                        </span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold text-on-surface truncate">
                          {report.fileName}
                        </span>
                        <span className="text-xs text-on-surface-variant truncate tabular-nums">
                          {report.testDate} · {report.clinicName}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold shrink-0 ${
                        isAbnormal
                          ? "text-error"
                          : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {isAbnormal ? "warning" : "verified"}
                      </span>
                      <span>{isAbnormal ? "Perhatian Medis" : "AI OCR Verified"}</span>
                    </span>
                  </div>

                  {/* Biomarker Mini Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {keyBiomarkers.map((bio) => (
                      <div
                        key={bio.id}
                        className="bg-surface-container-low/75 rounded-lg p-3 flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs text-on-surface-variant font-medium truncate">
                            {bio.name}
                          </span>
                          <span
                            className={`text-[11px] font-semibold shrink-0 ${
                              bio.status === "abnormal"
                                ? "text-error"
                                : bio.status === "watch"
                                ? "text-amber-700 dark:text-amber-300"
                                : "text-emerald-600 dark:text-emerald-400"
                            }`}
                          >
                            {bio.status === "abnormal"
                              ? "Tinggi"
                              : bio.status === "watch"
                              ? "Pantau"
                              : "Normal"}
                          </span>
                        </div>
                        <div className="my-1.5 flex items-baseline gap-1 tabular-nums">
                          <span
                            className={`font-display text-xl font-bold ${
                              bio.status === "abnormal" ? "text-error" : "text-on-surface"
                            }`}
                          >
                            {bio.value}
                          </span>
                          <span className="text-xs text-on-surface-variant">{bio.unit}</span>
                        </div>
                        <span className="text-[11px] text-on-surface-variant tabular-nums">
                          Ref: {bio.referenceRange}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* AI Insight */}
                  <div
                    className={`p-3 rounded-lg flex items-start gap-2 ${
                      isAbnormal ? "bg-error-container/30" : "bg-primary-fixed/25"
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${
                        isAbnormal ? "text-error" : "text-primary"
                      }`}
                    >
                      psychology
                    </span>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      <strong
                        className={`font-semibold ${isAbnormal ? "text-error" : "text-primary"}`}
                      >
                        AI Insight:
                      </strong>{" "}
                      {report.summaryText}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenLabDetail(report.id)}
                      className="flex-1 bg-surface-container hover:bg-surface-container-high text-primary text-xs py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors font-semibold whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[18px]">analytics</span>
                      <span>Detail Analisis Lab</span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Unduh ${report.fileName}`}
                      onClick={() => handleDownloadLab(report)}
                      className="w-10 h-10 rounded-lg bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">download</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </div>
    </div>
  );
};
