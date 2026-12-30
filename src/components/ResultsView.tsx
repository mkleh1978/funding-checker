"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookmarkCheck,
  Calendar,
  ChevronDown,
  ChevronUp,
  Download,
  PencilLine,
  Printer,
  RotateCcw,
  Route,
  Scale,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { evaluateCrossRules } from "../engine/index";
import type {
  CrossRule,
  Profile,
  Programme,
  ProgrammeResult,
} from "../engine/index";
import { COPY, localized, type Locale } from "../lib/i18n";
import { downloadShortlistPdf } from "../lib/pdf";
import { FollowUpPanel } from "./FollowUpPanel";
import { ProgrammeCard } from "./ProgrammeCard";

interface ResultsViewProps {
  locale: Locale;
  profile: Profile;
  today: string;
  programmes: Programme[];
  results: ProgrammeResult[];
  crossRules: CrossRule[];
  shortlistIds: string[];
  onChangeToday: (date: string) => void;
  onChangeProfile: (next: Profile) => void;
  onToggleShortlist: (programmeId: string) => void;
  onEditAnswers: () => void;
  onReset: () => void;
}

type VerdictTab = "eligible" | "needs_check" | "near_miss" | "excluded" | "all";
type LevelFilter = "all" | "eu" | "national" | "state";

