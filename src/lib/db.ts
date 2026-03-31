import "server-only";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { Db } from "./types";

// On Vercel the bundle filesystem is read-only.
// We seed /tmp/db.json from the bundled db.json on first request,
// then use /tmp as the writable runtime store.
const SEED_PATH = path.join(process.cwd(), "data", "db.json");
const RUNTIME_PATH = process.env.VERCEL ? "/tmp/db.json" : SEED_PATH;

let writeQueue: Promise<void> = Promise.resolve();

async function ensureRuntimeDb(): Promise<void> {
  if (!process.env.VERCEL) return;
  try {
    await readFile(RUNTIME_PATH, "utf-8");
  } catch {
    const seed = await readFile(SEED_PATH, "utf-8");
    await writeFile(RUNTIME_PATH, seed, "utf-8");
  }
}

export async function readDb(): Promise<Db> {
  await ensureRuntimeDb();
  const raw = await readFile(RUNTIME_PATH, "utf-8");
  return JSON.parse(raw) as Db;
}

export async function writeDb(data: Db): Promise<void> {
  writeQueue = writeQueue.then(() =>
    writeFile(RUNTIME_PATH, JSON.stringify(data, null, 2), "utf-8")
  );
  return writeQueue;
}
