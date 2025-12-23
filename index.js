import express from "express";
import dotenv from "dotenv";
import fetch from "node-fetch";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// --- Classe base ---
class HealthModule {
  constructor(name, description) {
    this.name = name;
    this.description = description;
  }

  async ask(question, sessionContext = []) {
    const contextText = sessionContext.map((q, i) => `Q${i+1}: ${q.question}\nA${i+1}: ${q.answer}`).join("\n");
    const prompt = `
You are a professional health assistant AI.
Module: ${this.name}
Previous conversation context:
${contextText || "No previous context."}
Answer clearly, safely, and suggest actions if necessary.

User question: ${question}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    return response.text || "No answer from Gemini.";
  }
}

// --- Módulos específicos ---
class SymptomsModule extends HealthModule {
  constructor() { super("Symptoms", "Enter your symptoms to get analysis and guidance."); }
}
class PreventionModule extends HealthModule {
  constructor() { super("Prevention", "Get prevention advice based on your symptoms."); }
}
class NutritionModule extends HealthModule {
  constructor() { super("Nutrition", "Advice on healthy eating and supplements."); }
}
class EmergencyModule extends HealthModule {
  constructor() { super("Emergency", "Provide immediate guidance if critical symptoms detected."); }
}

const modules = {
  symptoms: new SymptomsModule(),
  prevention: new PreventionModule(),
  nutrition: new NutritionModule(),
  emergency: new EmergencyModule()
};

// --- Sessões ---
const sessions = {}; // { sessionId: [{question, answer, module}] }

// --- Rota principal ---
app.post("/ask", async (req, res) => {
  try {
    const { module, question, sessionId, location } = req.body;
    if (!module || !question) return res.status(400).json({ error: "Module and question required." });
    const selectedModule = modules[module];
    if (!selectedModule) return res.status(400).json({ error: "Invalid module." });

    if (!sessions[sessionId]) sessions[sessionId] = [];

    const answer = await selectedModule.ask(question, sessions[sessionId]);
    sessions[sessionId].push({ question, answer, module });

    // Detecta sintomas graves
    let emergencyMessage = "";
    const emergencyKeywords = ["severe", "chest pain", "difficulty breathing", "intense pain"];
    if (emergencyKeywords.some(k => answer.toLowerCase().includes(k))) {
      emergencyMessage = `⚠️ Emergency detected! Seek immediate medical attention.`;
    }

    // Sugere hospitais próximos usando Google Maps Places API
    let hospitalList = [];
    if (location) {
      const mapsRes = await fetch(`https://maps.googleapis.com/maps/api/place/textsearch/json?query=hospital+in+${encodeURIComponent(location)}&key=${process.env.GOOGLE_MAPS_API_KEY}`);
      const mapsData = await mapsRes.json();
      hospitalList = mapsData.results.slice(0, 5).map(h => `${h.name} - ${h.formatted_address}`);
    }

    res.json({ answer, emergency: emergencyMessage, hospitals: hospitalList });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, "0.0.0.0", () => {
  console.log("🚀 Advanced Health Assistant running on http://localhost:3000");
});
