# AI-Native Constructed-Response Scoring for Credentialing Bodies: Timing Analysis

Research date: 2026-12-21
Stage: Idea
Market: Mid-size certification and licensing bodies in North America (US and Canada), buying scoring of essays, short answers, and oral/practical exam responses
Founder's timing thesis (inferred from brief, not stated): LLMs are now good and cheap enough to act as a second rater, and credentialing bodies need defensible evidence (validity, fairness, drift) that the big vendors do not give mid-size programs.

Evidence method note: WebSearch worked; WebFetch was blocked for most hosts in this session (DNS not allowed), and the web-search budget ran out before the last planned queries. Most facts below come from search-result summaries of the cited URLs, not from reading the full pages. Treat those as "FACT (secondary, snippet-level)" and verify before relying on them. Items not researched are marked UNKNOWN.

---

## TIMING VERDICT

Overall timing: **WINDOW OPEN** (narrowing, and open for a narrow wedge only; not "TIMING IS NOW")

| Dimension | Rating | Evidence Summary |
|-----------|--------|-----------------|
| Strategic Inflection Point | EMERGING | LLM capability and price are the 10x force, and it is real. Operational automated scoring is already live in K-12 (Texas, since Dec 2023). In credentialing, no evidence yet of a mid-size body moving to LLM scoring; incumbents (ETS, Pearson) have used non-LLM AI scoring for decades. |
| Technology Adoption Stage | EARLY BUT VIABLE | Classical automated scoring is mainstream in K-12/language testing. LLM-based scoring in certification is early-adopter territory, with vendors marketing it (Questionmark, Certiverse, Kryterion) but no public case studies found. |
| Buyer Behavior Shift | STARTING TO SHIFT | NCCA published AI guidance (v1.1, Apr 2025) and vendors say "the question in 2026 isn't whether." Backlash is also visible (Texas rescoring requests tripled in 2026). No direct evidence of mid-size buyers moving budget. |
| Market Window & Entry Timing | NARROWING 3-12 MO | Funded AI-credentialing entrants exist (Certiverse reportedly raised $11M+, date unconfirmed). Incumbents market AI scoring. The mid-size, evidence-pack niche appears unclaimed, but I could not confirm that. |
| Regulatory & Policy Catalyst | EMERGING | NCCA guidance is guidance, not a mandate. EU AI Act high-risk deadline for education moved to 2 Dec 2027 (provisional deal, 7 May 2026), and the EU is outside the stated geography. No enacted US/Canada rule found (Colorado and Canadian federal/provincial status NOT researched; budget exhausted). |
| Supply-Side Disruption | MAJOR | Price per token for a given capability level has fallen roughly 9x to 900x per year depending on the benchmark (Epoch). This cuts both ways: it enables the service and it commoditizes the scoring itself. |
| Demand Urgency & Catalysts | BUILDING | Cost of human second raters, turnaround pressure, and AI-governance questions from boards are plausible catalysts (ASSUMPTION). No dated, buyer-side trigger event found in credentialing. |
| Incumbent Vulnerability Window | CRACKING | ETS: repeated layoffs, lost the SAT contract, agreed to buy ACT (30 Jun 2026). Pearson VUE rebranded to Pearson Professional Assessments (Nov 2025) and acquired ITS (announced Sep 2026). Distraction is real, but it is mostly in the large-program tier, not the mid-size tier. |
| Bootstrapper Timing Fit | NEUTRAL (leaning unfavorable) | Shadow-scoring pilots are cheap, but credentialing buyer cycles (committee review, psychometric sign-off, accreditation files) are likely long (ASSUMPTION, not sourced). Founders are part-time, do not sell, and have under $10k cash. |

---

## VALIDATION GATES

| # | Gate | Result |
|---|------|--------|
| 1 | At least one 10x force is identifiable and active | PASS. LLM capability/price decline (Epoch) plus operating automated scoring at state scale (TEA). |
| 2 | Buyers changing or forced to change behavior within 12 months | FAIL. No enacted mandate for NA credentialing bodies; NCCA guidance is permissive; no evidence of mid-size buyers moving budget. |
| 3 | Bootstrapper can reach first paying customer before window narrows | PASS (conditional). A shadow-scoring pilot on a past exam cycle needs little cash. Conditional on a warm intro and on time-to-contract, which is UNKNOWN. |
| 4 | "Why now" doesn't hinge on a single speculative prediction | PASS. Four independent forces: model cost/capability, state-scale precedent, incumbent turmoil, NCCA guidance. |
| 5 | Demand evidence is current (last 6-12 months) | PASS (weakly). Texas 2026 data, ETS-ACT deal (Jun 2026), NCIEA 2026 briefs. Note that this is evidence of the technology's spread, not of mid-size credentialing demand. |

