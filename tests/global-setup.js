import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { loadEnvDevelopment } from "./load-env.js";

loadEnvDevelopment();

const PORT = Number(process.env.PORT) || 3000;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      env: process.env,
    });

    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(
        new Error(`${command} ${args.join(" ")} exited with code ${code}`),
      );
    });
  });
}

async function waitForServer(url, timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  let lastError;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.status > 0) {
        return;
      }
    } catch (error) {
      lastError = error;
    }

    await delay(250);
  }

  throw new Error(`Timed out waiting for ${url}: ${lastError}`);
}

export default async function setup(project) {
  await run("npm", ["run", "build"]);

  const server = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      String(PORT),
    ],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        PORT: String(PORT),
      },
    },
  );

  let serverExited = false;
  server.on("exit", () => {
    serverExited = true;
  });

  try {
    await waitForServer(BASE_URL);
  } catch (error) {
    if (!serverExited) {
      server.kill("SIGTERM");
    }
    throw error;
  }

  project.provide("baseUrl", BASE_URL);

  return async () => {
    if (serverExited) {
      return;
    }

    server.kill("SIGTERM");

    await Promise.race([
      new Promise((resolve) => {
        server.once("exit", resolve);
      }),
      delay(5_000).then(() => {
        if (!serverExited) {
          server.kill("SIGKILL");
        }
      }),
    ]);
  };
}
