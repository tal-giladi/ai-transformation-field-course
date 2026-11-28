# Module 9 quiz — Meridian Mutual

Ten scenario questions on the Meridian Mutual engagement: reading a sponsor's proposal and a data room on day one as an internal head of AI in a supervised insurer, discovery with a process owner, a frontline handler and an affected claimant, reconciling three cycle-time baselines and finding the real bottleneck, classifying AI and AI-like systems by impact, an outcome test across groups and a pass / flag / block deployment verdict under Israeli law, a document-extraction pilot with a field-level eval and a fairness check, and the readout and decision record. Each question is a decision you would face in an engagement like this one. The pass mark is 70% (7 of 10).

<!-- QUIZ:START (generated from .quiz.yaml) -->

## Questions

Answer every question on paper or in a note before opening any answer. Then open each **Answer** to check yourself and count your score.

### Question 1

Your new manager's proposal cites a vendor's "97.4% field accuracy" for its document-capture module. The release notes' footnote says it was measured on 500 typed Hebrew forms in the vendor's lab. Your claims floor receives handwritten Arabic forms, phone photos and faxes. How do you treat the number?

- **A.** As a measured baseline, because it comes from the vendor's own published release notes.
- **B.** As a claim valid only under its conditions, to be re-measured on Meridian's own documents.
- **C.** As false, because vendors always overstate accuracy, so it should be left out of every paper.
- **D.** As a ceiling, and assume Meridian will get about ten points less on its own documents.

<details><summary>Answer</summary>

**B.** A claim is true under the conditions it was measured in. Record it with those conditions and measure on your own documents: here it held on Hebrew email PDFs (96.8%) and failed on Arabic ones. Guessing a discount is no better than accepting it.

</details>

### Question 2

A fraud score holds payment automatically above a threshold. Before it went live, handlers referred Arabic- and Hebrew-speaking claimants at 3.2% and 3.4%; after, at 21.0% and 5.4%. Two of its rules add points for "interpreter required" and "risk-area postal code". The committee meets in four weeks. What is your first action?

- **A.** Recommend now that auto-referral be switched off by change request and the two rules disabled.
- **B.** Commission a full external audit of the score before changing anything in production.
- **C.** Raise the referral threshold so fewer claims are held, and report the change to the committee.
- **D.** Ask the vendor to retrain the score on confirmed fraud outcomes before the committee meets.

<details><summary>Answer</summary>

**A.** The harm is live and the mechanism is known; the interim step is reversible and the configuration can be changed any day. A higher threshold keeps the proxies; an audit or a retraining takes months while payments stay on hold.

</details>

### Question 3

Claimants wait a median 32 days from report to payment. Intake typing takes 2.5 of them; the document chase 12.8. The sponsor wants to start with automated intake. What do you put first in the case?

- **A.** Automated intake, since it is what the sponsor asked for and it has a vendor module ready to extend.
- **B.** A fraud check at first notice, since slow claims are often the ones with suspicious documents.
- **C.** A complete documents list sent on day one, which attacks the largest segment and needs no AI.
- **D.** A dashboard redesign, since the claimant's wait is not visible to management today.

<details><summary>Answer</summary>

**C.** Fix the segment that holds the time. Forty-five percent of later requests asked for documents that belonged on the first list. The dashboard change matters too, but it does not shorten anyone's wait.

</details>

### Question 4

The SIU reports ₪6.77M of "fraud prevented". It is claimed minus paid on all closed SIU cases, including deductibles and claimants who withdrew. The CFO counts only confirmed fraud. A vendor offers a module that "finds ₪20M". How do you treat fraud in the business case?

- **A.** Use ₪6.77M as the current benefit and the vendor's ₪20M as the upside scenario.
- **B.** Use the confirmed share of ₪6.77M as the benefit the new module would multiply.
- **C.** Ask the vendor for a guarantee of the ₪20M and use it as the case's expected value.
- **D.** Count no fraud benefit until a tool is shown to find confirmed fraud that would otherwise be missed.

<details><summary>Answer</summary>

**D.** A benefit is the change a tool causes. Confirmed fraud exists today and is found by handlers; nothing shows the score adds to it, and the ₪20M has no source. Counting ₪0 is a decision you state, not an omission.

</details>

### Question 5

The fraud score is fourteen fixed-weight rules with no learning. Your AI policy defines an AI system as one that "infers" its outputs. Should the score go through the policy's high-impact approval?

- **A.** No: it is a rules engine, so it belongs in IT change management, not in the AI policy.
- **B.** Yes: it materially supports decisions on claims, and anti-discrimination law applies regardless.
- **C.** Only if the vendor markets it as AI, since the label creates the customers' expectations.
- **D.** Only after the policy is amended, since applying it now would be outside the policy's wording.

<details><summary>Answer</summary>

**B.** Govern by impact. The score holds payments and decides investigations; the law does not depend on what the technology is called. Gate it now under rule 3.3's spirit and amend the definition so the next one is in scope by name.

</details>

### Question 6

Meridian is an Israeli insurer with no EU establishment, selling to Israeli residents; some travel claims include invoices from European clinics. The committee asks whether the EU AI Act applies to the claims systems. What is the best answer?

