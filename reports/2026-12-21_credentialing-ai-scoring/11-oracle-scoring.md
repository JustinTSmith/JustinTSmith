# Bootstrap Oracle Scoring: AI-native constructed-response scoring for credentialing bodies

Mode: scoring-only (analyze-idea sub-skill). No new research. Scores come only from the digests in 01-10 and 00-brief.md. Most inputs are ASSUMPTION or UNKNOWN, so scores are conservative and gaps are flagged.

MODEL TYPE: Productised service (annual program fee plus per-response component; psychometrician sign-off per scoring cycle).

## 1. 5PM Filter

| Gate | Verdict | Evidence (source) |
|---|---|---|
| Problem: important AND urgent? | AMBER (leaning RED) | Human-rater burden is documented, but severity MODERATE, urgency SITUATIONAL, hair-on-fire LUKEWARM, no buyer-voiced pain found, 3/6 gates (05). NCCA AI guidance is a trigger, not a deadline (05, 09). |
| Purchaser: budget-holder exists? | AMBER | Persona CLEAR and about 315 NCCA programs from about 130 orgs are countable (04, 05). WTP is "ADJACENT BUDGET", with no verified revenue for AI second rating in credentialing (02, 05). |
| Price: enough to sustain? | RED | Pricing power LOW. AI scoring anchors near 1 cent per essay (01, 06). A $15K base price is about equal to the human savings it replaces (07). Break-even SLOW. Two market-rate salaries need about 32 clients versus a serviceable universe of about 26 (07). |
| Market: at least €10M TAM? | RED | Bottom-up TAM about $7.5M (range $3M-$16M), TRM about $100K at 24 months, 2/5 gates (02). |
| Personal-fit: can founders build and run it? | AMBER | Technical fit strong, domain "informed outsider", sales owner undecided, non-compete and Dayforce agreement unreviewed, 2/7 gates (10). |

5PM result: 0 GREEN, 2 RED (Price, Market), 3 AMBER. The brief's strict rule says STOP on RED, and Market and Price are RED. The idea does not clear the 5PM filter as stated. It is carried into scoring for completeness and treated as a capped-downside test, not a build.

## 2. Nine-Factor Scoring Sheet

| Factor | Weight | Score (0-1) | Weighted | Evidence source and rationale |
|---|---|---|---|---|
| PMF (includes 5PM pass and MPA %) | 18 | 0.40 | 7.20 | 05 (problem: NEEDS MORE EVIDENCE, 3/6 gates, WTP adjacent, no customer language) and 08 (solution: TEST IT, 4/6, value prop CLEAR, "no source shows buyers pay for evidence"). 5PM is not passed, and MPA is a shadow pilot, not a finished service. A pilot-ready concept is the only reason this is not lower. |
| Clarity | 16 | 0.55 | 8.80 | 08 (value prop CLEAR, wedge and autonomy ladder specific), 05 (persona CLEAR, but no customer language), 10 (domain "informed outsider"). Who and what are well defined. Price, volume and the format with the most pain (oral/practical vs written) are unknown. Drift to oral/practical is unverified (05). |
| Distribution | 16 | 0.30 | 4.80 | 04 (GTM PLAUSIBLE but reachability is the weak point, CAC gate fails, network does not reach buyers, 1-3 clients realistic vs 3-5 goal) and 01 (Prometric and Questionmark already bundle AI scoring into delivery platforms). 10: binding constraint, relationships cold, nobody owns sales, first pilot 9-12 months out (ASSUMPTION). No owned audience. Channels are identifiable (ATP, CLEAR, ICE, consultancies), which prevents a lower score. |
| Probability of Success | 14 | 0.35 | 4.90 | See PoS below (30%, Red). Factor score is PoS scaled against the Green band and then rounded down for the amount of UNKNOWN across 01-10. |
| Founder-Fit | 12 | 0.40 | 4.80 | 10 (PARTIAL FIT, 2/7 gates, domain INFORMED OUTSIDER, time CONSTRAINED, runway TIGHT, relationships cold, psychological UNCERTAIN). Strong evals and grader skills, but the founders flag scoring as commoditizing (10, 01). The non-compete risk is unresolved (10, 07). Quarterly Founder Retreat: not scheduled (not in any input). |
| Moat | 10 | 0.25 | 2.50 | 03 (WEAK today, 2/5 gates, MODERATE potential). Accuracy is not a moat, the lock-in claim "changing vendors forces revalidation" is UNKNOWN, the cross-program data moat is a hypothesis, and clients own outputs. 08: switching MARGINAL. User-investment lock-in: WEAK now, MODERATE potential. |
| Scale Path | 5 | 0.25 | 1.25 | 06 (scalability MODERATE-to-LINEAR, concentration 20-33% per client) and 02 (MODERATE-TO-LOW CEILING, $100K-$300K ARR niche). The autonomy ladder is a clear stair path (00, 08), but the market caps it. |
| Cash-Flow Durability | 5 | 0.45 | 2.25 | 07 (base case about $3.25K MRR and about $1K/mo profit at month 24, stress resilience FRAGILE, break-even SLOW) and 06 (revenue quality MODERATE, annual program fee, retention REGULAR per 08, margin 55% cash and thin with founder time). Recurring annual cycles help, but 3-5 clients means high concentration risk. |
| Capex/Burn | 4 | 0.70 | 2.80 | 07 (capped downside about $10K, LLM cost trivial at about $0.04-0.15 per response, zero-revenue runway about 12 months). Dev cost is about zero. Burn is low, but the full $10K budget is about $830/mo, above the €300/mo target, and a SOC 2 requirement would exceed the budget (07). |

