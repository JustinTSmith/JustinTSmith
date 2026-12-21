# AI-native constructed-response scoring for credentialing bodies: Financial Projections

Research date: 2026-12-21
Stage: Idea (no product, no buyers, no price tested)
Geography: North America (US and Canada). All figures USD.
Inputs: `00-brief.md` only. No prior dimension reports were available, so market size, competitor and WTP evidence below are my own light research and are LOW CONFIDENCE.

Tags used throughout: **FACT** (sourced, URL given), **ASSUMPTION** (my modelling choice, challengeable), **UNKNOWN** (no evidence found; not guessed).

Research limits: aclanthology.org and questionmark.com were blocked in this session. The 2026 Measurement Incorporated cost paper is therefore cited from a search summary, not read in full. No vendor (ETS, Pearson, Cambium, Vantage) publishes per-response prices, and I found no published credentialing-body candidate volumes or oral-exam examiner costs.

---

## FINANCIAL VIABILITY SCORE

**Overall verdict: RED FLAG** (3/6 gates). Worst case is capped at about $10K cash, so it is a cheap test, but as a livelihood the numbers do not work in 24 months under base assumptions.

| Dimension | Rating | Evidence Summary |
|-----------|--------|-----------------|
| Revenue Model Clarity | SKETCHED | Brief says "per scored response" with no price points. A per-response-only price collapses to cents (see Pricing Power). I propose a hybrid below; it is untested. |
| Unit Economics & Margins | THIN | Cash gross margin about 65% at base, but 41% once founder time is costed. About 41% at the conservative price. The cost driver is the psychometrician, not the LLM. |
| Cash-Flow Profile | NEUTRAL | Pilot fee and annual prepay are plausible, but billing terms for credentialing bodies are UNKNOWN. |
| Break-Even Path | SLOW | Business-only: 2 clients. Minimum-salary: about 10 clients. Market-rate: about 32 clients, which exceeds the estimated serviceable universe. |
| Revenue Stairs | SOME STAIRS | $0 to $1K MRR path is specific but rests on a channel and a sales owner the founders do not yet have. |
| Cost Structure | MODERATE | About $800/mo fixed in year 1, which consumes the entire $10K budget in 12 months. |
| Pricing Power | LOW | Zero-shot LLM scoring is cheap, and replaced human second-rating cost may be below our price. Lock-in is claimed but unproven. |
| Stress Resilience | FRAGILE | Revenue is 1 to 3 clients, so one loss is 33 to 100% of revenue. A 50% price cut makes the business loss-making. |
| Founder Sustainability | UNKNOWN | No personal financial data in the brief. Cannot be rated. |

---

## VALIDATION GATES

| # | Gate | Result |
|---|------|--------|
| 1 | Revenue model defined with specific price points | FAIL. The brief has no numbers. The prices below are my proposal and untested. |
| 2 | Gross margin exceeds 60% | PASS, marginally (about 65% cash margin at base). Fails at the conservative price and on a founder-time-loaded basis. |
| 3 | Monthly fixed costs known and documented | PASS (estimated; E&O sourced, rest ASSUMPTION) |
| 4 | Break-even point is calculable | PASS |
| 5 | Founder can sustain 9+ months without business income | FAIL (UNKNOWN, counted as fail until confirmed) |
| 6 | Path from $0 to $1K MRR is concrete and specific | FAIL. A plan is drafted below, but there are no named buyers, no channel the founders own, and sales ownership is undecided. |

**Gates passed: 3/6.** Under 4/6 is a RED FLAG. Gates 1, 5 and 6 are cheap to close in 30 days (see Bottom Line).

---

## REVENUE MODEL ASSESSMENT

**Pricing model (proposed, ASSUMPTION): hybrid.** A flat annual fee covers the psychometrician sign-off and the evidence pack. Per-response usage is bundled up to a volume cap, and overage is charged above it. Per-response-only pricing is rejected for the reasons below.

| Tier | Price | What's Included | Target Segment |
|------|-------|----------------|----------------|
| Shadow study (paid pilot) | $5,000 one-time | Retrospective AI scoring of the client's de-identified historical double-scored responses, agreement/drift/subgroup evidence pack, psychometrician sign-off, 4 to 6 weeks | Mid-size certification/licensing bodies with constructed-response items and historical rater data |
| Second-rater subscription | $15,000/yr base case (conservative $8K, optimistic $30K) | AI as second rater, up to about 10,000 responses/yr, 2 scoring cycles with sign-off and evidence pack, adjudication queue | Same |
| Overage / recordings | About $1.50 per extra written response; about $6 per recorded oral/practical (ASSUMPTION) | Per-response usage above cap; transcription and rubric scoring of recordings | Oral/practical programs |

