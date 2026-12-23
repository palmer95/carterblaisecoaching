import { missing } from "../content/site.ts";

if (missing.length === 0) {
  console.log("Nothing left. The site can go live.");
} else {
  console.log(`${missing.length} items to get from Carter before launch:\n`);
  for (const item of missing) console.log(`  [ ] ${item}`);
  console.log("\nFill them in at content/site.ts");
}
