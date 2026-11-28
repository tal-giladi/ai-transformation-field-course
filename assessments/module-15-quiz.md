# Module 15 quiz — Crescent Bank

Ten scenario questions on the seventh engagement: entering a regulated bank as the new head of an AI centre of excellence with no line authority and a design approved before you arrived; testing "40 pilots and nothing in production" as a claim; testing a pilot register against contracts, evals, usage logs, card lines and the proxy; telling copies, duplicates and shared patterns apart; measuring a review queue in the gatekeeper's own units; escalating a live data exposure the same day; reading usage with the right denominator; choosing between central, federated and hub-and-spoke on the bank's own evidence; writing decision rights and validation depth by risk tier with the tier rule owned by model risk management; specifying the paved roads and the catalogue; triaging 40 builds with rules written first, merging under one owner, finding the dependencies a cut would break; a 12-month plan with gates; and delivering the hardest finding to the CEO. The pass mark is 70% (7 of 10).

<!-- QUIZ:START (generated from .quiz.yaml) -->

## Questions

Answer every question on paper or in a note before opening any answer. Then open each **Answer** to check yourself and count your score.

### Question 1

You start as head of a new AI CoE in a bank. The board has approved a 16-person central team, the CEO promised "ten in production by December", and you have no authority over the unit heads. What does your mandate memo say about the approved design?

- **A.** That it is the plan, and the memo schedules the hiring of the 16.
- **B.** That it is the starting point you will test, with changes taken to the sponsor first.
- **C.** That it is wrong, with your alternative attached for the sponsor's signature.
- **D.** Nothing: the design is the board's business and outside your scope.

<details><summary>Answer</summary>

**B.** You have no evidence yet and your sponsor wrote the design, so you neither adopt it as the answer nor attack it. Keeping it in scope as the starting point lets you change it with evidence, through the person who has to carry the change to the board.

</details>

### Question 2

A register has 43 rows. Which pair is two separate builds of the same task, rather than one build listed twice or two builds that only share a pattern?

- **A.** Two rows with the same environment, the same test set and identical eval results.
- **B.** A branch FAQ and an HR policy FAQ, both answering staff questions from documents.
- **C.** Two units summarising customer complaints, each on its own vendor and tenant.
- **D.** A procedure assistant and a knowledge assistant on the same assistant platform.

<details><summary>Answer</summary>

**C.** The same task on the same kind of data, built twice, is a duplicate to merge. Shared environment and test set is one build counted twice; two Q&A assistants over different documents, or two assistants on one platform, share a pattern or a platform, not a task.

</details>

### Question 3

The validation team has 3 AI review slots a quarter, and full validation takes 2 slots. 40 builds are waiting. The board's plan adds a 16-person central build team. What is the effect on the time to clear the queue?

- **A.** None: it is still about 27 quarters, because the gate sets the pace.
- **B.** It roughly halves, because better-built pilots pass validation sooner.
- **C.** It falls by a quarter, as the central team frees units to document better.
- **D.** It cannot be known until the central team has worked for a year.

<details><summary>Answer</summary>

**A.** 80 slots at 3 a quarter is 26.7 quarters whoever builds. Adding capacity upstream of a binding constraint lengthens the queue; only changing who decides and how deep each validation goes moves it.

</details>

### Question 4

A team has sent customer names and card digits to a public LLM API since April, on a corporate card, because its approved pilot has been on hold for nine months. What is the right first move?

- **A.** Block the host through IT and report the team to HR the same day.
- **B.** Let it run until your findings memo, so that the evidence is complete.
- **C.** Ask the unit head to stop it quietly and keep it out of the memo.
- **D.** Escalate today to the CISO, DPO and CIO, with an interim route.

<details><summary>Answer</summary>

**D.** A live exposure goes to its owners the day you find it; blocking is their decision. An interim route onto the approved pilot keeps the work from moving to phones; punishment, delay or a quiet fix leaves the exposure running or hidden.

</details>

### Question 5

The CFO wants to cancel the bank-wide assistant because "usage is 16%" (250 weekly active users of 1,600 seats activated before training). 380 users have been onboarded. What do you put on the table?

- **A.** Agreement: 16% is too low to justify the biggest single line.
- **B.** A counter-claim that the CFO's figure is wrong and should be withdrawn.
- **C.** Usage with each denominator, and the two pilots that run inside the assistant.
- **D.** A request to postpone the decision for a year while usage grows.

<details><summary>Answer</summary>

**C.** 250 of 380 onboarded is 66%, and the pilot teams are near 70%; 16% says how many seats were activated before training. Showing the denominators and the dependencies turns the cut into a decision on evidence instead of a fight over one number.

</details>

### Question 6

You are writing decision rights for AI go-live. Which design fits a bank under a model-risk directive that allows proportionality and asks for independent validation?

