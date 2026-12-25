"use client";

import { SlidersHorizontal } from "lucide-react";
import type { Profile } from "../engine/index";
import {
  COPY,
  COUNTRIES,
  GERMAN_STATES,
  PROJECT_TAGS,
  type Locale,
} from "../lib/i18n";

interface FollowUpPanelProps {
  locale: Locale;
  missingFields: string[];
  profile: Profile;
  onChange: (next: Profile) => void;
}

export function FollowUpPanel({
  locale,
  missingFields,
  profile,
  onChange,
}: FollowUpPanelProps) {
  if (missingFields.length === 0) return null;
  const t = COPY[locale];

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
    label: string,
    value: boolean | undefined,
    setValue: (v: boolean | undefined) => void,
  ) => (
    <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-2">
      <p className="text-xs font-medium text-slate-900">{label}</p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setValue(true)}
          className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
            value === true
              ? "border-blue-700 bg-blue-700 text-white"
              : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          {t.yes}
        </button>
        <button
          type="button"
          onClick={() => setValue(false)}
          className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
            value === false
              ? "border-blue-700 bg-blue-700 text-white"
              : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          {t.no}
        </button>
      </div>
    </div>
  );

  const renderNumber = (
    field: string,
    label: string,
    value: number | undefined,
    setValue: (v: number | undefined) => void,
    min = 0,
    max?: number,
    step = 1,
  ) => (
    <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-1.5">
      <label htmlFor={`followup-${field}`} className="block text-xs font-medium text-slate-900">
        {label}
      </label>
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
        className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
      />
    </div>
  );

  const renderControl = (field: string) => {
    switch (field) {
      case "company.country":
        return (
          <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-1.5">
            <label htmlFor="followup-country" className="block text-xs font-medium text-slate-900">
              {t.fields.country}
            </label>
            <select
              id="followup-country"
              value={profile.company?.country ?? ""}
              onChange={(e) => updateCompany({ country: e.target.value || undefined })}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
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
          <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-1.5">
            <label htmlFor="followup-state" className="block text-xs font-medium text-slate-900">
              {t.fields.state}
            </label>
            <select
              id="followup-state"
              value={profile.company?.state ?? ""}
              onChange={(e) => updateCompany({ state: e.target.value || undefined })}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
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
          <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-1.5">
            <label htmlFor="followup-res-state" className="block text-xs font-medium text-slate-900">
              {t.fields.residenceState}
            </label>
            <select
              id="followup-res-state"
              value={profile.founders?.residence_state ?? ""}
              onChange={(e) => updateFounders({ residence_state: e.target.value || undefined })}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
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
        return renderBoolean(field, t.fields.founded, profile.company?.founded, (v) =>
          updateCompany({ founded: v }),
        );
      case "company.registration_date":
        return (
          <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-1.5">
            <label htmlFor="followup-reg-date" className="block text-xs font-medium text-slate-900">
              {t.fields.registrationDate}
            </label>
            <input
              id="followup-reg-date"
              type="date"
              value={profile.company?.registration_date ?? ""}
              onChange={(e) => updateCompany({ registration_date: e.target.value || undefined })}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            />
          </div>
        );
      case "company.legal_form":
        return (
          <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-1.5">
            <label htmlFor="followup-legal" className="block text-xs font-medium text-slate-900">
              {t.fields.legalForm}
            </label>
            <select
              id="followup-legal"
              value={profile.company?.legal_form ?? ""}
              onChange={(e) => updateCompany({ legal_form: e.target.value || undefined })}
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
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
        return renderNumber(field, t.fields.fte, profile.company?.fte, (v) =>
          updateCompany({ fte: v }),
        );
      case "company.turnover_eur":
        return renderNumber(field, t.fields.turnover, profile.company?.turnover_eur, (v) =>
          updateCompany({ turnover_eur: v }), 0, undefined, 10000,
        );
      case "company.balance_eur":
        return renderNumber(field, t.fields.balance, profile.company?.balance_eur, (v) =>
          updateCompany({ balance_eur: v }), 0, undefined, 10000,
        );
      case "company.has_revenue":
        return renderBoolean(field, t.fields.hasRevenue, profile.company?.has_revenue, (v) =>
          updateCompany({ has_revenue: v }),
        );
      case "company.corporate_shareholders_25":
        return renderBoolean(
          field,
          t.fields.corpShareholders,
          profile.company?.corporate_shareholders_25,
          (v) => updateCompany({ corporate_shareholders_25: v }),
        );
      case "founders.count":
        return renderNumber(field, t.fields.foundersCount, profile.founders?.count, (v) =>
          updateFounders({ count: v }), 1, 20,
        );
      case "founders.all_full_time":
        return renderBoolean(field, t.fields.allFullTime, profile.founders?.all_full_time, (v) =>
          updateFounders({ all_full_time: v }),
        );
      case "founders.university_host":
        return renderBoolean(
          field,
          t.fields.universityHost,
          profile.founders?.university_host,
          (v) => updateFounders({ university_host: v }),
        );
      case "founders.max_years_since_degree":
        return renderNumber(
          field,
          t.fields.maxYearsDegree,
          profile.founders?.max_years_since_degree,
          (v) => updateFounders({ max_years_since_degree: v }),
        );
      case "founders.women_led":
        return renderBoolean(field, t.fields.womenLed, profile.founders?.women_led, (v) =>
          updateFounders({ women_led: v }),
        );
      case "founders.enrolled_students":
        return renderBoolean(
          field,
          t.fields.enrolledStudents,
          profile.founders?.enrolled_students,
          (v) => updateFounders({ enrolled_students: v }),
        );
      case "founders.permanent_employment":
        return renderBoolean(
          field,
          t.fields.permanentEmployment,
          profile.founders?.permanent_employment,
          (v) => updateFounders({ permanent_employment: v }),
        );
      case "project.trl":
        return renderNumber(field, t.fields.trl, profile.project?.trl, (v) =>
          updateProject({ trl: v }), 1, 9,
        );
      case "project.maturity":
        return (
          <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-1.5">
            <label htmlFor="followup-maturity" className="block text-xs font-medium text-slate-900">
              {t.fields.maturity}
            </label>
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
              className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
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
        return renderBoolean(field, t.fields.rdActivity, profile.project?.rd_activity, (v) =>
          updateProject({ rd_activity: v }),
        );
      case "project.foreign_partner_countries":
        return renderNumber(
          field,
          t.fields.foreignPartners,
          profile.project?.foreign_partner_countries,
          (v) => updateProject({ foreign_partner_countries: v }),
        );
      case "project.consortium_partners":
        return renderNumber(
          field,
          t.fields.consortiumPartners,
          profile.project?.consortium_partners,
          (v) => updateProject({ consortium_partners: v }),
          1,
        );
      case "project.builds_on_eu_project":
        return renderBoolean(
          field,
          t.fields.buildsOnEu,
          profile.project?.builds_on_eu_project,
          (v) => updateProject({ builds_on_eu_project: v }),
        );
      case "project.tags":
        return (
          <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-2 sm:col-span-2">
            <p className="text-xs font-medium text-slate-900">{t.fields.tags}</p>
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
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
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
        return renderNumber(field, t.fields.equity, profile.funding?.equity_eur, (v) =>
          updateFunding({ equity_eur: v }), 0, undefined, 5000,
        );
      case "funding.prior_programmes":
        return (
          <div key={field} className="rounded-lg border border-amber-200/80 bg-white p-3 space-y-2">
            <p className="text-xs font-medium text-slate-900">{t.fields.priorProgrammes}</p>
            <button
              type="button"
              onClick={() => updateFunding({ prior_programmes: [] })}
              className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {locale === "de" ? "Keine vorherige Förderung" : "No prior public funding"}
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  const controls = missingFields.map(renderControl).filter(Boolean);
  if (controls.length === 0) return null;

  return (
    <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5 space-y-3 print:hidden">
      <div className="flex items-start gap-2.5">
        <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" />
        <div>
          <h2 className="text-sm font-semibold text-amber-950">{t.followUpTitle}</h2>
          <p className="text-xs text-amber-900">{t.followUpSubtitle(controls.length)}</p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{controls}</div>
    </section>
  );
}
