import { useState, useCallback, useEffect } from 'react'
import { chatService } from '../services/chat.service'
import { useApp } from '../context/AppContext'

export const useChatbot = () => {
  const { user, currentSessionId, setCurrentSessionId } = useApp()
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hello, I am AssistHub! Your smart assistant. How may I help you?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [loading, setLoading] = useState(false)

  // Fetch history when session changes
  useEffect(() => {
    const fetchHistory = async () => {
      if (!currentSessionId || !user?.name) {
        // Reset to default if no session
        setMessages([
          {
            id: 1,
            text: 'Hello, I am AssistHub! Your smart assistant. How may I help you?',
            sender: 'bot',
            timestamp: new Date(),
          },
        ])
        return
      }

      setLoading(true)
      try {
        const res = await chatService.getSessionHistory(currentSessionId, user.name)
        if (res.history) {
          // history: [{role: 'user', content: '...'}, {role: 'assistant', ...}]
          const formattedMessages = res.history.map((msg, index) => ({
            id: index + 2, // Start after 1
            text: msg.content,
            sender: msg.role === 'user' ? 'user' : 'bot',
            timestamp: new Date(), // We assume current time for now or parse backend timestamp if available
            citations: msg.citation_links
          }))
          setMessages(formattedMessages)
        }
      } catch (err) {
        console.error("Failed to load history", err)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [currentSessionId, user])

  const sendMessage = useCallback(async (text) => {
    if (!text.trim()) return

    // Add user message
    const userMessage = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    try {
      const payload = {
        user_query: text,
        session_id: currentSessionId, // Can be null for new chat
        user_name: user?.name || "User",
        user_email: user?.email || "user@example.com",
        designation: user?.designation || "Staff",
        category_id: "hr_related" // Default context
      }

      const res = await chatService.converse(payload)

      // If we just started a new session, update context
      if (!currentSessionId && res.session_id) {
        setCurrentSessionId(res.session_id)
      }

      const botMessage = {
        id: Date.now() + 1,
        text: res.answer,
        sender: 'bot',
        timestamp: new Date(),
        citations: res.citation_link
      }
      setMessages((prev) => [...prev, botMessage])

    } catch (error) {
      console.error(error)
      const errorMessage = {
        id: Date.now() + 2,
        text: 'Sorry, I encountered an error receiving the response.',
        sender: 'bot',
        timestamp: new Date(),
        isError: true
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }, [currentSessionId, user, setCurrentSessionId])

  return { messages, loading, sendMessage }
}
