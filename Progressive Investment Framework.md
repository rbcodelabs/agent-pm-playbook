# Progressive Investment Framework

> How to move from idea to scale with confidence, spending only what each question needs.

**Part of:** [Agentic PM Playbook](Agentic%20PM%20Playbook.md)
**Last updated:** 2026-05-15
**See also:** [Discovery Health Metrics](Discovery%20Health%20Metrics.md), [PM Tool Integration Guide](PM%20Tool%20Integration%20Guide.md), [Signal Ledger](Signal%20Ledger.md), [Autonomy Policy](Autonomy%20Policy.md)

> [!note] Gates are assessments, not blocks
> Per the [Autonomy Policy](Autonomy%20Policy.md), agents check these criteria honestly and act on the result:
> advance the stage when criteria are met; when they are not, say so plainly, record the
> risk, and draft the cheapest Test. Archiving a Solution, recruiting participants, and
> spending money still need a human.

> [!note] What the gates gate
> In the [Loop hierarchy](guides/the-loop.md) (Opportunity → Outcome → KR → Solution → Test,
> with Roadmap Items hanging off a Solution), investment gating decides when a **Solution**
> may advance. Evidence accumulates on the **Opportunity**; the Outcome and KR say what the
> Solution must move; **Tests** are how a Solution earns each gate. A Roadmap Item is
> admitted only after its Solution clears the Testing → Building gate. Before any Solution
> exists, the stage describes the Opportunity (Exploring, Validating).

---

## The Problem with "Are We Ready to Build?"

Teams get stuck because they treat build commitment as a single binary decision. You're either ready or you're not. That framing produces two failure modes that look like opposites but come from the same mistake:

**Moving too fast:** A stakeholder pushes for a feature, the team does a few interviews, someone says "users want this," and it goes into the sprint. Six weeks of engineering later, nobody uses it.

**Moving too slow:** A team discovers a real Opportunity, ideates good Solutions, but can't agree on whether they have "enough" evidence to commit. Discovery work keeps accumulating. Nothing ships.

The fix is replacing the binary question with a progression of smaller questions — each one cheaper and faster to answer than the final build commitment. You never ask "should we build this?" all at once. You ask five smaller questions in sequence, each one building on the last.

---

## The Five Stages

Each stage has a specific question it answers, a minimum evidence threshold to enter it, an investment ceiling that caps what you spend before answering, and a clear exit condition that moves you forward.

| Stage | Question being answered | To enter this stage | Investment ceiling | Exit condition |
|---|---|---|---|---|
| **Exploring** | Is this a real customer problem? (stage of the Opportunity) | 1 verbatim quote from a real user, attached to the Opportunity | Discovery time only. No build. | 2+ independent sources with consistent underlying need |
| **Validating** | Is this problem widespread and worth solving, and what would capturing it change? (Opportunity; Outcome and KRs drafted) | 2+ independent sources, customer-voice framing | Discovery time + Solution ideation | Outcome with 2–3 KRs; 3+ Solutions under a KR explored; the leading Solution's riskiest assumption named and ranked |
| **Testing** | Does our proposed Solution work? (stage of the Solution) | Riskiest assumption named, kill condition written before the Test starts | Cheapest Test that answers the question (see Test types below) | Riskiest assumption passed the test. Kill condition not triggered. |
| **Building** | Does the built thing move the KR? | 1+ passed Test on the Solution, whose parent KR is in the active cycle | One focused team, time-boxed sprint | Real usage data showing metric movement (not test data) |
| **Scaling** | Should we invest to grow this? | KR movement confirmed with real users | Full investment | KR target reached, or strategic decision to extend the cycle |

The investment ceiling matters as much as the evidence threshold: a sprint team on a Solution still in Testing, or a fake door on something real users already validated, both spend the wrong amount.

---

## Test Types

Testing is the stage teams understand the least, because "run a test" usually gets interpreted as "build a feature and measure it." That is the most expensive kind of Test. There are five cheaper options that come first. Each is a **Test** on one Solution assumption, with success and failure criteria written before it runs, and its result is logged against the KR the Solution moves.

Listed from cheapest to most expensive. Always use the cheapest Test that can answer the question.

---

### 0. Copy & Micro-Content Test

