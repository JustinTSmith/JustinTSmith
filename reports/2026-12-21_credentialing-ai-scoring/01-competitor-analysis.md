# AI-Native Constructed-Response Scoring for Credentialing Bodies: Competitor Analysis

Research date: 2026-12-21
Mode: sub-skill (called from analyze-idea). Context comes from `00-brief.md`. Nothing was asked of the user.

**Evidence tags:** FACT = sourced from a URL below. ASSUMPTION = my inference. UNKNOWN = not found.

**Research limits (read first).**
- WebFetch could not reach most vendor sites (questionmark.com, ets.org, tryhackme.com, credentialingexcellence.org all failed DNS in this sandbox). Those pages were read only through WebSearch summaries.
- The WebSearch budget ran out partway through. Nothing was checked against ad libraries, G2/Capterra, BuiltWith, Glassdoor, Crunchbase or Wayback.
- As a result, SEO, ad spend, social, tech stack, community, traffic, AI discoverability and review mining (dimensions 6-9, 10-12, 14, 16) are mostly UNKNOWN. I have not filled them with guesses.
- Competitor count is 9. The depth is thin per competitor.

---

## RED OCEAN VALIDATION

- [x] Multiple competitors exist with paying customers. FACT: in K-12 and language testing (Pearson IEA, ETS e-rater and SpeechRater, Cambium, Measurement Inc). In professional certification and licensing specifically: UNKNOWN. I found no named licensee or customer.
- [x] At least one competitor is well-funded or profitable. FACT: ETS, Pearson, Prometric and Cambium are large incumbents. Learnable.ai is reported at $14.84M total (CB Insights, an aggregator, not verified).
- [ ] Customers already pay for this type of solution in credentialing. UNKNOWN. Prometric says Finetune Score exists but names no customers. Learnosity sells essay scoring "for as little as 1c per essay" (vendor page).
- [x] Market large enough to support another player. ASSUMPTION. No credentialing-specific market-size data was found. This belongs to the market-sizing dimension.

Result: 3 of 4 boxes checked, but the credentialing-specific boxes rest on thin evidence. The AI-scoring market is validated in K-12 and language testing. It is **not yet validated in mid-size certification and licensing**. Treat that as a yellow flag, not an opportunity. A quiet niche can mean slow buyers or no budget, not an empty field.

---

## COMPETITOR ROSTER

| # | Competitor | Type | Founded | HQ / team | Headcount | Funding | Est. revenue | Pricing model | Entry price | Primary channel |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | ETS (e-rater, c-rater, SpeechRater, licensed IP) | Direct/adjacent: engines licensed to others | 1947 (ASSUMPTION) | US (Princeton NJ, ASSUMPTION) | UNKNOWN | Non-profit | UNKNOWN | Licensing, "flexible terms", 30+ IP solutions | Not public | Direct/enterprise |
| 2 | Pearson (Intelligent Essay Assessor, Continuous Flow; Pearson VUE) | Direct: hybrid human+AI | n/a | UK/US | UNKNOWN | Public company | UNKNOWN | Not public | Not public | Enterprise |
| 3 | Prometric Finetune Score (built with Learnable.ai) | Direct: closest to the idea | Prometric: UNKNOWN | UNKNOWN | UNKNOWN | Prometric: UNKNOWN. Learnable.ai: $14.84M total (CB Insights) | UNKNOWN | API; not public | Not public | Test-owner relationships |
| 4 | Questionmark (Learnosity AI Labs) AI Scoring | Direct: tooling | UNKNOWN | UNKNOWN | UNKNOWN | Part of Learnosity | UNKNOWN | Not public ("Talk to us") | Not public | Platform upsell |
| 5 | Learnosity Feedback Aide | Direct: tooling | UNKNOWN | Dublin (ASSUMPTION) | UNKNOWN | UNKNOWN | UNKNOWN | Per essay | "As little as 1c per essay" | Developer/platform |
| 6 | Cambium Assessment (+ Measurement Inc for human scoring) | Adjacent: K-12 | UNKNOWN | US | UNKNOWN | Private (ASSUMPTION) | UNKNOWN | Contract | Not public | Government RFPs |
| 7 | Graide (UK; also sold via Inspera) | Adjacent: marking aid | 2020-ish (ASSUMPTION) | Birmingham UK | UNKNOWN | £1.65M seed-stage (2024) | UNKNOWN | Third-party listings conflict: £30/student/yr; $36,931/yr; GetApp $50,000 for Learnosity (unreliable) | UNKNOWN | Universities, Jisc, Inspera |
| 8 | Sainaptic (UK) | Adjacent: exam boards and training providers | UNKNOWN | UK | UNKNOWN | £1M seed (Oct 2026) | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN |
| 9 | Vretta | Adjacent: Canadian K-12 delivery plus e-scoring | UNKNOWN | Canada | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | Provincial contracts |