COMPOSITE SCORE: **0.39** (sum of weighted = 39.3 / 100). Threshold 0.85. **Verdict: RETRY.**

The score is not close to GO. Even if every Amber factor were raised by 0.15 on evidence, the composite would stay around 0.55.

## 3. Probability of Success

**PoS: 30% (Red, below 0.40).**
Rationale: the technology is easy, but the three things that decide success (WTP for evidence and sign-off, access to buyers, price above commodity scoring) are all UNKNOWN or adverse. A funded entrant (Prometric Finetune Score) is already live (01). Part-time founders cannot reach a trust-critical buyer group and have no seller (04, 10). The market is a niche of about $7.5M TAM (02). On the favorable side, NCCA's human-oversight guidance matches the human-first design (03, 04, 09), and downside is capped at about $10K (07).
Interpretation: 30% is the chance of landing 3-5 paying clients in 12 months. The chance of landing 1 paid pilot is higher (roughly 45-55% if 10-15 buyer conversations happen, ASSUMPTION), but a pilot alone does not meet the goal.

## 4. Sanity Gate

| # | Check | Y/N | Source and note |
|---|---|---|---|
| 1 | Founder can state customer, pain and WTP in one sentence (Clarity Gate) | N | Customer and pain yes (00, 05); WTP is unproven, "ADJACENT BUDGET" (05, 08). |
| 2 | Distribution channel identified | N | Venues named (ATP, CLEAR, ICE) but no route to buyers, no seller, network does not reach credentialing (04, 10). |
| 3 | Non-dev burn at most €300/mo | N | Cash budget under $10K over 12 months is about $830/mo, and a psychometrician cost (ASSUMPTION $300 per client per month) is not yet covered by revenue (07). |
| 4 | Founder time at most 20h/wk | N | Each founder 20-30 hrs/wk (00). Delivery time costed drops margin from 65% to 41% (07). |
| 5 | At least one named buyer persona | Y | Persona CLEAR (05); program director or credentialing staff at mid-size NCCA/ISO 17024 certifiers (04, 06). |
| 6 | Customers already pay for similar outcomes | N | Humans are paid for rating and incumbents sell AI scoring, but no verified paying certification customer or price found (01 Gate 2 fail, 02, 05). |
| 7 | Functionally narrow use case | Y | Second-rater slot only, never cut scores or pass/fail (00, 08). |
| 8 | Expands laterally or vertically post-MVP | Y | Autonomy ladder and cross-program calibration (00, 06). Expansion market is small (02). |
| 9 | Validation-first: landing page, waitlist, at least 10 prospect interviews | N | None done. Every digest recommends 8-15 buyer conversations before building (02, 05, 06, 08, 10). |
| 10 | MPA defined and measurable (under 15 min to first win) | N | MPA is a shadow pilot on client historical data; time-to-value SLOW (08). Not a 15-minute win. |

Gate result: 3 Y, 7 N. All must be YES, so the gate FAILS. N items: 1, 2, 3, 4, 6, 9, 10.

## 5. Revenue Stairs