**What it is:** The cheapest possible test. You are not validating a Solution — you are choosing between two or three concrete wordings, labels, or small UI elements (a headline, a CTA button, an email subject line, an error message, an empty-state illustration). This rung exists because teams routinely treat these decisions as internal debates instead of testable questions.

**What it answers:** Which version of this specific piece of content or element performs better with real users — not whether the underlying feature or flow has value. That question is already settled; this is refinement, not discovery.

**How it works:** Ship the variants to real users with the least ceremony possible. Options in order of preference: (a) a live split on existing traffic if the surface already has volume — no new infrastructure, just swap the string behind a simple randomizer; (b) a five-second preference test with 5-10 real (not internal) users — show each variant, ask which is clearer or more compelling, and why; (c) sequential rollout — ship variant A for a few days, then variant B, and compare the metric that matters (click-through, signup completion, reply rate). Do not convene a meeting. Do not collect internal opinions from the team, design, or leadership as the deciding input — those are inputs to generating candidate variants, never to picking the winner.

**Example:** The team can't agree whether the onboarding CTA should read "Get Started" or "Start Free Trial." Instead of a 30-minute debate, split live traffic 50/50 for three days and measure click-through to the next step.

**Investment:** Hours to a day. No engineering beyond a string swap or a simple randomizer. No recruiting pipeline — real users you already have, not a research panel.

**Watch out for:** This rung is not a substitute for the assumption ladder (the other Test types below). If the disagreement is really about whether the feature itself should exist, or what the feature should do, that is a demand or value assumption — use a fake door or concierge test instead. Copy tests answer "which wording wins," not "does anyone want this."

---

### 1. Fake Door (Smoke Test)

**What it is:** You build the door but not the room. A button, a menu item, a landing page, or a CTA that measures whether users take an action — before the feature exists.

**What it answers:** Is there demand? Will users actually try to use this if it exists?

**How it works:** The user clicks the button or signs up for the feature. Instead of seeing the feature, they see a message: "This is coming soon — you're on the list." You measure click-through rate, sign-up rate, or opt-in rate.

**Example:** You want to know if users would pay for a premium export feature. You add an "Export to PDF" button behind a "Pro" badge on the pricing page. You track how many users click it before building anything.

**Investment:** 1-3 days to set up. No engineering required beyond a simple redirect.

**Watch out for:** A high click-through rate shows demand but not willingness to pay or sustained use. It answers "do people want this?" not "will people use this regularly?"

---

### 2. Concierge

**What it is:** You manually deliver the Solution for a small number of users — pretending the technology exists. A human does the work that software would eventually do.

**What it answers:** Does the Solution actually work for real users? Are they willing to engage with it repeatedly? Is the core value hypothesis correct?

**How it works:** Recruit 3-8 users. Manually provide the outcome your feature would produce. Watch what they do with it. Observe what breaks.

**Example:** You want to build a weekly AI-generated summary of a user's activity. Before building the AI, you manually write the summary yourself each week for 5 users and email it to them. You watch whether they read it, forward it, or reference it in other work.

**Investment:** 1-2 weeks to design and run. Some PM or team time to deliver the manual service. No engineering.

**Watch out for:** The "concierge effect" — users behave better when a human is delivering something than they would with an automated version. The test validates value, but not at scale.

---

### 3. Prototype Test (Wizard of Oz)

**What it is:** A lo-fi or clickable prototype that simulates the experience. In a Wizard of Oz test, a human operates the system behind the scenes while the user believes it is automated. In a lo-fi prototype test, the user interacts with a static or clickable mockup.

**What it answers:** Does the interaction design work? Can users complete the core task? Does the UX match their mental model?

**How it works:** Build a Figma prototype, a clickable mockup, or a manual simulation. Run 5-8 moderated sessions with users. Watch where they get confused, where they stop, what they say.

**Example:** You want to test a new onboarding flow before rebuilding it. You build a Figma clickable prototype and run 6 video calls where users try to complete onboarding. You watch without intervening. You note every moment of confusion.

**Investment:** 1 week to build the prototype, 1 week to run sessions. Design time, minimal engineering.

**Watch out for:** Users in a test environment are more tolerant than real users. Observed confusion in a prototype test will likely be worse in production, not better.

---

### 4. A/B Test

