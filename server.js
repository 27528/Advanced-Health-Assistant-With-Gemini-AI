import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import GeminiClient from "./ai/GeminiClient.js";
import SymptomsModule from "./modules/SymptomsModule.js";
import PreventionModule from "./modules/PreventionModule.js";
import NutritionModule from "./modules/NutritionModule.js";
import RecommendationModule from "./modules/RecommendationModule.js";
import healthRoutes from "./routes/healthRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(__dirname, "public")));

const gemini = new GeminiClient(process.env.GEMINI_API_KEY);

const modules = {
  symptoms: new SymptomsModule(gemini),
  prevention: new PreventionModule(gemini),
  nutrition: new NutritionModule(gemini),
  recommendations: new RecommendationModule(gemini)
};

app.use("/api", healthRoutes(modules));

app.listen(3000, () =>
  console.log("🚀 Advanced Health Assistant running on http://localhost:3000")
);
