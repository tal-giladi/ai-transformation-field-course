"""Render each assessments/module-NN-quiz.quiz.yaml into its .md page.

The site (docsify) only shows .md files, so the questions must live in the page.
The rendered block sits between QUIZ:START and QUIZ:END markers and is replaced on every run.

    python curriculum/render_quizzes.py
"""
import glob
import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
START, END = "<!-- QUIZ:START (generated from .quiz.yaml) -->", "<!-- QUIZ:END -->"
LETTERS = "ABCDEFGH"


def render(questions):
    out = [START, "", "## Questions", "",
           "Answer all ten on paper or in a note before opening any answer. "
           "Then open each **Answer** to check yourself and count your score.", ""]
    for n, q in enumerate(questions, 1):
        out.append(f"### Question {n}")
        out.append("")
        out.append(" ".join(q["question"].split()))
        out.append("")
        for i, opt in enumerate(q["options"]):
            out.append(f"- **{LETTERS[i]}.** {' '.join(opt.split())}")
        out.append("")
        out.append("<details><summary>Answer</summary>")
        out.append("")
        out.append(f"**{LETTERS[q['correct']]}.** {' '.join(q['explanation'].split())}")
        out.append("")
        out.append("</details>")
        out.append("")
    out.append(END)
    return "\n".join(out)


def main():
    for y in sorted(glob.glob(str(ROOT / "assessments" / "module-*-quiz.quiz.yaml"))):
        md = Path(y.replace(".quiz.yaml", ".md"))
        questions = yaml.safe_load(open(y, encoding="utf-8"))
        block = render(questions)
        text = md.read_text(encoding="utf-8")
        if START in text:
            text = re.sub(re.escape(START) + ".*?" + re.escape(END), lambda _: block, text, flags=re.S)
        else:
            text = text.replace("\n## Revisit by topic", "\n" + block + "\n\n## Revisit by topic", 1)
        md.write_text(text, encoding="utf-8", newline="\n")
        print(md.name, len(questions))


if __name__ == "__main__":
    main()
