# Expert-Label Reliability and Calibrated Graders for AI Builders: Founder-Business Fit

Research date: 2026-12-21
Founders: Justin and Katya (cofounders)
Stage: Idea (no customers, no product evidenced in the brief)
Business: Service that audits expert-labeled datasets and evals for reliability, delivers calibrated graders with a reliability report, then runs them continuously with human spot checks. Sold to AI labs and AI product companies in North America.

Evidence tags: FACT (sourced), ASSUMPTION (my inference), UNKNOWN (not in the brief, not researchable). Everything about the founders comes from the brief. I found nothing public about them and did not look further, because the brief gives no handles or URLs and I should not guess.

---

## FOUNDER-BUSINESS FIT SCORE

Overall fit verdict: **PARTIAL FIT**

| Dimension | Rating | Fit Assessment |
|-----------|--------|---------------|
| Domain Clarity | ADJACENT EXPERT (technical side); INFORMED OUTSIDER (buyer and procurement side) | Gap on buyer side. Method side is a match. |
| Distribution Access | ADJACENT ACCESS | Katya's lab and researcher network is the one real asset. Researchers are not always the budget holders. Gap. |
| Execution Tempo | UNKNOWN | Brief has no evidence either way. Not scored. |
| Time & Energy Budget | CONSTRAINED | 20-30 hrs/week each, only from month 3-4. Fits a services motion, not a heavy sales motion. |
| Financial Runway | UNKNOWN (provisional TIGHT) | Business cash is under $10k. Personal runway is not stated. |
| Relationship & Trust | TRUSTED (provisional, self-reported) | Katya's network is described as strong. Size and seniority are not stated. |
| Ambition Calibration | CALIBRATED | 3-5 paying clients in 12 months is sized to the resources. |
| Psychological Readiness | UNCERTAIN | Two cofounders is a plus. No other evidence. |
| Founder-Business Match | PARTIAL FIT | Strong technical credibility, weak and untested selling capacity, and one legal unknown. |

---

## VALIDATION GATES

| # | Gate | Result | Basis |
|---|------|--------|-------|
| 1 | Can describe customer pain in customer's own words | FAIL | No buyer conversations recorded in the brief. The pain is described in the founders' framing (reliability, drift, rubric ambiguity). UNKNOWN whether buyers use those words. |
| 2 | Can name 10+ contactable first customers | PASS (provisional) | Katya has a network of AI researchers and lab people. Not yet named or counted, so this rests on self-report. |
| 3 | 6+ months runway or revenue bridge | FAIL (unverified) | Cash cap under $10k. Personal runway and day-job status UNKNOWN. A services-first model is itself a revenue bridge, but nothing is sold yet. |
| 4 | Shipped something live in past 12 months | PASS (provisional) | Justin does eval harnesses and agent deployment. Katya builds graders and reward models. Nothing is named as live. |
| 5 | Time budget matches GTM motion | PASS | Consulting engagements and audits are part-time compatible. Selling is the exception, see Dimension 4. |
| 6 | Distribution access or concrete 90-day plan | PASS (provisional) | Katya's network. A 90-day plan is proposed below. |
| 7 | Fewer than 5 of 8 anti-pattern habits | UNKNOWN (counted as not passed) | No operating-habit evidence in the brief. |

**Gates passed: 4/7** (three of the four are provisional and self-reported). Assessment: significant gaps. Per the framework, do not build product until gates 1, 3 and 7 are resolved. For a services business "do not build" means do not build software beyond a demo audit. Cheap tests are fine.

---

## BUSINESS DEMAND PROFILE

What this business demands from its founders:

