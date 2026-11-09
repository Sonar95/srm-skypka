import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const stylesDirectory = fileURLToPath(
  new URL("../src/styles/", import.meta.url),
);
const outputFile = fileURLToPath(new URL("../dist/style.css", import.meta.url));
const modules = (await readdir(stylesDirectory))
  .filter((file) => file.endsWith(".css"))
  .sort();

if (modules.length === 0) {
  throw new Error("No CSS modules were found in src/styles");
}

const contents = await Promise.all(
  modules.map(async (file) =>
    (await readFile(join(stylesDirectory, file), "utf8")).trim(),
  ),
);

await writeFile(outputFile, `${contents.join("\n\n")}\n`, "utf8");
console.log(`Built dist/style.css from ${modules.length} modules`);
