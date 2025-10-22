import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { validateCSVFile, parseAndValidateCSV } from "./csvSecurity";
import { analyzeCSVData, generateChatTitle } from "./openai";
import { insertMessageSchema, insertChatSessionSchema, insertUploadedFileSchema } from "@shared/schema";

// Configure multer for file uploads (memory storage)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
});

// Store CSV data temporarily in memory (in production, use Redis or database)
const csvCache = new Map<string, { data: any[]; headers: string[] }>();

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Chat session routes
  app.get('/api/chat/sessions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const sessions = await storage.getUserChatSessions(userId);
      res.json(sessions);
    } catch (error: any) {
      console.error("Error fetching sessions:", error);
      res.status(500).json({ message: "Failed to fetch chat sessions" });
    }
  });

  app.post('/api/chat/sessions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const parsed = insertChatSessionSchema.safeParse({
        ...req.body,
        userId,
      });

      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid request data" });
      }

      const session = await storage.createChatSession(parsed.data);
      res.json(session);
    } catch (error: any) {
      console.error("Error creating session:", error);
      res.status(500).json({ message: "Failed to create chat session" });
    }
  });

  // Message routes
  app.get('/api/chat/messages/:sessionId', isAuthenticated, async (req: any, res) => {
    try {
      const { sessionId } = req.params;
      const userId = req.user.claims.sub;

      // Verify session belongs to user
      const session = await storage.getChatSession(sessionId);
      if (!session || session.userId !== userId) {
        return res.status(404).json({ message: "Session not found" });
      }

      const messages = await storage.getSessionMessages(sessionId);
      res.json(messages);
    } catch (error: any) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post('/api/chat/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { sessionId, content } = req.body;

      if (!sessionId || !content) {
        return res.status(400).json({ message: "Session ID and content are required" });
      }

      // Verify session belongs to user
      const session = await storage.getChatSession(sessionId);
      if (!session || session.userId !== userId) {
        return res.status(404).json({ message: "Session not found" });
      }

      // Save user message
      const userMessage = await storage.createMessage({
        sessionId,
        role: 'user',
        content,
      });

      // Get CSV data for this session if available
      const sessionFiles = await storage.getSessionFiles(sessionId);
      const cachedData = sessionFiles.length > 0 
        ? csvCache.get(sessionFiles[0].filename) 
        : null;

      let aiResponse: string;

      try {
        if (cachedData) {
          // Analyze with CSV context
          aiResponse = await analyzeCSVData(content, cachedData.data, cachedData.headers);
        } else {
          // General response without CSV
          aiResponse = "I don't have any CSV data to analyze yet. Please upload a CSV file first, and I'll help you analyze it!";
        }
      } catch (error: any) {
        // Handle OpenAI errors gracefully
        if (error.message.includes("OpenAI API key is not configured")) {
          aiResponse = "AI analysis is currently unavailable because the OpenAI API key is not configured. Please contact the administrator to set up the OPENAI_API_KEY environment variable.\n\nIn the meantime, I can confirm your CSV file has been uploaded successfully. Once the API key is configured, I'll be able to analyze your data and answer questions about it.";
        } else {
          throw error; // Re-throw other errors
        }
      }

      // Save AI response
      const assistantMessage = await storage.createMessage({
        sessionId,
        role: 'assistant',
        content: aiResponse,
      });

      // Update session title based on first message
      const messages = await storage.getSessionMessages(sessionId);
      if (messages.length === 2) {
        const title = await generateChatTitle(content);
        await storage.updateChatSessionTitle(sessionId, title);
      }

      res.json({
        userMessage,
        assistantMessage,
      });
    } catch (error: any) {
      console.error("Error processing message:", error);
      res.status(500).json({ message: error.message || "Failed to process message" });
    }
  });

  // CSV upload route
  app.post('/api/upload/csv', isAuthenticated, upload.single('file'), async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const file = req.file;
      const { sessionId, rowCount, columnCount } = req.body;

      if (!file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      if (!sessionId) {
        return res.status(400).json({ message: "Session ID is required" });
      }

      // Verify session belongs to user
      const session = await storage.getChatSession(sessionId);
      if (!session || session.userId !== userId) {
        return res.status(404).json({ message: "Session not found" });
      }

      // Validate file
      const fileValidation = validateCSVFile(file);
      if (!fileValidation.isValid) {
        return res.status(400).json({ message: fileValidation.error });
      }

      // Parse and validate CSV content
      const fileContent = file.buffer.toString('utf-8');
      const csvValidation = parseAndValidateCSV(fileContent);

      if (!csvValidation.isValid) {
        return res.status(400).json({ message: csvValidation.error });
      }

      // Generate unique filename
      const filename = `${userId}_${sessionId}_${Date.now()}.csv`;

      // Cache CSV data for analysis
      csvCache.set(filename, {
        data: csvValidation.data!,
        headers: csvValidation.headers!,
      });

      // Save file metadata to database
      const uploadedFile = await storage.createUploadedFile({
        userId,
        sessionId,
        filename,
        originalName: file.originalname,
        rowCount: parseInt(rowCount) || csvValidation.data!.length,
        columnCount: parseInt(columnCount) || csvValidation.headers!.length,
      });

      // Create an AI message acknowledging the upload
      await storage.createMessage({
        sessionId,
        role: 'assistant',
        content: `Great! I've received your CSV file "${file.originalname}" with ${csvValidation.data!.length.toLocaleString()} rows and ${csvValidation.headers!.length} columns. The data looks clean and ready for analysis!\n\nHere are the columns I found:\n${csvValidation.headers!.join(", ")}\n\nWhat would you like to know about this data?`,
      });

      res.json({
        success: true,
        file: uploadedFile,
        message: "CSV file uploaded and validated successfully",
      });
    } catch (error: any) {
      console.error("Error uploading CSV:", error);
      res.status(500).json({ message: error.message || "Failed to upload CSV file" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
