# Expert-Label Reliability and Calibrated Graders for AI Builders: Financial Projections

Research date: 2026-12-21
Stage: Idea (no revenue, no named buyers, no tested price points)
Source brief: `00-brief.md`

Tags: **FACT** = sourced; **ASSUMPTION** = my modelling input, challenge it; **UNKNOWN** = not in the brief or research.
Projection confidence: **LOW** throughout. Every price, conversion rate, and timeline below is an ASSUMPTION unless tagged FACT.

---

## FINANCIAL VIABILITY SCORE

Overall verdict: **RED FLAG** (mechanical, by gate count: 3/6). The cause is unknowns, not bad economics. Capital at risk is small. The income ceiling for two part-time founders is the real issue.

| Dimension | Rating | Evidence Summary |
|-----------|--------|-----------------|
| Revenue Model Clarity | SKETCHED | Brief says "per graded set or per engagement" with no numbers. Tiers below are my ASSUMPTIONS, benchmarked only loosely. |
| Unit Economics & Margins | VIABLE on cash basis, THIN once founder time is costed | Cash gross margin ~80-94% on audits and builds, ~67% on retainers (paid expert raters). At an imputed $75/hr, labor consumes nearly all year-one revenue per client. |
| Cash-Flow Profile | NEUTRAL | Project work can be billed 50% upfront, but North American enterprise payment terms are typically net 30-60 (ASSUMPTION). Lumpy. |
| Break-Even Path | REASONABLE | Business-only: 1 engagement covers a year of fixed costs. Minimum-salary: sustained only ~M18 (base). Market-rate: not within 24 months in base. |
| Revenue Stairs | SOME STAIRS | $1K to $10K clear if retainers convert. $0 to first paid client has no named buyer and no sales owner. |
| Cost Structure | LEAN | ~$400/month fixed plus ~$2.5k one-time legal. Within the under-$10k/12-month budget. |
| Pricing Power | LOW | Self-assessed weak defensibility. Large vendors bundle quality control. Buyers can hire psychometricians. WTP untested. |
| Stress Resilience | FRAGILE | Costs can be cut to near zero, but 3-5 clients means any one is 20-33% of revenue. Non-compete is a binary risk. |
| Founder Sustainability | UNKNOWN (provisionally MANAGEABLE) | Brief gives hours (20-30 hr/week each) but no savings, expenses, or other income. |

---

## VALIDATION GATES

| # | Gate | Result |
|---|------|--------|
| 1 | Revenue model defined with specific price points | FAIL (brief has none; mine are untested assumptions) |
| 2 | Gross margin exceeds 60% | PASS (cash basis, ~80% blended; retainer line only ~67%; fails if founder time is costed) |
| 3 | Monthly fixed costs known and documented | PASS (estimated below, small and itemizable) |
| 4 | Break-even point is calculable | PASS |
| 5 | Founder can sustain 9+ months without business income | FAIL (UNKNOWN, unverified) |
| 6 | Path from $0 to $1K MRR is concrete and specific | FAIL (no named buyers, no sales owner, no tested offer) |

**Gates passed: 3/6.** Rubric says RED FLAG (<4/6). Gates 1, 5 and 6 are fixable in weeks with a founder conversation and 10 buyer calls. None needs money.

---

## RESEARCH FINDINGS (market and benchmark inputs)

**Scale of spend on expert data (demand exists, but it flows to large vendors):**
- FACT (third-party estimate, not company-disclosed): Scale AI revenue estimated at $2B in 2025, up from $870M in 2024 (Sacra via search summary). Mercor reported at ~$500M annualized by Aug 2025, and a later report of $614M gross revenue in H1 2026, of which 60-70% is contractor pay. Surge AI figures conflict widely across trackers and the company does not publish financials. Treat all as directional. Sources: https://sacra.com/research/scale-ai , https://sacra.com/c/mercor/ , https://sacra.com/research/surge-ai , https://dealroom.co/charts/surge-ai-deep-dive
- FACT (secondary): Expert contractor pay reported at ~$85-95/hr on Mercor and up to ~$150/hr for some Scale domain experts. This is what the buyer-side economics of "expert human labels" look like, and a rough floor for what spot-check raters cost you. Same sources as above.
- Implication: ASSUMPTION. Labs already spend heavily per expert-hour, so a $5-10k audit is small relative to their data budgets. The risk is not affordability. It is that vendors bundle quality assurance into per-unit price, so a separate audit is a "nice to have" unless a lab has been burned.

