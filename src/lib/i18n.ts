export type Locale = "de" | "en";

export const COUNTRIES: { code: string; label: Record<Locale, string> }[] = [
  // 27 EU Member States
  { code: "DE", label: { de: "Deutschland", en: "Germany" } },
  { code: "AT", label: { de: "Österreich", en: "Austria" } },
  { code: "FR", label: { de: "Frankreich", en: "France" } },
  { code: "NL", label: { de: "Niederlande", en: "Netherlands" } },
  { code: "ES", label: { de: "Spanien", en: "Spain" } },
  { code: "DK", label: { de: "Dänemark", en: "Denmark" } },
  { code: "SE", label: { de: "Schweden", en: "Sweden" } },
  { code: "FI", label: { de: "Finnland", en: "Finland" } },
  { code: "IE", label: { de: "Irland", en: "Ireland" } },
  { code: "BE", label: { de: "Belgien", en: "Belgium" } },
  { code: "BG", label: { de: "Bulgarien", en: "Bulgaria" } },
  { code: "CY", label: { de: "Zypern", en: "Cyprus" } },
  { code: "CZ", label: { de: "Tschechien", en: "Czechia" } },
  { code: "EE", label: { de: "Estland", en: "Estonia" } },
  { code: "GR", label: { de: "Griechenland", en: "Greece" } },
  { code: "HR", label: { de: "Kroatien", en: "Croatia" } },
  { code: "HU", label: { de: "Ungarn", en: "Hungary" } },
  { code: "IT", label: { de: "Italien", en: "Italy" } },
  { code: "LT", label: { de: "Litauen", en: "Lithuania" } },
  { code: "LU", label: { de: "Luxemburg", en: "Luxembourg" } },
  { code: "LV", label: { de: "Lettland", en: "Latvia" } },
  { code: "MT", label: { de: "Malta", en: "Malta" } },
  { code: "PL", label: { de: "Polen", en: "Poland" } },
  { code: "PT", label: { de: "Portugal", en: "Portugal" } },
  { code: "RO", label: { de: "Rumänien", en: "Romania" } },
  { code: "SI", label: { de: "Slowenien", en: "Slovenia" } },
  { code: "SK", label: { de: "Slowakei", en: "Slovakia" } },
  // Associated / EEA / Non-EU
  { code: "CH", label: { de: "Schweiz (assoziiert, Status unbestätigt)", en: "Switzerland (associated, unconfirmed)" } },
  { code: "GB", label: { de: "Vereinigtes Königreich (assoziiert, Status unbestätigt)", en: "United Kingdom (associated, unconfirmed)" } },
  { code: "NO", label: { de: "Norwegen (EWR / assoziiert, Status unbestätigt)", en: "Norway (EEA / associated, unconfirmed)" } },
  { code: "IS", label: { de: "Island (EWR / assoziiert, Status unbestätigt)", en: "Iceland (EEA / associated, unconfirmed)" } },
  { code: "UA", label: { de: "Ukraine (assoziiert, Status unbestätigt)", en: "Ukraine (associated, unconfirmed)" } },
  { code: "US", label: { de: "USA (außerhalb EU)", en: "United States (outside EU)" } },
];

export const GERMAN_STATES: { code: string; label: string }[] = [
  { code: "BE", label: "Berlin" },
  { code: "HH", label: "Hamburg" },
  { code: "BW", label: "Baden-Württemberg" },
  { code: "BY", label: "Bayern" },
  { code: "BB", label: "Brandenburg" },
  { code: "HB", label: "Bremen" },
  { code: "HE", label: "Hessen" },
  { code: "MV", label: "Mecklenburg-Vorpommern" },
  { code: "NI", label: "Niedersachsen" },
  { code: "NW", label: "Nordrhein-Westfalen" },
  { code: "RP", label: "Rheinland-Pfalz" },
  { code: "SL", label: "Saarland" },
  { code: "SN", label: "Sachsen" },
  { code: "ST", label: "Sachsen-Anhalt" },
  { code: "SH", label: "Schleswig-Holstein" },
  { code: "TH", label: "Thüringen" },
];

