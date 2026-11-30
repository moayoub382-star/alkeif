// Runs the unit tests once per timezone. Hours/"open now" logic runs in the
// visitor's browser and on the server, so it must give the same answer no
// matter what timezone the process is in. Cross-platform (no `TZ=… cmd`
// shell syntax, which npm scripts can't use on Windows).
import { spawnSync } from "node:child_process";

const zones = ["UTC", "Europe/Istanbul", "America/Los_Angeles"];
let failed = false;

for (const tz of zones) {
  console.log(`\n=== TZ=${tz} ===`);
  const result = spawnSync("npx", ["vitest", "run"], {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, TZ: tz },
  });
  if (result.status !== 0) failed = true;
}

process.exit(failed ? 1 : 0);
