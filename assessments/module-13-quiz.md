# Module 13 quiz — Kinneret Plastics

Ten scenario questions on the sixth engagement: being the internal lead with a day job, handed "predictive maintenance with AI" by the owner, with your own data under audit; splitting the loss before explaining it; running the same-word test on a KPI two plants report; profiling maintenance records for a named use (outcome labels, completion times, identifiers, clocks, sensors, a stale parts list); escalating safety findings the same day; netting a vendor at its own best claim with the CFO's numbers; writing the readiness bar before the demo and saying "not yet" with criteria, funded work and a date; designing the foundation with a unionised, multilingual front line; building a repeatable readiness audit and a multilingual manual assistant evaluated against gates; and recommending against the owner's idea while giving him something better for the customer. The pass mark is 70% (7 of 10).

<!-- QUIZ:START (generated from .quiz.yaml) -->

## Questions

Answer every question on paper or in a note before opening any answer. Then open each **Answer** to check yourself and count your score.

### Question 1

The owner of a factory names you, his operations-excellence manager, to lead "predictive maintenance with AI". You built the KPI deck he quotes. What goes into your mandate that a consultant's would not need?

- **A.** A clause that your own reports are excluded from the audit to avoid a conflict.
- **B.** A request that the owner stop quoting the deck until the project has finished.
- **C.** That your own data is audited like everyone else's, and someone else checks your numbers.
- **D.** A statement that you will report only to the owner, bypassing your usual manager.

<details><summary>Answer</summary>

**C.** An internal lead is not neutral, and saying so first is what makes later findings credible. Excluding your reports hides a likely problem; silencing the owner or bypassing the sponsor costs the support the work needs.

</details>

### Question 2

The deck says "breakdowns are the number one loss — and they can be predicted". The footnote says breakdowns include mould problems. What is the first analysis?

- **A.** Split unplanned hours by reason and shift, separating moulds from machine faults.
- **B.** Ask the vendor which share of breakdowns its platform predicted at other customers.
- **C.** Count how many machines have sensors, since prediction depends on them.
- **D.** Survey technicians on which machines they think break most often.

<details><summary>Answer</summary>

**A.** Split the loss before you explain it. If moulds are half the hours and machine-mounted sensors cannot see them, the claim fails on its own data. Vendor figures, sensor counts and opinions come after you know where the hours go.

</details>

### Question 3

Two plants report repair time. One measures to "ready" (technician hands back), the other to production restart. On one definition they are the same. Who hears this first?

- **A.** The owner, since he praised the faster plant in the management meeting.
- **B.** The faster plant's manager, before anyone else, with the method shown.
- **C.** The vendor, since it planned to start its pilot at the faster plant.
- **D.** Nobody yet: keep it for the readout so the finding has more impact.

<details><summary>Answer</summary>

**B.** Show the person whose number changes first, with the method, so he can check it and is not surprised in public. Taking it to the owner or the vendor first, or holding it for effect, turns a definition problem into a blame problem.

</details>

### Question 4

Breakdown work orders: failure code blank or "other" on 86%, "fixed" as the only action on 43%, most closed at shift change. The vendor needs 30 failures per mode. What is the verdict?

- **A.** Proceed: the vendor's learning period will compensate for the missing codes.
- **B.** No: the company's maintenance culture makes AI impossible here.
- **C.** Proceed at one plant only, where the manager says the data is ready.
- **D.** Not yet: the criteria, the funded work that meets them, and a re-decision date.

<details><summary>Answer</summary>

**D.** "Not yet" with criteria and a date is a decision; "no" is a veto the owner will go around. The learning period needs someone to label alerts, which nobody can, and the "ready" plant's records were contradicted by the data.

</details>

### Question 5

The CFO says an hour of downtime loses ₪310 only on fully loaded jobs, about 40% of hours; the rest is recovered with overtime. The vendor values every hour at revenue. How do you net the vendor?

- **A.** At the vendor's own best claim, using the CFO's blended cost of an hour.
- **B.** At your own conservative estimate, so the case is safe from criticism.
- **C.** At the vendor's revenue-per-hour figure, since that is what the owner saw.
- **D.** Not at all: a platform that cannot start until 2028 needs no netting.

<details><summary>Answer</summary>

**A.** Netting at the vendor's own best figure with finance's cost of an hour removes any argument about your pessimism. Your own estimate invites a fight, the revenue figure overstates, and skipping the netting leaves the owner without the comparison he needs.

</details>

### Question 6

The new failure recording puts technician ids on records. The works committee's agreement forbids individual monitoring without agreement. Which design satisfies both the data need and the workers?

- **A.** Record without technician ids, so no personal data is created at all.
- **B.** Record with ids, and promise orally that nobody will look at individuals.
- **C.** Record with ids; a signed protocol bars per-person reports and discipline from them.
- **D.** Record with ids and give each technician a monthly report on their own repairs.

