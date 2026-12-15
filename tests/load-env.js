import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export function loadEnvDevelopment() {
  const envPath = resolve(process.cwd(), ".env.development");
  const content = readFileSync(envPath, "utf8");

  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex);
    const value = trimmed.slice(separatorIndex + 1);

    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}