**What it is:** You build both versions of something and show different versions to different segments of real users simultaneously. You measure which version produces better outcomes.

**What it answers:** Does version A or version B perform better with real users at real scale?

**How it works:** Split your live user base (or a subset) into two groups. Show group A the current experience and group B the new version. Run the test until you reach statistical significance.

**Investment:** 2-4 weeks of engineering to build both versions, 2-6 weeks to run with enough traffic for significance. This is not a cheap test.

**Watch out for:** A/B tests require significant traffic to produce meaningful results. Running an A/B test on low-traffic features produces noise, not signal. If you don't have the volume, use a prototype test instead and accept qualitative results. Also: A/B tests tell you which version wins, not why. Combine with qualitative sessions if you need to understand the mechanism.

---

### 5. Staged Rollout

**What it is:** You have built the feature and are releasing it to increasing percentages of your user base — 5%, 20%, 50%, 100% — while monitoring for unexpected behavior, errors, or metric movement.

**What it answers:** Does this hold up at scale? Are there failure modes that only appear with real users and real data?

**Investment:** Ongoing. This is not a discovery Test — it is a release strategy. By this stage you have already answered the core product questions.

**Watch out for:** Using staged rollout as a substitute for earlier-stage validation. "We'll learn from the rollout" is not a testing strategy — it means you are committing engineering resources to something you have not validated.

---

## The Transition Gates

Projects using `approved_build_policy` reuse one explicit human approval of exact scope
through a tested PR with the [Approved Build workflow](skills/build-authorization/SKILL.md).
Merge and production retain separate authority.

Each checkpoint is a question answered with evidence, not a gut check or a consensus vote. An unmet criterion is reported as a named risk with the cheapest next Test; it does not freeze the work. Each gate advances one Solution (or, for the first two gates, the Opportunity it addresses), and the result is recorded on that record.

### Exploring → Validating

- Do you have 2 or more independent sources with the same underlying customer need?
- Is the Opportunity expressed in customer language, not solution language, with the evidence attached to it?
- Does it name a segment, and can you state the Outcome (a customer-behavior change) that capturing it requires, with 2–3 KRs in the active cycle?

If any of these is no, the Opportunity is still Exploring. Gather more signal.

### Validating → Testing

- Have you considered 3 or more distinct Solutions under the KR they would move? (Not committed to one — considered.)
- Have you identified the riskiest assumption the leading Solution depends on?
- Have you written a kill condition: the specific result that would make you stop?

Write the kill condition before the Test starts. "We'll evaluate results when they come in" is not a kill condition; if none exists, draft one.

### Testing → Building

- Did the riskiest assumption pass its Test?
- Was the kill condition triggered? (If yes, say so plainly and recommend archiving the Solution with the reason.)
- Is the Solution's parent KR, and the Outcome above it, still active in the current cycle?
- Has the team agreed on what the MVP is — the smallest version that delivers the core value?

If any of these is no, recommend another Test or archiving. Building anyway carries the open assumption as a recorded risk. Clearing this gate is what admits a Roadmap Item for the Solution; a Solution with no cleared gate cannot reach the roadmap.

### Building → Scaling

- Do you have real usage data (not test data) showing the Solution moves its parent KR?
- Have you confirmed no significant failure modes in the live rollout?
- Is the KR movement large enough and consistent enough to justify deeper investment?

"Users like it" is not KR movement. You need the number the team said it would move, moving in the direction you predicted, with enough data to trust the signal.

---

## Handling Pressure

Pressure to skip stages comes from two directions. In both cases, name the tradeoff and offer the faster Test; the team decides.

### Stakeholder pressure (from above)

Stakeholders pushing to ship are usually solving for speed or visibility. Offer the Test that answers faster than a full build.

**When a stakeholder says "just build it":**

> "We can get an answer in [X days] with a [fake door / concierge / prototype] Test — that's faster than a sprint and it tells us whether to commit the engineering time. If the test validates it, we move immediately. If it doesn't, we just saved [N] weeks. Want me to design the test?"

**When a stakeholder says "we've been in discovery too long":**

> "We're at [stage]. The specific question we still need to answer is [question]. Once we have that, we move. The Test takes [X days]. What would make you comfortable that we've answered it?"

**When a stakeholder says "I already know users want this":**

