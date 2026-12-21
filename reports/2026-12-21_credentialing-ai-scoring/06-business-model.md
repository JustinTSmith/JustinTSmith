# AI-Native Constructed-Response Scoring for Credentialing Bodies: Business Model Analysis

Research date: 2026-12-21
Stage: Idea (no product, no revenue, no pilots)
Stated revenue model: Finished service priced per scored response; psychometrician sign-off per scoring cycle; validity and fairness evidence pack with every delivery. No price points stated.
Mode: sub-skill of analyze-idea. Context from 00-brief.md. No prior dimension reports were available.

Tags: FACT = sourced. ASSUMPTION = my modeling input, challenge it. UNKNOWN = no data found.

Research limits, stated up front: WebFetch was blocked for arxiv.org, questionmark.com and credentialingexcellence.org (network allowlist). Figures from those sources come from search-result summaries, not from the pages themselves, and are marked "snippet". No vendor price list for AI scoring in credentialing was found. Real per-response pricing for this niche is UNKNOWN until the founders see quotes or RFP awards.

---

## BUSINESS MODEL SCORECARD

Overall verdict: **VIABLE BUT NEEDS TUNING** (LOW CONFIDENCE: almost every number below is a modeled assumption)

| Dimension | Rating | Key Finding |
|-----------|--------|-------------|
| Revenue Model Architecture | VIABLE | Pure per-response pricing is the wrong shape. Needs an annual program fee plus metered usage. |
| Pricing Architecture | ADEQUATE (as drafted, untested) | The ceiling is set by the human second-rater cost displaced. The floor is set by near-free LLM scoring (Learnosity lists about 1 cent per essay). Price the evidence and sign-off, not the score. |
| Unit Economics | UNKNOWN (positive on paper) | Inference is cents per response. The psychometrician cycle is the real COGS. No real data. |
| Offer Design | ADEQUATE | The evidence pack is the differentiated part. Needs a paid pilot and a risk-reversal structure. |
| Revenue Quality | MODERATE | Annual recurring is possible, but 3-5 clients means 20-33% concentration each. Retention is UNKNOWN. |
| Margin Structure | HEALTHY on cash COGS, THIN with founder time costed | About 65-75% gross on modeled cash costs. Falls below 40% if delivery labor is valued at market. |
| Cash Flow Dynamics | CASH-HUNGRY (in time, not in dollars) | Cash outlay is tiny. Sales cycle of 6-12+ months is the real constraint. |
| Scalability & Leverage | LINEAR to MODERATE | Per-program calibration plus psychometric sign-off is labor. Only inference and the harness are code leverage. |
| Business Model Risks | SIGNIFICANT | Price deflation of scoring, model-version revalidation, single LLM provider, non-compete scope. |

---

## VALIDATION GATES

| # | Gate | Result |
|---|------|--------|
| 1 | Revenue model has real-world analog | PASS |
| 2 | Unit economics positive at low volume | PASS (on paper, assumption-based, excludes founder time) |
| 3 | CAC payback < 6 months at realistic assumptions | FAIL |
| 4 | Gross margin > 40% (services) / > 60% (software) | PASS (cash COGS only; marginal if labor is costed) |
| 5 | Not 100% dependent on single customer/platform/channel | PASS (narrow: LLM provider and 3-5 clients are both concentration points) |

**Gates passed: 4/5** — Viable with gaps. Treat gates 2 and 4 as provisional: they pass only because founder labor is excluded and every input is an assumption.

Gate reasoning:
1. Analogs exist. Hybrid human/machine scoring is established (Pearson Continuous Flow routes responses between human and automated scoring; ETS e-rater uses discrepancy thresholds to route to a second human; Questionmark and Learnosity sell AI scoring with human review). None of these is a mid-size-certification-body evidence-pack service, so the exact model is unproven. Sources below.
2. See Unit Economics. Positive per client if there is a fixed program fee. Negative or near zero if you sell per-response only at a competitive price.
3. Cash CAC is near zero (founder time, under $10k budget). But payback is measured from first contact to cash, and board procurement runs months. Civic IQ puts formal RFP procurements at 9-18 months and small purchases below bid thresholds at weeks (SLED vendor blog, not credentialing-specific, so only a rough analog). Under 6 months is only plausible through direct sub-threshold purchases or warm introductions.
4. Modeled gross margin about 65-75% on cash costs. Not proven.
5. A single LLM API is an input dependency, not a revenue channel, and it can be multi-sourced. Revenue concentration across 3-5 clients is high but not 100%.

