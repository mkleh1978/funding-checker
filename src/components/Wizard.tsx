"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { derive } from "../engine/index";
import type { FounderQualification, Profile, ProgrammeResult } from "../engine/index";
import {
  COPY,
  COUNTRIES,
  GERMAN_STATES,
  PRIOR_PROGRAMMES,
  PROJECT_TAGS,
  QUICK_COUNTRY_CODES,
  type Locale,
} from "../lib/i18n";

interface WizardProps {
  locale: Locale;
  profile: Profile;
  today: string;
  results: ProgrammeResult[];
  onChange: (next: Profile) => void;
  onFinish: () => void;
  onBackToStart: () => void;
}

const TOTAL_STEPS = 4;

function SegmentedTriToggle({
  label,
  help,
  value,
  onChange,
  yesLabel,
  noLabel,
  unknownLabel,
  optionalBadge,
}: {
  label: string;
  help?: string;
  value: boolean | undefined;
  onChange: (v: boolean | undefined) => void;
  yesLabel: string;
  noLabel: string;
  unknownLabel: string;
  optionalBadge?: boolean;
}) {
  return (
    <fieldset className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 py-1">
      <div className="space-y-0.5 min-w-0">
        <legend className="text-sm font-medium text-slate-900 flex items-center gap-2">
          <span>{label}</span>
          {optionalBadge && (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
              Optional
            </span>
          )}
        </legend>
        {help && <p className="text-xs text-slate-500 leading-relaxed">{help}</p>}
      </div>
      <div className="inline-flex shrink-0 rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 self-start sm:self-center">
        {(
          [
            { val: true, text: yesLabel },
            { val: false, text: noLabel },
            { val: undefined, text: unknownLabel },
          ] as const
        ).map((opt) => {
          const active = value === opt.val;
          return (
            <button
              key={String(opt.val)}
              type="button"
              onClick={() => onChange(opt.val)}
              aria-pressed={active}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                active
                  ? opt.val === undefined
                    ? "bg-white text-slate-700 shadow-xs"
                    : "bg-blue-700 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {opt.text}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function NumberInput({
  id,
  label,
  help,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  placeholder,
  clearLabel,
  quickValues,
}: {
  id: string;
  label: string;
  help?: string;
  value: number | undefined;
  onChange: (v: number | undefined) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  clearLabel: string;
  quickValues?: { label: string; value: number }[];
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-medium text-slate-900">
          {label}
        </label>
        {value !== undefined && (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="text-xs text-slate-400 hover:text-slate-700"
          >
            {clearLabel}
          </button>
        )}
      </div>
      {help && <p className="text-xs text-slate-500 leading-relaxed">{help}</p>}
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        step={step}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => {
          const raw = e.target.value;
          if (raw === "") {
            onChange(undefined);
            return;
          }
          const num = Number(raw);
          if (!Number.isNaN(num)) onChange(num);
        }}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
      />
      {quickValues && quickValues.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {quickValues.map((q) => {
            const active = value === q.value;
            return (
              <button
                key={q.label}
                type="button"
                onClick={() => onChange(q.value)}
                className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-blue-700 bg-blue-50 text-blue-800"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {q.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function AdvancedToggle({
  open,
  onToggle,
  count,
  showLabel,
  hideLabel,
  children,
}: {
  open: boolean;
  onToggle: () => void;
  count: number;
  showLabel: (n: number) => string;
  hideLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-slate-100 pt-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 transition-colors"
      >
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        <span>{open ? hideLabel : showLabel(count)}</span>
      </button>
      {open && (
        <div className="mt-4 space-y-4 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
          {children}
        </div>
      )}
    </div>
  );
}

export function Wizard({
  locale,
  profile,
  today,
  results,
  onChange,
  onFinish,
  onBackToStart,
}: WizardProps) {
  const [step, setStep] = useState(1);
  const [advancedOpen, setAdvancedOpen] = useState<Record<number, boolean>>({});
  const t = COPY[locale];

  const derived = derive(profile, today);
  const eligibleCount = results.filter((r) => r.verdict === "eligible").length;
  const openCount = results.filter((r) => r.verdict === "needs_check").length;
  const nearMissCount = results.filter((r) => r.near_miss).length;

  const toggleAdvanced = (s: number) =>
    setAdvancedOpen((prev) => ({ ...prev, [s]: !prev[s] }));

  const updateCompany = (patch: Partial<NonNullable<Profile["company"]>>) => {
    onChange({ ...profile, company: { ...(profile.company ?? {}), ...patch } });
  };
  const updateFounders = (patch: Partial<NonNullable<Profile["founders"]>>) => {
    onChange({ ...profile, founders: { ...(profile.founders ?? {}), ...patch } });
  };
  const updateProject = (patch: Partial<NonNullable<Profile["project"]>>) => {
    onChange({ ...profile, project: { ...(profile.project ?? {}), ...patch } });
  };
  const updateFunding = (patch: Partial<NonNullable<Profile["funding"]>>) => {
    onChange({ ...profile, funding: { ...(profile.funding ?? {}), ...patch } });
  };

  const toggleTag = (tagId: string) => {
    const current = profile.project?.tags ?? [];
    const next = current.includes(tagId)
      ? current.filter((x) => x !== tagId)
      : [...current, tagId];
    updateProject({ tags: next.length > 0 ? next : undefined });
  };

  const togglePrior = (progId: string) => {
    const current = profile.funding?.prior_programmes ?? [];
    const next = current.includes(progId)
      ? current.filter((x) => x !== progId)
      : [...current, progId];
    updateFunding({ prior_programmes: next });
  };

  const setQualificationAt = (idx: number, q: FounderQualification) => {
    const count = Math.min(profile.founders?.count ?? 1, 3);
    const base: FounderQualification[] = Array.from(
      { length: count },
      (_, i) => profile.founders?.qualifications?.[i] ?? "graduate",
    );
    base[idx] = q;
    updateFounders({ qualifications: base });
  };

  const stepsMeta = [
    { title: t.steps.location, subtitle: t.stepSubtitles.location },
    { title: t.steps.company, subtitle: t.stepSubtitles.company },
    { title: t.steps.project, subtitle: t.stepSubtitles.project },
    { title: t.steps.funding, subtitle: t.stepSubtitles.funding },
  ];

  const country = profile.company?.country;
  const progressPct = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Compact top stepper */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-blue-700">
            {t.wizardStepOf(step, TOTAL_STEPS)}
          </span>
          <span className="text-slate-500">{t.wizardSkipNote}</span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-700 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <nav aria-label="Wizard steps" className="grid grid-cols-4 gap-2">
          {stepsMeta.map((s, idx) => {
            const num = idx + 1;
            const active = num === step;
            const completed = num < step;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setStep(num)}
                className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                  active
                    ? "bg-blue-50 text-blue-950 ring-1 ring-blue-200"
                    : completed
                      ? "bg-slate-50 text-slate-800 hover:bg-slate-100"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                <span
                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                    active
                      ? "bg-blue-700 text-white"
                      : completed
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {completed ? <Check className="h-3 w-3" /> : num}
                </span>
                <span className="truncate hidden sm:inline">{s.title}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_276px] items-start">
        {/* Main form card */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-2xs space-y-6">
          <div className="space-y-1 border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-slate-950">
              {stepsMeta[step - 1].title}
            </h2>
            <p className="text-sm text-slate-500">{stepsMeta[step - 1].subtitle}</p>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              {/* Quick countries + full select */}
              <div className="space-y-2.5">
                <label htmlFor="company-country" className="block text-sm font-medium text-slate-900">
                  {t.fields.country}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_COUNTRY_CODES.map((code) => {
                    const entry = COUNTRIES.find((c) => c.code === code);
                    if (!entry) return null;
                    const active = country === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() =>
                          updateCompany({
                            country: active ? undefined : code,
                            state: code === "DE" ? profile.company?.state : undefined,
                          })
                        }
                        aria-pressed={active}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "border-blue-700 bg-blue-700 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {entry.label[locale]}
                      </button>
                    );
                  })}
                </div>
                <select
                  id="company-country"
                  value={country ?? ""}
                  onChange={(e) => {
                    const val = e.target.value || undefined;
                    updateCompany({
                      country: val,
                      state: val === "DE" ? profile.company?.state : undefined,
                    });
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                >
                  <option value="">{t.wizardAllCountries}</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label[locale]} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              {country === "DE" && (
                <div className="space-y-1.5">
                  <label htmlFor="company-state" className="block text-sm font-medium text-slate-900">
                    {t.fields.state}
                  </label>
                  <select
                    id="company-state"
                    value={profile.company?.state ?? ""}
                    onChange={(e) => {
                      const st = e.target.value || undefined;
                      onChange({
                        ...profile,
                        company: { ...(profile.company ?? {}), state: st },
                        founders: {
                          ...(profile.founders ?? {}),
                          residence_state: profile.founders?.residence_state ?? st,
                        },
                      });
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                  >
                    <option value="">{t.wizardUnknown}</option>
                    {GERMAN_STATES.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="border-t border-slate-100 pt-4 space-y-4">
                <SegmentedTriToggle
                  label={t.fields.founded}
                  value={profile.company?.founded}
                  onChange={(v) =>
                    updateCompany({
                      founded: v,
                      registration_date: v === false ? undefined : profile.company?.registration_date,
                    })
                  }
                  yesLabel={t.yes}
                  noLabel={t.no}
                  unknownLabel={t.wizardUnknown}
                />

                {profile.company?.founded === true && (
                  <div className="grid gap-4 sm:grid-cols-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                    <div className="space-y-1.5">
                      <label htmlFor="reg-date" className="block text-sm font-medium text-slate-900">
                        {t.fields.registrationDate}
                      </label>
                      <input
                        id="reg-date"
                        type="date"
                        value={profile.company?.registration_date ?? ""}
                        onChange={(e) =>
                          updateCompany({ registration_date: e.target.value || undefined })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="legal-form" className="block text-sm font-medium text-slate-900">
                        {t.fields.legalForm}
                      </label>
                      <select
                        id="legal-form"
                        value={profile.company?.legal_form ?? ""}
                        onChange={(e) => updateCompany({ legal_form: e.target.value || undefined })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      >
                        <option value="">{t.wizardUnknown}</option>
                        <option value="limited_company">{t.legalForms.limited_company}</option>
                        <option value="partnership">{t.legalForms.partnership}</option>
                        <option value="sole_proprietor">{t.legalForms.sole_proprietor}</option>
                        <option value="other">{t.legalForms.other}</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              <AdvancedToggle
                open={Boolean(advancedOpen[1])}
                onToggle={() => toggleAdvanced(1)}
                count={country === "DE" ? 2 : 1}
                showLabel={t.wizardAdvancedShow}
                hideLabel={t.wizardAdvancedHide}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="company-city" className="block text-sm font-medium text-slate-900">
                      {t.fields.city}
                    </label>
                    <input
                      id="company-city"
                      type="text"
                      value={profile.company?.city ?? ""}
                      onChange={(e) => updateCompany({ city: e.target.value || undefined })}
                      placeholder={locale === "de" ? "z. B. Berlin, Wien, Amsterdam" : "e.g. Berlin, Vienna, Amsterdam"}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                    />
                  </div>
                  {country === "DE" && (
                    <div className="space-y-1.5">
                      <label htmlFor="residence-state" className="block text-sm font-medium text-slate-900">
                        {t.fields.residenceState}
                      </label>
                      <select
                        id="residence-state"
                        value={profile.founders?.residence_state ?? ""}
                        onChange={(e) => updateFounders({ residence_state: e.target.value || undefined })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15"
                      >
                        <option value="">{t.wizardUnknown}</option>
                        {GERMAN_STATES.map((s) => (
                          <option key={s.code} value={s.code}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </AdvancedToggle>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberInput
                  id="company-fte"
                  label={t.fields.fte}
                  value={profile.company?.fte}
                  onChange={(v) => updateCompany({ fte: v })}
                  placeholder="z. B. 4"
                  clearLabel={t.wizardClearField}
                  quickValues={[
                    { label: "1", value: 1 },
                    { label: "3", value: 3 },
                    { label: "10", value: 10 },
                    { label: "50", value: 50 },
                  ]}
                />
                <NumberInput
                  id="company-turnover"
                  label={t.fields.turnover}
                  value={profile.company?.turnover_eur}
                  onChange={(v) =>
                    updateCompany({
                      turnover_eur: v,
                      has_revenue: v !== undefined ? v > 0 : profile.company?.has_revenue,
                    })
                  }
                  step={10000}
                  placeholder="0"
                  clearLabel={t.wizardClearField}
                  quickValues={[
                    { label: "0 EUR", value: 0 },
                    { label: "100k EUR", value: 100000 },
                    { label: "1 Mio. EUR", value: 1000000 },
                  ]}
                />
              </div>

              <div className="divide-y divide-slate-100 border-t border-slate-100 pt-2 space-y-2">
                <div className="pt-2">
                  <SegmentedTriToggle
                    label={t.fields.corpShareholders}
                    help={t.fields.corpShareholdersHelp}
                    value={profile.company?.corporate_shareholders_25}
                    onChange={(v) => updateCompany({ corporate_shareholders_25: v })}
                    yesLabel={t.yes}
                    noLabel={t.no}
                    unknownLabel={t.wizardUnknown}
                  />
                </div>
                <div className="pt-3">
                  <NumberInput
                    id="founders-count"
                    label={t.fields.foundersCount}
                    value={profile.founders?.count}
                    onChange={(v) => {
                      const nextQuals =
                        v !== undefined && profile.founders?.qualifications
                          ? profile.founders.qualifications.slice(0, Math.min(v, 3))
                          : profile.founders?.qualifications;
                      updateFounders({ count: v, qualifications: nextQuals });
                    }}
                    min={1}
                    max={20}
                    placeholder="z. B. 2"
                    clearLabel={t.wizardClearField}
                    quickValues={[
                      { label: "1", value: 1 },
                      { label: "2", value: 2 },
                      { label: "3", value: 3 },
                      { label: "4", value: 4 },
                    ]}
                  />
                </div>
                <div className="pt-3">
                  <SegmentedTriToggle
                    label={t.fields.allFullTime}
                    value={profile.founders?.all_full_time}
                    onChange={(v) => updateFounders({ all_full_time: v })}
                    yesLabel={t.yes}
                    noLabel={t.no}
                    unknownLabel={t.wizardUnknown}
                  />
                </div>
                <div className="pt-3">
                  <SegmentedTriToggle
                    label={t.fields.universityHost}
                    value={profile.founders?.university_host}
                    onChange={(v) => updateFounders({ university_host: v })}
                    yesLabel={t.yes}
                    noLabel={t.no}
                    unknownLabel={t.wizardUnknown}
                  />
                </div>
              </div>

              <AdvancedToggle
                open={Boolean(advancedOpen[2])}
                onToggle={() => toggleAdvanced(2)}
                count={7}
                showLabel={t.wizardAdvancedShow}
                hideLabel={t.wizardAdvancedHide}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <NumberInput
                    id="company-balance"
                    label={t.fields.balance}
                    value={profile.company?.balance_eur}
                    onChange={(v) => updateCompany({ balance_eur: v })}
                    step={10000}
                    placeholder="150000"
                    clearLabel={t.wizardClearField}
                  />
                  <NumberInput
                    id="max-years-degree"
                    label={t.fields.maxYearsDegree}
                    value={profile.founders?.max_years_since_degree}
                    onChange={(v) => updateFounders({ max_years_since_degree: v })}
                    min={0}
                    max={50}
                    placeholder="3"
                    clearLabel={t.wizardClearField}
                  />
                </div>

                <SegmentedTriToggle
                  label={t.fields.hasRevenue}
                  value={profile.company?.has_revenue}
                  onChange={(v) => updateCompany({ has_revenue: v })}
                  yesLabel={t.yes}
                  noLabel={t.no}
                  unknownLabel={t.wizardUnknown}
                />

                {typeof profile.founders?.count === "number" && profile.founders.count >= 1 && (
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900">
                        {t.fields.qualifications}
                      </span>
                      {profile.founders?.qualifications && (
                        <button
                          type="button"
                          onClick={() => updateFounders({ qualifications: undefined })}
                          className="text-xs text-slate-400 hover:text-slate-700"
                        >
                          {t.wizardClearField}
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{t.fields.qualificationsHelp}</p>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {Array.from({ length: Math.min(profile.founders.count, 3) }, (_, idx) => (
                        <div key={idx} className="space-y-1">
                          <label
                            htmlFor={`qual-${idx}`}
                            className="block text-xs font-medium text-slate-600"
                          >
                            {locale === "de" ? `Gründer ${idx + 1}` : `Founder ${idx + 1}`}
                          </label>
                          <select
                            id={`qual-${idx}`}
                            value={profile.founders?.qualifications?.[idx] ?? ""}
                            onChange={(e) => {
                              const val = e.target.value as FounderQualification | "";
                              if (val) setQualificationAt(idx, val);
                            }}
                            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
                          >
                            <option value="">{t.wizardUnknown}</option>
                            <option value="doctorate">{t.qualifications.doctorate}</option>
                            <option value="graduate">{t.qualifications.graduate}</option>
                            <option value="vocational">{t.qualifications.vocational}</option>
                            <option value="student">{t.qualifications.student}</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <SegmentedTriToggle
                  label={t.fields.enrolledStudents}
                  value={profile.founders?.enrolled_students}
                  onChange={(v) => updateFounders({ enrolled_students: v })}
                  yesLabel={t.yes}
                  noLabel={t.no}
                  unknownLabel={t.wizardUnknown}
                />

                <SegmentedTriToggle
                  label={t.fields.permanentEmployment}
                  value={profile.founders?.permanent_employment}
                  onChange={(v) => updateFounders({ permanent_employment: v })}
                  yesLabel={t.yes}
                  noLabel={t.no}
                  unknownLabel={t.wizardUnknown}
                />

                <SegmentedTriToggle
                  label={t.fields.womenLed}
                  help={t.fields.womenLedHelp}
                  value={profile.founders?.women_led}
                  onChange={(v) => updateFounders({ women_led: v })}
                  yesLabel={t.yes}
                  noLabel={t.no}
                  unknownLabel={t.wizardUnknown}
                  optionalBadge
                />
              </AdvancedToggle>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <SegmentedTriToggle
                label={t.fields.rdActivity}
                value={profile.project?.rd_activity}
                onChange={(v) => updateProject({ rd_activity: v })}
                yesLabel={t.yes}
                noLabel={t.no}
                unknownLabel={t.wizardUnknown}
              />

              {/* Visual maturity selector */}
              <fieldset className="space-y-2 border-t border-slate-100 pt-4">
                <legend className="text-sm font-medium text-slate-900">
                  {t.fields.maturity}
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(
                    [
                      { id: "idea", label: t.maturities.idea },
                      { id: "prototype", label: t.maturities.prototype },
                      { id: "pilot", label: t.maturities.pilot },
                      { id: "market", label: t.maturities.market },
                    ] as const
                  ).map((m) => {
                    const active = profile.project?.maturity === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => updateProject({ maturity: active ? undefined : m.id })}
                        aria-pressed={active}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all text-center ${
                          active
                            ? "border-blue-700 bg-blue-700 text-white shadow-xs"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Tags */}
              <fieldset className="space-y-2.5 border-t border-slate-100 pt-4">
                <legend className="text-sm font-medium text-slate-900">{t.fields.tags}</legend>
                <div className="flex flex-wrap gap-1.5">
                  {PROJECT_TAGS.map((tag) => {
                    const active = (profile.project?.tags ?? []).includes(tag.id);
                    return (
                      <button
                        key={tag.id}
                        type="button"
                        onClick={() => toggleTag(tag.id)}
                        aria-pressed={active}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                          active
                            ? "border-blue-700 bg-blue-700 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {tag.label[locale]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <AdvancedToggle
                open={Boolean(advancedOpen[3])}
                onToggle={() => toggleAdvanced(3)}
                count={5}
                showLabel={t.wizardAdvancedShow}
                hideLabel={t.wizardAdvancedHide}
              >
                {/* Visual TRL 1-9 selector */}
                <fieldset className="space-y-2">
                  <div className="flex items-center justify-between">
                    <legend className="text-sm font-medium text-slate-900">{t.fields.trl}</legend>
                    {profile.project?.trl !== undefined && (
                      <button
                        type="button"
                        onClick={() => updateProject({ trl: undefined })}
                        className="text-xs text-slate-400 hover:text-slate-700"
                      >
                        {t.wizardClearField}
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{t.fields.trlHelp}</p>
                  <div className="grid grid-cols-9 gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => {
                      const active = profile.project?.trl === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => updateProject({ trl: active ? undefined : lvl })}
                          aria-pressed={active}
                          className={`rounded-lg border py-2 text-xs font-mono font-semibold transition-colors ${
                            active
                              ? "border-blue-700 bg-blue-700 text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {profile.project?.rd_activity !== false && (
                  <NumberInput
                    id="annual-rd-spend"
                    label={t.fields.annualRdSpend}
                    value={profile.project?.annual_rd_spend_eur}
                    onChange={(v) => updateProject({ annual_rd_spend_eur: v })}
                    step={10000}
                    placeholder="200000"
                    clearLabel={t.wizardClearField}
                  />
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <NumberInput
                    id="foreign-partners"
                    label={t.fields.foreignPartners}
                    value={profile.project?.foreign_partner_countries}
                    onChange={(v) => updateProject({ foreign_partner_countries: v })}
                    min={0}
                    max={30}
                    placeholder="0"
                    clearLabel={t.wizardClearField}
                  />
                  <NumberInput
                    id="consortium-partners"
                    label={t.fields.consortiumPartners}
                    value={profile.project?.consortium_partners}
                    onChange={(v) => updateProject({ consortium_partners: v })}
                    min={1}
                    max={50}
                    placeholder="1"
                    clearLabel={t.wizardClearField}
                  />
                </div>

                <SegmentedTriToggle
                  label={t.fields.buildsOnEu}
                  value={profile.project?.builds_on_eu_project}
                  onChange={(v) => updateProject({ builds_on_eu_project: v })}
                  yesLabel={t.yes}
                  noLabel={t.no}
                  unknownLabel={t.wizardUnknown}
                />
              </AdvancedToggle>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <NumberInput
                id="de-minimis"
                label={t.fields.deMinimis}
                help={t.fields.deMinimisHelp}
                value={profile.funding?.de_minimis_received_eur}
                onChange={(v) => updateFunding({ de_minimis_received_eur: v })}
                step={5000}
                placeholder="0"
                clearLabel={t.wizardClearField}
                quickValues={[
                  { label: locale === "de" ? "Keine (0 EUR)" : "None (0 EUR)", value: 0 },
                  { label: "50.000 EUR", value: 50000 },
                  { label: "150.000 EUR", value: 150000 },
                ]}
              />

              <fieldset className="space-y-2.5 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <legend className="text-sm font-medium text-slate-900">
                    {t.fields.priorProgrammes}
                  </legend>
                  {(profile.funding?.prior_programmes ?? []).length === 0 ? (
                    <button
                      type="button"
                      onClick={() => updateFunding({ prior_programmes: [] })}
                      className="text-xs font-medium text-blue-700 hover:underline"
                    >
                      {locale === "de" ? "Keine erhalten bestätigen" : "Confirm none received"}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => updateFunding({ prior_programmes: [] })}
                      className="text-xs text-slate-400 hover:text-slate-700"
                    >
                      {t.wizardClearField}
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRIOR_PROGRAMMES.map((prog) => {
                    const checked = (profile.funding?.prior_programmes ?? []).includes(prog.id);
                    return (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => togglePrior(prog.id)}
                        aria-pressed={checked}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          checked
                            ? "border-blue-700 bg-blue-700 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {prog.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <AdvancedToggle
                open={Boolean(advancedOpen[4])}
                onToggle={() => toggleAdvanced(4)}
                count={1}
                showLabel={t.wizardAdvancedShow}
                hideLabel={t.wizardAdvancedHide}
              >
                <NumberInput
                  id="equity-eur"
                  label={t.fields.equity}
                  value={profile.funding?.equity_eur}
                  onChange={(v) => updateFunding({ equity_eur: v })}
                  step={5000}
                  placeholder="25000"
                  clearLabel={t.wizardClearField}
                />
              </AdvancedToggle>
            </div>
          )}

          {/* Bottom step controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => (step === 1 ? onBackToStart() : setStep(step - 1))}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.wizardPrev}
            </button>

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-1"
              >
                {t.wizardNext}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onFinish}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-1"
              >
                <CheckCircle2 className="h-4 w-4" />
                {t.wizardShowResults(eligibleCount)}
              </button>
            )}
          </div>
        </section>

        {/* Live Match & Derived Preview Sidebar */}
        <aside className="lg:sticky lg:top-20 space-y-4">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t.wizardLiveTitle}
              </span>
              <span className="text-xs font-mono text-slate-400">{results.length}</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-emerald-50/80 px-3 py-2 text-emerald-950">
                <span className="text-xs font-medium">{t.wizardLiveEligible}</span>
                <span className="font-mono text-base font-bold">{eligibleCount}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-amber-50/80 px-3 py-2 text-amber-950">
                <span className="text-xs font-medium">{t.wizardLiveOpen}</span>
                <span className="font-mono text-base font-bold">{openCount}</span>
              </div>
              {nearMissCount > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-indigo-50/80 px-3 py-2 text-indigo-950">
                  <span className="inline-flex items-center gap-1 text-xs font-medium">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                    {t.wizardLiveNearMiss}
                  </span>
                  <span className="font-mono text-base font-bold">{nearMissCount}</span>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {t.derivedPreviewTitle}
              </div>
              <dl className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">{t.derivedSme}</dt>
                  <dd className="font-mono font-semibold text-slate-800">
                    {derived.sme_class ? t.smeClasses[derived.sme_class] : t.notDetermined}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">{t.derivedAge}</dt>
                  <dd className="font-mono font-semibold text-slate-800">
                    {derived.age_months !== undefined
                      ? `${derived.age_months} ${t.monthsUnit}`
                      : t.notDetermined}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">{t.derivedDeMinimis}</dt>
                  <dd className="font-mono font-semibold text-slate-800">
                    {derived.de_minimis_headroom_eur !== undefined
                      ? `EUR ${derived.de_minimis_headroom_eur.toLocaleString("en-US")}`
                      : t.notDetermined}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={onFinish}
                className="w-full rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                {t.wizardShowResults(eligibleCount)}
              </button>
              <button
                type="button"
                onClick={() => onChange({})}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.resetProfile}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