export function ResultsView({
  locale,
  profile,
  today,
  programmes,
  results,
  crossRules,
  shortlistIds,
  onChangeToday,
  onChangeProfile,
  onToggleShortlist,
  onEditAnswers,
  onReset,
}: ResultsViewProps) {
  const totalEligible = results.filter((r) => r.verdict === "eligible").length;
  const totalNeedsCheck = results.filter((r) => r.verdict === "needs_check").length;
  const totalExcluded = results.filter((r) => r.verdict === "excluded").length;
  const totalNearMiss = results.filter((r) => r.near_miss).length;

  const [activeTab, setActiveTab] = useState<VerdictTab>(() =>
    totalEligible > 0 ? "eligible" : totalNeedsCheck > 0 ? "needs_check" : "all",
  );
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [shortlistOpen, setShortlistOpen] = useState(false);

  // If user clears profile or loads a preset with 0 eligible while on eligible tab, switch gracefully
  useEffect(() => {
    if (activeTab === "eligible" && totalEligible === 0 && totalNeedsCheck > 0) {
      setActiveTab("needs_check");
    }
  }, [activeTab, totalEligible, totalNeedsCheck]);

  const t = COPY[locale];

  const programmesById = useMemo(
    () => Object.fromEntries(programmes.map((p) => [p.id, p])),
    [programmes],
  );

  const visibleResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return results.filter((r) => {
      const prog = programmesById[r.programme];
      if (!prog) return false;

      if (activeTab === "eligible" && r.verdict !== "eligible") return false;
      if (activeTab === "needs_check" && r.verdict !== "needs_check") return false;
      if (activeTab === "near_miss" && !r.near_miss) return false;
      if (activeTab === "excluded" && r.verdict !== "excluded") return false;

      if (levelFilter === "eu" && prog.level !== "eu") return false;
      if (levelFilter === "national" && prog.level !== "national") return false;
      if (levelFilter === "state" && prog.level !== "state" && prog.level !== "city") return false;

      if (q) {
        const hay = `${prog.name} ${prog.provider} ${prog.region} ${prog.benefit.notes ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [results, programmesById, activeTab, levelFilter, searchQuery]);

  const shortlistedResults = useMemo(
    () => results.filter((r) => shortlistIds.includes(r.programme)),
    [results, shortlistIds],
  );

  const crossResult = useMemo(
    () => evaluateCrossRules(shortlistIds, crossRules),
    [shortlistIds, crossRules],
  );

  const handleExportPdf = () => {
    const targetList =
      shortlistedResults.length > 0
        ? shortlistedResults
        : results.filter((r) => r.verdict !== "excluded");
    downloadShortlistPdf({
      locale,
      today,
      profile,
      shortlisted: targetList,
      programmesById,
      crossResult,
    });
  };

  const tabs: {
    id: VerdictTab;
    label: string;
    count: number;
    accent: string;
    activeStyle: string;
  }[] = [
    {
      id: "eligible",
      label: t.verdictEligibleShort,
      count: totalEligible,
      accent: "text-emerald-700",
      activeStyle: "border-emerald-600 bg-emerald-50/90 ring-1 ring-emerald-600/20",
    },
    {
      id: "needs_check",
      label: t.verdictNeedsCheck,
      count: totalNeedsCheck,
      accent: "text-amber-700",
      activeStyle: "border-amber-500 bg-amber-50/90 ring-1 ring-amber-500/20",
    },
    {
      id: "near_miss",
      label: t.nearMissBadge,
      count: totalNearMiss,
      accent: "text-indigo-700",
      activeStyle: "border-indigo-500 bg-indigo-50/90 ring-1 ring-indigo-500/20",
    },
    {
      id: "excluded",
      label: t.verdictExcluded,
      count: totalExcluded,
      accent: "text-slate-600",
      activeStyle: "border-slate-500 bg-slate-100/90 ring-1 ring-slate-400/20",
    },
  ];

  const hasActiveFilters = levelFilter !== "all" || searchQuery.trim() !== "";

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Clean Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
            {t.resultsTitle}
          </h1>
          <p className="text-sm text-slate-500">{t.resultsSubtitle(results.length)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={onEditAnswers}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <PencilLine className="h-3.5 w-3.5" />
            {t.editAnswers}
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            {t.exportPdf}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            aria-label={t.printShortlist}
            title={t.printShortlist}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <Printer className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onReset}
            aria-label={t.resetProfile}
            title={t.resetProfile}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Interactive Verdict Tabs (replaces passive KPI wall + endless vertical scroll) */}
      <div
        role="tablist"
        aria-label="Filter by eligibility verdict"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-2xl border p-3.5 text-left transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                isActive
                  ? tab.activeStyle
                  : "border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/70"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 truncate">{tab.label}</span>
                {tab.id === "near_miss" && <Sparkles className="h-3.5 w-3.5 text-indigo-500 shrink-0" />}
              </div>
              <div className={`mt-1 font-mono text-2xl font-bold ${tab.accent}`}>{tab.count}</div>
            </button>
          );
        })}
      </div>

      {/* Compact Shortlist Bar (expands cleanly when clicked or when conflicts exist) */}
      {shortlistedResults.length > 0 && (
        <section className="rounded-2xl border border-blue-200/90 bg-white shadow-2xs overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5 bg-blue-50/40">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-950">
                <BookmarkCheck className="h-4 w-4 text-blue-700" />
                {t.shortlistTitle} ({shortlistedResults.length})
              </span>
              {crossResult.conflicts.length > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-800">
                  <AlertTriangle className="h-3 w-3" />
                  {crossResult.conflicts.length} {t.conflictsTitle}
                </span>
              )}
              {crossResult.sequences.length > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-900">
                  <Route className="h-3 w-3" />
                  {t.sequenceTitle}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={() => setShortlistOpen((v) => !v)}
                aria-expanded={shortlistOpen}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-blue-100/60"
              >
                {shortlistOpen ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    <span>{t.shortlistHideDetails}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" />
                    <span>{t.shortlistShowDetails}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleExportPdf}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <Download className="h-3.5 w-3.5" />
                PDF
              </button>
            </div>
          </div>

          {(shortlistOpen || crossResult.conflicts.length > 0) && (
            <div className="border-t border-slate-100 px-4 py-3.5 sm:px-5 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {shortlistedResults.map((r) => (
                  <span
                    key={r.programme}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800"
                  >
                    <span>{r.name}</span>
                    <button
                      type="button"
                      onClick={() => onToggleShortlist(r.programme)}
                      aria-label={`Remove ${r.name}`}
                      className="text-slate-400 hover:text-slate-800 print:hidden"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>

              {crossResult.conflicts.length > 0 && (
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-950">
                    <AlertTriangle className="h-3.5 w-3.5 text-rose-700" />
                    <span>{t.conflictsTitle}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-rose-900">
                    {crossResult.conflicts.map((c) => (
                      <li key={c.rule_id}>
                        <span className="font-semibold">
                          {c.programmes.map((id) => programmesById[id]?.name ?? id).join(" / ")}:{" "}
                        </span>
                        {localized(locale, c.explain, c.explain_de)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {shortlistOpen && crossResult.sequences.length > 0 && (
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-950">
                    <Route className="h-3.5 w-3.5 text-blue-700" />
                    <span>{t.sequenceTitle}</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {crossResult.sequences.map((s) => (
                      <li key={s.rule_id} className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 font-medium text-blue-950">
                          {s.order.map((id, idx) => (
                            <span key={id} className="inline-flex items-center gap-1.5">
                              <span className="rounded-md bg-white border border-blue-200 px-2 py-0.5 text-[11px]">
                                {programmesById[id]?.name ?? id}
                              </span>
                              {idx < s.order.length - 1 && (
                                <ArrowRight className="h-3 w-3 text-blue-500" />
                              )}
                            </span>
                          ))}
                        </div>
                        <p className="text-slate-600">
                          {localized(locale, s.explain, s.explain_de)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Adaptive follow-ups (only shown when relevant, ranked by impact) */}
      <FollowUpPanel
        locale={locale}
        results={results}
        profile={profile}
        onChange={onChangeProfile}
        onOpenWizard={onEditAnswers}
      />

      {/* Search & Level Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-2xs print:hidden">
        <div className="relative flex-1 min-w-[210px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-1.5 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by level">
          {(
            [
              { id: "all", label: t.levelAll },
              { id: "eu", label: t.levelEu },
              { id: "national", label: t.levelNational },
              { id: "state", label: t.levelState },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setLevelFilter(f.id)}
              aria-pressed={levelFilter === f.id}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                levelFilter === f.id
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {f.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            aria-pressed={activeTab === "all"}
            className={`ml-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "all"
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {t.tabAll} ({results.length})
          </button>
        </div>
      </div>

      {/* Programme List for active tab */}
      <section className="space-y-3">
        {visibleResults.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-3">
            <p className="text-sm text-slate-600">
              {hasActiveFilters ? t.emptyFilterResult : t.emptySection}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setLevelFilter("all");
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t.resetFilters}
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-3.5">
            {visibleResults.map((r) => (
              <ProgrammeCard
                key={r.programme}
                locale={locale}
                programme={programmesById[r.programme]}
                result={r}
                shortlisted={shortlistIds.includes(r.programme)}
                onToggleShortlist={onToggleShortlist}
              />
            ))}
          </div>
        )}
      </section>

      {/* Calm slim legal notice + reference date at bottom */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-xs text-slate-500">
        <div className="flex items-start gap-2 max-w-2xl">
          <Scale className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span>
            <strong className="font-semibold text-slate-700">{t.disclaimerTitle}: </strong>
            {t.disclaimerBody}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0 print:hidden">
          <Calendar className="h-3.5 w-3.5 text-slate-400" />
          <label htmlFor="ref-date" className="font-medium text-slate-600">
            {t.referenceDateLabel}:
          </label>
          <input
            id="ref-date"
            type="date"
            value={today}
            onChange={(e) => {
              if (e.target.value) onChangeToday(e.target.value);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs text-slate-800 focus:border-blue-700 focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
