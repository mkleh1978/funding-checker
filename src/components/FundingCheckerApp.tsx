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
import { PROFILE_PRESETS, resolvePresetProfile, type ProfilePreset } from "../lib/presets";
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

  const euCount = useMemo(
    () => programmes.filter((p) => p.level === "eu").length,
    [programmes],
  );
  const nationalCountryCount = useMemo(
    () => new Set(programmes.filter((p) => p.level === "national").map((p) => p.region)).size,
    [programmes],
  );
  const eligibleCount = useMemo(
    () => results.filter((r) => r.verdict === "eligible").length,
    [results],
  );

  const handleLoadPreset = (preset: ProfilePreset) => {
    const presetToday = getInitialToday();
    const presetProfile = resolvePresetProfile(preset, presetToday);
    setProfile(presetProfile);
    setToday(presetToday);
    const evalRes = evaluateAll(programmes, presetProfile, presetToday);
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
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Clean Top Navigation */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm print:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => setView("intro")}
            className="flex items-center gap-2.5 text-left focus:outline-none focus:ring-2 focus:ring-blue-600 rounded-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-700 text-xs font-bold tracking-tight text-white shadow-xs">
              FC
            </span>
            <div>
              <div className="text-sm font-bold tracking-tight text-slate-950">{t.appName}</div>
              <div className="hidden sm:block text-[11px] text-slate-500">{t.tagline}</div>
            </div>
          </button>

          <nav className="flex items-center gap-1" aria-label="Main navigation">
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
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  view === item.id
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>{item.label}</span>
                {item.id === "results" && eligibleCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono ${
                      view === "results"
                        ? "bg-emerald-500 text-white"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {eligibleCount}
                  </span>
                )}
              </button>
            ))}

            <div className="ml-2 flex items-center rounded-xl border border-slate-200 bg-slate-100/70 p-0.5">
              {(["de", "en"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  aria-pressed={locale === lang}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold uppercase transition-colors ${
                    locale === lang
                      ? "bg-white text-slate-950 shadow-2xs"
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

      {/* Main Content */}
      <main className="flex-1 px-4 py-7 sm:px-6 sm:py-10">
        {view === "intro" && (
          <div className="mx-auto max-w-5xl space-y-8">
            {/* Airy Hero */}
            <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-2xs space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200/80">
                <Lock className="h-3.5 w-3.5 text-emerald-700" />
                <span>{t.privacyBadge}</span>
              </div>

              <div className="space-y-3 max-w-2xl">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.15]">
                  {t.heroTitle}
                </h1>
                <p className="text-base text-slate-600 leading-relaxed">
                  {t.heroLead(programmes.length)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setView("wizard")}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors"
                >
                  <span>{t.startButton}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setView("results")}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors"
                >
                  <BookOpen className="h-4 w-4 text-slate-500" />
                  <span>{t.browseAllButton(programmes.length)}</span>
                </button>
              </div>

              {/* Clean key numbers strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-100 pt-6">
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-950">{programmes.length}</div>
                  <div className="text-xs text-slate-500">{t.heroStatProgrammes}</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-950">{euCount}</div>
                  <div className="text-xs text-slate-500">{t.heroStatEu}</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-slate-950">{nationalCountryCount}</div>
                  <div className="text-xs text-slate-500">{t.heroStatCountries}</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-emerald-700">100%</div>
                  <div className="text-xs text-slate-500">{t.heroStatPrivacy}</div>
                </div>
              </div>
            </section>

            {/* Compact 3-Step Strip */}
            <section className="grid gap-3.5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-2">
                <CheckCircle2 className="h-5 w-5 text-blue-700" />
                <h2 className="text-sm font-bold text-slate-950">{t.pillar1Title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{t.pillar1Body}</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-2">
                <FileSearch className="h-5 w-5 text-emerald-700" />
                <h2 className="text-sm font-bold text-slate-950">{t.pillar2Title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{t.pillar2Body}</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-2">
                <Sparkles className="h-5 w-5 text-indigo-600" />
                <h2 className="text-sm font-bold text-slate-950">{t.pillar3Title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{t.pillar3Body}</p>
              </div>
            </section>

            {/* Clean Example Profiles */}
            <section className="space-y-3.5">
              <div>
                <h2 className="text-base font-bold text-slate-950">{t.examplesTitle}</h2>
                <p className="text-xs text-slate-500">{t.examplesSub}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PROFILE_PRESETS.map((preset) => {
                  const regionLabel = preset.profile.company?.state
                    ? `${preset.profile.company.country}-${preset.profile.company.state}`
                    : preset.profile.company?.country ?? "EU";
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleLoadPreset(preset)}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 text-left space-y-3 hover:border-blue-400 hover:shadow-xs transition-all focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                            {regionLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 group-hover:translate-x-0.5 transition-transform">
                            {t.loadExample}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-950 group-hover:text-blue-800 transition-colors">
                          {preset.title[locale]}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {preset.summary[locale]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {view === "wizard" && (
          <Wizard
            locale={locale}
            profile={profile}
            today={today}
            results={results}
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

      {/* Minimal Footer */}
      <footer className="border-t border-slate-200/80 bg-white px-4 py-4 text-xs text-slate-500 print:hidden">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <span>{t.footerNote}</span>
          <span>{t.privacyBadge}</span>
        </div>
      </footer>
    </div>
  );
}
