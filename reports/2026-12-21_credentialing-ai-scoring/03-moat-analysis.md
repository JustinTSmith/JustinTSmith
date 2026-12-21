# AI-Native Constructed-Response Scoring for Credentialing Bodies: Moat Analysis

Research date: 2026-12-21
Stage: Idea (no product, no clients)
Geography: North America (Canada and US)
Evidence tags: FACT (sourced), ASSUMPTION, UNKNOWN.

**Research limits.** WebFetch was blocked for every host in this session (arxiv.org, questionmark.com, prnewswire.com did not resolve). All FACT items below come from WebSearch result summaries, not from reading the full documents. Anything quoted as a requirement (NCCA, ISO 17024) should be verified against the primary PDF before it goes into a client pitch. Competitor pricing, churn and switching-cost data are UNKNOWN.

---

## MOAT REALITY SCORE

Overall defensibility today: **WEAK** (nothing Real today). Potential in 12-24 months: **MODERATE**, and only if the evidence-and-workflow moat is built deliberately and the first clients actually write the scoring into their validity files.

| Dimension | Rating | Classification | Notes |
|-----------|--------|---------------|-------|
| User-Investment Lock-In | Moderate (potential) | Buildable | Validity-file embedding, rater-calibration history, rubric-anchor sets. Not present until clients complete a cycle. |
| Network Effects | None | N/A | Clients do not benefit from each other. Not a network effect. |
| Data Moat | Weak | Weak / Buildable | Adjudicated disagreement data is real but small, rubric-specific, and contractually the client's. |
| Distribution Moat | None | Buildable | No audience, no sellers, founders' network points at the wrong audiences. |
| Counter-Positioning | Moderate | Weak | Per-response pricing and no large human rater pool to protect. Incumbents already ship AI scoring. |
| Economies of Scale | None | N/A | Inference is rented from the same model vendors as everyone. |
| Regulatory/Compliance | Moderate (potential) | Buildable | Accreditors require human oversight of AI. A documented oversight-plus-evidence package is a barrier for sloppy entrants, not for funded ones. |
| Relationship/Trust | Weak today | Buildable | Founders are not credentialing practitioners. A named psychometrician partner is the fastest fix. |
| Process/Operational | Moderate (potential) | Buildable | Scoring-cycle runbook, drift monitoring, fairness reporting. Compounds only with cycles run. |

