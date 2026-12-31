You are a senior Node.js/TypeScript developer. I want you to build the initial version of a personal automation project.

## 1. Project overview

Project name: personal-automation

The purpose of this project is to create a collection of small automated bots that execute using GitHub Actions and send notifications to Slack.

For the first milestone, build ONE simple bot.

The bot should:
1. Fetch a random cat fact from a public REST API.
2. Process the API response.
3. Format the result into a readable Slack message.
4. Send the message to a Slack channel using an Incoming Webhook.
5. Run automatically every morning at 5:00 AM Toronto time using GitHub Actions.

The project must not require any paid services, paid APIs, AI API keys, or external automation platforms.

## 2. Technology stack

Use:

- Node.js 22 or a compatible supported LTS version.
- JavaScript ES Modules.
- Native Node.js fetch API.
- GitHub Actions.
- Slack Incoming Webhooks.
- Node.js built-in test runner (`node:test`).

Avoid unnecessary dependencies.

Do NOT use:
- Make
- Pipedream
- Zapier
- OpenAI API
- Paid APIs
- Databases
- External hosting services

## 3. Public API

Use this endpoint:

GET https://catfact.ninja/fact

This API does not require authentication.

Example response:

{
  "fact": "Cats have five toes on their front paws.",
  "length": 43
}

The application must:
- Make an HTTP GET request.
- Handle unsuccessful HTTP responses.
- Handle network errors.
- Handle invalid JSON.
- Validate that the response contains a non-empty `fact` property.
- Use a reasonable request timeout.
- Avoid logging sensitive environment variables.

## 4. Slack integration

Use Slack Incoming Webhooks.

Read the webhook URL from:

process.env.SLACK_WEBHOOK_URL

Never hardcode the webhook URL.

Send a JSON POST request to the webhook URL.

Example Slack message:

🐱 Daily Cat Fact

Did you know?

Cats have five toes on their front paws.

🤖 Delivered by Personal Automation Bot.

The application must:
- Validate that SLACK_WEBHOOK_URL exists.
- Send the message as JSON.
- Check the HTTP response.
- Handle Slack delivery failures.
- Never print the webhook URL in logs or error messages.

## 5. Architecture

Keep the application modular.

Use this proposed project structure:

personal-automation/
│
├── src/
│   ├── index.js
│   │
│   ├── bots/
│   │   └── cat-fact-bot.js
│   │
│   ├── services/
│   │   ├── cat-facts-api.js
│   │   └── slack.js
│   │
│   └── utils/
│       └── logger.js
│
├── tests/
│   ├── cat-facts-api.test.js
│   └── slack.test.js
│
├── .github/
│   └── workflows/
│       └── daily-cat-fact.yml
│
├── .gitignore
├── .env.example
├── package.json
├── package-lock.json
└── README.md

You may improve the structure if you have a good technical reason, but keep it simple.

## 6. GitHub Actions workflow

Create:

.github/workflows/daily-cat-fact.yml

Requirements:

- Execute every day at 5:00 AM.
- Use the America/Toronto timezone.
- Support manual execution through workflow_dispatch.
- Run on ubuntu-latest.
- Use Node.js 22.
- Install dependencies using npm ci.
- Execute the application using npm start.
- Read SLACK_WEBHOOK_URL from GitHub repository secrets.
- Use minimal GitHub permissions.
- Do not expose secrets in logs.

The scheduled workflow should use GitHub Actions' native schedule trigger.

## 7. Configuration

Use environment variables.

Required:

SLACK_WEBHOOK_URL

Create a `.env.example` file documenting the required environment variable.

Do not commit `.env` files.

For local development, document how to provide the environment variable without committing it.

## 8. Testing

Use Node.js built-in testing tools.

Write tests for:

1. Successful public API response.
2. API returning an unsuccessful HTTP status.
3. Invalid API response.
4. Missing fact property.
5. Slack webhook successfully accepting a message.
6. Slack webhook returning an unsuccessful status.
7. Missing Slack webhook configuration.

Mock HTTP requests in unit tests.

Tests must not send actual Slack messages or depend on the real public API.

Add an npm test script.

## 9. Error handling

Make sure:
- API failures produce useful error messages.
- Slack delivery failures produce useful error messages.
- The process exits with a non-zero status on failure.
- Secrets never appear in logs.
- Errors don't cause sensitive request URLs to be printed.

## 10. README documentation

Write a comprehensive but beginner-friendly README explaining:

1. What this project does.
2. Architecture and execution flow.
3. Prerequisites.
4. How to install Node.js.
5. How to clone the repository.
6. How to install dependencies.
7. How to configure Slack Incoming Webhooks.
8. How to configure GitHub repository secrets.
9. How to execute the bot locally.
10. How to run tests.
11. How to trigger GitHub Actions manually.
12. How automatic scheduling works.
13. How to add additional bots in the future.
14. How to troubleshoot common problems.

Clearly explain that GitHub Actions scheduling is not guaranteed to execute at the exact scheduled minute.

## 11. Future extensibility

This is the first bot in a larger personal automation project.

Eventually, I want to add:

- AI research automation.
- Daily news summaries.
- Family calendar notifications.
- Work-related reminders.
- GitHub activity notifications.
- Multiple public API integrations.
- Discord notifications.
- MCP integration for Codex and Claude Code.

Do not implement these features now.

However, organize the project so additional bots can be added without rewriting the existing infrastructure.

Avoid creating an unnecessarily complicated plugin system or framework.

## 12. Development workflow

Please follow these steps:

1. Inspect the existing repository.
2. Create the project structure.
3. Implement the API integration.
4. Implement the Slack integration.
5. Implement the bot orchestration.
6. Implement GitHub Actions scheduling.
7. Write unit tests.
8. Run all tests.
9. Check for linting or syntax errors.
10. Write the README.
11. Review the project for accidentally exposed secrets.
12. Summarize all created files and implementation decisions.

Do not assume that GitHub secrets or Slack credentials already exist.

Do not ask me to provide my Slack webhook URL in chat or commit it to the repository.

If something requires manual configuration, explain exactly where I need to go and what I need to configure.

## 13. Acceptance criteria

The project is considered complete when:

- Running `npm install` succeeds.
- Running `npm test` succeeds.
- Running `npm start` fetches a real cat fact and sends it to Slack when the environment variable is configured.
- Missing configuration produces a helpful error.
- The GitHub Actions workflow supports manual execution.
- The GitHub Actions workflow is configured for 5:00 AM America/Toronto.
- No paid API or paid automation service is required.
- No secrets are hardcoded.
- README instructions are sufficient for me to deploy the project.

IMPORTANT:

Build the actual project files, not just provide code snippets or an architectural explanation.

When finished, give me a concise deployment checklist showing exactly what I need to do manually in GitHub and Slack.