export const PROJECT_TAGS: { id: string; label: Record<Locale, string> }[] = [
  { id: "ai", label: { de: "Künstliche Intelligenz", en: "Artificial intelligence" } },
  { id: "trustworthy-ai", label: { de: "Vertrauenswürdige KI", en: "Trustworthy AI" } },
  { id: "cybersecurity", label: { de: "Cybersicherheit", en: "Cybersecurity" } },
  { id: "deep-tech", label: { de: "Deep Tech", en: "Deep tech" } },
  { id: "technology", label: { de: "Technologie", en: "Technology" } },
  { id: "software", label: { de: "Software", en: "Software" } },
  { id: "digital", label: { de: "Digitales Geschäftsmodell", en: "Digital business model" } },
  { id: "fintech", label: { de: "FinTech", en: "FinTech" } },
  { id: "cleantech", label: { de: "CleanTech / Klimaschutz", en: "CleanTech / Net-zero" } },
  { id: "energy", label: { de: "Energie", en: "Energy" } },
  { id: "sustainability", label: { de: "Nachhaltigkeit", en: "Sustainability" } },
  { id: "biotech", label: { de: "Biotechnologie", en: "Biotechnology" } },
  { id: "health", label: { de: "Gesundheit / MedTech", en: "Health / MedTech" } },
  { id: "mobility", label: { de: "Mobilität", en: "Mobility" } },
  { id: "agritech", label: { de: "Agrar- und Ernährungstechnologie", en: "AgriFood tech" } },
  { id: "creative", label: { de: "Kreativwirtschaft", en: "Creative industries" } },
  { id: "games", label: { de: "Videospiele", en: "Video games" } },
  { id: "xr", label: { de: "XR und immersive Inhalte", en: "XR and immersive content" } },
];

export const PRIOR_PROGRAMMES: { id: string; label: string }[] = [
  { id: "berliner-startup-stipendium", label: "Berliner Startup Stipendium" },
  { id: "sibb-incubator", label: "SIBB Incubator" },
  { id: "exist-gruendungsstipendium", label: "EXIST Gründungsstipendium" },
  { id: "exist-forschungstransfer", label: "EXIST Forschungstransfer" },
  { id: "wipano-kmu", label: "WIPANO Patentierung" },
  { id: "innofounder-hh", label: "InnoFounder Hamburg" },
  { id: "eureka-innowwide", label: "Eureka Innowwide" },
  { id: "vinnova-innovative-startups-2025", label: "Vinnova Innovative Startups (2025)" },
  { id: "business-finland-sprint", label: "Business Finland Sprint" },
  { id: "business-finland-tempo", label: "Business Finland Tempo" },
  { id: "business-finland-rd", label: "Business Finland R&D" },
];

export const REQUIREMENT_LABELS: Record<string, Record<Locale, string>> = {
  short_proposal_go: {
    de: "Vorheriges GO für den Kurzantrag erforderlich",
    en: "Requires prior GO on the short proposal",
  },
  investor_pre_commitment: {
    de: "Verbindliche Vorabzusage eines qualifizierten Investors (mind. 20 % der Runde)",
    en: "Requires signed >=20% pre-commitment from a qualified investor",
  },
  eligibility_letter: {
    de: "Vorheriger Eligibility Letter erforderlich (wöchentliche Stichtage)",
    en: "Requires prior eligibility letter (weekly cut-offs)",
  },
  stage_1_shortlist: {
    de: "Nur für Konsortien aus Stufe 1",
    en: "Only for consortia shortlisted in stage 1",
  },
  host_institution_submission: {
    de: "Antragstellung erfolgt über Hochschule oder Forschungseinrichtung",
    en: "Submitted through a university or research institution",
  },
  expert_meeting: {
    de: "Vorgespräch mit einem Business Finland Berater vor Antragstellung",
    en: "Meeting with a Business Finland expert before applying",
  },
};