---

## REVENUE MODEL DEEP DIVE

**Current/proposed model**: Productized service, metered per scored response, with a psychometrician-signed evidence pack per scoring cycle.
**Market standard**: UNKNOWN for this niche. Adjacent evidence: automated scoring vendors historically charged a setup fee plus a per-answer fee (a 2003 vendor quote of $75,000 setup for the first 10 prompts, $2,500 per added prompt, 85 cents per answer, via the 2014 ASAP pricing study, older than 12 months and from a different market). Current AI-scoring features are sold as software: Learnosity's public page lists AI essay scoring at about one cent per essay (snippet; enterprise contracts start around $50,000 per year per third-party listings, weak source).
**Model-market fit**: Mixed. Certification bodies buy exam services per candidate or per exam administration, so per-response metering fits their cost accounting. But they also need a defensible audit trail, which is annual and program-level, not per-response.
**Proven analogs**: Pearson automated scoring (Continuous Flow), ETS e-rater with second-human routing, Measurement Incorporated (modeled in a 2026 AIME-Con paper as $3.00 per human-scored response covering two ratings and adjudication, versus about $0.10-$0.32 per AES score; illustrative, snippet), Questionmark AI Scoring (AI suggests, human finalizes), Learnosity Feedback Aide.

**Revenue model alternatives considered:**

| Alternative | Pros | Cons | Why / Why Not |
|-------------|------|------|---------------|
| Pure per-response | Aligns with buyer's current per-rater cost; simple | Deflates with LLM prices; no revenue in off-cycle months; no compensation for evidence work; invites a 1-cent comparison | Reject as sole model |
| Annual program license + metered per-response (hybrid) | Pays for the sign-off and evidence pack; predictable; matches annual budget cycles | Larger first check; procurement friction | **Recommended** |
| Paid pilot (shadow scoring) converting to annual | Funds the first psychometrician cycle; filters tire-kickers; evidence becomes the proof | Buyers expect free pilots from vendors | **Recommended entry offer** |
| Per-cycle fixed fee (per exam administration) | Simple for exam-window programs | Volume swings leave money on the table | Use as a packaging variant |
| Software license (self-serve scoring tool) | Best leverage | Commoditized against Learnosity/Questionmark; no defensibility; neither founder sells | Reject |
| Outcome/savings share (% of human rater cost saved) | Strong value alignment | Requires access to the client's cost data; hard to audit; disputes | Not for year 1 |

**Recommendation**: Hybrid, with the paid pilot as the entry. The service is the product: sell "defensible second-rater scoring with accreditation-ready evidence," never "AI scoring."

---

## PRICING ARCHITECTURE

**Current/proposed pricing**: None set. Modeled below.
**Competitor pricing range**: Learnosity about $0.01 per AI-scored essay (snippet; education software, no psychometric sign-off). 2003 legacy vendor $0.85 per answer plus $75k setup (dated). Human scoring benchmarks: $1.51-$2.08 per student in 2014 state testing (ASAP/EdWeek summary); $3.00 per response with two raters plus adjudication (2026 paper, illustrative). Human rater rates in credentialing: UNKNOWN.
**Value metric**: Per scored response is the right billing meter. The right value anchor is the cost of the human second rater plus adjudication that the client no longer pays, plus the avoided risk of an unsupported score.

**Pricing analysis (modeled, ASSUMPTION unless noted):**
- Anchor: if a human second rating costs about $1.00-$1.50 of a $3.00 two-rater-plus-adjudication bundle (the $3.00 is from the Gui paper snippet, the split is mine), the AI second rater can be priced at $0.60-$1.20 per response and still save the client 20-60% of that line.
- Suggested structure: paid pilot $5k-$12k (one program, one cycle, shadow scoring, evidence pack, psychometrician sign-off). Annual program fee $15k-$30k (calibration, drift monitoring, subgroup fairness analysis, sign-off per cycle). Metered $0.50-$1.20 per response. Oral and practical recordings priced higher ($2-$5) because the human alternative is far more expensive (CCHI-style oral exams use two independent raters and a third on disagreement, per search results; per-response rates UNKNOWN).
- Tier structure: Starter (1 program, 1-2 cycles), Program (annual, multiple prompts), Portfolio (multi-program, discount). Keep it to three.
- Expansion revenue: more prompts, more programs, autonomy ladder step-ups (first rater with sampling raises the volume AI touches). Built in naturally.
- Annual billing: required. Invoice the program fee annually in advance.

