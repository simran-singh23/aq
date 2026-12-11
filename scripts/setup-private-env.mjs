import { randomBytes, scryptSync } from "node:crypto";
import { writeFile } from "node:fs/promises";

if (!process.stdin.isTTY || !process.stdin.setRawMode) {
  console.error("Run this script directly in a terminal so your password can stay hidden.");
  process.exit(1);
}

function hiddenPrompt(label) {
  return new Promise((resolve) => {
    let value = "";
    process.stdout.write(label);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    const onData = (chunk) => {
      const key = chunk.toString();
      if (key === "\u0003") {
        process.stdin.setRawMode(false);
        process.exit(130);
      }
      if (key === "\r" || key === "\n") {
        process.stdin.off("data", onData);
        process.stdin.setRawMode(false);
        process.stdin.pause();
        process.stdout.write("\n");
        resolve(value);
      } else if (key === "\u007f" || key === "\b") {
        value = value.slice(0, -1);
      } else if (key >= " ") {
        value += key;
      }
    };
    process.stdin.on("data", onData);
  });
}

const password = await hiddenPrompt("Choose Parneet's password (input hidden): ");
if (password.length < 8) {
  console.error("Please use at least 8 characters, then run the setup again.");
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
const passwordHash = scryptSync(password, salt, 64).toString("hex");
const sessionSecret = randomBytes(32).toString("hex");
await writeFile(".env.local", [
  "SITE_USERNAME=parneet",
  "SITE_PASSWORD_HASH=" + salt + ":" + passwordHash,
  "SESSION_SECRET=" + sessionSecret,
  "NEXT_PUBLIC_SPOTIFY_PLAYLIST=https://open.spotify.com/",
  "",
].join("\n"), { mode: 0o600 });
console.log("Created .env.local with username parneet, a scrypt password hash, and a private session secret.");
