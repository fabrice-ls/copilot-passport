import * as core from "@actions/core";
import hasPassport from "./passport.js";

async function run() {
  try {
    const found = await hasPassport();

    console.log(
      found
        ? "✅ Copilot has its passport!"
        : "🧳 Copilot needs a passport—add repository instructions."
    );

    core.setOutput("has-passport", found);
  } catch (error) {
    core.setFailed(error instanceof Error ? error.message : String(error));
  }
}

run();