**Pricing recommendation**: Do not quote per-response alone. A buyer who sees "$0.80 per response" will compare it to "1 cent per essay" from a software vendor. The program fee is where the psychometrician, the evidence pack and the accreditation-file value get priced. These numbers are hypotheses to test in the first 5 conversations, not facts.

---

## UNIT ECONOMICS

Model client (ASSUMPTION): a mid-size certification body with 5,000 candidates per year and 4 constructed responses each = 20,000 responses per year, two scoring cycles per year.

**Core metrics (projected, no observed data):**

| Metric | Value | Benchmark | Assessment |
|--------|-------|-----------|------------|
| ARPU (annualized per client) | $15k program fee + 20,000 x $0.80 = **$31k/yr**, about $2.6k/month (ASSUMPTION) | UNKNOWN for niche | Plausible range $20k-$60k |
| Inference COGS | About $0.04-$0.15 per response (ASSUMPTION, see below) = $0.8k-$3k/yr | | Negligible |
| Psychometrician sign-off | 2 cycles x 20-40 hrs x $150-$250/hr = **$6k-$20k/yr** (ASSUMPTION; hourly rate UNKNOWN) | | Dominant COGS |
| Evidence pack production | Mostly automated after the first program; founder hours | | Not cash |
| Gross margin (cash COGS) | $31k less about $10k-$22k = **29%-68%, mid-case about 55%** | > 40% services | Marginal to healthy; depends on sign-off cost |
| CAC (cash) | Under $1k (travel, conference pass, tools) | | Time is the real CAC |
| CAC (founder time) | 150-300 founder hours per closed client (ASSUMPTION) | | Valued at $100/hr = $15k-$30k, about 6-12 months of ARPU |
| LTV | $31k x expected life. At 85% annual retention, about 6.7 years nominal; I would use 3 years conservatively = about $93k revenue, about $50k gross profit | | Retention UNKNOWN |
| LTV:CAC (time-costed) | About 1.7-3.3:1 | > 3:1 | Marginal |
| Payback | 6-18 months from first contact (sales cycle) plus 2-6 months from billing | < 6 months | FAIL |
| Monthly churn | UNKNOWN. Switching costs claimed via validity argument, untested | < 1% enterprise | UNKNOWN |
| NRR | UNKNOWN; expansion path exists (more prompts and programs) | > 100% | UNKNOWN |

Inference cost basis: Sonnet 5 list price $2 input / $10 output per million tokens per the Anthropic pricing page as summarized in search (a Batch discount of 50% is reported for Sonnet 4.6, not confirmed for Sonnet 5). A response with rubric and instructions of about 4,000 input tokens and 500 output tokens, sampled 3 times for consistency, is about $0.04. Long oral transcripts and multi-pass scoring push this to about $0.15.

**Data quality**: Founder-projection level. No observed revenue, no quotes, no cost data from a psychometrician, no human-rater cost from a real program. Every figure above is an assumption except the cited reference points.

**Unit economics verdict**: **UNKNOWN (positive on paper)**. Per client, cash margin is positive if the program fee is accepted and the sign-off is subcontracted or done by a partner psychometrician at a fixed price. If the program fee fails and revenue is purely per-response at $0.50-$0.80, 20,000 responses is $10k-$16k per year, which may not cover two sign-off cycles. The model works only if the buyer pays for the evidence, not the scoring.

---

## OFFER DESIGN

**Current offer assessment:**
- Core deliverable: Scored responses plus an evidence pack (agreement vs human raters, drift, subgroup fairness) plus psychometrician sign-off per cycle. Strong and specific.
- Risk reversal: None specified. A buyer's real risk is a challenged score, not the fee.
- Differentiation: The evidence pack and sign-off. Pure scoring is commoditized, as the founders themselves flagged. NCCA's AI guidance (snippet) requires qualified human oversight, validation of real-time AI scoring by appropriate research, and reporting of AI use in essential certification decisions to NCCA. That turns the evidence pack from a bonus into a compliance asset for accredited programs. This is the best fact supporting the offer.
- Perceived value vs. price: Buyer values avoided rater cost, faster turnaround, consistency, and accreditation defensibility. Only the first is easily quantified.

