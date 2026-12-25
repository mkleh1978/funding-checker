"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, SlidersHorizontal } from "lucide-react";
import type { Profile, ProgrammeResult } from "../engine/index";
import {
  COPY,
  COUNTRIES,
  GERMAN_STATES,
  PROJECT_TAGS,
  type Locale,
} from "../lib/i18n";

interface FollowUpPanelProps {
  locale: Locale;
  results: ProgrammeResult[];
  profile: Profile;
  onChange: (next: Profile) => void;
  onOpenWizard: () => void;
}

const INITIAL_VISIBLE = 3;

export function FollowUpPanel({
  locale,
  results,
  profile,
  onChange,
  onOpenWizard,
}: FollowUpPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const t = COPY[locale];

  // Rank missing fields by how many needs_check programmes each field affects
  const rankedFields = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of results) {
      if (r.verdict !== "needs_check") continue;
      const seenInProg = new Set<string>();
      for (const c of r.open) {
        for (const f of c.missing_fields) {
          seenInProg.add(f);
        }
      }
      for (const f of seenInProg) {
        counts.set(f, (counts.get(f) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([field, impact]) => ({ field, impact }))
      .sort((a, b) => b.impact - a.impact);
  }, [results]);

  if (rankedFields.length === 0) return null;

  const isEmptyProfile =
    !profile.company?.country &&
    profile.company?.founded === undefined &&
    profile.company?.fte === undefined;

  const updateCompany = (patch: Partial<NonNullable<Profile["company"]>>) =>
    onChange({ ...profile, company: { ...(profile.company ?? {}), ...patch } });
  const updateFounders = (patch: Partial<NonNullable<Profile["founders"]>>) =>
    onChange({ ...profile, founders: { ...(profile.founders ?? {}), ...patch } });
  const updateProject = (patch: Partial<NonNullable<Profile["project"]>>) =>
    onChange({ ...profile, project: { ...(profile.project ?? {}), ...patch } });
  const updateFunding = (patch: Partial<NonNullable<Profile["funding"]>>) =>
    onChange({ ...profile, funding: { ...(profile.funding ?? {}), ...patch } });

  const renderBoolean = (
    field: string,
    impact: number,
    label: string,
    value: boolean | undefined,
    setValue: (v: boolean | undefined) => void,
  ) => (
    <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold text-slate-900 leading-snug">{label}</p>
        <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
          {t.followUpProgrammesImpact(impact)}
        </span>
      </div>
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setValue(true)}
          className={`flex-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            value === true
              ? "border-blue-700 bg-blue-700 text-white"
              : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          {t.yes}
        </button>
        <button
          type="button"
          onClick={() => setValue(false)}
          className={`flex-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            value === false
              ? "border-blue-700 bg-blue-700 text-white"
              : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          {t.no}
        </button>
      </div>
    </div>
  );

  const renderNumber = (
    field: string,
    impact: number,
    label: string,
    value: number | undefined,
    setValue: (v: number | undefined) => void,
    min = 0,
    max?: number,
    step = 1,
  ) => (
    <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <label htmlFor={`followup-${field}`} className="text-xs font-semibold text-slate-900 leading-snug">
          {label}
        </label>
        <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
          {t.followUpProgrammesImpact(impact)}
        </span>
      </div>
      <input
        id={`followup-${field}`}
        type="number"
        min={min}
        max={max}
        step={step}
        value={value ?? ""}
        onChange={(e) => {
          if (e.target.value === "") setValue(undefined);
          else {
            const n = Number(e.target.value);
            if (!Number.isNaN(n)) setValue(n);
          }
        }}
        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
      />
    </div>
  );

  const renderControl = ({ field, impact }: { field: string; impact: number }) => {
    switch (field) {
      case "company.country":
        return (
          <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <label htmlFor="followup-country" className="text-xs font-semibold text-slate-900">
                {t.fields.country}
              </label>
              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {t.followUpProgrammesImpact(impact)}
              </span>
            </div>
            <select
              id="followup-country"
              value={profile.company?.country ?? ""}
              onChange={(e) => updateCompany({ country: e.target.value || undefined })}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">{t.wizardUnknown}</option>
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label[locale]}
                </option>
              ))}
            </select>
          </div>
        );
      case "company.state":
        return (
          <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <label htmlFor="followup-state" className="text-xs font-semibold text-slate-900">
                {t.fields.state}
              </label>
              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {t.followUpProgrammesImpact(impact)}
              </span>
            </div>
            <select
              id="followup-state"
              value={profile.company?.state ?? ""}
              onChange={(e) => updateCompany({ state: e.target.value || undefined })}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">{t.wizardUnknown}</option>
              {GERMAN_STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        );
      case "founders.residence_state":
        return (
          <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <label htmlFor="followup-res-state" className="text-xs font-semibold text-slate-900">
                {t.fields.residenceState}
              </label>
              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {t.followUpProgrammesImpact(impact)}
              </span>
            </div>
            <select
              id="followup-res-state"
              value={profile.founders?.residence_state ?? ""}
              onChange={(e) => updateFounders({ residence_state: e.target.value || undefined })}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">{t.wizardUnknown}</option>
              {GERMAN_STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        );
      case "company.founded":
        return renderBoolean(field, impact, t.fields.founded, profile.company?.founded, (v) =>
          updateCompany({ founded: v }),
        );
      case "company.registration_date":
        return (
          <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <label htmlFor="followup-reg-date" className="text-xs font-semibold text-slate-900">
                {t.fields.registrationDate}
              </label>
              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {t.followUpProgrammesImpact(impact)}
              </span>
            </div>
            <input
              id="followup-reg-date"
              type="date"
              value={profile.company?.registration_date ?? ""}
              onChange={(e) => updateCompany({ registration_date: e.target.value || undefined })}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
        );
      case "company.legal_form":
        return (
          <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <label htmlFor="followup-legal" className="text-xs font-semibold text-slate-900">
                {t.fields.legalForm}
              </label>
              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {t.followUpProgrammesImpact(impact)}
              </span>
            </div>
            <select
              id="followup-legal"
              value={profile.company?.legal_form ?? ""}
              onChange={(e) => updateCompany({ legal_form: e.target.value || undefined })}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">{t.wizardUnknown}</option>
              <option value="limited_company">{t.legalForms.limited_company}</option>
              <option value="partnership">{t.legalForms.partnership}</option>
              <option value="sole_proprietor">{t.legalForms.sole_proprietor}</option>
              <option value="other">{t.legalForms.other}</option>
            </select>
          </div>
        );
      case "company.fte":
        return renderNumber(field, impact, t.fields.fte, profile.company?.fte, (v) =>
          updateCompany({ fte: v }),
        );
      case "company.turnover_eur":
        return renderNumber(
          field,
          impact,
          t.fields.turnover,
          profile.company?.turnover_eur,
          (v) => updateCompany({ turnover_eur: v }),
          0,
          undefined,
          10000,
        );
      case "company.balance_eur":
        return renderNumber(
          field,
          impact,
          t.fields.balance,
          profile.company?.balance_eur,
          (v) => updateCompany({ balance_eur: v }),
          0,
          undefined,
          10000,
        );
      case "company.has_revenue":
        return renderBoolean(field, impact, t.fields.hasRevenue, profile.company?.has_revenue, (v) =>
          updateCompany({ has_revenue: v }),
        );
      case "company.corporate_shareholders_25":
        return renderBoolean(
          field,
          impact,
          t.fields.corpShareholders,
          profile.company?.corporate_shareholders_25,
          (v) => updateCompany({ corporate_shareholders_25: v }),
        );
      case "founders.count":
        return renderNumber(
          field,
          impact,
          t.fields.foundersCount,
          profile.founders?.count,
          (v) => updateFounders({ count: v }),
          1,
          20,
        );
      case "founders.all_full_time":
        return renderBoolean(
          field,
          impact,
          t.fields.allFullTime,
          profile.founders?.all_full_time,
          (v) => updateFounders({ all_full_time: v }),
        );
      case "founders.university_host":
        return renderBoolean(
          field,
          impact,
          t.fields.universityHost,
          profile.founders?.university_host,
          (v) => updateFounders({ university_host: v }),
        );
      case "founders.max_years_since_degree":
        return renderNumber(
          field,
          impact,
          t.fields.maxYearsDegree,
          profile.founders?.max_years_since_degree,
          (v) => updateFounders({ max_years_since_degree: v }),
        );
      case "founders.women_led":
        return renderBoolean(field, impact, t.fields.womenLed, profile.founders?.women_led, (v) =>
          updateFounders({ women_led: v }),
        );
      case "founders.enrolled_students":
        return renderBoolean(
          field,
          impact,
          t.fields.enrolledStudents,
          profile.founders?.enrolled_students,
          (v) => updateFounders({ enrolled_students: v }),
        );
      case "founders.permanent_employment":
        return renderBoolean(
          field,
          impact,
          t.fields.permanentEmployment,
          profile.founders?.permanent_employment,
          (v) => updateFounders({ permanent_employment: v }),
        );
      case "project.trl":
        return renderNumber(
          field,
          impact,
          t.fields.trl,
          profile.project?.trl,
          (v) => updateProject({ trl: v }),
          1,
          9,
        );
      case "project.maturity":
        return (
          <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <label htmlFor="followup-maturity" className="text-xs font-semibold text-slate-900">
                {t.fields.maturity}
              </label>
              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {t.followUpProgrammesImpact(impact)}
              </span>
            </div>
            <select
              id="followup-maturity"
              value={profile.project?.maturity ?? ""}
              onChange={(e) =>
                updateProject({
                  maturity: (e.target.value || undefined) as
                    | "idea"
                    | "prototype"
                    | "pilot"
                    | "market"
                    | undefined,
                })
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            >
              <option value="">{t.wizardUnknown}</option>
              <option value="idea">{t.maturities.idea}</option>
              <option value="prototype">{t.maturities.prototype}</option>
              <option value="pilot">{t.maturities.pilot}</option>
              <option value="market">{t.maturities.market}</option>
            </select>
          </div>
        );
      case "project.rd_activity":
        return renderBoolean(field, impact, t.fields.rdActivity, profile.project?.rd_activity, (v) =>
          updateProject({ rd_activity: v }),
        );
      case "project.foreign_partner_countries":
        return renderNumber(
          field,
          impact,
          t.fields.foreignPartners,
          profile.project?.foreign_partner_countries,
          (v) => updateProject({ foreign_partner_countries: v }),
        );
      case "project.consortium_partners":
        return renderNumber(
          field,
          impact,
          t.fields.consortiumPartners,
          profile.project?.consortium_partners,
          (v) => updateProject({ consortium_partners: v }),
          1,
        );
      case "project.builds_on_eu_project":
        return renderBoolean(
          field,
          impact,
          t.fields.buildsOnEu,
          profile.project?.builds_on_eu_project,
          (v) => updateProject({ builds_on_eu_project: v }),
        );
      case "project.tags":
        return (
          <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2 sm:col-span-2 lg:col-span-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900">{t.fields.tags}</p>
              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {t.followUpProgrammesImpact(impact)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROJECT_TAGS.map((tag) => {
                const active = (profile.project?.tags ?? []).includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => {
                      const curr = profile.project?.tags ?? [];
                      const next = active ? curr.filter((x) => x !== tag.id) : [...curr, tag.id];
                      updateProject({ tags: next.length > 0 ? next : undefined });
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                      active
                        ? "border-blue-700 bg-blue-700 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {tag.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>
        );
      case "funding.equity_eur":
        return renderNumber(
          field,
          impact,
          t.fields.equity,
          profile.funding?.equity_eur,
          (v) => updateFunding({ equity_eur: v }),
          0,
          undefined,
          5000,
        );
      case "funding.prior_programmes":
        return (
          <div key={field} className="rounded-xl border border-slate-200/80 bg-white p-3.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900">{t.fields.priorProgrammes}</p>
              <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {t.followUpProgrammesImpact(impact)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => updateFunding({ prior_programmes: [] })}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              {locale === "de" ? "Keine vorherige Förderung" : "No prior public funding"}
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  // When profile is completely empty, show a calm, inviting prompt instead of 20 inputs
  if (isEmptyProfile) {
    return (
      <section className="rounded-2xl border border-blue-200/80 bg-blue-50/70 px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-2.5 text-xs text-blue-950">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-blue-700" />
          <span>{t.followUpEmptyPrompt}</span>
        </div>
        <button
          type="button"
          onClick={onOpenWizard}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors"
        >
          <span>{t.followUpStartWizard}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>
    );
  }

  const allControls = rankedFields
    .map((item) => ({ item, node: renderControl(item) }))
    .filter((x) => x.node !== null);

  if (allControls.length === 0) return null;

  const isOpen = expanded || allControls.length <= 3;
  const visibleControls = showAll ? allControls : allControls.slice(0, INITIAL_VISIBLE);
  const remainingCount = allControls.length - visibleControls.length;

  return (
    <section className="rounded-2xl border border-amber-200/90 bg-amber-50/50 p-4 sm:p-5 space-y-3.5 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <h2 className="text-sm font-bold text-amber-950">{t.followUpTitle}</h2>
            <p className="text-xs text-amber-900/90">{t.followUpSubtitle(allControls.length)}</p>
          </div>
        </div>

        {allControls.length > 3 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-300/80 bg-white px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-50"
          >
            {isOpen ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>{t.shortlistHideDetails}</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>{t.followUpTitle}</span>
              </>
            )}
          </button>
        )}
      </div>

      {isOpen && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleControls.map((c) => c.node)}
          </div>

          {allControls.length > INITIAL_VISIBLE && (
            <div className="pt-0.5">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="text-xs font-semibold text-amber-900 hover:underline"
              >
                {showAll ? t.followUpShowLess : t.followUpShowAll(remainingCount)}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
