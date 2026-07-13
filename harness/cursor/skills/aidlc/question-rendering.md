# Question Rendering — Cursor IDE harness annex

This file defines how THIS harness renders the structured questions that
`aidlc-common/protocols/stage-protocol.md` requires.

## Mechanism

Cursor has no dedicated structured-question widget binding for AI-DLC in this
repository. On this harness:

- Render questions as **numbered prose options** in chat.
- The questions file with `[Answer]:` tags remains the authoritative record.
- Always include the **free-text escape** (Other / X) per the stage protocol.

This is the same rendering floor as the Kiro CLI harness. The Cursor extension
may add richer UI later, but the framework must remain correct without it.

