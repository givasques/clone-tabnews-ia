import { spawn } from "node:child_process";

const port = 3001;

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      await fetch(`http://localhost:${port}`);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error("Servidor não respondeu a tempo");
}

export async function setup() {
  process.loadEnvFile(".env.development");

  const server = spawn("next", ["start", "-p", String(port)], {
    stdio: "ignore",
  });

  await waitForServer();

  return () => server.kill();
}
