import { generateMindMapFree } from "./freeAI.js";
import { generateMindMapAzure } from "./azureAI.js";

export async function generateMindMapAI(topic) {
  const provider = process.env.AI_PROVIDER || "FREE";

  if (provider === "AZURE") {
    return generateMindMapAzure(topic);
  }

  return generateMindMapFree(topic);
}