| Requirement | Level Needed | Founders' Level | Match? |
|-------------|-------------|-----------------|--------|
| Domain expertise | Credible mastery of rater reliability (agreement statistics, drift, generalizability theory) plus RL and reward-model practice. Fluency in how post-training teams actually use labels. | Katya: RL, reward models, graders (strong). Justin: evals and harnesses (strong). Shared psychometrics background from HR tech and leadership development, not testing practice. | Match on method. Gap on testing-practitioner credibility (brief says they are NOT credentialing/testing practitioners). |
| Distribution access | Direct line to post-training, eval and data-ops leads at labs and applied AI companies. | Katya's lab and researcher network. Justin's client-facing eval work (buyers unspecified). | Partial. Gap on proven buyer access (UNKNOWN). |
| Sales motion capability | Relationship and credibility sale with technical buyers. Pilot, then expand. | Neither founder sells. Sales owner undecided. | **Gap, highest priority.** |
| Time commitment | Part-time viable for audits and pilots. Continuous service needs reliable responsiveness. | 20-30 hrs/week each, from month 3-4. | Match for 3-5 clients. Gap beyond that. |
| Financial runway | Months to first revenue are unknown. Enterprise-adjacent sales cycles can be long (ASSUMPTION). | Under $10k business cash. Personal runway UNKNOWN. | Unverified. |
| Technical depth | High. Rare skill in this niche, and it is the part the founders have. | High. | Match. This is the asset. |
| Relationship depth | High trust. Labs share sensitive post-training data. | Self-reported strong with researchers and lab people. | Match, if verified and if it reaches budget holders. |

**Market-side facts that shape the demand profile:**

- FACT: The expert-data market is led by operators, not psychometricians. Surge AI was founded in 2020 by Edwin Chen, who worked on content moderation and data quality at Twitter, and is reported to have passed $1B revenue in 2024 without venture funding. Mercor's three cofounders are reported as school debate teammates who started from a hiring platform and moved into expert data. Scale AI grew from self-driving labeling into LLM data. ([Contrary Research on Surge](https://research.contrary.com/report/surge-ai), [Dealroom on Surge](https://dealroom.co/charts/surge-ai-deep-dive?theme=light), [TechCrunch on Mercor](https://techcrunch.com/2025/10/29/how-ai-labs-use-mercor-to-get-the-data-companies-wont-share/), [Sacra on Mercor vs Scale and Surge](https://sacra.com/chat/h/788a8536-fc24-4b8d-a389-3318e4f79b68)). Implication: the biggest competitors win on supply, speed and operations, not measurement science. A measurement-science founder pair is differentiated, but it is selling into a market where buyers have rewarded scale. Founder pedigree in psychometrics is not what these buyers have historically screened for (ASSUMPTION).
- FACT (secondary sources, vendor-adjacent): Labs reportedly pulled back from Scale after Meta's investment because of vendor-independence worries, are spreading work across more vendors, and may internalize core data operations while outsourcing narrow high-judgment work and outside checks. ([Sacra summaries](https://sacra.com/chat/h/f1122c63-1fb9-4fa2-8a20-0abd89b211da/), [Sacra on labs internalizing](https://sacra.com/chat/h/e066e780-b720-4458-ae4b-6dc1ad87823a/)). Implication: a small independent third-party auditor has a plausible role. An independent reliability check is a "narrow high-judgment, outside check" job. Treat as LOW CONFIDENCE. These are secondary analyses and I found no procurement detail.
- FACT: The method is publicly documented. Google's Chrome developer docs describe two-expert labeling, rubric hardening before labeling more, and agreement bands for judge calibration; Label Studio treats disagreement as a rubric-ambiguity signal ([Chrome docs](https://developer.chrome.com/docs/ai/evals/expert-judge), [Label Studio](https://labelstud.io/learningcenter/getting-started-with-llm-evaluation)). Implication: the basics are public. Founder credibility and depth, not secret method, is what buyers pay for. This links directly to the brief's self-assessed weak defensibility.
- UNKNOWN: How labs and applied-AI teams budget for third-party reliability audits. No source found. This is the largest market-side unknown and the first thing to test.

---

## DOMAIN CLARITY DEEP DIVE

**How the founders describe the problem** (from brief): "Measure and fix the reliability of expert human labels... inter-rater agreement, rater drift, rubric ambiguity analysis, generalizability theory."

