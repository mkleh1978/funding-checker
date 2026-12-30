export type Locale = "de" | "en";

export const QUICK_COUNTRY_CODES = ["DE", "AT", "FR", "NL", "ES", "PL"] as const;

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
  { id: "agritech", label: { de: "Agrar- und Ernährungstech", en: "AgriFood tech" } },
  { id: "creative", label: { de: "Kreativwirtschaft", en: "Creative industries" } },
  { id: "games", label: { de: "Videospiele", en: "Video games" } },
  { id: "xr", label: { de: "XR / Immersive Inhalte", en: "XR / Immersive" } },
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
  heroStatProgrammes: string;
  heroStatEu: string;
  heroStatCountries: string;
  heroStatPrivacy: string;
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
  wizardShowResults: (eligible: number) => string;
  wizardClearField: string;
  wizardUnknown: string;
  wizardAdvancedShow: (count: number) => string;
  wizardAdvancedHide: string;
  wizardLiveTitle: string;
  wizardLiveEligible: string;
  wizardLiveOpen: string;
  wizardLiveNearMiss: string;
  wizardQuickCountries: string;
  wizardAllCountries: string;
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
    project: string;
    funding: string;
  };
  stepSubtitles: {
    location: string;
    company: string;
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
  resultsSubtitle: (total: number) => string;
  referenceDateLabel: string;
  editAnswers: string;
  exportPdf: string;
  printShortlist: string;
  resetProfile: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  verdictEligible: string;
  verdictEligibleShort: string;
  verdictNeedsCheck: string;
  verdictExcluded: string;
  nearMissBadge: string;
  nearMissSectionLabel: string;
  tabAll: string;
  searchPlaceholder: string;
  draftBadge: string;
  draftTooltip: string;
  statusToConfirm: string;
  notOfficialBadge: string;
  notOfficialTooltip: string;
  statusClosed: string;
  statusUpcoming: string;
  staleBadge: string;
  deMinimisWarning: (shortfall: string, headroom: string) => string;
  levelAll: string;
  levelEu: string;
  levelNational: string;
  levelState: string;
  followUpTitle: string;
  followUpSubtitle: (count: number) => string;
  followUpEmptyPrompt: string;
  followUpStartWizard: string;
  followUpShowAll: (remaining: number) => string;
  followUpShowLess: string;
  followUpProgrammesImpact: (count: number) => string;
  shortlistTitle: string;
  shortlistSubtitle: string;
  shortlistAdd: string;
  shortlistAdded: string;
  shortlistEmpty: string;
  shortlistShowDetails: string;
  shortlistHideDetails: string;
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
  cardCriteriaScore: (passed: number, total: number) => string;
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
  emptyFilterResult: string;
  resetFilters: string;
  footerNote: string;
}