**Competitor and anchor pricing (all pricing here is thin; vendors do not publish):**

| Anchor | Pricing Model | Price | Source |
|-----------|--------------|-------|--------|
| Large-state machine scoring (2014) | Per student | $0.41 to $0.86 machine vs $1.51 to $2.08 human, large K-12 volumes. FACT but 12 years old and K-12. | [Getting Smart / ASAP pricing study](https://www.gettingsmart.com/2014/02/12/asap-price-study-machine-scoring-student-essays/), [EdWeek](https://www.edweek.org/policy-politics/assessment-costs/2014/02) |
| Human scoring contract (2026 paper, Measurement Incorporated author) | Per response | $3.00 per response for two independent ratings plus adjudication. About $0.075 to $0.11 per essay machine inference plus first-pass review. Illustrative, not market prices; read from a search summary only. | [arXiv 2610.19287](https://arxiv.org/pdf/2610.19287) |
| Learnosity AI-assisted scoring | Vendor "as little as" | "As little as 1c per essay"; real pricing by custom quote. Platform listings show about $50K/yr for the whole platform (may be outdated). | [Learnosity](https://learnosity.com/products/ai-assisted-scoring-and-feedback), [GetApp](https://www.getapp.com/all-software/a/learnosity/) |
| Bar exam graders | Per essay / per grader | California page cites $4 per essay (structure unclear); Pennsylvania about $4,500 per grader for the July exam. FACT but legal-profession specific. | [CalBar graders](https://www.calbar.ca.gov/admissions/examinations/california-bar-examination/graders), [PA Board ad](https://wwwsecure.pacourts.us/Storage/media/pdfs/20221129/190751-gradercourtad2023.pdf) |
| ETS, Pearson, Cambium, Vantage | Quoted per contract | UNKNOWN. No public price sheets found. | n/a |

**Revenue model verdict: SKETCHED.** It is testable: send the shadow-study offer to 20 buyers and see who pays $5K. Prices above are hypotheses to be tested, not benchmarked facts.

**Value-capture ceiling (critical, ASSUMPTION-based).** If a second human rating costs about $1.00 to $1.50 per written response (derived from the $3.00 two-rating-plus-adjudication figure; ASSUMPTION), a client with 10,000 double-scored responses spends only $10K to $15K/yr on second raters. Our $15K base price would equal or exceed the cost it replaces. The case therefore needs one of these:
- higher volume (20,000+ responses);
- expensive subject-matter-expert or oral/practical raters (cost per response UNKNOWN; I assumed $3 or more);
- a non-cost value case: speed, rater-recruitment burden, evidence for accreditation.

Which of the three holds is UNKNOWN until buyer calls.

**Expansion revenue paths:** more programs per client; first-rater-with-sampling tier (per the brief's autonomy ladder, with higher volume); recordings (higher per-unit price); the evidence pack as a standalone annual deliverable. Whether buyers will pay for them is UNKNOWN.

---

## UNIT ECONOMICS

Per-customer, base case (ARPA $15,000/yr, 10,000 responses/yr, 2 scoring cycles). All COGS inputs are ASSUMPTION unless tagged.

| Metric | Estimate | Benchmark | Verdict |
|--------|---------|-----------|---------|
| ARPU (monthly) | $1,250 | Unknown for category | Hypothesis |
| COGS per customer (cash) | $442/mo | n/a | See breakdown |
| Gross margin (cash COGS only) | 65% | > 60% minimum | Marginal pass |
| Gross margin (incl. 6 founder hrs/mo at $50/hr) | 41% | > 60% minimum | Red flag |
| Estimated CAC (cash only) | about $1,500 | n/a | One conference and travel share; ASSUMPTION |
| Estimated CAC (loaded: 100 founder sales hours at $50/hr plus cash) | about $6,500 | n/a | ASSUMPTION |
| LTV (12-month, cash contribution $808/mo) | about $9,700 | n/a | Contribution, not revenue |
| LTV:CAC (12-month) | 6.5:1 cash CAC; 1.5:1 loaded CAC | 3:1 minimum | Cash healthy; loaded red flag |
| Payback | about 2 months cash; about 8 months loaded | < 6 months | Cash healthy; loaded warning |

Using 3-year expected LTV (80% renewal gives 2.44 effective years, about $23.7K), loaded LTV:CAC is about 3.6:1.

**COGS breakdown (base, per client per month):**

| Cost Component | $/Customer/Month | % of ARPU | Notes |
|---------------|-----------------|-----------|-------|
| Hosting/infrastructure | about $20 (inside the $40 misc line) | 2% | ASSUMPTION; scoring runs on APIs |
| API costs (LLM) | $83 | 7% | $0.10/response x 10,000 /12. See LLM math below. |
| Third-party tools | about $20 (inside misc) | 2% | ASSUMPTION |
| Payment processing | $19 | 1.5% | ASSUMPTION; ACH/cheque likely cheaper than card |
| Psychometrician sign-off + evidence pack | $300 | 24% | 2 cycles x 12 hrs x $150/hr = $3,600/yr. Rate and hours ASSUMPTION. I found no published rates; firms quote per project. See [HumRRO](https://www.humrro.org/article/credentialing-services/), [assess.com](https://assess.com/psychometric-consulting). |
| Support (founder time) | $300 if costed (not in cash COGS) | 24% | ASSUMPTION: 6 hrs at $50/hr |
| **Total COGS (cash)** | **$442** | **35%** | |

**LLM cost math (FACT prices, ASSUMPTION usage).** Claude Sonnet 5.5 is $2/MTok input and $10/MTok output; cache reads are $0.10/MTok; Batch API is 50% off ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing.md)). A 6,000-token rubric and exemplar prompt (mostly cached) plus 800 reasoning/output tokens costs about $0.01 per call. Three sampled calls plus a 30% tokenizer inflation (Anthropic states newer tokenizers produce about 30% more tokens) gives about $0.05. I budget $0.10 per written response for a second model or review pass. This matches the 2026 paper's illustrative $0.075 to $0.11 per essay. Recorded oral/practical responses, including transcription and longer context, I assume cost about $0.50 (speech-to-text price not researched; ASSUMPTION).

**Conservative case:** ARPA $8,000 gives 41% cash margin (variable cost $392/mo against $667 MRR), which is UNSUSTAINABLE. The price floor for a 60% cash margin is about $12,000/yr at 5,000 responses unless sign-off hours are cut.

**Optimistic case:** ARPA $30,000 and 20,000 responses give 78% cash margin and 66% loaded.

**Unit economics verdict: THIN.** The 60% cash margin only holds at base price or above. Costs are dominated by a human psychometrician, so AI cost spikes barely matter. Margins improve only if sign-off hours per client fall (pooling across clients, templated evidence packs).

---

## CASH-FLOW PROFILE

**Billing strategy (ASSUMPTION):**
- Primary billing cycle: pilot fee at kickoff; production annual, invoiced upfront (fallback: semi-annual).
- Annual discount offered: not modelled.
- Payment collection: invoice; credit-card use is unlikely at this contract size.
- Cash-flow timing: cash before delivery if prepay is accepted. Buyer payment terms and fiscal-year budget cycles are UNKNOWN. I would assume net 30 to 60 days.

**Analysis:** costs are small and front-loaded (insurance, legal, tools) while first revenue arrives about month 5 to 9 in the base case. Working capital need is the $2,400 to $3,200 trough in base, and about $14K in the conservative case, which exceeds the $10K budget by about month 20. Annual prepay builds large deferred-delivery obligations. In the model, cumulative cash flatters because it includes prepaid annual fees, so read MRR and accrual net, not cumulative cash. The psychometrician is paid per cycle, so cash costs arrive after, not before, billing.

**Sensitivity:** if clients pay quarterly rather than annually upfront, the base trough deepens by roughly the first-year prepay (up to $11K). That would use the whole cash budget. Treat annual prepay as a negotiation goal, not a given.

**Cash-flow verdict: NEUTRAL.**

---

## BREAK-EVEN ANALYSIS

**Monthly fixed costs (year 1; $9,600/yr, nearly the whole $10K budget):**

| Category | Monthly Cost | Basis |
|----------|-------------|-------|
| Hosting & infrastructure | $50 | ASSUMPTION |
| SaaS tools & subscriptions | $100 | ASSUMPTION |
| LLM dev/eval and sample-pack spend | $125 | ASSUMPTION (about $1,500/yr) |
| Marketing / CAC budget (one conference, outreach tools) | $125 | ASSUMPTION (about $1,500/yr) |
| Domain, email, misc. | $25 | ASSUMPTION |
| Accounting | $50 | ASSUMPTION |
| Legal / contracts / entity / non-compete review | $208 | ASSUMPTION (about $2,500/yr) |
| Insurance (tech E&O) | $167 | $2,000/yr. Sources: median pre-seed about $2,000, early-stage range $2,300 to $9,000, developer average $1,330/yr; vendor/broker data, rough. [NerdWallet](https://www.nerdwallet.com/business/insurance/learn/business-insurance-for-startups), [Founder Shield](https://foundershield.com/business-insurance/ai), [Insureon](https://www.insureon.com/technology-business-insurance/software-developers/cost) |
| **Total fixed (year 1)** | **$800** | Year 2: $1,100 (ASSUMPTION; higher limits, bookkeeping, second conference) |

**Not in the budget: SOC 2.** The audit alone runs about $12K to $100K+; a small-startup all-in first year is quoted at about $15K to $25K. These are vendor blogs, so rough. [Drata](https://drata.com/grc-central/soc-2/how-much-does-a-soc-2-audit-cost), [Scytale](https://scytale.ai/center/soc-2/how-much-does-soc-2-compliance-cost/). Whether target buyers require it is UNKNOWN. If they do, it consumes 150% or more of the cash budget and blocks sales. Check this in the first discovery calls.

**Three-tier break-even** (base: contribution per client $808/mo; year-2 fixed $1,100/mo):

| Tier | Monthly Target | Customers Needed | Timeline Estimate |
|------|---------------|-----------------|-------------------|
| **Business-only** | $1,100 | 2 (1 covers year-1 fixed $800; the model turns accrual-positive at month 8) | Month 8 base; never in conservative |
| **Minimum-salary** | $1,100 + $7,000 | about 10 | Not reached in 24 months (base); month 22 (optimistic) |
| **Market-rate** | $1,100 + $25,000 | about 32 | Not reached in 24 months in any scenario |

Salary inputs are ASSUMPTIONS and low confidence: $3,500/mo per founder for minimum ($7,000 total) and $150K/yr per founder for market-rate ($25,000/mo total). Founders work part-time (20 to 30 hrs/wk), so pro-rata tiers would be about half; the direction does not change.

Optimistic ($30K ARPA): business-only 1, minimum-salary about 5, market-rate about 14 clients.

**Universe check.** NCCA has accredited more than 315 programs from more than 130 organizations ([ICE brochure, about 2016](https://www.credentialingexcellence.org/portals/0/docs/accreditation/ICE%20Accreditation%20Brochure.pdf); older than 12 months, flagged). If about 20% use constructed-response formats and are mid-size (ASSUMPTION), the NCCA-linked serviceable set is about 26 organizations. Count of ISO/IEC 17024-accredited bodies, state/provincial licensing boards and Canadian regulators is UNKNOWN. At base pricing, 32 clients exceeds the NCCA-derived set, so market-rate pay is effectively out of reach for this niche alone. The revenue ceiling at base pricing is about $390K/yr from 26 clients; a realistic 10% share (about 3 clients) is about $45K/yr.

**Sensitivity (base):**
- ARPA 20% lower ($12K): contribution $562/mo, business-only break-even 2 clients, minimum-salary about 14.
- ARPA 20% higher ($18K): contribution $1,054/mo, business-only about 1, minimum-salary about 8.
- Renewal drops from 80% to 60% (churn doubles): month-24 MRR $2,750 vs $3,250, accrual net $677/mo vs $1,001.

**Break-even verdict: SLOW.** On the rubric's customer-count scale this reads FAST/REASONABLE, but those thresholds assume SaaS ARPU. Here the constraint is the small universe and a long sales cycle, so I downgrade.

---

## REVENUE STAIRS

Timelines are base case; ASSUMPTION throughout, LOW CONFIDENCE.

| Stage | MRR Range | Key Challenge | Trigger to Next | Timeline |
|-------|-----------|--------------|-----------------|----------|
| Step 0 to 1 | $0 to $1K | Finding any buyer with constructed responses, historical double-rating data, and willingness to pay | First paid shadow study ($5K) | Pilot month 5; first $1.25K MRR month 8 |
| Step 1 to 2 | $1K to $5K | Converting pilots; repeatable channel; sales owner undecided | 3 to 4 production clients | $2.5K MRR by month 10 to 12; $5K not reached by month 24 in base (month 7 optimistic) |
| Step 2 to 3 | $5K to $10K | About 4 to 8 clients, near the cap of the universe; psychometrician capacity | Evidence-pack template reduces sign-off hours; second program per client | Month 15 for $10K optimistic only |
| Step 3 to 4 | $10K to $25K | Universe ceiling (about 26 NCCA-linked orgs); needs adjacent buyers (licensing boards, Canadian regulators, medical/education programs) | Expansion into new buyer types | Beyond 24 months |
| Step 4 to 5 | $25K to $100K | Not credible for this niche without a different product | n/a | Not modelled |

**The $0 to $1K MRR plan (proposal):**
1. Weeks 1 to 4: build a sample evidence pack (agreement statistics, drift, subgroup fairness) on a public scoring dataset with a public rubric. This is the demo artifact. Cost: under $100 API.
2. Weeks 2 to 12: build a list of about 60 mid-size bodies from public sources (NCCA directory, ISO 17024 lists, Canadian regulators; the 20 or so RFPs posted on [credentialingexcellence.org](https://www.credentialingexcellence.org/Portals/0/CLEAR_RFP%20for%20Assessment%20Services%20%282025_09%29_1.pdf) show who buys psychometric and testing services). Katya's AI-researcher network and Justin's client-facing background are not buyer channels here. The founders' HR/people network is mostly off-limits, so I assume no warm intros (UNKNOWN). Use direct outreach and conference or webinar presence (ICE, CLEAR, ATP).
3. Target: 15 conversations, 4 qualified (constructed-response, data available), 2 paid shadow studies at $5K by month 7 (ASSUMPTION funnel: 60 reached, 25% reply, 27% qualified, 50% buy pilot, 60% convert).
4. Convert the first pilot to a $15K/yr annual contract (about $1.25K MRR). Sales-cycle evidence is thin: one credentialing consulting RFP went from release to project start in about 2 months, and an Oregon health-credentialing software procurement took about 7 months from announcement to vendor selection ([LRP RFP](https://www.credentialingexcellence.org/Portals/0/LRP%20Consulting%20Services%20RFP%202021_final.pdf), [Oregon](https://www.oregon.gov/oha/HPA/OHIT-OCCP/Pages/Implementation.aspx)). I assume 3 to 6 months from first contact to signed pilot.
5. Sales ownership must be decided before step 2. Neither founder currently sells.

**Brief's goal check:** 3 to 5 paying clients in 12 months is met in the base case only if pilots count: by month 12, 3 pilots signed and 2 production clients (5 paying). The conservative case reaches 1 pilot and 1 production client (2). Treat 3 to 5 production clients in 12 months as unlikely.

**Revenue stairs verdict: SOME STAIRS.** The first stair is specific. The next two depend on a channel and a sales owner that do not exist yet, and the top stairs are blocked by the universe ceiling.

---

## AI-NATIVE COST STACK

**Monthly operating costs (year 1, pre-revenue):**

| Category | Monthly Cost | Fixed/Variable | Notes |
|----------|-------------|---------------|-------|
| Hosting & infrastructure | $50 | Variable | Scales per client |
| AI API costs | $125 dev/eval; $0.10 per response in production | Variable | Sonnet 5.5 pricing above |
| SaaS tools | $100 | Fixed | Docs, CRM, scheduling, e-sign |
| Marketing / CAC | $125 | Variable | One conference or webinar budget |
| Domain, DNS, email | $25 | Fixed | |
| Payment processing | 1.5% of revenue | Variable | ASSUMPTION |
| Accounting / bookkeeping | $50 | Fixed | |
| Legal / compliance | $208 | Fixed/one-time | Includes non-compete and contract template review |
| Insurance | $167 | Fixed | Tech E&O; confirm AI-specific cover |
| Psychometrician (per-cycle, per client) | $300/client/mo | Variable | The largest variable cost |
| **Total monthly burn (pre-revenue)** | **$800** | | |

**Not in this cost stack:** developers (founders plus AI tools), office space, QA team, DevOps team. A SOC 2 program is also not in it (see above).

**Cost trajectory (cash, base ARPA/usage):**
- Pre-revenue: $800/mo.
- At 3 clients: about $2,250/mo (year-2 fixed $1,100 plus about $440 each).
- At 10 clients: about $5,500/mo.
- At 32 clients: about $15,200/mo. The 100/500/1,000-customer rows in the template do not apply to a B2B niche this small.

**Cost structure verdict: LEAN-to-MODERATE; rated MODERATE** ($800/mo fixed, above the $500 "LEAN" line, and the budget leaves no contingency).

---

## PRICING POWER ASSESSMENT

| Source | Present? | Strength | Evidence |
|--------|---------|----------|---------|
| Switching costs | Claimed, unproven | Unknown | Scoring written into a validity argument or accreditation file would force re-validation (per brief). No evidence yet that buyers see it that way. |
| Unique value | Weak | Weak | A frontier model zero-shot may already match raters (founders flagged this). AI scoring is a feature at Learnosity and Questionmark. |
| Brand/trust | No | None | Neither founder is a credentialing practitioner. |
| Integration depth | No | None yet | |
| Vertical specialization | Yes | Moderate | Evidence pack plus psychometrician sign-off is a service, not just a model. |
| Complexity barrier | Partial | Moderate | Buyers need defensible documentation; this makes price comparison harder. |

**Price sensitivity indicators:**
- Do buyers compare prices? Likely yes against the human rater cost and against low-priced AI-scoring features inside platforms. Evidence: Learnosity advertises AI scoring from 1c per essay ([Learnosity](https://learnosity.com/products/ai-assisted-scoring-and-feedback)); 2014 machine scoring ran 20 to 50% of human cost ([ASAP study](https://www.gettingsmart.com/2014/02/12/asap-price-study-machine-scoring-student-essays/)).
- Are competitors competing on price? Yes at the commodity end (K-12 and platform features). In high-stakes credentialing with large vendors, UNKNOWN.
- WTP headroom: UNKNOWN. The cost ceiling is the replaced second-rater cost, which may be below $15K for written formats.
- Can we segment? Yes: oral/practical (higher per-unit value) vs written; high vs low stakes.

**Pricing power verdict: LOW.** It could rise to MODERATE if first renewals show clients cite the scoring in their validity files and refuse to switch. The real price lever is the evidence and sign-off, not per-response scoring, so price those, not responses.

---

## STRESS TEST RESULTS

Base case, 24-month window; accrual net is monthly MRR minus fixed and variable costs at month 24 (base: $1,001/mo).

| Scenario | Revenue Impact | Cash Survival | Recovery Plan |
|----------|---------------|---------------|---------------|
| Churn doubles (renewal 80% to 60%) | Month-24 MRR $2,750 vs $3,250 (-15%) | Survives; net $677/mo | Multi-year terms with price lock; renewal reviews at month 9 |
| Competitor goes free / price cut 50% | MRR -50% ($1,625); net about -$600/mo | Cumulative cash still positive in base only due to prepaid year-1 fees; loss-making thereafter | Drop per-response pricing; sell the evidence pack and sign-off as the product |
| Recession (-30% price/spend) | MRR $2,275; net $40/mo | Survives at breakeven | Cut fixed to survival mode |
| Platform change (LLM provider terms) | +$0 to +$250/mo | Survives | Multi-provider routing |
| AI API costs 3x ($0.30/response) | +$167/mo per 10K-response client; net falls to about $567/mo | Survives | Batch API (50% off), caching |
| CAC +50% / growth 50% slower (approximated as 6-month delay) | Month-12 MRR $0; first revenue later | Cumulative cash trough about -$8,000 (budget $10K): about 2 months to spare | Cut spend; pause conference; prepay-only terms |
| Key client loss (base, 2 of 3 clients) | -33% to -50% | Survives if costs cut | Diversify; do not exceed 40% share |
| Psychometrician rate doubles ($300 to $600/client/mo) | Net $221/mo at month 24 | Survives barely | Hire part-time salaried; template packs |

**Survival mode configuration:**
- Minimum revenue to keep the lights on: about $400/mo (E&O $167, tools $100, accounting/filings $80, misc).
- Costs cut immediately: about $400/mo (marketing, legal retainer, dev/eval spend).
- Truly fixed: about $400/mo.

**Zero-revenue runway** on the $10K budget: about 12 months in year-1 spending mode; about 25 months in survival mode.

**Single event that kills it:** a frontier-model zero-shot scorer, or a platform vendor's built-in AI scoring at cents per response, convinces buyers that scoring is free. The evidence and sign-off then have to carry the whole price, and buyers may not value it at $15K.

**Stress resilience verdict: FRAGILE.** Fixed costs are low, which helps survival, but revenue is concentrated in 1 to 3 clients and price is exposed.

---

## FOUNDER SUSTAINABILITY

**Personal financial assessment: all UNKNOWN. The brief contains no savings, expenses, dependents or alternative-income data.**

| Factor | Status | Notes |
|--------|--------|-------|
| Monthly personal expenses | UNKNOWN | |
| Savings runway | UNKNOWN | |
| Alternative income | UNKNOWN | Each cofounder plans 20 to 30 hrs/wk "within 3-4 months, not full-time", which suggests other income, but this is not confirmed. |
| Dependents | UNKNOWN | |
| Opportunity cost (market salary) | UNKNOWN | $150K/yr each is my ASSUMPTION for break-even only. |
| Health insurance | UNKNOWN | |

**Other founder-related financial risks (from the brief):**
- Katya's non-compete bars HR/HCM work; scope has not been reviewed by a lawyer. Justin's Dayforce agreement is under legal review. HR-certification bodies are a natural-looking buyer set and could fall inside the restriction. Keep them off the target list until cleared, and keep the legal line in the budget.
- Cash budget under $10K total, bootstrapped, no salaries drawn.
- Part-time capacity and no seller: the 100 hours of sales time per won client assumed above is a large share of two part-time schedules (about 40 to 50 hrs/wk combined).

**Founder runway calculation:** cannot be computed. Because each founder is part-time, ability to go 9+ months without business income is probable but unverified, so Gate 5 stays FAIL.

**Founder sustainability verdict: UNKNOWN.** Not rated. Confirm both founders' runway and whether the venture is funded from other income.

---

## PROFIT-FIRST ALLOCATION PLAN

Applying the framework (Sales - Profit = Expenses) to the base case at month 24 ($3,250 MRR, $0 to $5K bracket):

| Category | % of Revenue | Monthly Amount (at $3,250 MRR) |
|----------|-------------|---------------------------|
| Profit (set aside first) | 5% | $163 |
| Owner's pay (framework) | 50% | $1,625 |
| Tax reserve | 15% | $488 |
| Operating expenses (framework) | 30% | $975 |

**Problem:** actual operating cost at this stage is about $2,249/mo (69% of revenue), more than double the 30% allocation. The framework's split is not reachable. Real order: profit 5% ($163) and tax 15% ($488) first, then operating $2,249, leaving owner's pay of about $350/mo for two founders.

**When does the business start paying the founders?** About $350/mo at base month 24; a $7,000/mo minimum salary needs about 10 clients, which is about $12.5K MRR at base pricing and was not reached in 24 months in any scenario but optimistic (month 22).

**When does profit allocation become meaningful?** When contribution after costs exceeds about $1,000/mo, which is about 3 to 4 production clients at base pricing, not before month 12 to 17.

---

## 24-MONTH PROJECTION

**Idea stage: directional, not predictive. Every cell below is assumption-based. Projection confidence: LOW.**

**Assumptions (explicit):**
- Growth is modelled as discrete signed clients, not MoM percentages (a B2B niche with 1 to 7 deals). No scenario needs more than about 10% MoM growth.
- Conservative: pilots signed months 8, 13, 19 at $3K; 1 of 3 converts (month 11) at $8K/yr; 5,000 responses/yr; 70% renewal.
- Base: pilots months 5, 7, 10, 14, 18 at $5K; 3 of 5 convert 3 months later (months 8, 10, 17) at $15K/yr; 10,000 responses/yr; 80% renewal.
- Optimistic: pilots months 3, 4, 6, 9, 12, 15, 19 at $7.5K; 5 of 7 convert (months 6, 7, 9, 15, 22) at $30K/yr; 20,000 responses/yr; 85% renewal.
- Pilot cash cost $2,000 each (psychometrician $1,800 plus API); production variable cost per client per month: $300 psychometrician plus $0.10/response plus $40 misc plus 1.5% processing.
- Fixed costs $800/mo (months 1 to 12), $1,100/mo (months 13 to 24).
- Annual contracts billed upfront (optimistic assumption). Renewal modelled as an expected-value retention factor on MRR after month 12 of each contract.
- ARPA flat; no price increases.

| Month | Signed (pilots / production) C / B / O | MRR C / B / O | Total monthly costs C / B / O | Monthly accrual net C / B / O* |
|-------|----------------------------------------|---------------|------------------|----------------------|
| 3 | 0/0, 0/0, 1/0 | $0 / $0 / $0 | $800 / $800 / $800 | -$800 / -$800 / -$800 |
| 6 | 0/0, 1/0, 3/1 | $0 / $0 / $2,500 | $800 / $800 / $1,344 | -$800 / -$800 / $1,156 |
| 9 | 1/0, 2/1, 4/3 | $0 / $1,250 / $7,500 | $800 / $1,242 / $2,432 | -$800 / $8 / $5,068 |
| 12 | 1/1, 3/2, 5/3 | $667 / $2,500 / $7,500 | $1,192 / $1,684 / $2,432 | -$525 / $816 / $5,068 |
| 18 | 2/1, 5/3, 6/4 | $667 / $3,750 / $9,625 | $1,492 / $2,426 / $3,195 | -$825 / $1,324 / $6,430 |
| 24 | 3/1, 5/3, 7/5 | $467 / $3,250 / $11,375 | $1,374 / $2,249 / $3,576 | -$908 / $1,001 / $7,799 |

*Accrual net excludes pilot fees (one-time, net about +$1K conservative, +$3K base, +$5.5K optimistic each). Month 24 MRR dips below month 18 in base and conservative because first contracts renew at an expected 70 to 80%.

**Cumulative cash (includes pilot fees and annual prepay, so it flatters):** base trough about -$3,200 at month 4, +$25.9K at month 12; conservative about -$6,200 at month 9, crosses -$10K at month 20 and ends month 24 at about -$11.4K, over the $10K budget; optimistic positive from month 3.

**Key milestones:**
- Business-only break-even (accrual): conservative never; base month 8 (1 client; sustained from month 8); optimistic month 6.
- Founder minimum salary ($7K/mo net): conservative never; base not in 24 months; optimistic month 22.
- Market-rate salary ($25K/mo): not reached in any scenario within 24 months.
- $10K MRR: conservative never; base not in 24 months; optimistic month 15 (per model output).

**Assumption sensitivity (base):**
- Churn 2x: month-24 accrual net $677/mo (vs $1,001).
- ARPA 20% lower: month-24 net $360/mo.
- Growth 50% slower (6-month delay): zero revenue through month 12; cash trough about -$8,000.
- Prices cut 50%: month-24 net about -$600/mo.
- Psychometrician rate doubles: month-24 net $221/mo.

**Projection confidence: LOW.** Price, volume, sales cycle, conversion, psychometrician cost and buyer count are all untested assumptions, and the only sourced numbers are model prices, insurance and SOC 2 ranges, and dated or illustrative human-vs-machine scoring costs.

---

## BOTTOM LINE

**Financial verdict: RED FLAG.** Gates 3/6.

The cash risk is small (about $10K, with a lean $800/mo base), so this is cheap to test. As a business that pays two founders it does not work at base assumptions: three clients by month 17 yield about $1K/mo of operating profit at month 24, and the minimum-salary tier needs about 10 clients. The strongest financial signal is that LLM cost is trivial (about $0.10 per response) and the paid value is the evidence pack and psychometrician sign-off. The biggest risk is value capture: replaced second-rater cost for written responses may be at or below the $15K price, and cents-per-essay AI scoring is already advertised.

**The honest answers:**

- **"Can this business sustain itself?"** At base pricing, yes at 2 clients (about $1.1K/mo), but only if the first two pilots convert; conservative pricing never breaks even and margin falls below 60%.
- **"Can this business sustain its founders?"** Not within 24 months in the base case; only the optimistic case (5 clients at $30K) reaches the minimum-salary tier, and market-rate pay needs about 32 clients, more than the estimated serviceable universe.
- **"What kills this financially?"** Buyers decide that scoring is free (zero-shot LLM or platform features), so a $15K annual price is not justified by savings on a $1 to $1.50 second rating, and one or two clients can't cover psychometrician costs.

**Top 3 actions for the next 30 days:**
1. Decide who sells. Run 10 to 15 buyer calls to find three facts: annual constructed-response volume, current cost per second rating (written and oral), and whether SOC 2 is required. Update Gates 1 and 6 with these.
2. Test the $5K shadow-study offer and the $15K annual price with 5 to 10 qualified buyers. Do not price per response. Record the first price objection.
3. Get both founders' personal runway and the non-compete and Dayforce legal reviews done, and get one real psychometrician quote per cycle. Close Gate 5 and replace the $150/hr and 12-hr assumptions.

---

## DIGEST (for orchestrator consumption)

**Financial projections verdict:** RED FLAG (capped downside of about $10K; does not support two founders within 24 months at base assumptions)
**Dimension ratings:** Revenue model SKETCHED; Unit economics THIN; Cash flow NEUTRAL; Break-even SLOW; Revenue stairs SOME STAIRS; Cost structure MODERATE; Pricing power LOW; Stress resilience FRAGILE; Founder sustainability UNKNOWN (no personal finance data).
**Validation gates passed:** 3/6. Failing: Gate 1 (no price points in brief), Gate 5 (founder runway unknown), Gate 6 (no channel, buyer or sales owner).
**Key findings:**
1. LLM cost is trivial (FACT: Sonnet 5.5 is $2/$10 per MTok; about $0.10 per response is my estimate). The cost driver is the psychometrician sign-off (ASSUMPTION $300 per client per month). Base cash gross margin is 65%; 41% once founder time is costed; the conservative price ($8K) gives 41% cash margin.
2. Value-capture ceiling: a second human rating is probably $1 to $1.50 per written response (derived from a $3.00 two-rating-plus-adjudication figure), so 10,000 responses is $10K to $15K/yr of savings against a $15K base price. Learnosity advertises AI scoring from 1c per essay.
3. Base case reaches about $3.25K MRR and about $1K/mo operating profit by month 24. Minimum-salary tier needs about 10 clients, market-rate about 32, above the estimated serviceable universe (about 26 NCCA-linked organisations, ASSUMPTION). Zero-revenue runway on the $10K budget is about 12 months. A SOC 2 requirement would exceed the budget.
**Beachhead drift:** Cannot assess; no buyer evidence gathered. HR-certification buyers sit near Katya's non-compete and should be avoided until legal review.
**The honest answer:** A cheap, capped-risk test of whether buyers will pay about $15K/yr for evidence and sign-off, not a business that pays two founders unless pricing, volume or oral/practical formats prove stronger than the base case.
