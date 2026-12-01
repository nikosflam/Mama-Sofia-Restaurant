---
name: daily-quiz
description: Quiz Nikos on the code written today. Use when he says "quiz me" or runs /daily-quiz.
---

# Daily quiz

## 1. Gather today's work
- `date +%F` for today's date.
- `git diff HEAD` for uncommitted changes.
- `git log --since=midnight -p` for changes committed today.
- `git status --short` for new files. `git diff` skips untracked files, so read the new code files directly. Never open `.env*`.
- `LEARNING_LOG.md`: today's concepts, plus earlier weak spots.

If no code changed today, say so and ask whether to quiz on the latest log entries instead.

## 2. Ask 5–8 questions
- Base them on the code actually written today.
- Mix these types: why, what-if-removed, spot the bug, rewrite from memory.
- For "spot the bug", show a changed copy of the code in chat and say it was changed. Never edit project files.
- If there is an earlier weak spot, include one question on it.
- Ask one question at a time. Wait for his answer before continuing.
- Don't reveal an answer, or hint at it, before he has tried.

## 3. Grade each answer
Grade it before asking the next question: **correct**, **partly correct** or **wrong**. Say what was missing, then give the right answer in a few sentences. Be honest: a vague answer that uses the right words is not correct.

## 4. Finish
- Give the score and list the weak spots.
- Append one line per weak spot to `LEARNING_LOG.md`:
  `YYYY-MM-DD — Weak spot: <concept> — <what was missed>`
  If there are none, add nothing.
