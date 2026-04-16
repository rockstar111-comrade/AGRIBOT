import { askFarmerAI } from "./ai";

export async function translate(text: string, target: string) {
  return askFarmerAI(`Translate this to ${target}: ${text}`);
}
