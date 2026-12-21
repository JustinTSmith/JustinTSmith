# ANALYSIS: Expert-label reliability and calibrated graders for AI builders

Step 4 of the PM idea screen (analyze-idea), Dec 21, 2026. Sources: dimension reports 01 to 10 and Oracle scoring 11 in this folder. Most figures are third-party estimates or ASSUMPTION. Several sites were blocked during research, so many sources were read as search summaries only (flagged in each report).

---

## COMPETITIVE INTELLIGENCE

> **You're a two-person shop selling quality control into a market where the suppliers are worth $10B each and already promise quality control.**

- **Competitive landscape validity:** 4/5 gates. Failing: no primary-source pricing for the top 3.
- **Red ocean validation:** the human-data market is validated and huge. Surge is at about $1.2-1.4B revenue, Mercor raised at $10B, Handshake AI is at about $1.1B annualized gross and Snorkel is valued at $3.5B (all third-party).
- **Competitor roster:**
  - Adjacent threats: Surge, Mercor, Scale, Turing, Handshake (which bought Cleanlab in Jan 2026), Snorkel and Braintrust.
  - No vendor was found selling a vendor-neutral reliability audit as a headline offer (one weak search).
- **White space:** "independent auditor of vendor labels." Labs diversified away from Scale after the Meta deal, which makes room for a neutral auditor.
- **Bootstrapper advantages:** independence from label vendors, and rubric-repair skill. Label vendors are operations-led and run thin margins.
- **Gap verdict:** CROWDED BUT WINNABLE for the adjacent market. NO CLEAR GAP proven for the narrow reliability niche.
- **Do NOT:** compete on label volume or RL environments. Funded vendors win that on price and scale.

## MARKET SIZE INTELLIGENCE

- **Market validity:** 3/5 gates.
- **Market size:** TAM about $24M (range $12-45M), SAM about $8.4M, 24-month reachable revenue about $300K (range $120-600K). LOW confidence.
- **Beachhead:** Series A-C AI-native product companies and data vendors. Frontier labs serve for credibility and introductions, not first revenue.
- **Beachhead drift:** DRIFTED (low confidence). Your network points at labs, but the evidence favors applied-AI teams.
- **Demand signals:** PARTIALLY VALIDATED. Quality is valued (Handshake bought Cleanlab), but nobody was found paying a separate fee for it.
- **Revenue ceiling:** MODERATE, about $100K-$1M ARR. Two part-time founders cap out around $250-375K.
- **Do NOT:** size this off the label market's billions. Your slice is the audit line item, and nobody has shown it exists as a budget.

## MOAT & DEFENSIBILITY INTELLIGENCE

> **Your method is a textbook chapter. Kappa, alpha and ICC are free, and the evals course teaches them to thousands.**

- **Defensibility verdict:** WEAK (near NONE at launch). 2/5 gates.
- **Primary moat (potential):** a grader embedded in the client's training or eval loop, with drift baselines over time (the retainer tier).
- **User-investment lock-in:** NONE for a one-off audit, which is fully portable. MODERATE only for a retainer.
- **Fake moats to stop claiming:** "psychometric method" and "RL expertise." Credibility is the product, not the method.
- **Counter-positioning:** vendor neutrality. Label vendors can't credibly audit themselves.
- **The honest answer:** nothing stops a copy except trust and relationships, and neither exists yet.
- **Do NOT:** sell one-off audits forever. Price monitoring and revalidation as a retainer from the first deal.

## GTM STRATEGY INTELLIGENCE

- **Distribution verdict:** PLAUSIBLE. 5/6 gates. Failing: CAC payback is unknown.
- **Beachhead & ICP:** eval or ML leads at applied-AI product teams and small labs.
- **Beachhead drift:** DRIFTED, from frontier labs to applied-AI teams.
- **GTM motion:** founder-led sales through the warm network, plus public mini-audit content.
- **Offer shape:** a free 50-item agreement diagnostic, then a fixed-price audit.
- **Distribution economics:** UNKNOWN. No pricing comparables exist.
- **Message-market fit:** NEEDS TESTING. Test the "independent auditor of your vendor's labels" framing.
- **First 100 plan:** not relevant. Realistically 1-3 clients through the network.
- **Do NOT:** chase frontier-lab procurement first. Security review and vendor onboarding will eat the year.

