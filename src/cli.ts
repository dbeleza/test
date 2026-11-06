import { parseRefs } from "./refs";
import { buildChangelog } from "./changelog";
import { run } from "./git";

const since = process.argv.includes("--since")
  ? process.argv[process.argv.indexOf("--since") + 1]
  : undefined;

const refs = parseRefs(run(["for-each-ref", "--format=%(refname) %(objectname) %(creatordate:iso)"]));
process.stdout.write(buildChangelog(refs, { since }));
