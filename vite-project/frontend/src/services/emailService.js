import { apiClient } from './apiClient'

export const emailService = {
  sendEmail: async (to, subject, body) => {
    return apiClient.post('/email/send', { to, subject, body })
  },

  getEmailTemplates: async () => {
    return apiClient.get('/email/templates')
  },
  getEmailLogs: async (userName, limit = 100) => {
    return apiClient.post('/logs/email', { user_name: userName, limit })
  },
}
