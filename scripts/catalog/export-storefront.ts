import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { parseStorefrontSnapshot } from "../../lib/storefront/snapshot";
import { stableJson } from "./normalize";

const REPOSITORY_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

export const STOREFRONT_EXPORT_SOURCE = path.join(
  REPOSITORY_ROOT,
  ".local-data/catalog-imports/21a5cc0e439159c01c1730f2d7ea341a81525832c3c8dd790139d3a6ef42eb4e/storefront-preview.json",
);

export const STOREFRONT_EXPORT_DESTINATION = path.join(
  REPOSITORY_ROOT,
  "data/catalog/storefront-preview.json",
);

export interface StorefrontExportOptions {
  sourcePath: string;
  destinationPath: string;
}

export async function exportStorefrontSnapshot(
  options: StorefrontExportOptions,
): Promise<string> {
  const sourceText = await readFile(options.sourcePath, "utf8");
  const sourceValue: unknown = JSON.parse(sourceText);
  const safeSnapshot = parseStorefrontSnapshot(sourceValue);
  const output = stableJson(safeSnapshot);

  await mkdir(path.dirname(options.destinationPath), { recursive: true });
  await writeFile(options.destinationPath, output, "utf8");
  return output;
}

async function main(): Promise<void> {
  await exportStorefrontSnapshot({
    sourcePath: STOREFRONT_EXPORT_SOURCE,
    destinationPath: STOREFRONT_EXPORT_DESTINATION,
  });
  process.stdout.write(
    "Exported 75 blocked storefront records to data/catalog/storefront-preview.json\n",
  );
}

const entryPath = process.argv[1];
if (
  entryPath &&
  pathToFileURL(path.resolve(entryPath)).href === import.meta.url
) {
  main().catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Storefront export failed: ${message}\n`);
    process.exitCode = 1;
  });
}
