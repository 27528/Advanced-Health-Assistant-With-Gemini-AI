import HealthModule from "./HealthModule.js";

export default class NutritionModule extends HealthModule {
  constructor(gemini) {
    super("Nutrition", "Nutrition and diet guidance", gemini);
  }
}