**Gates passed: 4/5** (failing: Gate 2). Assessment: Viable timing, one concern to monitor. The concern is the one that matters most to a bootstrapper: no forced buyer action.

---

## STRATEGIC INFLECTION POINT DEEP DIVE

**The 10x force**: Generative-model capability and cost. Price for a fixed capability level is dropping by an order of magnitude or more per year, and constructed-response scoring with rubrics is now feasible without a custom-trained model per item.

**Evidence of inflection:**

| Signal | Evidence | Date/Recency | Strength |
|--------|----------|-------------|----------|
| Cost | Epoch AI: price to reach GPT-4-level performance on PhD-level science questions fell about 40x per year; across milestones 9x to 900x per year; later report: about 13x per year for a fixed level. a16z: about 10x per year. A late-2025 paper finds a slower 5x to 10x per year. Sources disagree on rate. https://epoch.ai/blog/llm-inference-price-trends , https://epoch.ai/publications/the-plunging-price-of-thought , https://a16z.com/llmflation-llm-inference-cost/ | 2024-2025 | Strong (direction), Moderate (magnitude) |
| Operational precedent | Texas TEA began using an automated scoring engine for STAAR open-ended items in Dec 2023; there are six to seven times more constructed-response items after the redesign. TEA states it is not generative AI. https://tea.texas.gov/student-assessment/reports-and-studies/2023-staar-hybrid-scoring-study.pdf | Dec 2023 on | Strong (that machine scoring is accepted at state scale), Weak (for LLMs specifically) |
| Capability, mixed | Zero-shot GPT-4 on ASAP essays reported QWK as low as 0.04 on some sets; a five-LLM higher-ed essay study found near-zero QWK; a 2026 study reports about 0.6 QWK for strong open-weight models. Human-human agreement in one study was about .79. https://arxiv.org/pdf/2508.02442 , https://par.nsf.gov/servlets/purl/10524948 | 2024-2026 | Moderate. Many of these are older models; frontier-2026 performance on certification rubrics is UNKNOWN. |
| Research adoption | 2026 AIME-Con paper describes an ensemble scoring approach reaching 95.3% agreement with control scripts, moving to an operational phase. https://aclanthology.org/2026.aimecon-main.29.pdf | 2026 | Moderate (snippet-level) |

**Inflection stage**: Early inflection (technology), pre-inflection (certification-body procurement).
**Transformation timeline**: ASSUMPTION: 2-4 years for second-rater AI to become normal practice at mid-size programs. No source.
**Incumbent response**: Mixed. ETS says some assessments are scored by AI only, some by humans only, and some in combination (ETS post, Jul 2026); Pearson claims over 95% AI-human agreement on its K-12 platform (vendor claim, unverified). https://www.ets.org/insights-and-perspectives/trust-as-a-product-feature.html , https://www.pearson.com/en-us/schools/products-services/pre-k-12-assessments.html

**Important reading of the brief's key risk**: The supply-side change that creates the opportunity is the same one that removes the model as a moat. The timing case therefore depends on the evidence/workflow layer, not the scoring. That layer is exactly what NCCA-style guidance and accreditation files reward.

---

## ADOPTION STAGE ASSESSMENT

**Current adoption stage**: Early Adopters (for LLM scoring in certification). Early Majority for classical automated scoring in K-12 and language testing.

**Evidence for stage classification:**
- Who's buying now: State education agencies (Texas), large language-testing programs (ETS, Pearson). In certification, AI-credentialing platforms are marketing scoring features (Questionmark "AI Scoring", Certiverse, Kryterion). I found no named mid-size certification body publicly using LLM scoring. UNKNOWN.
- Chasm status: Pre-chasm for the target segment.
- Social proof level: Emerging. Texas gives the sector its most visible case, and it is a mixed one (see Risk Map).
- Whole product availability: Partial. Scoring engines exist; the psychometrician-signed evidence pack for mid-size bodies is the part not seen in search results (not a confirmed gap).

