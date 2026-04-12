---
name: coach
description: Reviews new work and gives feedback in a constructive way, like a coach
allowed-tools: Bash(git log *) Bash(git show *) Bash(git diff *) Bash(git rev-parse *) Read Write(.claude/skills/coach/.last_reviewed)
---

1. Read .claude/skills/coach/.last_reviewed to get the hash of the last commit you saw. If the file does not exist, review the project as it is now. If the project is large, ask what sort of feedback the user wants.
2. Look at any staged or unstaged changes, and use git log -p <sha>..HEAD to see what has changed since this commit
3. Give feedback on the changes since. The feedback should be instructive and focus on teaching best practices.
4. Update .claude/skills/coach/.last_reviewed with the hash of the current commit. Do not try to create the directory. If it does not exist, tell the user you are not able to complete this step.