**How customers describe the problem:** UNKNOWN. No buyer language is in the brief. Likely buyer phrasings to test (ASSUMPTION): "our grader disagrees with our experts," "our eval scores are noisy," "we don't trust this benchmark," "reward model is exploiting the rubric."

**Language gap:** UNKNOWN, probably a significant gap. The founders' vocabulary (generalizability theory, drift) is psychometric. Applied AI buyers speak in terms of eval noise, judge-human agreement and reward hacking. Translation will be the first job.

**Clarity source:** Personal professional experience on the method side (RL graders, eval harnesses, HR psychometrics). No customer conversations on the problem itself.

**Clarity verdict: ADJACENT EXPERT.** Both founders are close to the work: Katya builds graders and reward models, Justin builds evals and deploys agents. That is more than most would-be entrants have. But neither has run the buyer side of expert-label vendor procurement, and the brief states neither is a testing/credentialing practitioner or an AI-lab data-vendor practitioner. Expect 1-2 months of buyer discovery. A calibrated-grader deliverable on real client data would probably clarify more than another month of research (ASSUMPTION).

---

## DISTRIBUTION ACCESS ASSESSMENT

**Current distribution assets** (all self-reported in brief, none measured):

| Asset | Size/Reach | Overlap with Target Market | Value |
|-------|-----------|---------------------------|-------|
| Katya: AI researchers and people at AI labs | "Strong," size UNKNOWN | High overlap on the lab side, but researchers are not always the budget holders | Medium to High |
| Katya: HR/people leaders | Large, per brief | Low (not the target buyer), and "mostly off-limits" per the brief's non-compete note | Low for this idea |
| Justin: client-facing eval and agent-deployment relationships | UNKNOWN | UNKNOWN. Could be applied AI product companies. | Unknown |
| Owned audience (newsletter, social, content) | None stated | None | None |
| Community presence in eval/RL communities | UNKNOWN | UNKNOWN | Unknown |

**Distribution gap:** Three gaps. (1) Access to budget holders (post-training leads, data-ops or vendor-management owners), not only to researchers. (2) No stated public footprint, which matters because the method is public and credibility is the product. (3) No owner for outreach and follow-up.

**Time to close gap:** 2-4 months to turn warm contacts into 5-10 discovery conversations if one founder takes sales ownership now (ASSUMPTION). Building a public-credibility footprint (technical write-ups, a reliability benchmark teardown) is 3-6 months.

**Distribution verdict: ADJACENT ACCESS.** The brief's one real asset points at the right industry but not provably at the right role. The wedge also helps: auditing an existing dataset is a small, low-commitment first purchase. It suits warm-network selling.

**Concrete 90-day distribution plan (supports Gate 6):**
1. Days 1-14: Katya lists 30 named contacts at labs and applied-AI companies and tags each: researcher, eval lead, data-ops/vendor owner, other. Justin does the same for his client list. Count = Gate 2 evidence.
2. Days 15-45: 10 discovery calls. Goal is buyer language and the budget owner, not a pitch.
3. Days 30-90: Offer 2-3 free or heavily discounted audits (fixed scope, one dataset) in exchange for a named reference and permission to publish anonymized reliability findings. Convert to paid on the third.

---

## EXECUTION TEMPO ASSESSMENT

**8 Habits Scorecard:** No behavioral evidence in the brief. I will not guess. All rows UNKNOWN.

| # | Habit | Founder Pattern | AI-Native? |
|---|-------|----------------|-----------|
| 1 | Permission loops | UNKNOWN | ? |
| 2 | Polish as procrastination | UNKNOWN. Risk: a rigor-oriented psychometric culture can lean toward over-polishing reports (ASSUMPTION, generic). | ? |
| 3 | Meetings as default | UNKNOWN | ? |
| 4 | Structured waiting | UNKNOWN | ? |
| 5 | Planning over doing | UNKNOWN. The existence of a 4-step chain analysis before any customer contact is a mild flag, though it is the analysis process, not necessarily the founders' habit. | ? |
| 6 | Deck instead of demo | UNKNOWN | ? |
| 7 | Consensus before action | UNKNOWN. Two cofounders must agree. Sales ownership is still undecided. | ? |
| 8 | Hoarding until ready | UNKNOWN | ? |

