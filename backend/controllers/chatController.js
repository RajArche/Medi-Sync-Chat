const mattermostService = require('../services/mattermostService');

const chatController = {
    createDirectChannel: async (req, res) => {
        try {
            const { doctorId, patientId } = req.body;
            // In a real app, you'd map internal IDs to Mattermost User IDs first.
            // For POC, we assume MM IDs are passed or looked up.

            if (!doctorId || !patientId) {
                return res.status(400).json({ error: 'Doctor and Patient IDs are required' });
            }

            const channel = await mattermostService.createDirectChannel(doctorId, patientId);

            if (channel) {
                res.status(201).json({ success: true, channel });
            } else {
                res.status(500).json({ error: 'Failed to create channel' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    sendMessage: async (req, res) => {
        try {
            const { channelId, message } = req.body;
            const post = await mattermostService.postMessage(channelId, message);
            res.json(post);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    getChannels: async (req, res) => {
        try {
            const channels = await mattermostService.getChannels('ad-1');
            res.json(channels);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    getHistory: async (req, res) => {
        try {
            const { channelId } = req.params;
            const posts = await mattermostService.getChannelPosts(channelId);
            res.json(posts);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = chatController;
