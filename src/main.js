import * as core from "@actions/core";
import hasPassport from "./passport.js";
import getJoke from "./joke.js";

async function run() {
  try {
    const found = await hasPassport();

    console.log(
      found
        ? "✅ Copilot has its passport!"
        : "🧳 Copilot needs a passport—add repository instructions."
    );
    core.setOutput("has-passport", found);

    const joke = await getJoke();
    console.log(`Dad joke: ${joke}`);
    core.setOutput("joke", joke);
  } catch (error) {
    core.setFailed(error instanceof Error ? error.message : String(error));
  }
}

run();