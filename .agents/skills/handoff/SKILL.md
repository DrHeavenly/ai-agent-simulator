---
name: handoff
description: Write or read the brief that carries work from one session to the next. Use when the user says "write a handoff", "hand this off", or when a session opens with "read the handoff".
---

# The handoff

One file, always the same one: **`temp/HANDOFF.md`**. `temp/` is gitignored,
which is the whole point — a handoff is session-specific, and
session-specific notes are exactly what must not enter the tracked docs
(AGENTS.md, "Write only what outlives the session"). Create the file, and
`temp/` if it is missing.

## Writing one

**Overwrite whatever is there.** Do not append, do not archive the old one,
do not ask. Open with a header the reader can date:

```
# HANDOFF — <subject>
<YYYY-MM-DD HH:MM> · branch <name> @ <short sha> · written by <session/agent>
```

Then everything the next agent needs to start without re-deriving it: what
was asked, what is done, what is in flight, what is left, what was ruled out
and why, the exact commands and paths. Facts that must survive beyond the
next session belong in their authoritative doc and go there in the same
change — the handoff points at them, it does not hold them.

## Reading one

Read `temp/HANDOFF.md`, then check its header: a handoff older than the work
in `git log` is a description of a repo that no longer exists. Where the
handoff and the repo disagree, the repo wins.
