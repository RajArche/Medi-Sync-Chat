const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

router.post('/channel', chatController.createDirectChannel);
router.post('/message', chatController.sendMessage);
router.get('/channels', chatController.getChannels);
router.get('/channels/:channelId/posts', chatController.getHistory);

module.exports = router;
