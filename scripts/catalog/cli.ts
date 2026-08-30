import { homedir } from "node:os";
import path from "node:path";

import { assertDeterministicOutputFiles } from "./io";
import { stableJson } from "./normalize";
import {
  catalogOutputDirectory,
  runCatalogPipeline,
  type CatalogInputPaths,
} from "./pipeline";

const COMMAND = {
  IMPORT: "import",
  CHECK: "check",
} as const;

type Command = (typeof COMMAND)[keyof typeof COMMAND];

async function main(): Promise<void> {
  const command = parseCommand(process.argv[2]);
  const flags = parseFlags(process.argv.slice(3));
  const downloadsDirectory = homedir() + "/Downloads";
  const inputs: CatalogInputPaths = {
    cleanedProducts:
      flags.cleaned ?? path.join(downloadsDirectory, "Cleaned_Products.xlsx"),
    samsung: flags.samsung ?? path.join(downloadsDirectory, "Samsung 250826.xlsx"),
    karcher: flags.karcher ?? path.join(downloadsDirectory, "KARCHER 23082026.xlsx"),
  };
  const outputRoot = flags.output
    ? path.resolve(flags.output)
    : path.resolve(process.cwd(), ".local-data/catalog-imports");
  const result = await runCatalogPipeline({
    inputs,
    outputRoot,
    writeOutputs: command === COMMAND.IMPORT,
  });
  if (command === COMMAND.CHECK) {
    await assertDeterministicOutputFiles(
      catalogOutputDirectory(outputRoot, result.summary.contentHash),
      result,
    );
  }

  process.stdout.write(stableJson(result.summary));
}

function parseCommand(value: string | undefined): Command {
  if (!value || value === COMMAND.IMPORT) return COMMAND.IMPORT;
  if (value === COMMAND.CHECK) return COMMAND.CHECK;
  throw new Error(`Unknown catalog command: ${value}`);
}

function parseFlags(values: string[]): Record<string, string> {
  const flags: Record<string, string> = {};
  for (let index = 0; index < values.length; index += 2) {
    const key = values[index];
    const value = values[index + 1];
    if (!key?.startsWith("--") || !value) {
      throw new Error(`Expected --flag value pair near: ${key ?? "<end>"}`);
    }
    flags[key.slice(2)] = value;
  }
  return flags;
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Catalog pipeline failed: ${message}\n`);
  process.exitCode = 1;
});
