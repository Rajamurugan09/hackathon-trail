import React, { useState, useEffect } from 'react'
import { useChatbot } from '../hooks/useChatbot'
import ChatWindow from '../components/Chatbot/ChatWindow'
import { useApp } from '../context/AppContext'
import '../styles/globals.css'

const Home = () => {
  const { messages, loading, sendMessage } = useChatbot()
  const { user } = useApp()
  const [hasInteraction, setHasInteraction] = useState(false)
  const [heroInput, setHeroInput] = useState('')

  // Check if messages have grown beyond the initial Welcome message
  useEffect(() => {
    // Assuming initial state has 1 message (Welcome). If user sends one, length becomes 2.
    if (messages.length > 1) {
      setHasInteraction(true)
    }
  }, [messages])

  const handleHeroSubmit = (e) => {
    e.preventDefault()
    if (heroInput.trim()) {
      sendMessage(heroInput)
      setHeroInput('')
      setHasInteraction(true)
    }
  }

  // Hero View
  if (!hasInteraction) {
    return (
      <div className="page-content" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', width: '140px', height: '140px' }}>
          <div className="orb"></div>
        </div>

        <div style={{ textAlign: 'center', zIndex: 1, marginTop: '150px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)' }}>
            Good Morning, {user?.name || 'User'}
          </h1>
          <h2 className="text-gradient" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '40px' }}>
            How can I Assist you today?
          </h2>

          <form onSubmit={handleHeroSubmit} style={{
            position: 'relative',
            width: '700px',
            maxWidth: '90vw',
            margin: '15% auto 0 auto',
            background: 'var(--bg-card)',
            borderRadius: '24px',
            boxShadow: 'var(--shadow-lg)',
            padding: '20px',
            minHeight: '160px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid var(--border-subtle)'
          }}>
            {/* Input Field */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <input
                type="text"
                style={{
                  width: '100%',
                  border: 'none',
                  outline: 'none',
                  fontSize: '1.1rem',
                  color: 'var(--text-primary)',
                  background: 'transparent'
                }}
                placeholder="Initiate a query or send a command to the AI..."
                value={heroInput}
                onChange={(e) => setHeroInput(e.target.value)}
                autoFocus
              />
            </div>
          </form>
        </div>
      </div>
    )
  }

  // Chat View
  return (
    <div className="page-content" style={{ padding: 0 }}>
      {/* Header for Chat View */}
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(206, 230, 227, 0.44)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
        </h2>
        <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>
          {user?.name || 'User'}
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        <ChatWindow messages={messages} loading={loading} onSendMessage={sendMessage} />
      </div>
    </div>
  )
}

export default Home
