# Idea screen, step 3: AI product strategy

Dec 21, 2026. Input: step 2 (two paths, one grader engine). Tags: FACT, ASSUMPTION, UNKNOWN.

## The hard truth first

The shared engine, "a grader calibrated to expert raters," is the part that models will eat. Every frontier release makes zero-shot scoring better. If the business is the grader, it has a 12 to 18 month shelf life (the Bitter Lesson). Defensibility has to come from what sits around the grader: the evidence, the workflow it's embedded in, and the data it learns from.

So the real shared asset isn't a model. It's a **calibration and evidence method**: how fast you can take a new rubric to agreement with experts, prove it, and keep proving it. That's psychometrics applied to AI, and it's the one thing the founders do better than a generic AI team.

## Path 1: credentialing scoring

**The wedge (high-friction chore):** second-rater scoring of constructed responses. Programs often pay two human raters per response, plus adjudication when they disagree (ASSUMPTION, verify per program). Replacing the second rater is the smallest change with a clear payoff, and it doesn't touch the pass/fail decision.

**Where AI does the work:**
- Scores every response against the rubric, with a confidence value and rubric-level reasons
- Flags low-confidence, off-topic, suspected-cheating and AI-written responses for a human
- Runs fairness checks (score gaps across subgroups) on every batch
- Drafts the evidence pack: agreement statistics, drift, fairness results

**What stays human (never automated):**
- The psychometrician owns the validity argument and signs off each scoring cycle
- Cut scores and pass/fail decisions
- Rubric changes, adjudication of flagged responses and appeals
- The client relationship

**Autonomy ladder:**

| Level | AI role | Human role | Gate to move up |
|---|---|---|---|
| 0. Shadow | Scores alongside 2 human raters, not counted | Both human scores count | AI-human agreement at or above human-human on 500+ responses |
| 1. Second rater | Replaces the second rater | First rater plus adjudication on disagreement | 2 cycles with no fairness flag and no drift |
| 2. First rater | Scores everything | Humans review a sample plus all low-confidence responses | Client and psychometrician sign-off |
| 3. Sole rater | Low-stakes formats only (practice tests, formative) | Sample audits | Never for high-stakes decisions |

Level 1 is the commercial target for year 1. Large testing programs reportedly already use a similar check-score pattern (ASSUMPTION, verify), which helps the sale because it's a familiar model.

**Architecture:** start with a frontier model plus rubric and a few anchor examples, with a calibration layer that maps model outputs onto the program's score scale. No fine-tuning at first. Katya trains a reward model or small scoring model only when one program has enough adjudicated data, or when cost or data-residency demands it. Don't build scaffolding to fix today's model weaknesses; build the calibration and evidence tooling, which survives model upgrades.

**Defensibility claim:** once your scoring is written into a program's validity argument and accreditation file, switching vendors means re-validating. That's a real switching cost (stickiness, not a hard moat). It's backed by a growing library of adjudicated disagreement data across programs, which improves calibration speed for the next program. Watch-out: clients own their response data, so data-use rights must be in the contract from day one (ASSUMPTION that buyers will grant de-identified use).

**Learning-loop metric:** days to calibrate a new rubric to human-human agreement. Target: under 10 working days by program 3.

## Path 2: evals and RL environments for AI builders

**The wedge:** measuring and fixing the reliability of expert labels. Labs and AI product teams buy large volumes of expert judgments but rarely measure rater agreement, drift or rubric ambiguity well (ASSUMPTION). Psychometrics is the discipline built for exactly this. That's a sharper wedge than "we also build RL environments," which puts you up against well-funded vendors on their home turf.

**Where AI does the work:** generating task variants, drafting rubrics and graders, running agreement and drift analysis, detecting reward hacking in grader outputs.

**What stays human:** expert task authors, calibration panels, the final call on rubric ambiguity, client relationship.

**Autonomy ladder:** audit of an existing labeled set (human-led, AI-assisted) → calibrated grader delivered with reliability report → grader runs continuously with human spot checks.

**Defensibility claim:** weak. The method is the only edge, and labs can hire psychometricians. Treat path 2 as a cash and learning engine: it funds path 1's slower sales cycle and gives you reps on calibration speed. Don't treat it as the company unless a buyer pulls you there.

**Learning-loop metric:** same as path 1, days to calibrate a grader to target agreement, so the two paths sharpen one skill.

## How the paths combine

| | Path 1: credentialing | Path 2: AI builders |
|---|---|---|
| Role | The company | Revenue and reps |
| Moat | Embedded in validity argument, switching means re-validating | Method only |
| Sales cycle | Slow (ASSUMPTION: months) | Faster (ASSUMPTION: weeks) |
| Shared asset | Calibration and evidence method, one learning-loop metric | Same |

## Carry forward

- **AI wedge:** replace the second human rater on constructed-response exams (path 1). Measure and fix label reliability for AI builders (path 2).
- **Defensibility claim:** scoring embedded in the client's validity argument, so switching requires re-validation. Backed by adjudicated disagreement data and a calibration method that gets faster with each program. Path 2 has no moat of its own.

## Mistakes to avoid

- Selling "our grader is better than GPT." It won't be in 12 months.
- Fine-tuning before one program has enough adjudicated data.
- Letting AI touch cut scores or pass/fail decisions.
- Running path 2 as bespoke projects that eat all 20 to 30 hours a week.
