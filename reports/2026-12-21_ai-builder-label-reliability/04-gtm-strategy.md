# Expert-Label Reliability and Calibrated Graders for AI Builders: GTM Strategy

Research date: 2026-12-21. Mode: sub-skill of analyze-idea (no clarifying questions; gaps are UNKNOWN).
Tags: FACT = sourced, ASSUMPTION = my estimate, UNKNOWN = no evidence found.
Research caveat: web search returned mostly secondary and analyst-style pages. Revenue and market figures below are third-party estimates, not audited.

## Inputs from the brief
- Offer: audit an existing expert-labeled dataset or eval for reliability (inter-rater agreement, rater drift, rubric ambiguity, generalizability theory), then deliver a calibrated grader plus reliability report, then run it continuously with human spot checks.
- Founders: Justin (evals, harnesses, client-facing) and Katya (RL, reward models, graders; network of AI researchers and lab people). 20-30 hrs/week each within 3-4 months. Neither sells. Sales ownership undecided.
- Budget: under $10k over 12 months, excluding salaries. North America. Goal: 3-5 paying clients with measured outcomes in 12 months.
- Constraint: HR/HCM work is barred by Katya's non-compete (scope unreviewed). This GTM therefore avoids selling to HR-tech buyers.

## Market distribution research (what I found)