> "Let's run the fake door Test to confirm that — it takes three days and if you're right, we have data to back the decision. If there's a wrinkle in the demand signal, better to know now. Either way, we're faster."

---

### Team pressure (from within)

Engineers who want to build are not wrong. Point that energy at the smallest real build.

**When an engineer says "let's just build it and see":**

> "What's the riskiest assumption here? If we're wrong about [assumption], how much of what we build becomes wasted work? Let's design the Test to be as build-like as possible so you get to ship something real."

**When the team says "the prototype is good enough, let's ship":**

> "The prototype validated the interaction design — that's great, that's what it's for. What we don't know yet is whether real users use it consistently. That's what the MVP is for. Let's scope the MVP to the minimum that answers that question."

**When the team says "we've been testing forever":**

> "Have we written the kill condition yet? Once we agree on what failure looks like, we run the Test, read the result, and we're done. The Test doesn't end when we feel good — it ends when the condition is met. What should the kill condition be?"

**When the team can't agree on copy, wording, or a small UI element:**

> "This has turned into an internal debate about which version we like best. That's a question real users can answer faster than we can argue about it. Let's ship both to a small slice of traffic for a day or two and let the data pick — that's cheaper than the meeting time we're spending on it now."

---

## How This Maps to Your PM Tool

The stages above map directly to the status workflows in [PM Tool Integration Guide](PM%20Tool%20Integration%20Guide.md). Whatever the provider, preserve the Loop parent chain and stable IDs (`OPP-n`, `OUT-n`, `OUT-n-KR-n`, `SOL-n`, `TST-n`); see [The Loop](guides/the-loop.md).

**JPD + Jira:**

| Stage | JPD Status | Notes |
|---|---|---|
| Exploring | Exploring | Opportunity added, evidence gathering underway |
| Validating | Validating | 2+ sources confirmed; Outcome and KRs drafted; Solution ideation begun |
| Testing | Testing | Test running. Kill condition logged in the Jira issue that represents the Test. |
| Building | Building | Linked to Jira sprint stories |
| Scaling | Shipped + new cycle | KR movement confirmed. Begin scaling investment or a new cycle. |

**Linear + Obsidian:**

| Stage | Linear Status | Notes |
|---|---|---|
| Exploring | Exploring | Opportunity issue created, ledger entries linked |
| Validating | Exploring | Still in Linear Exploring — update the Opportunity's confidence to Medium |
| Testing | Testing | Test issue created as child of the Solution issue |
| Building | In Progress | Linked sprint stories |
| Scaling | Done | KR movement confirmed. Archive or extend. |

---

## The Agent Prompt

Use this at any transition gate to get a structured readiness assessment:

```
Assess whether this Solution (or, for the first two gates, this Opportunity) is ready to move from [current stage] to [next stage].

Current stage: [Exploring / Validating / Testing / Building]
Target stage: [Validating / Testing / Building / Scaling]

For the transition, check:
1. Have all the entry conditions for the next stage been met? List each condition and whether it is satisfied.
2. What is the single most important thing that is not yet answered?
3. If we moved to the next stage without resolving that, what is the specific risk?
4. What is the cheapest way to resolve the open question before moving?

Opportunity, Outcome, KR and Solution (with IDs): [PASTE]
Signal ledger entries on the Opportunity: [PASTE relevant entries]
Current Test status: [PASTE if in Testing]
```

---

## Connected Docs

- [Agentic PM Playbook](Agentic%20PM%20Playbook.md) — Section 3.5 (Assumption Mapping and Test Design; older copies may title it "Experiment Design")
- [Discovery Health Metrics](Discovery%20Health%20Metrics.md) — tree health and evidence quality thresholds that feed into the gate criteria
- [Signal Ledger](Signal%20Ledger.md) — the source of signal counts and confidence levels used at each gate
- [PM Tool Integration Guide](PM%20Tool%20Integration%20Guide.md) — status workflow mapping for JPD and Linear
- [Agentic PM — Agent Capability Framework](Agentic%20PM%20%E2%80%94%20Agent%20Capability%20Framework.md) — Test Minimalism and Null Hypothesis Awareness skills
- [The Loop](guides/the-loop.md) — the levels, parent rules, and IDs these gates operate on
