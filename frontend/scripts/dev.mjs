#!/usr/bin/env node
/**
 * frontend/scripts/dev.mjs — `pnpm dev` wrapper.
 *
 * Reads the port from frontend/.env.local's NEXT_PUBLIC_SITE_URL so port +
 * env var can never drift apart (the bug behind the "Next bumped to :3001
 * but env still said :3000" mystery).
 *
 * Default if NEXT_PUBLIC_SITE_URL is missing or unparseable: 3333.
 *
 * Boots Next with --port <derived> --turbopack. Fails fast if the port is
 * already in use (Next's default behaviour with an explicit --port).
 *
 * To change the port for THIS project: edit NEXT_PUBLIC_SITE_URL in
 * .env.local — e.g. `http://localhost:5577` — that's the ONLY change needed.
 */

import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { networkInterfaces } from "node:os";

const __dirname = dirname(fileURLToPath(import.meta.url));
const frontendDir = join(__dirname, "..");
const envFile = join(frontendDir, ".env.local");

const DEFAULT_PORT = 3333;

function parsePortFromEnvLocal() {
  if (!existsSync(envFile)) return null;
  const content = readFileSync(envFile, "utf8");
  const match = content.match(/^NEXT_PUBLIC_SITE_URL=(.*)$/m);
  if (!match) return null;
  const raw = match[1].trim().replace(/^["']|["']$/g, "");
  try {
    const url = new URL(raw);
    if (url.port) return Number(url.port);
    // No explicit port → http defaults to 80, https to 443; treat as "use default"
    return null;
  } catch {
    return null;
  }
}

const port = parsePortFromEnvLocal() ?? DEFAULT_PORT;

// One command, both surfaces. `pnpm dev` always binds 0.0.0.0 so you can
// open the site on your phone over the LAN, AND keeps localhost hot-reload
// pristine. The thing that used to make the phone reload-loop was a blocked
// cross-origin HMR socket: Next's allowedDevOrigins matches EXACT origins (a
// `192.168.*` glob does NOT match an IP), so we detect this machine's real
// LAN IP(s) and pass them to next.config.ts via DEV_LAN_ORIGINS. With the
// exact origin allowed, the socket connects cleanly and nothing reload-loops.
// next.config.ts reads DEV_LAN to flip on reactDebugChannel:false (the
// hydration safety net for non-localhost first paint) + allowedDevOrigins.
process.env.DEV_LAN = "1";

function lanIPv4s() {
  const out = [];
  for (const addrs of Object.values(networkInterfaces())) {
    for (const a of addrs ?? []) {
      if (a.family === "IPv4" && !a.internal) out.push(a.address);
    }
  }
  return out;
}
const lanIps = lanIPv4s();
process.env.DEV_LAN_ORIGINS = lanIps.join(",");

console.log(`\x1b[36mℹ\x1b[0m dev server → port ${port} (from NEXT_PUBLIC_SITE_URL in .env.local${port === DEFAULT_PORT ? ", default fallback" : ""})`);
console.log(`\x1b[36mℹ\x1b[0m   local:  http://localhost:${port}`);
if (lanIps.length) {
  const hint = lanIps.map((ip) => `http://${ip}:${port}`).join("  •  ");
  console.log(`\x1b[35m◆\x1b[0m   phone:  ${hint}`);
}

const child = spawn("pnpm", ["exec", "next", "dev", "--turbopack", "--hostname", "0.0.0.0", "--port", String(port)], {
  cwd: frontendDir,
  stdio: "inherit",
  shell: process.platform === "win32",
  // DEV_LAN + DEV_LAN_ORIGINS are set on process.env above; the child inherits them.
  env: process.env,
});

child.on("exit", (code) => process.exit(code ?? 0));
