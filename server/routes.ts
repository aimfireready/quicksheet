import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertSpreadsheetSchema, 
  updateSpreadsheetSchema,
  type SpreadsheetCells 
} from "@shared/schema";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Generate a new spreadsheet with unique token
  app.post("/api/spreadsheets", async (req, res) => {
    try {
      const token = randomUUID().replace(/-/g, '').substring(0, 16);
      const spreadsheetData = insertSpreadsheetSchema.parse(req.body);
      
      const spreadsheet = await storage.createSpreadsheet(spreadsheetData, token);
      
      res.json({
        success: true,
        data: spreadsheet
      });
    } catch (error) {
      console.error('Error creating spreadsheet:', error);
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create spreadsheet'
      });
    }
  });

  // Get spreadsheet by token
  app.get("/api/spreadsheets/:token", async (req, res) => {
    try {
      const { token } = req.params;
      
      const spreadsheet = await storage.getSpreadsheetByToken(token);
      
      if (!spreadsheet) {
        return res.status(404).json({
          success: false,
          error: 'Spreadsheet not found'
        });
      }

      res.json({
        success: true,
        data: spreadsheet
      });
    } catch (error) {
      console.error('Error fetching spreadsheet:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch spreadsheet'
      });
    }
  });

  // Update spreadsheet (save changes)
  app.put("/api/spreadsheets/:token", async (req, res) => {
    try {
      const { token } = req.params;
      const updates = updateSpreadsheetSchema.parse(req.body);
      
      const spreadsheet = await storage.updateSpreadsheet(token, updates);
      
      if (!spreadsheet) {
        return res.status(404).json({
          success: false,
          error: 'Spreadsheet not found'
        });
      }

      res.json({
        success: true,
        data: spreadsheet
      });
    } catch (error) {
      console.error('Error updating spreadsheet:', error);
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update spreadsheet'
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);

  return httpServer;
}
