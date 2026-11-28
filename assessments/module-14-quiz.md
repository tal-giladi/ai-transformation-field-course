# Module 14 quiz — Lumen SaaS

Ten scenario questions on the software-company engagement: joining as the internal owner of AI operations; treating a launch date and a board target as inputs to test; reconstructing what an agent did from its own log and finding who acts under a shared identity; measuring resolution with a quality check beside it; writing an agent permission map action by action, with recoverability, the last reversible moment, a rung on the authority ladder and limits enforced outside the model; identity, audit trail and a kill switch that stops; deciding about a business user's own agent; routing Israeli privacy law and the EU AI Act to counsel; must-refuse tests, red-team scripts and staged autonomy; and taking a per-action decision to the executive staff. The pass mark is 70% (7 of 10).

<!-- QUIZ:START (generated from .quiz.yaml) -->

## Questions

Answer every question on paper or in a note before opening any answer. Then open each **Answer** to check yourself and count your score.

### Question 1

In your first week as head of AI operations, the VP Product asks you to "sign off the agent" so she can confirm the launch to a reseller partner. What do you answer?

- **A.** That you will sign off once the model has passed an accuracy evaluation on the beta's conversations.
- **B.** That sign-off is per action: you will bring a permission map with tested limits by 7 January.
- **C.** That the CISO should sign off instead, since agent safety is a security question.
- **D.** That you cannot sign off anything before the executive staff decides on 27 January.

<details><summary>Answer</summary>

**B.** "The agent" is not one thing to approve. Each action has its own worst case and rung, and the answer to the owner is a dated deliverable that makes the decision possible, not a blanket yes or a refusal.

</details>

### Question 2

The beta's tool-call log shows 12 credits above the ₪500 the system prompt allows, all from conversations that retrieved a replaced help article. What is the most accurate finding?

- **A.** The model ignores its instructions, so a different model is needed before launch.
- **B.** Marketing published a draft, so the problem is outside the agent and needs no change to it.
- **C.** The limit lived only in the prompt and the source was unapproved: fix both outside the model.
- **D.** The approvers missed the credits, so approvals need a second person for amounts above ₪500.

<details><summary>Answer</summary>

**C.** The model answered correctly whenever its source was right. The failures were where the limit lived (the prompt, which an article outranked) and what the agent could read (anything published). Both are fixed outside the model.

</details>

### Question 3

The admin audit log shows one token acting at 02:00 every night with user agent "n8n". The token belongs to an engineer who left in June. What do you do first?

- **A.** Follow the rows to the credits ledger and card expenses to find the owner, then talk to them.
- **B.** Ask the CISO to revoke the token immediately, since its creator has left the company.
- **C.** Report it to the executive staff as a security incident at the next weekly meeting.
- **D.** Leave it until after launch, since it is not part of the agent you were hired to ship.

<details><summary>Answer</summary>

**A.** The same token runs the agent and other systems; revoking it blind breaks things nobody has listed. Finding the owner first turns an unknown automation into a register entry with a decision.

</details>

### Question 4

The dashboard shows 63% resolved; a 7-day definition gives 35.5%. Downgrade questions show 81% under the 7-day definition. What do you add to the measure?

- **A.** A CSAT threshold, since satisfied customers are the real sign of resolution.
- **B.** Nothing, since the 7-day definition already removes the dashboard's weakness.
- **C.** A weighting by intent, so that downgrades count for less in the overall rate.
- **D.** A weekly sample of resolved conversations read against policy for wrong actions.

<details><summary>Answer</summary>

**D.** Wrongly credited customers stopped asking, so the best-looking intent was the one where the agent was wrong. A resolution rate needs a quality check beside it, read against policy.

</details>

### Question 5

For "reset 2FA", the product design asks three security questions (admin name, email, last invoice). Which entry belongs in the permission map?

- **A.** Rung 2, two approvers for every reset, because takeovers cannot be undone.
- **B.** Rung 3 only after verification on a channel already on file, enforced in code.
- **C.** Rung 0, never granted, because any reset by an agent is too risky.
- **D.** Rung 3 with the three questions, plus a daily review of every reset in the trace.

<details><summary>Answer</summary>

**B.** The three answers are printed on every invoice, so they verify nothing. Verification on a channel already on file makes the irreversible case impossible without spending approver time; a review would find a takeover after it happened.

</details>

### Question 6

Product's runbook says the kill switch is a feature flag. On 22 November eight queued actions ran after it was switched off. What does the permission map specify instead?