**Label-quality practice (what you would be selling against):**
- FACT (practitioner/vendor guidance): Agreement metrics measure consistency, not correctness. Two labelers can agree on a wrong label. Due-diligence guidance already tells buyers to write gold sets and inter-annotator agreement thresholds into vendor contracts and to run a paid pilot. Sources: https://encord.com/blog/data-labeling-quality-control/ , https://labelstud.io/learningcenter/how-to-judge-the-quality-of-a-vendors-preference-data , https://roboflow.com/blog/data-labeling-quality-metrics
- FACT: A 2026 AIES paper argues annotation quality is too often reduced to agreement scores and treats annotation as measurement. This supports a psychometric (generalizability theory) angle as a real gap in practice. Source: https://ojs.aaai.org/index.php/AIES/article/download/43221/50781/47327
- Caution: my searches found no named vendor selling a dedicated label-reliability audit to AI labs, and no price for one. That means either an open niche or no willing buyer. UNKNOWN which.
- Anecdotal only: an Indie Hackers post claims ~18% inconsistency across ~120,000 audited annotations. Unverified, do not use as a sales stat. https://www.indiehackers.com/post/we-audited-120-000-ai-annotations-18-were-inconsistent-most-founders-never-notice-this-d18d14dcf5

**Adjacent tool pricing (what buyers pay for eval/label software):**
- FACT (third-party, not verified on vendor pages): Braintrust Starter free, Pro $249/month, Enterprise custom. Labelbox free tier plus custom Enterprise. Snorkel AI custom enterprise licensing, no public tiers. Sources: https://www.withorb.com/pricing-atlas/braintrust , https://labelbox.com/pricing , https://metronome.com/pricing-index/snorkel-ai
- Implication: software in this space is cheap at the low end ($249/mo) and bespoke at the high end. A $8-20k service sits between them.

**Consulting rate anchors (weak evidence):**
- FACT (vendor blogs, low reliability): US freelance AI consultants quoted $1,000-4,500/day; another guide $100-450/hr. No psychometric-consulting rate found. A 2006 statistical-consulting survey median was $130/hr. US psychometrician employee pay averages ~$45/hr, ~$67/hr at the 90th percentile. Sources: https://www.contextstudios.ai/blog/ai-consulting-cost , https://magazine.amstat.org/?p=47550 , https://www.zippia.com/salaries/psychometrician
- UNKNOWN: actual WTP of lab post-training teams for this specific service.

**Sales cycle and pilot conversion (no segment-specific data found):**
- FACT (contested, vendor/consultancy sources): Menlo Ventures 2025 reports 47% of AI deals reach production vs 25% for traditional SaaS. A 2025 MIT NANDA report claims 95% of enterprise GenAI pilots show no P&L impact, and applies to workflow-automation pilots rather than services like this. Midmarket pilot-to-deployment averaged ~90 days vs 9+ months at Fortune 500. Sources: https://www.madrona.com/harnessing-enterprise-value-roi-of-ai/ , https://resources.rework.com/libraries/ai-startup-growth/ai-pilots-to-contracts
- UNKNOWN: sales cycle for AI labs specifically. I assume 2-4 months from first call to signed paid audit, using applied-AI product companies and Katya's researcher network as the first buyers.

**API cost input:**
- FACT (sources conflict): Sonnet-class models list at roughly $2-3 per million input tokens and $10-15 per million output tokens, depending on the model generation. Check https://platform.claude.com/docs/en/about-claude/pricing . I model at $3/$15 as the conservative end.

---

## REVENUE MODEL ASSESSMENT

**Pricing model:** project-based (fixed fee per audit and per build), with a monthly retainer for continuous grading plus spot checks. Not subscription SaaS. Brief mentions "per graded set or per engagement". All price points below are ASSUMPTIONS to be tested.

| Offer | Price (ASSUMPTION) | What's Included | Target Segment |
|-------|-------------------|----------------|----------------|
| Paid pilot audit (first 2-3 clients) | $5,000 | Reliability audit of one existing expert-labeled dataset or eval: inter-rater agreement, rater drift, rubric ambiguity findings, short report | Applied-AI product teams, small lab eval teams |
| Standard audit | $8,000-10,000 | Same, larger dataset (up to ~5,000 items), generalizability analysis, fix recommendations | Post-training / eval teams |
| Calibrated grader build | $20,000-25,000 | Calibrated LLM or reward-model grader, reliability report, eval set, handover | Teams that already have an audit finding |
| Continuous run + spot checks | $3,000-4,000/month | Grader run, drift monitoring, expert spot checks (~10 rater hours), monthly report | Converted build clients |

