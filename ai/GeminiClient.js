import { GoogleGenAI } from "@google/genai";

export default class GeminiClient {
  constructor(apiKey) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async generate(prompt) {
    const response = await this.ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });
    return response.text || "No response generated.";
  }
}
