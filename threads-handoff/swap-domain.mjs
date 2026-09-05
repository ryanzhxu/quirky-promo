#!/usr/bin/env node
// Swap the campaign's domain, and optionally the brand name, across every text surface.
// Does NOT touch the clips - those carry branding as pixels and must be re-rendered.
//
//   node swap-domain.mjs quickround.gg --brand QuickRound
//   node swap-domain.mjs quickround.gg --brand QuickRound --apply

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const OLD = "playorbit.pages.dev";
const NEW = process.argv[2];
const APPLY = process.argv.includes("--apply");
const bi = process.argv.indexOf("--brand");
const BRAND = bi > -1 ? process.argv[bi + 1] : null;
const OLD_BRAND = "Orbit";
const HERE = path.dirname(new URL(import.meta.url).pathname);

if (!NEW || NEW.startsWith("--")) {
  console.error("usage: node swap-domain.mjs <new-domain> [--apply]");
  process.exit(1);
}

let changes = 0;
const show = (file, field, id, before, after) => {
  changes++;
  console.log(`  ${file} ${id} .${field}`);
  console.log(`    - ${before}`);
  console.log(`    + ${after}`);
};

for (const file of ["posts.json", "posts-yue.json"]) {
  const full = path.join(HERE, file);
  const pkg = JSON.parse(readFileSync(full, "utf8"));
  console.log(`\n${file}`);

  if (pkg.site?.includes(OLD)) {
    const after = pkg.site.replaceAll(OLD, NEW);
    show(file, "site", "(root)", pkg.site, after);
    pkg.site = after;
  }

  if (BRAND && pkg.brand === OLD_BRAND) {
    show(file, "brand", "(root)", pkg.brand, BRAND);
    pkg.brand = BRAND;
  }

  for (const p of pkg.posts) {
    if (BRAND && typeof p.title === "string" && p.title.includes(OLD_BRAND)) {
      const after = p.title.replaceAll(OLD_BRAND, BRAND);
      show(file, "title", p.id, p.title, after);
      p.title = after;
    }
    for (const field of ["body", "link"]) {
      if (typeof p[field] === "string" && p[field].includes(OLD)) {
        const after = p[field].replaceAll(OLD, NEW);
        const b = p[field].match(new RegExp(`\\S*${OLD}\\S*`))?.[0] ?? p[field];
        const a = after.match(new RegExp(`\\S*${NEW}\\S*`))?.[0] ?? after;
        show(file, field, p.id, b, a);
        p[field] = after;
      }
    }
  }

  if (APPLY) {
    writeFileSync(full, JSON.stringify(pkg, null, 2) + "\n", "utf8");
    console.log(`  WROTE ${file}`);
  }
}

const sets = [
  `body = replace(body, '${OLD}', '${NEW}')`,
  `source_url = replace(source_url, '${OLD}', '${NEW}')`,
  ...(BRAND ? [`title = replace(title, '${OLD_BRAND}', '${BRAND}')`] : []),
  `updated_at = CURRENT_TIMESTAMP`
];
const sql = [
  `UPDATE drafts SET ${sets.join(",\n                  ")}`,
  `WHERE generation_detail LIKE 'orbit-handoff%';`
].join("\n");

console.log(`\nD1 (run from the threads-autoposter repo):`);
console.log(`  npx wrangler d1 execute threads-autoposter --remote --command "$(cat <<'SQL'\n${sql}\nSQL\n)"`);

if (APPLY) {
  writeFileSync(path.join(HERE, "swap-domain.sql"), sql + "\n", "utf8");
  console.log(`\n  WROTE swap-domain.sql`);
}

console.log(`\n${changes} JSON changes ${APPLY ? "applied" : "pending (dry run)"}.`);
console.log(APPLY ? "" : "Re-run with --apply to write.");