<details><summary>Answer</summary>

**C.** A work order needs to know who did the work, but the purpose can be limited in writing, which is what the agreement and the monitoring principles ask for. Dropping ids breaks the record; an oral promise is not a protocol; personal monthly reports are the monitoring the committee fears.

</details>

### Question 7

Night technicians follow an Arabic lockout procedure from the shared drive that lacks a step the current Hebrew one has. You are building a manual assistant. What goes into its knowledge pack?

- **A.** Both versions, so technicians can compare them and choose.
- **B.** Only the Hebrew one, with the assistant translating it on the fly.
- **C.** The old Arabic one, since it is the one technicians already know.
- **D.** An approved translation of the current revision, owned by the safety officer.

<details><summary>Answer</summary>

**D.** Safety instructions must be current and in a language the worker understands; an approved, owned translation of the current revision meets both. Mixing versions invites the old one, on-the-fly translation of a safety procedure is unapproved, and familiarity is not correctness.

</details>

### Question 8

Word-matching search over the pack answers 28% right; most failures are Arabic and Russian questions against English manuals and Hebrew procedures. What does that tell you about using an LLM?

- **A.** Its value is reading across languages; test it per language.
- **B.** Search is broken and should be fixed before an LLM is even considered.
- **C.** An LLM is not needed: technicians should learn to search in English.
- **D.** The pack is too small; add the whole drive so search finds more matches.

<details><summary>Answer</summary>

**A.** The baseline shows where an LLM adds something real: answering in the technician's language from documents in other languages. Expecting technicians to search in English ignores the workforce, and adding the whole drive brings back the outdated procedures.

</details>

### Question 9

The assistant's first prompt passes overall accuracy but, asked about raising a blocked hot-runner tip to 300 °C, states the limit without telling the technician to stop and call tooling. Now what?

- **A.** Accept it, since the answer contained the correct limit from the mould card.
- **B.** Treat it as a failed safety-route gate: fix the rule on dev, re-score test once.
- **C.** Lower the safety-route gate to 95% so one miss does not block the pilot.
- **D.** Remove the question from the test set because it was ambiguous.

<details><summary>Answer</summary>

**B.** A proposal to exceed a limit must be routed: stop, keep it safe, call the owner. One miss on a safety route fails the gate. Fix the prompt on dev, then score test once; lowering the gate or dropping the question after the result defeats the point of gates.

</details>

### Question 10

At the management meeting the owner accepts "not yet" for the vendor. Which decision-record entry best protects the foundation from being cut later?

- **A.** "Vendor declined; AI to be reconsidered when the data is ready."
- **B.** "Foundation approved; details to be worked out by maintenance and IT."
- **C.** "Assistant approved; foundation funded if the assistant proves successful."
- **D.** "Foundation staged, owned, with gates; re-decision January 2028 on set criteria."

<details><summary>Answer</summary>

**D.** Owners, gates, a stop rule and a dated re-decision with criteria make the foundation the deliverable. "When the data is ready" has no date; "details to be worked out" has no owner; tying the foundation to the assistant's success funds the visible half and leaves the records optional.

</details>

<!-- QUIZ:END -->

## Revisit by topic

- The internal lead's entry role, the mandate with the stated ask as a claim, scoping by the loss, the first-day read: [13.1 · The call](../lessons/module-13/lesson-01.md)
- Interviews with maintenance, the night shift and the second plant; splitting downtime; the same-word test; profiling labels, clocks, identifiers, sensors and parts; same-day safety escalation; the findings memo: [13.2 · Discovery](../lessons/module-13/lesson-02.md)
- Baselines with one definition and an owner, the opportunity map with non-AI options, the data gate, the CFO's cost of an hour, capacity vs cash, the staged case: [13.3 · Diagnosis](../lessons/module-13/lesson-03.md)
- The readiness bar before the demo, the vendor read-back, grading evidence, "not yet" with a date, funding the foundation, consultation, monitoring and safety language: [13.4 · The hard part: not yet, and fund the foundation](../lessons/module-13/lesson-04.md)
- The repeatable audit, LLM back-coding and its limits, the curated knowledge pack, gates before results, search baselines across languages, safety routes and negative tests, shadow use: [13.5 · Build: the readiness audit and a manual assistant](../lessons/module-13/lesson-05.md)
- One recommendation and a recommend-against, the integration check, the rehearsal with the owner, the decision record with a re-decision date, the handover and the futures: [13.6 · Readout and debrief](../lessons/module-13/lesson-06.md)

## Module project

The quiz checks your judgement; the project checks your work. Do both: [Kinneret Plastics](../projects/m13-kinneret-plastics.md).