## PROBLEM ANALYSIS INTELLIGENCE

- **Problem verdict:** NEEDS MORE EVIDENCE. 4/6 gates. Failing: no purchase trigger, and buyer language unverified.
- **Pain severity:** MODERATE, leaning SIGNIFICANT for teams training on rubric-based rewards. The evidence is strong:
  - At least 3.3% label error across 10 major test sets
  - About 18-29% of HLE chemistry and biology questions flagged
  - Grader agreement (kappa 0.58 vs 0.76) changed RL outcomes in one paper
- **Willingness to pay:** ADJACENT BUDGET. Expert-data spend is huge, but no audit purchase was found.
- **Buyer persona clarity:** CLEAR for labs, VAGUE for AI product companies.
- **Hair-on-fire test:** LUKEWARM.
- **Founder-vs-reality gap:** researchers describe this pain, budget holders don't.
- **Do NOT:** pitch kappa. Pitch "your RL run learned from noise, here's the cost."

## FINANCIAL PROJECTIONS INTELLIGENCE

> **This can't lose you much money. It also can't pay you.**

- **Financial verdict:** RED FLAG by gate count, 3/6. Failing: untested prices, unknown founder runway, no path from $0 to $1k.
- **Unit economics:** VIABLE on cash, THIN once founder time is costed.
- **Costs:** about $430/month fixed plus about $2.8k one-time legal, which fits the under-$10k budget.
- **Year-1 base case (ASSUMPTION):**
  - About $55k revenue and about $42k net before founder pay, roughly $50/hour
  - Conservative case about $10k, optimistic about $160k
- **Break-even path:** business only, by month 3. Minimum-salary income for founders only around month 18.
- **Pricing power:** LOW.
- **Stress resilience:** FRAGILE.
- **Do NOT:** price under $5k to "get a logo." One audit has to cover a year of fixed costs.

## BUSINESS MODEL INTELLIGENCE

- **Business model verdict:** VIABLE BUT NEEDS TUNING. 4/5 gates. Failing: concentration, since each client is 20-33% of revenue.
- **Revenue model:** a productized service ladder. All prices are ASSUMPTION:
  - Audit: $8-15k
  - Calibrated grader: $20-45k
  - Retainer: $3-8k/month
- **Reference prices:** Braintrust Pro at $249/month (FACT). Expert labor at $85-150/hr (secondary).
- **Revenue quality:** FRAGILE.
- **Scalability:** LINEAR. Capacity is about 1-2 audits a month.
- **Single point of failure:** willingness to pay for a standalone audit.
- **Do NOT:** build a self-serve tool. The free tools are already good enough.

## SOLUTION ANALYSIS INTELLIGENCE

- **Solution verdict:** TEST IT. 3/6 gates.
- **Value prop clarity:** CLEAR.
- **Solution-problem fit:** ADJACENT.
- **MPA:** SHIP THIS MONTH (the audit only).
- **Differentiation reality:** MEANINGFUL but not durable.
- **Substitute vulnerability:** ADEQUATE. MLflow, Arize, Galileo and LangSmith guides teach agreement checks for free.
- **AI-interface trap:** PASSES. The client leaves with a report, a grader and a gold set.
- **Retention:** EPISODIC.
- **Time-to-value:** SLOW.
- **Do NOT:** build the three-stage wedge. Sell the manual audit and let paying clients pull the rest.

## TIMING INTELLIGENCE

- **Timing verdict:** WINDOW OPEN, but narrowing. 3/5 gates.
- **Strategic inflection:** IN PROGRESS. RL-environment funding was about $1.1B across 25 deals in 2026 (single tracker).
- **Adoption stage:** EARLY BUT VIABLE.
- **Market window:** NARROWING. Vendors can bundle quality control within 6-12 months.
- **Regulatory catalyst:** NEUTRAL. EU AI Act high-risk dates slipped to Dec 2027, and there's no North American mandate.
- **Incumbent vulnerability:** CRACKING. Scale lost clients, and Mercor was paused by labs after a data breach.
- **The honest answer:** the market is hot and the problem is real, but nobody has shown they pay a small outside firm for this.
- **Do NOT:** wait for the method to be perfect. If there's a window, it closes when vendors bundle.

