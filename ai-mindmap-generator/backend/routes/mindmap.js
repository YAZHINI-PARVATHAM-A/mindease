import express from "express";
import { createMindMap } from "../services/mindmapService.js";

const router = express.Router();

router.post("/generate-mindmap", async (req, res) => {
  const { topic } = req.body;

  if (!topic) {
    return res.status(400).json({ error: "Topic is required" });
  }

  try {
    const result = await createMindMap(topic);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