**Anti-patterns present:** UNKNOWN / 8.

**Shipping history:** UNKNOWN. Skills imply prior shipped work (eval harnesses, agent deployments, graders) but nothing is named or dated.

**Tempo verdict: UNKNOWN.** One observable signal: the sales owner is "undecided" and neither founder currently sells. Leaving that open is the exact "structured waiting" pattern. It should be decided this week.

---

## TIME, RUNWAY & RISK PROFILE

**Time budget:**
- Hours/week available: 20-30 each, within 3-4 months (so less than that now). Combined 40-60.
- Day job: UNKNOWN (the brief's "not full-time" implies yes for at least one founder, and Justin has Dayforce history).
- Commitment horizon: 12 months to the go/no-go decision (stated goal).
- Competing obligations: UNKNOWN.

**Financial runway:**
- Months covered: UNKNOWN.
- Revenue bridge: the service itself. Audits and graders are billable work, so the business can be its own bridge if the first client closes quickly.
- Minimum monthly income: UNKNOWN.
- Safety net: UNKNOWN.
- Business cash: under $10k over 12 months. ASSUMPTION: this covers tooling, API/compute costs for grader runs, and a small legal review, but not hiring a salesperson or buying much paid acquisition. Compute for running calibrated graders on client data may be pass-through, which needs to be priced in.

**Match with business timeline:**
- Estimated time to first revenue: ASSUMPTION 3-6 months from start of outreach, given warm network, a small first purchase (audit) and an unknown buying process. LOW CONFIDENCE, no sourced sales-cycle data.
- Estimated time to ramen profitable: UNKNOWN. Depends on price points. The brief gives none.
- **Runway covers it?** UNKNOWN. 3-5 clients in 12 months is achievable on the stated time if sales gets an owner. It is not achievable with sales still unowned (judgment).

---

## RELATIONSHIP & TRUST ASSESSMENT

**Market presence:**
- Known in the target market? UNKNOWN. Katya is described as having a strong network with AI researchers. Nothing about public reputation.
- Published content in this space? UNKNOWN.
- Community standing: UNKNOWN.
- Conference/event presence: UNKNOWN.

**Warm network overlap:**
- Buyers accessible through warm intros: UNKNOWN count. Target for Gate 2 is 10+.
- Partners/influencers accessible: UNKNOWN.
- Competing founders' network advantage: stronger in relationships with labs for the incumbents. Mercor, Surge and Scale already serve the big labs (FACT, sources above). A small newcomer's edge is independence and measurement credibility, not network size.

**Trust verdict: TRUSTED (provisional).** Trust is high-stakes here because labs share sensitive post-training data. Independence is a selling point. Two cautions: the same sources suggest security incidents at a competitor (reported March 2026 Mercor breach, unverified, per Sacra summary) have raised security scrutiny, so the founders should expect security questionnaires and NDAs early, which is a hidden time cost. And a trusted contact who is a researcher may be unable to sign a purchase.

---

## AMBITION CALIBRATION

**Founders' stated goal:** 3-5 paying clients with measured outcomes in 12 months, then decide whether to go all in. The service is also intended to fund a slower credentialing-scoring business.
**Market opportunity:** Not researched here. Out of scope for this dimension.
**Resource reality:** About 40-60 combined hrs/week from month 3-4, under $10k cash, no sales owner.

**Calibration verdict: CALIBRATED.** The goal is modest and measurable and does not need venture scale. Two cautions. First, the brief positions this as a funding vehicle for a different business, which creates a "side-quest" risk: half-commitment from founders and clients who sense the service is not the main thing (ASSUMPTION). Second, "unless buyers pull strongly" is a good rule, but it needs a number written down in advance, for example: 2 paid pilots within 6 months and one repeat purchase.

---

## PSYCHOLOGICAL READINESS

**Resilience signals:** None in the brief.
**Support system:** A cofounder. Beyond that, UNKNOWN.
**Psychological risks (the two this setup is most exposed to, ASSUMPTION based on the structure, not on any observed behavior):**
1. External validation seeking and consensus-before-action, with two partners and an undecided sales owner. Decisions can stall.
2. Comparison anxiety against funded vendors with thousands of experts and nine-figure revenue (FACT, sources above), which can push toward the crowded RL-environment path the brief wants to avoid.

**Readiness verdict: UNCERTAIN.** Untested, no red flags.

---

## FOUNDER-BUSINESS FIT MATRIX

| Business Demands | Founders Have | Fit | Priority to Close Gap |
|-----------------|--------------|-----|----------------------|
| Measurement and grader expertise credible to post-training teams | Katya: RL, rewards, graders. Justin: evals and harnesses. Shared psychometrics-adjacent background. | Match | n/a |
| A seller who can run discovery calls and close pilots | Nobody currently sells. Owner undecided. | **Gap** | **High. Decide within 7 days.** |
| Access to budget holders at labs and applied-AI firms | Katya's network (researcher-heavy), Justin's clients (unspecified) | Partial gap | High. Map network by role (plan above). |
| Buyer-language clarity (what the buyer calls this pain) | None yet | Gap | High. 10 discovery calls. |
| Legal freedom to operate | Katya's non-compete (HR/HCM) not yet reviewed. Justin's Dayforce agreement under legal review. | **Unknown, potential deal-breaker** | High. See below. |
| Time for a continuous-service tail | 20-30 hrs each from month 3-4 | Partial | Medium. Cap the number of continuous clients. |
| Security and trust posture for sensitive lab data | Nothing stated | Gap | Medium. Prepare a one-page data-handling statement before the first call. |
| Defensibility beyond the method | Self-assessed weak | Gap | Medium. Accumulate proprietary reliability benchmarks across clients, subject to client permission. |

**Legal exposure (the deal-breaker candidate):** The brief says HR/HCM work is barred by Katya's non-compete and that scope is unreviewed. This idea targets AI builders, not HR, so it should sit outside an HR/HCM restriction. That is an ASSUMPTION, since the real clause may be broader (for example covering any product that uses employer-derived methods, or any "competing" business of the employer). Three specific risks to ask a lawyer about: (1) does the clause reach psychometric or assessment methods themselves, since the shared background is HR-tech psychometrics; (2) any IP or confidential-information clauses covering methods or data derived at the employer; (3) the clause's enforceability where Katya lives, since non-compete law in Canada and the US varies by jurisdiction and has been in flux (not researched here, UNKNOWN). Also avoid selling to HR-tech AI builders (for example an HR-assessment startup) until cleared, because that could blur the line.

**Asymmetric advantages:**
1. A founder who builds RL graders and reward models paired with a founder who builds eval harnesses and deploys agents. Most label vendors are operations businesses (FACT, sources above), so this combination is rare in the vendor field. It is not rare among AI labs themselves, which can hire this skill (the brief's own weakness note).
2. Warm access, if verified, to the people who feel the pain of noisy labels: researchers at labs.

**Critical gaps:**
1. No seller (close in days, not months).
2. Unverified buyer access and unknown buyer language (close in 6 weeks with 10 calls).
3. Unreviewed legal restrictions (close in 2-3 weeks with a lawyer, within a budget under $10k).

**Deal-breakers:** None confirmed. The non-compete is a potential one until reviewed.

---

## ALTERNATIVE BUSINESS ASSESSMENT

Overall fit is PARTIAL, so this section applies.

**Founders' strongest assets (from the brief):**
1. Grader and reward-model construction plus eval harness engineering.
2. Access to people at AI labs and researchers.
3. Measurement-science vocabulary and a psychometrics-adjacent background.

**Variations that match this profile better than the base idea (ASSUMPTION, to test, not research-backed):**
1. **Eval-reliability audit as a fixed-price productized offer for applied AI product companies** (those with expert-labeled evals in a specialized field such as legal, health or finance), not frontier labs first. Smaller buyers decide faster and are easier to reach through Justin's client-facing eval work than a frontier lab's vendor-management process.
2. **Independent "second opinion" labeling QA for labs**, positioned on the independence concern (FACT, secondary sources) rather than on method. Smaller scope, lower trust bar than running their training data.
3. **Public reliability teardown content** (anonymized audits of open benchmarks) as the distribution engine. It works around the lack of an owned audience and converts method-is-public from a weakness into proof of competence.

**What would need to change to make the original idea viable:**
1. Name a sales owner and a weekly outreach quota (for example 5 new conversations per week).
2. Legal review of both agreements before any outreach that touches methods derived from past employers, plus a decision on which buyers are off-limits.

---

## BOTTOM LINE

**Founder-business fit verdict: PARTIAL FIT**

The technical match is strong. The commercial match is unproven. The pair has the rare skills to build calibrated graders. They do not yet have a seller, verified access to budget holders, buyer-language clarity, or a legal green light. The biggest gap is selling, and it is fixable in days if one of them takes it. The legal unknown is potentially fundamental but also resolvable cheaply.

**The honest answer to "should I build this?":** Do not build software; sell one fixed-scope audit to a real buyer in the next 60 days, and let the answer decide whether this becomes a business or just a good consulting line.

**The biggest risk this founder pair faces:** Two technically excellent founders with no seller will spend months polishing a method that the market can already half-replicate in-house, and never test whether anyone will pay.

**Top 3 actions for the next 7 days:**
1. Name the seller (one founder, with a weekly outreach quota) and write down the kill/continue threshold: for example, 2 paid pilots in 6 months and one repeat purchase.
2. Book a lawyer review of Katya's non-compete and Justin's Dayforce agreement, with the specific questions above, and ask both founders to state their location for jurisdiction.
3. Each founder lists 30 named contacts by role (researcher, eval lead, data-ops/vendor owner), and the pair books the first 5 discovery calls.

---

## DIGEST (for orchestrator consumption)

**Founder-fit verdict:** PARTIAL FIT
**Validation gates passed:** 4/7 (three provisional and self-reported). Failing or unverified: Gate 1 (no buyer language, no customer conversations recorded), Gate 3 (personal runway unknown), Gate 7 (no habit evidence).
**Key findings:**
1. Technical match is strong. Katya (RL, reward models, graders) and Justin (evals, harnesses, agent deployment) are rare among label vendors, which are operations-led. Surge was founded by an ex-Twitter data-quality engineer and Mercor by school-friend cofounders (sourced). But the method is publicly documented (Google and Label Studio guidance), so credibility, not method, is the product.
2. The commercial side is the gap. Neither founder sells and the sales owner is undecided. Katya's lab network is self-reported, researcher-heavy and not yet mapped to budget holders. Distribution rated ADJACENT ACCESS. Tempo, runway and psychological readiness are UNKNOWN.
3. Legal unknown: Katya's non-compete (HR/HCM) and Justin's Dayforce agreement are unreviewed. The idea targets AI builders, so likely outside scope, but the psychometric method overlap and IP clauses need checking. Potential deal-breaker until reviewed.
**Beachhead drift:** DRIFTED (mildly). Brief targets labs and applied AI companies together. Evidence favors applied AI product companies first: faster decisions, reachable through Justin's client work, while labs are internalizing and concerned with vendor independence (secondary sources, low confidence).
**The honest answer:** Strong builders, no seller and unproven access; sell one fixed-scope audit within 60 days and name a sales owner this week, or this stays a method looking for a buyer.