1. **Buying is concentrated and routed through big vendors (FACT, third-party estimates).** Mercor reportedly booked about $614M gross revenue in H1 2026, over 90% from foundation-model companies, with gross figures including expert payouts ([Crypto Briefing summary](https://cryptobriefing.com/mercor-614m-revenue-ai-infrastructure), [Sacra on Mercor](https://sacra.com/c/mercor/)). Surge AI is estimated above $1B revenue without outside capital ([Dealroom](https://dealroom.co/charts/surge-ai-deep-dive)). Handshake reportedly crossed $1B ARR ([Dealroom news](https://dealroom.co/news/127345-handshakes-arr-crosses-1b-as-ai-training-revenue-surges/)). Figures disagree across sources; treat as order of magnitude only.
2. **Labs multi-source and keep gold sets (FACT, weak sources).** One analysis says labs use outside vendors for overflow, second opinions and niche cohorts ([Antoine Buteau deep dive](https://www.antoinebuteau.com/data-labelling-industry-deep-dive-4/)). A vendor guide recommends two vendors behind a gold set you own ([beri.net](https://www.beri.net/article/scale-ai-alternatives-data-labeling-vendors-second-source-gold-set-2026)). This supports demand for an independent reliability check, but the sources are marketing-adjacent.
3. **Vendor trust events create openings (FACT).** Reporting says Meta's researchers saw Scale's data as lower quality after Meta's stake, OpenAI left Scale, and Mercor had a March 2026 breach ([TechCrunch podcast](https://techcrunch.com/podcast/mercor-has-its-moment-in-the-ai-data-race/), [Prolific on Mercor alternatives](https://www.prolific.com/resources/4-alternatives-to-mercor-for-ai-evaluation)). I found no documented measured label-quality complaints about Surge or Mercor. UNKNOWN: whether labs feel a reliability pain that they would pay a third party to fix.
4. **Pain exists in the research literature (FACT).** Expert raters often disagree: five experts rating financial-report LLM outputs produced Krippendorff alpha near zero on qualitative dimensions ([arXiv 2507.22936](https://arxiv.org/pdf/2507.22936)); three experts on cognitive-distortion labels had Fleiss kappa 0.20 ([arXiv 2511.01482](https://arxiv.org/pdf/2511.01482)); only 18% of 135 surveyed NLG papers reported agreement analysis (cited in the same search results; verify in the primary paper). Psychometric methods (G-theory, D-studies) are established academically for AI evaluation ([Stanford AI Measurement Science textbook](https://aimslab.stanford.edu/textbook/AI-Measurement-Science.pdf), [arXiv 2406.17675](https://arxiv.org/pdf/2406.17675)). Academic presence is not buyer demand.
5. **Applied-AI teams are being taught to validate judges against human experts (FACT).** Hamel Husain and Shreya Shankar's evals course reports roughly 3,000 to 5,000 engineers and PMs (sources disagree) and teaches validating LLM judges against domain-expert labels with true-positive and true-negative rates ([Maven course](https://maven.com/parlance-labs/evals), [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/evals), [AI Engineer profile](https://ai.engineer/orgs/parlance-labs)). This is the best evidence of a reachable, educated buyer population, and also evidence that the basic version of the method is being taught for free.
6. **Eval tooling is cheap and self-serve (FACT).** Braintrust platform fee is $0, $249, or custom per month, with metered scoring and open-source autoevals ([Braintrust pricing](https://braintrust.dev/pricing), [Orb pricing atlas](https://www.withorb.com/pricing-atlas/braintrust)). Tools supply LLM-as-judge and human review; none of the sources I found offered psychometric reliability audits. UNKNOWN: whether any vendor does. My search did not find a startup doing exactly this (absence of evidence, not proof).
7. **Services pricing proxies (weak).** Freelance LLM experts list at roughly $80-$250/hr on MentorCruise ([listing](https://mentorcruise.com/experts/llmoptimization/)); consultants often quote fixed scope for audits ([search summary, no primary source](https://aisuperior.com/cost-of-private-llm-evaluation-services/)). No evaluation-specific rate card found. UNKNOWN.
8. **Lab access programs are not a sales channel (FACT).** Anthropic and OpenAI researcher access programs give API credits to safety researchers ([Anthropic support](https://support.claude.com/en/articles/9125743-what-is-the-external-researcher-access-program), [OpenAI](https://grants.openai.com/prog/openai_researcher_access_program/)). Nothing found on procurement for small vendors. UNKNOWN: lab procurement path, security review requirements, and whether a two-person firm can clear them.

---

## BEACHHEAD & ICP

**Ideal Customer Profile:**
- Job title / role: Head of Evals, Applied ML lead, or founding ML engineer owning an expert-graded eval or reward-model dataset. Secondary: research lead at a small or mid-size lab or at a data vendor's quality team (via Katya's network).
- Company size: ASSUMPTION 10-300 employees, Seed to Series C applied-AI companies, plus small labs.
- Industry / vertical: horizontal on buyer, but ICP filter is vertical products where graders are domain experts (clinical, legal, finance, tutoring, code review, customer-support QA). Exclude HR/HCM products (non-compete).
- Geography: US and Canada.
- Budget authority: ASSUMPTION yes for $5-25k projects at the head-of-ML or CTO level, no procurement for small SOWs. UNKNOWN for labs.
- Current solution: vendor-supplied labels trusted at face value, internal spot checks, LLM-as-judge tuned by a few examples, or a gold set with no agreement statistics.

**Beachhead segment:** Applied-AI companies of about 20-200 people that pay domain experts to grade outputs and have already hit a symptom: judge disagrees with experts, scores move between vendor batches, or experts disagree with each other. First 5-10 targets, not 100.

**Beachhead drift: DRIFTED.** The brief lists "AI labs and AI product companies." Evidence points away from frontier labs as the first buyers: spend is concentrated in a few labs, flows through Surge, Mercor, Scale and similar vendors, and those vendors have their own QC (FACT/analyst). Procurement and security reviews are UNKNOWN but likely heavy for a two-person part-time firm (ASSUMPTION). The evidence-backed first segment is applied-AI product teams (taught to validate judges against experts) and small or mid labs reachable through Katya's personal network. Use frontier-lab contacts as design partners and referrers, not as the revenue plan.

**Why this beachhead:**
- Urgency: ASSUMPTION moderate. Teams feel it when a judge drifts or a launch hinges on an eval number. UNKNOWN until interviews.
- Reachability: Katya's lab/researcher network, Justin's eval practitioner circle, evals community (Husain/Shankar course alumni, AI Engineer events).
- Willingness to pay: they pay vendors and annotators already; they pay for eval tooling ($249/mo class). Paying for a reliability audit is UNPROVEN.
- Word of mouth: strong in eval and ML practitioner circles (FACT: active communities around the course; Discord).

**Expansion path:** applied-AI teams, then small labs and data-vendor QA teams (white-label), then continuous calibration subscriptions, then credentialing-scoring (the brief's slower business).

**Buyer vs. user:** Buyer is the head of ML/evals or CTO; user is the eval engineer; champion is whoever owns the eval number that leadership watches.

---

## GTM MOTION

**Primary motion: Sales-led (founder-led consultative), with a productized entry offer.**
**Secondary motion: Content-led (credibility artifacts, not lead gen at scale).**

**Why this motion:** Deal sizes are project-scale (ASSUMPTION $5k-$30k), the product is a service needing data access, and the buyer needs trust in the method before sharing labeled data. Self-serve is not credible for a first audit. Content supports credibility.

**Why NOT the alternatives:**
- PLG: no product yet; free open-source reliability calculators could become a later top-of-funnel tool (engineering as marketing), but they also give away the method, which is already the weak moat.
- Community-led: Katya/Justin's community presence is not established (UNKNOWN); slow.
- Pure content-led: search demand for this exact term is UNKNOWN; I did not measure keyword volume.

**Implications:**
- Product: a fixed-scope "Label Reliability Audit" (2-3 weeks, fixed price) with a standard report. Free tier does not fit; offer a free 30-minute diagnostic on a sample of 50-100 items, which also tests demand.
- Pricing: price-per-audit published as a range; avoid "contact us" only.
- Founder time: ASSUMPTION about 30-40% of founder hours on distribution (outreach, calls, content) in the first 6 months. At 20-30 hrs/week each, that is roughly 15-20 hrs/week combined, which is thin; see risks.
- Sales ownership is undecided. Recommend Justin owns it (client-facing background); Katya owns lab-network warm intros and technical credibility in calls.

---

## CHANNEL STRATEGY

### Bullseye Assessment

**Inner ring (primary, 80% of effort):**
| Channel | Why | Cost to Test | Time to Signal | Scalability |
|---------|-----|-------------|---------------|-------------|
| Direct outreach through personal network (warm intros from Katya's AI-researcher/lab contacts, Justin's eval peers) | Fastest path to the 3-5 clients goal; no spend; trust matters because customers must share labeled data | $0-100 | 2-4 weeks | Linear (founder hours), but referrals compound |

**Middle ring (test candidates, 15% of effort):**
| Channel | Why | Cost to Test | Time to Signal | Scalability |
|---------|-----|-------------|---------------|-------------|
| Technical content on reliability findings (public mini-audit of an open eval/benchmark; blog plus X/LinkedIn thread) | Demonstrates method on public data; the literature shows low agreement is common, so there are real findings to publish | $0-100 | 4-8 weeks | Compounds |
| Evals community presence (Husain/Shankar course community, AI Engineer events, ML meetups in Toronto, SF, NYC) | Concentrated buyer audience (FACT: thousands of course alumni) | $0-1K (one event) | 4-12 weeks | Compounds slowly |
| Partnership / referral from eval-tooling vendors and ML consultancies (e.g., Parlance Labs-type consultants who do evals but not psychometrics) | They meet the buyer first and may subcontract the rigor layer | $0 | 4-8 weeks | Compounds; dependency risk |
| Subcontracting to data vendors (white-label QA for smaller vendors such as Prolific-like platforms) | A vendor can resell reliability reports; short chain | $0 | 6-12 weeks | Linear |

**Outer ring (not now):** speaking at AI Engineer or NeurIPS-adjacent workshops (high effort, 6+ months lead, expensive); paid search; trade-show booths; PR.

**Dismissed channels:**
- Paid ads and SEM: unit economics unproven, tiny audience, $10k total budget.
- Marketplaces (Upwork/Toptal): race to the bottom and frames the offer as hourly labor.
- Frontier-lab procurement as a first channel: opaque path (UNKNOWN), security reviews, vendor incumbency.
- Anything touching HR/HCM buyers: non-compete exposure.

**Competitor channel intelligence:**
- Large vendors (Surge, Mercor, Scale, Handshake, Turing) win through direct relationships with lab leaders and expert-network supply (FACT, analyst reports). Not a playbook a two-person firm can copy; they sell labor and throughput, not independent audits.
- Eval tooling (Braintrust and others) sells self-serve with published pricing (FACT). They are channel partners as much as competitors.
- Husain/Shankar run education plus consulting, with a book due in 2026 (FACT, per AI Engineer profile). They show the education-to-consulting funnel works in this niche, and they occupy the "how to validate judges" mindshare.
- UNKNOWN: any direct competitor selling psychometric reliability audits; should be verified with 10 targeted searches and interviews.

---

## POSITIONING & MESSAGE-MARKET FIT

### Positioning Canvas
| Component | Assessment |
|-----------|-----------|
| **Competitive alternatives** | Trust vendor labels as delivered; internal spot checks; tune an LLM judge to a few examples; Husain-style critique shadowing done in-house; hire a psychometrician; do nothing |
| **Unique attributes** | Psychometric toolkit (agreement, drift, rubric ambiguity, G-theory, D-studies for how many raters you need) combined with RL/reward-model hands-on ability to ship the calibrated grader |
| **Value** | Know whether the eval number can be trusted, what noise floor limits any measurable improvement, and cheaper/faster graded sets by knowing how many raters are needed |
| **Best-fit customers** | Applied-AI teams paying domain experts to grade, who are about to make a release or training decision from that data |
| **Market category** | "Eval reliability audit / measurement science for AI evals" (new sub-category; needs a plain-language frame such as "can you trust your evals?") |

### Message-Market Fit Assessment

**Primary value prop:** "We tell you whether your expert labels and evals can be trusted, and fix the grader if not."

**Supporting messages (draft, not yet in customer language; no review corpus exists):**
1. "Your judge agrees with your experts. Do your experts agree with each other?" (pain tied to the validate-judge-against-experts practice taught in the community; FACT context above)
2. "A two-week audit that reports the noise floor on your eval, so you stop chasing improvements you cannot measure."
3. "Independent of your label vendor, so the check is not graded by the people who sold you the labels."

**Differentiation statement:** Unlike vendor QC or LLM-judge tooling, we give an independent, statistically grounded reliability report and a calibrated grader built by people who train graders.

| MMF Component | Status | Evidence |
|---------------|--------|----------|
| Clarity | Weak | "Psychometrics", "generalizability theory" fail the 8-second test; "can you trust your evals?" is better |
| Relevance | Unknown | No buyer interviews yet |
| Urgency | Unknown | Pain is real in literature, but no evidence buyers feel it now |
| Differentiation | Weak-Unknown | Basic judge validation is taught free; moat is method only (self-assessed weak) |
| Credibility | Weak | Founders are not credentialing/testing practitioners; no case studies yet; psychometrics background is shared HR-adjacent |

**Message-market fit verdict: NEEDS TESTING**

**Test plan:**
- 15-20 conversations with eval/ML leads at applied-AI companies and small labs; record exact phrases for "label noise", "judge drift", "expert disagreement".
- Outreach A/B (20 targets each): A = "Can you trust your evals?" with the free 50-item diagnostic; B = "Independent check on your label vendor's quality".
- Public mini-audit post on an open benchmark; metrics: replies, inbound DMs, diagnostic requests (target: 3 diagnostic requests from one post would be a positive signal; ASSUMPTION).

---

## FUNNEL & CONVERSION

**Funnel map (ASSUMPTION; no benchmark found for this niche, LOW CONFIDENCE):**
```
Warm intro / content reply -> 30-min call -> Free 50-item diagnostic -> Paid audit (2-3 wks) -> Calibrated grader -> Monitoring retainer
     100%                       ~50%             ~30% of calls           ~30-40%            ~50%                ~30%
```
Example: 40 warm conversations, about 12 diagnostics, about 4 paid audits, about 2 grader builds, about 1 retainer. This implies the 3-5 client goal needs roughly 40-80 qualified conversations. UNKNOWN until tested.

**Top 3 friction points:**
| # | Friction Point | Impact | Mitigation |
|---|---------------|--------|-----------|
| 1 | Data access: labeled data can be proprietary or contain vendor-confidential or customer data | High; kills deals at security review | Offer on-prem/their-VPC analysis, NDA, scripts the client runs themselves, sample-only diagnostic with de-identified data |
| 2 | Buyer unaware the pain is measurable | High | Lead with the diagnostic, which makes the pain visible with their own data |
| 3 | Sales ownership and founder hours (20-30 hrs/week each, part-time) | High | Decide one sales owner; block fixed weekly outreach hours; cap parallel engagements at 2 |

**Time-to-value target:** diagnostic result within 5 business days of data receipt; full audit within 3 weeks.

**Pricing presentation:** Free diagnostic on a sample, then fixed-fee audit (ASSUMPTION range $5k-$15k), then grader build (ASSUMPTION $10k-$30k), then retainer (ASSUMPTION $2k-$5k/month). All ASSUMPTION; no comparable pricing found (UNKNOWN). Validate by asking each interviewee for a price range.

**Trust signals needed (in priority order):**
1. One named case study with before/after reliability numbers (even from a design-partner or public benchmark).
2. Public method write-up and open-source calculator or notebook (proves method; also gives away method).
3. Reference from a recognized researcher or lab contact in Katya's network.

---

## DISTRIBUTION ECONOMICS

All figures are ASSUMPTIONS; LOW CONFIDENCE.

| Metric | Estimate | Benchmark | Verdict |
|--------|---------|-----------|---------|
| ARPU (first-year per client) | $15k-$40k (audit + grader, maybe retainer) | Freelance LLM experts $80-$250/hr (weak source) imply 60-150 hours per $15k | Plausible |
| Estimated CAC | Cash near $0; founder time about 40-80 hrs per closed client (warm outreach, diagnostics) | Opportunity cost at $150/hr equivalent is $6k-$12k | Acceptable if close rate holds |
| LTV (12-month) | $15k-$40k at 60-70% margin (founder labor not paid) | n/a | Cannot compute margin honestly without salaries |
| LTV:CAC | About 2:1 to 5:1 on opportunity cost | >3:1 healthy | Warning |
| Payback period | Weeks to 2 months from first invoice if audit paid upfront; 1-3+ month sales cycle first | <6 months | Healthy on cash, unproven on cycle length |

**Per-channel economics:**
| Channel | Est. CAC | Volume potential | Scalability | Verdict |
|---------|---------|----------------|-------------|---------|
| Warm network outreach | $0 cash; about 30-60 founder hrs per client | 1 client per 1-2 months at best part-time | Linear; capped by network size | Best first channel |
| Technical content | $0 cash; about 10 hrs per piece | 0-3 inbound per piece (UNKNOWN) | Compounds | Test |
| Partner/referral (eval consultancies, vendors) | $0 cash; revenue share or 10-20% referral (ASSUMPTION) | 1-3 deals/year | Compounds, dependency | Test |

**Break-even:** Cash costs are small (under $10k/12 months: tools, compute, a domain, one event). Cash break-even is about 1 audit. This is not salary break-even; founder opportunity cost is unpaid. UNKNOWN: what the founders need to earn to go all-in.

**Cash flow timing:** Require 50% upfront on audits; no net-60 enterprise terms if avoidable. Labs and large companies commonly use net-30 to net-60 (ASSUMPTION), which strains a bootstrap with under $10k.

**Red flags:**
- Demand not validated: the entire funnel is assumed.
- Part-time capacity caps throughput at about 2 concurrent engagements (ASSUMPTION).
- Compute and expert-rater costs for any calibrated-grader build are not in the $10k budget (UNKNOWN); client must supply labels and compute.
- Frontier-lab buyers have long cycles and security reviews (ASSUMPTION), which is a poor fit for a 12-month clock.

---

## FIRST 100 CUSTOMERS (adapted: first 5-10, since the goal is 3-5 paying clients in 12 months)

100 customers is not a realistic or desired target for a services motion; the plan below targets 5 paying clients and 40-80 qualified conversations. Months are counted from the start of outreach.

### Pre-Launch (Weeks 1-4)
| Tactic | Effort | Expected Result |
|--------|--------|----------------|
| Resolve non-compete scope with a lawyer (Katya; and Justin's Dayforce agreement) | 2-4 hrs plus legal fee (budget item, UNKNOWN cost) | Go/no-go on any sector-adjacent buyers |
| List 60 target contacts: 30 from Katya's AI-researcher/lab network, 30 from Justin's evals peers and applied-AI companies | 8 hrs | Named target list with warm path |
| 15-20 problem interviews (no pitch), record exact phrases | 20 hrs | Message language, price ranges, who owns the pain |
| Build the one-page offer and a diagnostic script (agreement stats on a sample of 50-100 items) | 12 hrs | Reusable diagnostic |
| Decide sales owner | 1 hr | Named owner |

### Launch (Weeks 5-8)
| Tactic | Effort | Expected Result |
|--------|--------|----------------|
| Offer free diagnostic to 15 warm contacts | 15 hrs | 4-6 diagnostics (ASSUMPTION) |
| Publish public mini-audit of an open benchmark or eval dataset | 15 hrs | Credibility artifact plus inbound test |
| Ask 1-2 contacts to be paid design partners at a discounted audit price in exchange for a named case study | 6 hrs | First paid audit by week 8 |

### Growth to 5 clients (Weeks 9-40)
| Tactic | Effort | Expected Result |
|--------|--------|----------------|
| Weekly outreach block (10 new warm contacts/week) | 5 hrs/week | Pipeline of 40-80 conversations |
| Convert audits to grader builds and monitoring retainers | per client | Measured outcomes for case studies |
| Referral ask at audit delivery; approach 3-5 eval consultancies for subcontract/referral | 10 hrs | 1-2 partner-sourced deals |
| One in-person event or meetup (budget under $1k) | 15 hrs | 5-10 conversations |

**Communities & platforms to target:**
- Evals community around the Husain/Shankar course (Maven course Discord): [maven.com/parlance-labs/evals](https://maven.com/parlance-labs/evals)
- AI Engineer events and network: [ai.engineer](https://ai.engineer)
- LinkedIn and X for ML/eval practitioners (where research posts circulate; my evidence on engagement is UNKNOWN)
- Katya's direct network of lab researchers: for design partners and introductions, not mass outreach
- Evaluation measurement research venues (AIME-Con and similar psychometrics-in-AI work, e.g., [ACL Anthology 2026 AIMEcon](https://aclanthology.org/2026.aimecon-sessions.7.pdf)) for credibility and possible collaborators

**Outreach framework (not a template to blast):** "I read your eval write-up. In similar expert-graded sets we often see agreement well below what people assume. Happy to run a free agreement check on 50 of your items and share what we find. No obligation." Personalize with one specific observation.

**Key milestones:**
- [ ] 15 problem interviews by week 4
- [ ] First paying customer (design partner) by week 10
- [ ] Channel validation signal (3+ diagnostics converted from at least 2 channels) by week 16
- [ ] 3 paying clients by month 8; 5 by month 12 (stated goal)

**Decision points:**
- If fewer than 5 of 15 interviewees describe an active label/judge reliability problem by week 4: reposition (e.g., broader "eval trust" offer) or drop the audit wedge.
- If 15 free diagnostics yield 0 paid audits by week 14: price/offer is wrong or pain is not budgeted; interview the non-converters and reconsider.
- If lab-sourced contacts never reach a paid SOW by month 6: shift fully to applied-AI companies and vendor subcontracting.
- If a lawyer says Katya's non-compete reaches AI-eval work for HR products: drop HR-adjacent targets (already excluded); if broader, stop and re-plan.

---

## COMPOUNDING & SCALE

**Channel stacking roadmap:**
| Phase | Customer Range | Primary Channel | Secondary | Investment |
|-------|---------------|----------------|-----------|------------|
| 1 | 0-5 | Warm network outreach | Public mini-audit content | About $50/month plus 15-20 combined hrs/week |
| 2 | 5-15 | Referrals from clients and partners | Content, community | About $200/month |
| 3 | 15-50 | Partnerships (eval consultancies, vendors) | Productized monitoring subscription | Part-time hire or contractor (UNKNOWN revenue trigger) |
| 4 | 50+ | Productized tool (self-serve reliability dashboard) | Content | Product investment; not relevant until demand is proven |

**Compounding projections (ASSUMPTION; very low confidence):**
- 6 months: 0-2 referral leads; inbound from content is a bonus, not a plan.
- 12 months: 1-3 referral/partner leads per quarter if 3+ happy clients.
- 24 months: UNKNOWN. Compounding depends on a reusable asset (benchmarked reliability dataset, public method).

**Scale risks:**
| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Channel concentration (all leads from two founders' networks) | High | High | Add content and partner channels by month 4 |
| Platform dependency (LinkedIn/X reach) | Medium | Low | Own an email list; publish on own site |
| Diminishing returns on network (finite contacts) | High | Medium | Convert contacts to referrers; target second-degree intros |
| Method commoditized (labs hire psychometricians; Husain-style training spreads; founders' self-assessed weak moat) | Medium-High | High | Build case-study library and benchmark data; move to continuous monitoring where switching costs form |
| Lab/vendor concentration (a few labs buy most data; FACT) | High | High | Do not depend on frontier labs; serve applied-AI companies |
| Founder capacity (part-time) | High | High | Productize audit; cap engagements |

**Hiring triggers:**
| Role | When to hire | Revenue trigger | What they own |
|------|------------|----------------|--------------|
| Part-time psychometrician / analyst contractor | After 3 audits delivered | About $20k/month recurring or backlog over 4 weeks (ASSUMPTION) | Report production, analysis |
| Sales/BD contractor or advisor | After outreach proves a repeatable close rate | At least 5 clients and a documented funnel | Pipeline, lab-network follow-up |
| Full-time founders | Decision point at month 12 | 3-5 paying clients with measured outcomes (stated goal) | n/a |

---

## GTM VALIDATION GATES

| # | Gate | Pass/Fail | Note |
|---|------|-----------|------|
| 1 | Beachhead specificity | PASS | Applied-AI teams paying domain experts to grade; 60 named targets are findable, but the segment is not yet validated |
| 2 | Organic channel exists | PASS | Warm network, content, evals community; no paid spend required |
| 3 | CAC payback viable (<6 months) | FAIL (unproven) | Cash payback is quick if the first audit is paid upfront, but sales cycle, close rate and demand are UNKNOWN; founder-time CAC cannot be verified |
| 4 | First 100 plan is concrete | PASS | Adapted to first 5 clients with named communities and tactics; "100" itself is not the goal |
| 5 | No single-platform dependency | PASS | No platform owns the path; but two founders' networks are a concentration risk |
| 6 | Message-market fit plausible | PASS | NEEDS TESTING (not UNLIKELY) |

**Gates passed: 5/6 (failing: Gate 3).** Viable with gaps; address Gate 3 by testing price and close rate with 15 interviews and 10 diagnostics before investing further.

---

## BOTTOM LINE

**Distribution verdict: PLAUSIBLE**

**Validation gates passed: 5/6 (failing: Gate 3, CAC payback unproven).**

There is a plausible path to 3-5 paying clients through warm introductions from Katya's AI-researcher network and Justin's eval peers, with no ad spend. The main distribution risks are that buyer demand for a third-party reliability audit is UNKNOWN (the pain is documented in research, not in purchases), the method is easy to copy or already taught publicly, frontier-lab buying is concentrated and routed through large vendors, and both founders are part-time with no sales owner.

**The honest answer to "can we reach paying customers?":** Probably 1-3 through personal network and design-partner deals; reaching 5 depends on proving that buyers will pay for reliability rather than only agree it matters.

**Top 3 actions for the next 30 days:**
1. Get the non-compete scope reviewed by a lawyer (Katya, and the Dayforce agreement for Justin), and decide one sales owner (suggest Justin).
2. Run 15 problem interviews with eval/ML leads (30 from Katya's network list, 30 from Justin's), recording exact phrases, who owns the pain, and a price range; no pitch.
3. Build the free 50-item agreement diagnostic and offer it to the 10 warmest contacts; publish one public mini-audit of an open eval dataset to test inbound.

---

## DIGEST (for orchestrator consumption)

**GTM strategy verdict:** PLAUSIBLE
**Validation gates passed:** 5/6 - failing: Gate 3 (CAC payback unproven; sales cycle, close rate and willingness to pay are UNKNOWN)
**Key findings:**
1. Buying is concentrated: a few frontier labs spend through large vendors (Mercor, Surge, Scale, Handshake; revenue figures are third-party estimates), and labs multi-source with their own gold sets. Procurement and security paths for a two-person part-time firm are UNKNOWN, so labs are poor first revenue; use Katya's lab contacts as design partners and referrers.
2. The reachable buyer is applied-AI eval and ML leads who are being taught (Husain/Shankar evals community, thousands of alumni) to validate LLM judges against domain-expert labels. That makes the pain visible but also means the basic method is taught free; the audit must offer more rigor (agreement, drift, noise floor, D-studies) to differentiate.
3. Best path is a founder-led, warm-network sales motion with a free 50-item diagnostic and a fixed-price audit, supported by public mini-audit content. No direct competitor selling psychometric reliability audits was found (absence of evidence, to verify). All pricing, conversion and CAC figures are ASSUMPTIONS; no pricing comparables exist.
**Beachhead drift:** DRIFTED - brief says "AI labs and AI product companies"; evidence points to applied-AI product teams and small labs first, with frontier labs as design partners/referrers, and HR/HCM excluded by the non-compete.
**The honest answer:** Probably 1-3 clients via personal network and design-partner deals; 3-5 depends on proving buyers will pay for a reliability audit, which no evidence yet shows.
