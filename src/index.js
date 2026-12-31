import { runCatFactBot } from "./bots/cat-fact-bot.js";
import { log, logError } from "./utils/logger.js";

export function isTorontoFiveAM(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Toronto",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  return hour === 5;
}

async function main() {
  if (process.env.SCHEDULED_RUN === "true" && !isTorontoFiveAM()) {
    log("Skipping this scheduled trigger; the bot runs at 5:00 AM America/Toronto.");
    return;
  }

  const fact = await runCatFactBot();
  log("Cat fact delivered to Slack.");
  log(`Fact: ${fact}`);
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  main().catch((error) => {
    logError(`Bot failed: ${error instanceof Error ? error.message : "Unknown error"}`);
    process.exitCode = 1;
  });
}