**Bootstrapper sweet spot?** Not yet. Early-adopter buyers want vision and hand-holding, which a part-time two-person team can offer only to a few clients. That matches the 3-5 client goal, but not a scalable motion.

Sources: https://www.questionmark.com/resources/blog/certification-scoring-and-the-ai-powered-future/ , https://aimresearch.co/?p=14643 (Certiverse; date unconfirmed), https://www.kryterion.com/blog/certification-trends-that-will-shape-2026/

---

## BUYER BEHAVIOR SHIFT ASSESSMENT

**Active shifts identified:**

| Shift | From → To | Evidence | Timeline |
|-------|-----------|----------|----------|
| AI governance becomes a standing question | "Do we use AI?" → "How do we document AI use for accreditation?" | NCCA Guidance Document on AI in certification programs v1.1, 2 Apr 2025, ties to the 2021 NCCA Standards; noncompliance findings can feed accreditation decisions. https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_v1_1%20FINAL.pdf | Happening now |
| Sector guidance on AI in assessment | None → briefs and contract language | NCIEA Feb 2026 report and Mar 2026 contract-language brief (state assessment focus). NCME ran AIME-Con (Oct 2026 edition scheduled). https://www.nciea.org/wp-content/uploads/2026/03/AI-Contract-Language-Final.pdf | Happening now |
| Backlash to machine scoring | Trust → scrutiny | Texas rescore requests tripled in 2026; one district saw 144 of 597 rescored assessments change (about 24%); a dozen districts saw accountability ratings improve after rescoring. https://www.ksat.com/news/texas/2026/10/07/staar-rescoring-requests-triple-after-more-texas-schools-question-computer-grading/ , https://www.texastribune.org/2026/09/04/school-districts-improved-ratings-staar-rescore-2026/ | Happening now |
| Budget reallocation | Human second raters → AI second rater | No evidence found. | UNKNOWN |

**Shift velocity**: Steady (K-12), Not started to Early (certification). ASSUMPTION.
**Buyer readiness**: Open to exploration, not ready to buy. The brief's wedge (AI as second rater, human first rater, no cut scores, psychometrician sign-off) matches the cautious posture the Texas episode and NCCA guidance reward.

---

## MARKET WINDOW ASSESSMENT

**Window status**: NARROWING (for the broad category); OPEN for the specific mid-size/evidence-pack niche (ASSUMPTION; not confirmed by exhaustive competitor search).

**Entry rate**: At least three AI-credentialing vendors are visibly marketing AI scoring or AI-native assessment (Questionmark, Certiverse, Kryterion; also VeraLearning is listed as AI-native assessment and credentialing). Full 12-24 month entrant count UNKNOWN. This is also the territory of a competitor-analysis dimension; cross-check there.
**Incumbent response speed**: Moderate. ETS and Pearson already sell AI scoring in other segments, but both are in restructuring (see below).
**Consolidation risk**: Medium to High at the top of the market (ETS buying ACT, ETS owning PSI, Pearson buying ITS). Consolidation tends to pull large programs into bundles, which is consistent with the brief's choice of mid-size buyers.

**Time-to-first-revenue estimate**: ASSUMPTION: 6-9 months for a paid shadow-scoring pilot (access to prior-cycle response data, data-sharing approval, psychometric review). No sourced benchmark.
**Window-vs-revenue race**: TIGHT

---

## REGULATORY & POLICY ASSESSMENT

**Active regulatory forces:**

| Regulation/Policy | Status | Deadline | Impact on This Business |
|------------------|--------|----------|------------------------|
| NCCA AI Guidance (v1.1) | Published guidance; noncompliance findings can inform accreditation | 2 Apr 2025 (publication) | Creates demand for documented AI governance; does not mandate AI or ban it. Favors an evidence-pack offer. |
| 2014 AERA/APA/NCME Standards | In force; revision process under way per NCME Nov 2025 newsletter | Revision date UNKNOWN | Main reference for automated scoring validity; a revision could raise or reshape evidence expectations. https://ncme.org/wp-content/uploads/2025/11/NewsNCME-November-2025-Issue.pdf |
| EU AI Act, education high-risk (Annex III) | Provisional omnibus deal 7 May 2026 moves stand-alone high-risk date from 2 Aug 2026 to 2 Dec 2027; formal adoption status not confirmed here | 2 Dec 2027 | Outside the stated geography. Indirect relevance only if a client serves EU candidates. Whether exam scoring falls inside Annex III is an inference, not verified. https://taylorwessing.com/en/insights-and-events/insights/2026/05/the-eu-digital-omnibus-on-ai-what-the-political-deal-means |
| Texas HB 4390 (89th session) | Introduced; would require parent notice and a non-machine rescore on request when machine grading is used | Final status UNKNOWN | K-12 only; signals political appetite to constrain machine grading. https://capitol.texas.gov/tlodocs/89R/billtext/html/HB04390I.htm |
| Colorado AI Act, Canadian federal/provincial AI rules, state licensing-board rules | Not researched (search budget exhausted) | UNKNOWN | UNKNOWN |