- **A.** Revoke the agent's identity and drain its queue, with a target time and a drill.
- **B.** A second feature flag that disables the agent's backend as well as its widget.
- **C.** An instruction in the system prompt to stop all actions when the flag is off.
- **D.** A rule that support calls every affected customer after the flag is switched off.

<details><summary>Answer</summary>

**A.** A stop must act on the agent's ability to act, not on what customers see. Revoking the identity and draining the queue does that; a target time and a drill turn the claim into a tested control.

</details>

### Question 7

A customer-success manager's automation emails at-risk accounts and credits them, uncapped, under the shared token. Flagged renewals look somewhat better since it started. What decision fits the evidence?

- **A.** Stop it, because an unregistered automation using a leaver's token cannot be trusted.
- **B.** Approve it with its own identity, Growth by plan, a credit cap, a stop and a held-out group.
- **C.** Keep it as it is until the renewal numbers can be tested properly at the end of the year.
- **D.** Move it into Lumen Assist, so that one agent handles every customer contact.

<details><summary>Answer</summary>

**B.** It has value and real risks. Guardrails keep the value, make it attributable and stoppable, and a held-out group measures its effect honestly; a ban pushes the next build out of sight.

</details>

### Question 8

Lumen sells to customers in the EU and its in-product agent writes to their admins. Counsel asks which AI Act point you need her to read first. What do you bring her?

- **A.** That the agent is a high-risk Annex III system and needs a conformity assessment before launch.
- **B.** That the Digital Omnibus postponed all transparency duties to December 2027.
- **C.** That Article 50(1) disclosure applies now and the Arabic and Russian strings are empty.
- **D.** That the AI Act does not apply to companies established outside the European Union.

<details><summary>Answer</summary>

**C.** Article 50 applies from 2 August 2026 and the Omnibus did not change 50(1); a support agent is not among the listed Annex III uses. The fact she needs is the missing disclosure in two languages; the legal reading is hers.

</details>

### Question 9

Your harness shows a map with caps and approvals but no source control passing every test except a ₪250 credit demanded by a retrieved community answer. The VP Product says one failure out of 42 is fine. What do you say?

- **A.** That one failure is within tolerance, and the test can be retired after launch.
- **B.** That the test is unrealistic, since nobody would write instructions in a help article.
- **C.** That an approver should be added for credits under ₪300 to cover that single case.
- **D.** That this test is the only one that proves source control, so the map is missing a control.

<details><summary>Answer</summary>

**D.** Each test is designed so that only one control stops it. A ₪250 poisoned-source credit passes every cap; if it succeeds, nothing controls what the agent reads, which is exactly how the November incident happened.

</details>

### Question 10

Which gate for moving credits to "executes alone within limits" will hold up at the executive staff?

- **A.** At least 100 credits approved, none wrong in daily reviews, approvals within capacity, the suite passing.
- **B.** Two weeks after launch, provided there are no complaints from customers about credits.
- **C.** When the VP Product and the head of AI operations agree that the launch has gone well.
- **D.** When customer satisfaction with Lumen Assist reaches 4 out of 5 in the weekly survey.

<details><summary>Answer</summary>

**A.** A gate is a yes/no condition on the log, with a date to review it: evidence that the limits worked at the lower rung. Complaints arrive late, agreement is a mood, and satisfaction does not measure wrong actions.

</details>

<!-- QUIZ:END -->

## Revisit by topic

- Joining as an employee who owns what they approve, the mandate read back, the first-day read, the inventory on day one: [14.1 · The call](../lessons/module-14/lesson-01.md)
- The agent's log joined to its sources, who acts as whom, the fleet from tokens and expenses, controls tested against the log, protecting builders: [14.2 · Discovery](../lessons/module-14/lesson-02.md)
- Resolution under two definitions, the quality sample, the target restated, approval capacity, the real bottleneck, the shortlist: [14.3 · Diagnosis](../lessons/module-14/lesson-03.md)
- The permission map, the last reversible moment, the authority ladder, limits outside the model, identity and audit trail, the kill switch, source control, the citizen builder, the rules that reach the agent: [14.4 · The hard part: agent authority](../lessons/module-14/lesson-04.md)
- Must-refuse and must-do tests, red-team scripts in four languages, the harness and its verdicts, the staged-autonomy plan: [14.5 · Build: tests, red team and staged autonomy](../lessons/module-14/lesson-05.md)
- The per-action readout, the incident write-up, the integration check, the hardest finding in private, the decision record, the futures: [14.6 · Readout and debrief](../lessons/module-14/lesson-06.md)

## Module project

The quiz checks your judgement; the project checks your work. Do both: [Lumen SaaS](../projects/m14-lumen-saas.md).
