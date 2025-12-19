import { apiClient } from './apiClient'

export const chatService = {
    // Conversing with the bot
    async converse(payload) {
        // payload: { user_query, session_id, user_name, user_email, ... }
        return await apiClient.post('/converse', payload)
    },

    // Create explicit new session
    async createSession(userName, title) {
        return await apiClient.post('/sessions', { user_name: userName, title })
    },

    // List user sessions
    async getSessions(userName) {
        return await apiClient.post('/sessions/list', { user_name: userName })
    },

    // Get history for a specific session
    async getSessionHistory(sessionId, userName) {
        return await apiClient.post('/session-history', { session_id: sessionId, user_name: userName })
    },

    // List all files from Knowledge Bases
    async getFiles() {
        return await apiClient.get('/files')
    },

    // Delete a session
    async deleteSession(sessionId, userName) {
        return await apiClient.delete(`/sessions/${sessionId}`, { params: { user_name: userName } })
    }
}
