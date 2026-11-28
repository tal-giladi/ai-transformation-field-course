# Module 5 quiz — Building and testing a pilot

Ten scenario questions on taking one AI use case from an approved business case to a running, monitored pilot: writing the pilot charter with its rule of use and value measurement plan, building a test set from real data and labelling it, building the pilot with no code and with Python, evaluating it against today and a no-AI baseline, designing a human check that actually checks, releasing it through shadow mode and stages, and the logging, monitoring and change control that keep it honest after launch. Each question is a decision you would face at an organization like Harbor & Pine. The pass mark is 70% (7 of 10).

<!-- QUIZ:START (generated from .quiz.yaml) -->

## Questions

Answer every question on paper or in a note before opening any answer. Then open each **Answer** to check yourself and count your score.

### Question 1

The sponsor wants the drafting pilot live in two weeks. The team has a prompt that "looks great" on 40 messages someone picked from the inbox, and no charter. What do you do first?

- **A.** Go live with the 40-message result and measure it properly once agents are using it daily.
- **B.** Write the charter with the gates' thresholds and stop rules, then build a real test set.
- **C.** Extend the 40 messages to 100 by asking the model to generate more examples just like them.
- **D.** Run a vendor's benchmark set instead, since it is larger and already labelled by experts.

<details><summary>Answer</summary>

**B.** Without a charter nobody agreed what the pilot must prove or what stops it, and 40 hand-picked messages say nothing about the real stream. The charter's thresholds come from the business case; the test set comes from real data, sized for those thresholds.

</details>

### Question 2

In April, minutes per written contact are down 30% since November. The date fix went live in January and the peak ended in February. What lets you tell Ronit how much of that the drafts caused?

- **A.** A survey in which agents estimate how much time the drafts save them on a typical day.
- **B.** Total support hours in March compared with total support hours in November last year.
- **C.** A random holdout of tickets without drafts over the same weeks, compared per contact.
- **D.** The model's own estimate of minutes saved, logged with every draft it produces.

<details><summary>Answer</summary>

**C.** A holdout keeps the same agents, weeks and message mix, so the difference is the drafts' effect. Totals mix the date fix, the end of the peak and the new channel; self-report and the model's estimate are different instruments from the baseline.

</details>

### Question 3

Your test set has 50 Arabic messages and Arabic acceptance comes out at 72%. The gate requires 70% in each language. How do you report it?

- **A.** Met, at 72%, since the figure is above the threshold and was measured on real messages.
- **B.** Not met, since 72% is too close to the 70% threshold to count as a pass at all.
- **C.** Met for now, and ask the raters to re-rate the Arabic drafts more strictly to be sure.
- **D.** Above the line but uncertain (about 58–83%); top Arabic up to 100 in production.

<details><summary>Answer</summary>

**D.** With 50 items the interval around 72% is wide. The honest report gives the interval and plans the sample that can decide it; re-rating to move a number is the opposite of measurement.

</details>

### Question 4

Keyword rules written from the development set sort 98.2% of test messages correctly; your LLM sorts 97.5%. The LLM also drafts replies and raises flags. What is the sensible design?

- **A.** Route on the rules and use the model for drafts, reply language and flags.
- **B.** Route on the LLM, since one system is simpler to maintain than two.
- **C.** Drop the LLM entirely, since rules do the routing better and cost nothing.
- **D.** Average the two predictions so that each covers the other's mistakes.

<details><summary>Answer</summary>

**A.** The baseline shows where the model earns its place. Rules route well on these repetitive messages but cannot write replies or detect injuries, legal threats or injected instructions; the model is kept for what only it does.

</details>

### Question 5

Raters accept 82% of drafts. In the blind set, they also accepted most real agent replies that gave a delivery date already in the past. What do you conclude?

- **A.** The drafts clearly beat the agents, which is the main finding for the steering committee.
- **B.** The raters are not checking facts; tighten the rubric and re-rate before using the 82%.
- **C.** The calibration set is unnecessary, since the drafts were rated by native speakers.
- **D.** The agents need retraining on dates before the pilot can be evaluated fairly.

<details><summary>Answer</summary>

**B.** The blind set tests the raters. If a wrong fact is accepted in a real reply, it is accepted in drafts too, so the 82% is inflated by the same leniency.

</details>

### Question 6

The review step is budgeted at 2 minutes a draft, 64 hours a month at peak. A real check takes about 3 minutes unless the order data is shown beside the draft. Samir offers a fourth reviewer instead of the extra integration work. What do you recommend?

