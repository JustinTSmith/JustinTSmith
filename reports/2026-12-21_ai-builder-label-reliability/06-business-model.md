# Expert-Label Reliability and Calibrated Graders for AI Builders: Business Model

Research date: 2026-12-21
Stage: Idea (no revenue, no pricing validated, no clients)
Stated revenue model: Per graded set or per engagement. Wedge ladder: reliability audit, then calibrated grader plus reliability report, then continuous run with human spot checks.
Evidence tags: FACT (sourced, URL given), ASSUMPTION (mine, challengeable), UNKNOWN (no data). Most market figures are third-party estimates (Sacra, Dealroom, press), not company filings. Treat them as directional.

Inputs from the brief: two cofounders at 20-30 hrs/week each within 3-4 months, cash under $10k over 12 months excluding salaries, North America, neither founder sells, goal of 3-5 paying clients with measured outcomes in 12 months. Katya's non-compete bars HR/HCM work, and this idea sits outside HR.
No prior dimension reports were available. This report uses the brief and fresh research only.

---

## BUSINESS MODEL SCORECARD

Overall verdict: **VIABLE BUT NEEDS TUNING**

| Dimension | Rating | Key Finding |
|-----------|--------|-------------|
| Revenue Model Architecture | VIABLE | Productized service with a retainer tail suits a two-person, part-time team. It is not a software model, so it does not compound by itself. |
| Pricing Architecture | ADEQUATE | Per-engagement pricing is natural, but no price is set and no benchmark exists for this exact service. The prices below are assumptions. |
| Unit Economics | UNKNOWN | No revenue and no CAC data. Services math looks positive on paper (ASSUMPTION), but it rests on founder-hour estimates. |
| Offer Design | ADEQUATE | The audit-first ladder reduces buyer risk. The offer is not yet differentiated from "hire a psychometrician or build it in-house." |
| Revenue Quality | FRAGILE | Project-based, 3-5 clients, buyers concentrated in a handful of labs and AI companies. |
| Margin Structure | HEALTHY | Software-style costs are tiny. Service margins hold only if the founders price their hours at a market rate, and only if the clients supply the raters. |
| Cash Flow Dynamics | NEUTRAL | Near-zero upfront cost. Lab and enterprise procurement could delay the first dollar by months (UNKNOWN). |
| Scalability & Leverage | LINEAR | Audits are labor-bound. Leverage comes only from turning the method into reusable tooling and a grader library. |
| Business Model Risks | SIGNIFICANT | Buyers can hire in-house, big vendors can bundle the same service, and contracts often reserve data rights to the lab. |

---

## VALIDATION GATES

| # | Gate | Result |
|---|------|--------|
| 1 | Revenue model has real-world analog | PASS |
| 2 | Unit economics positive at low volume | PASS (ASSUMPTION-based) |
| 3 | CAC payback < 6 months at realistic assumptions | PASS (cash basis only, LOW CONFIDENCE) |
| 4 | Gross margin > 40% (services) | PASS (ASSUMPTION-based) |
| 5 | Revenue not dependent on single customer/platform/channel | FAIL |

**Gates passed: 4/5** — Viable with gaps. Three of the four passes depend on assumptions that no real customer has tested. Gate 5 fails by construction: with 3-5 clients, each is 20-33% of revenue.

---

## REVENUE MODEL DEEP DIVE

**Current/proposed model**: Productized expert service sold per engagement or per graded set. An audit is fixed-scope and fixed-fee. A calibrated grader plus reliability report is a larger project. Continuous operation with human spot checks is a monthly retainer.

