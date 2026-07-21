import { spawn } from "node:child_process";
import process from "node:process";

const node = process.execPath;
const server = spawn(node, ["node_modules/next/dist/bin/next", "dev", "--hostname", "127.0.0.1"], {
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, NODE_ENV: "development" },
});

server.stdout.on("data", () => {});
server.stderr.on("data", (chunk) => process.stderr.write(chunk));

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch("http://127.0.0.1:3000");
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("El servidor de prueba no inició a tiempo.");
}

function runPlaywright() {
  return new Promise((resolve, reject) => {
    const runner = spawn(node, ["node_modules/@playwright/test/cli", "test"], { stdio: "inherit" });
    runner.on("error", reject);
    runner.on("exit", (code) => code === 0 ? resolve() : reject(new Error(`Playwright terminó con código ${code}`)));
  });
}

try {
  await waitForServer();
  await runPlaywright();
} finally {
  server.kill();
}
