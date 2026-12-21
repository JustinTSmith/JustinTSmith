# Bootstrap Oracle Scoring: Expert-Label Reliability and Calibrated Graders for AI Builders

Mode: scoring-only (sub-skill). No new research. Evidence is the digests of reports 01-10 plus 00-brief. Most inputs are ASSUMPTION or UNKNOWN, so scores are conservative. Scores are 0-1; composite = sum(weight x score) / 100.

Report key: 01 competitor, 02 market size, 03 moat, 04 GTM, 05 problem, 06 business model, 07 financial, 08 solution, 09 timing, 10 founder fit.

## STEP 1: 5PM Filter

| Gate | Verdict | Evidence | Source |
|---|---|---|---|
| Problem (important AND urgent?) | AMBER | Technical problem is well sourced (label error, rater disagreement). Pain rated MODERATE, urgency SITUATIONAL, hair-on-fire LUKEWARM. No buyer-voice evidence. | 05, 09 |
| Purchaser (budget-holder exists?) | AMBER | Budgets exist adjacent (expert-data spend is huge), but no named budget-holder for standalone reliability work. Persona clear for labs, vague for AI product companies. Labs are internalizing. | 05, 01, 04 |
| Price (enough to sustain?) | AMBER | Assumed $8-15k audit, $20-45k grader, $3-8k/mo retainer, all untested. Year-one base about $55k revenue. Does not cover two market salaries, but covers cash costs. | 06, 07 |
| Market (>= EUR 10M TAM?) | AMBER (soft pass) | Bottom-up TAM about $24M (range $12-45M), SAM about $8.4M, TRM about $300K. Low confidence. TRM fails the $500K gate. | 02 |
| Personal-fit | AMBER | Technical match strong. No seller, sales owner undecided, runway unknown, non-compete unreviewed (potential deal-breaker). | 10, 00 |

5PM overall: no gate is RED, so the idea technically advances. No gate is GREEN either. All five rest on indirect or assumed evidence. Treat this as "advance to a cheap test only", not as a validated pass.

## STEP 2: Scoring Sheet

| Factor | Weight | Score | Weighted | Evidence source and rationale |
|---|---|---|---|---|
| PMF | 18 | 0.40 | 7.20 | 05 + 08. Problem verdict NEEDS MORE EVIDENCE (4/6 gates, soft passes). Solution verdict TEST IT (3/6 gates), fit ADJACENT, no buyer pull. 5PM has no green gates. MPA is shippable (manual audit) but untested. |
| Clarity | 16 | 0.50 | 8.00 | 05 + 08 + 10. Offer is clear (audit, then grader, then monitor) and the output is a tangible artifact. But the buyer is unclear (lab vs AI product company vs data vendor), the purchase trigger is unevidenced, and the three-stage wedge is too much for the team. Beachhead drift flagged in 02, 04, 10. |
| Distribution | 16 | 0.35 | 5.60 | 04 + 01. GTM PLAUSIBLE (5/6) but CAC, sales cycle and close rate are UNKNOWN. Warm network of researchers, not mapped to budget holders. No owned audience. Nobody sells. Free diagnostic plus public mini-audits is a sensible path but all assumptions. |
| PoS | 14 | 0.30 | 4.20 | All reports. Estimated PoS 0.30 (Red). See below. |
| Founder-Fit | 12 | 0.50 | 6.00 | 10. PARTIAL FIT (4/7, three provisional). Strong technical and psychometric background. No sales, no credentialing or lab-vendor practitioner history, runway and tempo unknown, legal clearance pending. No retreat scheduled (unknown). |
| Moat | 10 | 0.20 | 2.00 | 03. WEAK, near NONE at launch (2/5 gates, red flag). Method is public. Lock-in only via an embedded retainer and drift baselines, not yet built. Vendor-neutrality is a real but fragile angle. |
| Scale Path | 5 | 0.30 | 1.50 | 06 + 02. Scalability LINEAR, capacity about $250-375K/yr for two part-timers, ceiling $100K-$1M ARR, needs hiring beyond $400K. Stairs exist on paper (audit, grader, retainer) but only if audits convert. TAM under EUR 100M. |
| Cash-Flow Durability | 5 | 0.40 | 2.00 | 07 + 06. Revenue quality FRAGILE, client concentration (each of 3-5 clients is 20-33%), episodic audits. Retainer tier could improve this but is unproven. Cash flow NEUTRAL, stress resilience FRAGILE. |
| Capex/Burn | 4 | 0.80 | 3.20 | 07. Fixed cost about $430/mo (slightly above the EUR 300 guide) plus about $2.8k one-time legal. Fits under $10k budget. Dev cost about 0. Not 0.9+ because burn is above the guide and SOC 2 or security review cost is UNKNOWN (03). |

**COMPOSITE SCORE: 0.397 (39.7 / 100). Threshold is 0.85. Output: RETRY.**

Arithmetic: 7.20 + 8.00 + 5.60 + 4.20 + 6.00 + 2.00 + 1.50 + 2.00 + 3.20 = 39.70.

Sensitivity: even if every uncertain factor scored 0.2 higher (except Capex/Burn, capped at 1.0), the composite would be about 0.60, still RETRY. The gap to GO is structural (no demonstrated buyer, no moat), not a rounding issue.

### Probability of Success

