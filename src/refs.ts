export interface Ref {
  name: string;
  hash: string;
  date?: Date;
}

// One line per ref: "<refname> <hash> <date>".
export function parseRefs(output: string): Ref[] {
  return output
    .split("\n")
    .filter((line) => line.length > 0)
    .map((line) => {
      const [name, hash, ...date] = line.split(" ");
      return { name, hash, date: new Date(date.join(" ")) };
    });
}

export function tagsOnly(refs: Ref[]): Ref[] {
  return refs.filter((ref) => ref.name.startsWith("refs/tags/"));
}
