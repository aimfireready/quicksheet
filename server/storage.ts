import { 
  type Spreadsheet, 
  type InsertSpreadsheet, 
  type UpdateSpreadsheet,
  type SpreadsheetCells
} from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface for spreadsheet operations
export interface IStorage {
  getSpreadsheet(id: string): Promise<Spreadsheet | undefined>;
  getSpreadsheetByToken(token: string): Promise<Spreadsheet | undefined>;
  createSpreadsheet(spreadsheet: InsertSpreadsheet, token: string): Promise<Spreadsheet>;
  updateSpreadsheet(token: string, updates: UpdateSpreadsheet): Promise<Spreadsheet | undefined>;
}

export class MemStorage implements IStorage {
  private spreadsheets: Map<string, Spreadsheet>;
  private tokenToId: Map<string, string>;

  constructor() {
    this.spreadsheets = new Map();
    this.tokenToId = new Map();
  }

  async getSpreadsheet(id: string): Promise<Spreadsheet | undefined> {
    return this.spreadsheets.get(id);
  }

  async getSpreadsheetByToken(token: string): Promise<Spreadsheet | undefined> {
    const id = this.tokenToId.get(token);
    if (!id) return undefined;
    return this.spreadsheets.get(id);
  }

  async createSpreadsheet(insertSpreadsheet: InsertSpreadsheet, token: string): Promise<Spreadsheet> {
    const id = randomUUID();
    const spreadsheet: Spreadsheet = { 
      ...insertSpreadsheet, 
      id,
      token,
      title: insertSpreadsheet.title || "Untitled Spreadsheet",
      cells: insertSpreadsheet.cells || {}
    };
    
    this.spreadsheets.set(id, spreadsheet);
    this.tokenToId.set(token, id);
    return spreadsheet;
  }

  async updateSpreadsheet(token: string, updates: UpdateSpreadsheet): Promise<Spreadsheet | undefined> {
    const id = this.tokenToId.get(token);
    if (!id) return undefined;
    
    const existingSpreadsheet = this.spreadsheets.get(id);
    if (!existingSpreadsheet) return undefined;

    const updatedSpreadsheet: Spreadsheet = {
      ...existingSpreadsheet,
      ...updates,
    };
    
    this.spreadsheets.set(id, updatedSpreadsheet);
    return updatedSpreadsheet;
  }
}

export const storage = new MemStorage();
