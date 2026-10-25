import { execFileSync } from "node:child_process";

export function run(args: string[]): string {
  return execFileSync("git", args, { encoding: "utf8" });
}
