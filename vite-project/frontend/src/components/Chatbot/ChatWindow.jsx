import React, { useState, useRef, useEffect } from 'react'
import Message from './Message'
import Input from '../Common/Input'
import Button from '../Common/Button'
import '../../styles/chatbot.css'

const ChatWindow = ({ messages, loading, onSendMessage }) => {
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue)
      setInputValue('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chatbot-window">
      <div className="chat-messages">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        {loading && <div className="message-loading">AssistHub is typing...</div>}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <Input
          type="text"
          placeholder="Type your question..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />
        <Button onClick={handleSend} disabled={loading || !inputValue.trim()}>
          Send
        </Button>
      </div>
    </div>
  )
}

export default ChatWindow
