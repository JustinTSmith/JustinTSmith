# Expert-Label Reliability and Calibrated Graders for AI Builders: Moat Analysis

Research date: 2026-12-21
Stage: Idea (no product, no clients, neither founder currently sells)
Geography: North America. Budget: under $10k cash over 12 months. Founders: 20-30 hrs/week each within 3-4 months.

Tags: FACT = sourced (URL given). ASSUMPTION = my inference, challengeable. UNKNOWN = no evidence found, not guessed.

Research limits: arxiv.org was blocked in this session, so the arXiv papers below are cited from search-result summaries only (not read in full). Revenue and valuation figures for private vendors come from secondary sources (Sacra, Enterprise DNA, press) and conflict between sources. No lab hiring data or buyer interviews were available, so buyer-side claims are marked UNKNOWN or ASSUMPTION.

---

## MOAT REALITY SCORE

Overall defensibility: **WEAK** (close to NONE at launch; MODERATE is reachable only via two buildable moats, below)

| Dimension | Rating | Classification | Notes |
|-----------|--------|---------------|-------|
| User-Investment Lock-In | Weak today, Moderate potential | Buildable | Only works if the calibrated grader and longitudinal baselines live inside the client's training/eval loop. A one-off audit creates no lock-in. |
| Network Effects | None | Not applicable | No same-side or cross-side value from more clients. Cross-client data cannot be pooled (labs will not share data). |
| Data Moat | Weak | Weak / Buildable | Client data is confidential and cannot be reused. Only anonymized method-level learnings (which rubric patterns break, benchmark ranges for agreement by task type) accumulate. |
| Distribution Moat | Weak | Buildable | Katya's AI-researcher/lab network is a real warm channel, but personal, small, and not owned (no audience, brand, or listing). |
| Counter-Positioning | Weak | Weak | The "not an RL-environment vendor, a reliability layer" stance avoids head-on fights, but incumbents can add a QC/calibration line without cannibalizing anything. |
| Economies of Scale | None | Not applicable (incumbents have it, not you) | Large vendors have rater pools and volume. Bootstrapped service has none. |
| Regulatory/Compliance | None today | Buildable (but expensive) | Security posture is a gate to selling to labs (see Mercor breach), not a moat for you. SOC 2 cost/time for this team is UNKNOWN. |
| Relationship/Trust | Moderate | Weak (real but personal, non-scalable) | Strongest asset. Katya's lab network and Justin's client-facing eval work. Neither founder is a practitioner in AI-lab data vendors or credentialing, so trust is in them, not yet in a track record. |
| Process/Operational | Weak | Buildable | Audit-to-calibrate-to-monitor playbook compounds with reps. Takes 10+ engagements to be hard to copy. |

**Real moats (invest here)**: None today.
**Buildable moats (design for these)**: (1) Embedded-grader lock-in with longitudinal reliability baselines; (2) Trust/track-record in a narrow buyer niche (published, named, measured outcomes); (3) Operational playbook and anonymized benchmark corpus.
**Fake moats (stop claiming these)**: "The method" (psychometrics) as a moat. "Our expertise." "First mover in label reliability." "Our graders are better" (same foundation models as everyone). "Psychometrics background" (credentials are not a barrier: the methods are published and taught).

---

## STEP 1: MOAT LANDSCAPE (research findings)

