import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazy initialization of Gemini to prevent crashes on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required but missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const passportSchema = {
  type: Type.OBJECT,
  properties: {
    productId: { type: Type.STRING },
    productName: { type: Type.STRING },
    weaver: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        age: { type: Type.INTEGER },
        village: { type: Type.STRING },
        experience: { type: Type.INTEGER },
        bio: { type: Type.STRING },
      },
      required: ["name", "age", "village", "experience", "bio"],
    },
    origin: {
      type: Type.OBJECT,
      properties: {
        locationName: { type: Type.STRING },
        latitude: { type: Type.NUMBER },
        longitude: { type: Type.NUMBER },
        history: { type: Type.STRING },
      },
      required: ["locationName", "latitude", "longitude", "history"],
    },
    specifications: {
      type: Type.OBJECT,
      properties: {
        material: { type: Type.STRING },
        technique: { type: Type.STRING },
        timeTaken: { type: Type.STRING },
        warpWeft: { type: Type.STRING },
      },
      required: ["material", "technique", "timeTaken", "warpWeft"],
    },
    certifications: {
      type: Type.OBJECT,
      properties: {
        giTagNumber: { type: Type.STRING },
        handloomMark: { type: Type.STRING },
        silkMark: { type: Type.STRING },
      },
      required: ["giTagNumber", "handloomMark", "silkMark"],
    },
    sustainability: {
      type: Type.OBJECT,
      properties: {
        carbonFootprint: { type: Type.STRING },
        dyesUsed: { type: Type.STRING },
        artisanEarning: { type: Type.STRING },
      },
      required: ["carbonFootprint", "dyesUsed", "artisanEarning"],
    },
    story: { type: Type.STRING },
    blockchainHash: { type: Type.STRING },
  },
  required: [
    "productId",
    "productName",
    "weaver",
    "origin",
    "specifications",
    "certifications",
    "sustainability",
    "story",
    "blockchainHash",
  ],
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint to verify system health
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // API endpoint to generate a custom weaver story and handloom passport
  app.post("/api/generate-passport", async (req, res) => {
    try {
      const { weaveType, material, region, customPrompt } = req.body;

      if (!weaveType || !material || !region) {
        return res.status(400).json({ error: "Missing required fields (weaveType, material, region)" });
      }

      const ai = getGeminiClient();

      const systemPrompt = `
        You are an expert on Indian handloom heritage, textiles, and weaver cooperatives.
        Your job is to generate a highly authentic, culturally respectful, and detailed Digital Product Passport (DPP)
        for an Indian handloom item based on the user's input.
        
        The passport must showcase a rich story about the weaver, their technique, regional heritage, and robust certification indicators.
        
        Input fields provided:
        - Weave / Style Type: ${weaveType} (e.g., Banarasi, Pochampally, Kanjeevaram, Patola, Chanderi, Jamdani, etc.)
        - Raw Material: ${material} (e.g., Mulberry Silk, Organic Khadi Cotton, Pashmina Wool, etc.)
        - Region / Origin: ${region} (e.g., Varanasi (Uttar Pradesh), Kanchipuram (Tamil Nadu), Pochampally (Telangana), etc.)
        ${customPrompt ? `- Custom context / special requests: ${customPrompt}` : ""}

        Use realistic Indian names for the weavers matching the region (e.g., Devendra Kumar in Varanasi, Meenakshi Ammal in Kanchipuram).
        Make the biography and the story evocative, celebrating the incredible patience, heritage, and artistry of the craft.
        For certifications, generate convincing certificate numbers (e.g., GI tag number, Handloom mark ID, Silk mark ID) based on the genuine Indian textile certificates.
        For sustainability, provide metrics comparing it to mass-produced powerlooms.
        Provide a mock blockchain ledger SHA-256 hash (starting with '0x' and containing 64 hexadecimal characters) to simulate the digital registry.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Generate the handloom digital passport.",
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: passportSchema,
        },
      });

      if (!response.text) {
        throw new Error("No response generated from Gemini.");
      }

      const passportData = JSON.parse(response.text.trim());
      res.json(passportData);
    } catch (error: any) {
      console.error("Gemini Passport Generation Error:", error);
      res.status(500).json({
        error: error.message || "Failed to generate passport",
        details: "Ensure your GEMINI_API_KEY is configured correctly in Secrets.",
      });
    }
  });

  // Serve static assets in production, otherwise mount Vite in middleware mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
