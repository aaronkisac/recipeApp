import "server-only";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { Db } from "./types";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

let writeQueue: Promise<void> = Promise.resolve();

export async function readDb(): Promise<Db> {
  const raw = await readFile(DB_PATH, "utf-8");
  return JSON.parse(raw) as Db;
}

export async function writeDb(data: Db): Promise<void> {
  writeQueue = writeQueue.then(() =>
    writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8")
  );
  return writeQueue;
}