| Stair | Scope | Channel | Revenue (ASSUMPTION unless noted) | Trigger to next |
|---|---|---|---|---|
| #1 Paid shadow pilot (months 0-9) | Retrospective shadow scoring on a client's historical double-rated data, with agreement, drift and subgroup fairness pack, psychometrician-reviewed (08 MPA) | Warm outreach to 10-15 mid-size certifiers, psychometric consultancies, ATP (Feb 2027, tentative) and ICE (04, 10) | $3K-$8K per pilot, 1-2 pilots (06, 07) | 1 pilot client completes with agreement evidence and accepts a year-1 second-rater proposal at a fixed fee. |
| #2 AI second rater, annual program fee (months 9-18) | Human first rater, AI second rater, adjudication on disagreement, evidence pack per cycle, named psychometrician sign-off (00) | Referrals from stair #1 clients, consultancy channel, conference talks (04) | About $8K-$15K per client per year, 3-5 clients is about $30K-$75K ARR; base case about $3.25K MRR by month 24 (07) | Client writes the scoring method into its validity file or accreditation filing, and renews after a second cycle (03). |
| #3 First rater with human sampling, oral/practical formats (months 18-36) | Higher autonomy, oral and practical exams where examiner shortage is the real pain (05, 06) | Accreditation-file case studies, vendor partnerships (03) | About $25K-$31K per client per year (06) in the modeled client, ceiling about $100K-$300K ARR across the niche (02) | Needs 10 clients for a minimum-salary tier; 32 for market-rate, above the serviceable universe (07). |

Note: no stair supports two market-rate salaries. Treat this as a capped-risk test or a side business unless pricing, volume or formats beat the base case (07).

## 6. 3H / 3L Metric Radar

| Metric | Status | Basis |
|---|---|---|
| High Touch | HIGH by design | Named psychometrician sign-off and per-cycle review (00, 06). Also a cost and time constraint (07, 10). |
| High Intent | LOW today (UNKNOWN) | No buyer-voiced pain or waitlist found (05). Intent is only indicated by NCCA guidance (09). |
| High Retention | MODERATE potential | Annual cycles and evidence history (06, 08 "Retention REGULAR"). Switching cost unverified (03). |
| Low Churn | UNKNOWN | No data. Texas trust backlash and model-version re-validation are risks (09, 06). |
| Low Payback | AT RISK | CAC payback gate fails on long sales cycles (04, 06). Cash payback fine on paper, slow in time. |
| Low Refunds | UNKNOWN, risk if accuracy disputes | Rescore and dispute risk if AI scores are challenged (08 Texas rescores). Human-first design mitigates. |

## 7. Bootstrapper Reality Check

Can this be self-funded to profitability? **Technically yes at tiny scale, practically no as a founder income.** Downside is capped at about $10K and zero-revenue runway is about 12 months (07), but the base case yields about $1K/mo profit by month 24 and cannot fund either founder. It is a cheap experiment with a small niche ceiling, not a cash cow yet.

## 8. Calibration Notes and Biggest Evidence Gaps

1. The score is dominated by UNKNOWN, not by disproof. The cheapest updates are 10-15 buyer or consultancy conversations (price, volume, who signs), a named psychometric advisor, and a legal read on the non-compete and Dayforce agreement.
2. Factors most likely to rise on evidence: PMF, Clarity, Distribution and PoS (a warm intro channel or a letter of intent could add 0.10-0.15 to composite).
3. Factors unlikely to change: Market (about $7.5M TAM) and Scale Path, which cap the idea regardless of validation.
4. Beachhead drift (02, 05): written second-rating at "licensing bodies" may be the wrong target. Private NCCA/ISO 17024 certifiers, oral/practical formats, and consultancy channels fit the evidence better. Avoid HR certifications (non-compete).

## BOTTOM LINE

Composite 0.39 against a 0.85 threshold, so RETRY with PoS 30%. The honest answer: this is a cheap test of whether credentialing bodies will pay about $15K a year for accountable evidence and sign-off, not yet a business. Next 7 days: (1) book a legal review of Katya's non-compete and Justin's Dayforce agreement; (2) list 30 NCCA/ISO 17024 certifiers and psychometric consultancies and request 10-15 conversations on price, volume and who signs; (3) identify and approach one named psychometrician advisor for sign-off credibility and intros.