**Regulatory trajectory**: Unpredictable, tightening on transparency and human recourse in public-sector scoring.
**Regulatory risk**: Medium. The business model (human first rater, human adjudication, no pass/fail) is built to sit on the safe side. Licensing boards that are government bodies may face stricter rules than private certification bodies (ASSUMPTION).

---

## SUPPLY-SIDE DISRUPTION ASSESSMENT

**Key input changes:**

| Input | Change | Magnitude | Impact on Business Model |
|-------|--------|-----------|-------------------------|
| LLM inference price | Price for fixed capability falling (rate estimates range widely) | 10x per year, give or take (a16z, Epoch); slower estimates of 5-10x per year exist | Enables per-response pricing at marginal cost near zero; removes cost as a moat |
| Rubric-following capability | Reported agreement ranges from near zero (zero-shot, older models, some datasets) to about 0.6 QWK and above in 2026 studies | 2x-5x change in usability; frontier performance on certification rubrics UNKNOWN | Makes second-rater use plausible with calibration and adjudication; weakens "model" as the product |
| Model access | Same frontier APIs available to anyone | Equal access | A bootstrapper has no cost disadvantage on inference, but also no advantage |

**Acceleration**: Still accelerating, but decline rates slow for older capability tiers (Epoch: two-year-old capability falls about half as fast).
**Bootstrapper access**: Equal access. The disadvantage lies in data, accreditation relationships, and psychometric credibility, not compute.

---

## DEMAND URGENCY ASSESSMENT

**Active catalysts:**

| Catalyst | Type | Recency | Duration |
|----------|------|---------|----------|
| NCCA AI guidance (programs must be able to explain AI use to accreditors) | Deadline-ish / Organizational | Apr 2025 | Ongoing |
| Cost and turnaround of human raters for constructed-response exams | Cost escalation | UNKNOWN (no sourced figure) | Ongoing (ASSUMPTION) |
| Test-security and AI-cheating pressure on exam formats (shifting to more performance/oral formats) | Competitive / Crisis | Dark Reading and vendor trend pieces, 2026; not read in full | Rising (ASSUMPTION about scoring spillover) |
| Large-vendor consolidation and layoffs | Organizational | 2025-2026 | Temporary |

**Demand trajectory**: Rising for the technology broadly; UNKNOWN for mid-size certification scoring specifically. I did not run Google Trends or obtain search-volume data.
**Search/community signals**: Not measured. Vendor blogs and conference content (AIME-Con, NCCA guidance) suggest high topic activity; that is supply-side content, not buyer pull.

---

## INCUMBENT VULNERABILITY ASSESSMENT

**Incumbent vulnerability map:**

| Incumbent | Vulnerability | Signal | Window Duration |
|-----------|-------------- |--------|----------------|
| ETS (owns PSI) | Financial stress, M&A distraction | Reported repeated layoff rounds (one report: 6% of 2,500+ staff; a 2026 Substack says five rounds in five years and loss of the SAT contract, about a third of revenue; unverified). Agreed to acquire ACT on 30 Jun 2026. https://www.ets.org/newsroom/ets-acquires-act.html , https://educationintel.substack.com/p/ets-just-bought-your-competitive | 12-24 months of integration (typical range from the SUBSKILL; not specific evidence) |
| Pearson (Pearson VUE) | Strategic reorganization, M&A | Rebrand to Pearson Professional Assessments effective 18 Nov 2025 with work extending into 2026; acquired ITS (proctoring), announced 18 Sep 2026. https://www.pearsonvue.com/us/en/about/news/2025/pearson-vue-to-rebrand-as-pearson-professional-assessments.html | 6-18 months (ASSUMPTION) |
| Prometric | Leadership change | New chief product/technology officer (Jan 2026); no layoffs or M&A found. Vulnerability not evidenced. | UNKNOWN |
| Cambium / Measurement Inc. / smaller psychometric vendors | Not researched | UNKNOWN | UNKNOWN |

