import HealthModule from "./HealthModule.js";

export default class SymptomsModule extends HealthModule {
  constructor(gemini) {
    super("Symptoms", "Analyze patient symptoms", gemini);
  }
}
