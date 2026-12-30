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
  ExternalLink,
  HelpCircle,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { CriterionResult, Programme, ProgrammeResult } from "../engine/index";
import { COPY, REQUIREMENT_LABELS, localized, type Locale } from "../lib/i18n";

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
    <li className="flex flex-col gap-1.5 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0">
          {isPass ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          ) : isFail ? (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          ) : (
            <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          )}
          <div className="min-w-0">
            <p className="font-medium text-slate-900">
              {localized(locale, criterion.explain, criterion.explain_de)}
            </p>
            {criterion.source_quote && (
              <p className="mt-0.5 italic text-slate-500">&ldquo;{criterion.source_quote}&rdquo;</p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <span className="rounded-md bg-white border border-slate-200 px-1.5 py-0.5 text-[11px] text-slate-600">
            {criterion.kind === "hard" ? t.cardHard : t.cardSoft}
          </span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
              criterion.source_status === "official"
                ? "bg-emerald-50 text-emerald-800"
                : criterion.source_status === "secondary"
                  ? "bg-amber-50 text-amber-800"
                  : "bg-slate-100 text-slate-600"
            }`}
          >
            {criterion.source_status === "official"
              ? t.cardSourceOfficial
              : criterion.source_status === "secondary"
                ? t.cardSourceSecondary
                : t.cardSourceUnverified}
          </span>
          {criterion.stale_verification && (
            <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[11px] font-medium text-amber-900">
              {t.staleBadge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-6 text-[11px] text-slate-500">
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

  const accentBorder =
    result.verdict === "eligible"
      ? "border-l-emerald-500"
      : result.verdict === "needs_check"
        ? "border-l-amber-400"
        : result.near_miss
          ? "border-l-indigo-500"
          : "border-l-slate-300";

  const verdictBadge =
    result.verdict === "eligible"
      ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
      : result.verdict === "needs_check"
        ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
        : result.near_miss
          ? "bg-indigo-50 text-indigo-800 ring-1 ring-indigo-200"
          : "bg-slate-100 text-slate-600";

  const verdictLabel =
    result.verdict === "eligible"
      ? t.verdictEligible
      : result.verdict === "needs_check"
        ? t.verdictNeedsCheck
        : result.near_miss
          ? t.nearMissBadge
          : t.verdictExcluded;

  const skippedUnreachable = result.calls.filter(
    (c) => !c.reachable && c.deadline !== null && c.status !== "closed",
  );

  return (
    <article
      className={`rounded-2xl border border-slate-200/90 border-l-4 ${accentBorder} bg-white shadow-2xs transition-shadow hover:shadow-sm`}
    >
      <div className="p-4 sm:p-5 space-y-3.5">
        {/* Clean single header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${verdictBadge}`}
              >
                {result.near_miss && <Sparkles className="h-3 w-3" />}
                {verdictLabel}
              </span>
              <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                {programme.region}
              </span>
              <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">
                {t.benefitTypes[programme.benefit.type]}
              </span>
              {result.completeness === "draft" && (
                <span
                  title={t.draftTooltip}
                  className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-800"
                >
                  {t.draftBadge}
                </span>
              )}
              {!result.has_official_source && (
                <span
                  title={t.notOfficialTooltip}
                  className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[11px] font-medium text-amber-900"
                >
                  {t.notOfficialBadge}
                </span>
              )}
              {result.status === "to_confirm" && (
                <span className="rounded-md bg-orange-50 px-1.5 py-0.5 text-[11px] font-medium text-orange-800">
                  {t.statusToConfirm}
                </span>
              )}
            </div>

            <h3 className="text-base font-bold text-slate-950 leading-snug">{programme.name}</h3>
            <p className="text-xs text-slate-500">{programme.provider}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleShortlist(programme.id)}
            aria-pressed={shortlisted}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 print:hidden ${
              shortlisted
                ? "border-blue-700 bg-blue-700 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {shortlisted ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5" />
                <span>{t.shortlistAdded}</span>
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" />
                <span>{t.shortlistAdd}</span>
              </>
            )}
          </button>
        </div>

        {/* Unified horizontal key facts strip */}
        <div className="grid gap-3 sm:grid-cols-2 rounded-xl bg-slate-50/90 px-3.5 py-3 border border-slate-100">
          <div className="space-y-0.5">
            <div className="text-[11px] font-medium text-slate-500">{t.cardAmountLabel}</div>
            <div className="font-mono text-sm font-bold text-slate-950">
              {result.amount.estimated_amount !== undefined ? (
                <span>
                  {t.cardEstimatedPrefix}{" "}
                  {formatMoney(result.amount.estimated_amount, result.amount.currency)}
                </span>
              ) : result.amount.max_amount !== undefined ? (
                <span>
                  {t.cardMaxPrefix}{" "}
                  {formatMoney(result.amount.max_amount, result.amount.currency)}
                </span>
              ) : (
                <span className="font-sans text-xs font-medium text-slate-700">
                  {programme.benefit.notes ?? t.cardOfficialLink}
                </span>
              )}
            </div>
            {result.amount.rate !== undefined && (
              <div className="text-[11px] text-slate-500">
                {Math.round(result.amount.rate * 100)}%{" "}
                {locale === "de" ? "Förderquote" : "funding rate"}
                {result.amount.own_contribution_rate !== undefined &&
                  result.amount.own_contribution_rate > 0 && (
                    <span>
                      {" · "}
                      {Math.round(result.amount.own_contribution_rate * 100)}%{" "}
                      {t.cardOwnContribution}
                    </span>
                  )}
              </div>
            )}
          </div>

          <div className="space-y-0.5 sm:border-l sm:border-slate-200/80 sm:pl-3.5">
            <div className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{t.cardNextDeadline}</span>
            </div>
            {result.next_reachable_deadline ? (
              <div>
                <div className="font-mono text-sm font-bold text-slate-950">
                  {result.next_reachable_deadline.deadline ? (
                    <>
                      {result.next_reachable_deadline.deadline}{" "}
                      {result.next_reachable_deadline.days_remaining !== null && (
                        <span className="font-sans text-[11px] font-medium text-blue-700">
                          ({t.cardDaysLeft(result.next_reachable_deadline.days_remaining)})
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="font-sans text-sm font-semibold text-slate-900">
                      {t.cardContinuous}
                    </span>
                  )}
                </div>
                {result.next_reachable_deadline.requires.length > 0 && (
                  <div className="text-[11px] text-slate-500 truncate">
                    {result.next_reachable_deadline.requires
                      .map((req) => REQUIREMENT_LABELS[req]?.[locale] ?? req)
                      .join(" · ")}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-xs font-medium text-slate-600">{t.cardNoReachable}</div>
            )}
            {skippedUnreachable.length > 0 && (
              <div className="text-[11px] text-amber-700">
                {t.cardUnreachableSkipped(
                  skippedUnreachable[0].label,
                  skippedUnreachable[0].deadline ?? "",
                )}
              </div>
            )}
          </div>
        </div>

        {/* Actionable single-line summary based on verdict */}
        {result.near_miss_hints.length > 0 && (
          <div className="flex items-start gap-2 rounded-xl bg-indigo-50/80 px-3.5 py-2.5 text-xs text-indigo-950">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
            <div>
              <span className="font-semibold">{t.nearMissSectionLabel}: </span>
              {(locale === "de" ? result.near_miss_hints_de : result.near_miss_hints).join(" ")}
            </div>
          </div>
        )}

        {result.verdict === "needs_check" && result.open.length > 0 && (
          <div className="flex items-start gap-2 rounded-xl bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
            <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
            <div>
              <span className="font-semibold">{t.cardOpen}: </span>
              {result.open.map((o) => localized(locale, o.explain, o.explain_de)).join(" · ")}
            </div>
          </div>
        )}

        {result.verdict === "excluded" && !result.near_miss && result.failed.length > 0 && (
          <div className="flex items-start gap-2 text-xs text-slate-600 px-0.5">
            <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
            <span>
              {result.failed.map((f) => localized(locale, f.explain, f.explain_de)).join(" · ")}
            </span>
          </div>
        )}

        {/* Warnings (only if relevant) */}
        {programme.status_note && (
          <div className="flex items-start gap-2 rounded-xl bg-orange-50/80 px-3.5 py-2 text-xs text-orange-900">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-700" />
            <span>{localized(locale, programme.status_note, programme.status_note_de)}</span>
          </div>
        )}

        {result.amount.de_minimis_exceeded &&
          result.amount.de_minimis_shortfall_eur !== undefined &&
          result.amount.de_minimis_headroom_eur !== undefined && (
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 px-3.5 py-2 text-xs text-amber-950">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
              <span>
                {t.deMinimisWarning(
                  formatMoney(result.amount.de_minimis_shortfall_eur, "EUR"),
                  formatMoney(result.amount.de_minimis_headroom_eur, "EUR"),
                )}
              </span>
            </div>
          )}

        {/* Compact footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 transition-colors print:hidden"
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
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 hover:underline"
          >
            <span>{t.cardOfficialLink}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Expanded details */}
        {expanded && (
          <div className="space-y-3 border-t border-slate-100 pt-3.5">
            {result.amount.formula_note && (
              <p className="text-xs text-slate-600">{result.amount.formula_note}</p>
            )}
            {programme.notes && (
              <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 leading-relaxed">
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