export interface Copy {
  appName: string;
  tagline: string;
  privacyBadge: string;
  navStart: string;
  navWizard: string;
  navResults: string;
  heroTitle: string;
  heroLead: (count: number) => string;
  startButton: string;
  browseAllButton: (count: number) => string;
  howItWorksTitle: string;
  pillar1Title: string;
  pillar1Body: string;
  pillar2Title: string;
  pillar2Body: string;
  pillar3Title: string;
  pillar3Body: string;
  examplesTitle: string;
  examplesSub: string;
  loadExample: string;
  wizardStepOf: (step: number, total: number) => string;
  wizardSkipNote: string;
  wizardPrev: string;
  wizardNext: string;
  wizardFinish: string;
  wizardClearField: string;
  wizardUnknown: string;
  yes: string;
  no: string;
  derivedPreviewTitle: string;
  derivedSme: string;
  derivedAge: string;
  derivedDeMinimis: string;
  monthsUnit: string;
  notDetermined: string;
  steps: {
    location: string;
    company: string;
    team: string;
    project: string;
    funding: string;
  };
  fields: {
    country: string;
    state: string;
    city: string;
    residenceState: string;
    founded: string;
    registrationDate: string;
    legalForm: string;
    fte: string;
    turnover: string;
    balance: string;
    hasRevenue: string;
    corpShareholders: string;
    corpShareholdersHelp: string;
    foundersCount: string;
    allFullTime: string;
    qualifications: string;
    qualificationsHelp: string;
    maxYearsDegree: string;
    universityHost: string;
    enrolledStudents: string;
    permanentEmployment: string;
    womenLed: string;
    womenLedHelp: string;
    tags: string;
    maturity: string;
    trl: string;
    trlHelp: string;
    rdActivity: string;
    annualRdSpend: string;
    foreignPartners: string;
    consortiumPartners: string;
    buildsOnEu: string;
    deMinimis: string;
    deMinimisHelp: string;
    priorProgrammes: string;
    equity: string;
  };
  legalForms: {
    limited_company: string;
    partnership: string;
    sole_proprietor: string;
    other: string;
  };
  maturities: {
    idea: string;
    prototype: string;
    pilot: string;
    market: string;
  };
  qualifications: {
    doctorate: string;
    graduate: string;
    vocational: string;
    student: string;
  };
  smeClasses: {
    micro: string;
    small: string;
    medium: string;
    large: string;
  };
  resultsTitle: string;
  referenceDateLabel: string;
  editAnswers: string;
  exportPdf: string;
  printShortlist: string;
  resetProfile: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  verdictEligible: string;
  verdictNeedsCheck: string;
  verdictExcluded: string;
  nearMissBadge: string;
  nearMissSectionLabel: string;
  draftBadge: string;
  draftTooltip: string;
  statusToConfirm: string;
  statusClosed: string;
  statusUpcoming: string;
  staleBadge: string;
  deMinimisWarning: (shortfall: string, headroom: string) => string;
  levelAll: string;
  levelEu: string;
  levelNational: string;
  levelState: string;
  onlyNearMisses: string;
  followUpTitle: string;
  followUpSubtitle: (count: number) => string;
  shortlistTitle: string;
  shortlistSubtitle: string;
  shortlistAdd: string;
  shortlistAdded: string;
  shortlistEmpty: string;
  conflictsTitle: string;
  sequenceTitle: string;
  cardAmountLabel: string;
  cardEstimatedPrefix: string;
  cardMaxPrefix: string;
  cardOwnContribution: string;
  cardNextDeadline: string;
  cardContinuous: string;
  cardNoReachable: string;
  cardUnreachableSkipped: (label: string, date: string) => string;
  cardDaysLeft: (days: number) => string;
  cardShowCriteria: string;
  cardHideCriteria: string;
  cardOfficialLink: string;
  cardPassed: string;
  cardOpen: string;
  cardFailed: string;
  cardHard: string;
  cardSoft: string;
  cardVerified: string;
  cardSourceOfficial: string;
  cardSourceSecondary: string;
  cardSourceUnverified: string;
  benefitTypes: {
    grant: string;
    stipend: string;
    tax_credit: string;
    investor_grant: string;
    grant_and_loan: string;
    equity: string;
  };
  emptySection: string;
  footerNote: string;
}