**Offer gaps:**
- No named, credentialed psychometrician. The sign-off is only as credible as the person signing. Founders are not credentialing practitioners (brief). Who signs is UNKNOWN and is a prerequisite for the offer.
- No risk reversal. Human adjudication of disagreements is a built-in safeguard but is not packaged as a guarantee.
- No reference customer. Social proof is zero.

**Offer improvement recommendations:**
1. Package a paid shadow-scoring pilot as the entry: "We score your last cycle retrospectively against your human raters and deliver the evidence pack." Retrospective data costs the client nothing in exam risk and gives the founders a sale-able artifact.
2. Add guarantees that fit the risk: a service-level commitment on agreement thresholds and a right to terminate after the pilot if agreement is below an agreed bar. Never promise on pass/fail outcomes (the wedge already excludes cut scores).
3. Name the signing psychometrician (advisor or partner firm) on the first proposal.

---

## REVENUE QUALITY

**Revenue characteristics:**
- Recurring vs. one-time: Can be mostly recurring through annual program fees. Metered volume is cyclical (exam windows) and the first year will be mostly pilot and setup revenue.
- Customer concentration: HIGH. With 3-5 clients, each is 20-33% of revenue. Gate target of "no customer above 10%" is impossible in year 1.
- Retention rate: UNKNOWN. Claim: scoring written into the client's validity argument creates switching cost. Plausible, but unproven, and it applies mostly to accredited programs.
- Platform dependency: LLM provider (input, not channel). Re-validation after a model change is a cost the founders absorb or pass through.
- Expansion revenue: Potential (more prompts, programs, autonomy ladder).
- Recession resilience: Credentialing demand is relatively steady but board budgets are annual and slow; a cost-saving pitch survives downturns better than a nice-to-have.

**Revenue quality verdict**: **MODERATE**. Recurring structure is achievable. Concentration and unproven retention cap it there.

---

## MARGIN STRUCTURE

**Margin breakdown (modeled, ASSUMPTION):**

| Layer | Current/Projected | Target | Gap |
|-------|-------------------|--------|-----|
| Gross margin (cash COGS) | About 55% mid-case (29%-68% range) | > 40% services | Passes mid-case; thin at the low end |
| Gross margin (founder delivery time at $100/hr, 150 hrs per client-year) | Near zero or negative | > 40% | Fails. Delivery labor is the hidden cost |
| Operating margin | Cannot be set; founders are part-time and unpaid | > 20% | UNKNOWN |
| Owner margin (after market-rate salary) | NEGATIVE: 3-5 clients at $30k-$60k is $90k-$300k revenue, which cannot pay two market-rate salaries | Positive | Not reachable in year 1 |

**Biggest cost centers**: (1) Psychometrician sign-off (cash). (2) Founder time on calibration, evidence packs and sales (not cash, but real). (3) Insurance/legal (professional liability, contract review; UNKNOWN cost).
**Margin scalability**: Evidence-pack generation and inference scale well. Sign-off and per-program calibration do not. Margins improve only if sign-off becomes a fixed-price retainer covering many programs.
**Cost risks**: A 2x increase in API price is irrelevant (cents per response). A 2x rise in psychometrician cost is material. A model deprecation forcing re-validation across all clients is the largest unpriced cost.

The psychometrician rate is UNKNOWN. The only data points found were weak: a contract psychometrician job posting at $40-60 per hour (employee-style pay, not consultant billing), and an unrelated freelancer at $125 per hour. Actual accredited-psychometrician consulting rates are likely higher; this is the single most useful number to get by asking.

---

## CASH FLOW DYNAMICS

**Cash flow pattern**: **CASH-HUNGRY (in time)**. Costs are small and mostly founder hours. The danger is a long gap before the first invoice, not a large outlay.