**Why these numbers:** a standard audit is ~60 delivery hours (my estimate) at an implied ~$133-167/hr, in the upper half of the freelance range above. $5k pilots buy proof and a reference at a deliberate discount.

**Competitor pricing comparison:**

| Competitor | Pricing Model | Price Range | Positioning |
|-----------|--------------|-------------|-------------|
| Scale AI | Per data unit; expert contractors $20-150/hr paid out | Custom | Premium, bundled quality |
| Surge AI | Per annotation task / bundles | Custom, undisclosed | Premium expert data |
| Mercor | Expert marketplace, contractors ~$85-95/hr | Custom | Expert supply |
| Braintrust | Metered SaaS | Free / $249 per mo / Enterprise | Eval software |
| Labelbox / Snorkel | Platform license | Free tier / custom | Tooling |

**Revenue model verdict: SKETCHED.** The model is simple and testable: put a one-page audit offer in front of 10 buyers and see who pays $5k. The prices are not benchmarked to this exact service.

**Expansion paths:** audit to build to retainer. Only a minority convert. Assumed 25% of audits become builds and 50% of builds become retainers (ASSUMPTION; no benchmark).

---

## UNIT ECONOMICS

Per-engagement and blended-client economics (ASSUMPTIONS unless noted):

| Metric | Estimate | Benchmark | Verdict |
|--------|---------|-----------|---------|
| Audit price | $8,000 (pilot $5,000) | n/a | Untested |
| Expected 12-month revenue per client (8k audit + 25% x 20k build + 12.5% x ~6 months of $3k retainer) | ~$15k | n/a | |
| COGS per client (cash) | ~$2.3k | | |
| Gross margin, cash basis | ~85% on audits and builds; ~67% on retainers | >60% | Healthy / Warning on retainers |
| Estimated CAC, cash | ~$0 (network, no ads) | | |
| Estimated CAC, time | ~100 founder hours per closed deal (ASSUMPTION) | | Dominant cost |
| Delivery hours per client over 12 months | ~100 | | |
| Labor at imputed $75/hr (about $150k/yr salary) | ~$15k (delivery + sales) | | Roughly equal to revenue |
| LTV:CAC (cash) | n/a (CAC near zero) | 3:1 | Misleading |
| LTV:CAC (time-loaded) | ~1:1 in year one | 3:1 | Red flag |
| Payback | Immediate in cash; ~12 months in time | <6 mo | Warning |

**COGS breakdown (per unit of work):**

| Cost Component | Audit ($8k) | Build ($20k) | Retainer ($3k/mo) | Notes |
|---------------|------------|-------------|------------------|-------|
| Hosting/infrastructure | ~$25 | ~$50 | ~$25 | Small cloud footprint |
| AI API costs | ~$200 | ~$500 | ~$100 | 5k items x 3 passes x ~3k tokens in / ~500 out at $3/$15 per M = ~$150, rounded up |
| Expert/rater spot checks | $0 | ~$1,500 | ~$900 | ~10-17 hrs at ~$85-95/hr (Mercor-reported pay rate as proxy) |
| Payment processing | ~$232 (2.9%, card) or ~$0 (ACH) | ~$580 | ~$87 | Assume ACH/wire for labs |
| Support (founder time) | Not costed here | | | See time-loaded rows above |
| **Total cash COGS** | **~$250-450** | **~$2,100-2,600** | **~$1,000-1,100** | |

**Unit economics verdict: VIABLE on cash, THIN once founder time is costed.** The honest read: the cash margin is excellent, but it only pays the founders well if sales time per deal falls and delivery gets templated. In year one it does not.

---

## CASH-FLOW PROFILE

