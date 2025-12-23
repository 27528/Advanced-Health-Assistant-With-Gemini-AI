export default class HealthModule {
  constructor(name, description, geminiClient) {
    this.name = name;
    this.description = description;
    this.gemini = geminiClient;
  }

  async process(question, context = "") {
    const prompt = `
You are a professional medical AI assistant.

Module: ${this.name}
Context: ${context || "No previous context"}

User input: ${question}

Give safe, clear, and educational medical guidance.
Do NOT replace a real doctor.
`;
    return await this.gemini.generate(prompt);
  }
}
