import { Ref, tagsOnly } from "./refs";
import { run } from "./git";
import { row } from "./format";

export interface Options {
  since?: string;
}

export function buildChangelog(refs: Ref[], options: Options): string {
  const tags = tagsOnly(refs).sort((a, b) => b.name.localeCompare(a.name));
  const sections = tags.filter((tag) => tag.hash).map((tag, index) => {
    const range = index + 1 < tags.length ? `${tags[index + 1].name}..${tag.name}` : tag.name;
    const subjects = run(["log", "--format=%s", range]).split("\n").filter(Boolean);
    return `## ${tag.name.replace("refs/tags/", "")}\n\n${subjects.sort().map(row).join("\n")}\n`;
  });
  return sections.join("\n");
}
