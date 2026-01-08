import { readFile } from "node:fs/promises";
import path from "node:path";

export async function readMockJson<T = unknown>(filename: string): Promise<T> {
  try {
    const filePath = path.join(process.cwd(), "src", "mocks", filename);
    const raw = await readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return {} as T;
  }
}