**Real moats (invest here):** none today.
**Buildable moats (design for these):** (1) validity-file embedding plus evidence pack (lock-in, regulatory, trust combined), (2) process/operational discipline across scoring cycles, (3) niche distribution inside the psychometric community.
**Fake moats (stop claiming these):**
- "Our scoring is accurate." If a frontier model zero-shot matches expert raters (the founders' own flagged risk), accuracy is a commodity. Published research is mixed: zero-shot LLM performance varies significantly across datasets, and authors of one study say more development is needed before high-stakes use (FACT, [Chamieh et al., BEA 2024 via search summary](https://aclanthology.org/2024.bea-1.25.pdf); [Shermis 2024](https://arxiv.org/abs/2408.09540)). That is a gap that closes with each model generation, so it is not a moat either way.
- "Our AI is better." Same foundation models as everyone.
- "Katya's reward-model and grader expertise." Real skill, but a team advantage, not a structural barrier.
- "We're early." First-mover is temporary here, and the space is not empty (see competitors below).
- "Cross-program data network effect." See Data Moat. It is a hypothesis, not an asset.

---

## USER-INVESTMENT LOCK-IN ASSESSMENT

**Lock-in flywheel present?** PARTIAL (designable, not present).

The claimed mechanism is that scoring gets written into the client's validity argument, so switching vendors means re-validating. This is plausible but not yet verified.

- FACT: NCCA's AI guidance (v1.1, April 2025) updates the commentary to the 2021 NCCA Standards, and says AI-assisted decisions must be checked by qualified human personnel and that AI systems are treated like staff and vendors under existing oversight standards ([NCCA AI Guidance v1.1](https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_v1_1%20FINAL.pdf), via search summary). A December 2024 draft also proposed reporting AI use in essential certification decisions to NCCA ([public comment draft](https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_PUBLIC%20COMMMENT%2012_9_2024.pdf)).
- FACT: The 2021 NCCA draft revisions say that for judgment-scored exams, developers should document how rubrics are built, how responses are judged, how rater bias is reduced, and how inter-rater agreement is increased ([NCCA 2021 draft overview](https://www.credentialingexcellence.org/Portals/0/OVERVIEW%20NCCA%20Standards%20Draft%20Revisions_Aug-Sept%202021.pdf)). Draft wording, not final.
- FACT: ISO 17024 / NCCA crosswalk lists rater training and calibration records and inter-rater reliability evidence as things an auditor may ask for ([ICE crosswalk](https://www.credentialingexcellence.org/Portals/0/Docs/Accreditation/ISO%2017024%20and%20NCCA%20crosswalk%20and%20suggested%20documentation.pdf)). An IAS technical note (Feb 2026) says examiner monitoring is often not done consistently ([IAS PCB 032](https://www.iasonline.org/wp-content/uploads/2026/02/IAS_PCB_032-Technical-Note-for-AC474-20260203.pdf)). This suggests an unmet documentation need, which helps the "evidence pack" pitch.
- ASSUMPTION: A client that changes its scoring vendor must re-document agreement, fairness and drift evidence for the new process. This is logical but I found no source stating that vendor change triggers revalidation, or what it costs. UNKNOWN: whether accreditors treat a rater-process change as a trigger for formal re-review. Test this in the first five client calls.
- FACT: Credentialing programs do switch test vendors in weeks to months (ACRP to PSI in under 90 days; BPS-Prometric transition with a testing pause), per vendor marketing and program notices ([PSI](https://www.psiexams.com/knowledge-hub/acrp-switching-testing-providers/), [BPS](https://bpsweb.org/?p=161026)). Those are delivery-vendor switches, not scoring-evidence switches, but they show the buyer segment treats vendors as changeable.

**Stored value analysis:**

| What Users Build/Store | Current State | Switching Cost | Portability |
|-----------------------|---------------|---------------|-------------|
| Rubric plus anchor/exemplar set calibrated to AI | Planned | High if it embeds psychometrician-approved anchors | Exportable (client owns the rubric) |
| Multi-cycle agreement, drift and subgroup fairness history | Planned | High (longitudinal series cannot be recreated for past cycles) | Exportable as reports, not as continuity of method |
| Scoring written into validity argument / accreditation file | Planned | High if it happens, Low if it stays a side document | Locked to the method described |
| Adjudicated disagreement set from client's own raters | Planned | Medium | Client-owned (see below) |
| Integration with exam platform (response ingestion, score return) | Absent | Medium | Portable via API |
| Team adoption (client psychometrician, rater leads trained on workflow) | Absent | Medium to High | Not portable |

**Free-tier lock-in assessment:** No free tier planned. The equivalent is shadow scoring (step 1 of the autonomy ladder). ASSUMPTION: shadow scoring on one past cycle is low-cost for the client and produces the first agreement report. It creates a small sunk investment (data transfer, rubric clarification) but no real switching cost until the AI is a second rater of record. Dual-purpose score: PARTIAL.

**Time to lock-in:**
- Day 1: Contract and data-handling agreement signed. Nothing sticky.
- Week 1-6: Rubric clarified, anchors selected, shadow-scoring on a historical set. Client has an agreement report. Low switching cost.
- Month 1-6: First live cycle as second rater. Evidence pack in client's file. Moderate.
- Month 12+ (second or third cycle): Multi-cycle drift and fairness series, referenced in accreditation renewal. High. Credentialing cycles are slow, so expect lock-in to take 12 to 24 months.

**Lock-in verdict:** Designable but dependent on one thing outside the founders' control: whether the client's accreditation file actually cites the scoring method. Product change that enables it: ship the evidence pack as a client-ready technical-manual section (formatted for NCCA/ISO 17024/Standards documentation), not as a dashboard.

---

## NETWORK EFFECTS ASSESSMENT

**Network effect type:** None.

- Why they do not apply: each credentialing program has its own rubric, candidate pool and validity argument. A new client does not make an existing client's scoring better or more valuable. "More clients means more revenue" is not a network effect.
- Could a data network effect be engineered? Only weakly. Pooled adjudication data across programs might improve calibration of a generic scoring prompt or judge, but rubrics differ and data rights are the client's. See Data Moat.
- Status: N/A.

---

## DATA MOAT ASSESSMENT

**Data uniqueness:** Adjudicated human-vs-AI disagreement cases, with psychometrician rulings, are unusual because they are labeled by experts on real exam responses. FACT: published automated-scoring research generally uses human scores as the criterion, and one 2026 study notes agreement statistics alone do not show where discrepancies concentrate by score level or task ([AIMEcon 2026 session paper](https://aclanthology.org/2026.aimecon-sessions.3.pdf), via search summary). Granular disagreement data therefore has value. UNKNOWN: whether any competitor already holds comparable data. Prometric (via Learnable.ai) and Questionmark operate across many programs and likely do (ASSUMPTION).

**Data defensibility:**
- Ownership is the main weakness. FACT: Questionmark states that customers keep ownership of the scoring output and AI-generated feedback ([Questionmark AI Scoring](https://www.questionmark.com/platform/ai-scoring/), via search summary). Expect clients, especially accredited bodies guarding exam security, to demand the same. Using their responses to train a cross-client model will need explicit consent. Exam content is confidential by design, so pooled use is ASSUMPTION-level unlikely beyond de-identified calibration statistics.
- Cannot be scraped, but can be recreated by any vendor running the same human-in-the-loop process on its own clients. It is a head-start asset, not a barrier.

**Data compounding:** Weak to moderate. The defensible form is not model training data but method data: how many programs, rubric types and subgroup analyses the evidence methodology has been proven on. That is closer to a track record (Trust) than a data moat.

**Data moat timeline:** Meaningless below roughly 5 programs and several scoring cycles. Within the 12-month goal (3-5 clients), data moat is negligible. Do not pitch it.

---

## DISTRIBUTION MOAT ASSESSMENT

**Current distribution assets:** None identified. FACT (from brief): neither founder currently sells; sales ownership is undecided. Katya's network is HR/people leaders (mostly off-limits by non-compete) and AI researchers/lab people. Neither group buys credentialing scoring. UNKNOWN: whether anyone in either network sits on a certification board, which is the only useful tie.

**Competitor distribution comparison:**
- Prometric: large test-owner base. FACT: launched Finetune Score (with Learnable.ai) in November 2024 for high-volume grading, claiming over 95% accuracy and OCR for handwritten responses ([Prometric release](https://prnewswire.com/news-releases/prometric-unveils-ai-powered-auto-scoring-technology-designed-to-transform-high-volume-grading-302309232.html), via search summary). Accuracy claim is vendor-reported, and the product appears aimed at high-volume formats, not rubric-scored essay and oral.
- Questionmark: assessment platform with AI Scoring on essay and file-upload questions; AI suggests rubric scores that graders adjust (FACT, [product page](https://www.questionmark.com/platform/ai-scoring/)). It is a platform feature, not a psychometrician-signed service with an evidence pack, as far as the search shows (UNKNOWN on depth).
- ETS (e-rater since 1999, second-rater model for GMAT), Pearson (Intelligent Essay Assessor) have decades of distribution and an installed base ([ETS e-rater](https://www.ets.org/erater/about.html)). Brief excludes the largest programs they serve.
- Strongest distribution moat in the market: Pearson/Prometric/PSI-style test delivery vendors, because they already own the exam platform relationship and the response data pipe.

**Distribution moat buildability:**
- 6 months: Weak. Realistic output is 3 to 10 warm conversations through a psychometrician partner and conference/webinar presence.
- 12 months: Weak to moderate. 3-5 paying clients (the stated goal) gives case studies but not a moat.
- 24 months: Moderate if (a) published validity evidence (conference paper at NCME/ATP/ICE with a client co-author) establishes the firm as the reference for AI second rating, and (b) 2-3 referral channels exist (test-delivery vendors who lack their own scoring offering, consultancies that write technical manuals).
- Distribution beats product here: the buyer is small and reachable (mid-size certification bodies are a finite list, count UNKNOWN), and relationships will decide, which suits the "relationships can't be vibe-coded" principle but currently favors nobody on the team.

**Channel lock-in:** None. A possible channel partnership with credentialing consultancies or delivery vendors would create a channel dependency as much as an advantage.

**Beachhead drift check:** The brief targets mid-size certification and licensing bodies. Evidence is thin either way, but one signal leans toward channel-first: Prometric and Questionmark already package AI scoring inside delivery or assessment platforms, so the platform vendors are the likely end-run. A bootstrapper selling direct to mid-size bodies is plausible; a reseller route into small-program vendors is an alternative worth testing. Rating: **ALIGNED, with channel risk** (evidence does not contradict the target, but a direct-sales-only motion with no sellers is the weak point).

---

## COUNTER-POSITIONING ASSESSMENT

**Incumbent vulnerabilities:**
- ASSUMPTION: Vendors whose revenue includes managed human-rater services (scoring centers, rater pools) may be reluctant to push AI that removes the second rater. Counter: ETS already uses e-rater as a second rater in high stakes, so the incumbents have shown they will cannibalize. UNKNOWN: how much human-scoring revenue the mid-market vendors hold.
- Large vendors sell enterprise contracts to the biggest programs. A mid-size body with 200 to 5,000 constructed responses per cycle (ASSUMPTION) is a poor fit for a sales-led enterprise motion. That is a real but modest asymmetry.

**Pricing asymmetry:** Per-scored-response pricing with transparent evidence deliverables could undercut "contact sales" enterprise contracts. Questionmark and Prometric pricing is UNKNOWN. Not defensible alone: any platform can add a per-response price.

**Structural advantage:** Tiny cost base (under $10k cash budget, brief) means the founders can profitably serve programs too small for incumbents. That is a market-selection edge, not a moat. If the segment proves attractive, a funded vendor can enter at will.

---

## COMPETITOR MOAT COMPARISON

| Moat Dimension | Our Position | ETS / Pearson (e-rater, IEA) | Prometric (Finetune Score / Learnable.ai) | Questionmark (AI Scoring) |
|---------------|-------------|---------------------------|---------------------------|---------------------------|
| User Investment | None yet; buildable via validity-file embedding | High: decades of operational scoring in client programs (ETS e-rater since 1999) | Medium: delivery relationship plus scoring | Medium: assessment authoring/delivery platform holds questions and results |
| Network Effects | None | Weak | Weak | Weak |
| Data | Small, high-quality adjudication data, if rights allow | Very large historical scoring data (ASSUMPTION on rights) | Large response volume, OCR data (ASSUMPTION) | Platform-wide response data (ASSUMPTION; customers own outputs) |
| Distribution | None | Very strong | Strong (test-owner base) | Moderate (platform customers) |
| Counter-Position | Moderate (small-program, transparent pricing) | N/A (they are the incumbent) | N/A | N/A |
| Switching Costs | Low today | High | Medium to High (delivery and scoring bundle) | Medium (platform migration) |
| Brand/Trust | None | Very strong | Strong | Moderate |
| Regulatory | Same accreditor rules for all, no advantage | Long documented track record | Moderate | Moderate |

**Who has the strongest moat in this market?** ETS and Pearson for scoring credibility and operational history, and test-delivery vendors (Prometric, PSI, Pearson VUE) for owning the client relationship and the response pipeline. These facts are mostly ASSUMPTION beyond the sourced items above.
**Where are they vulnerable?** (1) Mid-size programs below enterprise attention. (2) Evidence transparency: platform AI-scoring features are pitched around speed and savings, not signed validity packs (UNKNOWN whether they offer one, check their sales materials). (3) Human-oversight requirements: NCCA wants qualified human review, which the "psychometrician signs each cycle" design directly meets.

---

## MOAT TIMELINE

| Timeframe | Moat Status | Key Actions |
|-----------|-------------|-------------|
| Today | None. A service concept, an evidence-pack template idea, no clients. | Do not claim a moat. Secure a named psychometrician partner. Resolve the non-compete scope question (HR/HCM bar, UNKNOWN scope) so the buyer segment is clearly outside it. |
| 6 months | Early trust and process: 1-2 shadow-scoring engagements, a reusable evidence-pack template, one psychometrician endorsement. | Run shadow scoring on historical data for 2 to 3 programs. Publish one anonymized method note. Ask each client whether the shadow report is going into their file. |
| 12 months | Moderate if 3-5 clients are paying and at least 2 have the scoring method in their validity file or technical manual. Process moat starts compounding (cycle runbook, drift monitors). | Convert shadow to second-rater in live cycles. Capture cycle-over-cycle drift and fairness series. Write one joint conference submission with a client. |
| 24 months | Target: Moderate defensibility via multi-cycle evidence history, 5+ programs, a reference-method reputation, and 1-2 channel partners. | Entrench through accreditation-renewal documentation, partner referrals, published evidence. Decide all-in versus stay-small. |

---

## MOAT-BUILDING STRATEGY

### Priority 1: Validity-file embedding with a client-ready evidence pack
- **Product decisions:** Format every delivery as a drop-in technical-manual section: method description, rubric-anchor documentation, human-AI agreement by score level and task (not only a single kappa), drift over time, subgroup fairness, human-oversight log, psychometrician sign-off. Align headings to the NCCA/ISO 17024 documentation list. Use cycle-over-cycle comparability so year 2 is cheaper for the client than starting over.
- **Success metric:** Number of clients whose accreditation or technical documentation cites the method (target 2 of first 3-5). Secondary: clients who renew for a second cycle.
- **Investment:** Mostly founder time plus psychometrician fees (cost UNKNOWN; fits in the under-$10k cash budget only if the psychometrician is a partner or revenue-share, ASSUMPTION).
- **Timeline:** First evidence by month 3-6; lock-in meaningful by month 12-24, because credentialing cycles are annual or slower (ASSUMPTION).

### Priority 2: Trust through a named psychometrician plus one anchor client
- **Product decisions:** Put a recognized credentialing psychometrician's name on the sign-off, on the sales page, and on the evidence pack. Offer an anchor client discounted shadow scoring in exchange for a co-authored case study.
- **Success metric:** One referenceable client and one third-party endorsement within 6 months. Number of inbound intros via the psychometric community.
- **Investment:** Equity or revenue share for the partner (terms UNKNOWN); founder time for outreach. No large cash.
- **Timeline:** 6 to 12 months.

### Priority 3: Niche distribution in the psychometric and credentialing community
- **Product decisions:** Present at or submit to credentialing/testing venues (ICE, ATP, NCME are the natural ones; acceptance and cost UNKNOWN). Publish methodology notes on LLM second-rating that include limitations. Partner with test-delivery vendors or consultancies that lack their own AI scoring.
- **Success metric:** Inbound leads from community channels, referral partners signed.
- **Investment:** Mostly time; conference attendance may stress a sub-$10k budget (ASSUMPTION).
- **Timeline:** 12 to 24 months for compounding. One thing to avoid: spending Katya's lab network on selling credentialing scoring. Use it for evaluation methods and for staying on the model frontier.

---

## MOAT RISKS

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|-----------|
| A funded competitor (Prometric, Questionmark, ETS, Pearson, or a delivery platform) packages a signed evidence pack and bundles it with scoring | High | Medium to High (Prometric and Questionmark already ship AI scoring per sources above) | Win small, underserved programs first, build reference clients and community reputation, consider reseller partnership rather than a head-on fight. |
| Frontier models make scoring accuracy trivial, collapsing price per response | High | High (the founders flagged this) | Price for the evidence, oversight and workflow, not for scoring. Treat model choice as swappable and do not claim a model advantage. |
| Accreditors or regulators tighten AI rules in ways that demand heavy compliance (or ban AI second raters) | Medium to High | Low to Medium (NCCA guidance v1.1 allows AI with human oversight; it can be amended) | Track NCCA, ISO 17024 and state licensing board updates. Keep human adjudication in the design. Compliance becomes a selling point if rules tighten. |
| Clients refuse data-use rights, so no cross-program calibration advantage | Medium | High | Do not build the pitch on pooled data. Offer opt-in de-identified statistics only. |
| Platform dependency on model vendors (price, policy, deprecation changes scoring behavior and breaks comparability across cycles) | Medium | Medium | Version-lock models per cycle, document model versions in the evidence pack, run bridge studies when switching models. |
| Validity argument claim is wrong: clients do not tie scoring to accreditation, so no lock-in | High | Medium (UNKNOWN, untested) | Test in first client calls: "If you changed vendors, what would you need to re-document?" |
| Non-compete or HR/HCM agreement dispute disrupts the founders | High | UNKNOWN | Get the legal review done before first outreach. |
| AI tools erode our process advantage (competitors reproduce the runbook) | Medium | High | Compete on accumulated cycles, reputation and relationships, not on the runbook. |

---

## BOTTOM LINE

**Defensibility verdict:** WEAK today, MODERATE possible. Not a business with a moat at launch.

**Validation gates passed:** 2/5. Failing: Gate 1 (no Real moat exists today), Gate 3 (no honest copy-protection answer today), Gate 5 is conditional. Gate results below.

| # | Gate | Result |
|---|------|--------|
| 1 | Real moat exists | FAIL (every moat is Buildable or Weak; none Real today) |
| 2 | Lock-in mechanism identified | PASS (validity-file embedding plus multi-cycle drift/fairness history; unproven) |
| 3 | Copy protection is real | FAIL (honest answer is "very little yet"; funded vendors already ship AI scoring) |
| 4 | Buildable within 12 months | PASS (first clients with evidence in their files is reachable by month 12, if sales get done) |
| 5 | Not temporary | FAIL for now: the primary advantage today is speed and a niche gap, which erode; it becomes PASS only once embedding is verified. |

**Gates passed: 2/5.** Under 3/5 is a RED FLAG per the rubric. The path is clear and cheap, but the moat is built from client relationships and accumulated cycles, not from the product.

The primary moat is the evidence-and-workflow embedding, which is the founders' own thesis, and the research supports the thesis directionally: accreditors expect documented oversight and rater-consistency evidence, and they treat AI like a staff member or vendor needing human checks. The biggest risk is that nobody has verified that this documentation is hard to move. It might just be a PDF that any new vendor re-issues in a month. The second biggest risk is distribution: no one on the team sells and neither network reaches buyers.

**The honest answer to "what stops someone from copying this?":** Nothing technical; only a few months of client-specific evidence history and trust, and a funded competitor with psychometricians (Prometric, Questionmark, ETS, Pearson) can start building both tomorrow.

**Top 3 moat-building actions for the next 90 days:**
1. Hold 8 to 10 conversations with mid-size certification bodies and psychometric consultants, asking exactly what documentation would have to be redone if they changed their second-rater process, and whether accreditors have ever asked. This tests the core lock-in claim before any build.
2. Recruit a named credentialing psychometrician as sign-off partner, and get the HR/HCM non-compete reviewed by a lawyer before first outreach.
3. Land one anchor client for a shadow-scoring engagement on a past cycle, producing a first evidence pack formatted as a technical-manual section against the NCCA AI guidance and rater-consistency documentation, with permission to reference the result.

### Sources
- [NCCA AI Guidance Document v1.1 (ICE, April 2025)](https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_v1_1%20FINAL.pdf)
- [NCCA AI Guidance public-comment draft, Dec 2024](https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_PUBLIC%20COMMMENT%2012_9_2024.pdf)
- [NCCA 2021 draft revisions overview](https://www.credentialingexcellence.org/Portals/0/OVERVIEW%20NCCA%20Standards%20Draft%20Revisions_Aug-Sept%202021.pdf)
- [ISO 17024 and NCCA crosswalk (ICE)](https://www.credentialingexcellence.org/Portals/0/Docs/Accreditation/ISO%2017024%20and%20NCCA%20crosswalk%20and%20suggested%20documentation.pdf)
- [IAS PCB 032 technical note, Feb 2026](https://www.iasonline.org/wp-content/uploads/2026/02/IAS_PCB_032-Technical-Note-for-AC474-20260203.pdf)
- [Validity Arguments for Constructed Response Scoring Using Generative AI (arXiv 2501.02334)](https://arxiv.org/pdf/2501.02334)
- [Shermis 2024, ChatGPT vs human raters (arXiv 2408.09540)](https://arxiv.org/abs/2408.09540)
- [Chamieh et al., BEA 2024](https://aclanthology.org/2024.bea-1.25.pdf)
- [AIMEcon 2026 session paper](https://aclanthology.org/2026.aimecon-sessions.3.pdf)
- [ETS e-rater](https://www.ets.org/erater/about.html)
- [Questionmark AI Scoring](https://www.questionmark.com/platform/ai-scoring/)
- [Prometric Finetune Score release](https://prnewswire.com/news-releases/prometric-unveils-ai-powered-auto-scoring-technology-designed-to-transform-high-volume-grading-302309232.html)
- [PSI, ACRP switching testing providers](https://www.psiexams.com/knowledge-hub/acrp-switching-testing-providers/)
- [BPS exam-provider transition notice](https://bpsweb.org/?p=161026)

---

## DIGEST (for orchestrator consumption)

**Moat analysis verdict:** WEAK today (no Real moat); MODERATE potential if validity-file embedding is proven and built over 12-24 months.
**Validation gates passed:** 2/5. Failing: Gate 1 (no Real moat today), Gate 3 (copy protection thin; funded vendors already ship AI scoring), Gate 5 (current advantage is temporary until embedding is verified). Passing: Gate 2 (lock-in mechanism: scoring method plus multi-cycle evidence in client's validity file), Gate 4 (buildable within 12 months).
**Key findings:**
1. Scoring accuracy is not a moat. Zero-shot LLM agreement varies by dataset but is closing. Prometric (Finetune Score, Nov 2024) and Questionmark (AI Scoring with human review) already sell AI scoring. ETS has used e-rater as second rater since 1999.
2. The real thesis is regulatory and evidentiary. NCCA AI guidance v1.1 (April 2025) requires qualified human oversight of AI-assisted decisions, and auditors look for rater calibration and inter-rater evidence. That supports an evidence-pack service. UNKNOWN and untested: whether changing vendors forces revalidation, which is the entire lock-in claim.
3. Data and distribution are weak. Clients own scoring outputs and exam content is confidential, so the cross-program data moat is a hypothesis. Neither founder sells, and Katya's network (HR leaders, AI labs) does not reach credentialing buyers.
**Beachhead drift:** ALIGNED (mid-size certification bodies not contradicted by evidence), with channel risk: platform vendors may be the better route.
**The honest answer:** Nothing technical stops copying; only accumulated client-specific evidence history, a named psychometrician's trust, and relationships do, and none of these exist yet.