**Market standard (what the buyers' vendors do)**
- FACT: Scale AI prices per data unit labeled, pay-as-you-go with no minimum commitment, and pays up to $150/hr for some domain experts (Sacra via search summary; secondary). https://sacra.com/research/scale-ai
- FACT (secondary): Mercor claims 30,000+ experts at an average of $95/hr. Sacra puts average expert earnings above $85/hr. https://sacra.com/c/mercor/
- FACT (secondary): Surge AI charges per annotation task or per bundle, with price set by task complexity and domain expertise. No published rate card. https://sacra.com/research/surge-ai
- FACT (secondary): Snorkel AI pivoted from software to an expert data service launched September 2025. It reports an annualized run-rate above $350M, up from about $20M a year earlier, with pricing custom and negotiated as annual deals. A Sacra analysis cautions that the figure includes services and is not pure software ARR. https://techcrunch.com/2026/09/22/snorkel-ai-triples-valuation-to-3-5b-as-demand-for-ai-training-data-booms and https://sacra.com/chat/h/be853388-9e06-49d2-892e-900152c654f0/
- FACT: Braintrust (eval software) Pro plan is $249/month, with usage overages ($3/GB, $1.50 per 1,000 scores). Enterprise is custom. https://braintrust.dev/pricing (the search summary noted conflicting figures for included credits; the base price is consistent).
- FACT (secondary): Mercor reports gross revenue, which includes contractor pay, so it is not comparable to a services firm's net revenue. https://sacra.com/c/mercor/

**Model-market fit**: Mixed. The labs already buy expert judgment by the hour or by the unit, so a priced expert service is a familiar purchase. But the demand evidence is for volume labeling by large vendors. I found no sourced evidence that buyers purchase reliability audits as a standalone line item (UNKNOWN). The Braintrust price shows that the eval tooling layer is cheap ($249/month entry), so a service must be priced against the buyer's alternative, which is an engineer's time, not a software seat.

**Proven analogs**
- Productized expert services: general AI consulting readiness assessments start around $7,000 (masterofcode.com guide, via search; vendor marketing, low reliability). https://masterofcode.com/blog/ai-consulting-cost/amp
- Expert-heavy data services at scale: Snorkel (above), Surge, Mercor.
- UNKNOWN: whether anyone sells psychometric reliability audits to AI teams at a disclosed price. My searches found only papers that report agreement statistics (for example Krippendorff's alpha with bootstrap intervals, https://arxiv.org/html/2510.27106), not a vendor selling this as a service. That is either an open niche or a missing market. The evidence cannot tell which.

**Revenue model alternatives considered**

| Alternative | Pros | Cons | Why / Why Not |
|-------------|------|------|---------------|
| Fixed-fee audit, then project, then retainer (proposed) | Low buyer risk, quick cash, natural upsell path | Labor-bound, project revenue, lumpy | Recommended as the start |
| Per graded set / per unit | Matches how labs buy from Scale and Surge | Competes head-on with vendors that have scale and expert networks. Price falls to the unit rate | Use only inside an engagement, never as the headline offer |
| Software (grader-as-a-service or calibration tool) | Higher margin, compounds | Competes with Braintrust and similar at $249/month entry. Two part-time founders, no distribution | Not at this stage. Revisit only if repeat patterns appear |
| Outcome-based (fee tied to a measured reliability or agreement lift) | Strong offer, supports "measured outcomes" goal | Hard to measure, client controls the inputs, delays cash | Use as a guarantee or a small bonus, not the base fee |
| Reseller/subcontractor to large data vendors | Demand already exists, vendors need QA | Vendor owns the client, margin is squeezed, concentration risk | Possible side channel, not the core |

**Recommendation**: Start with the fixed-fee audit and a defined deliverable. Add the calibrated-grader project and the retainer only after two or more audits convert. Do not build software yet. Stay out of per-unit labeling competition.

---

## PRICING ARCHITECTURE

**Current/proposed pricing**: None set. Everything below is an ASSUMPTION to be tested in sales conversations.

| Offer | Assumed price | Scope assumption | Basis |
|-------|---------------|------------------|-------|
| Reliability audit | $8k-$15k, fixed | 1-2 weeks, one dataset or eval, agreement stats, rater drift, rubric ambiguity findings, written report | Above the $7k readiness-assessment anchor, below the $1-2k/day senior-consultant rate times ten days. Anchors from https://www.lilachbullock.com/ai-consultant-cost-what-you-get/ (US ~$800-$2,000/day, low-reliability source) |
| Calibrated grader + reliability report | $20k-$45k, fixed or milestone | 4-8 weeks, grader built and validated against client labels, report | Assumption only. No sourced benchmark |
| Continuous run + spot checks | $3k-$8k/month | Monthly regrading, drift monitoring, expert spot checks | Assumption. The human spot-check cost must be passed through (see Margin) |

**Competitor pricing range (sourced)**: eval software from $249/month (Braintrust Pro) to custom enterprise; expert labor at $85-$150/hr (Mercor, Scale); general AI consulting $150-$500/hr (dev.to guide, low reliability: https://dev.to/krunal_groovy/ai-consulting-rates-in-2026-what-you-actually-pay-22-600hr-4mkn). Upwork LLM-evaluation freelancers show rates as low as $12/hr (https://www.upwork.com/hire/ai-evaluation-engineers/), which shows the floor if buyers view this as commodity eval work.

**Value metric**: Per engagement, with a possible later per-graded-set metric. The strongest value argument is cost of a bad label: a reward model trained on unreliable labels wastes compute. I found no sourced figure for that cost (UNKNOWN), so the pitch needs a client-specific number from the first conversation.

**Pricing analysis**
- Price vs. value: cannot be judged without buyer conversations. The risk is underpricing, which is the typical founder error, driven here by the "practice reps" framing in the brief. Practice reps at low prices teach nothing about willingness to pay.
- Tier structure: a clear ladder (audit, build, run). Missing: a very cheap entry (for example a one-page reliability read of a sample) as a lead-in.
- Expansion revenue: built into the ladder. Weak at the retainer step, where the in-house team can take over.
- Annual billing: possible for the retainer only. Not relevant to project fees.

**Pricing recommendation**: Quote the audit at the top of the assumed range for the first two buyers, with a no-discount rule. If three buyers in a row accept without negotiation, the price is too low. Charge 50% on signature to protect cash.

---

## UNIT ECONOMICS

All values below are ASSUMPTIONS unless marked. No real data exists.

| Metric | Value | Benchmark | Assessment |
|--------|-------|-----------|------------|
| ARPU (per client, 12 months, blended) | ~$25k-$60k (assumed: one audit, one project, a few retainer months) | n/a | UNKNOWN |
| Gross margin (audit) | ~85-95% (founder time not counted) | > 40% services | Passes, but "fake" until founder hours are priced |
| Gross margin (with founder time at $100/hr) | 50-70% (assumed 60-100 hrs per audit) | > 40% | Passes |
| Gross margin (continuous run with paid expert spot checks) | ~40-60% (assumed) | > 40% | Marginal. Raters cost $85-$150/hr per sources above |
| CAC (cash) | Near zero (warm network, no ads) | n/a | Cash CAC is low. Founder time CAC is not |
| CAC (founder time) | UNKNOWN. Neither founder sells | n/a | Largest unknown |
| LTV | UNKNOWN. Depends on repeat purchase and retainer retention | LTV > 3x CAC | UNKNOWN |
| Payback | Immediate on cash basis with 50% upfront (ASSUMPTION) | < 6 months | Pass on cash, fail on time unless sales cycle is short |
| Monthly churn | n/a for projects. Retainer churn unknown | < 3% SMB | UNKNOWN |
| NRR | UNKNOWN | > 100% | UNKNOWN |

**Founder capacity check (ASSUMPTION)**: Two founders at 20-30 hrs/week is roughly 170-260 hours/month combined (my arithmetic, 4.3 weeks). If 40% goes to selling, scoping and admin, 100-155 hours remain for delivery. At 60-100 hours per audit, that is about one or two audits a month at the ceiling, before any grader build or retainer. The 3-5 client goal fits this capacity, but a second client of $45k scope would not fit alongside the others without schedule slip.

**Revenue math against the goal (ASSUMPTION)**: Three clients, each one audit ($8-15k) plus half converting to a project ($20-45k) gives roughly $40k-$110k over 12 months before costs. At the low end, split two ways, that is below a market salary for either founder. The goal "3-5 paying clients with measured outcomes" is a validation goal, not an income goal. The model cannot yet sustain two salaries.

**Data quality**: Founder guesses. Nothing here has been priced with a buyer.

**Unit economics verdict**: UNKNOWN. The structure (no software cost, per-project fees) should be profitable per client, but CAC time and sales ability, the two inputs that decide it, are unmeasured.

---

## OFFER DESIGN

**Current offer assessment**
- Core deliverable: a reliability report on an existing expert-labeled dataset or eval, then a calibrated grader. Concrete and artifact-based, so it passes the "what does the user walk away with" test.
- Risk reversal: none defined.
- Differentiation: the method (inter-rater agreement, drift, rubric ambiguity, generalizability theory) plus RL and reward-model expertise. The brief itself rates defensibility as weak: labs can hire psychometricians or build in-house.
- Perceived value vs. price: untested.

**Offer gaps**
- No stated buyer outcome tied to money, such as "cut grader disagreement by X" or "avoid retraining on bad labels." Without it, the audit is a report that sits on a shelf.
- No guarantee. A fixed-scope audit with a "findings or the second week is free" or a partial-refund guarantee would reduce risk for a buyer who has never heard of the team.
- No proof asset. A free public reliability analysis of an open preference or eval dataset would serve as both a lead magnet and a sample deliverable (ASSUMPTION that suitable open data exists).
- No data-rights position. Many AI vendor contracts address training and data-use rights as the most consequential clause (https://natlawreview.com/article/what-makes-ai-vendor-deals-different-and-why-your-standard-saas-playbook-wont-cut). Buyers' data is sensitive, so a clear "we do not retain or train on your data" term belongs in the offer.

**Offer improvement recommendations**
1. Package the audit as a named, fixed deliverable with a sample report, a stated turnaround, and a stated number of agreement metrics, so the buyer can compare it to a day of engineer time.
2. Publish one free reliability teardown of a public dataset or benchmark to create proof and inbound.
3. Define one measurable promise per engagement, for example reported agreement before and after, with confidence intervals. This also produces the "measured outcomes" the founders need for the 12-month goal.

---

## REVENUE QUALITY

- Recurring vs. one-time: mostly one-time projects. Recurring only if the retainer step sells (UNKNOWN take rate).
- Customer concentration: HIGH by design (3-5 clients). Each client is 20-33% of revenue at the goal.
- Retention: UNKNOWN. A technique that is handed over to an in-house team ends the relationship.
- Platform dependency: none direct. Indirect: the buyers depend on a small set of labs and vendors, and the market is volatile. FACT (secondary): Meta's 49% Scale stake in 2025 triggered customer departures from Scale, with Google, Microsoft and others reportedly shifting work, and rivals such as Surge, Mercor, Handshake and Labelbox reporting gains. https://techcrunch.com/2025/08/29/cracks-are-forming-in-metas-partnership-with-scale-ai and https://sacra.com/chat/h/b4753c31-41b9-4488-ba03-22fd2db15ac7/ Vendor churn shows that buying patterns in this market shift fast, which helps a new entrant and also means budget owners change vendors easily.
- Expansion revenue: potential (audit to grader to retainer).
- Cyclicality: UNKNOWN. Mercor reportedly reached about $2B gross run rate by October 2026 as labs bought expert data (https://dealroom.co/news/137121-mercor-doubles-to-2b-gross-revenue-run-rate-as-ai-labs-buy-expert-data/, headline only, not verified in detail), which suggests strong current demand, but lab spending is tied to funding cycles.

**Revenue quality verdict**: FRAGILE. Project-based, concentrated, and exposed to lab budget cycles. The mitigation is a retainer tail and a rule that no client exceeds 40% of trailing revenue once there are four or more.

---

## MARGIN STRUCTURE

| Layer | Current/Projected | Target | Gap |
|-------|-------------------|--------|-----|
| Gross margin | 85-95% on audits excluding founder time. About 40-60% on retainers with paid raters (ASSUMPTION) | > 40% services | OK, but see below |
| Operating margin | High on paper. Cash costs are low | > 20% | Not meaningful without salaries |
| Net margin | Not meaningful | > 15% | n/a |
| Owner margin (after market-rate salary) | Likely negative in year 1 at 3-5 clients (see revenue math) | Positive | Gap |

**Biggest cost centers**
- Founder time (the real cost, unpaid in the brief's framing).
- Expert raters for spot checks: FACT (secondary) $85-$150/hr at market vendors. This cost can be passed through or capped by using client raters.
- Judge/grader inference: small relative to labor. FACT (secondary) frontier model API prices range from about $2/$12 to $10/$50 per million input/output tokens, and batch discounts of 50% exist. The sources disagree on model names, so check provider pages. https://www.g2.com/articles/ai-api-pricing and https://hackceleration.com/labs/pricing-index/llm-api-pricing
- Cash budget ceiling: under $10k for 12 months, which covers tooling, legal review (the non-compete and Dayforce agreement are both unresolved), insurance, and API credits. A legal review alone could consume a large part of it (cost UNKNOWN).

**Margin scalability**: Flat. Margin does not improve with scale unless the method is turned into software or a reusable grader library.
**Cost risks**: Rater rates rising, and an API price change. Both are low impact on audits, higher on the retainer.

---

## CASH FLOW DYNAMICS

**Cash flow pattern**: NEUTRAL, with a possible CASH-HUNGRY lean if buyers are lab or enterprise procurement.

- When customers pay: assumed 50% on signature and 50% on delivery. Payment terms for the labs are UNKNOWN. I found no source on lab payment terms for small vendors. General guidance says enterprise AI procurement involves security, privacy, legal and AI reviews that can take months, while startup vendors may need little more than a card (https://tonyx1998.github.io/modern-ai-engineer-guide/docs/enterprise/enterprise-procurement, general guide, low reliability for labs specifically).
- Upfront investment before first revenue: near zero in cash. Costs are legal review, a business entity, insurance, and time.
- Sales cycle: UNKNOWN. A reasonable range is weeks for a startup with an eval owner and months for a large lab. Treat 2-4 months as a planning assumption (ASSUMPTION).
- Minimum cash reserve: with cash costs of well under $1k/month beyond the one-off legal spend, 3 months of zero revenue is survivable in cash. The real constraint is founder income, which the brief excludes.

**Self-funding capacity**: The business can self-fund its small cash costs from the first project. It cannot yet fund two salaries (see revenue math). Growth is limited by founder hours, not by cash.

---

## SCALABILITY & LEVERAGE

- Primary leverage type: people and method leverage (linear). Code leverage is possible but not yet built.
- Marginal cost per customer: moderate (founder hours, plus raters on retainers).
- Revenue per employee potential: moderate. Specialist rates support high revenue per hour, but hours are capped.
- Automation opportunity: audit pipeline (agreement stats, drift detection, rubric ambiguity flags) can be scripted. Katya's RL work and Justin's eval harness experience point to this. The first scripts make each audit cheaper, and a reusable library creates a thin asset.
- Founder time ceiling: about 2 audits/month, or one grader build in progress alongside one audit (ASSUMPTION, from the capacity check). Neither founder sells, so selling steals from delivery.
- Expansion path: audit to grader to retainer to additional datasets within the same lab.

**Scalability verdict**: LINEAR. It becomes MODERATE only if the tooling is productized.

---

## BUSINESS MODEL RISKS

| # | Risk | Severity | Likelihood | Mitigation |
|---|------|----------|------------|------------|
| 1 | Buyers decide the method is not worth a purchase: they hire a psychometrician, use open methods, or run the stats themselves. The brief rates defensibility as weak | Critical | High | Sell outcomes and speed, not method. Publish proof. Build a grader library over time. Test with 10 buyer conversations before building |
| 2 | Large vendors (Scale, Surge, Mercor, Snorkel and others) bundle label QA into their services at no extra charge. Snorkel's pivot to a data service shows vendors expanding into services (FACT, secondary) | High | Medium | Position as independent and vendor-neutral, since it audits labels from any vendor. Consider vendors as channel partners |
| 3 | Client concentration: 3-5 clients means one loss is 20-33% of revenue | High | High | Retainer tail, a 40% cap once enough clients exist, a second buyer segment (AI product companies, not only labs) |
| 4 | Sales: neither founder sells and ownership is undecided. Slow or no conversion | High | High | Name a sales owner now. Use Katya's lab network and Justin's client-facing background. Set a 30-day target of 10 calls |
| 5 | Contract terms: lab buyers may demand data-use rights, IP assignment, or exclusivity that block reuse of the method or grader | Medium | Medium | Keep method and tooling IP with the founders. Use a clear data-handling term |
| 6 | Legal: Katya's non-compete (scope unreviewed) and Justin's Dayforce agreement under review. This idea avoids HR work, but the exact overlap is UNKNOWN | High | Unknown | Get the legal review done before the first invoice. Budget for it inside the $10k cap |
| 7 | Demand cycle: AI lab spending is concentrated and could fall. Mercor's growth shows strong current demand, but its revenue is gross of contractor pay and may overstate buyer budgets for QA services | Medium | Medium | Diversify to AI product companies. Keep fixed costs near zero |

**Single point of failure**: Willingness to pay for a reliability audit as a separate purchase, which is unproven. If buyers see it as a free part of a vendor's service or an in-house task, the revenue stops.
**What kills this business model**: Buyers treating label reliability as a feature of their data vendor or an internal analyst's job, so no one pays $8k+ for an outside audit.

---

## BOTTOM LINE

**Business model verdict**: VIABLE BUT NEEDS TUNING

This is a low-cost, productized expert service that can reach cash positive on the first project, because it needs almost no upfront capital and the plausible prices sit well above the cost of the founders' tools. The structural weak points are not margins but demand proof, sales ownership, concentration, and linear scaling. The fastest fix is to test price and demand with real buyers before building anything, and to start with the audit only.

**The honest answer to "can this business sustain itself from revenue alone?":** Probably not for two salaries in year 1 at 3-5 clients and part-time hours, but it can cover its own small cash costs and prove whether buyers pay, which is the actual goal.

**Top 3 actions for the next 7 days:**
1. Name the sales owner and book 5-10 buyer conversations through Katya's lab network and Justin's contacts. In each, ask what they pay now for label QA and who owns it. Record the price they say, not a hypothetical.
2. Draft a one-page audit offer with a fixed scope, a stated price at the top of the assumed range, 50% upfront, and a data-handling term. Show it to the first three buyers.
3. Book the legal review for the non-compete and the Dayforce agreement, and get a written answer on whether this offer is clear of both, before any invoice is sent.

---

## DIGEST (for orchestrator consumption)

**Business model verdict:** VIABLE BUT NEEDS TUNING
**Validation gates passed:** 4/5 — failing: Gate 5 (3-5 clients means each is 20-33% of revenue; buyers concentrated in a few labs and AI companies). Gates 2-4 pass only on unvalidated assumptions (founder-hour estimates, prices not tested, cash CAC with no sales history).
**Dimension ratings:** Revenue model VIABLE; Pricing ADEQUATE (untested, all prices are assumptions); Unit economics UNKNOWN; Offer ADEQUATE; Revenue quality FRAGILE; Margin HEALTHY on paper; Cash flow NEUTRAL; Scalability LINEAR; Risks SIGNIFICANT.
**Key findings:**
1. The model is a productized service ladder: audit ($8-15k assumed), calibrated grader ($20-45k assumed), retainer ($3-8k/month assumed). No price is validated. Reference points: eval software starts at $249/month (Braintrust Pro, FACT), expert labor runs $85-$150/hr (Mercor, Scale, secondary FACT), general AI consulting $150-$500/hr (low reliability).
2. At 100-155 delivery hours per month across both founders (my estimate), capacity allows roughly 1-2 audits per month. Three clients yield an assumed $40k-$110k in 12 months, which does not cover two market salaries. It fits the stated goal of validation, not income.
3. The single point of failure is willingness to pay for a standalone audit. I found no sourced evidence of anyone selling psychometric reliability audits to AI teams, and big vendors (Snorkel's pivot to a data service, Surge, Mercor) could bundle QA. The method is the only claimed defense, and the brief rates it weak.
**Beachhead drift:** ALIGNED on AI labs and AI product companies as the stated buyers, but unverified. The evidence shows demand for expert data volume at large vendors, not for a reliability audit as a separate purchase. AI product companies may be the easier first buyer than labs, whose procurement is slower (UNKNOWN).
**The honest answer:** It can cover its own cash costs from the first project but cannot yet pay two salaries, and the whole model depends on an unproven willingness to pay for a standalone audit that the founders must go and test, with a named sales owner.
