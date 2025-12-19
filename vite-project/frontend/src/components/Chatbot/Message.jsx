import React from 'react'
import { formatDate } from '../../utils/helpers'
import '../../styles/chatbot.css'

const Message = ({ message }) => {
  const { text, sender, timestamp, citations } = message

  return (
    <div className={`message message-${sender}`}>
      <div className="message-content">
        <p style={{ whiteSpace: 'pre-wrap' }}>{text}</p>

        {citations && citations.length > 0 && (
          <div className="message-citations" style={{ marginTop: '12px', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '8px' }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px', opacity: 0.9 }}>Sources:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {citations.map((link, idx) => {
                // Extract filename from URI/URL
                const filename = link.split('/').pop().split('?')[0] || "Document";
                return (
                  <a
                    key={idx}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="citation-chip"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      background: 'rgba(255,255,255,0.15)',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      color: 'inherit',
                      textDecoration: 'none',
                      border: '1px solid rgba(255,255,255,0.2)',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                  >
                    📄 {decodeURIComponent(filename)}
                  </a>
                )
              })}
            </div>
          </div>
        )}

        <span className="message-time">{formatDate(timestamp)}</span>
      </div>
    </div>
  )
}

export default Message
