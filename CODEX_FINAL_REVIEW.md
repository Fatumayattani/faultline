# Final Codex + GPT-5.6 review

The Build Week submission requires a `/feedback` Session ID from an official Codex interface. Use one focused session for the final substantive pass.

## Recommended prompt

```text
You are completing the final engineering pass for Faultline, an Education-track Build Week submission.

Read the entire repository before changing anything. The product must remain dependency-free at runtime and must not require an API key, database, account, or external network call.

Please:
1. Review the complete game flow and no-API Creator Lab for functional bugs.
2. Strengthen challenge validation without changing the six-sentence gameplay format.
3. Review keyboard accessibility, focus states, labels, contrast, and mobile layout.
4. Add or improve automated tests for any edge cases you find.
5. Run npm run check and fix every failure.
6. Review README.md, DEVPOST.md, and DEMO_SCRIPT.md so all technical claims match the code.
7. Summarize every file changed, each decision made, tests run, and any remaining limitations.

Do not add authentication, a database, paid services, runtime model calls, or unnecessary dependencies.
```

## After Codex finishes

1. Review the diff yourself.
2. Run `npm run check` again.
3. Test `npm start` in a fresh terminal.
4. Record the exact Codex contributions in `DEVPOST.md` and the video script.
5. Run `/feedback` from the same official Codex session.
6. Paste the returned Session ID into Devpost.
7. Do not claim work that is absent from the session or repository diff.
