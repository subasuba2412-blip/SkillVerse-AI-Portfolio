import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

import {
  projects,
  certificates,
  portfolioInfo,
} from "../frontend/src/data/portfolioData.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY missing. Check your .env file.");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const portfolioKnowledge = JSON.stringify({
  profile: portfolioInfo,
  projects,
  certificates,
}, null, 2);

app.get("/", (req, res) => {
  res.send("SkillVerse AI Backend is running!");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a valid message.",
      });
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              ["user", "model"].includes(item.role) &&
              typeof item.text === "string"
          )
          .slice(-10)
          .map((item) => ({
            role: item.role,
            parts: [{ text: item.text }],
          }))
      : [];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        ...safeHistory,
        { role: "user", parts: [{ text: message }] },
      ],
      config: {
        systemInstruction: `
You are the friendly AI portfolio assistant for Suba's personal portfolio, SkillVerse AI.

Answer naturally in simple English or Tanglish based on the visitor's language.

The following JSON contains the latest portfolio information.
Use it as your primary source of truth:

${portfolioKnowledge}

Instructions:
- Answer questions about Suba's projects using the project information above.
- Explain project titles, descriptions, technologies, features and live links when relevant.
- Answer certificate questions using the certificates list above.
- Explain certificate names, providers and available preview or verification links.
- Answer questions about education, skills and contact details using profile information.
- Never claim an incomplete project is completed.
- Never invent certificates, skills, project features, marks or personal details.
- If information is unavailable, politely say it is not available.
- Share contact details only when relevant to the visitor's question.
- Keep answers helpful, friendly and concise.
- Use simple English or Tanglish according to the visitor's language.
        `,
      },
    });

    res.json({
      reply: response.text || "Sorry, I couldn't generate a response.",
    });

  } catch (error) {
    console.error("Gemini API Error:", error.message);

    res.status(500).json({
      error: "Sorry, the AI assistant is temporarily unavailable.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SkillVerse AI Backend running at http://localhost:${PORT}`);
});
