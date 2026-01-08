// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import mindMapRoutes from "./routes/mindmap.js";

// dotenv.config();
// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api", mindMapRoutes);

// app.listen(5000, () => {
//   console.log("Server running on http://localhost:5000");
// });
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createMindMap } from "./services/mindmapService.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ 
    message: "AI Mind Map Generator API", 
    status: "running",
    provider: process.env.AI_PROVIDER || "FREE"
  });
});

// Generate mind map endpoint
app.post("/api/mindmap/generate", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return res.status(400).json({ 
        error: "Invalid topic. Please provide a valid topic string." 
      });
    }

    console.log(`Generating mind map for topic: "${topic}"`);

    const mindMapData = await createMindMap(topic.trim());

    res.json(mindMapData);
  } catch (error) {
    console.error("Error generating mind map:", error);
    res.status(500).json({ 
      error: "Failed to generate mind map", 
      details: error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 AI Provider: ${process.env.AI_PROVIDER || "FREE"}`);
  console.log(`🔗 API Endpoint: http://localhost:${PORT}/api/mindmap/generate`);
});