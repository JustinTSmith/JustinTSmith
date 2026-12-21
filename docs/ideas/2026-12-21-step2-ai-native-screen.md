# Idea screen, step 2: AI-native service screen

Dec 21, 2026. Input: step 1 one-pager (diagnostic-led AI deployment for professional services). Tags: FACT (sourced or stated by founders), ASSUMPTION (needs verification), UNKNOWN.

## What changed

The step 1 direction failed this screen:

- **Gate 2:** in professional services the work is done by in-house staff, not bought from outside (FACT, founders). The model wants work that's already outsourced, so you replace a vendor and the buyer's behavior doesn't change.
- **Gate 4:** neither founder has accounting or law domain fluency (FACT, founders).
- **Option B, HR assessment scoring,** is blocked: HR and HCM work falls under Katya's non-compete (FACT, founders).

The reframe: the founders' real domain is measurement, meaning turning expert human judgment into reliable, defensible scores (psychometrics), plus models that learn from expert raters (RL). Two markets buy that outside HR. Founders chose to explore both in parallel.

**Condition on running two paths:** discovery runs in parallel, but there's one build, a grader calibrated to expert raters, and a decision date at week 8.

## Path 1: AI-native scoring for credentialing and licensing bodies

**Adjusted idea:** a finished, defensible score for each constructed response (essays, oral exams, practical exams), delivered to certification and licensing bodies and priced per response. A psychometrician signs off on scoring quality. Katya's reward model is calibrated to expert raters, and each delivery includes a validity and fairness evidence pack.

**Verdict: PASS TO PIPELINE.** No red on gates 1, 2, 3, 9 or 10.

| # | Gate | Color | Evidence |
|---|---|---|---|
| 1 | Outcome, not copilot | 🟢 | A finished score and report per response (ASSUMPTION on buyer acceptance) |
| 2 | Four-trait market | 🟢🟡 | Human raters already contracted per scoring session (ASSUMPTION). Low judgment per item, high overall. Testing standards and accreditation raise the bar (FACT: the Standards for Educational and Psychological Testing and ISO 17024 exist). Spend size UNKNOWN |
| 3 | Where to play / Altman test | 🟡 | Raw scoring commoditizes as models improve. The moat has to be validity, fairness and defensibility evidence, which gains value under scrutiny. Big programs may already use incumbents' autoscoring, so the gap is likely mid-size bodies (ASSUMPTION) |
| 4 | Three fluencies | 🟡 | Psychometrics transfers. No credentialing network. Model fluency strong. Operational rigor UNKNOWN |
| 5 | Human interface, product leverage | 🟢 | One psychometrician oversees many responses, so revenue doesn't track rater hours |
| 6 | Variance | 🟢 | Agreement between human raters is the standard bar, and it's measurable |
| 7 | Early demand trap | 🟢 | Cap at 2 to 3 pilot programs |
| 8 | Pricing | 🟢 | Per response, priced against human rater cost |
| 9 | COGS from day one | 🟡 | UNKNOWN. Model cost per response is likely small. Psychometrician time is the main cost |
| 10 | AI operating leverage | 🟡 | 50%+ gross margin is plausible if human review drops to sampling (ASSUMPTION) |
| 11 | Build, don't buy | 🟢 | Building |
| | Non-compete | 🟡 | Assessment language in Katya's agreement may reach this. A lawyer must confirm |

## Path 2: expert-calibrated evals and RL environments for AI builders

**Adjusted idea:** finished graders, eval sets and RL environments for AI labs and AI product companies, calibrated to expert raters and priced per environment or per graded set. Katya owns the reward design and Justin owns the eval harness.

**Verdict: PASS WITH CONDITIONS.** It's borderline: gate 3 leans red, and there's no regulatory moat.

| # | Gate | Color | Evidence |
|---|---|---|---|
| 1 | Outcome, not copilot | 🟢 | A finished environment or eval set |
| 2 | Four-trait market | 🟡 | Labs already buy from vendors (ASSUMPTION). Judgment per task is high. No regulation 🔴. Spend is large (ASSUMPTION) |
| 3 | Where to play / Altman test | 🟡 leaning 🔴 | Demand grows with model progress, but the space is crowded with well-funded vendors, and labs bring the best work in-house (ASSUMPTION) |
| 4 | Three fluencies | 🟡 | AI is your domain. Access to lab buyers UNKNOWN |
| 5 | Human interface, product leverage | 🟡 | Custom one-off projects risk revenue tracking your hours |
| 6 | Variance | 🟢 | Grader agreement is measurable |
| 7 | Early demand trap | 🟡 | Labs want volume fast, so the risk of getting stuck doing it by hand is high |
| 8 | Pricing | 🟡 | Per unit, but under price pressure from contractor marketplaces |
| 9 | COGS from day one | 🟡 | UNKNOWN. Expert contractor time is the main cost |
| 10 | AI operating leverage | 🟡 | Depends on reusing the grader engine across clients |
| 11 | Build, don't buy | 🟢 | Building |
| | Non-compete | 🟢 | Low risk (ASSUMPTION) |

## How the paths fit together

Both sell the same engine: a grader calibrated to expert human raters. Lab work is the faster cash and gives you practice reps. Credentialing is the moat, because regulation makes defensibility worth paying for. If both survive week 8, lab revenue funds the slower credentialing sales cycle. If only one survives, the engine carries over.

## Top 3 kill risks and the cheapest tests

1. **The non-compete covers psychometric assessment.**
   - Test: a lawyer reads Katya's non-compete and Justin's Dayforce agreement. Under $1k, 1 week.
   - Kill path 1 if: assessment or testing work is named or plausibly covered.
2. **A frontier model with no tuning matches human raters, so scoring itself has no moat.**
   - Test: run a frontier model zero-shot on a public scored-essay dataset (for example, the ASAP essays) and compare its agreement to human-human agreement. 1 week, under $200 in API costs.
   - If zero-shot matches human agreement: scoring isn't the moat. Pivot path 1 to selling validity and fairness evidence, and judge path 2 on environment design alone.
3. **No buyer access.**
   - Test: 10 calls per path. Credentialing buyers come through testing industry associations; lab buyers come through Katya's network.
   - Kill a path if: fewer than 2 commit to a paid pilot by week 8, or lab buyers only want volume at contractor rates.

## Handoff blocks for the pipeline

**Path 1**
- Adjusted idea: AI-native constructed-response scoring with a validity and fairness evidence pack
- Buyer: mid-size certification and licensing bodies
- Deliverable: a scored response with a report, signed off by a psychometrician
- Pricing unit: per scored response
- First wedge: one exam type (written constructed response) at 1 or 2 bodies
- Key assumptions: rater work is already contracted out; buyers accept AI scoring with human oversight; the non-compete doesn't apply
- Unknowns: spend per program, incumbents' coverage of mid-size bodies, sales cycle length

**Path 2**
- Adjusted idea: expert-calibrated graders and RL environments for AI builders
- Buyer: AI labs and AI product companies with post-training teams
- Deliverable: an RL environment or eval set with a calibrated grader
- Pricing unit: per environment or per graded set
- First wedge: one environment type where expert judgment is scarce
- Key assumptions: labs buy outside environments at above-contractor margins; the founders can reach buyers
- Unknowns: competitor pricing, how fast labs bring the work in-house
