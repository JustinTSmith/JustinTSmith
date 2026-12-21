# GTM STRATEGY: AI-native constructed-response scoring for credentialing bodies

Research date: 2026-12-21
Tags used: FACT (sourced, URL given), ASSUMPTION (my inference, challengeable), UNKNOWN (not found; do not treat as a number).

Research limits (read first): the web-search budget ran out partway through this run, and several hosts (credentialingexcellence.org, surpass.com, questionmark.com, abms.org) failed to resolve for direct fetch. Most FACT items below therefore come from search-result summaries, not full-page reads. Items that depend on the NCCA AI guidance text are marked "verify against the final PDF". No vendor price per scored response was found anywhere. All unit economics are ASSUMPTIONS to be replaced by quotes from prospects.

---

## BEACHHEAD & ICP

**Ideal Customer Profile**
- Job title / role: the buyer is the Director/VP of Certification or Credentialing (or Exam Program Manager); the technical gatekeeper is the program's psychometrician or Exam Committee chair. ASSUMPTION (inferred from RFP structure below).
- Company size: a certification or licensing body that runs a few thousand to low tens of thousands of candidate attempts per year and is too small to have in-house scoring tooling. Exact thresholds UNKNOWN.
- Industry / vertical: non-HR professional certification and licensing (allied health, trades, safety, finance/ops, technical and public-sector licensure). HR/people certifications are excluded because of Katya's non-compete (scope not yet reviewed by a lawyer; ASSUMPTION that HR-credentialing bodies are inside it).
- Geography: Canada and US.
- Budget authority: usually the program/staff executive plus a board or exam committee. Larger spends go through RFPs (see Funnel).
- Current solution: volunteer SME raters or paid rater panels, often two raters per response with a third on disagreement. FACT: the CCHI interpreter certification scores each oral response with two independent raters and sends one-point disagreements to a third rater ([CCHI](https://cchicertification.org/certifications/preparing/chi-score/)). FACT: ETS uses conditional double scoring (second rater added only near the pass line) ([ETS](https://www.ets.org/ppa/test-takers/school-leaders/scores/how/)). This is exactly the second-rater slot the idea targets.

**Beachhead segment (the first 3-5 clients, since "100 customers" is the wrong unit here):** NCCA-accredited or ISO/IEC 17024 programs, small-to-mid size, that already use constructed-response or oral/practical components with two-rater scoring and report rater cost, turnaround or consistency as a pain. Universe size: FACT, NCCA has accredited roughly 315-316 programs from roughly 128-130 organizations ([ICE accreditation pages and brochure, via search](https://www.credentialingexcellence.org/Accreditation/Earn-Accreditation/NCCA/NCCA-Accredited-Program)). The share using constructed-response formats is UNKNOWN. ASSUMPTION: a low double-digit number of organizations in North America fit the wedge, which is enough for 3-5 pilots and not enough for a venture-scale business. Non-NCCA licensing boards (state/provincial regulators) are an additional UNKNOWN pool.

**Beachhead drift:** ALIGNED on segment (evidence confirms mid-size credentialing bodies with human double-rating). A separate channel gap exists: the founders' network is HR/people leaders and AI researchers, not credentialing professionals (brief). That is a reachability gap, not a segment drift. See Channel Strategy.

**Why this beachhead**
- Urgency: ASSUMPTION, moderate. Rater cost, scheduling and consistency are chronic pains, but nothing found shows a hard deadline. UNKNOWN until interviews. Regulatory pressure is arriving though: NCCA published AI guidance (public-comment draft Dec 2024, final labelled v1.1) that treats scoring as an essential certification decision requiring qualified human oversight and reporting of AI use to NCCA ([NCCA AI guidance, via search](https://www.credentialingexcellence.org/Portals/0/NCCA%20AI%20Guidance%20Document_v1_1%20FINAL.pdf); verify final text). This helps the "human first rater, AI second rater, psychometrician sign-off" design and hurts anyone pitching autonomous scoring.
- Reachability: moderate via conferences and RFP boards, weak via founders' personal network (see above).
- Willingness to pay: FACT that programs pay for human scoring (human scoring is >60% of cost of a higher-quality assessment in a 2014 pricing study; machine scoring estimated at 25-55% of human cost; [ASAP Pricing Study](https://www.gettingsmart.com/wp-content/uploads/2014/02/ASAP-Pricing-Study-Final.pdf), K-12 context, older than 12 months, treat as directional).
- Word of mouth: strong. Credentialing is a small community (ICE, ATP, CLEAR) where psychometricians and program managers know each other. ASSUMPTION from conference structure.

**Expansion path:** mid-size NCCA/17024 programs with essay or short-answer -> oral/practical recordings -> state/provincial licensing boards (CLEAR members) -> larger programs now served by ETS/Pearson-class vendors (only after evidence packs exist).

**Buyer vs. user:** buyer = certification director (budget, board accountability). Champion = psychometrician. User = scoring coordinator and exam committee. Blocker = exam committee or board member nervous about "AI scoring" in a high-stakes decision.

---

## GTM MOTION

**Primary motion:** Sales-led, founder-run, delivered as a service (pilot-first).
**Secondary motion:** Content/credibility-led (published validation evidence and conference talks), plus a later partner motion through psychometric consultancies.

**Why this motion:** ACV is plausibly above $5K per program per year (ASSUMPTION, see economics), the buyer needs a validity argument and committee sign-off, and every purchase changes the program's accreditation file. Nothing about this can be self-serve. Procurement visibility supports it: certification bodies publish RFPs for psychometric, test development and delivery services, often itemized by task, with transition plans and vendor-capability disclosure ([ASIS 2024 RFP](https://credentialingexcellence.org/Portals/0/ASIS%20Certification%20Services%20RFP%2020241113.pdf), [CMCI 2024 RFP](https://credentialingexcellence.org/Portals/0/CMCI%20Request%20for%20Proposal%20Final%209_5_2024.pdf), [NCDA RFP](https://store.ncda.org/aws/NCDA/asset_manager/get_file/958611)). Several RFPs are posted via the ICE site, so a free watch-list exists.

**Why NOT the alternatives**
- PLG: no self-serve value without rubric calibration, evidence packs and psychometrician sign-off. Freemium has no lock-in logic until a client has validated data in the system.
- Pure content-led: audience is tiny and unlikely to search for this yet; content supports credibility but will not close deals alone.
- Community-led: the community exists (ICE/ATP/CLEAR) but founders have no standing in it. Slow; use as a credibility layer, not primary.

**Implications**
- Product: a free shadow-scoring pilot on a client's historical responses is the "free tier". Do not build UI; deliver the evidence pack as the artifact (this also passes the AI-interface-trap test: the client keeps agreement stats, drift and subgroup fairness analysis, not a chat).
- Pricing: custom quote, per-scored-response plus a fixed per-cycle fee for psychometrician sign-off and evidence pack. No public price page at first.
- Founder time: at 20-30 hrs/week each, plan roughly 50% distribution/sales and 50% delivery in months 1-6. Sales ownership is undecided in the brief; this is the single biggest operational gap. ASSUMPTION: Justin owns client-facing sales (the brief lists client-facing work), Katya owns the technical evidence and calibration.

---

## CHANNEL STRATEGY

### Bullseye Assessment

**Inner ring (primary, ~80% of effort): direct outreach to certification directors and psychometricians, anchored on a free shadow-scoring pilot offer.**
| Channel | Why | Cost to Test | Time to Signal | Scalability |
|---|---|---|---|---|
| Targeted direct outreach (email/LinkedIn to ~60-100 named programs; also warm intros via any psychometrician) | The universe is small and named (NCCA directory, ISO 17024 bodies, CLEAR member boards); a pilot offer is concrete | $0-100 plus founder hours | 3-6 weeks for reply-rate signal; 3-9 months for a paid deal (cycle length UNKNOWN) | Linear, but fine for 3-5 clients |

**Middle ring (test candidates, ~15%):**
| Channel | Why | Cost to Test | Time to Signal | Scalability |
|---|---|---|---|---|
| Conference presence: ATP Innovations in Testing (Feb 21, 2027 per tentative schedule; [ATP](https://innovationsintesting.org/schedule-at-a-glance.aspx)); CLEAR AEC Sept 20-23, 2027, Vancouver ([CLEAR](https://www.clearhq.org/aec)); ICE Exchange (2026 edition was Oct 19-22, Providence, per a third-party listing, [riconvention](https://www.riconvention.com/events/detail/2026-ice-exchange); 2027 dates UNKNOWN) | Where buyers and psychometricians gather; submit a talk or poster on AI second-rater validity evidence | Registration fees UNKNOWN (not found); sponsorship likely beyond budget (prospectus exists, [ATP2026 prospectus](https://www.innovationsintesting.org/media/ATP2026-Sponsor-Prospectus.pdf), cost not read); budget one conference only | Event-bound; talk acceptance weeks, leads days after | Linear per event, compounding if talks produce referrals |
| RFP monitoring (ICE posts RFPs; many certification RFPs bundle psychometrics and scoring) | Free; shows live buyer demand | $0 | Weeks | Opportunistic. Poor fit for a 2-person startup on bundled RFPs, but scoring-only components or subcontracting to a bidding psychometrics vendor are possible |
| Partnership with 1-2 independent psychometric consultancies that serve mid-size programs | Psychometricians already sit in the validity argument; they can be the channel and the sign-off | $0 plus revenue share (terms UNKNOWN) | 2-4 months | Compounding if 2-3 partners refer repeatedly; risk of channel owning the client |
| Research credibility: public validation study, AIME-Con / NCME-style paper on agreement vs human raters with a design partner | Credibility is the scarcest thing; AI-scoring validity literature is active (2026 AIME-Con papers exist, e.g. [aclanthology 2026.aimecon-main.29](https://aclanthology.org/2026.aimecon-main.29.pdf)) | Founder hours; Katya's research network | 3-6 months | Compounds |

**Outer ring (not now):** SEO/content (tiny search volume, unverified; start later with evidence-pack explainers), paid ads (no), affiliate, viral, engineering-as-marketing (a free agreement-statistics checker for a program's historical data is a candidate later), referral programs (activate after first client).

**Dismissed channels:** social/display ads, offline ads, PR (mass), app stores/marketplaces (none exist for this), HR-network channels (non-compete, and HR is out of scope).

**Competitor channel intelligence**
- FACT: ETS says it has used AI in scoring since the early 2000s and mixes human-only, AI-only and combined scoring by response type ([ETS](https://www.ets.org/content/ets-org/ca/en/insights-and-perspectives/trust-as-a-product-feature.html)). Incumbent for large programs.
- FACT: Questionmark (now part of Learnosity) sells "AI Scoring" that generates rubric-based suggestions for human scorers to confirm ([Questionmark](https://www.questionmark.com/platform/ai-scoring/)). Its own commentary says training AI scoring models is expensive and only useful for large-scale exams ([Questionmark blog](https://www.questionmark.com/resources/blog/certification-scoring-and-the-ai-powered-future/)). This is a platform feature, so it competes on "good enough, bundled", not on evidence packs.
- FACT: Surpass Assessment runs AI-assisted marking with a 2026 NCFE pilot and claims human-matching accuracy (vendor claim, no independent validation found) ([NCFE pilot](https://surpass.com/news/2026/ncfe-to-work-with-surpass-on-ai-assisted-marking-and-feedback-trial/)).
- FACT: RM Assessment offers "AI marking" ([RM](https://www.rm.com/assessment/services/ai-in-assessment)). UK-centric.
- FACT: a 2026 scan found US states using automated scoring all relied on commercial vendors ([AIME-Con 2026](https://aclanthology.org/2026.aimecon-sessions.3.pdf)).
- UNKNOWN: whether Pearson VUE, Prometric, PSI, Cambium or Meazure offer constructed-response AI scoring to mid-size certification clients (search did not confirm either way). Check before outreach; this decides whether the "bundled by my exam vendor" objection is common.
- UNKNOWN: any startup specifically selling an evidence-pack-first AI second-rater service to certification bodies. Not found, which is weak evidence of an open niche, not proof.

---

## POSITIONING & MESSAGE-MARKET FIT

### Positioning Canvas
| Component | Assessment |
|---|---|
| Competitive alternatives | Two human raters plus a third on disagreement; volunteer SME panels; the program's existing exam-delivery vendor (ETS/Pearson-class, or platform AI scoring such as Questionmark/Surpass); "do nothing" and avoid constructed-response items altogether (FACT-supported: cost pushes programs toward easy-to-score formats, [Frontiers 2024](https://www.frontiersin.org/journals/oral-health/articles/10.3389/froh.2024.1272692/full)) |
| Unique attributes | Finished service, not software; psychometrician signs each cycle; every delivery ships an evidence pack (agreement vs humans, drift, subgroup fairness); never touches cut scores; shadow-first autonomy ladder |
| Value | Keep two-rater reliability with fewer paid human hours; documentation that fits the validity argument and NCCA/17024 files; faster turnaround. All outcomes UNPROVEN until pilots measure them |
| Best-fit customers | Mid-size programs with constructed-response or oral formats and a staff psychometrician or consultant who must defend scoring to an accreditor |
| Market category | "Second-rater scoring service with validity evidence" (new sub-category inside psychometric services). Avoid "AI grader" framing; it triggers the board-level fear NCCA guidance reflects |

### Message-Market Fit Assessment
**Primary value prop (8-second test):** "Keep your two-rater standard. Replace the second human rater with an AI rater, and get the psychometric evidence your accreditor expects with every scoring cycle."

**Supporting messages** (in the buyer's language; note the phrases come from RFP and accreditor language I read, not from review mining, since no review sites exist for this category):
1. Pain: "Each response is scored by two raters; a third rater resolves disagreement" (CCHI-style wording) becomes "the AI is rater two; your humans only resolve disagreements."
2. Outcome: "Agreement statistics, drift and subgroup fairness reports in every delivery, signed by a psychometrician."
3. Differentiation: "Never touches cut scores or pass/fail; your humans stay first rater and adjudicator."

**Differentiation statement:** Unlike platform AI-scoring features, we are a signed-off scoring service whose output is the validity evidence your accreditor reviews.

| MMF Component | Status | Evidence |
|---|---|---|
| Clarity | Strong | One sentence above passes 8 seconds for a certification director; unverified with real buyers |
| Relevance | Unknown | Depends on how many programs have constructed-response items at all |
| Urgency | Weak/Unknown | No deadline found; NCCA AI guidance adds pressure on any program that already uses or considers AI |
| Differentiation | Unknown | Unconfirmed whether established vendors already offer the same evidence packs |
| Credibility | Weak | Founders are not credentialing practitioners; no track record; "AI scoring" skepticism is high; frontier-model commoditization is acknowledged in the brief |

**Message-market fit verdict:** NEEDS TESTING

**Test plan**
1. Cold-outreach A/B (20 recipients each): subject A "Replace your second rater with a validated AI rater", subject B "Free shadow-scoring study on your historical responses". Metric: reply rate and booked calls. Target signal: >=5 booked calls from 40 sends (ASSUMPTION threshold, not a benchmark).
2. Ten 30-minute discovery calls using a script focused on: how many constructed-response items, rater cost per cycle, current disagreement rate, who must approve AI, whether NCCA/17024 reporting would block them.
3. One-page landing page with the evidence-pack sample (redacted, synthetic data); metric: requests for pilot.

---

## FUNNEL & CONVERSION

**Funnel map (sales-led, pilot-first)**
```
Named target list -> Reply/booked call -> Discovery -> Free shadow-scoring pilot (their historical data) -> Evidence review with psychometrician/committee -> Paid year-1 second-rater contract
   ~60-100        est. 5-10%           est. 50%       est. 30-50% of discovery   est. 40-60%                     est. 30-50%
```
All conversion rates are ASSUMPTIONS (no category benchmark found). Implied yield: 80 targets -> ~6 calls -> ~3 discoveries -> ~1-2 pilots -> ~0.5-1 paid. Meeting the goal of 3-5 paying clients therefore likely needs 250+ touches or strong warm intros; treat it as the main risk.

**Top 3 friction points**
| # | Friction Point | Impact | Mitigation |
|---|---|---|---|
| 1 | Board/exam-committee fear of AI in high-stakes scoring; NCCA oversight and reporting expectations (FACT: draft guidance asks programs to report AI use in essential decisions) | Deal stalls at committee | Human first rater, shadow-first start, psychometrician sign-off, pre-written NCCA/17024 documentation template |
| 2 | Procurement and RFP rules (bundled RFPs, transition plans, vendor-capability disclosure) | Can't win large bundled RFPs as a 2-person firm | Sell scoring as an add-on or subcontract; target programs under informal-purchase thresholds (thresholds UNKNOWN) |
| 3 | Data access: historical responses plus human scores involve candidate PII and test-security needs | Pilot can't start | Offer on-premise/de-identified processing, NDA, Canadian and US data-residency answers (cost UNKNOWN); get a legal template early |

**Time-to-value target:** shadow-scoring report on one historical exam cycle within 2-3 weeks of data receipt (ASSUMPTION; depends on rubric complexity).

**Pricing presentation:** free (or low-fee) retrospective pilot, then paid prospective shadow cycle, then year-1 second-rater contract. Avoid free live scoring; free should end at the retrospective study. Money-back not needed; the evidence pack is the guarantee.

**Trust signals needed (priority order)**
1. A named psychometrician (advisor or partner) on the offer, with CV. Biggest credibility gap; founders are not practitioners.
2. Published or presentable agreement/fairness results on a design-partner program (anonymized if needed).
3. A security and data-handling one-pager (SOC 2 or equivalent is UNKNOWN cost; do not promise it before verifying budget).

---

## DISTRIBUTION ECONOMICS

No verified per-response price exists in this research; the only cost facts are older K-12 benchmarks (2014: human scoring $1.51-$2.08 per student per [EdWeek](https://www.edweek.org/policy-politics/assessment-costs/2014/02); machine scoring 25-55% of human cost per the ASAP study above). Not directly applicable to certification (per-response, higher-expertise raters).

**Illustrative scenario (all ASSUMPTION):** a program with 3,000 candidates x 3 constructed responses = 9,000 responses/year. Price assumed at $4-8 per scored response plus $5-10K per cycle for psychometrician sign-off and evidence pack, giving roughly $41-82K per year, but I rate this LOW CONFIDENCE; customers' real rater cost per response is UNKNOWN and sets the ceiling.

| Metric | Estimate | Benchmark | Verdict |
|---|---|---|---|
| ARPU (monthly) | ~$3.4-6.8K (from scenario above) | None found | LOW CONFIDENCE |
| Estimated CAC | Cash ~$1-3K (one conference, travel, tools) plus 300-500 founder hours (ASSUMPTION) | None found | Cash cheap, time expensive |
| LTV (12-month) | ~$41-82K gross revenue; gross margin UNKNOWN (model API cost low; psychometrician sign-off is the main variable cost) | None | Warning (unproven margin) |
| LTV:CAC | Not meaningful on cash alone; with founder time valued, UNKNOWN | >3:1 target | Warning |
| Payback period | Cash payback < 6 months if a pilot fee is charged; likely 9-12+ months from first contact to first invoice (ASSUMPTION, cycle length UNKNOWN) | <6 months | Warning / Red flag on elapsed time |

**Per-channel economics**
| Channel | Est. CAC | Volume potential | Scalability | Verdict |
|---|---|---|---|---|
| Direct outreach | ~$0-100 cash; ~100-200 hrs per won client (ASSUMPTION) | 1-2 clients/yr realistic | Linear | Primary |
| Conference (one event) | Registration/travel cost UNKNOWN (budget share of the <$10K cap) | 2-5 qualified leads per event (ASSUMPTION) | Linear | Test once |
| Psychometrician partner | Revenue share (UNKNOWN) | 1-3 clients/yr per active partner | Compounding | Best long-term; slowest to build |

**Break-even:** UNKNOWN fixed costs. Founders are unpaid or part-time; the real constraint is cash outlay under $10K. Two paying clients at the illustrative scenario would cover tools, a psychometrician advisor stipend and one conference. ASSUMPTION.

**Cash flow timing:** pilot fees (if charged) arrive in months 3-5; the first annual contract in months 6-10. Founder salaries are excluded per the brief.

**Red flags:** (1) CAC measured in founder-hours is high relative to a universe of only a few dozen real fits; (2) commoditization of the scoring itself (the brief flags that frontier models may match raters zero-shot), so pricing power rests on evidence and sign-off, which must be proven to matter; (3) the psychometrician sign-off is a variable cost the founders do not employ; sourcing one is a precondition.

---

## FIRST 100 CUSTOMERS

Reframed: the realistic target is 3-5 paying clients in 12 months, with 8-12 programs touched via pilots or shadow studies. "100" does not apply; the total fit universe is likely tens of programs (NCCA's whole base is ~130 organizations, FACT).

### Pre-Launch (Weeks 1-4, January 2027)
| Tactic | Effort | Expected Result |
|---|---|---|
| Get legal read on Katya's non-compete and Justin's Dayforce agreement; confirm credentialing outside HR is clear | 1-2 days plus legal cost UNKNOWN | Go/no-go on scope |
| Build a target list of 60-100 programs from the NCCA directory, ISO 17024 lists, CLEAR member boards; flag those using essay/oral formats | 15-20 hrs | Named list |
| Recruit one psychometrician advisor/partner (ask via LinkedIn, ATP/ICE committee contacts; Katya's AI-research network for validation-study help) | 20 hrs | Sign-off capacity and credibility |
| Build synthetic-data demo evidence pack (agreement, drift, subgroup) and a one-page offer | 20-30 hrs | Sales asset |
| Decide sales ownership (Justin proposed) | 1 hr | Accountability |

### Launch (Weeks 5-8)
| Tactic | Effort | Expected Result |
|---|---|---|
| Outreach wave 1: 40 programs, A/B subject lines (see test plan) | 20 hrs | 3-6 booked calls |
| 10 discovery calls, structured script | 15 hrs | Real pain, price anchor, objections |
| Submit talk/poster to ATP 2027 (Feb 21, 2027, tentative) if deadlines remain; otherwise target CLEAR 2027 (Sept 20-23, Vancouver) call for proposals; deadlines UNKNOWN | 10 hrs | Credibility option |

### Growth to First 3-5 Clients (Weeks 9-52; compress or extend per signal)
| Tactic | Effort | Expected Result |
|---|---|---|
| 1-2 free retrospective shadow-scoring pilots on historical data | 60-80 hrs each | Measured agreement, first evidence pack |
| Convert best pilot to paid prospective shadow cycle (year-1 second-rater target) | 40 hrs | First paying client by ~month 6 (ASSUMPTION) |
| Case study with measured outcome (cost per response, turnaround, agreement) | 15 hrs | Proof for next 3-4 deals |
| Outreach waves 2-3 (60 more programs), partner pitch to 2 consultancies | 40 hrs | 2-3 more pilots |
| Attend one conference (ATP Feb 2027 if budget allows, CLEAR Sept 2027, or ICE 2027 once dates are public) | Cost UNKNOWN | Leads, partner intros |

**Communities & platforms to target:** ICE (credentialingexcellence.org: RFP board, NCCA directory, ICE Exchange), ATP (innovationsintesting.org), CLEAR (clearhq.org, regulatory boards, many in Canada and the US), NCME for validation credibility, LinkedIn groups for credentialing professionals. Specific online communities beyond these: UNKNOWN (not found).

**Key milestones:**
- [ ] Legal scope cleared and psychometrician partner lined up: week 4
- [ ] First 10 discovery calls: week 8
- [ ] First pilot data received: week 12
- [ ] Channel validation signal (>=5 calls from 40 sends): week 8
- [ ] First paying customer: month 6
- [ ] 3-5 paying clients: month 12 (stretch, see funnel math)

**Decision points**
- If fewer than 5 calls from the first 40 sends by week 8: rewrite the offer or shift to partner channel.
- If fewer than 8 discovery calls by week 12 yield a pilot: the wedge is not urgent enough; test a different framing (e.g., oral/practical recordings, turnaround time).
- If no program will provide historical data by week 16: consider synthetic or public datasets for a public evidence study, and treat the channel as credibility-only.
- If the first priced quotes come in below the rater-cost ceiling by a wide margin: raise price; if buyers say "our exam vendor will bundle this free": pivot to subcontracting to that vendor.

---

## COMPOUNDING & SCALE

**Channel stacking roadmap**
| Phase | Customer Range | Primary Channel | Secondary | Investment |
|---|---|---|---|---|
| 1 | 0-5 | Direct outreach + pilot | Founder hustle, one conference | <$3K cash + 20-30 hrs/wk each |
| 2 | 5-15 | Referrals + psychometrician partners | Conference talks, published validation | $3-8K (remains inside the <$10K cap only if costs stay low) |
| 3 | 15-40 | Partner channel and RFP responses as subcontractor | Inbound from evidence/case studies | Hire first sales/ops person (see triggers) |
| 4 | 40+ | Likely market ceiling for mid-size NA segment (UNKNOWN) | Larger programs / adjacent formats | n/a |

**Compounding projections:** (ASSUMPTION, LOW CONFIDENCE) 6 months: 0-1 paying client, 1-3 pilots; 12 months: 2-4 paying clients; 24 months: 6-12 if partners activate. No organic/SEO volume expected.

**Scale risks**
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Incumbents (ETS, Pearson, platform vendors like Questionmark/Surpass) bundle AI second-rating at low or zero marginal price | Medium-High | High | Compete on evidence packs and sign-off; offer as subcontract to platform vendors |
| Small universe (dozens of fits) caps revenue | High | Medium (bootstrap goal is 3-5 clients, then decide) | Treat as cash-flow business; expand to licensing boards |
| Reliance on a single psychometrician/partner | Medium | High | Two advisors; retain written methodology |
| Regulatory/accreditor change (NCCA AI guidance revisions; ISO/IEC 17024 expectations) | Medium | Medium-High | Track ICE/NCCA updates; build compliance into product |
| Frontier-model commoditization (brief's flagged risk) | High | High | Value sits in workflow, adjudicated disagreement data and sign-off, not the model |

**Hiring triggers**
| Role | When to hire | Revenue trigger | What they own |
|---|---|---|---|
| Contract psychometrician (beyond advisor) | After first 2 paying cycles | ~$40K ARR (ASSUMPTION) | Sign-off, evidence packs |
| Part-time account/sales lead with credentialing experience | After 3+ clients | ~$100K ARR (ASSUMPTION) | Outreach, RFP responses |

---

## BOTTOM LINE

**Distribution verdict:** PLAUSIBLE

**Validation gates passed:** 5/6. Failing: Gate 3 (CAC payback under 6 months is not demonstrable; sales cycle likely 6-12 months and pricing unverified). Gate notes: Gate 1 pass (named, countable segment); Gate 2 pass with caveat (organic channels exist, but founders' network does not reach credentialing buyers); Gate 4 pass (plan is concrete, reframed to 3-5 clients); Gate 5 pass (no single-platform dependency; ATP/ICE/CLEAR are venues, not gatekeepers); Gate 6 pass (NEEDS TESTING).

The segment is real, named and reachable by direct outreach, and NCCA guidance on human oversight fits the human-first, AI-second-rater wedge. The biggest distribution risks are that neither founder has standing with credentialing buyers (the founders' network is HR and AI, and the HR side is blocked by the non-compete), that sales ownership is undecided, and that the fit universe is only dozens of programs. Frontier-model commoditization is a pricing risk but not a distribution blocker.

**The honest answer to "can we reach paying customers?":** Probably 1-3 paying clients in 12 months with disciplined outreach and a credible psychometrician partner; 3-5 is a stretch without warm introductions the founders do not currently have.

**Top 3 actions for the next 30 days:**
1. Get legal clearance on both agreements (Katya's non-compete scope, Justin's Dayforce agreement) before any outreach; confirm credentialing outside HR is clear.
2. Recruit one psychometrician advisor with NCCA/ISO 17024 experience (ask ATP/ICE committee members and ex-testing-company staff) and build the 40-name target list.
3. Send the first 40 outreach emails with the free shadow-scoring offer and book 10 discovery calls; in the same period verify whether Pearson VUE, Prometric, PSI, Cambium or Meazure already bundle constructed-response AI scoring.

---

## DIGEST (for orchestrator consumption)

**GTM strategy verdict:** PLAUSIBLE
**Validation gates passed:** 5/6 (failing: Gate 3, CAC payback under 6 months, because sales cycles are likely long and pricing is unverified)
**Key findings:**
1. The beachhead is real and countable: NCCA has accredited about 315 programs from about 130 organizations (ICE), and many score constructed responses with two human raters plus a third on disagreement (CCHI, ETS conditional double scoring), which is the slot the wedge replaces. The share with constructed-response formats is UNKNOWN.
2. Regulatory timing helps a human-first design: NCCA AI guidance (draft Dec 2024, final v1.1) requires qualified human oversight and reporting of AI use in scoring. Competitors exist as platform features or incumbents (ETS, Questionmark/Learnosity, Surpass, RM), but no evidence-pack-first startup service was found; whether Pearson/Prometric/PSI/Cambium offer it is UNKNOWN.
3. Reachability is the weak point: the founders' network (HR and AI researchers) does not reach credentialing buyers, HR credentialing is off-limits by the non-compete, sales ownership is undecided, and the fit universe is only dozens of programs. Buyers gather at ATP (Feb 21, 2027 tentative), CLEAR (Sept 20-23, 2027, Vancouver) and ICE Exchange (2027 dates UNKNOWN). No per-response pricing was found; all economics are low-confidence assumptions.
**Beachhead drift:** ALIGNED on segment (mid-size NA certification/licensing bodies); channel gap is a reachability issue, not drift.
**The honest answer:** A psychometrician partner plus pilot-first founder outreach can plausibly land 1-3 paying clients in 12 months, but 3-5 needs warm introductions the founders do not currently have.
