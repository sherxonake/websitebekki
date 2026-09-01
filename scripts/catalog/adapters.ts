import { readFile } from "node:fs/promises";
import path from "node:path";

import ExcelJS from "exceljs";

import {
  SOURCE_KIND,
  type RawProductRecord,
  type SourceCell,
} from "../../lib/catalog-domain/types";
import {
  detectRawFlags,
  normalizeWhitespace,
  rawCellValue,
  sha256,
} from "./normalize";
import { extractStrictModelCandidate } from "./identity";

export interface SourceAdapterResult {
  fileName: string;
  fileHash: string;
  records: RawProductRecord[];
}

interface LoadedWorkbook {
  workbook: ExcelJS.Workbook;
  fileName: string;
  fileHash: string;
}

export async function readCleanedProducts(
  filePath: string,
): Promise<SourceAdapterResult> {
  const loaded = await loadWorkbook(filePath);
  const sheet = loaded.workbook.getWorksheet("Sheet1");
  if (!sheet) throw new Error("Cleaned_Products.xlsx: Sheet1 not found");

  const records: RawProductRecord[] = [];
  for (let rowNumber = 2; rowNumber <= sheet.rowCount; rowNumber += 1) {
    const name = rawCellValue(sheet.getCell(rowNumber, 1).value);
    if (!name) continue;
    const imageUrl = rawCellValue(sheet.getCell(rowNumber, 2).value);
    const description = rawCellValue(sheet.getCell(rowNumber, 3).value);
    const rawPrice = rawCellValue(sheet.getCell(rowNumber, 4).value);
    const sourceCells = cells(sheet, rowNumber, [
      ["raw_title", 1],
      ["source_image_url", 2],
      ["description_ru", 3],
      ["raw_price", 4],
    ]);

    const strictModelCandidate = extractStrictModelCandidate({
      sourceKind: SOURCE_KIND.CLEANED_PRODUCTS,
      rawTitle: name,
      explicitModelRaw: null,
    });
    records.push({
      sourceKind: SOURCE_KIND.CLEANED_PRODUCTS,
      sourceFileName: loaded.fileName,
      sourceFileHash: loaded.fileHash,
      sheetName: sheet.name,
      rowNumber,
      brandRaw: "Kärcher",
      rawTitle: name,
      explicitModelRaw: null,
      strictModelCandidate,
      sourceSection: null,
      sourceCategory: null,
      rawPrice: rawPrice || null,
      descriptionRu: description || null,
      sourceImageUrl: imageUrl || null,
      sourceCells,
      rawFlags: detectRawFlags(sourceCells.map((cell) => cell.rawValue)),
    });
  }

  return { fileName: loaded.fileName, fileHash: loaded.fileHash, records };
}

export async function readSamsung(filePath: string): Promise<SourceAdapterResult> {
  const loaded = await loadWorkbook(filePath);
  const sheet = loaded.workbook.getWorksheet("Лист2");
  if (!sheet) throw new Error("Samsung workbook: Лист2 not found");

  const records: RawProductRecord[] = [];
  let category: string | null = null;
  for (let rowNumber = 2; rowNumber <= 97; rowNumber += 1) {
    const brand = rawCellValue(sheet.getCell(rowNumber, 2).value);
    const model = rawCellValue(sheet.getCell(rowNumber, 3).value);
    const rawPrice = rawCellValue(sheet.getCell(rowNumber, 4).value);

    if (!brand && model && /прайс/i.test(rawPrice)) {
      category = normalizeWhitespace(model);
      continue;
    }
    if (!brand && model && !rawPrice) {
      continue;
    }
    if (!brand || !model) continue;
    if (!/samsung|toshiba/i.test(brand)) continue;

    const sourceCells = cells(sheet, rowNumber, [
      ["brand", 2],
      ["explicit_model_raw", 3],
      ["raw_price", 4],
    ]);
    const strictModelCandidate = extractStrictModelCandidate({
      sourceKind: SOURCE_KIND.SAMSUNG,
      rawTitle: model,
      explicitModelRaw: model,
    });
    records.push({
      sourceKind: SOURCE_KIND.SAMSUNG,
      sourceFileName: loaded.fileName,
      sourceFileHash: loaded.fileHash,
      sheetName: sheet.name,
      rowNumber,
      brandRaw: brand,
      rawTitle: model,
      explicitModelRaw: model,
      strictModelCandidate,
      sourceSection: null,
      sourceCategory: category,
      rawPrice: rawPrice || null,
      descriptionRu: null,
      sourceImageUrl: null,
      sourceCells,
      rawFlags: detectRawFlags(sourceCells.map((cell) => cell.rawValue)),
    });
  }

  return { fileName: loaded.fileName, fileHash: loaded.fileHash, records };
}

