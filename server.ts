import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route: AI Dork Generation
  app.post("/api/dorks/generate", async (req, res) => {
    try {
      const { domain, intent } = req.body;
      
      if (!domain) {
        return res.status(400).json({ error: "Domain is required" });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a list of advanced Google Dorks for the domain: ${domain}. 
        The user's intent is: ${intent || 'General discovery'}.
        Focus on subdomains, sensitive files, and configuration exposures.
        Return a JSON array of objects with 'id', 'name', 'description', 'query', and 'category'.
        Categories should be one of: Subdomains, Files, Config, Database, Login, Directories, Logs, Vulnerabilities.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                query: { type: Type.STRING },
                category: { type: Type.STRING }
              },
              required: ["id", "name", "description", "query", "category"]
            }
          }
        }
      });

      const dorks = JSON.parse(response.text || "[]");
      res.json(dorks);
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to generate dorks" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