**Overall incumbent posture**: Consolidating at the top, distracted in places. Net: they are busy and cost-cutting, not absent. They already hold automated scoring IP.
**Bootstrapper entry point**: Mid-size programs below the size big vendors prioritize, who want a named psychometrician and an evidence pack rather than a platform. This is the brief's own thesis; I found nothing that contradicts it, and nothing that confirms underservice (customer-side evidence is for the problem and competitor dimensions).

---

## TIMING RISK MAP

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|-----------|
| Window closes faster than expected (funded AI-credentialing platforms bundle scoring) | Mid-size buyers get "good enough" scoring free inside their exam platform | Medium-High | Lead with the evidence pack and psychometrician sign-off; partner with platforms rather than compete (ASSUMPTION) |
| Backlash to machine scoring (Texas pattern) spreads to credentialing | Buyers freeze AI pilots; longer cycles | Medium | Keep human first rater and adjudication; publish agreement and drift statistics up front; frame as quality control |
| Frontier models score at expert level zero-shot, so buyers DIY | Per-response price collapses | Medium (the founders flagged this themselves) | Do not sell scoring accuracy; sell validity documentation, fairness analysis, and ongoing monitoring |
| Adoption stalls before first clients (early-adopter scarcity) | No paying clients by month 12 | Medium-High | Run free or low-cost shadow scoring on past cycles to produce case evidence; target few, well-fit buyers |
| Standards revision or NCCA change raises evidence bar | Cost of compliance up | Low-Medium | The evidence-pack model benefits; track NCME revision |
| Katya non-compete or Dayforce agreement (outside timing, but affects the window) | Could force delay or reshape buyers (HR-adjacent certifiers, e.g., HR credentials) | Unknown | Get legal review before outreach; avoid HR-related certifiers first |

---

## BOTTOM LINE

**Timing verdict**: WINDOW OPEN (narrowing, narrow wedge)

The technology wave is real and operating at state scale, the incumbents are consolidating and cutting, and credentialing guidance (NCCA, Apr 2025) gives buyers a reason to want documented AI governance. The strongest timing signal is the cost and capability trend plus Texas-scale precedent. The biggest timing risk is that no mid-size credentialing buyer is yet forced to act, so a part-time bootstrapped team may spend its 12 months educating early adopters while funded AI-credentialing platforms bundle scoring.

**The honest answer to "why now?":** Models got cheap and good enough to be a credible second rater while the sector is just starting to ask for AI-governance evidence, but nothing forces a mid-size certification body to buy this year, so "now" is an opportunity to get invited into pilots, not a deadline.

**Timing risk:** A bundled "good enough" AI scoring feature from an exam-delivery platform, or buyers freezing after high-profile machine-scoring failures, leaves a part-time team with long sales cycles and no pull.

**Top 3 actions for the next 30 days:**
1. Get the Dayforce/non-compete legal read first, then list 30-40 mid-size certification bodies in the US and Canada that run essay, short-answer, or oral exams, and pick 10 with a warm path from the founders' networks.
2. Run a zero-shot frontier-model baseline on a public or synthetic rubric set, and write a one-page agreement/drift/fairness sample report to test the "evidence pack, not model" claim before any outreach.
3. Request 10 discovery calls with program directors or psychometricians, asking specifically about current second-rater cost, turnaround, and how their accreditors have asked about AI (NCCA guidance in hand); record whether anyone has budget this fiscal year.

---

## Sources