**Billing strategy:**
- Projects: 50% on signature, 50% on delivery (ASSUMPTION; push for it).
- Retainers: monthly in advance by ACH.
- Collection: invoicing, net 30 typical (ASSUMPTION). Labs and larger buyers may require vendor onboarding that adds weeks (UNKNOWN).
- Paid pilot first, with fee credited against a follow-on build. This is consistent with the practitioner guidance that paid pilots filter for seriousness (https://resources.rework.com/libraries/ai-startup-growth/ai-pilots-to-contracts).

**Analysis:** costs are tiny and mostly post-revenue, so working capital need is under $3k (legal + first-month tools). The risk is not collection timing but gaps between projects, because revenue is lumpy and the base scenario has zero revenue months.

**Cash-flow verdict: NEUTRAL.** Upfront deposits would move it to CASH-POSITIVE.

---

## BREAK-EVEN ANALYSIS

**Monthly fixed costs (ASSUMPTIONS):**

| Category | Monthly Cost |
|----------|-------------|
| Hosting & infrastructure | $30 |
| SaaS tools & subscriptions (LLM subscriptions, eval/label tool, docs, e-sign, CRM-lite) | $200 |
| Marketing / CAC budget | $0 (network-led; maybe $50 for outreach tooling) |
| Domain, email, misc. | $25 |
| Accounting / bookkeeping | $75 |
| Insurance (professional liability / cyber, ASSUMPTION) | $100 |
| **Total fixed costs** | **~$430 (call it $400-450)** |

One-time: contract templates and a lawyer review of Katya's non-compete scope plus Justin's Dayforce agreement ~$2,500 (ASSUMPTION, range $1.5-4k), entity setup ~$300. **Year-one fixed outlay ~ $4.8k recurring + ~$2.8k one-time = ~$7.6k, inside the under-$10k budget with ~$2.4k slack.** If legal exceeds $4k, the budget is gone. Do not skip the legal review. HR/HCM work is barred, and the brief marks scope as unreviewed.

**Three-tier break-even** (assumes ~85% blended cash margin; salary inputs are ASSUMPTIONS because the brief gives none):

| Tier | Monthly Target | Customers Needed | Timeline Estimate |
|------|---------------|-----------------|-------------------|
| **Business-only** | ~$430 net, ~$510 revenue | Less than 1 project per year covers it; 1 retainer covers it | M3 (base), M6 (conservative) |
| **Minimum-salary** (2 x $3,500 + fixed = ~$7,430) | ~$8,700 revenue/mo | ~1 audit per month, or ~3 retainers at $3k | Sustained ~M18 (base); touched in one quarter ~M9 (base) but not sustained |
| **Market-rate** (2 x $12,500 = $25,000 + fixed = ~$25,430) | ~$29,900 revenue/mo | ~3-4 audit-equivalents per month, or ~10 retainers | Not within 24 months (base); ~M18 (optimistic) |

Capacity check: two founders at ~25 hrs/week each is ~215 hrs/month; after ~25% for sales and admin, that supports about 2-2.5 audits per month of delivery, so market-rate cannot be reached on project work alone part-time. It needs retainers and a templated build.

**Sensitivity (base case):**
- ARPU 20% lower: 12-month revenue ~$44k vs $55k. Sustained minimum-salary slides from ~M18 to ~M21+.
- ARPU 20% higher: sustained minimum-salary ~M15-16.
- Retainer churn 2x (10%/month vs assumed 5%): M24 recurring MRR ~$12k vs $15k, sustained min-salary slips ~3 months.
- Growth 50% slower: sustained minimum-salary not reached within 24 months.

**Break-even verdict: REASONABLE.** The business covers its own costs almost immediately. Founder pay is the binding variable, and market-rate is not credible part-time.

---

## REVENUE STAIRS

The unit is monthly recurring revenue plus project revenue. Recurring only arrives from retainers.

| Stage | MRR Range | Key Challenge | Trigger to Next | Timeline (base) |
|-------|-----------|--------------|-----------------|-----------------|
| Step 0 to 1 | $0 to $1K | First paid audit; no named buyer, no sales owner | One signed $5k pilot | M3-M5 |
| Step 1 to 2 | $1K to $5K (incl. project cash) | Repeat a second and third audit from a different buyer | First build, first retainer | M6-M12 |
| Step 2 to 3 | $5K to $10K recurring | Retainer retention; rater supply for spot checks | 3 retainers | ~M15-M19 |
| Step 3 to 4 | $10K to $25K recurring | Founder time ceiling; need templated delivery or a contractor | 6-8 retainers or a higher-priced tier | Optimistic only, ~M18-M24 |
| Step 4 to 5 | $25K to $100K | Not credible part-time with 2 founders | n/a | Beyond 24 months |

**The $0 to $1K plan (concrete version I would test):**
1. Katya and Justin each list 15 named people in AI labs, applied-AI product teams, and eval teams. Excludes HR/HCM contacts, given the non-compete.
2. Pick the 5 with a live expert-labeled dataset or eval and a known pain point (noisy rubric, rater disagreement).
3. Offer a $5,000 two-week audit with a one-page deliverable, with the fee credited against a build.
4. Target 10 conversations in 6 weeks, 1-2 paid pilots in 3 months. Assumed conversion from conversation to paid pilot ~10-20% (ASSUMPTION; no benchmark found).
5. One founder owns sales. The brief says sales ownership is undecided, which is the main gap in the stair.

**Revenue stairs verdict: SOME STAIRS.** The upper stairs are plausible but contingent. The bottom stair is not yet concrete.

---

## AI-NATIVE COST STACK

| Category | Monthly Cost | Fixed/Variable | Notes |
|----------|-------------|---------------|-------|
| Hosting & infrastructure | $30 | Variable | Tiny; scales with dataset size |
| AI API costs | $0 idle; ~$200-500 per audit/build; ~$100/retainer | Variable | See COGS |
| SaaS tools | $200 | Fixed | LLM subscriptions, eval tooling, docs/e-sign |
| Marketing / CAC | $0-50 | Variable | Network-led outreach |
| Domain, DNS, email | $25 | Fixed | |
| Payment processing | 0-2.9% of revenue | Variable | ACH preferred |
| Accounting / bookkeeping | $75 | Fixed | |
| Legal / compliance | ~$2,500 one-time | One-time | Non-compete and prior-employer agreement review, contract templates |
| Insurance | $100 | Fixed | ASSUMPTION |
| Expert raters (spot checks) | ~$900/retainer, ~$1,500/build | Variable | Biggest variable cost; ~$85-95/hr proxy |
| **Total monthly burn pre-revenue** | **~$430** | | |

**Not in this stack:** full-time developers (N/A, founders plus AI tools), office space (remote), QA or DevOps staff, paid advertising. Katya's RL and grader skills and Justin's eval-harness skills cover the technical work.

**Cost trajectory (base):**
- Pre-revenue: ~$430/month.
- At 4 clients (M12): ~$430 fixed + ~$1k variable per active retainer.
- At 10 clients, 5 retainers (M24): ~$1,000 fixed (adds a contract rater pool, some tooling) + ~$5k/month rater cost on retainers.
- 100/500/1,000 customer tiers do not apply: this is a services business capped by founder hours.

**Cost structure verdict: LEAN.**

---

## PRICING POWER ASSESSMENT

| Source | Present? | Strength | Evidence |
|--------|---------|----------|---------|
| Switching costs | Partial | Moderate (only after a grader is embedded in a training loop) | Continuous run creates some lock-in; audits alone create none |
| Unique value | Unproven | Unknown | No named vendor found selling this audit. Could be open niche or no demand |
| Brand/trust | No | None yet | No track record, no references |
| Integration depth | Partial | Moderate | Grader integrated into eval/RL pipeline is harder to rip out |
| Vertical specialization | Weak | Weak | Psychometrics plus RL is rare, but labs can hire psychometricians (brief's own admission) |
| Complexity barrier | Some | Moderate | Generalizability theory is hard to evaluate from outside, which helps pricing but hurts selling |

**Price sensitivity:**
- Buyers compare prices? Likely yes against "do it in-house" and against vendor-bundled QA. UNKNOWN.
- Competitors competing on price? Large data vendors compete on per-unit price and speed (FACT, qualitative). A narrow audit does not compete head-on.
- WTP headroom: expert hour costs of ~$85-150 suggest $8-10k for ~60 expert-equivalent hours is not outlandish. UNKNOWN until tested.
- Segmentation: yes, small applied-AI teams at $5-8k, labs at $10-25k.

**Pricing power verdict: LOW (provisional).** The method is the only defensible piece, by the founders' own assessment. The best protection is moving to retainers, where switching costs exist.

---

## STRESS TEST RESULTS

Base case reference: ~$55k revenue in year one, ~$43k net contribution.

| Scenario | Revenue Impact | Cash Survival | Recovery Plan |
|----------|---------------|---------------|---------------|
| Churn doubles (retainers 10%/mo, 3 months) | -$1-2k over the period; delays min-salary ~3 months | Business survives on ~$430/mo fixed | Move retainers to quarterly prepay |
| Competitor/vendor bundles reliability QA free | -30 to -50% of audit demand (ASSUMPTION) | Survives; costs near zero | Pivot to calibrated graders and continuous run only |
| Recession (-30% spend) | -30% (~-$17k year one) | Survives | Cut pilot price, sell to applied-AI teams over labs |
| Platform/API change (LLM provider terms) | +$100-300/mo | Survives | Switch model, pass-through API cost |
| AI API costs 3x | +$400-500/mo at 5 retainers | Gross margin on retainers ~67% to ~62% | Renegotiate retainer prices |
| CAC +50% (founder sales hours) | Growth ~-33% | Survives | One founder owns sales; narrow the target list |
| Top client loss (20-33% of revenue) | -20 to -33% | Survives on one other client | Keep at least 3 active clients |
| Non-compete or prior-employer claim | Binary: could halt the business | Legal fees could exhaust the budget | Lawyer review before first contract; keep HR/HCM buyers out of the pipeline |

**Survival mode:** minimum revenue to keep the lights on ~$430/month. Cuttable immediately ~$250/month (tools, insurance paused). Truly fixed ~$100-175 (accounting, domain/email, minimal tooling).

**Stress resilience verdict: FRAGILE.** Cost-wise it is nearly indestructible. Revenue-wise it is a handful of lumpy contracts with concentration risk and a legal tail risk.

---

## FOUNDER SUSTAINABILITY

| Factor | Status | Notes |
|--------|--------|-------|
| Monthly personal expenses | UNKNOWN | Not in brief |
| Savings runway | UNKNOWN | Not in brief |
| Alternative income | UNKNOWN (likely, given part-time hours and "excluding salaries") | The brief implies salaries exist but not their source or size |
| Dependents | UNKNOWN | |
| Opportunity cost (market salary) | UNKNOWN; I assume ~$150k/yr each for the market-rate tier | ASSUMPTION |
| Health insurance | UNKNOWN | |

Brief says the goal is 3-5 paying clients in 12 months, then decide on going all in. That implies the founders are not depending on the business for income during year one. On those grounds, I provisionally treat sustainability as MANAGEABLE. I cannot verify it.

**Runway calculation:** not computable. Required input: each founder's monthly personal costs, other income, and savings.

**Founder sustainability verdict: UNKNOWN (provisionally MANAGEABLE).** Gate 5 fails until confirmed.

**Key decision point:** going all in at month 12 requires sustained minimum-salary revenue (~$8.7k/month for two). Base case reaches that around M18, so the "go all in" decision at M12 would be made on ~$14k/quarter of revenue, not enough to replace two incomes. Set the all-in trigger as a sustained trailing-quarter figure, not 3-5 clients.

---

## PROFIT-FIRST ALLOCATION PLAN

Applied to project and retainer cash receipts. Pre-revenue: all costs from the founders' budget (under $10k).

| Category | % of Revenue ($0-5K/mo) | At $5K/mo | At $10K/mo (10% profit tier) |
|----------|-------------|-----------|---------------|
| Profit (set aside first) | 5% (10% above $5K) | $250 | $1,000 |
| Owner's pay | 50% (35% above $5K) | $2,500 | $3,500 |
| Tax reserve | 15% | $750 | $1,500 |
| Operating expenses | 30% (40% above $5K) | $1,500 | $4,000 |

Percentages from the Profit-First framework table in the skill. Operating expenses at 30-40% easily cover the ~$430 fixed costs plus variable expert-rater costs. Retainer COGS (~33%) is the line to watch.

**When does the business start paying the founders?** Owner's pay at 50% of $8-9k revenue/month is ~$4k+/month total across both, which matches the minimum-salary tier, ~M18 base. **Profit reserve becomes meaningful** around $10k/month revenue (~$1k/month), mid-year-two in base.

Because revenue is lumpy, set aside profit and tax from each payment on receipt, and build a 3-month fixed-cost reserve (~$1.3k) from the first project.

---

## 24-MONTH PROJECTION

**This projection is directional, not predictive. Every cell is assumption-based. Confidence: LOW.** The unit of growth is projects and retainers, not a monthly percentage rate, so the ">10% MoM" rule does not apply directly, but nothing below sustains that rate either.

**Assumptions (state and challenge):**
- Pilot audits $5k first 2 clients (conservative, base), $10k standard audit (optimistic). Base standard audit $8k.
- Conversion: audit to build 25% (base), 12% (conservative), 60% (optimistic). Build to retainer 50% (base), 0-25% (conservative), 70% (optimistic).
- Build $20k (base), $25k (optimistic). Retainer $3k/month (base), $2.5k (conservative), $4k (optimistic).
- Retainer monthly churn 5% (base), assumed in the client counts below.
- Sales cycle 2-4 months to first paid pilot (base). First paid pilot M6 conservative, M3 base, M2 optimistic.
- Fixed costs $430/month (M1-12), rising to ~$500 (M13-18) and ~$1,000 (M19-24) as a rater pool and tooling expand. One-time legal ~$2.8k in Q1.
- Cash COGS as above. Quarterly net = revenue - COGS - fixed - one-time. Before founder pay, tax, and Profit-First allocations.

| Month (trailing quarter) | Cumulative paying clients (C / B / O) | Recurring MRR at month-end (C / B / O) | Quarter revenue (C / B / O) | Quarter net before founder pay (C / B / O) |
|-------|-------------------|-------------|----------------|----------------|
| 3 | 0 / 1 / 1 | $0 / $0 / $0 | $0 / $5k / $10k | -$3.7k / +$0.9k / +$6.1k |
| 6 | 1 / 2 / 3 | $0 / $0 / $0 | $5k / $8k / $35k | +$3.6k / +$6.5k / +$30.8k |
| 9 | 1 / 3 / 4 | $0 / $3k / $8k | $0 / $28k / $57k | -$1.2k / +$24.6k / +$48.6k |
| 12 | 2 / 4 / 6 | $0 / $3k / $12k | $5k / $14k / $59k | +$3.6k / +$10.6k / +$47k |
| 18 | 3 / 7 / 10 | $2.5k / $9k / $24k | $10k / $36k / $105k | +$7.4k / +$26.6k / +$80k |
| 24 | 4 / 10 / 14 | $5k / $15k / $32k | $23k / $58k / $129k | +$16.7k / +$41.6k / +$95.7k |

*(C = Conservative, B = Base, O = Optimistic. M9 base counts one build at $20k plus one audit at $8k; the M9 base retainer begins around M8-M9 in the optimistic case and ~M11 in the base case, so the base M9 retainer MRR is shown as $3k at the earliest reading, revise as the first retainers sign.)*

**Year-one totals:**

| Scenario | Revenue | Cash COGS | Fixed + one-time | Net before founder pay |
|----------|---------|-----------|------------------|------------------------|
| Conservative (2 pilot audits, 0 builds) | ~$10k | ~$0.4k | ~$7.6k | ~+$2k |
| Base (4 audits, 1 build, 2 retainer-months) | ~$55k | ~$5.1k | ~$7.6k | ~$42k |
| Optimistic (5 audits, 3 builds, 9 retainer-months) | ~$161k | ~$20.5k | ~$9k | ~$130k |

Base: ~$21k net per founder over year one, about $1.8k/month each, for roughly 800+ hours each across delivery and sales (my estimate: ~390 delivery hours plus ~400 sales hours across the pair). That is ~$50/hour, which is below an employed rate. Optimistic is a different business, but LOW confidence: it requires 6 paying clients, 60% audit to build conversion, and 70% build to retainer conversion, none supported by evidence found.

**Key milestones:**
- Business-only break-even (cash receipts exceed ~$430/month fixed): M6 (conservative) / M3 (base) / M2 (optimistic).
- Founder minimum salary (~$7.4k/month net): touched but not sustained in M7-9 (base); sustained ~M18 (base); not reached in 24 months (conservative); ~M9 (optimistic).
- Market-rate salary (~$25k/month net): not reached (conservative, base); ~M18 (optimistic).
- $10K recurring MRR: ~M19 (base); not reached (conservative); ~M12-13 (optimistic).

**Assumption sensitivity (base):**
- Retainer churn 2x: min-salary slips ~3 months (to ~M21).
- ARPU 20% lower: min-salary slips to ~M21+.
- Growth 50% slower (fewer closes per quarter): min-salary not reached by M24.

**Projection confidence: LOW.** No buyer has been asked for a price, the sales cycle for AI labs is UNKNOWN, and every conversion rate is an ASSUMPTION. The credible part is the cost side. The speculative part is every revenue line.

---

## BOTTOM LINE

**Financial verdict: RED FLAG** (3/6 gates) driven by unknowns. Not NOT VIABLE.

The cost side works: ~$430/month fixed, under $10k budget even with legal review, ~80%+ cash gross margin. The strongest signal is that a single $5-8k audit covers a year of fixed costs. The biggest risk is the revenue side. The time-loaded economics are near zero in year one (about $50/hour effective in base), buyers are untested, and market-rate income is out of reach part-time. A fast, cheap test of demand is more valuable than any further modelling.

**The honest answers:**

- **"Can this business sustain itself?"** Yes. Costs are so low that one engagement covers the year's fixed costs.
- **"Can this business sustain its founder?"** Not in year one. Base case yields ~$1.8k/month each before tax, with minimum-salary income sustained only around M18, and only if audits convert to retainers.
- **"What kills this financially?"** No buyer pays for a standalone reliability audit because vendors bundle QA and labs insource, leaving zero revenue after months of sales effort. The non-compete is the other terminal risk.

**Top 3 actions for the next 30 days:**
1. Get the lawyer review of Katya's non-compete and Justin's Dayforce agreement (~$1.5-4k) before any outreach or contract.
2. Name one sales owner, build a list of 30 named buyers (15 each), and run 10 conversations selling a $5k paid pilot audit with the fee credited against a build. Record the price each buyer accepts or rejects.
3. Each founder writes down monthly personal costs, savings, other income, and the minimum monthly income that triggers "go all in", so gate 5 and the M12 decision rule can be scored.

---

## DIGEST (for orchestrator consumption)

**Financial projections verdict:** RED FLAG (by gate count; capital at risk is small, income is the issue)
**Validation gates passed:** 3/6, failing: Gate 1 (no tested price points), Gate 5 (founder runway UNKNOWN), Gate 6 (no concrete $0 to $1K path: no named buyers, no sales owner)
**Ratings:** Revenue model SKETCHED; Unit economics VIABLE on cash, THIN once founder time is costed; Cash flow NEUTRAL; Break-even REASONABLE; Revenue stairs SOME STAIRS; Cost structure LEAN; Pricing power LOW; Stress resilience FRAGILE; Founder sustainability UNKNOWN (provisionally MANAGEABLE).
**Key findings:**
1. Cost structure is tiny (~$430/month fixed plus ~$2.8k one-time legal) and fits the under-$10k budget. One $5-8k audit covers a year of fixed costs. Business-only break-even arrives at M3 (base).
2. Year-one base case (all ASSUMPTIONS, LOW confidence): ~$55k revenue, ~$42k net before founder pay, about $1.8k/month per founder. Time-loaded, that is ~$50/hour. Conservative ~$10k revenue, optimistic ~$160k. Sustained minimum-salary income only ~M18 base; market-rate not reached part-time.
3. Demand exists in the sector (Scale ~$2B and Mercor ~$500M annualized, third-party estimates), but I found no named vendor selling a standalone label-reliability audit and no price for one. Open niche or no buyer is UNKNOWN. Katya's non-compete is a binary legal risk.
**Beachhead drift:** ALIGNED on financial grounds only. Applied-AI product teams and small lab eval teams (the first buyers) fit the budget. Unvalidated.
**The honest answer:** The business cannot lose much money, but it also has not shown anyone will pay, so test a $5k paid pilot with 10 named buyers before building anything.

---

## SOURCES

- Scale AI revenue estimate: https://sacra.com/research/scale-ai
- Mercor: https://sacra.com/c/mercor/ , https://dealroom.co/news/137121-mercor-doubles-to-2b-gross-revenue-run-rate-as-ai-labs-buy-expert-data/
- Surge AI: https://sacra.com/research/surge-ai , https://dealroom.co/charts/surge-ai-deep-dive
- Braintrust pricing: https://www.withorb.com/pricing-atlas/braintrust
- Labelbox pricing: https://labelbox.com/pricing
- Snorkel pricing index: https://metronome.com/pricing-index/snorkel-ai
- AI consulting rates: https://www.contextstudios.ai/blog/ai-consulting-cost
- Statistical consulting fees: https://magazine.amstat.org/?p=47550
- Psychometrician pay: https://www.zippia.com/salaries/psychometrician
- Annotation quality practice: https://encord.com/blog/data-labeling-quality-control/ , https://labelstud.io/learningcenter/how-to-judge-the-quality-of-a-vendors-preference-data , https://roboflow.com/blog/data-labeling-quality-metrics , https://ojs.aaai.org/index.php/AIES/article/download/43221/50781/47327
- AI pilot conversion: https://www.madrona.com/harnessing-enterprise-value-roi-of-ai/ , https://resources.rework.com/libraries/ai-startup-growth/ai-pilots-to-contracts
- Claude API pricing: https://platform.claude.com/docs/en/about-claude/pricing

Freshness note: figures are from 2025 to late-2026 secondary sources. Most are third-party estimates and several conflict with one another. Verify before relying on any single number.
