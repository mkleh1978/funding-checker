import { jsPDF } from "jspdf";
import type {
  CrossEvaluationResult,
  Profile,
  Programme,
  ProgrammeResult,
} from "../engine/index";
import { COPY, localized, type Locale } from "./i18n";

function formatMoney(amount: number | undefined, currency: string): string {
  if (amount === undefined) return "see guideline";
  return `${currency} ${amount.toLocaleString("en-US")}`;
}

/**
 * Generate a crisp one-page PDF shortlist entirely client-side.
 * Never transmits profile data outside the browser.
 */
export function downloadShortlistPdf(params: {
  locale: Locale;
  today: string;
  profile: Profile;
  shortlisted: ProgrammeResult[];
  programmesById: Record<string, Programme>;
  crossResult: CrossEvaluationResult;
}): void {
  const { locale, today, profile, shortlisted, programmesById, crossResult } = params;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = 210;
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Header band
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  doc.text(
    locale === "de" ? "Fördermittel-Check: Shortlist" : "Funding Eligibility Checker: Shortlist",
    margin,
    y,
  );
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const locationParts = [
    profile.company?.city,
    profile.company?.state,
    profile.company?.country,
  ].filter(Boolean);
  const profileMeta = [
    `${locale === "de" ? "Stichtag" : "Reference date"}: ${today}`,
    locationParts.length > 0
      ? `${locale === "de" ? "Standort" : "Location"}: ${locationParts.join(", ")}`
      : null,
    profile.company?.fte !== undefined ? `FTE: ${profile.company.fte}` : null,
    profile.founders?.count !== undefined
      ? `${locale === "de" ? "Gründer" : "Founders"}: ${profile.founders.count}`
      : null,
  ]
    .filter(Boolean)
    .join("  |  ");
  doc.text(profileMeta, margin, y);
  y += 5;

  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;

  // Shortlist items (keep within one page cleanly)
  const verdictLabel = (v: ProgrammeResult["verdict"]): string => {
    if (locale === "de") {
      if (v === "eligible") return "Antragsberechtigt";
      if (v === "needs_check") return "Prüfung erforderlich";
      return "Ausgeschlossen";
    }
    if (v === "eligible") return "Eligible on stated facts";
    if (v === "needs_check") return "Needs a check";
    return "Excluded";
  };

  for (const r of shortlisted) {
    if (y > 240) break;
    const prog = programmesById[r.programme];

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    const titleLine = `${r.name}  [${verdictLabel(r.verdict)}]`;
    doc.text(titleLine, margin, y);
    y += 4.5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);

    const amountStr =
      r.amount.estimated_amount !== undefined
        ? `${locale === "de" ? "Geschätzt" : "Est."}: ${formatMoney(r.amount.estimated_amount, r.amount.currency)}`
        : r.amount.max_amount !== undefined
          ? `Max: ${formatMoney(r.amount.max_amount, r.amount.currency)}`
          : locale === "de"
            ? "Betrag siehe Richtlinie"
            : "Amount see guideline";

    const deadlineStr = r.next_reachable_deadline
      ? r.next_reachable_deadline.deadline
        ? `${locale === "de" ? "Nächste erreichbare Frist" : "Next reachable deadline"}: ${r.next_reachable_deadline.deadline} (${r.next_reachable_deadline.label})`
        : `${locale === "de" ? "Frist" : "Intake"}: ${locale === "de" ? "Laufend" : "Continuous"}`
      : locale === "de"
        ? "Keine erreichbare Frist"
        : "No reachable deadline";

    const flags: string[] = [];
    if (r.completeness === "draft") {
      flags.push(locale === "de" ? "Regelwerk im Entwurf" : "Rule set in draft");
    }
    if (!r.has_official_source) {
      flags.push(COPY[locale].notOfficialBadge);
    }
    if (r.status === "to_confirm") {
      flags.push(locale === "de" ? "Status 2027 zu bestätigen" : "2027 status to confirm");
    }
    if (r.amount.de_minimis_exceeded) {
      flags.push("De minimis warning");
    }

    const detailLine = [amountStr, deadlineStr, ...flags].join("  |  ");
    const wrappedDetail = doc.splitTextToSize(detailLine, contentWidth);
    doc.text(wrappedDetail, margin, y);
    y += wrappedDetail.length * 3.8;

    if (prog?.status_note) {
      const wrappedNote = doc.splitTextToSize(
        localized(locale, prog.status_note, prog.status_note_de),
        contentWidth,
      );
      doc.setTextColor(154, 52, 18);
      doc.text(wrappedNote, margin, y);
      y += wrappedNote.length * 3.6;
    }

    if (r.open.length > 0) {
      const openText = `${locale === "de" ? "Offen" : "Open"}: ${r.open.map((o) => localized(locale, o.explain, o.explain_de)).join("; ")}`;
      const wrappedOpen = doc.splitTextToSize(openText, contentWidth);
      doc.setTextColor(146, 64, 14);
      doc.text(wrappedOpen, margin, y);
      y += wrappedOpen.length * 3.6;
    }

    if (r.near_miss_hints.length > 0) {
      const hintText = `${locale === "de" ? "Hinweis" : "Hint"}: ${(locale === "de" ? r.near_miss_hints_de : r.near_miss_hints).join(" ")}`;
      const wrappedHint = doc.splitTextToSize(hintText, contentWidth);
      doc.setTextColor(67, 56, 202);
      doc.text(wrappedHint, margin, y);
      y += wrappedHint.length * 3.6;
    }

    if (prog?.official_url) {
      doc.setTextColor(29, 78, 216);
      doc.text(prog.official_url, margin, y);
      y += 4.2;
    }
    y += 2;
  }

  // Cross-programme notes
  if ((crossResult.conflicts.length > 0 || crossResult.sequences.length > 0) && y < 262) {
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(
      locale === "de"
        ? "Hinweise zu Kombinationen und Reihenfolge"
        : "Cross-programme conflicts and sequence",
      margin,
      y,
    );
    y += 4.5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    for (const c of crossResult.conflicts) {
      if (y > 268) break;
      doc.setTextColor(190, 18, 60);
      const lines = doc.splitTextToSize(`! ${localized(locale, c.explain, c.explain_de)}`, contentWidth);
      doc.text(lines, margin, y);
      y += lines.length * 3.6 + 1;
    }
    for (const s of crossResult.sequences) {
      if (y > 272) break;
      doc.setTextColor(51, 65, 85);
      const lines = doc.splitTextToSize(`> ${localized(locale, s.explain, s.explain_de)}`, contentWidth);
      doc.text(lines, margin, y);
      y += lines.length * 3.6 + 1;
    }
  }

  // Footer disclaimer
  const footerY = 281;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, footerY - 3, pageWidth - margin, footerY - 3);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  const disclaimer =
    locale === "de"
      ? "Hinweis: Bewertung auf Basis der gemachten Angaben. Auf Zuschüsse besteht kein Rechtsanspruch (Ausnahme: steuerliche Forschungszulage). Maßgeblich ist die jeweilige offizielle Förderrichtlinie."
      : "Notice: Eligibility is assessed on the stated facts. Grants carry no legal entitlement (exception: tax-based Forschungszulage). Only the official programme guideline is binding.";
  doc.text(doc.splitTextToSize(disclaimer, contentWidth), margin, footerY);

  doc.save(`funding-shortlist-${today}.pdf`);
}
