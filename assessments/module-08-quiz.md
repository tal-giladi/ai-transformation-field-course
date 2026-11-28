# Module 8 quiz — Northwind Outfitters

Ten scenario questions on the first engagement: entering as an outside consultant with a fixed fee and exit points; testing a CEO's stated ask instead of adopting it; measuring what the client never measured (repeat contacts, handling time like for like, what customers did after the chatbot "resolved" them); netting a chatbot's claim and your own, including the income a fix gives up; drawing the line between what a bot may say alone and what an agent should say with a draft; reading chatbot liability with counsel; building and evaluating an agent-assist pilot where rules decide and the model reads and writes; and delivering a recommend-against to the CEO who asked for the opposite. The pass mark is 70% (7 of 10).

<!-- QUIZ:START (generated from .quiz.yaml) -->

## Questions

Answer every question on paper or in a note before opening any answer. Then open each **Answer** to check yourself and count your score.

### Question 1

A COO hires you as an outside consultant. In the first meeting she says, "Tell us the truth, but I can't be the one who says it." Which line in the charter matters most for that?

- **A.** A clause that findings are confidential to the COO until she decides to share them.
- **B.** A private session with the CEO before every steering meeting, so no finding reaches him in a room.
- **C.** A fee structure that pays the full amount up front, so findings cannot affect payment.
- **D.** A scope limited to customer service, so findings about other departments stay out.

<details><summary>Answer</summary>

**B.** She needs the finding delivered without her being the messenger and without the CEO being ambushed. Private previews with the CEO make the independence usable. Keeping findings with the sponsor or narrowing scope protects nobody, and payment terms do not change how a finding lands.

</details>

### Question 2

The board was told handling time fell 30% after the chatbot launch. You find the AHT definition changed the day before launch. What is the right next step?

- **A.** Recompute both periods one way from the export; show both definitions.
- **B.** Report to the steering group that the 30% was false and the board misled.
- **C.** Accept the figure, since BI calculated each quarter correctly by its definition.
- **D.** Ask the vendor to confirm how much of the reduction its chatbot caused.

<details><summary>Answer</summary>

**A.** Recomputing like for like turns a suspicion into a measured finding (here, handling time rose) and shows the two definitions plainly. "Misled" assigns intent you cannot prove; accepting the figure repeats an invalid comparison; the vendor cannot see agent handling time.

</details>

### Question 3

The vendor reports 63% containment. You can join logged-in chatbot sessions to helpdesk contacts. What is the strongest test of the claim?

- **A.** Compare the vendor's CSAT on resolved chats with the helpdesk's CSAT.
- **B.** Count the chats where the customer typed "thank you" before closing the window.
- **C.** Ask the vendor for its own recontact statistics across its customer base.
- **D.** "Resolved" chats followed by an agent contact within 7 days.

<details><summary>Answer</summary>

**D.** What the customer did next is the outcome containment claims to measure. Thumbs-based CSAT and "thank you" are self-selected signals, and the vendor's base cannot see Northwind's phone or WhatsApp contacts.

</details>

### Question 4

Fixing Northwind's returns policy would avoid about 6,800 agent contacts a month and give up several million shekels a year in fees and credit-note breakage. How do you present it?

- **A.** As a compliance decision with a cost, the lost income on the front page.
- **B.** As an AI saving, since the agent-assist pilot depends on it being done first.
- **C.** As a cost-neutral change, because the freed capacity offsets the lost income.
- **D.** As a legal obligation, so that finance has no say in how it is carried out.

<details><summary>Answer</summary>

**A.** The freed hours are capacity, not cash, so they do not offset lost income, and calling it an AI saving misattributes it. Some lines are law (counsel's call) and some are business choices with a cost (finance's call); stating both openly is what survives the steering group.

</details>

### Question 5

Which contact type should Northwind's chatbot keep answering alone, with a hand-over?

- **A.** "Can I return this and get my money back?", because it is the highest volume.
- **B.** Complaints that mention the Consumer Protection Authority, because speed calms customers.
- **C.** "Where is my order?", answered from the order system, because a wrong answer is cheap to fix.
- **D.** "Why was I charged 10%?", because the bot can quote the returns page exactly.

<details><summary>Answer</summary>

**C.** Order status comes from a system of record and a mistake costs a repeat question. Returns and fee questions are statements about cancellation rights drawn from four contradicting texts, and legal threats need a person the same day.

</details>

### Question 6

A director cites Moffatt v. Air Canada and asks whether Northwind is now liable for every chatbot answer. What is the accurate reply?