**Cash flow analysis:**
- When customers pay: Unknown terms. Associations and boards commonly pay net-30 to net-60 (ASSUMPTION). Require the pilot fee and annual program fee in advance.
- Upfront investment before first revenue: Tooling, legal review of the Dayforce agreement and Katya's non-compete scope, and any retained psychometrician. Budget is under $10k over 12 months. Legal review and professional liability alone could consume a large share (costs UNKNOWN).
- Sales cycle length: Unknown for this buyer. Civic IQ puts formal public-sector RFPs at 9-18 months and sub-threshold purchases at weeks (SLED benchmark; certification bodies are often private associations with different rules, so treat as a range). Plan for 3-9 months from first conversation to paid pilot.
- Annual billing adoption: Make it the default.
- Seasonal patterns: Exam windows drive volume. Budget cycles matter (government purchases peak January-May per Starbridge; certification boards' cycles UNKNOWN).
- Minimum cash reserve: With founders unpaid and cash costs of roughly $500-$1,500 per month (tools, API, accounting, insurance; ASSUMPTION), 3 months of zero revenue is about $2k-$5k. This fits under the $10k budget only if there is no psychometrician retainer and legal fees are limited.

**Self-funding capacity**: Possible after the first paid pilot. A $5k-$12k pilot with prepayment covers the first sign-off cycle. Two pilots in months 6-9 would fund the 12-month plan; zero pilots by month 9 would mean the 12-month goal of 3-5 paying clients fails regardless of model quality.

---

## SCALABILITY & LEVERAGE

**Leverage assessment:**
- Primary leverage type: Code leverage in the scoring harness and evidence-pack generator; people leverage in calibration and sign-off.
- Marginal cost per customer: Moderate (calibration, psychometric review, support); inference is negligible.
- Revenue per employee potential: Moderate. Could be high once evidence packs are templated and sign-off is retainer-based.
- Automation opportunity: Evidence pack generation, drift monitoring, subgroup fairness reports, adjudication queue. This is exactly Justin's eval-harness strength, and the best lever in the business.
- Founder time ceiling: At 20-30 hrs/week each (brief), about 5-8 programs concurrently is a guess (ASSUMPTION). Sales competes with delivery for the same hours, and no one owns sales.
- Expansion revenue path: More prompts, more programs, higher autonomy-ladder steps, adjudication data improving calibration for the next program (cross-program data claim; unproven and constrained by client data rights).

**Scalability verdict**: **MODERATE to LINEAR**. Real leverage requires productizing calibration and getting sign-off to a fixed-price retainer. Note the brief's cross-program data advantage depends on contracts that allow reuse of client data. Many credentialing bodies will not permit it (UNKNOWN; check before relying on it).

---

## BUSINESS MODEL RISKS

| # | Risk | Severity | Likelihood | Mitigation |
|---|------|----------|------------|------------|
| 1 | Price deflation: buyers anchor to frontier-LLM cost (Learnosity about 1 cent per essay) and refuse to pay for evidence | Critical | High | Price the program, sign-off and evidence pack; per-response price is secondary; sell to NCCA/ISO-accredited programs where evidence is required |
| 2 | Model-version change forces re-validation; cost lands on founders | High | High | Contract clause: version-locked scoring per cycle; re-validation priced as a change order; test on two providers |
| 3 | Katya's non-compete and Dayforce agreement cover certification programs for HR credentials (HR/HCM work barred; scope not reviewed) | High | Medium | Legal review before any outreach; exclude HR/HCM certifications; do not use HR-leader network for this idea |
| 4 | Sales: neither founder sells; sales cycle outlasts the 12-month horizon | Critical | High | Decide sales owner now; target warm introductions and conference channels; offer a paid retrospective pilot to shorten cycles |
| 5 | Psychometrician sign-off unavailable or costs more than modeled; credibility gap since founders are not credentialing practitioners | High | Medium | Secure a named advisor or partner firm before the first proposal; fixed-fee per cycle |
| 6 | Incumbent bundling (Pearson, ETS, Cambium, Prometric, Questionmark, Learnosity add AI scoring to existing contracts) | High | Medium | Stay in the mid-size segment those vendors serve poorly; compete on evidence and responsiveness |
| 7 | Liability if a scored response is challenged or a fairness audit fails | High | Low-Medium | Human adjudication on disagreement, wedge stays off cut scores; liability insurance and contract caps |

**Single point of failure**: Whether anyone will pay a program fee for the evidence and sign-off rather than buying cheap AI scoring as a software feature.
**What kills this business model**: Scoring becomes a free feature of exam platforms, and mid-size buyers decide the evidence pack is something their own psychometrician can assemble.

---

## BOTTOM LINE

**Business model verdict**: VIABLE BUT NEEDS TUNING

The model can sustain itself only as a hybrid: paid pilot, annual program fee, and a metered per-response price. Cash costs are low enough for the under-$10k budget, and NCCA's AI guidance (human oversight, validation, reporting) gives the evidence pack real regulatory pull. The structural risks are price deflation of scoring itself, a sales cycle longer than the 12-month window, and delivery labor that makes the margin look better than it is.

**The honest answer to "can this business sustain itself from revenue alone?":** Yes for a small cash base, but only if buyers pay a fixed program fee for evidence and sign-off, and not at 3-5 clients paying market-rate salaries to two founders in year 1.

**Top 3 actions for the next 7 days:**
1. Get legal review of the Dayforce agreement and Katya's non-compete scope as it applies to credentialing, before any outreach.
2. Ask two practicing psychometricians what they charge per sign-off cycle and whether they would put their name on it. This replaces the weakest assumption in the model.
3. Have 5 conversations with certification program directors with written-response or oral exams and ask three questions: what their human rater cost per response is, who owns the budget, and how long it took to adopt the last new scoring vendor. Test the $15k-$30k program fee and $5k-$12k retrospective pilot directly.

### Sources
- ASAP Pricing Study (2014): https://www.gettingsmart.com/wp-content/uploads/2014/02/ASAP-Pricing-Study-Final.pdf ; summary https://www.edsurge.com/n/2014-02-17-how-much-can-automated-essay-graders-save and https://www.gettingsmart.com/2014/02/12/asap-price-study-machine-scoring-student-essays/
- Gui, cost-aware measurement design for automated essay scoring (snippet only): https://arxiv.org/pdf/2610.19287
- Learnosity AI-assisted scoring: https://learnosity.com/ai-assisted-scoring-feedback ; third-party listings https://www.capterra.com/p/171038/Learnosity/
- Questionmark AI scoring: https://www.questionmark.com/platform/ai-scoring/ ; https://www.questionmark.com/resources/blog/certification-scoring-and-the-ai-powered-future/
- Pearson automated scoring: https://pearsonassessments.com/large-scale-assessments/k-12-large-scale-assessments/automated-scoring.html
- NCCA AI guidance (ICE): https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_v1_1%20FINAL.pdf (snippet only)
- Claude API pricing: https://platform.claude.com/docs/en/about-claude/pricing.md (as summarized in search; verify before use)
- Psychometrician pay data (weak): https://assess.com/psychometric-consulting, https://www.ziprecruiter.com/Jobs/Psychometrician/2
- Oral exam two-rater practice (CCHI): https://cchicertification.org/certifications/preparing/chi-score/
- Public sector sales cycle benchmarks (not credentialing-specific): https://civiciq.com/blog/sled-sales-cycle, https://starbridge.ai/blog/sled-sales
- Exam fee examples: https://www.abem.org/public/news-events/events/become-certified-dates-and-fees, https://aboms.org/become-certified/oral-certifying-examination/faq

---

## DIGEST (for orchestrator consumption)

**Business model verdict:** VIABLE BUT NEEDS TUNING (low confidence; almost all numbers are assumptions)
**Dimension ratings:** Revenue model VIABLE; Pricing ADEQUATE (untested); Unit economics UNKNOWN (positive on paper); Offer ADEQUATE; Revenue quality MODERATE; Margin HEALTHY on cash costs, THIN once founder delivery time is costed; Cash flow CASH-HUNGRY in time, not dollars; Scalability MODERATE-to-LINEAR; Risks SIGNIFICANT.
**Validation gates passed:** 4/5 — failing: Gate 3 (CAC payback under 6 months; sales cycles of months for boards, and neither founder sells). Gates 2 and 4 pass only on paper, excluding founder labor.
**Key findings:**
1. Scoring itself is priced near zero (Learnosity lists about 1 cent per AI-scored essay) while human scoring benchmarks run about $1.50-$3.00 per response. Per-response pricing alone deflates. Revenue must come from an annual program fee for the evidence pack and psychometrician sign-off. Modeled client: about $31k per year, about 55% cash gross margin.
2. The psychometrician sign-off cycle, not LLM inference ($0.04-$0.15 per response), is the dominant cost, and its rate is UNKNOWN. NCCA's AI guidance (human oversight, validation, reporting) supports the evidence-pack value for accredited programs.
3. 3-5 clients means 20-33% concentration each, and revenue cannot fund two market-rate salaries in year 1. Model-version re-validation and the non-compete scope are unpriced risks.
**Beachhead drift:** ALIGNED, with a narrowing: economics favor programs with oral or practical exams and high human-rater cost, and programs accredited under NCCA/ISO 17024; HR-related certifications should be avoided given the non-compete.
**The honest answer:** The model sustains itself only if buyers pay a fixed program fee for evidence and sign-off, so test that price with 5 program directors before building anything.
