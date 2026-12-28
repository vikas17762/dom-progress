// Logs what you practised in PROGRESS.md, then commits and pushes to GitHub.
const fs = require("fs");
const path = require("path");
const readline = require("readline");
const { execFileSync } = require("child_process");

const file = path.join(__dirname, "PROGRESS.md");
const git = (...args) =>
  execFileSync("git", args, { cwd: __dirname, stdio: "inherit" });

async function main() {
  const rl = readline.createInterface({ input: process.stdin });
  const lines = rl[Symbol.asyncIterator]();
  const ask = async (question) => {
    process.stdout.write(question);
    const { value } = await lines.next();
    return (value || "").trim();
  };

  const topic = await ask("DOM topic you practised: ");
  const learned = await ask("What did you learn? ");
  const doubt = await ask("Any doubt? (press Enter to skip) ");
  rl.close();

  if (!topic || !learned) {
    console.log("Topic and learning are both required. Nothing was saved.");
    process.exitCode = 1;
    return;
  }

  const now = new Date();
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");

  if (!fs.existsSync(file)) fs.writeFileSync(file, "# My DOM Progress\n");

  let entry = `\n## ${date}: ${topic}\n\n- Learned: ${learned}\n`;
  if (doubt) entry += `- Doubt: ${doubt}\n`;
  fs.appendFileSync(file, entry);

  try {
    git("add", "-A");
    git("commit", "-m", `DOM: ${topic} (${date})`);
  } catch {
    console.log("\nSaved in PROGRESS.md, but the commit failed. Read the Git message above.");
    process.exitCode = 1;
    return;
  }

  try {
    git("push", "-u", "origin", "HEAD");
    console.log("\nDone. Your progress is on GitHub.");
  } catch {
    console.log("\nCommitted on your computer, but the push failed. Read the Git message above.");
    process.exitCode = 1;
  }
}

main();
