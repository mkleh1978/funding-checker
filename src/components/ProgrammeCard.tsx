"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  HelpCircle,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { CriterionResult, Programme, ProgrammeResult } from "../engine/index";
import { COPY, REQUIREMENT_LABELS, type Locale } from "../lib/i18n";

interface ProgrammeCardProps {
  locale: Locale;
  programme: Programme;
  result: ProgrammeResult;
  shortlisted: boolean;
  onToggleShortlist: (programmeId: string) => void;
}

function formatMoney(amount: number, currency: string): string {
  return `${currency} ${amount.toLocaleString("en-US")}`;
}

function CriterionRow({
  criterion,
  locale,
}: {
  criterion: CriterionResult;
  locale: Locale;
}) {
  const t = COPY[locale];
  const isPass = criterion.result === true;
  const isFail = criterion.result === false && criterion.kind === "hard";

  return (
    <li className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs space-y-1.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          {isPass ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          ) : isFail ? (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
          ) : (
            <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          )}
          <div>
            <p className="font-medium text-slate-900">{criterion.explain}</p>
            {criterion.source_quote && (
              <p className="mt-0.5 italic text-slate-600">&ldquo;{criterion.source_quote}&rdquo;</p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded bg-white border border-slate-200 px-1.5 py-0.5 text-[11px] text-slate-700">
            {criterion.kind === "hard" ? t.cardHard : t.cardSoft}
          </span>
          <span
            className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
              criterion.source_status === "official"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : criterion.source_status === "secondary"
                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                  : "bg-slate-100 text-slate-700 border border-slate-200"
            }`}
          >
            {criterion.source_status === "official"
              ? t.cardSourceOfficial
              : criterion.source_status === "secondary"
                ? t.cardSourceSecondary
                : t.cardSourceUnverified}
          </span>
          {criterion.stale_verification && (
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-medium text-amber-900">
              {t.staleBadge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-6 text-[11px] text-slate-500">
        <span className="font-mono">
          {t.cardVerified}: {criterion.verified_at}
        </span>
        <a
          href={criterion.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-blue-700 hover:underline"
        >
          <span>{new URL(criterion.source_url).hostname.replace(/^www\./, "")}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </li>
  );
}

export function ProgrammeCard({
  locale,
  programme,
  result,
  shortlisted,
  onToggleShortlist,
}: ProgrammeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const t = COPY[locale];

  const verdictStyles =
    result.verdict === "eligible"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : result.verdict === "needs_check"
        ? "border-amber-200 bg-amber-50 text-amber-900"
        : "border-rose-200 bg-rose-50 text-rose-900";

  const verdictText =
    result.verdict === "eligible"
      ? t.verdictEligible
      : result.verdict === "needs_check"
        ? t.verdictNeedsCheck
        : t.verdictExcluded;

  const skippedUnreachable = result.calls.filter(
    (c) => !c.reachable && c.deadline !== null && c.status !== "closed",
  );

  const levelBadge =
    programme.level === "eu"
      ? "EU"
      : programme.level === "national"
        ? programme.region
        : programme.region;

  return (
    <article className="rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-sm">
      <div className="p-4 sm:p-5 space-y-4">
        {/* Top header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${verdictStyles}`}
              >
                {verdictText}
              </span>
              {result.near_miss && (
                <span className="inline-flex items-center gap-1 rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-800">
                  <Sparkles className="h-3 w-3" />
                  {t.nearMissBadge}
                </span>
              )}
              {result.completeness === "draft" && (
                <span
                  title={t.draftTooltip}
                  className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800"
                >
                  <AlertTriangle className="h-3 w-3" />
                  {t.draftBadge}
                </span>
              )}
              {result.status === "to_confirm" && (
                <span className="inline-flex items-center gap-1 rounded-md border border-orange-200 bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-900">
                  <Clock className="h-3 w-3" />
                  {t.statusToConfirm}
                </span>
              )}
            </div>

            <h3 className="text-base sm:text-lg font-semibold text-slate-950">{programme.name}</h3>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span>{programme.provider}</span>
              <span className="text-slate-300">/</span>
              <span className="font-mono rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">
                {levelBadge}
              </span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">
                {t.benefitTypes[programme.benefit.type]}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleShortlist(programme.id)}
            aria-pressed={shortlisted}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 print:hidden ${
              shortlisted
                ? "border-blue-700 bg-blue-700 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {shortlisted ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5" />
                {t.shortlistAdded}
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" />
                {t.shortlistAdd}
              </>
            )}
          </button>
        </div>

        {/* Status note (e.g. INVEST 2027 confirmation) */}
        {programme.status_note && (
          <div className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs text-orange-950">
            {programme.status_note}
          </div>
        )}

        {/* De minimis headroom warning */}
        {result.amount.de_minimis_exceeded &&
          result.amount.de_minimis_shortfall_eur !== undefined &&
          result.amount.de_minimis_headroom_eur !== undefined && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950 flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>
                {t.deMinimisWarning(
                  formatMoney(result.amount.de_minimis_shortfall_eur, "EUR"),
                  formatMoney(result.amount.de_minimis_headroom_eur, "EUR"),
                )}
              </span>
            </div>
          )}

        {/* Key numbers: amount & next reachable deadline */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {t.cardAmountLabel}
            </div>
            <div className="font-mono text-sm font-semibold text-slate-950">
              {result.amount.estimated_amount !== undefined ? (
                <span>
                  {t.cardEstimatedPrefix}:{" "}
                  {formatMoney(result.amount.estimated_amount, result.amount.currency)}
                </span>
              ) : result.amount.max_amount !== undefined ? (
                <span>
                  {t.cardMaxPrefix}: {formatMoney(result.amount.max_amount, result.amount.currency)}
                </span>
              ) : (
                <span className="font-sans font-medium text-slate-700">
                  {programme.benefit.notes ?? t.cardOfficialLink}
                </span>
              )}
            </div>
            {result.amount.rate !== undefined && (
              <div className="text-xs text-slate-600">
                {Math.round(result.amount.rate * 100)}%{" "}
                {locale === "de" ? "Förderquote" : "funding rate"}
                {result.amount.own_contribution_rate !== undefined &&
                  result.amount.own_contribution_rate > 0 && (
                    <span>
                      , {t.cardOwnContribution}: {Math.round(result.amount.own_contribution_rate * 100)}%
                    </span>
                  )}
              </div>
            )}
            {result.amount.formula_note && (
              <p className="text-xs text-slate-600 leading-relaxed">{result.amount.formula_note}</p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{t.cardNextDeadline}</span>
            </div>
            {result.next_reachable_deadline ? (
              <div className="space-y-1">
                <div className="font-mono text-sm font-semibold text-slate-950">
                  {result.next_reachable_deadline.deadline ? (
                    <>
                      {result.next_reachable_deadline.deadline}{" "}
                      <span className="font-sans text-xs font-normal text-slate-600">
                        ({result.next_reachable_deadline.label})
                      </span>
                    </>
                  ) : (
                    <span className="font-sans">{t.cardContinuous}</span>
                  )}
                </div>
                {result.next_reachable_deadline.days_remaining !== null && (
                  <div className="text-xs text-slate-600">
                    {t.cardDaysLeft(result.next_reachable_deadline.days_remaining)}
                  </div>
                )}
                {result.next_reachable_deadline.requires.map((req) => (
                  <div key={req} className="text-xs text-slate-700">
                    {REQUIREMENT_LABELS[req]?.[locale] ?? req}
                  </div>
                ))}
                {result.next_reachable_deadline.lead_time_note && (
                  <p className="text-xs text-slate-600">
                    {result.next_reachable_deadline.lead_time_note}
                  </p>
                )}
              </div>
            ) : (
              <div className="text-xs font-medium text-slate-700">{t.cardNoReachable}</div>
            )}

            {skippedUnreachable.length > 0 && (
              <div className="pt-1 border-t border-slate-200 text-[11px] text-amber-800 space-y-0.5">
                {skippedUnreachable.map((c) => (
                  <div key={c.label}>
                    {t.cardUnreachableSkipped(c.label, c.deadline ?? "")}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Immediate reason summary for excluded / open */}
        {result.failed.length > 0 && (
          <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 space-y-1.5">
            <div className="text-xs font-semibold text-rose-900">
              {t.cardFailed} ({result.failed.length})
            </div>
            <ul className="space-y-1 text-xs text-rose-900">
              {result.failed.map((f) => (
                <li key={f.id} className="flex items-start gap-1.5">
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-700" />
                  <span>{f.explain}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.near_miss_hints.length > 0 && (
          <div className="rounded-lg border border-indigo-200 bg-indigo-50/80 p-3 space-y-1">
            <div className="text-xs font-semibold text-indigo-950 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-700" />
              <span>{t.nearMissSectionLabel}</span>
            </div>
            <ul className="space-y-1 text-xs text-indigo-900">
              {result.near_miss_hints.map((hint, i) => (
                <li key={i}>{hint}</li>
              ))}
            </ul>
          </div>
        )}

        {result.verdict === "needs_check" && result.open.length > 0 && (
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 space-y-1.5">
            <div className="text-xs font-semibold text-amber-950">
              {t.cardOpen} ({result.open.length})
            </div>
            <ul className="space-y-1 text-xs text-amber-950">
              {result.open.map((o) => (
                <li key={o.id} className="flex items-start gap-1.5">
                  <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                  <span>{o.explain}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700 focus:outline-none focus:underline print:hidden"
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            <span>
              {expanded ? t.cardHideCriteria : t.cardShowCriteria} ({result.passed.length}/
              {programme.criteria.length})
            </span>
          </button>

          <a
            href={programme.official_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline"
          >
            <span>{t.cardOfficialLink}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Expanded criterion-by-criterion breakdown */}
        {expanded && (
          <div className="space-y-3 border-t border-slate-200 pt-4">
            {programme.notes && (
              <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 border border-slate-200">
                {programme.notes}
              </p>
            )}
            <ul className="space-y-2">
              {result.failed.map((c) => (
                <CriterionRow key={c.id} criterion={c} locale={locale} />
              ))}
              {result.open.map((c) => (
                <CriterionRow key={c.id} criterion={c} locale={locale} />
              ))}
              {result.passed.map((c) => (
                <CriterionRow key={c.id} criterion={c} locale={locale} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
