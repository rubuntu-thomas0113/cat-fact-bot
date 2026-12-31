# Personal Automation - Daily Cat Fact Bot

This project runs a small Node.js automation that fetches a random fact from the [Cat Facts API](https://catfact.ninja/fact), formats it as a Slack message, and posts it to a Slack channel through an Incoming Webhook.

The bot runs automatically every morning at 5:00 AM America/Toronto and can also be run manually from GitHub Actions or locally.

## Architecture

```text
src/
  index.js                 Application entry point and scheduled-run guard
  bots/cat-fact-bot.js     Bot orchestration
  services/cat-facts-api.js
                           Cat Facts API integration
  services/slack.js        Slack webhook integration and message formatting
  utils/logger.js          Console logging
tests/
                           Node.js unit tests with mocked HTTP requests
.github/workflows/
                           Scheduled and manual GitHub Actions workflow
```

Execution flow:

1. `src/index.js` validates whether a scheduled trigger should run.
2. `cat-fact-bot.js` fetches a random cat fact.
3. `cat-facts-api.js` validates the HTTP response and fact.
4. `slack.js` formats the message and posts JSON to the webhook.
5. Failures are logged without exposing the webhook URL.

No database, paid API, AI key, external hosting service, or automation platform is required.

## Prerequisites

- Node.js 22 or a compatible supported LTS release
- npm
- A Slack workspace
- A GitHub repository to run the workflow

## Install Node.js

Download a Node.js 22 LTS release from https://nodejs.org/ or use a Node.js version manager such as `nvm`.

Verify the installation:

```bash
node --version
npm --version
```

## Clone and install

```bash
git clone <your-repository-url>
cd cat-fact-bot
npm install
```

`npm ci` is used in CI. It requires a committed `package-lock.json`.

## Configure Slack

1. Open Slack and select **Apps**.
2. Create or install an app that can receive Incoming Webhooks.
3. Enable **Incoming Webhooks** for the app.
4. Add a new webhook and choose the destination channel.
5. Copy the generated webhook URL. It begins with `https://hooks.slack.com/`.

Keep this URL secret.

For local execution, set it as an environment variable:

```bash
export SLACK_WEBHOOK_URL='https://hooks.slack.com/services/replace/me'
npm start
```

On Windows PowerShell:

```powershell
$env:SLACK_WEBHOOK_URL='https://hooks.slack.com/services/replace/me'
npm start
```

The `.env` file is not loaded automatically. Do not commit `.env` or `.env.example` values. The repository example is only a template.

## Configure GitHub Actions

1. Open the GitHub repository.
2. Go to **Settings**.
3. Open **Secrets and variables > Actions**.
4. Create a repository secret named `SLACK_WEBHOOK_URL`.
5. Paste the Slack Incoming Webhook URL as the secret value.

GitHub Actions reads the secret in [.github/workflows/daily-cat-fact.yml](.github/workflows/daily-cat-fact.yml). It is not stored in source control and is not printed by the application.

## Run locally

```bash
npm start
```

The command fetches a real cat fact and attempts to post it to Slack. Missing or invalid configuration causes a non-zero process exit.

## Run tests

Tests use Node.js's built-in `node:test` runner and mock all HTTP calls:

```bash
npm test
```

The tests do not call the public API or send real Slack messages.

## Run the workflow manually

1. Open the repository on GitHub.
2. Select **Actions**.
3. Select **Daily Cat Fact**.
4. Select **Run workflow**.
5. Confirm the branch and run.

Manual runs intentionally bypass the scheduled 5:00 AM guard.

## Scheduling

The workflow contains cron triggers at 09:00 and 10:00 UTC to cover both sides of Toronto daylight saving time. A guard verifies that the current time in `America/Toronto` is 5:00 AM before sending. This means only one trigger sends the fact on a given day.

GitHub Actions scheduling is not guaranteed to execute at the exact scheduled minute. GitHub-hosted runners can queue jobs late during periods of high usage or infrastructure delay.

## Troubleshooting

- **Missing SLACK_WEBHOOK_URL**: Set the local environment variable or add the GitHub repository secret.
- **Slack HTTP 404**: The webhook URL may be invalid or the app may have revoked the webhook.
- **Cat fact API failure**: Check network access and whether `catfact.ninja` is available.
- **Workflow scheduled correctly but no Slack message**: Check that the workflow ran and that the scheduled guard did not skip the extra DST coverage trigger.
- **Scheduled workflow does not appear**: Confirm the workflow file is on the repository's default branch.
- **Secret in logs**: Do not print environment variables or webhook URLs; the supplied code does not.

## Adding another bot

Keep bot-specific behavior in `src/bots/`, reusable external integrations in `src/services/`, and shared behavior in `src/utils/`.

Add a separate test file, then add a workflow or shared entry point. Reuse the existing service and error-handling patterns without creating a plugin framework until the project has a clear need for one.
