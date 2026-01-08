const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiProvider {
  constructor(apiKey) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async generateMindMap(topic, depth = 3) {
    const prompt = `Generate a mind map for the topic: "${topic}"
    
Return ONLY a valid JSON object in this exact format:
{
  "topic": "${topic}",
  "subtopics": [
    {
      "name": "Subtopic Name",
      "points": ["Point 1", "Point 2", "Point 3"]
    }
  ]
}

Generate ${depth} main subtopics, each with 3-5 key points.
Respond with ONLY the JSON, no markdown, no explanations.`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean and parse JSON
      const jsonStr = text.replace(/```json|```/g, '').trim();
      return JSON.parse(jsonStr);
    } catch (error) {
      throw new Error('Failed to generate mind map: ' + error.message);
    }
  }

  async expandSubtopic(subtopic, context) {
    const prompt = `Expand on this subtopic: "${subtopic}"
Context: ${context}

Return ONLY a JSON array of 3-5 detailed points:
["Point 1", "Point 2", "Point 3"]`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonStr = text.replace(/```json|```/g, '').trim();
      return JSON.parse(jsonStr);
    } catch (error) {
      throw new Error('Failed to expand subtopic: ' + error.message);
    }
  }
}

module.exports = GeminiProvider;