import { existsSync } from "node:fs";

// Scripts run outside Next, so load the same env files it would (first one wins).
for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) process.loadEnvFile(file);
}
