// Fail the build when any page was pre-rendered as the error card instead of its content.
// A page whose data fails its shape check renders the "something went wrong" card at build
// time. Without this check that card would be published as the page, and visitors and search
// engines would see an error where the page should be.
import { readdirSync, statSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const dist = resolve(import.meta.dirname, "../dist");
const ERROR_CARD = "SOMETHING_WENT_WRONG";

const pages = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    statSync(path).isDirectory() ? walk(path) : path.endsWith(".html") && pages.push(path);
  }
})(dist);

const broken = pages.filter((page) => readFileSync(page, "utf8").includes(ERROR_CARD));

if (broken.length) {
  console.error(`check-prerender: ${broken.length} of ${pages.length} pages were built as the error card:`);
  for (const page of broken.slice(0, 50)) console.error(`  ${relative(dist, page)}`);
  if (broken.length > 50) console.error(`  ...and ${broken.length - 50} more`);
  process.exit(1);
}
console.log(`check-prerender: all ${pages.length} pages rendered their content`);
