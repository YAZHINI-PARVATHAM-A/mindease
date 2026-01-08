const config = require('../../config/ai-config');

class AIService {
  constructor() {
    this.provider = this.initializeProvider();
  }

  initializeProvider() {
    const providerName = config.AI_PROVIDER;
    
    if (providerName === 'gemini') {
      const GeminiProvider = require('./geminiProvider');
      return new GeminiProvider(config.GEMINI_API_KEY);
    }
    // Add Azure provider later
    
    throw new Error('Invalid AI provider specified');
  }

  async generateMindMap(topic, depth = 3) {
    return await this.provider.generateMindMap(topic, depth);
  }

  async expandSubtopic(subtopic, context) {
    return await this.provider.expandSubtopic(subtopic, context);
  }
}

module.exports = new AIService();