export const COPY: Record<Locale, Copy> = {
  de: {
    appName: "Fördermittel-Check",
    tagline: "Regelbasierte Prüfung der Antragsberechtigung für Startups",
    privacyBadge: "Läuft lokal im Browser. Keine Datenübertragung.",
    navStart: "Start",
    navWizard: "Fragebogen",
    navResults: "Ergebnis",
    heroTitle: "In unter fünf Minuten prüfen, für welche Förderprogramme Ihr Startup antragsberechtigt ist",
    heroLead: (count) =>
      `Beantworten Sie bis zu 14 Kernfragen. Eine deterministische Regel-Engine prüft Ihre Angaben gegen ${count} kuratierte Programme auf EU-, nationaler und regionaler Ebene. Jede Bewertung verweist auf die geprüfte Quelle und das Prüfdatum.`,
    startButton: "Prüfung starten",
    browseAllButton: (count) => `Alle ${count} Programme ansehen`,
    howItWorksTitle: "So arbeitet die Prüfung",
    pillar1Title: "Drei klare Zustände",
    pillar1Body:
      "Auf Basis der Angaben antragsberechtigt, Prüfung erforderlich oder ausgeschlossen. Fehlende Angaben schließen ein Programm niemals aus.",
    pillar2Title: "Jede Regel mit Quelle",
    pillar2Body:
      "Jedes Kriterium nennt die Fundstelle, den Quellenstatus und das letzte Prüfdatum. Erreichbare Fristen berücksichtigen Vorlaufzeiten.",
    pillar3Title: "Knappe Ausschlüsse sichtbar",
    pillar3Body:
      "Wenn genau ein veränderbares Kriterium fehlt, zeigt das Programm den konkreten Schritt an, der das Ergebnis ändert.",
    examplesTitle: "Direkt mit einem Beispielprofil testen",
    examplesSub:
      "Laden Sie eines der geprüften Referenzprofile, um das Ergebnis, die Betragsberechnung und die adaptiven Rückfragen sofort zu sehen.",
    loadExample: "Profil laden",
    wizardStepOf: (s, t) => `Schritt ${s} von ${t}`,
    wizardSkipNote:
      "Jede Frage ist optional. Lassen Sie Felder frei oder wählen Sie \"Weiß ich nicht\", wenn eine Angabe noch offen ist.",
    wizardPrev: "Zurück",
    wizardNext: "Weiter",
    wizardFinish: "Ergebnis berechnen",
    wizardClearField: "Zurücksetzen",
    wizardUnknown: "Weiß ich nicht",
    yes: "Ja",
    no: "Nein",
    derivedPreviewTitle: "Abgeleitete Kennzahlen",
    derivedSme: "KMU-Klasse",
    derivedAge: "Unternehmensalter",
    derivedDeMinimis: "De-minimis-Spielraum",
    monthsUnit: "Monate",
    notDetermined: "Offen",
    steps: {
      location: "Standort",
      company: "Unternehmen",
      team: "Gründerteam",
      project: "Projekt und F&E",
      funding: "Vorherige Förderung",
    },
    fields: {
      country: "Land des Unternehmenssitzes",
      state: "Bundesland des Unternehmenssitzes",
      city: "Stadt (optional)",
      residenceState: "Hauptwohnsitz der Gründer (Bundesland)",
      founded: "Ist das Unternehmen bereits gegründet?",
      registrationDate: "Datum der Handelsregistereintragung oder Gründung",
      legalForm: "Rechtsform",
      fte: "Mitarbeiterzahl in Vollzeitäquivalenten (VZÄ)",
      turnover: "Jahresumsatz (EUR)",
      balance: "Bilanzsumme (EUR)",
      hasRevenue: "Erzielt das Unternehmen bereits Umsätze?",
      corpShareholders: "Halten andere Unternehmen 25 % oder mehr der Anteile?",
      corpShareholdersHelp:
        "Bei Unternehmensbeteiligungen ab 25 % muss der KMU-Status über verbundene Unternehmen gesondert geprüft werden.",
      foundersCount: "Anzahl der Gründer",
      allFullTime: "Arbeiten alle geförderten Gründer in Vollzeit am Startup?",
      qualifications: "Qualifikation der Gründer (für EXIST-Betragsberechnung)",
      qualificationsHelp:
        "Optional: Ermöglicht die monatliche Stipendienberechnung (Promotion 3.000 EUR, Abschluss 2.500 EUR, Ausbildung 2.000 EUR, Studium 1.000 EUR).",
      maxYearsDegree: "Maximal vergangene Jahre seit dem Abschluss im Team",
      universityHost: "Unterstützt eine Hochschule oder Forschungseinrichtung den Antrag?",
      enrolledStudents: "Sind Gründer aktuell als Studierende eingeschrieben?",
      permanentEmployment: "Besteht nebenbei eine unbefristete Festanstellung?",
      womenLed: "Optional: Ist eine Frau in einer leitenden Rolle im Gründungsteam?",
      womenLedHelp:
        "Diese Angabe ist freiwillig, wird nur auf Teamebene abgefragt und ausschließlich für Programme wie Women TechEU verwendet.",
      tags: "Branche und Technologiefokus",
      maturity: "Reifegrad des Projekts",
      trl: "Technologiereifegrad (TRL 1 bis 9, Selbsteinschätzung)",
      trlHelp: "TRL 5 entspricht einer validierten Technologie in relevanter Umgebung (wichtig für den EIC Accelerator).",
      rdActivity: "Führt das Unternehmen eigene Forschung und Entwicklung (F&E) durch?",
      annualRdSpend: "Geschätzte jährliche F&E-Aufwendungen (EUR, optional)",
      foreignPartners: "Anzahl Partnerländer im Ausland (ohne eigenes Land)",
      consortiumPartners: "Gesamtanzahl unabhängiger Konsortialpartner (inkl. eigenem Unternehmen)",
      buildsOnEu: "Baut das Vorhaben auf Ergebnissen eines EU-geförderten Forschungsprojekts auf?",
      deMinimis: "Erhaltene De-minimis-Beihilfen in den letzten drei Jahren (EUR)",
      deMinimisHelp: "Der De-minimis-Höchstbetrag liegt bei 300.000 EUR in drei Jahren.",
      priorProgrammes: "Bereits erhaltene Förderprogramme",
      equity: "Eingezahltes Eigenkapital in der Bilanz (EUR, optional)",
    },
    legalForms: {
      limited_company: "Kapitalgesellschaft (GmbH, UG, Oy, SAS, SL)",
      partnership: "Personengesellschaft (GbR, OHG, KG)",
      sole_proprietor: "Einzelunternehmen",
      other: "Sonstige Rechtsform",
    },
    maturities: {
      idea: "Idee / Konzept",
      prototype: "Funktionsfähiger Prototyp",
      pilot: "Pilotphase mit ersten Nutzern",
      market: "Am Markt etabliert",
    },
    qualifications: {
      doctorate: "Promotion (3.000 EUR/Monat)",
      graduate: "Hochschulabschluss (2.500 EUR/Monat)",
      vocational: "Technische Ausbildung (2.000 EUR/Monat)",
      student: "Studium (1.000 EUR/Monat)",
    },
    smeClasses: {
      micro: "Kleinstunternehmen (Micro)",
      small: "Kleines Unternehmen (Small)",
      medium: "Mittleres Unternehmen (Medium)",
      large: "Großunternehmen (Large)",
    },
    resultsTitle: "Prüfergebnis",
    referenceDateLabel: "Stichtag der Bewertung",
    editAnswers: "Angaben bearbeiten",
    exportPdf: "Shortlist als PDF",
    printShortlist: "Drucken",
    resetProfile: "Neu starten",
    disclaimerTitle: "Hinweis zur Rechtsverbindlichkeit",
    disclaimerBody:
      "Die Prüfung zeigt an, für welche Programme das Startup auf Basis der gemachten Angaben antragsberechtigt ist. Auf Zuschüsse besteht kein Rechtsanspruch (Ausnahme: steuerliche Forschungszulage und WBSO). Maßgeblich ist ausschließlich die verlinkte offizielle Förderrichtlinie.",
    verdictEligible: "Auf Basis der Angaben antragsberechtigt",
    verdictNeedsCheck: "Prüfung erforderlich",
    verdictExcluded: "Ausgeschlossen",
    nearMissBadge: "Knapper Ausschluss",
    nearMissSectionLabel: "Was das Ergebnis ändern würde",
    draftBadge: "Regelwerk im Entwurf",
    draftTooltip: "Für dieses Programm sind noch nicht alle Kriterien aus der Richtlinie vollständig modelliert.",
    statusToConfirm: "Status für 2027 zu bestätigen",
    statusClosed: "Geschlossen",
    statusUpcoming: "Angekündigt",
    staleBadge: "Prüfdatum älter als 90 Tage",
    deMinimisWarning: (shortfall, headroom) =>
      `De-minimis-Hinweis: Der mögliche Förderbetrag überschreitet den verbleibenden Spielraum (${headroom}) um ${shortfall}.`,
    levelAll: "Alle Ebenen",
    levelEu: "EU",
    levelNational: "Bund / National",
    levelState: "Land / Stadt",
    onlyNearMisses: "Nur knappe Ausschlüsse",
    followUpTitle: "Offene Rückfragen klären",
    followUpSubtitle: (n) =>
      `Nur die ${n} Angaben, die für aktuell offene Programme noch eine Entscheidung herbeiführen können.`,
    shortlistTitle: "Shortlist und Förderreihenfolge",
    shortlistSubtitle:
      "Wählen Sie Programme für Ihre Shortlist aus, um Ausschlüsse zwischen Programmen, Kombinationen und die empfohlene Reihenfolge zu prüfen.",
    shortlistAdd: "Auf Shortlist",
    shortlistAdded: "Auf Shortlist",
    shortlistEmpty: "Wählen Sie mindestens ein Programm aus, um die Shortlist als PDF zu exportieren.",
    conflictsTitle: "Ausschlüsse und Unvereinbarkeiten",
    sequenceTitle: "Empfohlene Reihenfolge",
    cardAmountLabel: "Förderhöhe",
    cardEstimatedPrefix: "Geschätzt für Ihr Profil",
    cardMaxPrefix: "Maximalbetrag",
    cardOwnContribution: "Eigenanteil",
    cardNextDeadline: "Nächste erreichbare Frist",
    cardContinuous: "Laufende Antragstellung",
    cardNoReachable: "Keine erreichbare Frist ermittelt",
    cardUnreachableSkipped: (label, date) =>
      `Frist übersprungen wegen Vorlaufzeit: ${label} (${date})`,
    cardDaysLeft: (d) => `${d} Tage verbleibend`,
    cardShowCriteria: "Kriterien und Quellen anzeigen",
    cardHideCriteria: "Kriterien ausblenden",
    cardOfficialLink: "Zur offiziellen Richtlinie",
    cardPassed: "Erfüllt",
    cardOpen: "Offen",
    cardFailed: "Nicht erfüllt",
    cardHard: "Hartes Kriterium",
    cardSoft: "Weiches Kriterium",
    cardVerified: "Geprüft am",
    cardSourceOfficial: "Offizielle Quelle",
    cardSourceSecondary: "Sekundärquelle",
    cardSourceUnverified: "Ungeprüft",
    benefitTypes: {
      grant: "Zuschuss",
      stipend: "Stipendium",
      tax_credit: "Steuerliche Förderung",
      investor_grant: "Investorenzuschuss",
      grant_and_loan: "Zuschuss und Darlehen",
      equity: "Beteiligungskapital",
    },
    emptySection: "Keine Programme in dieser Kategorie.",
    footerNote:
      "Datenstand des kuratierten Datensatzes: 25.12.2026. Alle Entscheidungen werden deterministisch im Browser berechnet.",
  },
  en: {
    appName: "Funding Eligibility Checker",
    tagline: "Deterministic eligibility check for startup funding programmes",
    privacyBadge: "Runs locally in your browser. Nothing is transmitted or stored.",
    navStart: "Start",
    navWizard: "Questionnaire",
    navResults: "Results",
    heroTitle: "Find out in under five minutes which public funding programmes your startup can apply to",
    heroLead: (count) =>
      `Answer up to 14 core questions. A deterministic rule engine tests your facts against ${count} curated EU, national and state programmes. Every verdict links to its source and verification date.`,
    startButton: "Start eligibility check",
    browseAllButton: (count) => `Browse all ${count} programmes`,
    howItWorksTitle: "How the check works",
    pillar1Title: "Three explicit states",
    pillar1Body:
      "Eligible on stated facts, needs a check, or excluded with the exact reason. Unknown answers never exclude a programme.",
    pillar2Title: "Every rule carries a source",
    pillar2Body:
      "Each criterion lists its source link, official or secondary status, and last verification date. Deadlines account for lead time.",
    pillar3Title: "Actionable near misses",
    pillar3Body:
      "When exactly one changeable hard criterion fails, the card states the concrete change that flips the verdict.",
    examplesTitle: "Try a reference profile right away",
    examplesSub:
      "Load one of the tested reference profiles to inspect verdicts, amount estimates, reachable deadlines and adaptive follow-ups.",
    loadExample: "Load profile",
    wizardStepOf: (s, t) => `Step ${s} of ${t}`,
    wizardSkipNote:
      "Every question is optional. Leave fields blank or select \"I do not know\" if a fact is not settled yet.",
    wizardPrev: "Back",
    wizardNext: "Next",
    wizardFinish: "Calculate results",
    wizardClearField: "Clear",
    wizardUnknown: "I do not know",
    yes: "Yes",
    no: "No",
    derivedPreviewTitle: "Derived profile facts",
    derivedSme: "SME class",
    derivedAge: "Company age",
    derivedDeMinimis: "De minimis headroom",
    monthsUnit: "months",
    notDetermined: "Unknown",
    steps: {
      location: "Location",
      company: "Company",
      team: "Founding team",
      project: "Project and R&D",
      funding: "Prior funding",
    },
    fields: {
      country: "Country of registered office",
      state: "German federal state of registered office",
      city: "City (optional)",
      residenceState: "Main residence of founders (German state)",
      founded: "Is the company already incorporated?",
      registrationDate: "Date of incorporation or commercial register entry",
      legalForm: "Legal form",
      fte: "Headcount in full-time equivalents (FTE)",
      turnover: "Annual turnover (EUR)",
      balance: "Balance sheet total (EUR)",
      hasRevenue: "Does the company already generate revenue?",
      corpShareholders: "Do other companies hold 25% or more of shares?",
      corpShareholdersHelp:
        "Corporate shareholdings of 25% or more require linked-enterprise checks, so SME class stays unknown.",
      foundersCount: "Number of founders",
      allFullTime: "Do all funded founders work full time on the startup?",
      qualifications: "Founder qualifications (for EXIST stipend estimate)",
      qualificationsHelp:
        "Optional: calculates monthly stipend rates (doctorate EUR 3,000, graduate EUR 2,500, vocational EUR 2,000, student EUR 1,000).",
      maxYearsDegree: "Longest time since graduation in the team (years)",
      universityHost: "Does a university or research institution host the application?",
      enrolledStudents: "Are any founders currently enrolled students?",
      permanentEmployment: "Does any founder hold permanent employment alongside?",
      womenLed: "Optional: Is a woman in a leading role in the founding team?",
      womenLedHelp:
        "Optional and asked at team level only. Used exclusively for programmes such as Women TechEU.",
      tags: "Sector and technology tags",
      maturity: "Project maturity",
      trl: "Technology Readiness Level (TRL 1 to 9, self-assessed)",
      trlHelp: "TRL 5 means technology validated in a relevant environment (relevant for EIC Accelerator).",
      rdActivity: "Does the company carry out its own R&D?",
      annualRdSpend: "Estimated annual R&D spend (EUR, optional)",
      foreignPartners: "Partner countries abroad (excluding your own country)",
      consortiumPartners: "Total independent consortium partners (including your company)",
      buildsOnEu: "Does the project build on results of an EU-funded research project?",
      deMinimis: "De minimis aid received over the last three years (EUR)",
      deMinimisHelp: "The EU de minimis ceiling is EUR 300,000 per company over three years.",
      priorProgrammes: "Public funding programmes received so far",
      equity: "Balance-sheet equity financing (EUR, optional)",
    },
    legalForms: {
      limited_company: "Limited liability company (GmbH, UG, Oy, SAS, SL)",
      partnership: "Partnership (GbR, OHG, KG)",
      sole_proprietor: "Sole proprietorship",
      other: "Other legal form",
    },
    maturities: {
      idea: "Idea / concept",
      prototype: "Working prototype",
      pilot: "Pilot phase with early users",
      market: "On the market",
    },
    qualifications: {
      doctorate: "Doctorate (EUR 3,000/month)",
      graduate: "University graduate (EUR 2,500/month)",
      vocational: "Vocational qualification (EUR 2,000/month)",
      student: "Student (EUR 1,000/month)",
    },
    smeClasses: {
      micro: "Micro enterprise",
      small: "Small enterprise",
      medium: "Medium enterprise",
      large: "Large enterprise",
    },
    resultsTitle: "Eligibility results",
    referenceDateLabel: "Evaluation reference date",
    editAnswers: "Edit answers",
    exportPdf: "Export shortlist PDF",
    printShortlist: "Print",
    resetProfile: "Start over",
    disclaimerTitle: "Legal notice",
    disclaimerBody:
      "Verdicts indicate whether the startup is eligible to apply on the stated facts. Public grants carry no legal entitlement (exception: tax-based schemes such as Forschungszulage and WBSO). Only the linked official programme guideline is binding.",
    verdictEligible: "Eligible on stated facts",
    verdictNeedsCheck: "Needs a check",
    verdictExcluded: "Excluded",
    nearMissBadge: "Near miss",
    nearMissSectionLabel: "What would change the verdict",
    draftBadge: "Rule set in draft",
    draftTooltip: "Some criteria from the official guideline are not modelled yet for this programme.",
    statusToConfirm: "2027 status to confirm",
    statusClosed: "Closed",
    statusUpcoming: "Upcoming",
    staleBadge: "Verified over 90 days ago",
    deMinimisWarning: (shortfall, headroom) =>
      `De minimis warning: Estimated or maximum aid exceeds remaining headroom (${headroom}) by ${shortfall}.`,
    levelAll: "All levels",
    levelEu: "EU",
    levelNational: "National",
    levelState: "State / City",
    onlyNearMisses: "Near misses only",
    followUpTitle: "Resolve open follow-up questions",
    followUpSubtitle: (n) =>
      `Showing only the ${n} missing field(s) that can decide programmes still in play.`,
    shortlistTitle: "Shortlist and funding sequence",
    shortlistSubtitle:
      "Select programmes for your shortlist to check cross-programme exclusions, incompatibilities and suggested order.",
    shortlistAdd: "Add to shortlist",
    shortlistAdded: "In shortlist",
    shortlistEmpty: "Select at least one programme to export your one-page PDF shortlist.",
    conflictsTitle: "Conflicts and exclusions",
    sequenceTitle: "Suggested sequence",
    cardAmountLabel: "Funding amount",
    cardEstimatedPrefix: "Estimated for your profile",
    cardMaxPrefix: "Maximum amount",
    cardOwnContribution: "Own contribution",
    cardNextDeadline: "Next reachable deadline",
    cardContinuous: "Continuous intake",
    cardNoReachable: "No reachable deadline found",
    cardUnreachableSkipped: (label, date) =>
      `Skipped due to lead time: ${label} (${date})`,
    cardDaysLeft: (d) => `${d} days left`,
    cardShowCriteria: "Show criteria and sources",
    cardHideCriteria: "Hide criteria",
    cardOfficialLink: "Official guideline",
    cardPassed: "Passed",
    cardOpen: "Open",
    cardFailed: "Failed",
    cardHard: "Hard criterion",
    cardSoft: "Soft criterion",
    cardVerified: "Verified",
    cardSourceOfficial: "Official source",
    cardSourceSecondary: "Secondary source",
    cardSourceUnverified: "Unverified",
    benefitTypes: {
      grant: "Grant",
      stipend: "Stipend",
      tax_credit: "Tax credit",
      investor_grant: "Investor grant",
      grant_and_loan: "Grant and loan",
      equity: "Equity",
    },
    emptySection: "No programmes in this category.",
    footerNote:
      "Curated dataset verified 2026-12-25. All verdicts are computed deterministically in your browser.",
  },
};
