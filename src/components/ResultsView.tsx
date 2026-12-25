"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Download,
  PencilLine,
  Printer,
  RotateCcw,
  Route,
  Scale,
} from "lucide-react";
import {
  collectAdaptiveFollowUpFields,
  evaluateCrossRules,
} from "../engine/index";
import type {
  CrossRule,
  Profile,
  Programme,
  ProgrammeResult,
} from "../engine/index";
import { COPY, type Locale } from "../lib/i18n";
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
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [onlyNearMisses, setOnlyNearMisses] = useState(false);

  const t = COPY[locale];

  const programmesById = useMemo(
    () => Object.fromEntries(programmes.map((p) => [p.id, p])),
    [programmes],
  );

  const missingFields = useMemo(() => collectAdaptiveFollowUpFields(results), [results]);

  const filtered = useMemo(() => {
    return results.filter((r) => {
      const prog = programmesById[r.programme];
      if (!prog) return false;
      if (levelFilter === "eu" && prog.level !== "eu") return false;
      if (levelFilter === "national" && prog.level !== "national") return false;
      if (levelFilter === "state" && prog.level !== "state" && prog.level !== "city") return false;
      if (onlyNearMisses && !r.near_miss) return false;
      return true;
    });
  }, [results, programmesById, levelFilter, onlyNearMisses]);

  const eligible = filtered.filter((r) => r.verdict === "eligible");
  const needsCheck = filtered.filter((r) => r.verdict === "needs_check");
  const excluded = filtered.filter((r) => r.verdict === "excluded");

  const totalEligible = results.filter((r) => r.verdict === "eligible").length;
  const totalNeedsCheck = results.filter((r) => r.verdict === "needs_check").length;
  const totalExcluded = results.filter((r) => r.verdict === "excluded").length;
  const totalNearMiss = results.filter((r) => r.near_miss).length;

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

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header & actions */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
            {t.resultsTitle}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <label htmlFor="ref-date" className="font-medium">
              {t.referenceDateLabel}:
            </label>
            <input
              id="ref-date"
              type="date"
              value={today}
              onChange={(e) => {
                if (e.target.value) onChangeToday(e.target.value);
              }}
              className="rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-900"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={onEditAnswers}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <PencilLine className="h-3.5 w-3.5" />
            {t.editAnswers}
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <Download className="h-3.5 w-3.5" />
            {t.exportPdf}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5" />
            {t.printShortlist}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.resetProfile}
          </button>
        </div>
      </div>

      {/* Summary KPI cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
          <div className="text-xs font-medium text-emerald-900">{t.verdictEligible}</div>
          <div className="mt-1 font-mono text-2xl font-bold text-emerald-950">{totalEligible}</div>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="text-xs font-medium text-amber-900">{t.verdictNeedsCheck}</div>
          <div className="mt-1 font-mono text-2xl font-bold text-amber-950">{totalNeedsCheck}</div>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
          <div className="text-xs font-medium text-rose-900">{t.verdictExcluded}</div>
          <div className="mt-1 font-mono text-2xl font-bold text-rose-950">{totalExcluded}</div>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
          <div className="text-xs font-medium text-indigo-900">{t.nearMissBadge}</div>
          <div className="mt-1 font-mono text-2xl font-bold text-indigo-950">{totalNearMiss}</div>
        </div>
      </div>

      {/* Legal disclaimer */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3">
        <Scale className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" />
        <div className="text-xs text-slate-700 leading-relaxed">
          <span className="font-semibold text-slate-900">{t.disclaimerTitle}: </span>
          {t.disclaimerBody}
        </div>
      </div>

      {/* Adaptive follow-up questions */}
      <FollowUpPanel
        locale={locale}
        missingFields={missingFields}
        profile={profile}
        onChange={onChangeProfile}
      />

      {/* Shortlist and cross-programme rules */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-950">
              {t.shortlistTitle} ({shortlistedResults.length})
            </h2>
            <p className="text-xs text-slate-600">{t.shortlistSubtitle}</p>
          </div>
          {shortlistedResults.length > 0 && (
            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 print:hidden"
            >
              <Download className="h-3.5 w-3.5" />
              {t.exportPdf} ({shortlistedResults.length})
            </button>
          )}
        </div>

        {shortlistedResults.length === 0 ? (
          <p className="text-xs text-slate-500">{t.shortlistEmpty}</p>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {shortlistedResults.map((r) => (
                <span
                  key={r.programme}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-950"
                >
                  <span>{r.name}</span>
                  <button
                    type="button"
                    onClick={() => onToggleShortlist(r.programme)}
                    aria-label={`Remove ${r.name}`}
                    className="ml-0.5 text-blue-600 hover:text-blue-950 print:hidden"
                  >
                    x
                  </button>
                </span>
              ))}
            </div>

            {crossResult.conflicts.length > 0 && (
              <div className="rounded-lg border border-rose-200 bg-rose-50/80 p-3 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-950">
                  <AlertTriangle className="h-4 w-4 text-rose-700" />
                  <span>{t.conflictsTitle}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-rose-900">
                  {crossResult.conflicts.map((c) => (
                    <li key={c.rule_id}>
                      <span className="font-semibold">
                        {c.programmes.map((id) => programmesById[id]?.name ?? id).join(" / ")}:{" "}
                      </span>
                      {c.explain}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {crossResult.sequences.length > 0 && (
              <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-950">
                  <Route className="h-4 w-4 text-blue-700" />
                  <span>{t.sequenceTitle}</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-800">
                  {crossResult.sequences.map((s) => (
                    <li key={s.rule_id} className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 font-medium text-blue-950">
                        {s.order.map((id, idx) => (
                          <span key={id} className="inline-flex items-center gap-1.5">
                            <span className="rounded bg-white border border-blue-200 px-2 py-0.5">
                              {programmesById[id]?.name ?? id}
                            </span>
                            {idx < s.order.length - 1 && (
                              <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                            )}
                          </span>
                        ))}
                      </div>
                      <p className="text-slate-700">{s.explain}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by level">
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
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                levelFilter === f.id
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={onlyNearMisses}
            onChange={(e) => setOnlyNearMisses(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-indigo-700 focus:ring-indigo-600"
          />
          <span>
            {t.onlyNearMisses} ({totalNearMiss})
          </span>
        </label>
      </div>

      {/* Three verdict sections */}
      {!onlyNearMisses && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-emerald-950 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            <span>
              {t.verdictEligible} ({eligible.length})
            </span>
          </h2>
          {eligible.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-500">
              {t.emptySection}
            </p>
          ) : (
            <div className="grid gap-4">
              {eligible.map((r) => (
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
      )}

      {!onlyNearMisses && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-amber-950 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span>
              {t.verdictNeedsCheck} ({needsCheck.length})
            </span>
          </h2>
          {needsCheck.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-500">
              {t.emptySection}
            </p>
          ) : (
            <div className="grid gap-4">
              {needsCheck.map((r) => (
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
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-rose-950 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-600" />
          <span>
            {onlyNearMisses ? t.nearMissBadge : t.verdictExcluded} ({excluded.length})
          </span>
        </h2>
        {excluded.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-500">
            {t.emptySection}
          </p>
        ) : (
          <div className="grid gap-4">
            {excluded.map((r) => (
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
    </div>
  );
}
