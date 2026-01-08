import { generateMindMapAI } from "./ai/index.js";

export async function createMindMap(topic) {
  return await generateMindMapAI(topic);
}