export async function readKarcher(filePath: string): Promise<SourceAdapterResult> {
  const loaded = await loadWorkbook(filePath);
  const records: RawProductRecord[] = [];

  for (const sheetName of ["Лист1", "Лист2"]) {
    const sheet = loaded.workbook.getWorksheet(sheetName);
    if (!sheet) continue;
    for (const startColumn of [2, 7]) {
      records.push(
        ...readKarcherBlock(
          sheet,
          startColumn,
          loaded.fileName,
          loaded.fileHash,
        ),
      );
    }
  }

  const accessoriesSheet = loaded.workbook.getWorksheet("Лист3");
  if (accessoriesSheet) {
    for (let rowNumber = 4; rowNumber <= accessoriesSheet.rowCount; rowNumber += 1) {
      const name = rawCellValue(accessoriesSheet.getCell(rowNumber, 2).value);
      const rawPrice = rawCellValue(accessoriesSheet.getCell(rowNumber, 3).value);
      if (!name || !rawPrice) continue;
      const sourceCells = cells(accessoriesSheet, rowNumber, [
        ["raw_title", 2],
        ["raw_price", 3],
      ]);
      const strictModelCandidate = extractStrictModelCandidate({
        sourceKind: SOURCE_KIND.KARCHER,
        rawTitle: name,
        explicitModelRaw: null,
      });
      records.push({
        sourceKind: SOURCE_KIND.KARCHER,
        sourceFileName: loaded.fileName,
        sourceFileHash: loaded.fileHash,
        sheetName: accessoriesSheet.name,
        rowNumber,
        brandRaw: "Kärcher",
        rawTitle: name,
        explicitModelRaw: null,
        strictModelCandidate,
        sourceSection: "Аксессуары",
        sourceCategory: "Аксессуары",
        rawPrice,
        descriptionRu: null,
        sourceImageUrl: null,
        sourceCells,
        rawFlags: detectRawFlags(sourceCells.map((cell) => cell.rawValue)),
      });
    }
  }

  return { fileName: loaded.fileName, fileHash: loaded.fileHash, records };
}

function readKarcherBlock(
  sheet: ExcelJS.Worksheet,
  startColumn: number,
  fileName: string,
  fileHash: string,
): RawProductRecord[] {
  const records: RawProductRecord[] = [];
  let section: string | null = null;
  let category: string | null = null;

  for (let rowNumber = 1; rowNumber <= sheet.rowCount; rowNumber += 1) {
    const name = rawCellValue(sheet.getCell(rowNumber, startColumn).value);
    const rawBasePrice = rawCellValue(sheet.getCell(rowNumber, startColumn + 1).value);
    const rawDiscount = rawCellValue(sheet.getCell(rowNumber, startColumn + 2).value);
    const rawPromo = rawCellValue(sheet.getCell(rowNumber, startColumn + 3).value);
    if (!name) continue;

    if (
      normalizeWhitespace(name).toLowerCase() ===
        normalizeWhitespace(rawBasePrice).toLowerCase() &&
      !/\d/.test(rawBasePrice)
    ) {
      section = normalizeWhitespace(name);
      category = section;
      continue;
    }

    if (/прайс/i.test(rawBasePrice)) {
      if (/наименование/i.test(name)) {
        if (sheet.name === "Лист2" && startColumn === 7 && rowNumber >= 75) {
          section = "Аксессуары";
          category = "Аксессуары";
        } else {
          category = section;
        }
      } else {
        category = normalizeWhitespace(name);
      }
      continue;
    }
    if (!rawBasePrice || /прайс|скидка|promo/i.test(name)) continue;
    if (!looksCommercialValue(rawBasePrice)) continue;

    const sourceCells = cells(sheet, rowNumber, [
      ["raw_title", startColumn],
      ["raw_base_price", startColumn + 1],
      ["raw_discount", startColumn + 2],
      ["raw_promo", startColumn + 3],
    ]);
    const rawFlags = detectRawFlags(sourceCells.map((cell) => cell.rawValue));
    if (rawDiscount || rawPromo) rawFlags.push("UNCONFIRMED_PROMO_FIELDS");

    const strictModelCandidate = extractStrictModelCandidate({
      sourceKind: SOURCE_KIND.KARCHER,
      rawTitle: name,
      explicitModelRaw: null,
    });
    records.push({
      sourceKind: SOURCE_KIND.KARCHER,
      sourceFileName: fileName,
      sourceFileHash: fileHash,
      sheetName: sheet.name,
      rowNumber,
      brandRaw: "Kärcher",
      rawTitle: name,
      explicitModelRaw: null,
      strictModelCandidate,
      sourceSection: section,
      sourceCategory: category,
      rawPrice: rawBasePrice,
      descriptionRu: null,
      sourceImageUrl: null,
      sourceCells,
      rawFlags: [...new Set(rawFlags)].sort(),
    });
  }

  return records;
}

function looksCommercialValue(value: string): boolean {
  return /\d/.test(value) || /[xх]|✔|promo/i.test(value);
}

function cells(
  sheet: ExcelJS.Worksheet,
  rowNumber: number,
  fields: ReadonlyArray<readonly [string, number]>,
): SourceCell[] {
  return fields.map(([field, column]) => {
    const cell = sheet.getCell(rowNumber, column);
    return {
      field,
      cell: cell.address,
      rawValue: rawCellValue(cell.value),
      fillArgb: cellFillArgb(cell),
      fontArgb: cell.font?.color?.argb ?? null,
    };
  });
}

function cellFillArgb(cell: ExcelJS.Cell): string | null {
  if (!cell.fill || cell.fill.type !== "pattern") return null;
  return cell.fill.fgColor?.argb ?? cell.fill.bgColor?.argb ?? null;
}

async function loadWorkbook(filePath: string): Promise<LoadedWorkbook> {
  const input = await readFile(filePath);
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  return {
    workbook,
    fileName: path.basename(filePath),
    fileHash: sha256(input),
  };
}
