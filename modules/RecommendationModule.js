import HealthModule from "./HealthModule.js";

export default class RecommendationModule extends HealthModule {
  constructor(gemini) {
    super("Recommendations", "Medical recommendations", gemini);
  }
}