Also noted, not profiled:
- NBME's INCITE patient-note scorer (internal, from the retired USMLE Step 2 CS).
- Emmersion (AI speaking and writing scoring; acquired by IXL Learning in Sept 2022; 700+ customers, self-reported).
- Academic or open tools: NYU "Viva" oral-exam LLM panel, TryHackMe's in-house certification grader.
- Frontier-model APIs (the real substitute).

**Sources:** Prometric Finetune Score: https://prnewswire.com/news-releases/prometric-unveils-ai-powered-auto-scoring-technology-designed-to-transform-high-volume-grading-302309232.html. Learnable.ai funding: https://www.cbinsights.com/company/learnableai. Learnosity: https://learnosity.com/products/ai-assisted-scoring-and-feedback and https://www.questionmark.com/platform/ai-scoring/. ETS licensing: https://www.ca.ets.org/eas/licensing.html. Pearson: https://pearsonassessments.com/large-scale-assessments/k-12-large-scale-assessments/automated-scoring.html. Graide: https://www.birmingham.ac.uk/news/2024/exam-marking-platform-raises-1.6m-to-target-us-growth and https://inspera.com/?p=12372. Sainaptic: https://tech.eu/2026/10/13/sainaptic-lands-ps1m-to-expand-ai-assisted-marking-technology/. Emmersion: https://trainingindustry.com/press-release/measurement-and-analytics/emmersion-raises-5-5-million-in-an-early-stage-round-of-funding-led-by-sepio-capital/.

**Cost structure signal.** HQ locations for the large incumbents are UNKNOWN from this research, except that ETS, Pearson and Prometric are large enterprises (ASSUMPTION: US/UK, Tier 1-2 cost). The UK startups (Graide, Sainaptic) are small seed-funded teams. The relevant pricing floor is not headcount. It is Learnosity's "1c per essay" (FACT, vendor page) and the sub-$1-per-oral-exam LLM grading cost in the NYU Viva paper (FACT: https://arxiv.org/abs/2603.18221). **Raw scoring per response is heading toward cents.** Per-response pricing for bare scoring has no room for a premium. The price has to be justified by the psychometrician sign-off and the evidence pack, not by the score.

---

## PER-COMPETITOR DEEP DIVES

### 1. Prometric Finetune Score (with Learnable.ai). Highest threat

**Profile**: AI auto-scoring sold by one of the largest test-delivery providers, which already has certification and licensure test owners as customers (ASSUMPTION based on its stated 8M+ test-takers a year, FACT per press release).
**Funding & corporate**: Prometric ownership and funding UNKNOWN here. Learnable.ai reportedly Series A, $14.84M total (CB Insights, aggregator, unverified).
**Product**: Launched Nov 2024 at the Asia Association of Test Publishers conference. Combines AI with OCR for handwritten math and science. API integration. Claims "over 95% accuracy" (company claim, unverified, metric undefined). Part of the Finetune AI line (Generate, Catalog, Score). FACT: prnewswire link above.
**Pricing**: not public. UNKNOWN.
**GTM**: bundled into existing test-owner relationships. This is the main distribution advantage over us.
**Customers**: none named. UNKNOWN.
**Moat**: real = distribution into test owners already on Prometric. Fake = "AI accuracy".
**Vulnerabilities:**
1. The launch positioning is high-volume K-12-style grading (math and science), not mid-size credentialing programs with 500-5,000 responses a year. ASSUMPTION from press release wording.
2. No public validity or fairness evidence package, no psychometrician sign-off offered in the announcement. UNKNOWN beyond the press release.
3. A single "accuracy" number is the headline. That is the claim the NCCA and standards-based buyer will not accept alone.
**THREAT LEVEL: High.** They can add an evidence pack as a feature and sell it to existing accounts.

