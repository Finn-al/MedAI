import { useCallback, useEffect, useRef, useState } from "react";
import { ConsultationView } from "./components/ConsultationView";
import { DashboardView } from "./components/DashboardView";
import { HeaderAndNav } from "./components/HeaderAndNav";
import { LabDetailView } from "./components/LabDetailView";
import { LabUploadFlowModal } from "./components/LabUploadFlowModal";
import { PersonalHealthBriefView } from "./components/PersonalHealthBriefView";
import { PrototypePage } from "./components/PrototypePage";
import { ScheduleView } from "./components/ScheduleView";
import { ScreeningView } from "./components/ScreeningView";
import {
  INITIAL_AGENDAS,
  INITIAL_HABITS,
  INITIAL_HEALTH_BRIEF,
  INITIAL_LAB_CHAT_MESSAGES,
  INITIAL_LAB_REPORTS,
  INITIAL_LIVE_CHAT_MESSAGES,
} from "./data/initialData";
import {
  AgendaItem,
  AppTab,
  ChatMessage,
  HabitItem,
  LabReport,
  MainPage,
  PersonalHealthBriefState,
  ScreeningResult,
  UploadFlowStep,
} from "./types/medai";
import { buildHealthBriefMarkdown } from "./utils/healthBriefMarkdown";

const STORAGE_KEY = "medai_workspace_state_v1";

