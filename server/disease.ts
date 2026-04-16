import { askFarmerAI } from "./ai";

export async function analyzeDisease(symptoms: string) {
  return askFarmerAI(`
Symptoms:
${symptoms}

Give:
1. Disease name
2. Cause
3. Treatment
4. Prevention
`);
}
