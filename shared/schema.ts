import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Spreadsheet table for storing spreadsheet data
export const spreadsheets = pgTable("spreadsheets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  token: varchar("token").notNull().unique(),
  title: text("title").default("Untitled Spreadsheet"),
  cells: json("cells").default({}), // Store cell data as JSON object
});

// Cell data structure
export const cellSchema = z.object({
  value: z.string().regex(/^[a-zA-Z0-9\s]*$/, "Only alphanumeric characters and spaces allowed"),
  row: z.number().int().positive(),
  column: z.string().regex(/^[A-Z]+$/, "Column must be uppercase letters"),
});

export const spreadsheetCellsSchema = z.record(z.string(), cellSchema);

export const insertSpreadsheetSchema = createInsertSchema(spreadsheets).pick({
  title: true,
  cells: true,
});

export const updateSpreadsheetSchema = z.object({
  title: z.string().optional(),
  cells: spreadsheetCellsSchema.optional(),
});

export type Cell = z.infer<typeof cellSchema>;
export type SpreadsheetCells = z.infer<typeof spreadsheetCellsSchema>;
export type InsertSpreadsheet = z.infer<typeof insertSpreadsheetSchema>;
export type UpdateSpreadsheet = z.infer<typeof updateSpreadsheetSchema>;
export type Spreadsheet = typeof spreadsheets.$inferSelect;

// Helper functions for column/row labels
export const getColumnLabel = (index: number): string => {
  let result = '';
  while (index >= 0) {
    result = String.fromCharCode(65 + (index % 26)) + result;
    index = Math.floor(index / 26) - 1;
  }
  return result;
};

export const getColumnIndex = (label: string): number => {
  let result = 0;
  for (let i = 0; i < label.length; i++) {
    result = result * 26 + (label.charCodeAt(i) - 64);
  }
  return result - 1;
};
