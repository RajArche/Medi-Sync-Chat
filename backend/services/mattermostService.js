const axios = require('axios');

const MM_URL = process.env.MATTERMOST_URL;
const MM_TOKEN = process.env.MATTERMOST_TOKEN;

// Axios instance for Mattermost API
const mmClient = axios.create({
    baseURL: `${MM_URL}/api/v4`,
    headers: {
        Authorization: `Bearer ${MM_TOKEN}`,
        'Content-Type': 'application/json',
    },
});

// In-memory mock store for POC testing without real Mattermost
const mockStore = {
    channels: [
        { id: 'c1', display_name: 'General', type: 'O' },
        { id: 'c2', display_name: 'Care Team A', type: 'P' },
        { id: 'c3', display_name: 'Dr. Smith', type: 'D' }
    ],
    posts: {
        'c1': [],
        'c2': [],
        'c3': [
            { id: 'p1', message: 'Hello, how are you feeling today?', user_id: 'doctor', create_at: Date.now() - 100000 },
            { id: 'p2', message: 'I have a mild headache.', user_id: 'patient', create_at: Date.now() - 50000 },
        ]
    }
};

const MattermostService = {
    createUser: async (email, username, password) => {
        try {
            const response = await mmClient.post('/users', { email, username, password, first_name: username });
            return response.data;
        } catch (error) {
            console.log('Mock: User created');
            return { id: 'mock-user-id', email, username };
        }
    },

    createDirectChannel: async (userId1, userId2) => {
        try {
            const response = await mmClient.post('/channels/direct', [userId1, userId2]);
            return response.data;
        } catch (error) {
            return { id: 'c3', display_name: 'Dr. Smith', type: 'D' };
        }
    },

    postMessage: async (channelId, message) => {
        try {
            const response = await mmClient.post('/posts', { channel_id: channelId, message });
            return response.data;
        } catch (error) {
            // Add to mock store
            const newPost = {
                id: `mock-p-${Date.now()}`,
                message,
                user_id: 'me',
                create_at: Date.now(),
                channel_id: channelId
            };
            if (!mockStore.posts[channelId]) mockStore.posts[channelId] = [];
            mockStore.posts[channelId].push(newPost);
            return newPost;
        }
    },

    getUserByEmail: async (email) => {
        // ... existing implementation
        return null;
    },

    getChannels: async (teamId = 'ad-1') => {
        try {
            const response = await mmClient.get(`/teams/${teamId}/channels`);
            return response.data;
        } catch (error) {
            return mockStore.channels;
        }
    },

    getChannelPosts: async (channelId) => {
        try {
            if (channelId.startsWith('c')) throw new Error("Mock ID used");
            const response = await mmClient.get(`/channels/${channelId}/posts`);
            const { order, posts } = response.data;
            return order.map(id => posts[id]).reverse();
        } catch (error) {
            const posts = mockStore.posts[channelId] || [];
            return posts; // Already in order for our mock
        }
    }
};

module.exports = MattermostService;
