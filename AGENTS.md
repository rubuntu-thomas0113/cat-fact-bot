# AGENTS.md

## Project purpose

This repository is a small, dependency-light personal automation project. The initial bot fetches a random fact from `https://catfact.ninja/fact` and sends it to Slack through `SLACK_WEBHOOK_URL`.

It is designed to run with Node.js 22 and GitHub Actions. Future bots should use the same small, modular structure without introducing a framework or paid service.

## Tech constraints

- Use JavaScript ES Modules.
- Use Node.js 22 or a compatible supported LTS release.
- Use the native `fetch` API.
- Use the Node.js built-in test runner.
- Avoid unnecessary dependencies.
- Do not use databases, paid APIs, paid automation platforms, AI APIs, or external hosting services.
- Do not commit secrets or log environment variables or webhook URLs.

## Repository structure

- `src/index.js`: process entry point and startup error handling.
- `src/bots/`: bot orchestration.
- `src/services/`: external integrations and API-specific parsing.
- `src/utils/`: shared utility behavior.
- `tests/`: unit tests using mocked HTTP implementations.
- `.github/workflows/`: GitHub Actions workflows.

## Implementation guidance

- Keep API and Slack operations modular and dependency-injectable.
- Mock HTTP calls in tests; never call Slack or the public API in unit tests.
- Validate missing configuration, unsuccessful HTTP statuses, invalid JSON, empty responses, network failures, and timeouts.
- Do not include sensitive URLs or environment variable values in error messages or logs.
- Return useful error messages and allow process failures to produce a non-zero exit code.
- Preserve manual workflow execution and the America/Toronto scheduled behavior.

## GitHub Actions

- Use `ubuntu-latest`.
- Use Node.js 22.
- Run `npm ci`.
- Read `SLACK_WEBHOOK_URL` from repository secrets.
- Keep workflow permissions minimal (`contents: read`).
- Do not expose secrets.

## Validation

Before completing changes, run:

```bash
npm install
npm test
npm start
```

`npm start` is only expected to deliver a real message when `SLACK_WEBHOOK_URL` is configured.

Also inspect `git diff` and verify that no `.env` file, webhook URL, or secret is included.
