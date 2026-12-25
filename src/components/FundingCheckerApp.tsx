"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Lock,
  Sparkles,
} from "lucide-react";
import { evaluateAll } from "../engine";
import type { CrossRule, Profile, Programme } from "../engine";
import { COPY, type Locale } from "../lib/i18n";
import { PROFILE_PRESETS, type ProfilePreset } from "../lib/presets";
import { ResultsView } from "./ResultsView";
import { Wizard } from "./Wizard";

interface FundingCheckerAppProps {
  programmes: Programme[];
  crossRules: CrossRule[];
}

type View = "intro" | "wizard" | "results";

function getInitialToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export function FundingCheckerApp({ programmes, crossRules }: FundingCheckerAppProps) {
  const [locale, setLocale] = useState<Locale>("de");
  const [view, setView] = useState<View>("intro");
  const [profile, setProfile] = useState<Profile>({});
  const [today, setToday] = useState<string>(getInitialToday);
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);

  const t = COPY[locale];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view]);

  const results = useMemo(
    () => evaluateAll(programmes, profile, today),
    [programmes, profile, today],
  );

  const handleLoadPreset = (preset: ProfilePreset) => {
    setProfile(preset.profile);
    setToday(preset.today);
    const evalRes = evaluateAll(programmes, preset.profile, preset.today);
    setShortlistIds(evalRes.filter((r) => r.verdict === "eligible").map((r) => r.programme));
    setView("results");
  };

  const handleFinishWizard = () => {
    const evalRes = evaluateAll(programmes, profile, today);
    if (shortlistIds.length === 0) {
      setShortlistIds(evalRes.filter((r) => r.verdict === "eligible").map((r) => r.programme));
    }
    setView("results");
  };

  const handleToggleShortlist = (programmeId: string) => {
    setShortlistIds((prev) =>
      prev.includes(programmeId)
        ? prev.filter((id) => id !== programmeId)
        : [...prev, programmeId],
    );
  };

  const handleReset = () => {
    setProfile({});
    setShortlistIds([]);
    setToday(getInitialToday());
    setView("intro");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-slate-900">
      {/* Top navigation */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs print:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => setView("intro")}
            className="flex items-center gap-2.5 text-left focus:outline-none focus:ring-2 focus:ring-blue-600 rounded-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-sm font-bold text-white">
              FC
            </span>
            <div>
              <div className="text-sm font-bold tracking-tight text-slate-950">{t.appName}</div>
              <div className="hidden sm:block text-[11px] text-slate-500">{t.tagline}</div>
            </div>
          </button>

          <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main navigation">
            {(
              [
                { id: "intro", label: t.navStart },
                { id: "wizard", label: t.navWizard },
                { id: "results", label: t.navResults },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  view === item.id
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="ml-2 flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {(["de", "en"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  aria-pressed={locale === lang}
                  className={`rounded-md px-2 py-1 text-xs font-semibold uppercase transition-colors ${
                    locale === lang
                      ? "bg-white text-slate-950 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {view === "intro" && (
          <div className="mx-auto max-w-5xl space-y-10">
            {/* Hero */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6 shadow-xs">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
                <Lock className="h-3.5 w-3.5 text-emerald-700" />
                <span>{t.privacyBadge}</span>
              </div>

              <div className="space-y-3 max-w-3xl">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-tight">
                  {t.heroTitle}
                </h1>
                <p className="text-base text-slate-600 leading-relaxed">
                  {t.heroLead(programmes.length)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setView("wizard")}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors"
                >
                  <span>{t.startButton}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setView("results")}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors"
                >
                  <BookOpen className="h-4 w-4 text-slate-600" />
                  <span>{t.browseAllButton(programmes.length)}</span>
                </button>
              </div>
            </section>

            {/* Three pillars */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-slate-950">{t.howItWorksTitle}</h2>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                  <h3 className="text-sm font-semibold text-slate-950">{t.pillar1Title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{t.pillar1Body}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
                  <FileSearch className="h-5 w-5 text-blue-700" />
                  <h3 className="text-sm font-semibold text-slate-950">{t.pillar2Title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{t.pillar2Body}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
                  <Sparkles className="h-5 w-5 text-indigo-700" />
                  <h3 className="text-sm font-semibold text-slate-950">{t.pillar3Title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{t.pillar3Body}</p>
                </div>
              </div>
            </section>

            {/* Example profiles */}
            <section className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-slate-950">{t.examplesTitle}</h2>
                <p className="text-xs text-slate-600">{t.examplesSub}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PROFILE_PRESETS.map((preset) => (
                  <div
                    key={preset.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 space-y-4 hover:border-blue-300 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-semibold text-slate-950">
                        {preset.title[locale]}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {preset.summary[locale]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleLoadPreset(preset)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100 transition-colors"
                    >
                      <span>{t.loadExample}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === "wizard" && (
          <Wizard
            locale={locale}
            profile={profile}
            today={today}
            onChange={setProfile}
            onFinish={handleFinishWizard}
            onBackToStart={() => setView("intro")}
          />
        )}

        {view === "results" && (
          <ResultsView
            locale={locale}
            profile={profile}
            today={today}
            programmes={programmes}
            results={results}
            crossRules={crossRules}
            shortlistIds={shortlistIds}
            onChangeToday={setToday}
            onChangeProfile={setProfile}
            onToggleShortlist={handleToggleShortlist}
            onEditAnswers={() => setView("wizard")}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-4 py-5 text-xs text-slate-500 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span>{t.footerNote}</span>
          <span>{t.privacyBadge}</span>
        </div>
      </footer>
    </div>
  );
}