- **A.** Every go-live through one committee with full validation, so the bar is the same for all.
- **B.** Unit heads decide every go-live in their unit, with a light check for all models.
- **C.** The CoE decides every go-live, since it sees the whole portfolio.
- **D.** Low in the unit, medium with hub standards, high to full validation.

<details><summary>Answer</summary>

**D.** Decision rights by tier keep full independent validation where the risk is and stop filling the queue with tools a person checks item by item. One committee for all is today's queue; unit-only or CoE-only decisions lose independence for high-risk models.

</details>

### Question 7

Who should own the rule that sorts AI builds into low, medium and high tiers?

- **A.** Model risk management, with the AI policy referring to its rule.
- **B.** The AI CoE, which designs the route and runs the catalogue.
- **C.** Each unit head, who knows their own builds best.
- **D.** The vendors, who know what their products can and cannot do.

<details><summary>Answer</summary>

**A.** The rule decides what skips central validation; if the people who want things live write it, nobody trusts it and the CRO will not back it. Model risk owns the rule, the CoE runs the route, and the unit's or vendor's own label is evidence, not the tier.

</details>

### Question 8

You find a "pilot" used every day in 31 branches for 15 months on a sandbox whose contract says "pilots only, no production use". What do you do with it in the new design?

- **A.** Switch it off until it has passed full validation, so no rule is broken.
- **B.** Register it as in use now, give it one owner, move it to production terms and its tier route.
- **C.** Leave it as a pilot, since branches rely on it and changing its status would raise questions.
- **D.** Ask internal audit to approve it as an exception before anything else happens.

<details><summary>Answer</summary>

**B.** Calling it a pilot does not change that people rely on it; the honest move is to list it as in use, with an owner and a dated route (low tier here) and its infrastructure fixed. Switching it off sends tellers back to guessing; internal audit tests, it does not approve.

</details>

### Question 9

Triaging 40 builds, you want the stop list to survive 14 unit heads. Which approach does that?

- **A.** Ask each unit head to nominate one of their own pilots to stop.
- **B.** Stop the pilots with the lowest claimed benefit, from the register.
- **C.** Write dated stop rules, agree them with the CRO, then apply them.
- **D.** Let the Management Committee vote on each pilot at the readout.

<details><summary>Answer</summary>

**C.** Rules fixed before you look at the list make every stop checkable against its own evidence (a failed threshold, no owner, no users, an open compliance question). Quotas, claimed benefits and votes measure influence or optimism, not whether a build works.

</details>

### Question 10

The hardest finding for the CEO is that "nothing in production" was untrue and the bank's answer to its supervisor needs correcting. How do you deliver it?

- **A.** In the committee, with the evidence, so the finding is minuted and cannot be softened.
- **B.** In a memo to the board, so the CEO cannot be accused of hiding it.
- **C.** Not at all for now; it can wait until the new design has shown results.
- **D.** Privately first, from his own words on success, with the correction as the CCO's plan.

<details><summary>Answer</summary>

**D.** The same finding lands differently when it starts from what the CEO said he wanted and comes with a plan owned by the right person. Correcting him in front of his committee or going around him makes him defend the past; waiting leaves the record wrong.

</details>

<!-- QUIZ:END -->

## Revisit by topic

- The new head of a CoE's entry role, the mandate with the CEO's headline as a claim, scope set to every AI use, the advisory boundary in a bank, the first-day read: [15.1 · The call](../lessons/module-15/lesson-01.md)
- Interviews with the gatekeepers, the units and the front line; the register tested against every other file; AI in real use and outside the register; the queue in review slots; the denominators; the same-day escalation; the findings memo: [15.2 · Discovery](../lessons/module-15/lesson-02.md)
- The portfolio baseline and the three numbers, the binding constraint in arithmetic, an opportunity map of mostly non-AI options, money counted twice, the one-page case: [15.3 · Diagnosis](../lessons/module-15/lesson-03.md)
- Operating-model drift, the three archetypes on the bank's evidence, hub constants and spoke variables, decision rights and validation by tier, the review queue, the paved roads and the catalogue, the route in, pre-wiring the policy change: [15.4 · The hard part: an operating model that scales](../lessons/module-15/lesson-04.md)
- Triage rules before the list, clean–tier–stop–merge–route, one owner per merged build, patterns vs duplicates, dependencies and the contested budget line, review load and money, the 12-month plan with gates, the simulation: [15.5 · Decide: triage, design and a 12-month plan](../lessons/module-15/lesson-05.md)
- One recommendation and two recommend-againsts, the integration check, the rehearsal with the CEO, the decision record with a stop rule, the handover and the futures: [15.6 · Readout and debrief](../lessons/module-15/lesson-06.md)

## Module project

The quiz checks your judgement; the project checks your work. Do both: [Crescent Bank](../projects/m15-crescent-bank.md).
