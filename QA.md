# Lesson QA

Automatic, run by CI on every push:

- `node tests/lessons.cjs`: follows the text of the lessons on 600 random cubes for the seven steps and 600 for CFOP, using the formulas read from the cards. Also checks the 41 F2L cases, the 7 OLL pictures, the reasons given for the formulas, links and practice cases.
- `node tests/lesson-quality.cjs`: every practice case starts where its text says, reaches its goal and can be undone.
- `node tests/wording.cjs`: banned words, practice names, guide.html up to date.

Checked by hand in Chrome on December 24, 2026, at 360, 390 and 1280px: every lesson, jumps, Back, reload, Play and Dừng, quiz, practice link of every lesson, formula page, guide.html without JavaScript.

Not checked: Safari on a real phone, and a real learner with a real cube.
