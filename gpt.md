Let's build this as a small, production-minded Node.js project.

We'll use:
- **GitHub** for source control.
- **GitHub Actions** for cloud scheduling and execution.
- **Node.js** for fetching and processing API responses.
- **Slack Incoming Webhooks** for notifications.
- **Cat Facts API** as our first public API.

I chose Cat Facts instead of RandomUser because it's simpler: one HTTP request returns one fact, with no authentication and no personal-looking data.

Our first objective is very small:

**Every morning at 5:00 AM, fetch a random cat fact and send it to Slack.**

No AI, no paid API, no database, no server, and no automation platform.

## Part 1 — Understand what we're building



The execution flow:

```text
         GITHUB ACTIONS
          Every morning
             5:00 AM
                |
                v
          Start Node.js
                |
                v
       GET https://catfact.ninja/fact
                |
                v
       Receive JSON response
                |
                v
       Format Slack message
                |
                v
       POST to Slack Webhook
                |
                v
       Message appears in Slack
```

The important thing is that GitHub Actions runs this in the cloud. Your computer doesn't need to be switched on.

## Part 2 — Create the GitHub repository

1. Open [GitHub](https://github.com?utm_source=chatgpt.com).
2. Create a new repository.
3. Name it `personal-automation`.
4. Set visibility to **Private**.
5. Initialize with a README.
6. Create the repository.

We'll keep all future bots in this repository.

## Part 3 — Create a Slack webhook

We'll use Slack Incoming Webhooks rather than building a full Slack bot with OAuth and bot tokens.

This is simpler because we only need to send messages.

1. Open the [Slack API application dashboard](https://api.slack.com/apps?utm_source=chatgpt.com).
2. Select **Create New App**.
3. Choose **From scratch**.
4. Name it `Personal Automation Bot`.
5. Select your Slack workspace.
6. Find **Incoming Webhooks** in the app settings.
7. Enable Incoming Webhooks.
8. Select **Add New Webhook to Workspace**.
9. Choose the channel where you want your messages.
10. Authorize the app.

You'll receive a webhook URL.

It looks something like:

`https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXX`

**Important:** Treat this URL like a password. Anyone who has it can potentially post messages to the configured channel.

Official instructions: [Slack Incoming Webhooks documentation](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/?utm_source=chatgpt.com)

## Part 4 — Store the Slack webhook securely

Don't put the webhook URL directly in your source code.

Instead:

1. Open your GitHub repository.
2. Go to Settings.
3. Select Secrets and variables → Actions.
4. Click New repository secret.
5. Name:

`SLACK_WEBHOOK_URL`

6. Paste your Slack webhook URL as the value.
7. Save.

Your Node.js application will access it through an environment variable.

This means your secret won't be committed to GitHub.

## Part 5 — Let your coding agent build the project

Now comes the fun part.

You can use Codex, Claude Code, or another coding agent.

Open your local project directory and give the agent the following prompt.

I've included the requirements, architecture, implementation details, testing instructions, and acceptance criteria.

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

## Part 6 — Deploy and test

Once your agent finishes implementing the project, follow this checklist.

### A. Test locally

Make sure Node.js is installed.

In your terminal:

```bash
npm install
npm test
```

Then configure your Slack webhook locally.

For macOS/Linux:

```bash
export SLACK_WEBHOOK_URL="your-slack-webhook-url"
npm start
```

For Windows PowerShell:

```powershell
$env:SLACK_WEBHOOK_URL="your-slack-webhook-url"
npm start
```

You should receive a cat fact in Slack.

### B. Push your code to GitHub

```bash
git add .
git commit -m "feat: implement daily cat fact bot"
git push origin main
```

### C. Configure GitHub Secrets

Remember the `SLACK_WEBHOOK_URL` secret we created earlier.

Make sure it's saved under:

Repository → Settings → Secrets and variables → Actions.

### D. Test GitHub Actions

1. Open your GitHub repository.
2. Select Actions.
3. Select Daily Cat Fact.
4. Click Run workflow.
5. Wait for execution.
6. Check your Slack channel.

If everything works, congratulations! Your first cloud automation is running.

### E. Enable automatic scheduling

The workflow will automatically run according to its cron schedule once the workflow file is on your default branch.

GitHub supports timezone-aware scheduling, including `America/Toronto`. Scheduled runs can experience delays, particularly around the beginning of an hour. [GitHub Docs](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax?utm_source=chatgpt.com)

---

## Part 7 — Useful documentation

Keep these resources bookmarked:

| Resource | Documentation |
|---|---|
| GitHub Actions | [GitHub Actions](https://docs.github.com/en/actions?utm_source=chatgpt.com) |
| Scheduled workflows | [Schedule syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax?utm_source=chatgpt.com) |
| GitHub Secrets | [GitHub Actions Secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets?utm_source=chatgpt.com) |
| Node.js | [Node.js documentation](https://nodejs.org/docs/latest/api/?utm_source=chatgpt.com) |
| Slack Webhooks | [Slack documentation](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/?utm_source=chatgpt.com) |

**One final recommendation:** Keep the first version intentionally simple. Don't introduce AI, MCP, databases, or complex architecture yet.

First, get one bot working from beginning to end.

Then we'll turn this into a reusable personal automation platform where adding another bot is as simple as creating another JavaScript file and workflow.

That's a much better foundation to build on. 🚀