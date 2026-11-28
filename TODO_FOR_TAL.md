# TODO for Tal — AI Transformation in the Field

Plan: `curriculum/plan.md`. What IBM covers and the gap: `curriculum/research/ibm-certificate.md`.

Decisions (all made 2026-11-02):

1. Done: IBM content read and the plan updated to fill its gaps (`curriculum/research/ibm-gap-map.md`).
2. Done: paid.
3. Done: Israel first.
4. Done: Python track wherever it helps.
5. Done: ten organizations kept as planned (Tal left it to Claude, 2026-11-02).

**Ready to import (2026-11-03):** 18 modules, 118 lessons, 753 quiz questions, 13 simulations; the Academy dry run reports 0 problems. Pushed to https://github.com/tal-giladi/ai-transformation-field-course (public, `main`); site: https://tal-giladi.github.io/ai-transformation-field-course/ ; register and import in the Academy.

Open (no rush):

- Lesson 01.1 prices an illustrative consultant phase at 22 days × ₪5,500 a day and says it is not a market figure. Keep it, or ask for a sourced Israeli rate range.
- Lesson 03.7: the ₪113k cash case rests on not hiring two seasonal temps; today's numbers cover only one, so the lesson flags it as the weakest assumption and a gate condition (with one temp the NPV turns negative). Kept as a teaching point; say if you'd rather the case use one temp.
- Check after import that the mermaid Gantt chart in 03.8 renders.
- Module 5's LLM eval results are a labelled illustrative example because no API key was available while writing. If you want real numbers, set an API key and I'll run the pilot scripts once (a few dollars).
- Engagement 9 (Meridian Mutual, insurer): the core finding is a fraud score that discriminates by proxy against Arabic-speaking claimants, and one 'future' mentions a fictional class action. It is the course's fairness case; skim 09.4–09.6 if you want to review the tone.
- The Hebrew, Arabic, Russian and Amharic texts in the data rooms (emails, WhatsApp, corpus documents) were written by Claude; a native speaker should skim them before publishing.
- Engagement 16 (Open Hands) is about families of disabled children: skim the parent persona and the 16.6 debrief for tone.
- A stray empty folder `C:\TALGIL~2` (with `placeholder.txt`) was created by mistake while writing module 18; delete it by hand.
- Optional extras not built: engagement-specific simulation presets (proposed in each module's notes inbox) and three small templates (deployment verdict, AI register entry, operating-model design).

## Quizzes and progress on the site (2026-11-28)
- The site now builds each quiz from its `.quiz.yaml` with radio buttons and Submit, and lessons have "Mark lesson complete", sidebar ticks and a progress/resume box on Home (`assets/site/course.js`, adapted from ai-native-org). Progress is saved in the browser only.
- The pages carry no quiz text, so the Academy import shows each quiz once. Academy dry run: 0 problems.
- Run the site locally: `python -m http.server 8093`, then open http://localhost:8093.
