const aiService = require('../services/ai/aiService');
const { MindMap } = require('../models');
const { successResponse, errorResponse } = require('../utils/responseFormatter');

exports.generateMindMap = async (req, res) => {
  try {
    const { topic, depth = 3 } = req.body;
    
    if (!topic || topic.trim().length === 0) {
      return errorResponse(res, 'Topic is required', 400);
    }

    const mindMapData = await aiService.generateMindMap(topic, depth);
    
    return successResponse(res, mindMapData, 'Mind map generated successfully', 201);
  } catch (error) {
    console.error('Generate mindmap error:', error);
    return errorResponse(res, error.message, 500);
  }
};

exports.saveMindMap = async (req, res) => {
  try {
    const { title, data, userId } = req.body;
    
    const mindMap = await MindMap.create({
      title,
      data,
      userId
    });
    
    return successResponse(res, mindMap, 'Mind map saved successfully', 201);
  } catch (error) {
    console.error('Save mindmap error:', error);
    return errorResponse(res, error.message, 500);
  }
};

exports.getMindMaps = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const mindMaps = await MindMap.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });
    
    return successResponse(res, mindMaps);
  } catch (error) {
    console.error('Get mindmaps error:', error);
    return errorResponse(res, error.message, 500);
  }
};

exports.expandSubtopic = async (req, res) => {
  try {
    const { subtopic, context } = req.body;
    
    const expandedPoints = await aiService.expandSubtopic(subtopic, context);
    
    return successResponse(res, { points: expandedPoints });
  } catch (error) {
    console.error('Expand subtopic error:', error);
    return errorResponse(res, error.message, 500);
  }
};