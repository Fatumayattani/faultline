import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";

async function waitForServer(url, attempts = 30) {
  for (let index = 0; index < attempts; index += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Server did not become ready");
}

test("server serves the complete no-key application", async () => {
  const child = spawn(process.execPath, ["server.mjs"], {
    cwd: new URL("..", import.meta.url),
    env: { ...process.env, PORT: "3199" },
    stdio: "ignore",
  });

  try {
    const home = await waitForServer("http://127.0.0.1:3199/");
    assert.equal(home.status, 200);
    const html = await home.text();
    assert.match(html, /Faultline/);

    const creator = await fetch("http://127.0.0.1:3199/creator");
    assert.equal(creator.status, 200);
    assert.match(await creator.text(), /Faultline/);

    const blockedPost = await fetch("http://127.0.0.1:3199/anything", { method: "POST" });
    assert.equal(blockedPost.status, 405);

    const missingAsset = await fetch("http://127.0.0.1:3199/missing.css");
    assert.equal(missingAsset.status, 404);
  } finally {
    child.kill("SIGTERM");
    await Promise.race([once(child, "exit"), new Promise((resolve) => setTimeout(resolve, 1000))]);
  }
});
