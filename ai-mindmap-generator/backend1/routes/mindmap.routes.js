const express = require('express');
const router = express.Router();
const mindmapController = require('../controllers/mindmapController');

router.post('/generate', mindmapController.generateMindMap);
router.post('/save', mindmapController.saveMindMap);
router.get('/user/:userId', mindmapController.getMindMaps);
router.post('/expand', mindmapController.expandSubtopic);

module.exports = router;