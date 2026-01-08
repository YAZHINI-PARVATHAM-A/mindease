// Real AI-powered mind map generation
export async function generateMindMapFree(topic) {
  console.log(`\n🎯 Generating AI mind map for: "${topic}"`);
  
  const GROQ_API_KEY = process.env.GROQ_API_KEY;
  
  if (!GROQ_API_KEY) {
    console.error("❌ No GROQ_API_KEY found in .env file!");
    console.log("👉 Get a free key at: https://console.groq.com/keys");
    throw new Error("GROQ_API_KEY is required. Add it to your .env file.");
  }
  
  try {
    console.log("🔄 Calling Groq AI API...");
    
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: `You are an expert mind map generator. Create comprehensive, topic-specific mind maps with relevant subtopics and detailed points. 
Always respond with ONLY valid JSON in this exact format:
{
  "topic": "Topic Name",
  "subtopics": [
    {
      "name": "Subtopic Name",
      "points": ["Point 1", "Point 2", "Point 3", "Point 4"]
    }
  ]
}
Include 5-6 subtopics with 4-5 specific, informative points each. Make sure all content is directly relevant to the topic.`
          },
          {
            role: "user",
            content: `Create a detailed mind map for: "${topic}"`
          }
        ],
        temperature: 0.7,
        max_tokens: 2500,
        top_p: 1
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("❌ Groq API Error:", response.status, errorData);
      throw new Error(`Groq API error: ${response.status} - ${errorData}`);
    }

    const data = await response.json();
    console.log("✅ Received response from Groq AI");
    
    const content = data.choices[0]?.message?.content;
    
    if (!content) {
      throw new Error("No content in Groq response");
    }
    
    console.log("📝 Raw AI Response:", content.substring(0, 200) + "...");
    
    // Extract JSON from response (AI might include markdown code blocks)
    let jsonString = content;
    
    // Remove markdown code blocks if present
    if (content.includes('```json')) {
      jsonString = content.split('```json')[1].split('```')[0].trim();
    } else if (content.includes('```')) {
      jsonString = content.split('```')[1].split('```')[0].trim();
    }
    
    // Find JSON object
    const jsonMatch = jsonString.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Could not find valid JSON in AI response");
    }
    
    const parsedData = JSON.parse(jsonMatch[0]);
    
    // Validate structure
    if (!parsedData.topic || !parsedData.subtopics || !Array.isArray(parsedData.subtopics)) {
      throw new Error("Invalid mind map structure from AI");
    }
    
    console.log("✅ Successfully generated mind map with", parsedData.subtopics.length, "subtopics");
    
    return parsedData;
    
  } catch (error) {
    console.error("❌ Error in generateMindMapFree:", error.message);
    
    // If it's a JSON parsing error, show what we tried to parse
    if (error instanceof SyntaxError) {
      console.error("Failed to parse JSON. Check the AI response format.");
    }
    
    throw error;
  }
}