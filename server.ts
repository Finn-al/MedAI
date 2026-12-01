import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_ID = "gemini-4-hydrogen";

class MissingApiKeyError extends Error {
  constructor() {
    super("Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.");
    this.name = "MissingApiKeyError";
  }
}

function getAIClient() {
  const apiKey = (process.env.GEMINI_API_KEY || process.env.API_KEY || "").trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new MissingApiKeyError();
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getHttpErrorDetails(error: unknown, fallbackMessage: string) {
  if (error instanceof MissingApiKeyError) {
    return { status: 503, message: error.message };
  }
  const message = error instanceof Error ? error.message : fallbackMessage;
  if (/API_KEY_INVALID|PERMISSION_DENIED/i.test(message)) {
    return {
      status: 403,
      message: "Gemini API key is invalid or unauthorized. Please check GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  return { status: 500, message };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "20mb" }));

  // 1. Quick Triage Preview for Dashboard Prompt Chips
  app.post("/api/ai/triage-preview", async (req, res) => {
    try {
      const { symptom, specialty } = req.body as { symptom?: string; specialty?: string };
      if (!symptom) {
        return res.status(400).json({ error: "Symptom query is required." });
      }
      const ai = getAIClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Evaluate this patient symptom query for clinical triage preview in Bahasa Indonesia / concise clinical terms:
Symptom: "${symptom}"
Active Specialty Focus: "${specialty || "General"}"
Patient: Amanda, 29yo female.`,
        config: {
          systemInstruction:
            "You are MedAI Clinical Copilot. Provide concise, medically sound initial triage previews with clear rationale and 3 immediate protocol steps. Output JSON only.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Differential triage title, e.g. Tension Headache vs Sinusitis" },
              urgency: { type: Type.STRING, description: "One of: Low Urgency, Moderate Urgency, High Urgency" },
              rationale: { type: Type.STRING, description: "Concise 2-sentence clinical diagnostic rationale." },
              steps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Exactly 3 numbered protocol steps.",
              },
            },
            required: ["title", "urgency", "rationale", "steps"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (error: unknown) {
      const { status, message } = getHttpErrorDetails(error, "Failed to generate triage preview.");
      if (!(error instanceof MissingApiKeyError)) {
        console.error("[/api/ai/triage-preview]", error);
      }
      return res.status(status).json({ error: message });
    }
  });

  // 2. Symptom Screening Form Analysis
  app.post("/api/ai/screening", async (req, res) => {
    try {
      const { category, age, duration, temperature, bloodPressure, heartRate, description, tags } = req.body;
      const ai = getAIClient();

      const prompt = `Lakukan skrining klinis awal untuk pasien berikut (jawab dalam Bahasa Indonesia):
- Kategori Keluhan: ${category}
- Usia: ${age}
- Durasi Keluhan: ${duration}
- Tanda Vital: Suhu ${temperature}°C, Tensi ${bloodPressure} mmHg, Detak Jantung ${heartRate} bpm
- Deskripsi Gejala: ${description}
- Gejala Tambahan: ${Array.isArray(tags) && tags.length > 0 ? tags.join(", ") : "Tidak ada tambahan"}`;

      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: prompt,
        config: {
          systemInstruction:
            "Anda adalah MedAI Clinical Triage AI. Berikan analisis skrining awal berbasis bukti medis secara empatik, terstruktur, dan aman dalam Bahasa Indonesia. Sertakan estimasi probabilitas realistis (60-95) dan 3 langkah penanganan awal yang spesifik.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              differentialDiagnosis: { type: Type.STRING },
              probabilityPercent: { type: Type.INTEGER },
              riskLevel: { type: Type.STRING, description: "e.g., Low Risk, Low - Moderate Risk, Moderate Risk, High Priority" },
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    icon: { type: Type.STRING, description: "Material symbol name: water_drop, medication, or hourglass_top" },
                    text: { type: Type.STRING },
                  },
                  required: ["icon", "text"],
                },
              },
              summaryNote: { type: Type.STRING },
            },
            required: ["differentialDiagnosis", "probabilityPercent", "riskLevel", "recommendations", "summaryNote"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (error: unknown) {
      const { status, message } = getHttpErrorDetails(error, "Failed to analyze symptoms.");
      if (!(error instanceof MissingApiKeyError)) {
        console.error("[/api/ai/screening]", error);
      }
      return res.status(status).json({ error: message });
    }
  });

  // 3. Live AI Consultation Chat (General Clinical + Lab Follow-up)
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { messages, contextMode, activeLab, checkedSymptoms } = req.body;
      const ai = getAIClient();

      const labSummary = activeLab
        ? `Rekam Lab Terhubung: ${activeLab.title} (${activeLab.clinicName}, ${activeLab.testDate}). Status: ${activeLab.overallStatus}. Biomarker utama: ${activeLab.biomarkers
            .map((b: { name: string; value: string; unit: string; status: string }) => `${b.name}: ${b.value} ${b.unit} [${b.status}]`)
            .join("; ")}.`
        : "Belum ada berkas lab spesifik yang dipilih.";

      const symptomContext =
        Array.isArray(checkedSymptoms) && checkedSymptoms.length > 0
          ? `Gejala triage yang dicentang pasien: ${checkedSymptoms.join(", ")}.`
          : "";

      const historyText = Array.isArray(messages)
        ? messages
            .slice(-10)
            .map((m: { sender: string; text: string }) => `${m.sender === "user" ? "Pasien" : "Dr. MedAI"}: ${m.text}`)
            .join("\n")
        : "";

      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: `Riwayat percakapan terakhir:\n${historyText}\n\nBerikan respons klinis Dr. MedAI yang membantu, akurat, empatik, dan ringkas untuk pesan pasien terakhir.`,
        config: {
          systemInstruction: `Anda adalah Dr. MedAI, asisten dokter klinis AI di platform MedAI.
Mode Konsultasi: ${contextMode === "lab-followup" ? "Follow-up Hasil Lab Biomarker" : "Konsultasi Klinis Live AI"}.
Profil Pasien: ${contextMode === "lab-followup" ? "Pak Budi (atau pasien terkait rekam lab)" : "Amanda (29 tahun)"}.
${labSummary}
${symptomContext}
Berikan jawaban dalam Bahasa Indonesia yang jelas, terstruktur, menenangkan namun tetap memperhatikan tanda bahaya medis (red flags) serta mengingatkan konsultasi dokter resmi bila diperlukan.`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: { type: Type.STRING, description: "Main clinical response message in Indonesian." },
              urgencyNote: { type: Type.STRING, description: "Optional short urgency note if relevant, or empty string." },
              actionSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "0 to 3 concise actionable follow-up tips.",
              },
              suggestedFollowUps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 short follow-up questions the patient might tap next.",
              },
            },
            required: ["reply", "actionSteps", "suggestedFollowUps"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (error: unknown) {
      const { status, message } = getHttpErrorDetails(error, "Failed to get AI consultation response.");
      if (!(error instanceof MissingApiKeyError)) {
        console.error("[/api/ai/chat]", error);
      }
      return res.status(status).json({ error: message });
    }
  });

  // 4. Multimodal Lab / Prescription AI OCR Analysis
  app.post("/api/ai/ocr-lab", async (req, res) => {
    try {
      const { fileBase64, mimeType, fileName, docCategory } = req.body as {
        fileBase64?: string;
        mimeType?: string;
        fileName?: string;
        docCategory?: string;
      };

      if (!fileBase64 || !mimeType) {
        return res.status(400).json({ error: "Document file data and MIME type are required." });
      }

      const ai = getAIClient();
      const parts = [
        {
          inlineData: {
            mimeType,
            data: fileBase64,
          },
        },
        {
          text: `Ekstrak seluruh data klinis dari dokumen medis ini (Kategori: ${docCategory || "Hasil Tes Lab / Darah"}, Nama File: ${fileName || "dokumen"}).
Identifikasi nama klinik/lab, tanggal tes, setiap biomarker beserta nilai, satuan, rentang rujukan, status ('normal', 'watch', atau 'abnormal'), posisi persentase indikator (0-100), dan indikasi klinis singkat.
Jika ada resep obat, ekstrak juga nama obat, dosis, dan kategorinya, serta peringatan interaksi obat bila ada. Berikan ringkasan klinis & 3 rekomendasi tindak lanjut dalam Bahasa Indonesia.`,
        },
      ];

      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: { parts },
        config: {
          systemInstruction:
            "Anda adalah mesin AI OCR Medis & Telaah Klinis MedAI. Ekstrak nilai biomarker laboratorium dan resep obat secara akurat dari gambar atau PDF dokumen medis. Kembalikan JSON terstruktur.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              clinicName: { type: Type.STRING },
              testDate: { type: Type.STRING },
              accuracy: { type: Type.STRING },
              overallStatus: { type: Type.STRING, description: "normal | watch | abnormal" },
              summaryTitle: { type: Type.STRING },
              summaryText: { type: Type.STRING },
              triageTimeframe: { type: Type.STRING },
              biomarkers: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    subtitle: { type: Type.STRING },
                    value: { type: Type.STRING },
                    unit: { type: Type.STRING },
                    referenceRange: { type: Type.STRING },
                    status: { type: Type.STRING, description: "normal | watch | abnormal" },
                    statusLabel: { type: Type.STRING },
                    indicatorPercent: { type: Type.INTEGER },
                    indication: { type: Type.STRING },
                  },
                  required: ["name", "subtitle", "value", "unit", "referenceRange", "status", "statusLabel", "indicatorPercent"],
                },
              },
              prescriptions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    dosage: { type: Type.STRING },
                    category: { type: Type.STRING },
                  },
                  required: ["name", "dosage", "category"],
                },
              },
              drugInteractionWarning: { type: Type.STRING },
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    icon: { type: Type.STRING },
                  },
                  required: ["title", "description", "icon"],
                },
              },
            },
            required: ["title", "clinicName", "testDate", "accuracy", "overallStatus", "summaryTitle", "summaryText", "biomarkers", "recommendations"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (error: unknown) {
      const { status, message } = getHttpErrorDetails(error, "Failed to run AI OCR on lab document.");
      if (!(error instanceof MissingApiKeyError)) {
        console.error("[/api/ai/ocr-lab]", error);
      }
      return res.status(status).json({ error: message });
    }
  });

  // Vite dev middleware or static production build
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MedAI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
