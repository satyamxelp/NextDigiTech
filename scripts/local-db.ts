import { existsSync } from "node:fs";
import EmbeddedPostgres from "embedded-postgres";

/** A real PostgreSQL for development, no Docker or system install needed. Ctrl+C stops it. */
const databaseDir = ".data/postgres";
const postgres = new EmbeddedPostgres({
  databaseDir,
  user: "novagrow",
  password: "novagrow",
  port: 5440,
  persistent: true,
  initdbFlags: ["--encoding=UTF8"],
});

const firstRun = !existsSync(`${databaseDir}/PG_VERSION`);
if (firstRun) await postgres.initialise();
await postgres.start();
if (firstRun) await postgres.createDatabase("novagrow");
console.log("PostgreSQL ready on postgresql://novagrow:novagrow@127.0.0.1:5440/novagrow");

const stop = async () => {
  await postgres.stop();
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