export const COPY: Record<Locale, Copy> = {
  de: {
    appName: "Fördermittel-Check",
    tagline: "Antragsberechtigung für Startups prüfen",
    privacyBadge: "100 % lokal im Browser. Keine Datenübertragung.",
    navStart: "Start",
    navWizard: "Fragebogen",
    navResults: "Ergebnisse",
    heroTitle: "Finden Sie in 2 Minuten die passenden Förderprogramme für Ihr Startup",
    heroLead: (count) =>
      `Beantworten Sie nur die wichtigsten Fragen zu Standort, Team und Projekt. Unsere deterministische Regel-Engine prüft ${count} Programme auf EU-, nationaler und regionaler Ebene mit direkten Quellenlinks.`,
    heroStatProgrammes: "Programme",
    heroStatEu: "EU-weit",
    heroStatCountries: "EU-Länder abgedeckt",
    heroStatPrivacy: "Ohne Login",
    startButton: "Prüfung starten",
    browseAllButton: (count) => `Alle ${count} Programme ansehen`,
    howItWorksTitle: "Wie es funktioniert",
    pillar1Title: "1. Kurzprofil ausfüllen",
    pillar1Body: "Jede Frage ist optional. Offene Punkte schließen niemals ein Programm aus.",
    pillar2Title: "2. Klare Ergebnisse mit Quelle",
    pillar2Body: "Sofort sortiert nach Antragsberechtigung, Förderhöhe und nächster erreichbarer Frist.",
    pillar3Title: "3. Shortlist & PDF-Export",
    pillar3Body: "Prüft Ausschlüsse zwischen Programmen, zeigt knappe Chancen und exportiert eine Seite als PDF.",
    examplesTitle: "Oder direkt ein Beispielprofil testen",
    examplesSub: "Ein Klick lädt ein realistisches Startup-Profil inklusive Ergebnisübersicht.",
    loadExample: "Testen",
    wizardStepOf: (s, t) => `Schritt ${s} von ${t}`,
    wizardSkipNote: "Alle Angaben sind optional. Unbekanntes einfach offen lassen.",
    wizardPrev: "Zurück",
    wizardNext: "Weiter",
    wizardFinish: "Ergebnisse ansehen",
    wizardShowResults: (n) => (n > 0 ? `Ergebnisse ansehen (${n} Treffer)` : "Ergebnisse ansehen"),
    wizardClearField: "Leeren",
    wizardUnknown: "Offen",
    wizardAdvancedShow: (n) => `Erweiterte Angaben anzeigen (${n} optional)`,
    wizardAdvancedHide: "Erweiterte Angaben ausblenden",
    wizardLiveTitle: "Live-Vorschau",
    wizardLiveEligible: "Antragsberechtigt",
    wizardLiveOpen: "Prüfung offen",
    wizardLiveNearMiss: "Knapp ausgeschlossen",
    wizardQuickCountries: "Häufig gewählt",
    wizardAllCountries: "Alle Länder (27 EU-Staaten & weitere)",
    yes: "Ja",
    no: "Nein",
    derivedPreviewTitle: "Automatisch berechnet",
    derivedSme: "KMU-Klasse",
    derivedAge: "Alter",
    derivedDeMinimis: "De-minimis frei",
    monthsUnit: "Mon.",
    notDetermined: "Offen",
    steps: {
      location: "Standort & Gründung",
      company: "Größe & Team",
      project: "Projekt & F&E",
      funding: "Vorherige Förderung",
    },
    stepSubtitles: {
      location: "Wo sitzt das Startup und ist es bereits gegründet?",
      company: "Unternehmensgröße und Kerndaten zum Gründerteam.",
      project: "Themenfeld, Reifegrad und Forschungsanteil Ihres Vorhabens.",
      funding: "Bisher erhaltene Förderungen und Beihilfen.",
    },
    fields: {
      country: "Land des Unternehmenssitzes",
      state: "Bundesland",
      city: "Stadt (optional)",
      residenceState: "Hauptwohnsitz der Gründer (Bundesland)",
      founded: "Ist das Unternehmen bereits gegründet?",
      registrationDate: "Gründungsdatum / Handelsregister",
      legalForm: "Rechtsform",
      fte: "Mitarbeiter (VZÄ)",
      turnover: "Jahresumsatz (EUR)",
      balance: "Bilanzsumme (EUR)",
      hasRevenue: "Gibt es bereits erste Umsätze?",
      corpShareholders: "Halten andere Unternehmen >= 25 % Anteile?",
      corpShareholdersHelp: "Relevant für den unabhängigen EU-KMU-Status.",
      foundersCount: "Anzahl der Gründer",
      allFullTime: "Arbeiten alle geförderten Gründer in Vollzeit?",
      qualifications: "Qualifikation der Gründer (für EXIST-Betrag)",
      qualificationsHelp: "Optional für die genaue monatliche Stipendienberechnung.",
      maxYearsDegree: "Max. Jahre seit Studienabschluss im Team",
      universityHost: "Unterstützung durch Hochschule oder Forschungseinrichtung?",
      enrolledStudents: "Sind Gründer noch als Studierende eingeschrieben?",
      permanentEmployment: "Besteht nebenbei eine unbefristete Festanstellung?",
      womenLed: "Frau in leitender Rolle im Gründungsteam?",
      womenLedHelp: "Freiwillig. Wird nur für Programme wie Women TechEU genutzt.",
      tags: "Branche und Technologiefokus",
      maturity: "Reifegrad des Projekts",
      trl: "Technologiereifegrad (TRL 1 bis 9)",
      trlHelp: "TRL 5 bedeutet validierte Technologie in relevanter Umgebung.",
      rdActivity: "Eigene Forschung und Entwicklung (F&E)?",
      annualRdSpend: "Jährliche F&E-Ausgaben (EUR, optional)",
      foreignPartners: "Partnerländer im Ausland (ohne eigenes Land)",
      consortiumPartners: "Unabhängige Konsortialpartner gesamt (inkl. eigenem Startup)",
      buildsOnEu: "Baut auf Ergebnissen eines EU-Forschungsprojekts auf?",
      deMinimis: "Erhaltene De-minimis-Beihilfen (letzte 3 Jahre, EUR)",
      deMinimisHelp: "Der EU-Höchstbetrag liegt bei 300.000 EUR in drei Jahren.",
      priorProgrammes: "Bereits erhaltene Förderprogramme",
      equity: "Eingezahltes Eigenkapital (EUR, optional)",
    },
    legalForms: {
      limited_company: "Kapitalgesellschaft (GmbH, UG, Oy, SAS, SL)",
      partnership: "Personengesellschaft (GbR, OHG, KG)",
      sole_proprietor: "Einzelunternehmen",
      other: "Sonstige Rechtsform",
    },
    maturities: {
      idea: "Idee / Konzept",
      prototype: "Prototyp",
      pilot: "Pilotphase",
      market: "Am Markt",
    },
    qualifications: {
      doctorate: "Promotion (3.000 EUR/Mon.)",
      graduate: "Hochschulabschluss (2.500 EUR/Mon.)",
      vocational: "Ausbildung (2.000 EUR/Mon.)",
      student: "Studium (1.000 EUR/Mon.)",
    },
    smeClasses: {
      micro: "Kleinst (Micro)",
      small: "Klein (Small)",
      medium: "Mittel (Medium)",
      large: "Groß (Large)",
    },
    resultsTitle: "Ihre Förderprogramme",
    resultsSubtitle: (n) => `${n} Programme, ausgewertet auf Basis Ihrer Angaben`,
    referenceDateLabel: "Stichtag",
    editAnswers: "Angaben ändern",
    exportPdf: "PDF-Shortlist",
    printShortlist: "Drucken",
    resetProfile: "Neu starten",
    disclaimerTitle: "Hinweis",
    disclaimerBody:
      "Die Bewertung zeigt die Antragsberechtigung auf Basis Ihrer Angaben. Maßgeblich ist ausschließlich die verlinkte offizielle Richtlinie (kein Rechtsanspruch auf Zuschüsse, Ausnahme: steuerliche Förderung).",
    verdictEligible: "Auf Basis der Angaben antragsberechtigt",
    verdictEligibleShort: "Antragsberechtigt",
    verdictNeedsCheck: "Prüfung offen",
    verdictExcluded: "Ausgeschlossen",
    nearMissBadge: "Knapp ausgeschlossen",
    nearMissSectionLabel: "So wird es möglich",
    tabAll: "Alle",
    searchPlaceholder: "Programm, Anbieter oder Land suchen...",
    draftBadge: "Entwurf",
    draftTooltip: "Einzelne Detailkriterien aus der Richtlinie sind noch nicht vollständig modelliert.",
    statusToConfirm: "2027 offen",
    notOfficialBadge: "Noch nicht amtlich geprüft",
    notOfficialTooltip: "Alle Kriterien stützen sich bisher auf Sekundärquellen. Prüfen Sie die offizielle Richtlinie.",
    statusClosed: "Geschlossen",
    statusUpcoming: "Angekündigt",
    staleBadge: "Prüfdatum > 90 Tage",
    deMinimisWarning: (shortfall, headroom) =>
      `De-minimis-Grenze überschritten: Förderbetrag übersteigt freien Spielraum (${headroom}) um ${shortfall}.`,
    levelAll: "Alle Ebenen",
    levelEu: "EU",
    levelNational: "National",
    levelState: "Regional",
    followUpTitle: "Offene Programme direkt klären",
    followUpSubtitle: (n) =>
      `Beantworten Sie die wichtigsten offenen Fragen (${n}), um weitere Programme eindeutig zuzuordnen.`,
    followUpEmptyPrompt:
      "Noch keine Angaben hinterlegt. Starten Sie den kurzen Fragebogen oder beantworten Sie hier die ersten Schlüsselfragen.",
    followUpStartWizard: "Fragebogen starten",
    followUpShowAll: (n) => `${n} weitere offene Fragen anzeigen`,
    followUpShowLess: "Weniger anzeigen",
    followUpProgrammesImpact: (n) => `entscheidet ${n} ${n === 1 ? "Programm" : "Programme"}`,
    shortlistTitle: "Shortlist",
    shortlistSubtitle: "Kombinationen, Ausschlüsse und Reihenfolge prüfen",
    shortlistAdd: "Merken",
    shortlistAdded: "Gemerkt",
    shortlistEmpty: "Klicken Sie bei Programmen auf \"Merken\", um Ausschlüsse und Reihenfolge zu prüfen.",
    shortlistShowDetails: "Details & Reihenfolge",
    shortlistHideDetails: "Ausblenden",
    conflictsTitle: "Ausschlüsse & Konflikte",
    sequenceTitle: "Empfohlene Reihenfolge",
    cardAmountLabel: "Förderhöhe",
    cardEstimatedPrefix: "Geschätzt",
    cardMaxPrefix: "Bis zu",
    cardOwnContribution: "Eigenanteil",
    cardNextDeadline: "Nächste Frist",
    cardContinuous: "Laufend möglich",
    cardNoReachable: "Derzeit keine erreichbare Frist",
    cardUnreachableSkipped: (label, date) => `Übersprungen wegen Vorlaufzeit: ${label} (${date})`,
    cardDaysLeft: (d) => `noch ${d} Tage`,
    cardCriteriaScore: (p, t) => `${p} von ${t} Kriterien erfüllt`,
    cardShowCriteria: "Details & Quellen",
    cardHideCriteria: "Details ausblenden",
    cardOfficialLink: "Richtlinie öffnen",
    cardPassed: "Erfüllt",
    cardOpen: "Offen",
    cardFailed: "Nicht erfüllt",
    cardHard: "Pflicht",
    cardSoft: "Empfehlung",
    cardVerified: "Geprüft",
    cardSourceOfficial: "Offiziell",
    cardSourceSecondary: "Sekundär",
    cardSourceUnverified: "Ungeprüft",
    benefitTypes: {
      grant: "Zuschuss",
      stipend: "Stipendium",
      tax_credit: "Steuervorteil",
      investor_grant: "Investorenzuschuss",
      grant_and_loan: "Zuschuss & Darlehen",
      equity: "Beteiligung",
    },
    emptySection: "Keine Programme in dieser Kategorie.",
    emptyFilterResult: "Keine Programme passen zum aktuellen Filter.",
    resetFilters: "Filter zurücksetzen",
    footerNote: "Datenstand: 25.12.2026 · Deterministische Berechnung im Browser",
  },
  en: {
    appName: "Funding Eligibility Checker",
    tagline: "Startup funding eligibility in minutes",
    privacyBadge: "100% local in your browser. Nothing is transmitted.",
    navStart: "Start",
    navWizard: "Questionnaire",
    navResults: "Results",
    heroTitle: "Find the right public funding programmes for your startup in 2 minutes",
    heroLead: (count) =>
      `Answer just the key questions on location, team and project. A deterministic rule engine checks ${count} EU, national and regional programmes with direct source links.`,
    heroStatProgrammes: "Programmes",
    heroStatEu: "EU-wide",
    heroStatCountries: "EU countries covered",
    heroStatPrivacy: "No sign-up",
    startButton: "Start eligibility check",
    browseAllButton: (count) => `Browse all ${count} programmes`,
    howItWorksTitle: "How it works",
    pillar1Title: "1. Fill in a short profile",
    pillar1Body: "Every question is optional. Unknown answers never exclude a programme.",
    pillar2Title: "2. Clear, sourced verdicts",
    pillar2Body: "Sorted by eligibility, funding estimate and next reachable deadline.",
    pillar3Title: "3. Shortlist & PDF export",
    pillar3Body: "Checks conflicts between programmes, highlights near misses and exports a one-page PDF.",
    examplesTitle: "Or try a reference startup profile",
    examplesSub: "One click loads a realistic startup profile straight into the results.",
    loadExample: "Try profile",
    wizardStepOf: (s, t) => `Step ${s} of ${t}`,
    wizardSkipNote: "Every field is optional. Leave anything unsettled blank.",
    wizardPrev: "Back",
    wizardNext: "Next",
    wizardFinish: "See results",
    wizardShowResults: (n) => (n > 0 ? `See results (${n} eligible)` : "See results"),
    wizardClearField: "Clear",
    wizardUnknown: "Unsure",
    wizardAdvancedShow: (n) => `Show advanced options (${n} optional)`,
    wizardAdvancedHide: "Hide advanced options",
    wizardLiveTitle: "Live preview",
    wizardLiveEligible: "Eligible",
    wizardLiveOpen: "Needs check",
    wizardLiveNearMiss: "Near miss",
    wizardQuickCountries: "Popular",
    wizardAllCountries: "All countries (27 EU states & more)",
    yes: "Yes",
    no: "No",
    derivedPreviewTitle: "Computed automatically",
    derivedSme: "SME class",
    derivedAge: "Company age",
    derivedDeMinimis: "De minimis free",
    monthsUnit: "mo",
    notDetermined: "Open",
    steps: {
      location: "Location & stage",
      company: "Size & team",
      project: "Project & R&D",
      funding: "Prior funding",
    },
    stepSubtitles: {
      location: "Where is your startup based and is it incorporated yet?",
      company: "Company size and key facts about your founding team.",
      project: "Technology focus, maturity and research activity.",
      funding: "Previous public grants and state aid received.",
    },
    fields: {
      country: "Country of registered office",
      state: "German federal state",
      city: "City (optional)",
      residenceState: "Main residence of founders (German state)",
      founded: "Is the company already incorporated?",
      registrationDate: "Incorporation / commercial register date",
      legalForm: "Legal form",
      fte: "Headcount (FTE)",
      turnover: "Annual turnover (EUR)",
      balance: "Balance sheet total (EUR)",
      hasRevenue: "Generating revenue already?",
      corpShareholders: "Do other companies hold >= 25% shares?",
      corpShareholdersHelp: "Needed to determine independent EU SME status.",
      foundersCount: "Number of founders",
      allFullTime: "All funded founders working full time?",
      qualifications: "Founder qualifications (for EXIST estimate)",
      qualificationsHelp: "Optional: calculates exact monthly stipend rates.",
      maxYearsDegree: "Max years since graduation in the team",
      universityHost: "Hosted by a university or research institution?",
      enrolledStudents: "Any founders currently enrolled as students?",
      permanentEmployment: "Any founder in permanent employment alongside?",
      womenLed: "Woman in a leading role in the founding team?",
      womenLedHelp: "Optional. Used exclusively for programmes such as Women TechEU.",
      tags: "Sector and technology focus",
      maturity: "Project maturity",
      trl: "Technology Readiness Level (TRL 1 to 9)",
      trlHelp: "TRL 5 means technology validated in a relevant environment.",
      rdActivity: "Own research and development (R&D)?",
      annualRdSpend: "Annual R&D spend (EUR, optional)",
      foreignPartners: "Partner countries abroad (excluding your own)",
      consortiumPartners: "Total independent consortium partners (incl. you)",
      buildsOnEu: "Builds on results of an EU-funded research project?",
      deMinimis: "De minimis aid received (last 3 years, EUR)",
      deMinimisHelp: "The EU de minimis ceiling is EUR 300,000 over three years.",
      priorProgrammes: "Public funding programmes received so far",
      equity: "Paid-in equity on balance sheet (EUR, optional)",
    },
    legalForms: {
      limited_company: "Limited company (GmbH, UG, Oy, SAS, SL)",
      partnership: "Partnership (GbR, OHG, KG)",
      sole_proprietor: "Sole proprietorship",
      other: "Other legal form",
    },
    maturities: {
      idea: "Idea / concept",
      prototype: "Prototype",
      pilot: "Pilot",
      market: "On the market",
    },
    qualifications: {
      doctorate: "Doctorate (EUR 3,000/mo)",
      graduate: "Graduate (EUR 2,500/mo)",
      vocational: "Vocational (EUR 2,000/mo)",
      student: "Student (EUR 1,000/mo)",
    },
    smeClasses: {
      micro: "Micro",
      small: "Small",
      medium: "Medium",
      large: "Large",
    },
    resultsTitle: "Your funding programmes",
    resultsSubtitle: (n) => `${n} curated programmes checked against your profile`,
    referenceDateLabel: "Reference date",
    editAnswers: "Edit profile",
    exportPdf: "Export PDF",
    printShortlist: "Print",
    resetProfile: "Start over",
    disclaimerTitle: "Notice",
    disclaimerBody:
      "Verdicts indicate eligibility to apply on the stated facts. Only the linked official programme guideline is binding (no legal entitlement to grants, except statutory tax credits).",
    verdictEligible: "Eligible on stated facts",
    verdictEligibleShort: "Eligible",
    verdictNeedsCheck: "Needs check",
    verdictExcluded: "Excluded",
    nearMissBadge: "Near miss",
    nearMissSectionLabel: "How to qualify",
    tabAll: "All",
    searchPlaceholder: "Search programme, provider or country...",
    draftBadge: "Draft",
    draftTooltip: "Some guideline details are not modelled yet for this programme.",
    statusToConfirm: "2027 TBC",
    notOfficialBadge: "Not yet checked against official sources",
    notOfficialTooltip: "All criteria rest on secondary sources so far. Check the official guideline.",
    statusClosed: "Closed",
    statusUpcoming: "Upcoming",
    staleBadge: "Verified > 90d ago",
    deMinimisWarning: (shortfall, headroom) =>
      `De minimis limit exceeded: aid exceeds remaining headroom (${headroom}) by ${shortfall}.`,
    levelAll: "All levels",
    levelEu: "EU",
    levelNational: "National",
    levelState: "Regional",
    followUpTitle: "Resolve open programmes",
    followUpSubtitle: (n) =>
      `Answer the highest-impact open questions (${n}) to turn open programmes into clear verdicts.`,
    followUpEmptyPrompt:
      "No profile facts entered yet. Start the short questionnaire or answer the first key questions below.",
    followUpStartWizard: "Start questionnaire",
    followUpShowAll: (n) => `Show ${n} more open questions`,
    followUpShowLess: "Show fewer",
    followUpProgrammesImpact: (n) => `decides ${n} ${n === 1 ? "programme" : "programmes"}`,
    shortlistTitle: "Shortlist",
    shortlistSubtitle: "Check conflicts, incompatibilities and suggested order",
    shortlistAdd: "Save",
    shortlistAdded: "Saved",
    shortlistEmpty: "Click \"Save\" on programmes to check conflicts and suggested sequence.",
    shortlistShowDetails: "Details & order",
    shortlistHideDetails: "Hide",
    conflictsTitle: "Conflicts & exclusions",
    sequenceTitle: "Suggested sequence",
    cardAmountLabel: "Funding",
    cardEstimatedPrefix: "Est.",
    cardMaxPrefix: "Up to",
    cardOwnContribution: "own share",
    cardNextDeadline: "Next deadline",
    cardContinuous: "Continuous intake",
    cardNoReachable: "No reachable deadline right now",
    cardUnreachableSkipped: (label, date) => `Skipped due to lead time: ${label} (${date})`,
    cardDaysLeft: (d) => `${d} days left`,
    cardCriteriaScore: (p, t) => `${p} of ${t} criteria met`,
    cardShowCriteria: "Details & sources",
    cardHideCriteria: "Hide details",
    cardOfficialLink: "Official guideline",
    cardPassed: "Passed",
    cardOpen: "Open",
    cardFailed: "Failed",
    cardHard: "Required",
    cardSoft: "Guidance",
    cardVerified: "Verified",
    cardSourceOfficial: "Official",
    cardSourceSecondary: "Secondary",
    cardSourceUnverified: "Unverified",
    benefitTypes: {
      grant: "Grant",
      stipend: "Stipend",
      tax_credit: "Tax credit",
      investor_grant: "Investor grant",
      grant_and_loan: "Grant & loan",
      equity: "Equity",
    },
    emptySection: "No programmes in this category.",
    emptyFilterResult: "No programmes match your current filter.",
    resetFilters: "Reset filters",
    footerNote: "Dataset as of 2026-12-25 · Computed deterministically in your browser",
  },
};

/** Pick the German wording when available, otherwise fall back to English. */
export function localized(locale: Locale, en: string, de: string | undefined): string {
  return locale === "de" ? (de ?? en) : en;
}
