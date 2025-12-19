import { apiClient } from './apiClient'

export const chatbotService = {
  sendMessage: async (message) => {
    // Placeholder: send message to chatbot
    return apiClient.post('/chatbot/message', { message })
  },

  getContext: async (context) => {
    // Placeholder: get context-specific data
    return apiClient.get(`/chatbot/context/${context}`)
  },

  getHistory: async () => {
    // Placeholder: get chat history
    return apiClient.get('/chatbot/history')
  },
}
