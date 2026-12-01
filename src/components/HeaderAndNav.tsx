import React from "react";
import { ASSETS } from "../data/initialData";
import { AppTab, MainPage } from "../types/medai";

interface HeaderAndNavProps {
  mainPage: MainPage;
  onSelectMainPage: (page: MainPage) => void;
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenUploadModal: () => void;
  labCount: number;
  briefQuestionCount: number;
}

export const HeaderAndNav: React.FC<HeaderAndNavProps> = ({
  mainPage,
  onSelectMainPage,
  activeTab,
  onSelectTab,
  isDark,
  onToggleTheme,
  onOpenUploadModal,
  labCount,
  briefQuestionCount,
}) => {
  const sidebarNavItems: {
    id: AppTab;
    label: string;
    mobileLabel: string;
    icon: string;
    badge?: number;
  }[] = [
    { id: "ai-workspace", label: "AI Workspace", mobileLabel: "Workspace", icon: "dashboard" },
    {
      id: "health-brief",
      label: "Health Brief",
      mobileLabel: "Brief",
      icon: "summarize",
      badge: briefQuestionCount,
    },
    { id: "ai-consultation", label: "Live AI Consult", mobileLabel: "Consult", icon: "smart_toy" },
    {
      id: "skrining",
      label: "Skrining Gejala",
      mobileLabel: "Skrining",
      icon: "assignment_turned_in",
    },
    { id: "jadwal", label: "Jadwal & Tracker", mobileLabel: "Jadwal", icon: "calendar_month" },
  ];

  const isNavActive = (id: AppTab) =>
    activeTab === id || (id === "ai-workspace" && activeTab === "lab-detail");

  return (
    <>
      {/* Top Bar Contract: Brand wordmark — 2 Main Pages ("Prototipe" & "Project") — Primary Action & Theme */}
      <header className="fixed top-0 left-0 right-0 z-40 h-14 lg:h-16 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/30 pt-safe">
        <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-6 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectMainPage("prototipe")}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1"
          >
            <div className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center shadow-xs">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" opacity="0.35" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l2.5-5 4 10 2.5-5H21" />
              </svg>
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-primary">
              MedAI
            </span>
          </button>

          {/* Zone 2: Clear 2-Page Primary Navigation ("Prototipe" & "Project") */}
          <nav aria-label="Halaman Utama" className="flex items-center gap-4 sm:gap-7 text-sm font-medium">
            <button
              type="button"
              onClick={() => onSelectMainPage("prototipe")}
              aria-current={mainPage === "prototipe" ? "page" : undefined}
              className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                mainPage === "prototipe"
                  ? "text-primary border-primary font-semibold"
                  : "text-on-surface-variant border-transparent hover:text-on-surface"
              }`}
            >
              Prototipe
            </button>
            <button
              type="button"
              onClick={() => onSelectMainPage("project")}
              aria-current={mainPage === "project" ? "page" : undefined}
              className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                mainPage === "project"
                  ? "text-primary border-primary font-semibold"
                  : "text-on-surface-variant border-transparent hover:text-on-surface"
              }`}
            >
              Project
            </button>
          </nav>

          {/* Zone 3: Theme Toggle, Profile & Primary Action */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {mainPage === "project" ? (
              <button
                type="button"
                onClick={onOpenUploadModal}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                <span className="material-symbols-outlined text-[17px]">upload_file</span>
                <span>Unggah Lab</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectMainPage("project")}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs"
              >
                <span>Buka Project</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            )}

            <button
              type="button"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={onToggleTheme}
              className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">
                {isDark ? "light_mode" : "dark_mode"}
              </span>
            </button>

            {mainPage === "project" && (
              <button
                type="button"
                onClick={() => onSelectTab("jadwal")}
                title="Amanda (29 th) — Lihat Profil & Jadwal"
                className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-primary"
              >
                <img
                  src={ASSETS.amandaAvatar}
                  alt="Amanda Profile"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/25 bg-surface-container"
                />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Desktop Left Workspace Sidebar (Shown on Project Page) */}
      {mainPage === "project" && (
        <aside className="hidden lg:flex fixed top-16 left-0 bottom-0 w-64 bg-surface-container-lowest border-r border-outline-variant/30 flex-col justify-between p-4 z-30">
          <div className="flex flex-col gap-6">
            {/* Patient Context Summary */}
            <div className="p-3.5 rounded-xl bg-surface-container-low/80 border border-outline-variant/25 flex items-center gap-3">
              <img
                src={ASSETS.amandaAvatar}
                alt="Amanda"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-on-surface truncate">
                  Amanda Putri
                </div>
                <div className="text-xs text-on-surface-variant tabular-nums">
                  29 Tahun · Gol. O+
                </div>
              </div>
            </div>

            {/* Primary Navigation Menu */}
            <div className="flex flex-col gap-1">
              <span className="px-3 text-[11px] font-semibold text-on-surface-variant/80 tracking-wide mb-1">
                Menu Klinis
              </span>
              {sidebarNavItems.map((item) => {
                const active = isNavActive(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          active ? "material-symbols-filled text-primary" : ""
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === "number" && (
                      <span className="text-xs font-mono tabular-nums text-primary font-semibold">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onSelectTab("lab-detail")}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === "lab-detail"
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[20px]">vital_signs</span>
                  <span>Analisis Lab</span>
                </span>
                <span className="text-xs font-mono tabular-nums text-primary font-semibold">
                  {labCount}
                </span>
              </button>
            </div>
          </div>

          {/* Sidebar Bottom Action */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={onOpenUploadModal}
              className="w-full py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">document_scanner</span>
              <span>Scan Lab &amp; Resep</span>
            </button>
            <div className="px-2 flex items-center gap-1.5 text-[11px] text-on-surface-variant">
              <span className="material-symbols-outlined text-[14px] text-primary">lock</span>
              <span>Enkripsi Klinis HIPAA 256-bit</span>
            </div>
          </div>
        </aside>
      )}

      {/* Mobile Fixed Bottom Navigation Bar (Shown on Project Page, <= 15% height cap) */}
      {mainPage === "project" && (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-surface/90 backdrop-blur-xl border-t border-outline-variant/30 shadow-[0_-2px_12px_rgba(0,0,0,0.04)]">
          <div className="grid grid-cols-5 items-center h-16 px-1">
            {sidebarNavItems.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
                    active
                      ? "text-primary font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[21px] ${
                      active ? "material-symbols-filled" : ""
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-[11px] leading-tight whitespace-nowrap">
                    {item.mobileLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
};