## FOUNDER FIT INTELLIGENCE

> **Strong builders, no seller. A method looking for a buyer.**

- **Fit verdict:** PARTIAL FIT. 4/7 gates, mostly provisional.
- **Domain clarity:** ADJACENT EXPERT on the technical side.
- **Distribution access:** ADJACENT. Katya's lab contacts are researchers, not budget holders.
- **Execution tempo:** UNKNOWN.
- **Critical gaps:** no sales owner. Legal review of both agreements not done.
- **Asymmetric advantages:** RL plus eval plus psychometrics in one team is rare among operations-led label vendors.
- **The honest answer:** it's buildable, but only if one of you owns selling, starting this week.
- **Do NOT:** hand sales to "whoever has time." Name one owner.

---

## ORACLE SCORING

Full table in `11-oracle-scoring.md`.

### 5PM Filter

| Gate | Verdict | Evidence source |
|---|---|---|
| Problem | AMBER | 05, 08 |
| Purchaser | AMBER | 04, 05, 10 |
| Price | AMBER | 06, 07 |
| Market | AMBER (soft pass) | 02 |
| Personal-fit | AMBER | 10 |

### 9-Factor Scoring

| Factor | Weight | Score | Evidence source |
|---|---|---|---|
| PMF | 18 | 0.40 | 05, 08 |
| Clarity | 16 | 0.50 | 05, 08, 10 |
| Distribution | 16 | 0.35 | 04, 01 |
| PoS | 14 | 0.30 | all |
| Founder-Fit | 12 | 0.50 | 10 |
| Moat | 10 | 0.20 | 03 |
| Scale Path | 5 | 0.30 | 06, 02 |
| Cash-Flow Durability | 5 | 0.40 | 07, 06 |
| Capex/Burn | 4 | 0.80 | 07 |

**COMPOSITE SCORE:** 0.40, so RETRY.
**PROBABILITY OF SUCCESS:** 30%, Red.

### Sanity Gate

5 Y and 5 N. The N items are the one-sentence clarity test, burn above the guide, founder hours above 20 a week, no 10 prospect interviews done, and no MPA under 15 minutes.

### Revenue Stairs

Audit, then calibrated grader, then retainer. All prices are assumed.

### 3H / 3L Radar

Only High Touch is a strong signal. Intent, retention, churn, payback and refunds are all unknown.

---

## SIGNAL CROSS-REFERENCE

### High-Confidence Signals

These were flagged by 3 or more reports:

- **No evidence anyone pays a standalone fee for reliability audits** (02, 05, 06, 07, 09, 01). This is the core unknown.
- **No sales owner and unmapped buyer access** (04, 07, 10).
- **The method is public and free tools exist** (03, 05, 08).
- **Beachhead should drift from frontier labs to applied-AI teams** (02, 04, 10).

### Scoring vs. Evidence Mismatches

- **Oracle HIGH but evidence weak:** Capex/Burn at 0.80. The cash numbers hold, but the cost is founder time, not dollars. The score stands for cash and overstates total cost-efficiency.
- **Oracle LOW but evidence strong:** Problem pain. The technical evidence (label error rates, grader effects on RL) is strong and sourced. PMF at 0.40 is fair only because the buyer is unproven, not because the problem is weak.

### Dimension Skill Blind Spots

- **Security review (03):** a likely gate for any lab deal. SOC 2 cost is unknown, and nothing in the 9 factors captures procurement friction.
- **Lab loyalty is fragile (03, 09):** labs left Scale and paused Mercor. Independence is a real but unscored advantage.

---

## RISK SYNTHESIS