- Epoch AI, LLM inference price trends: https://epoch.ai/blog/llm-inference-price-trends ; The plunging price of thought: https://epoch.ai/publications/the-plunging-price-of-thought
- a16z, LLMflation: https://a16z.com/llmflation-llm-inference-cost/
- TEA, 2023 STAAR hybrid scoring study: https://tea.texas.gov/student-assessment/reports-and-studies/2023-staar-hybrid-scoring-study.pdf
- KSAT, STAAR rescoring requests triple (Oct 2026): https://www.ksat.com/news/texas/2026/10/07/staar-rescoring-requests-triple-after-more-texas-schools-question-computer-grading/
- Texas Tribune, districts improved ratings after rescore (Sep 2026): https://www.texastribune.org/2026/09/04/school-districts-improved-ratings-staar-rescore-2026/
- Texas HB 4390 text: https://capitol.texas.gov/tlodocs/89R/billtext/html/HB04390I.htm
- NCCA AI Guidance v1.1: https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_v1_1%20FINAL.pdf
- NCIEA briefs: https://www.nciea.org/wp-content/uploads/2026/02/AI-in-LSA-Final.pdf ; https://www.nciea.org/wp-content/uploads/2026/03/AI-Contract-Language-Final.pdf
- NCME Nov 2025 newsletter: https://ncme.org/wp-content/uploads/2025/11/NewsNCME-November-2025-Issue.pdf
- Taylor Wessing on EU Digital Omnibus deal: https://taylorwessing.com/en/insights-and-events/insights/2026/05/the-eu-digital-omnibus-on-ai-what-the-political-deal-means
- ETS acquires ACT: https://www.ets.org/newsroom/ets-acquires-act.html ; K-12 Executive Intelligence commentary: https://educationintel.substack.com/p/ets-just-bought-your-competitive
- Pearson VUE rebrand: https://www.pearsonvue.com/us/en/about/news/2025/pearson-vue-to-rebrand-as-pearson-professional-assessments.html
- ETS, trust as a product feature: https://www.ets.org/insights-and-perspectives/trust-as-a-product-feature.html
- Pearson K-12 assessments page: https://www.pearson.com/en-us/schools/products-services/pre-k-12-assessments.html
- Questionmark: https://www.questionmark.com/resources/blog/certification-scoring-and-the-ai-powered-future/ ; Kryterion: https://www.kryterion.com/blog/certification-trends-that-will-shape-2026/ ; Certiverse funding: https://aimresearch.co/?p=14643
- LLM essay-scoring studies: https://arxiv.org/pdf/2508.02442 ; https://par.nsf.gov/servlets/purl/10524948 ; https://aclanthology.org/2026.aimecon-main.29.pdf

---

## DIGEST (for orchestrator consumption)

**Timing analysis verdict:** WINDOW OPEN (narrowing; open only for a narrow mid-size, evidence-pack wedge)
**Validation gates passed:** 4/5, failing Gate 2 (no enacted or forced buyer behavior change for North American credentialing bodies within 12 months). Gate 3 passes only conditionally (time-to-contract UNKNOWN).
**Dimension ratings:** Inflection EMERGING; Adoption EARLY BUT VIABLE; Buyer behavior STARTING TO SHIFT; Window NARROWING 3-12 MO; Regulatory EMERGING; Supply-side MAJOR; Demand BUILDING; Incumbents CRACKING; Bootstrapper fit NEUTRAL (leaning unfavorable).
**Key findings:**
1. LLM price for a fixed capability level is falling roughly 5x to 900x per year depending on source (Epoch, a16z), and Texas has run automated scoring of open-ended items at state scale since Dec 2023. The same force commoditizes scoring itself, so timing supports the evidence/workflow layer, not the model.
2. NCCA published AI guidance (v1.1, Apr 2025) that ties AI use to accreditation findings, which supports the evidence-pack offer. But it is guidance, not a mandate, and Texas rescore requests tripled in 2026 (one district saw about 24% of rescored items change), a trust backlash that may slow cautious buyers.
3. ETS (layoffs, buying ACT, Jun 2026) and Pearson (rebrand Nov 2025, ITS acquisition Sep 2026) are distracted, but funded AI-credentialing vendors (Certiverse, Questionmark, Kryterion) already market AI scoring. No named mid-size credentialing buyer using LLM scoring was found.
**Gaps:** Colorado AI Act, Canadian rules, Prometric, Cambium, sales-cycle length, and frontier-2026 accuracy on certification rubrics were not researched or are UNKNOWN. Most sources were read at snippet level only.
**Beachhead drift:** ALIGNED. Mid-size NA certification and licensing bodies match the brief; HR-related certifiers carry the non-compete risk.
**The honest answer:** The wave is real, but nothing forces a mid-size certification body to buy this year, so "now" is a chance to win early pilots before bundling closes the window, not a deadline that creates demand.