- **A.** Yes: European invoices bring EU residents' data, so the AI Act's high-risk rules apply.
- **B.** Yes from 2 December 2027, when Annex III obligations start for all insurance AI systems.
- **C.** Not to these uses: outputs are used in Israel and claims and fraud detection are not in Annex III.
- **D.** No, because Israel has an EU adequacy decision, which exempts Israeli companies from the AI Act.

<details><summary>Answer</summary>

**C.** Scope follows where the provider or deployer is and where the output is used (Article 2(1)). Annex III 5(c) covers only life and health insurance risk assessment and pricing, and 5(b) excludes fraud detection. Adequacy is a GDPR concept and exempts nobody from the AI Act. Note when to re-check.

</details>

### Question 7

You are designing the outcome test for the fraud score. Which plan is legitimate and useful?

- **A.** Infer each claimant's ethnicity from name and town, then compare referral rates across ethnic groups.
- **B.** Compare referral rates only overall before and after go-live, to avoid using sensitive attributes.
- **C.** Ask claimants in the next survey to state their ethnicity, then test once enough answers arrive.
- **D.** Compare referrals by recorded language, postal area, region and age band, before and after, with intervals.

<details><summary>Answer</summary>

**D.** Use attributes recorded for a service reason, never as inputs, with the DPO's approval for the test. Inferring ethnicity creates sensitive data and errors; an overall rate hides group effects; a survey takes months while payments are held.

</details>

### Question 8

Your extraction pilot's offline eval: 95.4% of fields right, every language at least 93%, no extra fields, all negative tests passed. A rules script got 86.7%; the vendor's module 82.1%. What does your verdict say?

- **A.** Ship to production after the peak, since every gate was met and the alternatives are weaker.
- **B.** Ship with conditions to shadow mode after the peak; Arabic pre-fill only after a production re-test.
- **C.** Wait until the vendor's next release, so both can be compared on the same production documents.
- **D.** Ship the rules script now and the LLM later, since the rules are cheaper and already above 85%.

<details><summary>Answer</summary>

**B.** Offline results justify a shadow run with dated conditions, not production. The group the vendor failed must pass on real documents before pre-filling. The rules script fails three negative tests and the 95% gate, so it is not a ready substitute.

</details>

### Question 9

In the pilot's human-review design, handlers confirm every pre-filled field. Internal audit asks how you will know the check is happening. What do you show?

- **A.** Timers per confirmation and a monthly QA sample, with a limit that flags rubber-stamping.
- **B.** The procedure document and the training attendance list for every handler in the two centres.
- **C.** A confidence score on every field, with fields below 0.80 highlighted for the handler.
- **D.** A signed statement from each team lead that their handlers check every field.

<details><summary>Answer</summary>

**A.** A designed control is a procedure; an operating control has evidence. Timers and a sample show whether checks happen. Confidence highlighting failed here: 37 of the vendor's 83 wrong values were confident.

</details>

### Question 10

At the readout the CEO asks, "Where is my ₪20M?" What is the best answer?

- **A.** That it is still possible once Fraud Insight is re-validated next year on confirmed outcomes.
- **B.** That the question belongs to the COO, who received the figure from the vendor in October.
- **C.** That it was the vendor's unsourced figure; confirmed fraud is ₪2.34M to date, found by handlers.
- **D.** That a lower but still large figure of ₪6.77M was prevented this year by the SIU's work.

<details><summary>Answer</summary>

**C.** Answer first and true: the figure never existed as a measurement, and the measured number is confirmed fraud. Holding out hope repeats the error; passing it to the COO is not your answer; the ₪6.77M counts deductibles and withdrawals.

</details>

<!-- QUIZ:END -->

## Revisit by topic

- First-day read, the objective in the sponsor's words, decision rights, what changes for an internal lead, separating live systems from the proposal: [09.1 · The call](../lessons/module-09/lesson-01.md)
- Interviews that make it safe to talk, the same-word test, interviewing a claimant, tracing claims into the data, profiling exports, an interim recommendation on a live system: [09.2 · Discovery](../lessons/module-09/lesson-02.md)
- Three baselines and one definition, decomposing the wait, causes of document rounds, the winter peak, a no-AI first move, netting fraud claims: [09.3 · Diagnosis](../lessons/module-09/lesson-03.md)
- Classifying by impact, the regulatory map (Israel first; why the EU AI Act does not apply), gate questions, the outcome test and legitimate groups, explanations, pass / flag / block and enforceable conditions: [09.4 · The hard part: a regulated deployment verdict](../lessons/module-09/lesson-04.md)
- Rule of use and data rules, test set and negative tests, scoring next to a no-AI baseline and the vendor, the fairness check and stratification, the human check, the pilot's verdict: [09.5 · Build and decide: the extraction pilot](../lessons/module-09/lesson-05.md)
- One recommendation, the integration check, rehearsing the hardest finding, the decision record with dissent, the debrief: [09.6 · Readout and debrief](../lessons/module-09/lesson-06.md)

## Module practical

The quiz checks your judgement; the practical checks your work. Do both: [Meridian Mutual](../projects/m09-meridian-mutual.md).