**PoS = 0.30 (Red, below 0.40).**
Rationale: a business that earns revenue and practice reps is likely (low cost base, strong technical match, hot parent market, 09 and 07). A business that reaches 3-5 paying clients in 12 months is much less likely. No evidence yet that anyone pays an outsider for a standalone audit (05, 06, 09), nobody on the team sells (10), the moat is weak (03) and funded vendors can bundle QC (01). The non-compete is a binary legal risk (10). Downside is small (07), which is why PoS is not lower. Reaching 0.40 or higher needs 1-3 paid pilots at tested prices.

## Sanity Gate

| Check | Y/N | Source |
|---|---|---|
| Founder can state customer, pain and willingness to pay in one sentence (Clarity Gate) | N | 05, 10. Customer and trigger are unclear (lab vs product company), and willingness to pay is unevidenced. |
| Distribution channel identified (not "build it and they will come") | Y (partial) | 04. Warm network plus free 50-item diagnostic plus public mini-audits. Not tested. |
| Monthly non-dev burn <= EUR 300 | N (marginal) | 07. About $430/mo fixed. Slightly above the guide. |
| Founder time <= 20h/wk | N | 00, 06. Each founder plans 20-30 h/wk within 3-4 months, above the guide. |
| At least one named buyer persona | Y (partial) | 05. Persona CLEAR for labs, VAGUE for AI product companies. No named individual buyers. |
| Customers already pay for similar outcomes | Y (adjacent only) | 01, 02, 05. Huge spend on expert data and QA, but no standalone reliability audit is sold. Adjacent, not direct. |
| Solves a functionally narrow use-case | Y | 08. Audit of an existing labeled set is narrow. The three-stage wedge is wider than advisable. |
| Expands laterally or vertically post-MVP | Y (on paper) | 06, 08. Audit, grader, retainer ladder. Unvalidated. |
| Validation-first: landing page, waitlist and >= 10 prospect interviews done | N | 05, 10. No customer conversations recorded. Recommended 8-12 conversations plus a paid pilot offer. |
| MPA defined and measurable (< 15 min to first win) | N | 08. MPA is "ship this month" for the audit, with time-to-value SLOW. Not near 15 minutes. |

Result: 5 Y (3 of them partial or adjacent), 5 N. Sanity gate FAILS (all must be YES).

## Revenue Stairs

All dollar figures are ASSUMPTIONS from 06 and 07; none are tested.

| Stair | Feature scope | Distribution channel | Trigger to next stair |
|---|---|---|---|
| #1 Audit | Manual reliability audit of an existing expert-labeled set or eval: agreement, rater drift, rubric ambiguity, noise floor, short report. Free 50-item diagnostic as lead-in. Assumed $5-15k. | Katya's lab and researcher contacts as design partners and referrers. Justin's client work. Targets applied-AI product teams and small lab eval teams first. | 2-3 paid audits with a measured outcome and one referenceable case study. |
| #2 Calibrated grader | Calibrated grader plus reliability report and gold set for the client's eval or RL loop. Assumed $20-45k. | Upsell to audit clients, since the audit reveals the grader need. Referrals. | Client asks for ongoing re-validation as models and rubrics change. |
| #3 Retainer | Continuous monitoring, drift baselines, human spot checks. Assumed $3-8k/month. This is the only plausible lock-in tier (03). | Existing grader clients. Public mini-audit content for inbound. | 3+ retainers, or a hire to lift the capacity cap (about $250-375K/yr part-time). |

Year-one range (07): about $10k conservative, about $55k base, about $160k optimistic. Sustained minimum-salary income only around month 18 in the base case.

## 3H / 3L Metric Radar

| Metric | Type | Rating | Basis |
|---|---|---|---|
| High Touch | 3H | HIGH (by design) | 06, 10. Founder-led, manual audit service. Touch is high but caps scale. |
| High Intent | 3H | UNKNOWN, leaning LOW | 05, 09. No unprompted buyer-voice evidence, no RFPs or job posts for this service. Pain described by researchers, not budget holders. |
| High Retention | 3H | LOW to MODERATE | 08. Retention EPISODIC. Retainer could lift it but is unproven. |
| Low Churn | 3L | UNKNOWN | 03, 06. Audits are one-off and fully portable. Churn is meaningful only for retainers, with no data. |
| Low Payback | 3L | MODERATE (cash), UNKNOWN (CAC) | 07, 04. Fixed costs about $430/mo, so one $5-8k audit covers a year of fixed costs. Time-loaded about $50/hr. Cash CAC unproven. |
| Low Refunds | 3L | UNKNOWN | No data. Reliability findings are subjective, so disputes over audit results are possible. |

Radar summary: touch is the only strong signal. Intent, retention and churn are the metrics the first 3 pilots must measure.

## Bootstrapper Reality Check

Can this be self-funded to profitability? **Y for cash costs, N for founder income.** Business-only break-even at about month 3 (base), but it cannot pay two salaries part-time (06, 07). It fits the stated goal of validation, not income.

## Key Gaps Driving the RETRY (evidence needed, not new research)

1. No evidence anyone pays a standalone price for a reliability audit (05, 06, 07, 08, 09). Fix: 8-12 buyer conversations and a paid pilot offer.
2. No named sales owner (10, 06). Fix: assign one this week.
3. Legal: Katya's non-compete and Justin's Dayforce agreement unreviewed (10). Fix: lawyer review before outreach.
4. Beachhead drift (02, 04, 10): the evidence favors applied-AI product companies and data vendors, with frontier labs as design partners.
5. No moat (03). Fix: convert audits to retainers and collect referenceable case studies within about 12 months.

## Bottom Line

RETRY at 0.397 composite with PoS 0.30 (Red). The downside is small and the technical fit is real, so this is worth a cheap paid-pilot test, not a build.