- **A.** Yes: since 2024, courts treat chatbots as the company's binding offers.
- **B.** No: it is a Canadian small-claims decision with no bearing on Israeli businesses.
- **C.** Only if the chatbot's answer was given in writing rather than in a voice channel.
- **D.** It binds no Israeli court; whether the bot is the company is counsel's question.

<details><summary>Answer</summary>

**D.** The tribunal rejected the "separate entity" argument and held the airline liable for negligent misrepresentation, but it is not precedent in Israel. Its reasoning is the question any court will ask, and applying it to Northwind is counsel's job, not the consultant's.

</details>

### Question 7

Rules alone get 79.6% of returns decisions right; almost all misses are messages the keywords did not recognise. The LLM alone gets fees wrong on 15% of tickets. Which design do you test next?

- **A.** The LLM alone with more fee examples in the prompt, since it reads best.
- **B.** The model reads and writes the draft; rules decide refund and fee.
- **C.** Rules alone with a much longer keyword list, since rules are cheaper to run.
- **D.** Two different LLMs voting on each decision, to reduce the fee errors.

<details><summary>Answer</summary>

**B.** Each design fails at the other's strength: rules at reading paraphrases, the model at arithmetic and eligibility. Splitting the work by what each does reliably is the hybrid design. Longer keyword lists and model voting chase the symptoms.

</details>

### Question 8

Before scoring the pilot you set G1: decision right on at least 92% of returns tickets and at least 88% in every language. Russian comes in at 86%, everything else above 95%. Overall: 95.1%. What do you report?

- **A.** G1 not met for Russian; Russian stays out of shadow mode until re-tested.
- **B.** G1 met, since the overall figure of 95.1% is well above the 92% line.
- **C.** G1 met with a note, since Russian is only a small share of the tickets.
- **D.** G1 changed to 85% per language, since 88% proved too strict in practice.

<details><summary>Answer</summary>

**A.** The per-language floor is non-compensable: it exists so a strong average cannot hide a failing language. Changing the threshold after the result defeats it. The honest call is a staged go without the failing segment, with a re-test.

</details>

### Question 9

The steering group approves agent-assist and says the policy rewrite will "follow after the sale". Six months later, which outcome is most likely if the record stays as worded?

- **A.** Drafts repeat old policies, repeats don't fall, and the pilot is blamed.
- **B.** The pilot succeeds, because agents correct each draft to the right policy.
- **C.** Counsel blocks the pilot, because drafts cannot go live before the new policy.
- **D.** The vendor's chatbot takes over returns, because the pilot has no budget.

<details><summary>Answer</summary>

**A.** Agents accept drafts that say what they would have said anyway, so acceptance flatters a pilot that changes nothing for customers. Without an owner and a date for the policy, the dependency named in the readout simply never happens.

</details>

### Question 10

You must tell the CEO that his board slide's 30% compares two different measures and that the team was cut before the bot was tested. When and how?

- **A.** In the steering meeting, so the other executives can see the evidence at the same time.
- **B.** In writing only, in the pre-read, so that the facts can speak for themselves.
- **C.** Privately first, from the fund's own question to a sentence for the board.
- **D.** Through the COO, since she hired you and knows best how to handle him.

<details><summary>Answer</summary>

**C.** A CEO who meets a finding about his own slide in a room defends it. Starting from the question his investors asked turns the finding into the answer he needs, and the board sentence gives him a way forward. A pre-read alone or a relay through the sponsor loses both.

</details>

<!-- QUIZ:END -->

## Revisit by topic

- Entry role as an outside consultant, objective vs stated ask, exits and change control, the first-day read: [08.1 · The call](../lessons/module-08/lesson-01.md)
- Interviews that protect people, the same-word test on "AHT" and "contained", repeat-contact and like-for-like baselines, testing containment, the findings memo: [08.2 · Discovery](../lessons/module-08/lesson-02.md)
- Baseline sheet with labels, the opportunity map and screen, netting the chatbot claim and your own, capacity vs cash, the one-page case: [08.3 · Diagnosis](../lessons/module-08/lesson-03.md)
- Bot vs agent-assist per contact type, the liability read and Moffatt v. Air Canada, the one returns policy, vendor claim read-back and pricing definitions: [08.4 · The hard part](../lessons/module-08/lesson-04.md)
- Charter thresholds before results, rules vs LLM vs hybrid, scoring against today and rules, negative tests, blind ratings, cost and time labelled: [08.5 · Build: agent-assist on 2,000 tickets](../lessons/module-08/lesson-05.md)
- One recommendation and a recommend-against, the integration check, the hardest finding in private, decision record and handover, the futures: [08.6 · Readout and debrief](../lessons/module-08/lesson-06.md)

## Module project

The quiz checks your judgement; the project checks your work. Do both: [Northwind Outfitters](../projects/m08-northwind-outfitters.md).