- **A.** Accept the fourth reviewer: more people checking is the safer and quicker option.
- **B.** Check only drafts the model flags, so that the budgeted 64 hours are enough.
- **C.** Build the source-beside-the-draft panel: it makes the 2 minutes real and helps catch errors.
- **D.** Keep the design and record review time in production, then decide in April.

<details><summary>Answer</summary>

**C.** The capacity screen shows the 2 minutes holds only with the source on screen, and the simulation shows more reviewers without better information and feedback catch little more. Checking only flagged drafts is not safe before the error rate is measured.

</details>

### Question 7

A wrong reply promising a refund reached a customer. The agent who sent it reads no Arabic, had 110 drafts waiting and no order data on screen. Who is accountable?

- **A.** The agent, because the rule of use says a person reads and sends every reply.
- **B.** The model vendor, because its model produced the refund promise in the draft.
- **C.** Nobody: one error in thousands of drafts is within the pilot's agreed tolerance.
- **D.** The design's owner: information, time and competence were missing.

<details><summary>Answer</summary>

**D.** Before any finding about a person, ask whether they had the information, the time, the authority and the competence. Three answers are no; blaming the agent would misattribute a design failure, and the prompt failure is fixed separately.

</details>

### Question 8

WhatsApp joins the helpdesk on go-live day; the offline test used only email. Which release plan fits?

- **A.** Drafts on demand for email and web form; WhatsApp in shadow mode with a written exit condition.
- **B.** Everything on at once, so the gate in April has the largest possible sample.
- **C.** WhatsApp first, since it carries most of the volume and therefore most of the value.
- **D.** Pre-filled drafts on all channels, so agents see the full benefit from day one.

<details><summary>Answer</summary>

**A.** Each stage changes one thing and must earn the next. The tested channels start with drafts on request; the untested one runs hidden until its rated sample meets the exit condition.

</details>

### Question 9

The model provider announces your model will be retired in 70 days and recommends a replacement. What happens under your change control?

- **A.** Switch on the retirement date, since the provider has already tested the replacement.
- **B.** Full eval, negative tests and a week of shadow on the replacement, before switching.
- **C.** Switch now and watch the weekly spot audit closely for any change in quality.
- **D.** Ask the provider to confirm in writing that the outputs will not change at all.

<details><summary>Answer</summary>

**B.** A new model is a major change. It is tested before release on the same frozen test set and negative tests, with time to spare before the retirement date, so a drop in any language is found before customers see it.

</details>

### Question 10

Which monitoring entry would actually change what happens in the pilot?

- **A.** "Quality dashboard reviewed regularly by the team, with issues escalated as needed."
- **B.** "Acceptance tracked per language and reported to the steering committee each month."
- **C.** "Model outputs logged in full so that any problem can be investigated later on."
- **D.** "Spot audit, 20 per language weekly; above today's rate two weeks running: segment off."

<details><summary>Answer</summary>

**D.** A signal works only with an indicator, a threshold, a cadence, an owner and a response. The other entries watch without saying when to act or what to do.

</details>

<!-- QUIZ:END -->

## Revisit by topic

- Hypothesis, scope, thresholds copied from the gates, stop rules, owner, rule of use, value measurement plan, counterfactual: [05.1 · The pilot charter](../lessons/module-05/lesson-01.md)
- Population and its limits, size from the decision, dev/test split, labelling with agreement and kappa, pseudonymisation, negative tests: [05.2 · Building the test set from real data](../lessons/module-05/lesson-02.md)
- Facts from systems, structured output, fenced customer text, Track A and Track B, iterating on the development set: [05.3 · Build it — Track A and Track B](../lessons/module-05/lesson-03.md)
- Per-segment scoring, today and the keyword baseline, blind draft ratings, failure types, cost per item, time saved, gate labels: [05.4 · Evaluate: accuracy, failures, cost and time saved](../lessons/module-05/lesson-04.md)
- Information, authority, time and competence; the capacity screen; why reviewers stop checking; accountability; marking: [05.5 · Human-in-the-loop design that actually checks](../lessons/module-05/lesson-05.md)
- Shadow mode, one change per stage, rollback and what cannot be undone, production readiness: [05.6 · Shadow mode, staged release and rollback](../lessons/module-05/lesson-06.md)
- Logging spec, monitoring signals with owners and responses, re-runs on model change, cost alerts, change control: [05.7 · Before launch: logging, monitoring and change control](../lessons/module-05/lesson-07.md)

## Module practical

The quiz checks your judgement; the practical checks your work. Do both: [Pilot — Harbor & Pine](../projects/m05-pilot.md).
