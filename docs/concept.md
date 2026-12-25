# Funding eligibility checker for startups: web app concept

Dec 25, 2026 · @Markus

## Summary

The checker asks a founder about 14 facts, tests them against the hard criteria of every programme in its database, and returns a sourced shortlist in under five minutes. Each programme lands in one of three states: eligible on the stated facts, needs a check, or excluded with the reason.

The LinkedIn post that prompted this is accurate on money and dates. All 12 deadlines and 11 of the 12 amounts hold up, with two caveats (EXIST pays less than stated for students and non-academic team members, and the Eurostars cap quoted is the Dutch one). Its weakness is what it leaves out:

- 5 of the 12 programmes are tied to one country or city, so most readers are excluded by location alone.
- Every programme has knock-out criteria the post does not mention: company age, headcount, team size, own funding, thematic focus, consortium rules.
- 2 of the January deadlines cannot be met by someone starting now, because a prior step (a GO on the short proposal, an eligibility letter) must already be complete.

That is the product insight. Lists of programmes are abundant. What founders lack is a fast, reliable answer to “does this apply to us, and why not”. The concept therefore puts a deterministic rule engine over a curated, dated and sourced programme database, and uses an LLM only to extract rules from guidelines and to explain verdicts, never to decide them.

One point on wording: for most grants there is no legal entitlement. The tool checks eligibility to apply (Antragsberechtigung), not a claim to the money. The tax-based Forschungszulage is the notable exception.

## Fact check of the 12 programmes in the post

The post’s deadlines are correct for all 12 programmes and its amounts for 11 (EXIST is incomplete); the conditions it omits decide who can apply. Checked on 25 December 2026 against the linked pages.