### 2. Questionmark AI Scoring / Learnosity Feedback Aide

**Profile**: Assessment-platform vendors with AI scoring built by Learnosity AI Labs. Sells to teams that already use the platform. Questionmark is common in certification (ASSUMPTION, not verified).
**Product**: rubric-based (analytic rubric) scoring of essays, short answers, and audio/video responses. "Keeping you in control of the final score" (Questionmark page, FACT via search summary). 25,000 character limit per response (FACT, Questionmark FAQ).
**Pricing**: Learnosity says essay scoring "as little as 1c per essay", custom pricing otherwise (FACT: https://learnosity.com/products/ai-assisted-scoring-and-feedback). Questionmark: not published. A GetApp "starting price" of $50,000 is an aggregator figure. Do not rely on it.
**Moat**: workflow lock-in to the platform (real); AI scoring itself (fake, same models as everyone).
**Vulnerabilities:**
1. It is a feature inside software. The customer still owns calibration, validation, fairness analysis and the validity argument.
2. Priced in cents per essay, which sets the visible market anchor for "scoring".
3. No psychometric accountability. Their answer is "you are in control".
**THREAT LEVEL: Medium.** It is the price anchor and the "good enough" option for any body already on the platform.

### 3. ETS (e-rater, c-rater, SpeechRater, licensing program)

**Profile**: Non-profit. Licenses scoring engines to other organisations, with "more than 30 solutions in our IP catalogue" (FACT: https://www.ca.ets.org/eas/licensing.html). SpeechRater is used in TOEFL iBT. e-rater scores the Praxis writing test (FACT via Pearson search result; Praxis is a US teacher licensure test). No named professional-certification licensees found.
**Early weakness on record:** a 2001 ETS study found e-rater gave top scores to essays with repeated passages that humans scored very low, and the authors said it should not be used without human scorers (FACT, via the ERIC PDF in search results). This is old. Do not overweight it.
**Stated stance:** "human in the loop remained essential" (FACT, ETS State of Assessment 2025).
**Moat**: real = brand, research depth, 25+ years of validity literature. Fake = engine lineage (feature-based, older).
**Vulnerabilities:**
1. Engines are licensed, not a delivered service. A mid-size body needs its own psychometric staff to use them. ASSUMPTION.
2. Bureaucratic and priced for large programs. ASSUMPTION; no pricing seen.
3. Also a competitor to its own test-owner customers in some markets. ASSUMPTION.
**THREAT LEVEL: Medium.** Low-priority for mid-size programs, but the credibility benchmark buyers will compare us to.

### 4. Pearson (Intelligent Essay Assessor, Continuous Flow)

**Profile**: Hybrid scoring where humans start and IEA learns from them. In Tennessee TCAP 2024-25, all students got a first human read and IEA scored 10% second reads (FACT: TN Department of Education workshop deck, https://www.tn.gov/content/dam/tn/stateboardeducation/documents/5-29-25%20TCAP%20Automated%20Scoring%20Workshop.pdf). **That is the exact wedge in the brief (AI second rater), already run by an incumbent in K-12.** A Pearson/AICPA presentation covered automated scoring of accounting critical thinking (2018), but live licensure use is not confirmed.
**Claims:** Pearson's K-12 page cites AI-human agreement above 95% (vendor claim).
**Vulnerabilities:**
1. K-12 focus. Professional-body programs look secondary. ASSUMPTION.
2. Pearson VUE's Responsible AI statement commits to "human-controlled" processes. Cautious posture, slow to ship. FACT (Pearson VUE statement, via search summary).
**THREAT LEVEL: Medium.** It proves the second-rater model is accepted. It does not prove it in credentialing.

### 5. Cambium Assessment and Measurement Incorporated

**Profile**: K-12 state testing. Cambium uses transformer-based neural networks in production scoring for about four years; won a grand prize in the NCES automated scoring challenge (FACT: Business Wire 2022). Measurement Inc supplies human handscoring in New Jersey.
**Vulnerability on record:** AI grading errors were blamed for about 1,400 incorrect MCAS scores in Massachusetts (FACT: GovTech coverage). Public mistrust is the buyer-side risk for every AI scorer, including us.
**THREAT LEVEL: Low** for our segment. **High value as a cautionary reference**, because the failure case is public.

### 6. Graide and Sainaptic (UK adjacent entrants)

**Graide**: Birmingham spin-out. £1.65M raise with a stated aim of entering the US and Canada (FACT: Birmingham University release). Also sold via Inspera and Jisc, with an apprenticeship integration (Aptem). Named customers are mainly universities.
**Sainaptic**: £1M seed, Oct 2026, aimed at exam boards and training providers (FACT: tech.eu).
**Vulnerabilities:** small, early, UK-regulatory focus (Ofqual-style), no North American credentialing track record seen.
**THREAT LEVEL: Low now, Medium in 12-18 months** if Graide's North American push works.

### 7. Vretta (Canada)

K-12 provincial delivery partner. Its own writing says Canadian automated constructed-response scoring is still being implemented (FACT: Vretta blog). It mentions certification and licensure bodies as an audience for its AI guidelines. **THREAT LEVEL: Low**, but a possible channel or partner for the Canadian side.

### 8. NBME INCITE (internal) and academic or open tools

NBME built NLP scoring for USMLE Step 2 CS patient notes. It confirmed no demographic bias, and published 43,985 notes for a Kaggle competition with 1,400+ teams (FACT: NBME pages). Step 2 CS is now discontinued, so this is no longer a live program. Value: it proves the validity-evidence template (agreement, bias check) that a credentialing body will expect. Open competition code is public, which lowers technical barriers for everyone.

### 9. Frontier-model APIs plus in-house build (the real substitute)

A technically capable certification body can write a rubric prompt itself. The literature on LLM scoring is mixed:
- A 2022-2025 review reports human-LLM agreement mostly between 0.30 and 0.80 (QWK, Pearson, Spearman), with large variability across studies.
- One higher-ed study found GPT-4 QWK near 0.01.
- A visual-arts study found GPT-4 vs human slightly lower than human vs human.
- A 2026 study reports average QWK 0.43-0.45 for Gemini on two corpora.
(FACT for each, via the arXiv and Springer links in the search results; I read summaries only, not the full papers.) **This partly softens the founders' flagged risk that zero-shot models already match experts.** Agreement is task-dependent, not guaranteed. It does not remove the risk, and these are general-essay studies, not licensure rubrics. ASSUMPTION: model quality has moved since these studies.

---

## COMPETITIVE POSITIONING MAP

**X-axis**: Delivery model (software or engine you operate, to finished service with accountability)
**Y-axis**: Evidence depth (single accuracy number, to full validity, drift and fairness pack with sign-off)

| Quadrant | Competitors | Opportunity |
|---|---|---|
| Tool/engine, thin evidence | Learnosity, Questionmark, Prometric Finetune Score (as announced), Graide | Crowded and cheap. Cents-per-response anchor. |
| Tool/engine, deep evidence | ETS licensed engines, Pearson IEA (K-12) | Credible, but buyer needs own psychometric staff. |
| Service, thin evidence | In-house prompt builds, freelancers | Fragile, not defensible. |
| **Service, deep evidence, sized for mid-size credentialing** | **No vendor found** (UNKNOWN: absence from limited search) | **Proposed white space.** |

**White space identified:** a finished service with psychometrician sign-off per cycle and an evidence pack the body can drop into its accreditation file. It is empty in my search, but my search was shallow and ended early. Confirm it through buyer interviews before believing it.

---

## VALUE CURVE ANALYSIS

Ratings 1-5. Only the "Industry avg" and our strategy are meaningful. Per-competitor cells are ASSUMPTION from marketing pages, not tested products.

| Factor | Prometric Finetune | Learnosity/Questionmark | ETS licensed | Industry avg | OUR STRATEGY |
|---|---|---|---|---|---|
| Price per response | 3 (UNKNOWN) | 5 (1c) | 2 | 3 | **Reduce** vs bundles, not vs 1c |
| Raw scoring accuracy | 4 (claimed) | 3 | 4 | 3-4 | **Match** (a commodity) |
| Validity/fairness evidence | 2 | 1 | 4 | 2 | **Raise** (core wedge) |
| Psychometrician accountability | 1 | 1 | 2 | 1 | **Create** (named sign-off) |
| Setup effort for client | 3 | 3 | 1 | 2 | **Raise**: finished service |
| Integration with delivery platform | 4 | 5 | 2 | 3 | **Reduce**: file-based, no integration at first |
| Brand/trust | 4 | 3 | 5 | 4 | **Weak**: must borrow trust |
| Speed to decision | 5 | 5 | 3 | 4 | **Eliminate** as a selling point |

**Strategic divergence:** do not compete on score, speed, or price per response. Compete on defensibility of the score to an accreditor, with a named expert accountable.

---

## BOOTSTRAPPER ADVANTAGE MATRIX

| Competitor | Their weakness | Our advantage | How to exploit |
|---|---|---|---|
| Prometric / Pearson / ETS | Large enterprises, programs sized for volume; mid-size bodies are a tail account (ASSUMPTION) | Small, bespoke, willing to take 500-response programs | Sell to bodies below their minimum volume |
| Learnosity / Questionmark | Software feature, customer owns validation | Finished service, evidence pack | Offer a "validation-as-a-service" add-on that sits on top of tools they already use |
| Graide / Sainaptic | UK focus, no North American credentialing record | NCCA / ISO 17024 / Standards-literate delivery | Win first North American referenceable clients |
| In-house LLM builds | No fairness analysis or drift monitoring | Evidence pack, third-party psychometrician | Pitch as independent attestation, the way an auditor is independent |

Caution: ASSUMPTION that no competitor is VC-burn-vulnerable here. The large incumbents are not exposed to burn-rate pressure. Only Learnable.ai (Series A, unverified) fits the "VC-backed, can't sustain low margins" pattern.

---

## MARKETPLACE OPPORTUNITY ASSESSMENT

Not applicable. This is a service sold to credentialing bodies, not an app-marketplace product. One adjacent channel to note: Inspera lists Graide as an integrated AI marking aid, so platform marketplaces exist for assessment tools (FACT: https://inspera.com/?p=12372). Questionmark/Learnosity could be partner channels as easily as rivals.

---

## IDEA-SPECIFIC GAP ASSESSMENT

**White space fit:** Y, tentatively. The target is the "service, deep evidence, mid-size" quadrant, and I found no occupant. Confidence: LOW. The search was shallow and certification-specific vendor customer lists were unreachable.

**Displacement potential:** Who would switch? Mid-size bodies that today pay two human raters (cost and rater-drift pain are ASSUMPTION; not measured here) and bodies that tried a platform AI-scoring feature and cannot defend it to their accreditor. Not displacing incumbents' large programs.

**Minimum viable differentiation:** a documented agreement-vs-human, drift and subgroup-fairness pack, with a named psychometrician signing it, in a format the body can paste into an NCCA or ISO/IEC 17024 file. If we only deliver scores, we are Learnosity at a higher price.

**Positioning defensibility:**
- **Evidence-pack claim:** copyable by Prometric or ETS within quarters if they notice. Weeks if a competitor simply hires a psychometrician. The brief's switching-cost argument (scoring written into the validity file) is plausible but UNVERIFIED. I found no evidence that bodies treat a scoring vendor change as a re-validation event, and the NCCA guidance I could only read through a search summary.
- **Cross-program disagreement data:** real in principle, but depends on client contracts allowing it. UNKNOWN.

**Verdict: CROWDED BUT WINNABLE.** The scoring layer is crowded and heading to cents. The evidence-and-accountability layer looks open, but it is a services business, not a product moat.

---

## SWITCHING COST MAP

| Competitor | Financial lock-in | Technical lock-in | Psychological lock-in | Overall | Steal difficulty |
|---|---|---|---|---|---|
| Prometric (if bundled with delivery) | Med (ASSUMPTION) | Med | High (single vendor for delivery) | Med-High | Hard |
| Questionmark / Learnosity | Low-Med (per-use) | Med (item bank tied to scoring setup) | Low | Medium | Medium |
| ETS / Pearson licensed | Med | High (custom engines, calibration) | High (brand) | High | Hard |
| Graide / Sainaptic | Low | Low | Low | Low | Easy, but few NA customers to steal |
| In-house LLM prompt | Low | Low | Low | Low | Easy; the real competitor is inertia |

**Easiest targets:** bodies using an in-house prompt or a platform AI feature that need to defend it.
**Migration strategy:** shadow scoring first (matches the brief's autonomy ladder). Run beside the current process at no or low cost, then produce the evidence pack. That removes the client's risk, which is the real switching barrier.

---

## THREAT RANKING

| Rank | Competitor | Threat | Why | Watch for |
|---|---|---|---|---|
| 1 | Prometric Finetune Score (+ Learnable.ai) | High | Credentialing distribution plus a live AI scoring product | An evidence-pack feature or first named certification customer |
| 2 | Frontier-model APIs / in-house builds | High | Free substitute for the scoring layer | Model releases that raise agreement; bodies publishing their own LLM scoring studies |
| 3 | Learnosity / Questionmark | Medium | Cents-per-response anchor, already inside platforms | Added fairness or drift reporting |
| 4 | Pearson / ETS | Medium | Credibility, proven hybrid model in K-12 | Move into professional certification |
| 5 | Graide / Sainaptic | Low (rising) | UK-funded, NA-bound | NA credentialing wins |

---

## STRATEGIC RECOMMENDATIONS

**Positioning:** "The independently attested second rater" for certification programs of 300-5,000 constructed responses a year. Sell accountability and audit-readiness, not AI.

**Pricing strategy:** UNKNOWN WTP. Do not price per response alone against a 1c anchor. ASSUMPTION: price a per-cycle fee (psychometrician sign-off plus evidence pack) with a per-response variable component. Test with 3-5 buyer conversations before fixing numbers.

**Primary competitive wedge:** the evidence pack and named psychometrician, in accreditation-file format.

**Customers to steal first:** bodies below the large vendors' volume floor, and bodies already experimenting with LLM scoring who need to defend it.

**Channels to exploit:** Katya's AI-lab network is not the channel. The buyers are psychometricians and credentialing staff, a network the founders say they lack (brief). Partnerships with assessment platforms (Questionmark, Inspera) and conferences (ATP, ICE) are candidate channels. ASSUMPTION, not tested.

**Moat to build:** adjudicated-disagreement data across programs (contract permitting), reusable fairness methods, accreditor-accepted documentation templates. None exists today.

**What to watch:** Prometric or Pearson announcing a credentialing customer; NCCA reporting requirements for AI use (the Dec 2024 draft said AI in essential certification decisions should be reported, v1.1 final text not verified: https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_v1_1%20FINAL.pdf); a major lab shipping rubric-scoring tooling.

---

## COMPETITIVE LANDSCAPE VALIDITY

- [x] At least 3 direct competitors with paying customers. Caveat: paying customers confirmed in K-12/language (Pearson, ETS, Cambium), not in professional certification. Counts as pass on adjacent evidence.
- [ ] Pricing verified from primary sources for top 3. FAIL. Only Learnosity "1c per essay" is vendor-stated. Prometric, Questionmark, ETS, Pearson are unpublished.
- [x] At least one exploitable weakness. Evidence-pack and accountability gap; tool-not-service positioning of Learnosity/Questionmark; Prometric's high-volume K-12-style launch positioning (ASSUMPTION).
- [x] No monopoly, duopoly or regulatory barrier blocks entry. NCCA guidance requires supervised and validated AI (a requirement we can meet, not a ban).
- [x] Bootstrapper wedge exists without VC-scale spend. A service sized below incumbents' volume floor.

**Gates passed: 4/5** (failing: Gate 2). Gate 1 is passed on adjacent markets only.

---

## BOTTOM LINE

The scoring layer is commoditising and already has a cheap anchor (1c/essay), a distribution-rich entrant (Prometric) and a free substitute (frontier APIs). The open space, if it is real, is the accountable-evidence layer for mid-size credentialing bodies. That is a services business, so growth tracks hours, and the 3-5 client goal fits it.

**Top 3 actions for the next 14 days:**
1. Get Prometric Finetune Score's real offer. Request a demo or read the product page, and answer: does it ship fairness/drift reporting or psychometrician sign-off, and who are its credentialing customers? Output: one-page teardown.
2. Read the final NCCA AI guidance v1.1 (the fetch failed here) and extract each requirement on AI scoring. Output: a checklist your evidence pack must satisfy.
3. Run 5 calls with credentialing psychometricians or program managers and ask: what do you pay per response for a second rater today, which AI scoring vendors have you been pitched, and what would your accreditor need to see? Output: 3 named price points and 3 named vendors.

**The honest answer to "how crowded is this market?":** Scoring itself is crowded and falling toward cents, but I found no vendor selling an accountable, accreditor-ready scoring service to mid-size certification bodies, and that finding comes from an incomplete search.

---

## DIGEST (for orchestrator consumption)

**Competitor analysis verdict:** CROWDED BUT WINNABLE (scoring layer commoditised; evidence-and-accountability layer apparently open, LOW confidence)
**Validation gates passed:** 4/5, failing Gate 2 (pricing verified from primary sources for top 3; only Learnosity's "1c per essay" found). Gate 1 passes on K-12/language evidence only; no named paying certification customer found.
**Key findings:**
1. Prometric launched Finetune Score (with Learnable.ai) in Nov 2024. It is an AI auto-scorer, claims 95%+ accuracy, and sits inside a test-delivery vendor already serving test owners. It is the top threat. No customers named and no evidence pack or sign-off offered in the announcement.
2. Price anchor: Learnosity sells AI essay scoring from 1c per essay, and an NYU paper reports under $1 per LLM-graded oral exam. Bare scoring cannot carry a premium. LLM-vs-human agreement studies are mixed (QWK mostly 0.30-0.80), so the founders' commoditisation fear is only partly confirmed.
3. The "AI second rater" model is already accepted in K-12 (Tennessee TCAP: human first read, Pearson IEA second read on 10%). NCCA issued AI guidance in April 2025 requiring supervised, validated AI. No vendor found selling a psychometrician-signed evidence pack to mid-size credentialing bodies. The switching-cost claim is unverified.
**Beachhead drift:** ALIGNED. Evidence supports mid-size bodies below the incumbents' volume floor, though credentialing demand itself is unproven.
**The honest answer:** Scoring is a commodity with a well-resourced entrant already launched, so the business lives or dies on whether buyers will pay for named-expert accountability, which only buyer interviews can show.

Research limits: most vendor sites were unreachable, the search budget ran out, and several dimensions (SEO, ads, reviews, tech stack, traffic, AI visibility) are UNKNOWN.
