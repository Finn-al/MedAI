import { HabitItem, LabReport, PersonalHealthBriefState } from "../types/medai";

export function buildHealthBriefMarkdown(params: {
  brief: PersonalHealthBriefState;
  labReports: LabReport[];
  habits: HabitItem[];
  hydrationLiters: number;
  medReminderTaken: boolean;
}): string {
  const { brief, labReports, habits, hydrationLiters, medReminderTaken } = params;

  const takenMeds = habits.filter((h) => h.completed).map((h) => h.name);
  const pendingMeds = habits.filter((h) => !h.completed).map((h) => h.name);

  const labLines = labReports.map((lab) => {
    const keyBiomarkers = lab.biomarkers
      .filter((b) => b.status !== "normal")
      .map((b) => `${b.name}: ${b.value} ${b.unit} (${b.statusLabel})`);
    const detail =
      keyBiomarkers.length > 0
        ? keyBiomarkers.join("; ")
        : `${lab.biomarkers.length} parameter dalam batas normal`;
    return `- **${lab.title}** (${lab.testCode}, ${lab.clinicName}, ${lab.testDate}): ${detail}`;
  });

  const questionLines = brief.questions.map(
    (q, idx) =>
      `${idx + 1}. [${q.checked ? "x" : " "}] **(${q.priority}) ${q.question}**\n   - *Alasan relevan:* ${q.reason}`
  );

  return [
    `# Personal Health Brief — MedAI`,
    ``,
    `**Pasien:** Amanda Putri (29 Tahun · Gol. O+)`,
    `**Diperbarui:** ${brief.lastUpdated}`,
    `**Mode:** ${brief.consultationMode ? "Mode Konsultasi Aktif" : "Persiapan Konsultasi"}`,
    ``,
    `---`,
    ``,
    `## 1. Keluhan Utama & Linimasa`,
    `- **Keluhan Utama:** ${brief.mainComplaint}`,
    `- **Linimasa:** ${brief.timeline}`,
    ``,
    `## 2. Gejala Penyerta & Pemicu`,
    `### Gejala Penyerta`,
    ...brief.accompanyingSymptoms.map((s) => `- ${s}`),
    ``,
    `### Pemicu yang Teridentifikasi`,
    ...brief.triggers.map((t) => `- ${t}`),
    ``,
    `## 3. Hal yang Sudah Dilakukan, Obat & Hasil Lab Terkait`,
    `- **Tindakan Mandiri:** ${brief.actionsTakenNotes}`,
    `- **Hidrasi Hari Ini:** ${hydrationLiters.toFixed(2)} L / 2.50 L`,
    `- **Pengingat Suplemen Siang (Vitamin D3 + Omega-3):** ${
      medReminderTaken ? "Sudah diminum" : "Belum ditandai"
    }`,
    `- **Obat/Suplemen Sudah Diminum:** ${
      takenMeds.length > 0 ? takenMeds.join(", ") : "Belum ada"
    }`,
    `- **Obat Berikutnya / Bila Perlu:** ${
      pendingMeds.length > 0 ? pendingMeds.join(", ") : "Tidak ada"
    }`,
    ``,
    `### Hasil Lab Terkait`,
    ...labLines,
    ``,
    `## 4. Daftar Pertanyaan Prioritas untuk Dokter`,
    ...questionLines,
    ``,
    `## 5. Catatan Arahan Dokter (Saat Konsultasi)`,
    brief.doctorNotes.trim()
      ? brief.doctorNotes.trim()
      : "_Belum ada catatan arahan dokter yang diisi._",
    ``,
    `---`,
    ``,
    `> **Catatan Batas Peran:** MedAI dan ringkasan Personal Health Brief ini dirancang untuk membantu persiapan konsultasi serta pencatatan kesehatan personal—bukan pengganti diagnosis, terapi, maupun keputusan medis dari dokter atau tenaga kesehatan berlisensi.`,
    ``,
  ].join("\n");
}