| Programme | Post says | Check | Knock-out criteria the post omits |
| --- | --- | --- | --- |
| [EIC Pathfinder Open](https://www.eura-ag.com/en/blog/eic-work-programme-2027-accelerator-step-scale-up) | Up to €4m, stage 1 due 25 Feb 2027 | Correct. Stage 2 follows on 16 Sep 2027 | Consortia only: at least three partners from three countries. Research stage, not a single-startup grant |
| [EIC Accelerator](https://www.eura-ag.com/en/blog/eic-work-programme-2027-accelerator-step-scale-up) | Up to €2.5m, short proposals any time, full proposals 20 Jan 2027 | Correct. Further cut-offs 17 Mar, 1 Sep, 4 Nov 2027 | Grant covers 70% of costs. TRL 5 or higher. A GO on the short proposal is needed before the full proposal, so 20 Jan is out of reach for new applicants. Three failed submissions end eligibility |
| [EIC Transition](https://www.bayfor.org/en/eu-funding/research-funding-programmes-for-smes/eic-transition.html) | Up to €2.5m, single applicant, closes 14 Sep 2027 | Correct. Single applicants are new in 2027. Some summaries give 16 Sep, so the portal date is binding | Must build on results of an eligible EU project (post mentions this). Feeder project generally ended less than 24 months before. Video pitch required |
| [Eurostars](https://www.rvo.nl/nl/subsidies-financiering/eurostars) | Up to €500,000 for the Dutch share, closes 4 Mar 2027 | Correct for the Netherlands (50% rate for SMEs). Funding is national: [German partners](https://www.euacc.ai/programmes/eurostars/md) get up to 50%, capped at €500,000 for all German partners together | Led by an innovative SME. Partners from at least two countries (post mentions this). Half of the costs stay with the company |
| [Bpifrance i-Lab](https://les-aides.fr/aide/Uk_f/oseo/concours-national-d-aide-a-la-creation-d-entreprises-de-technologies-innovantes-du-ministere-de-la-recherche.html) | Up to €600,000, closes 28 Jan 2027 | Correct (12:00 Paris time) | Company created in France. If already founded, registered after 1 Dec 2024. One application per candidate |
| [Berlin SIBB Incubator](https://sibb.de/en/incubator-apply/) | €2,500 per founder per month, 10 months, up to €100,000, closes 7 Feb 2027 | Correct | Only cybersecurity, trustworthy AI and deep tech. Working prototype required. No revenue yet. Full time and on site in Berlin. No permanent job, generally no enrolled students. No earlier Berlin Startup Scholarship |
| [Hamburg InnoFounder](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Hamburg/innofounder-wissensbasierte-gruendungsvorhaben.html) | Up to €2,500 per founder per month, up to 18 months, up to €75,000 | Correct for teams. Solo founders get up to €45,000 | Startup at most one year old, at most five employees, seat in Hamburg. At most three funded persons |
| [EXIST Gründungsstipendium](https://www.ptj.de/exist/gruenderstipendium) | €2,500 to €3,000 a month for 12 months | Partly. €3,000 with a doctorate, €2,500 for graduates, but €2,000 with a vocational qualification and €1,000 for students. Plus up to €30,000 material costs for teams and €5,000 coaching | Team of at most three. Graduates within five years of their degree. Students need half their studies completed. Application runs through a university or research institution (post mentions this) |
| [Vinnova Innovative Startups](https://www.vinnova.se/en/calls-for-proposals/innovative-startups/innovative-startups-2026) | Up to SEK 500,000, closes 12 Jan 2027 | Correct | Swedish company, at most 10 full-time equivalents, at most 10 years old on 23 Mar 2027, not funded in the 2025 call |
| [Business Finland Sprint](https://www.businessfinland.fi/en/services/funding/calls/2026/ongoing-sprint-grant-funding/) | €75,000 to €100,000, continuous call | Correct. Continuous since 1 Sep 2026, 75% of project costs | Finnish limited company with fewer than 50 employees. At least €50,000 equity financing on the balance sheet. Two committed people in Finland. Under five years old: no earlier Business Finland funding. Two thirds of costs must be R&D |
| [Women TechEU](https://womentecheurope.eu/active-calls/) | €75,000, next full proposal deadline 14 Jan 2027 | Correct | Two steps: an eligibility letter must come first (weekly cut-offs), so 14 Jan only works for teams already cleared. Later 2027 deadlines differ between the programme site and [third-party listings](https://iuk-business-connect.org.uk/opportunities/women-techeu-2026-27/) |
| [Creative Europe, video games](https://euagenda.eu/events/2027/02/02/european-video-games-and-immersive-content-crea-media-2027-devvgim) | Up to €200,000, closes 2 Feb 2027 | Correct (17:00 Brussels time, [amount](https://eufundingportal.eu/?p=28620) from a secondary source) | For European game producers and XR studios. Development phase of narrative games and immersive content only |

Two patterns matter for the product. Location alone removes i-Lab, SIBB, InnoFounder, Vinnova and Sprint for most readers. And a deadline is only useful together with its lead time, as the EIC Accelerator and Women TechEU rows show.

## Programmes the post leaves out

For a startup based in Germany, the most relevant grants are not in the post at all. These belong in the first version of the database.

| Programme | Level | What it gives | Hard criteria the engine can test |
| --- | --- | --- | --- |
| [Forschungszulage](https://www.ihk.de/regensburg/fachthemen/innovation/foerderprogramme-fuer-innovationen/steuerliche-forschungsfoerderung-forschungszulage--4824522) | Federal | Tax credit of 25% of eligible R&D costs, 35% for SMEs, on a base of up to €12m a year from 2026 | Taxable in Germany, eligible R&D project, SME status for the higher rate. No deadline and no competition |
| [ZIM](https://www.ihk.de/nordschwarzwald/innovationn/innovation/foerderprogramme/zim-6415284) | Federal | R&D grants on eligible costs of up to €690,000 for a single project. Small young companies get 45% alone and up to 60% in international cooperation | Company size class, age under 10 years for the young-company rate and for feasibility studies, at most two projects a year |
| [INVEST](https://www.ihk.de/halle/ihr-unternehmen-unsere-serviceangebote/finanzierung-und-foerderung/innovations-und-forschungsfoerderung/invest-zuschuss-fuer-wagniskapital-5455798) | Federal | 15% grant to business angels on their investment, which makes a round easier to close | [Startup](https://www.bundeswirtschaftsministerium.de/INVEST) at most seven years old with fewer than 50 full-time equivalents. Guideline runs to December 2026, so the 2027 status needs checking |
| [Pro FIT Frühphasenfinanzierung](https://www.ibb.de/en/foerderprogramme/pro-fit-fruehphasenfinanzierung.html) | Berlin | Grants and loans of up to €500,000 for launch costs | Newly established small technology company based in Berlin |
| [GründungsBONUS Plus](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Berlin/gruendungsbonusplus-unterstuetzung-aufbau-startup.html) | Berlin | Grant for the build-up phase | Berlin seat, technological, digital, creative or sustainable business model |
| [Berliner Startup Stipendium](https://www.berlin.de/sen/wirtschaft/gruenden-und-foerdern/gruendungs-und-startup-foerderung/finanzielle-foerderung/zuschuesse/20260420_eng_uebersicht_berlinde_final.pdf), other incubators | Berlin | Same stipend as SIBB, awarded through several incubators | Each incubator has its own focus and batch dates, so matching happens per incubator, not per programme |
| [InnoRampUp](https://ifbhh.de/api/services/document/590) | Hamburg | Grants of up to €150,000 per company | Highly innovative technology startup, under two years old, seat in Hamburg |

Beyond single programmes, four cross-cutting rules decide many cases and are invisible in any list:

- **SME status.** Size class depends on headcount, turnover and ownership links, not on headcount alone. Sprint, for example, [counts group relationships](https://www.businessfinland.fi/en/services/funding/calls/2026/ongoing-sprint-grant-funding/).
- **De minimis ceiling.** Several of these grants (SIBB stipend, Sprint, ZIM feasibility studies) count against the EU de minimis limit of €300,000 per company over three years.
- **No start before approval.** Many guidelines exclude projects that [have already begun](https://www.ifbhh.de/api/services/document/3876).
- **Exclusions between programmes.** A previous Berlin Startup Scholarship blocks SIBB; earlier Business Finland funding blocks Sprint; some stipends [must be applied for in a fixed order](https://www.ihk.de/schwaben/produktmarken/digitalisierung/foerderprogramme/start-zuschuss--5089366).

## What exists today and where the gap is

The tools reviewed here help founders search for programmes; none of them returns a verdict per criterion with its source across state, federal and EU level in one pass.

| Tool | What it does | Gap for a quick eligibility check |
| --- | --- | --- |
| [Förderdatenbank des Bundes](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Bund/BMWi/exist-gruendungsstipendium.html) | Official catalogue with filters for region, type and recipient. [More than 2,400 programmes](https://kpmg.com/de/de/home/themen/2024/01/der-deutsche-foerderdschungel.html) as of 2024 | The founder reads each guideline. No profile, no verdict, no EU calls |
| [EIC programme finder](https://eic.ec.europa.eu/programme-finder-33_en) | Routes applicants between EIC schemes by applicant type and TRL | EIC only |
| [EUACC](https://www.euacc.ai/programmes/eurostars) | Structured programme pages with deadlines, checklists and an assistant | Programme by programme. Mostly EU level and selected national schemes |
| [Für-Gründer Fördermittelcheck](https://www.fuer-gruender.de/kapital/foerdermittel/) and similar | Free check that leads into expert consulting | The result comes from a consultant, not from the tool. Built for lead generation |
| [Grantbite](https://www.grantbite.com/de/funding/innofounder-hamburg-startup-foerderung), [Reflecta](https://foerdermittelkompass.reflecta.org/grants/innofounder) | Summarised programme pages in several languages | Summaries to read, no check against a company profile |

KPMG reported in 2024 that a federal “Förderfinder” is meant to replace the Förderdatenbank. Its scope and timing should be checked before building, because it could become either a competitor or a data source.

The gap is therefore not data volume. It is the step from “here are programmes that match your filters” to “here is why you qualify, why you do not, and what would change that”.

## Product concept

The product is a five-minute wizard that ends in a shortlist a founder can act on, with every verdict traceable to a sentence in an official source. Knock-out criteria are tested first and the cheapest questions are asked first.

### User flow

1. **Start without an account.** The founder enters a company name or register number (prefill from public register data where available) or answers by hand.
2. **Core profile, 14 questions.** These cover almost every hard criterion found in the 19 programmes reviewed above.
3. **Instant result in three lists.** Eligible on the stated facts, needs a check, excluded. Excluded programmes stay visible with the single reason, because that is what a list like the LinkedIn post cannot tell the reader.
4. **Follow-up questions only where they matter.** A question such as “does the project build on results of an EU-funded research project?” appears only if EIC Transition is still in play.
5. **Programme card.** Verdict per criterion with a link to the source passage and the date it was last verified, the amount this team could receive, the own contribution, the next deadline and whether it is still reachable given the lead time.
6. **What would change the verdict.** Near misses are named: add a partner from a second country, apply before the company turns one year old, move the registered office.
7. **Save and follow.** With an account: deadline alerts, notice when a rule change flips a verdict, a one-page funding roadmap as PDF, and the link to the official application page.

### The 14 core questions

| Block | Question | Decides for example |
| --- | --- | --- |
| Location | Country, federal state and city of the registered office | All state programmes, i-Lab, Vinnova, Sprint |
| Location | Main residence of the founders | Berlin Startup Stipendium |
| Company | Founded yet, legal form, date of registration | InnoFounder (one year), INVEST (seven years), ZIM young-company rate (ten years) |
| Company | Headcount in full-time equivalents | InnoFounder (five), Vinnova (ten), SME class |
| Company | Turnover and balance sheet total, any revenue so far | SME class, SIBB (no revenue) |
| Company | Shareholders holding 25% or more that are companies | SME status, EIC third-country control |
| Team | Number of founders, all full time | SIBB (two to four), EXIST (up to three) |
| Team | Degrees and years, current tie to a university or research institution | EXIST |
| Team | Share and roles of women in the founding team | Women TechEU, Gründerinnen bonuses |
| Project | Sector and technology tags | SIBB focus, Creative Europe, deep tech schemes |
| Project | Maturity: idea, prototype, pilot, on the market, plus TRL self-assessment | EIC schemes, SIBB (prototype, no market entry) |
| Project | Own R&D activity and yearly R&D spend | Forschungszulage, ZIM, Sprint |
| Project | Partners in other countries | Eurostars, Pathfinder |
| Funding | Public funding received so far, by programme and amount | De minimis ceiling, exclusion rules |

### Worked example

A Berlin GmbH, eight months old, three full-time founders (one doctorate, two graduates of 2023), four staff, working prototype of an AI fraud-detection product, no revenue, no foreign partner, no public funding so far.

| Programme | Verdict | Reason shown to the founder |
| --- | --- | --- |
| Pro FIT Frühphasenfinanzierung | Eligible on stated facts | Small, newly established technology company in Berlin |
| Forschungszulage | Eligible on stated facts | SME with own R&D. Next step: certification of the R&D project |
| SIBB Incubator | Needs a check | Team size, prototype and revenue fit. Open: thematic fit with trustworthy AI, on-site presence, no side employment |
| EXIST Gründungsstipendium | Needs a check | Degrees are recent enough and the team is three. Open: a university or research institution must host and submit |
| EIC Accelerator | Needs a check | Single SME fits. Open: TRL 5 reached, 30% own financing. First reachable full-proposal date is 17 Mar 2027 at the earliest |
| Eurostars | Excluded, near miss | No partner from a second country. One foreign partner changes the verdict |
| EIC Pathfinder Open | Excluded | Needs a consortium of three partners from three countries |
| InnoFounder, Vinnova, Sprint, i-Lab | Excluded | Registered office is not in Hamburg, Sweden, Finland or France |

## Eligibility engine

Verdicts come from deterministic rules with three-valued logic, so the same profile always gets the same answer and every answer can be traced to its source.

### Three kinds of criteria

| Kind | Examples | How the tool treats it |
| --- | --- | --- |
| Hard, machine-checkable | Seat, company age, headcount, legal form, team size, prior funding | Rule evaluates to true, false or unknown |
| Soft, self-assessed | “Innovative”, TRL, “deep tech”, thematic fit | Guided self-assessment with examples from the guideline. Never excludes, at most “needs a check” |
| Competitive | Jury quality, budget, ranking | Not eligibility. Shown as effort and, where published, success rates |

### Verdict logic

- **Excluded:** at least one hard criterion is false. The card names it.
- **Eligible on stated facts:** all hard criteria are true.
- **Needs a check:** no hard criterion is false, but at least one hard or soft criterion is unknown. The card lists the open points.

An unknown answer never excludes. That keeps the wizard short and makes follow-up questions worth answering.

### How a rule is stored

Each criterion is one record with its test, its source and its validity. Example for the company-age rule of InnoFounder:

```json
{
  "programme": "innofounder-hh",
  "criterion": "company_age_max",
  "kind": "hard",
  "test": { "field": "company.age_months", "op": "<=", "value": 12, "at": "application_date" },
  "if_not_founded": "pass",
  "explain": "Startup is at most one year old",
  "source_url": "https://www.foerderdatenbank.de/...innofounder...",
  "source_quote": "Ihr Startup höchstens 1 Jahr alt ist",
  "verified_at": "2026-12-25",
  "valid_to": null
}
```

### Derived facts

The engine computes what guidelines ask for but founders do not know offhand:

- **SME class** from headcount, turnover, balance sheet and ownership links.
- **Age at the programme’s own reference date.** Vinnova counts age on its decision date, i-Lab from the registration date, InnoFounder at application.
- **De minimis headroom** from funding already received.
- **Reachable deadline** from today plus the programme’s lead time (prior GO, eligibility letter, host institution).
- **Achievable amount** from team and budget. EXIST for the example team: one doctorate and two graduates give €8,000 a month, €96,000 over 12 months, before material costs and coaching.

### Rules across programmes

A second rule set covers combinations: exclusions (prior Berlin Startup Scholarship, earlier Business Finland funding), benefits that cannot be combined (SIBB stipend with unemployment or parental benefits), and sequence. The output is a suggested order, for example a stipend first, an R&D grant next, the Forschungszulage alongside from the first R&D euro.

### Where the LLM is used

- Extracting candidate rules from guidelines into the schema above, for human approval.
- Explaining a verdict in plain language, grounded in the stored source quote.
- Answering follow-up questions about a programme from its stored documents.

It does not produce the verdict. That choice keeps results reproducible and limits liability.

## Programme database and how it stays current

The database is the product; its value depends on every rule carrying a source and a verification date. Keeping it current is the main running cost.

### Why freshness needs its own process

This one research pass already produced five cases where a stale or secondary record would mislead a founder:

- EIC Transition 2027 is listed with 14 September by some sources and 16 September by others.
- Women TechEU deadlines after January 2027 differ between the programme site and third-party listings.
- The INVEST guideline is dated to run until December 2026.
- The Hamburg InnoFinTech page still shows an application date of 31 October 2025.
- EIC rules changed for 2027: Pathfinder Open became two-stage and Transition moved to single applicants.

### Data model

| Entity | Holds |
| --- | --- |
| Programme | Provider, level (EU, federal, state, city), funding type, purpose, official URL |
| Call | Opening date, deadline, stage, lead-time requirements, status |
| Criterion | Test, kind, explanation, source URL and quote, verified date, validity period |
| Benefit | Amount formula, funding rate, duration, de minimis flag |
| Source document | Guideline or call text, hash, date fetched |
| Change log | What changed, when, who approved |

### Update pipeline

1. A scheduled job fetches each official page and guideline and compares it with the stored hash.
2. On a change, the LLM proposes a diff of the affected rules and dates.
3. An editor approves or corrects the proposal. Nothing goes live unreviewed.
4. The new version is published with a new verified date.
5. Saved profiles are re-evaluated, and users are notified when a verdict or deadline changes.

Two rules for sources: only official programme pages and guidelines count as the record, aggregators serve as leads; and any rule not verified for 90 days is shown as “to be confirmed” on the card.

### Scope

Start with 40 to 60 programmes that a German startup can actually use: federal schemes, Berlin and Hamburg, and the EU calls open to single companies or small consortia. Other federal states and countries follow by demand. Grants, stipends and tax credits come first; loans and public equity can be added as a second funding type.

## Architecture and tech stack

The system has two halves that meet in the rule engine: a reviewed data pipeline that publishes rules, and a wizard that evaluates a profile against them.

```mermaid
flowchart LR
  subgraph Data side
    A[Official sources] --> B[Watcher and LLM: drafts rule changes] --> C[Editor review] --> D[(Programme database)]
  end
  subgraph Founder side
    E[Founder wizard: 14 questions] --> F[Rule engine: true, false, unknown] --> G[Shortlist: three sourced states] --> H[Alerts, PDF, links]
  end
  D -- published rules with source and date --> F
```

Data side\
Founder side\
published rules with source and date\
Official sources · Portals, guidelines\
Watcher and LLM · Drafts rule changes\
Editor review · Approves each rule\
Programme database · Rules, calls, quotes\
Founder wizard · 14 core questions\
Rule engine · True, false, unknown\
Shortlist · Three sourced states\
Follow-up · Alerts, PDF, links

The LLM sits only on the data side, between the official sources and the editor. A founder’s verdict is computed from published rules, which is why it can be shown instantly and without an account.

| Layer | Proposed choice | Reason |
| --- | --- | --- |
| Web app | React framework such as Next.js, wizard as a client-side form | First result without login, fast on mobile |
| Rule engine | Pure TypeScript module shared by browser and server | Same verdict everywhere. Testable against a fixed set of reference profiles |
| Database and auth | Postgres with row-level security, for example Supabase in an EU region | Rules, calls and saved profiles in one place with little operations work |
| Ingestion | Scheduled worker: fetch, hash, LLM extraction through an API, queue for review | Change detection is cheap, review stays human |
| Admin | Internal review screen with diff of old and new rule next to the source text | Makes a rule update a two-minute task |
| Notifications | Email plus calendar export for deadlines | No app needed |

Privacy by design: the first check runs in the browser and stores nothing. A profile is saved only when the founder creates an account, hosting stays in the EU, and the question about women in the founding team is optional and kept at team level.

## MVP, roadmap and business model

A usable first version needs the wizard, about 40 programmes and the review screen; everything else builds on proven accuracy.

### Three phases, each with a gate

1. **MVP, six to eight weeks.** The 14-question wizard, 40 programmes (federal, Berlin, Hamburg, EU), three-state verdicts, programme cards with sources, PDF export, admin review screen. Gate: on 50 test profiles reviewed by a funding expert, at least 95% of hard-criteria verdicts are correct, and median time to a result is under five minutes.
2. **Follow and plan.** Accounts, deadline and rule-change alerts, near-miss hints, amount calculator, funding roadmap across programmes, remaining federal states. Gate: a meaningful share of users return for a second session or act on an alert.
3. **Scale.** Further countries (France, Netherlands, Nordics), English and German throughout, white-label version and API, optional application assistant. Gate: first paying partner.

### Business model

Free for founders, paid by organisations that serve many of them.

| Revenue line | Customer | Note |
| --- | --- | --- |
| White-label licence | Startup hubs, incubators, universities, banks, chambers, economic development agencies | The strongest fit: these organisations answer the same eligibility questions every day |
| Qualified referrals | Grant consultants, tax advisers for the Forschungszulage | Clearly labelled, and never allowed to influence a verdict or the order of results |
| Premium for teams | Startups with several open applications | Alerts, roadmap, application workspace |

### What success looks like

- Accuracy of hard-criteria verdicts against expert review.
- Share of programmes verified within the last 90 days.
- Time from a rule change on an official page to the published update.
- Applications started from a programme card.

## Risks and open questions

The largest risk is a wrong “eligible” on stale data; the design answers it with dated sources, human review and cautious wording.

| Risk | Mitigation |
| --- | --- |
| A verdict is read as a promise of funding | Wording “eligible on stated facts”, a visible note that [no claim to funding exists](https://gruenderplattform.de/startup-gruenden/startup-foerderung) for grant programmes, link to the binding guideline on every card |
| Rules go stale | Hash-based change detection, 90-day verification flag, change log |
| Soft criteria are over-interpreted | They never exclude and never produce “eligible” alone |
| Upkeep cost grows with every programme | Narrow scope first, demand decides the next region, partners can co-maintain their own programmes |
| A public Förderfinder covers the same ground | Position on verdict quality, EU plus state coverage and white-label use, and reuse public data where it is open |
| Referral revenue undermines trust | Verdicts and ranking are computed before and apart from any partner logic |

### Decisions needed before a build

- [ ] Scope of the first version: Germany with EU calls, or several countries from the start?
- [ ] Operator: an independent product, or a service offered by an ecosystem organisation to its members?
- [ ] Languages at launch: German, English or both?
- [ ] Funding types: grants, stipends and tax credits only, or loans and public equity as well?
- [ ] Who reviews rule changes, and with how many hours a week?
- [ ] Status of INVEST from January 2027 and of the federal Förderfinder.

## Sources

Pages and search excerpts used for this document on 25 December 2026. Official pages are marked; the rest are secondary and were used as leads or where the official page was not readable.

**EU**

- [EURA: EIC Work Programme 2027](https://www.eura-ag.com/en/blog/eic-work-programme-2027-accelerator-step-scale-up) (secondary summary of the work programme)
- [BayFOR: EIC Transition](https://www.bayfor.org/en/eu-funding/research-funding-programmes-for-smes/eic-transition.html)
- [Women TechEU: active calls](https://womentecheurope.eu/active-calls/) (official)
- [Innovate UK Business Connect: Women TechEU 2026-27](https://iuk-business-connect.org.uk/opportunities/women-techeu-2026-27/)
- [EU Agenda: Creative Europe video games call](https://euagenda.eu/events/2027/02/02/european-video-games-and-immersive-content-crea-media-2027-devvgim) and [EU Funding Portal](https://eufundingportal.eu/?p=28620)
- [EUACC: Eurostars](https://www.euacc.ai/programmes/eurostars/md)

**National and regional**

- [RVO: Eurostars](https://www.rvo.nl/nl/subsidies-financiering/eurostars) (official, Netherlands)
- [Les-aides.fr: Concours d’innovation i-Lab](https://les-aides.fr/aide/Uk_f/oseo/concours-national-d-aide-a-la-creation-d-entreprises-de-technologies-innovantes-du-ministere-de-la-recherche.html)
- [SIBB Incubator: application](https://sibb.de/en/incubator-apply/) (official)
- [Berlin Senate: Berlin Startup Scholarship overview](https://www.berlin.de/sen/wirtschaft/gruenden-und-foerdern/gruendungs-und-startup-foerderung/finanzielle-foerderung/zuschuesse/20260420_eng_uebersicht_berlinde_final.pdf) (official)
- [Förderdatenbank: InnoFounder](https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Hamburg/innofounder-wissensbasierte-gruendungsvorhaben.html) (official) and [IFB Hamburg flyer](https://ifbhh.de/api/services/document/590) (official)
- [Projektträger Jülich: EXIST Gründungsstipendium](https://www.ptj.de/exist/gruenderstipendium) (official)
- [Vinnova: Innovative Startups 2026](https://www.vinnova.se/en/calls-for-proposals/innovative-startups/innovative-startups-2026) (official)
- [Business Finland: Sprint Grant](https://www.businessfinland.fi/en/services/funding/calls/2026/ongoing-sprint-grant-funding/) (official)
- [IHK Regensburg: Forschungszulage](https://www.ihk.de/regensburg/fachthemen/innovation/foerderprogramme-fuer-innovationen/steuerliche-forschungsfoerderung-forschungszulage--4824522)
- [IHK Nordschwarzwald: ZIM](https://www.ihk.de/nordschwarzwald/innovationn/innovation/foerderprogramme/zim-6415284)
- [BMWE: INVEST](https://www.bundeswirtschaftsministerium.de/INVEST) (official) and [IHK Halle: INVEST](https://www.ihk.de/halle/ihr-unternehmen-unsere-serviceangebote/finanzierung-und-foerderung/innovations-und-forschungsfoerderung/invest-zuschuss-fuer-wagniskapital-5455798)
- [IBB: Pro FIT Frühphasenfinanzierung](https://www.ibb.de/en/foerderprogramme/pro-fit-fruehphasenfinanzierung.html) (official)

**Landscape**

- [KPMG: Der deutsche Förderdschungel](https://kpmg.com/de/de/home/themen/2024/01/der-deutsche-foerderdschungel.html)
- [Gründerplattform: Startup-Förderung](https://gruenderplattform.de/startup-gruenden/startup-foerderung)
- [Für-Gründer: Fördermittel](https://www.fuer-gruender.de/kapital/foerdermittel/)

Not verified against an official page: the German Eurostars cap, the Creative Europe maximum of €200,000, the EU de minimis ceiling (stated from general knowledge) and the exact GründungsBONUS Plus amount, which is why that row gives none.