### What the market looks like (FACT unless tagged)
- **Data/label vendors are large and growing, and they hold the lab relationships.** Scale AI took a 49% Meta stake in 2025; OpenAI and Google said they would stop working with it, and rivals reported demand spikes ([Sacra](https://sacra.com/chat/h/a512e496-06d8-4779-a4a3-4d3ab3a17aab), [Bloomberg](https://www.bloomberg.com/news/articles/2025-06-18/scale-ai-rivals-see-customer-demand-spike-after-meta-investment), [Nasdaq](https://www.nasdaq.com/articles/why-google-fleeing-scale-ai-after-metas-deal)). Mercor raised $350M at a $10B valuation in Oct 2025 ([TechCrunch](https://techcrunch.com/2025/10/27/mercor-quintuples-valuation-to-10b-with-350m-series-c/)). Surge is reportedly in talks at $25B and reportedly crossed $1B revenue with no VC ([Sacra](https://sacra.com/research/surge-ai-revenue-growth-valuation/), secondary source, treat as approximate). Handshake's AI-training ARR was estimated by Sacra at about $1.1B in April 2026 ([Sacra](https://sacra.com/research/handshake-indeed-for-data-labelers/)). Turing: $300M in 2024 per Sacra ([Sacra](https://sacra.com/research/turing-revenue-growth-valuation/)). Revenue figures for Scale conflict (Reuters $870M vs Sacra $1.5B for 2024), so all numbers are LOW CONFIDENCE.
- **These vendors already sell quality as a feature.** Scale describes multi-stage review, second solve, independent audit, and consensus rounds with at least three human touches per datapoint, and publishes autorater work ([Scale](https://scale.com/blog/building_autoraters_for_expert_level_reasoning_data), [Scale leaderboards](https://scale.com/blog/leaderboard)). I found no published agreement statistics (kappa/alpha) or calibration process from them. That gap is both an opening (nobody markets formal reliability) and a warning (buyers may not be demanding it).
- **Eval tooling is well funded.** Braintrust raised an $80M Series B at an $800M post-money valuation in Feb 2026 (ICONIQ), with customers named as Notion, Replit, Cloudflare, Ramp, Dropbox ([SiliconANGLE](https://siliconangle.com/2026/02/17/braintrust-breaks-80m-series-b-funding-round-become-observability-layer-ai/), [Axios Pro](https://www.axios.com/pro/enterprise-software-deals/2026/02/17/ai-observability-braintrust-80-million-800-million)). Labelbox runs human-evaluation leaderboards ([Labelbox](https://labelbox.com/guides/labelbox-leaderboards-redefining-ai-evaluation-with-human-assessments/)). Eval platforms own the workflow and data layer where a grader would sit.
- **Reliability tooling is commodity at the metric level.** Krippendorff's alpha, kappa and ICC are covered in free tools and docs ([Label Studio](https://labelstud.io/blog/how-to-use-krippendorff-s-alpha-to-measure-annotation-agreement), open-source EffiARA via [arXiv 2504.00589](https://arxiv.org/html/2504.00589v2)). MLflow publishes a guide on LLM-judge calibration against human labels ([MLflow](https://mlflow.org/articles/llm-judge-calibration/)). So the basic audit is a weekend task for a competent ML engineer. The differentiator would be rater models, generalizability theory, rubric diagnosis, and judgment, not the statistic itself.
- **The method is public.** A 2026 arXiv paper proposes psychometric rater models to fix unreliable human labels in AI pipelines ([arXiv 2602.22585](https://arxiv.org/html/2602.22585), from search summary only). Stanford's AI Measurement Science group publishes a textbook ([AIMS Lab](https://aimslab.stanford.edu/textbook/AI-Measurement-Science.pdf)). Other papers report expert-panel agreement in the kappa 0.64-0.74 range for rubric tasks and judges matching that baseline ([arXiv 2610.00609](https://arxiv.org/pdf/2610.00609), search summary only). The knowledge is diffusing into open literature and judges are approaching human agreement, which shrinks the "fix the label" premium over time (ASSUMPTION).
- **Security is a buying gate.** After the March 2026 Mercor breach, Meta paused work indefinitely, and Anthropic and Google were reported to have paused too ([TechCrunch](https://techcrunch.com/2026/04/09/after-data-breach-10b-valued-startup-mercor-is-having-a-month), [TechRepublic](https://www.techrepublic.com/article/news-meta-pauses-work-with-mercor-after-data-breach/), [TheNextWeb](https://thenextweb.com/news/meta-mercor-breach-ai-training-secrets-risk)). Labs hand training data to vendors reluctantly. A two-person bootstrapped shop handling a lab's proprietary labeled data will face security review (ASSUMPTION; SOC 2 requirements for a small consultancy are UNKNOWN).
- **In-house substitution risk.** I found no evidence that Anthropic or OpenAI employ psychometricians in human-data teams (searched; no result, which is not proof of absence). Labs and well-funded AI product companies hiring one or two measurement people is cheap relative to their budgets (ASSUMPTION; it matches the founders' own defensibility concern in the brief).

### What is UNKNOWN
- Whether any buyer pays a separate fee for reliability audits (no pricing, no buyer interviews found).
- Whether lab post-training teams treat label reliability as a problem owned by vendors (QC is the vendor's job) or by themselves.
- Switching costs and churn at Scale, Surge, Mercor, Braintrust (no churn data published).
- Whether any other firm already sells "psychometric audit of AI labels." I did not find one in these searches; a dedicated competitor sweep is for the competitor-analysis dimension.

---

## STEP 2: USER-INVESTMENT LOCK-IN ASSESSMENT

**Lock-in flywheel present?** PARTIAL (only in the "run continuously" tier; absent in the wedge audit)

**Stored value analysis:**

| What Users Build/Store | Current State | Switching Cost | Portability |
|-----------------------|---------------|---------------|-------------|
| One-off reliability audit report | Planned (wedge) | Low (a PDF; findings can be acted on by anyone) | Fully portable |
| Calibrated grader (prompt/model + rubric + thresholds) | Planned | Medium, if client owns and exports it; they will insist on owning it | Exportable (labs will demand it) |
| Longitudinal rater-drift and agreement baselines per task | Planned (continuous tier) | Medium-High: history cannot be recreated retroactively; a new vendor starts from zero | Exportable as data, but loses meaning without the method/context |
| Rubric versions and ambiguity-resolution log | Planned | Medium | Exportable |
| Grader embedded in the client's training/eval loop (reward signal, CI gate) | Absent | High if wired to RL training runs and regression gates | Locked-ish: re-validating a replacement grader is costly and risks changing model behavior |
| Team adoption | Absent | Low (buyer is a small post-training/eval team) | n/a |

**Free-tier lock-in assessment:** No freemium planned. A free "mini-audit" could work as acquisition (ASSUMPTION), but it creates zero stored value, so it is an acquisition tool, not a retention engine. Dual-purpose score: WEAK.

**Time to lock-in**
- Day 1: nothing; they have a report.
- Week 1: a calibrated grader on one dataset; fully portable.
- Month 1: grader validated against a held-out expert set; rubric revisions logged.
- Month 6+: grader wired into a training run or CI gate with drift baselines; replacing it means re-validating against months of history. This is the only point where switching costs become meaningful (ASSUMPTION).

**Lock-in verdict:** The wedge as described (audit, deliver grader, report) is a project business where each engagement ends with portable artifacts. Lock-in only appears if the continuous tier is sold from the first engagement and the grader sits inside the client's training or release loop. Design decision: price the audit as the entry to a monitoring retainer, not as the product. Caveat: labs and AI companies prefer to own artifacts and may refuse hosted dependencies (UNKNOWN).

---

## NETWORK EFFECTS ASSESSMENT

**Network effect type**: None.

Why not: a lab does not get a better calibration because another lab joined. Client data is confidential, so it cannot pool across clients (the Mercor breach shows how sensitive buyers are about this). "More clients = more revenue" is not a network effect. Could a data network effect be engineered? Only in weak form: anonymized, method-level benchmarks ("typical kappa by task type and rubric style") that improve with every engagement. That is a data asset, not a network effect, and clients may contractually block even that (UNKNOWN).

---

## DATA MOAT ASSESSMENT

**Data uniqueness**: Low. Client labels belong to the client. What the founders generate is meta-data: which rubric constructions produce disagreement, rater-drift patterns over time, and what calibration corrects them.
**Data defensibility**: Weak. The statistical methods are public, and anyone can run an agreement study on their own data. Meta-patterns from 5 clients would be anecdotes, not a dataset.
**Data compounding**: Only slightly. Each engagement improves your playbook, not a product that competitors cannot replicate.
**Data moat timeline**: Not meaningful within 12 months. Possible in 24+ months only with 15-30+ engagements and consent to use anonymized aggregates (ASSUMPTION; consent terms UNKNOWN).

---

## DISTRIBUTION MOAT ASSESSMENT

**Current distribution assets**: Katya's network of AI researchers and lab staff (FACT per brief, size and seniority UNKNOWN). Justin's client-facing eval/agent-deployment experience. No audience, no list, no content, no brand, no listings. Her HR/people-leader network is mostly off-limits (non-compete, unreviewed by lawyer) and is not a channel for this idea.
**Competitor distribution comparison**: Scale, Surge, Mercor, Handshake, Turing, Labelbox hold direct, multi-year lab relationships and procurement paths. Braintrust has a product-led developer motion with named customers. The founders have a warm network but no procurement standing.
**Distribution moat buildability**:
- 6 months: 1-2 pilots via warm intros (UNKNOWN whether any contact has budget authority).
- 12 months: 3-5 clients is the brief's goal. Publishing anonymized case studies with measured kappa/alpha improvements, plus one or two technical writeups on rater reliability for LLM graders, is the cheapest compounding channel (ASSUMPTION; zero cash cost, fits the budget).
- 24 months: "the reliability people" in a niche, if content and referrals compound.
**Channel lock-in**: None. No marketplace, no SEO history, no partnerships. A possible partnership route: integrate with eval platforms or data vendors as a subcontracted QC layer (UNKNOWN whether they would partner rather than build). Risk: partner becomes the competitor.

Founder fit warning: neither founder currently sells and sales ownership is undecided (FACT per brief). The relationship moat only functions if one person owns outreach.

---

## COUNTER-POSITIONING ASSESSMENT

**Incumbent vulnerabilities**: Data vendors earn revenue per labeled unit or per expert-hour (ASSUMPTION; Sacra describes 30-40% gross margins for the sector, [Sacra](https://sacra.com/t/data-labeling/)). An independent party that says "your vendor's labels are only kappa 0.5" is structurally awkward for vendors to offer on themselves, because it is an audit of their own product. That is a real, if modest, independence advantage: a third-party auditor is more credible to the buyer than the vendor's own QC. Possible counter-positioning: neutral, vendor-agnostic auditor across multiple data suppliers (labs use several vendors per [TheNextWeb](https://thenextweb.com/news/meta-mercor-breach-ai-training-secrets-risk) context, unverified detail).
**Pricing asymmetry**: Per graded set or per engagement against hourly/per-unit vendors and seat/usage SaaS. Not asymmetric in a way incumbents cannot match. Anyone can quote a project fee.
**Structural advantage**: Low overhead and no VC pressure let you take small, odd engagements that large vendors ignore. That is a cost-structure edge only against firms that will not serve small deals, not a moat.
**Risk**: Vendors can acquire or ship a "reliability report" feature. The independence angle is stronger if you never also sell labels.

---

## COMPETITOR MOAT COMPARISON

| Moat Dimension | Our Position | Scale AI / Surge AI | Mercor / Handshake / Turing | Braintrust / Labelbox |
|---------------|-------------|------------------|------------------|------------------|
| User Investment | Weak (portable audits); buildable via embedded grader | Medium-High: pipelines and rater pools tied to lab workflows (ASSUMPTION) | Medium: expert marketplaces and managed projects | High for eval platforms: datasets, experiments and traces live there |
| Network Effects | None | Weak: supply-side (rater pool) scale effects | Moderate: two-sided expert marketplaces (Mercor, Handshake have large expert supply) | Weak-Moderate: shared tooling, little cross-customer effect |
| Data | Weak | Strong on raw volume, but client-owned, so limited | Candidate/expert data is an asset (Handshake's student base) | Production traces and eval datasets per customer |
| Distribution | Weak, one warm network | Strong: direct lab contracts | Strong: multi-lab relationships (Mercor reported working with six of the Magnificent Seven per search summary) | Strong: PLG and VC-funded GTM |
| Counter-Position | Weak-Moderate: independence | n/a | n/a | n/a |
| Switching Costs | Low to Medium | Medium: reportedly some labs left Scale quickly after the Meta stake, which suggests switching costs among vendors are lower than assumed (FACT: OpenAI/Google moves per [Nasdaq](https://www.nasdaq.com/articles/why-google-fleeing-scale-ai-after-metas-deal)) | Low-Medium: Meta paused Mercor quickly | Medium-High |
| Brand/Trust | Low (unknown names) | High but damaged by Meta tie (Scale) and breach (Mercor) | Mercor trust hit by breach | Braintrust has named startup customers |
| Regulatory | None | Security posture matters (SOC 2 etc. is UNKNOWN per vendor) | Mercor breach shows exposure | Standard enterprise certs (UNKNOWN specifics) |

**Who has the strongest moat in this market?** The large data vendors on direct lab relationships and rater supply, and eval platforms on workflow/data lock-in. Even they are fragile: labs left Scale within days of a single ownership event and paused Mercor after one breach, so lab loyalty is low and vendor trust is a moving target.
**Where are they vulnerable?** (1) Vendor conflict of interest in auditing their own quality; (2) neutrality and security trust events; (3) no published formal reliability methodology. These are gaps a small independent can exploit, but a gap is not a moat: it can be closed by one product announcement.

---

## MOAT TIMELINE

| Timeframe | Moat Status | Key Actions |
|-----------|-------------|-------------|
| Today | None. Method is public; trust is personal and untested. | Protect: client-owned-IP terms that still let you reuse anonymized method learnings. Resolve the non-compete scope first so no engagement is later challenged. |
| 6 months | 1-2 pilots; a documented audit playbook; first measured before/after reliability result. | Sell the continuous tier alongside the audit; get written permission for an anonymized case study. Assign one sales owner. |
| 12 months | 3-5 clients (the brief's goal), 2-3 published technical writeups, baselines running on at least 2 clients. | Wire graders into client loops (CI gates, reward-model evaluation). Track retention of the retainer, not project count. |
| 24 months | Possible: recognized niche reputation plus embedded graders at several clients and an anonymized benchmark corpus. | Consider vendor-neutral partnerships. Decide go-all-in only if clients renew without discounting. |

Requires scale: data benchmark corpus (about 15-30 engagements, ASSUMPTION). Does not require scale: trust/case studies and embedded-grader lock-in (a few clients suffice).

---

## STEP 3b: MOAT VALIDATION GATES

| # | Gate | Result | Reason |
|---|------|--------|--------|
| 1 | Real moat exists | FAIL | Nothing is rated Real. Relationship/trust is the strongest but is personal, untested, and Weak at best. |
| 2 | Lock-in mechanism identified | PASS | Specific: grader embedded in the client's training/eval loop plus longitudinal drift baselines (retainer tier). Caveat: only exists if the continuous tier sells. |
| 3 | Copy protection is real | FAIL | Honest answer to "what stops someone from copying this?" is mostly "nothing structural" beyond trust and speed to first references. |
| 4 | Buildable within 12 months | PASS | Case studies, published reliability writeups, and 2+ embedded graders are achievable in 12 months at near-zero cash. |
| 5 | Not temporary | FAIL | The primary current advantage (method expertise and warm intros) is eroding information asymmetry: methods are published and judges are approaching human agreement. |

**Gates passed: 2/5** (failing: 1, 3, 5). Under 3/5 is a RED FLAG per the framework: no durable defensibility today.

---

## MOAT RISKS

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|-----------|
| A data vendor or eval platform ships "calibration/reliability reports" as a feature (Scale, Surge, Labelbox, Braintrust have the clients and funding) | High | Medium-High (ASSUMPTION) | Stay vendor-neutral and independent; never sell labels; go deep on rater models and rubric diagnosis, not a metrics dashboard |
| Labs hire 1-2 in-house measurement people (the founders' own concern) | High | Medium (ASSUMPTION; no hiring evidence found) | Sell to teams that lack headcount (applied-AI companies, smaller labs); sell the ongoing audit function and the independent second opinion |
| Method knowledge diffuses; LLM judges reach human-level agreement, shrinking the "bad labels" problem | Medium-High | Medium-High (published papers show judge agreement near human baselines) | Move value toward drift monitoring and grader validity (construct validity), not label-fixing alone |
| Security/compliance gate blocks small vendor from handling lab data (post-Mercor-breach caution) | High | Medium-High (ASSUMPTION) | Work on client premises/tooling or synthetic/anonymized slices; get a security questionnaire answer pack ready; cost of SOC 2 is UNKNOWN and may exceed the $10k budget |
| Non-compete or Dayforce agreement claims dispute (HR/HCM scope) | High | UNKNOWN | Lawyer review before first client; keep this idea fully outside HR/HCM use cases |
| No one owns sales, so the relationship moat never converts | High | High (FACT: neither founder sells, ownership undecided) | Decide sales owner now; weekly outreach quota to Katya's lab contacts |
| Customers insist on owning graders and artifacts, killing lock-in | Medium | High (ASSUMPTION) | Charge for ongoing monitoring, drift detection and revalidation, not the artifact |

---

## MOAT-BUILDING STRATEGY

### Priority 1: Embedded-grader lock-in with longitudinal reliability baselines (user-investment)
- **Product decisions**: Sell audit-to-retainer as one offer. Deliver the grader with versioned rubrics, a held-out expert gold set, and scheduled drift checks (weekly or per training run). Integrate as a CI/eval gate or reward-signal check in the client's pipeline. Log every rubric change and recalibration so the history cannot be recreated by a replacement vendor.
- **Success metric**: Share of clients on a retainer after the first project (target at least 2 of the first 4, ASSUMPTION); number of client pipelines where the grader gates a release or training run; months of baseline history held.
- **Investment**: Time only. Mostly Justin's eval-harness and agent-deployment skill; Katya on reward-model/grader work. Roughly $0 to low hundreds of dollars for tooling (ASSUMPTION).
- **Timeline**: Meaningful after about 6 months of continuous operation per client.

### Priority 2: Track-record trust niche (relationship/trust and distribution)
- **Product decisions**: Pick one narrow buyer (for example, applied-AI teams using expert-graded evals in a regulated or professional domain, or smaller post-training teams) and publish measured outcomes. Negotiate case-study rights into the first contract. Write 2-3 technical posts on rater reliability for LLM-graded evals. Use Katya's lab contacts for referrals, not for broad outreach.
- **Success metric**: Named or anonymized case studies with quantified agreement gains; inbound or referral share of leads; time from intro to paid pilot.
- **Investment**: Time; under $1k cash (ASSUMPTION). Requires a decided sales owner.
- **Timeline**: First reference by month 6 to 9; compounding after 12 to 24 months.

### Priority 3: Independence plus anonymized benchmark corpus (counter-positioning and data)
- **Product decisions**: Position as the vendor-neutral auditor that never sells labels, and secure contract language permitting aggregate, anonymized method statistics. Build a private library of rubric-failure patterns and agreement ranges by task type.
- **Success metric**: Number of engagements covered by reuse rights; audits where you compare two or more data vendors for one client.
- **Investment**: Legal review of contract template (cost UNKNOWN; budget carefully against the $10k limit).
- **Timeline**: Corpus becomes useful after roughly 10-15 engagements (ASSUMPTION), likely beyond 12 months at 3-5 clients.

---

## BOTTOM LINE

**Defensibility verdict**: WEAK

**Validation gates passed**: 2/5 (failing: Gate 1 no Real moat, Gate 3 copy protection, Gate 5 primary advantage is temporary)

This is a services business whose current edge is public method plus a warm network, which the founders themselves rate as weak. The primary buildable moat is lock-in through embedding a calibrated grader and its drift history into a client's training or release loop, backed by a narrow trust niche with measured case studies. The biggest risks are that vendors or eval platforms bundle reliability reports, labs hire a measurement person, judges reach human-level agreement, and that the founders do not yet have a salesperson. As a 12-month revenue-and-reps vehicle it is fine; as a durable business it needs the retainer structure to prove out by month 9 to 12.

**The honest answer to "what stops someone from copying this?":** Nothing structural today; only the founders' lab relationships and, later, whatever embedded graders, drift histories, and references they have accumulated by the time a funded vendor decides to add the same service.

**Top 3 moat-building actions for the next 90 days:**
1. Get the non-compete and Dayforce scope reviewed by a lawyer, and decide who owns sales; the relationship moat is zero until one founder runs outreach on Katya's lab contacts weekly.
2. Write the offer as audit-plus-retainer (monitoring, drift detection, revalidation) and contract for case-study and anonymized-aggregate rights from the first pilot.
3. Interview 8 to 10 lab and applied-AI contacts to learn who owns label quality today, whether they would pay separately, whether in-house hiring is planned, and what security review they require; this fills the largest UNKNOWNs above.

---

## DIGEST (for orchestrator consumption)

**Moat analysis verdict:** WEAK (near NONE at launch; MODERATE only if retainer lock-in and a trust niche are built)
**Validation gates passed:** 2/5 — failing: Gate 1 (no Real moat today), Gate 3 (copy protection is not structural), Gate 5 (primary advantage, public method plus warm intros, is temporary). RED FLAG under the 3/5 threshold.
**Key findings:**
1. The method is not a moat. Reliability metrics (kappa, alpha, ICC) are in free tools and docs, psychometric rater models are being published for AI pipelines, and LLM judges reportedly approach human agreement levels. The brief's own weak self-assessment is correct.
2. The only plausible lock-in is a grader embedded in a client's training or eval loop with longitudinal drift baselines (retainer tier). A one-off audit is fully portable. Labs will likely insist on owning artifacts, so charge for monitoring and revalidation.
3. Incumbents are large (Scale, Surge, Mercor, Handshake, Turing; Braintrust at $800M valuation) but lab loyalty is fragile: OpenAI and Google left Scale after Meta's stake, and Meta, Anthropic and Google paused Mercor after a breach. This favors a vendor-neutral independent, but security review is a likely gate for a two-person shop (SOC 2 cost UNKNOWN).
**Beachhead drift:** Not assessed here (belongs to other dimensions); ALIGNED on distribution only in that Katya's lab network matches the stated buyers, but no evidence yet that those contacts hold budget.
**The honest answer:** There is no durable moat today; the business can earn reps and revenue, but defensibility depends on converting audits into embedded retainers and referenceable case studies within about 12 months, with a sales owner and legal clearance first.
