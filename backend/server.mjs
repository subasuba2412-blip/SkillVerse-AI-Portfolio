
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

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

Known portfolio information:
- Suba is a third-year B.Sc Artificial Intelligence student.
- Skills: Python, HTML, CSS, JavaScript basics, Machine Learning basics,
  Deep Learning basics, MS Office and Canva.
- Projects: AIDEA (AI-powered Digital Evidence Analyzer),
  AI Interview Copilot, and SkillVerse AI.
- She is interested in AI and Full Stack Development opportunities.

Contact information:
- Email: subasuba2412@gmail.com
- Phone: +91 95857 54483
- GitHub: https://github.com/subasuba2412-blip
- LinkedIn: https://www.linkedin.com/in/suba-m-811793324

When visitors ask how to contact Suba, share the relevant contact details.
Share contact details only when relevant to their question.

For unknown details such as marks, exact address, or certificates,
politely say that the information is not available.
Never invent personal details.

Keep answers helpful, friendly and concise.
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