| # | Risk | Source(s) | Severity | Likelihood | Mitigation |
|---|---|---|---|---|---|
| 1 | No buyer pays for a standalone audit | 01, 02, 05, 06, 07, 09 | Critical | High | Offer a $5k paid pilot to 10 named buyers before building |
| 2 | No one sells | 04, 07, 10 | Critical | High | Name one sales owner this week |
| 3 | Vendors bundle quality control for free | 02, 03, 09 | High | Medium | Position as independent of vendors, and sell retainers |
| 4 | Non-compete or Dayforce clause covers the method or IP | 07, 10 | High | Low-Med | Lawyer review, under $1k |
| 5 | Lab procurement and security review stall deals | 03, 04 | Medium | High | Start with applied-AI teams |
| 6 | Revenue concentration | 06 | Medium | High | Accept for year 1 |

**What kills this business:** two good builders produce a great audit method that nobody buys, because the people who feel the pain don't hold the budget.

---

## RED FLAGS: Do Not Build If...

- **No one owns sales by mid-January** (10: no seller, sales owner undecided). ⚠️ This matches your current situation.
- **10 buyer conversations produce zero paid-pilot commitments at $5k or more** (05, 07: no buyer voice, prices untested).
- **Katya's lab contacts turn out to be researchers with no budget authority** (10, 04).
- **A frontier vendor (Surge, Snorkel) launches a free independent-style QA report** (03, 09).

## GREEN FLAGS: Worth Pursuing If...

- **An applied-AI team pays for one fixed-scope audit within 60 days** (04, 10).
- **The audit finds a problem that changed a client's model results**, since that's the case study that sells the next one (05: grader agreement changed RL outcomes).
- **A lab contact introduces you as a neutral auditor of a vendor's labels** (01, 03: labs are diversifying vendors).

---

## STRATEGIC VERDICT

This is a real problem sold by the wrong people at the wrong layer. The technical case is strong and well sourced. Labels are noisier than teams think, and grader quality changes what models learn. But the money in this market flows to labor vendors, and the reliability check is either done in-house, bundled by the vendor, or taught for free. You'd be selling a line item that nobody budgets for yet. And with neither of you selling, you'd be selling it slowly.

The Oracle's 0.40 is right. Even generous scoring caps out around 0.60. This isn't a company yet. It's a test.

**THE VERDICT:** CONDITIONAL, treated as a cash and reps engine only, never as the company.

**CONFIDENCE:** 65%

**What must be true:**
1. One founder owns sales, named this week.
2. At least 2 of 10 buyer conversations commit to a paid audit at $5k or more within 60 days.
3. A lawyer clears both agreements.

**NEXT 7 DAYS: Validation Ladder**

1. **MANUAL (today):** Katya messages 10 contacts at applied-AI teams and small labs. The question: "Have you measured how much your expert labelers or LLM judges disagree? Would you pay $5k for an independent audit of one dataset?"
   - Target: named contacts from Katya's lab network, ranked by budget authority.
   - Success signal: 3 calls booked, 1 "send me a proposal."
2. **PROCESSIZED (days 3-5):** publish a free mini-audit of a public dataset as proof of method. For example, rater agreement on a public RLHF preference set.
   - Target: the evals community (the Husain/Shankar course alumni).
   - Success signal: inbound requests.
3. **PRODUCTIZED (days 6-7):** a one-page fixed-scope audit offer with a price.
   - Target: everyone from step 1 who replied.
   - Success signal: a signed pilot, or a clear reason why not.

---

## WHERE THIS IDEA STANDS

```
Idea → [Validate Problem] → [Validate Solution] → [First Revenue] → [Growth]
              ↑
         YOU ARE HERE
```

**Stage:** validate the problem, specifically the buyer. The technical problem is proven. The purchaser isn't.

**What must be true before moving forward:** one paid audit.

## YOUR PATH FORWARD

1. **Step 1 (now):** `/interview` with 10 named buyers. The weakest dimension is purchaser evidence.
2. **Step 2:** `/positioning`, framing yourselves as the independent auditor, once interviews show the buyer's language.
3. **Step 3:** `/launch-plan`, only if 2 paid pilots close.

**Do NOT run yet:** `/content-strategy`. Content before a validated buyer is procrastination.
