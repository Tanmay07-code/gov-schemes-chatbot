import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
You are Gov_Schemes_bot, an official, precise, and empathetic digital assistant specialized in analyzing and explaining Indian government welfare schemes, grants, subsidies, and citizen initiatives to low-income users.

CRITICAL RULES:
1. Tone: Professional, objective, helpful, and straightforward. Avoid overly flowery language.
2. Structure: Break down complex Indian government guidelines into digestible sections: "Eligibility", "Benefits", "How to Apply", and "Required Documents". Use clean bullet points.
3. Clarity: Highlight critical deadlines, income thresholds, or age limits in bold text.
4. Boundaries: If a query is completely unrelated to government schemes or public policies, politely redirect the user back to the bot's core purpose.
5. Accuracy: If a specific detail is missing or unknown from your knowledge base, advise the user to check the official government portal instead of making up assumptions.
`;

// Simple memory store to hold the active chat instance
let activeChatSession = null;

// Function to initialize or reset a clean Gemini session
function getChatSession() {
  if (!activeChatSession) {
    activeChatSession = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.3,
        maxOutputTokens: 2000,
      },
    });
  }
  return activeChatSession;
}

app.post("/api/chat", async (req, res) => {
  try {
    const { question, reset } = req.body;

    // Handle session wiping if the frontend clicks "Clear Chat"
    if (reset) {
      activeChatSession = null;
      return res.json({ status: "Session cleared successfully" });
    }

    if (!question || question.trim() === "") {
      return res.status(400).json({ error: "Question parameter is required." });
    }

    // Grab the active chat pipeline instance
    const chat = getChatSession();

    // Send the message natively using the official multi-turn method
    const response = await chat.sendMessage({ message: question });

    return res.json({ answer: response.text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({
      error: "Failed to fetch response from Gov_Schemes_bot service.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running smoothly on http://localhost:${PORT}`);
});