function loadStoredState<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEY}:${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [mainPage, setMainPage] = useState<MainPage>("prototipe");
  const [activeTab, setActiveTab] = useState<AppTab>("ai-workspace");
  const [isDark, setIsDark] = useState<boolean>(() => loadStoredState("isDark", false));
  const [uploadStep, setUploadStep] = useState<UploadFlowStep>("closed");

  const [labReports, setLabReports] = useState<LabReport[]>(() =>
    loadStoredState("labReports", INITIAL_LAB_REPORTS)
  );
  const [selectedLabId, setSelectedLabId] = useState<string>(INITIAL_LAB_REPORTS[0].id);

  const [hydrationLiters, setHydrationLiters] = useState<number>(() =>
    loadStoredState("hydrationLiters", 1.8)
  );
  const [medReminderTaken, setMedReminderTaken] = useState<boolean>(() =>
    loadStoredState("medReminderTaken", false)
  );

  const [agendas, setAgendas] = useState<AgendaItem[]>(() =>
    loadStoredState("agendas", INITIAL_AGENDAS)
  );
  const [habits, setHabits] = useState<HabitItem[]>(() =>
    loadStoredState("habits", INITIAL_HABITS)
  );

  const [healthBrief, setHealthBrief] = useState<PersonalHealthBriefState>(() =>
    loadStoredState("healthBrief", INITIAL_HEALTH_BRIEF)
  );

  const [consultMode, setConsultMode] = useState<"live" | "lab-followup">("live");
  const [liveMessages, setLiveMessages] = useState<ChatMessage[]>(() =>
    loadStoredState("liveMessages", INITIAL_LIVE_CHAT_MESSAGES)
  );
  const [labMessages, setLabMessages] = useState<ChatMessage[]>(() =>
    loadStoredState("labMessages", INITIAL_LAB_CHAT_MESSAGES)
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      window.localStorage.setItem(`${STORAGE_KEY}:isDark`, JSON.stringify(isDark));
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(`${STORAGE_KEY}:labReports`, JSON.stringify(labReports));
      window.localStorage.setItem(`${STORAGE_KEY}:hydrationLiters`, JSON.stringify(hydrationLiters));
      window.localStorage.setItem(`${STORAGE_KEY}:medReminderTaken`, JSON.stringify(medReminderTaken));
      window.localStorage.setItem(`${STORAGE_KEY}:agendas`, JSON.stringify(agendas));
      window.localStorage.setItem(`${STORAGE_KEY}:habits`, JSON.stringify(habits));
      window.localStorage.setItem(`${STORAGE_KEY}:healthBrief`, JSON.stringify(healthBrief));
      window.localStorage.setItem(`${STORAGE_KEY}:liveMessages`, JSON.stringify(liveMessages));
      window.localStorage.setItem(`${STORAGE_KEY}:labMessages`, JSON.stringify(labMessages));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    labReports,
    hydrationLiters,
    medReminderTaken,
    agendas,
    habits,
    healthBrief,
    liveMessages,
    labMessages,
  ]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const notify = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const handleOpenProject = useCallback((targetTab?: AppTab) => {
    setMainPage("project");
    if (targetTab) {
      setActiveTab(targetTab);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSelectMainPage = useCallback((page: MainPage) => {
    setMainPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleCopyBrief = useCallback(async () => {
    const md = buildHealthBriefMarkdown({
      brief: healthBrief,
      labReports,
      habits,
      hydrationLiters,
      medReminderTaken,
    });
    try {
      await navigator.clipboard.writeText(md);
      notify("Personal Health Brief berhasil disalin ke clipboard");
    } catch {
      notify("Gagal menyalin ke clipboard; gunakan tombol Unduh .md");
    }
  }, [healthBrief, labReports, habits, hydrationLiters, medReminderTaken, notify]);

  const handleDownloadBriefMd = useCallback(() => {
    const md = buildHealthBriefMarkdown({
      brief: healthBrief,
      labReports,
      habits,
      hydrationLiters,
      medReminderTaken,
    });
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateSlug = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `MedAI_Personal_Health_Brief_${dateSlug}.md`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Berkas Personal Health Brief (.md) berhasil diunduh");
  }, [healthBrief, labReports, habits, hydrationLiters, medReminderTaken, notify]);

  const handleToggleConsultationModeFromDashboard = useCallback(() => {
    setHealthBrief((prev) => {
      const next = !prev.consultationMode;
      notify(
        next
          ? "Mode Konsultasi diaktifkan — membuka panel checklist & catatan dokter"
          : "Mode Konsultasi dimatikan"
      );
      return { ...prev, consultationMode: next };
    });
    setActiveTab("health-brief");
  }, [notify]);

  const handleAddHydration = () => {
    setHydrationLiters((prev) => {
      const next = Math.min(2.5, Math.round((prev + 0.25) * 100) / 100);
      notify(
        next >= 2.5
          ? "Target hidrasi harian 2.5L tercapai!"
          : `Hidrasi ditambahkan (+250ml · Total ${next.toFixed(2)}L)`
      );
      return next;
    });
  };

  const handleToggleMedReminder = () => {
    setMedReminderTaken((prev) => {
      const next = !prev;
      notify(
        next
          ? "Pengingat Vitamin D3 + Omega-3 ditandai sudah diminum"
          : "Status pengingat obat dikembalikan"
      );
      return next;
    });
  };

  const handleToggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const completed = !h.completed;
        notify(
          completed
            ? `${h.name} ditandai sudah diminum`
            : `${h.name} dikembalikan ke daftar tunggu`
        );
        return { ...h, completed };
      })
    );
  };

  const handleAddAgenda = (newAgenda: Omit<AgendaItem, "id">) => {
    const created: AgendaItem = {
      ...newAgenda,
      id: `ag-${Date.now()}`,
    };
    setAgendas((prev) => [created, ...prev]);
    notify(`Jadwal ditambahkan: ${created.title}`);
  };

  const handleAppendMessage = useCallback(
    (mode: "live" | "lab-followup", msg: ChatMessage) => {
      if (mode === "live") {
        setLiveMessages((prev) => [...prev, msg]);
      } else {
        setLabMessages((prev) => [...prev, msg]);
      }
    },
    []
  );

  const triggerLiveConsultWithPrompt = async (promptText: string) => {
    setMainPage("project");
    setConsultMode("live");
    setActiveTab("ai-consultation");

    const trimmed = promptText.trim();
    if (!trimmed) return;

    const nowStr =
      new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB";

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      senderName: "Amanda",
      time: nowStr,
      text: trimmed,
    };

    const updatedHistory = [...liveMessages, userMsg];
    setLiveMessages(updatedHistory);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedHistory.map((m) => ({
            sender: m.sender,
            text: m.text,
          })),
          contextMode: "live",
          activeLab: labReports.find((r) => r.id === selectedLabId) ?? labReports[0],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menghubungi Dr. MedAI.");
      }
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        senderName: "Dr. AI Klinis MedAI",
        time:
          new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB",
        text: data.reply,
        urgencyNote: data.urgencyNote || undefined,
        actionSteps: Array.isArray(data.actionSteps) ? data.actionSteps : undefined,
      };
      setLiveMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Koneksi Dr. MedAI gagal.";
      notify(msg);
    }
  };

  const handleOpenLabDetail = (labId: string) => {
    setMainPage("project");
    setSelectedLabId(labId);
    setActiveTab("lab-detail");
  };

  const handleConsultFinding = (report: LabReport) => {
    setMainPage("project");
    setSelectedLabId(report.id);
    if (report.overallStatus === "abnormal") {
      setConsultMode("lab-followup");
      setActiveTab("ai-consultation");
    } else {
      triggerLiveConsultWithPrompt(
        `Dokter AI, tolong jelaskan hasil lab ${report.title} (${report.testCode}) saya yang baru saja dianalisis.`
      );
    }
  };

  const handleScheduleSpecialist = (doctorName: string, specialty: string) => {
    const created: AgendaItem = {
      id: `ag-${Date.now()}`,
      category: "doctor",
      categoryLabel: "Telekonsultasi Spesialis",
      dateNumber: 17,
      dateTimeLabel: "17 Okt, 10:00 WIB",
      title: `Telekonsultasi ${specialty}`,
      subtitle: "MedAI Telehealth · Video Konsultasi Terenkripsi",
      doctorName,
      doctorInitials: doctorName
        .replace(/^(Dr\.|dr\.)\s*/gi, "")
        .split(" ")
        .slice(0, 2)
        .map((s) => s[0])
        .join("")
        .toUpperCase(),
      statusBadge: "Terkonfirmasi",
      actionLabel: "Lihat Tiket & Rekomendasi",
      actionType: "ticket",
    };
    setAgendas((prev) => [created, ...prev]);
    notify(`Janji telekonsultasi dengan ${doctorName} ditambahkan ke Jadwal`);
  };

  const handleSaveScreeningToRecord = (result: ScreeningResult, category: string) => {
    const created: AgendaItem = {
      id: `ag-scr-${Date.now()}`,
      category: "screening",
      categoryLabel: `Rekam Skrining · ${category}`,
      dateNumber: 16,
      dateTimeLabel: `16 Okt, ${result.timestamp || "Hari ini"}`,
      title: `Hasil Skrining: ${result.differentialDiagnosis.slice(0, 56)}${
        result.differentialDiagnosis.length > 56 ? "..." : ""
      }`,
      subtitle: `${result.riskLevel} · Probabilitas ${result.probabilityPercent}%`,
      statusBadge: "Tersimpan di EHR",
      actionLabel: "Mulai Evaluasi",
      actionType: "screening",
    };
    setAgendas((prev) => [created, ...prev]);
    setHealthBrief((prev) => ({
      ...prev,
      mainComplaint: `${result.differentialDiagnosis} (${category}, ${result.riskLevel})`,
      timeline: result.summaryNote || prev.timeline,
      lastUpdated: `Diperbarui dari Skrining (${result.timestamp || "Hari ini"})`,
    }));
    notify("Hasil skrining disimpan ke Rekam Medis & Personal Health Brief");
  };

  const handleSaveLabToRecords = (report: LabReport) => {
    const created: AgendaItem = {
      id: `ag-lab-${Date.now()}`,
      category: "doctor",
      categoryLabel: "Rekam Lab Terverifikasi",
      dateNumber: 16,
      dateTimeLabel: report.testDate,
      title: `Tindak Lanjut ${report.title} (${report.testCode})`,
      subtitle: report.clinicName,
      statusBadge: report.overallStatus === "abnormal" ? "Perlu Konsultasi" : "Tersimpan",
      actionLabel: "Lihat Hasil Lab",
      actionType: "lab",
      linkedLabId: report.id,
    };
    setAgendas((prev) => [created, ...prev]);
    notify(`Laporan ${report.testCode} disinkronkan ke Rekam Medis & Jadwal`);
  };

  const handleScanComplete = (newReport: LabReport) => {
    setLabReports((prev) => [newReport, ...prev]);
    setSelectedLabId(newReport.id);
    setUploadStep("closed");
    setMainPage("project");
    setActiveTab("lab-detail");

    const flagged = newReport.biomarkers.filter((b) => b.status !== "normal");
    if (flagged.length > 0) {
      setHealthBrief((prev) => ({
        ...prev,
        questions: [
          {
            id: `q-ocr-${Date.now()}`,
            priority: "Tinggi",
            checked: false,
            question: `Pada laporan ${newReport.title}, parameter ${flagged
              .map((b) => `${b.name} (${b.value} ${b.unit})`)
              .join(", ")} berada di luar rentang normal—tindak lanjut apa yang perlu diprioritaskan?`,
            reason: `Terdeteksi otomatis oleh AI OCR pada berkas ${newReport.fileName}.`,
          },
          ...prev.questions,
        ],
        lastUpdated: `Tersinkron dengan ${newReport.fileName}`,
      }));
    }

    notify(`AI OCR selesai: ${newReport.biomarkers.length} biomarker diekstrak`);
  };

  const activeLab = labReports.find((r) => r.id === selectedLabId) ?? labReports[0];

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body antialiased transition-colors duration-200">
      <HeaderAndNav
        mainPage={mainPage}
        onSelectMainPage={handleSelectMainPage}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenUploadModal={() => {
          setMainPage("project");
          setUploadStep("upload-modal");
        }}
        labCount={labReports.length}
        briefQuestionCount={healthBrief.questions.length}
      />

      <main
        className={
          mainPage === "prototipe"
            ? "pt-14 lg:pt-16 pb-12 min-h-screen bg-surface"
            : "pt-14 lg:pt-16 pb-20 lg:pb-8 lg:pl-64 min-h-screen bg-surface"
        }
      >
        <div
          className={
            mainPage === "prototipe"
              ? "max-w-6xl mx-auto px-4 sm:px-6 py-6 lg:py-10"
              : "max-w-7xl mx-auto px-4 lg:px-6 py-5 lg:py-6"
          }
        >
          {mainPage === "prototipe" ? (
            <PrototypePage onOpenProject={handleOpenProject} />
          ) : (
            <>
              {activeTab === "ai-workspace" && (
                <DashboardView
                  labReports={labReports}
                  hydrationLiters={hydrationLiters}
                  onAddHydration={handleAddHydration}
                  medReminderTaken={medReminderTaken}
                  onToggleMedReminder={handleToggleMedReminder}
                  onOpenUploadModal={() => setUploadStep("upload-modal")}
                  onOpenLabDetail={handleOpenLabDetail}
                  onStartConsultationWithPrompt={triggerLiveConsultWithPrompt}
                  healthBrief={healthBrief}
                  onToggleConsultationMode={handleToggleConsultationModeFromDashboard}
                  onOpenHealthBrief={() => setActiveTab("health-brief")}
                  onCopyBrief={handleCopyBrief}
                  onDownloadBriefMd={handleDownloadBriefMd}
                  onNotify={notify}
                />
              )}

              {activeTab === "health-brief" && (
                <PersonalHealthBriefView
                  brief={healthBrief}
                  onUpdateBrief={setHealthBrief}
                  labReports={labReports}
                  habits={habits}
                  hydrationLiters={hydrationLiters}
                  medReminderTaken={medReminderTaken}
                  onOpenLabDetail={handleOpenLabDetail}
                  onOpenConsultation={() => {
                    setConsultMode("live");
                    setActiveTab("ai-consultation");
                  }}
                  onNotify={notify}
                />
              )}

              {activeTab === "ai-consultation" && (
                <ConsultationView
                  mode={consultMode}
                  onChangeMode={setConsultMode}
                  liveMessages={liveMessages}
                  labMessages={labMessages}
                  onAppendMessage={handleAppendMessage}
                  activeLab={activeLab}
                  onOpenUploadModal={() => setUploadStep("upload-modal")}
                  onOpenLabDetail={handleOpenLabDetail}
                  onScheduleTeleconsult={handleScheduleSpecialist}
                  onSaveEhr={(noteTitle) => {
                    setAgendas((prev) => [
                      {
                        id: `ag-ehr-${Date.now()}`,
                        category: "doctor",
                        categoryLabel: "Catatan Konsultasi AI",
                        dateNumber: 16,
                        dateTimeLabel: "16 Okt, Hari Ini",
                        title: noteTitle,
                        subtitle: "Rekam Medis Terstruktur (FHIR R4)",
                        statusBadge: "Tersimpan",
                        actionLabel: "Lihat Tiket & Rekomendasi",
                        actionType: "ticket",
                      },
                      ...prev,
                    ]);
                    notify("Ringkasan konsultasi tersimpan ke Rekam Medis");
                  }}
                  onNotify={notify}
                />
              )}

              {activeTab === "skrining" && (
                <ScreeningView
                  onSaveToRecord={handleSaveScreeningToRecord}
                  onConsultDoctor={(summaryPrompt) => triggerLiveConsultWithPrompt(summaryPrompt)}
                  onNotify={notify}
                />
              )}

              {activeTab === "jadwal" && (
                <ScheduleView
                  agendas={agendas}
                  habits={habits}
                  labReports={labReports}
                  onToggleHabit={handleToggleHabit}
                  onStartScreening={() => setActiveTab("skrining")}
                  onOpenLabDetail={handleOpenLabDetail}
                  onAddAgenda={handleAddAgenda}
                  onNotify={notify}
                />
              )}

              {activeTab === "lab-detail" && (
                <LabDetailView
                  reports={labReports}
                  selectedReportId={selectedLabId}
                  onSelectReport={setSelectedLabId}
                  onBack={() => setActiveTab("ai-workspace")}
                  onConsultFinding={handleConsultFinding}
                  onScheduleSpecialist={handleScheduleSpecialist}
                  onSaveToRecords={handleSaveLabToRecords}
                  onOpenUploadModal={() => setUploadStep("upload-modal")}
                  onNotify={notify}
                />
              )}
            </>
          )}
        </div>
      </main>

      <LabUploadFlowModal
        step={uploadStep}
        onChangeStep={setUploadStep}
        onScanComplete={handleScanComplete}
        onNotify={notify}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 max-w-sm bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-xl border border-outline-variant/20 flex items-center gap-2.5 text-xs font-medium"
        >
          <span className="material-symbols-outlined text-primary-fixed text-[18px] shrink-0">
            check_circle
          </span>
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            aria-label="Tutup notifikasi"
            onClick={() => setToastMessage(null)}
            className="opacity-75 hover:opacity-100"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      )}
    </div>
  );
}
