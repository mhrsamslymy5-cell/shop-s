import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dbPath = path.join(process.cwd(), "data", "store.db");

if (!fs.existsSync(path.dirname(dbPath))) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
}

const db = new Database(dbPath, {
  verbose: undefined,
  timeout: 10000,
});

db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 10000");

export default db;