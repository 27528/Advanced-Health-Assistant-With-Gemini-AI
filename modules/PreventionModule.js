import HealthModule from "./HealthModule.js";

export default class PreventionModule extends HealthModule {
  constructor(gemini) {
    super("Prevention", "Disease prevention guidance", gemini);
  }
}
