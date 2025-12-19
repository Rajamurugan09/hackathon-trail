import React, { useEffect, useState } from 'react'
import { emailService } from '../services/emailService'
import { useApp } from '../context/AppContext'
import '../styles/globals.css'

const ROWS_PER_PAGE = 10

const EmailHistory = () => {
  const { user } = useApp()

  const [emails, setEmails] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedEmail, setSelectedEmail] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const fetchEmails = async () => {
      if (!user?.name) return

      setLoading(true)
      try {
        const res = await emailService.getEmailLogs(user.name)
        if (res.logs) {
          const mappedEmails = res.logs.map((log) => ({
            id: log.log_id || Math.random(),
            subject: log.subject || 'No Subject',
            body: log.body || '',
            sender: 'Assistant',
            date: new Date(log.timestamp).toLocaleDateString(),
            status: 'Sent',
          }))
          setEmails(mappedEmails)
          setCurrentPage(1) // reset page on reload
        }
      } catch (err) {
        console.error('Failed to load email history', err)
      } finally {
        setLoading(false)
      }
    }

    fetchEmails()
  }, [user])

  /* Pagination Logic */
  const totalPages = Math.ceil(emails.length / ROWS_PER_PAGE)
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE
  const endIndex = startIndex + ROWS_PER_PAGE
  const paginatedEmails = emails.slice(startIndex, endIndex)

  const handleCloseModal = () => setSelectedEmail(null)

  return (
    <div
      className="page-content"
      style={{ padding: '32px', background: '#f8fafc', minHeight: '100%' }}
    >
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 600, color: '#1f2937' }}>
          Email History
        </h1>
        <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
          All Emails sent via AssistHub
        </p>
      </div>

      {/* Email List */}
      <div
        style={{
          background: 'white',
          borderRadius: '12px',
          border: '1px solid #e5e7eb',
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '3fr 2fr 1fr 1fr',
            padding: '12px 24px',
            borderBottom: '1px solid #f3f4f6',
            color: '#6b7280',
            fontSize: '0.85rem',
            fontWeight: 500,
          }}
        >
          <div>Subject</div>
          <div>Sender</div>
          <div>Date</div>
          <div>Status</div>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ padding: '24px', textAlign: 'center' }}>
            Loading emails...
          </div>
        )}

        {/* Empty */}
        {!loading && emails.length === 0 && (
          <div style={{ padding: '24px', textAlign: 'center' }}>
            No email history found.
          </div>
        )}

        {/* Rows */}
        {!loading &&
          paginatedEmails.map((email) => (
            <div
              key={email.id}
              onClick={() => setSelectedEmail(email)}
              style={{
                display: 'grid',
                gridTemplateColumns: '3fr 2fr 1fr 1fr',
                padding: '12px 24px',
                borderBottom: '1px solid #f9fafb',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = '#f3f4f6')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = 'transparent')
              }
            >
              <div style={{ fontWeight: 500, color: '#2563eb' }}>
                {email.subject}
              </div>
              <div>{email.sender}</div>
              <div>{email.date}</div>
              <div style={{ color: '#10b981', fontWeight: 500 }}>
                {email.status}
              </div>
            </div>
          ))}
      </div>

      {/* Pagination */}
      {!loading && emails.length > 0 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '16px',
          }}
        >
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: '1px solid #e5e7eb',
              background: currentPage === 1 ? '#e5e7eb' : 'white',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
            }}
          >
            Previous
          </button>

          <span style={{ fontSize: '0.9rem', color: '#374151' }}>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: '1px solid #e5e7eb',
              background: currentPage === totalPages ? '#e5e7eb' : 'white',
              cursor:
                currentPage === totalPages ? 'not-allowed' : 'pointer',
            }}
          >
            Next
          </button>
        </div>
      )}

      {/* Email Modal */}
      {selectedEmail && (
        <div
          onClick={handleCloseModal}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              padding: '32px',
              borderRadius: '16px',
              width: '600px',
              maxWidth: '90%',
              maxHeight: '80vh',
              // whiteSpace: 'pre-wrap',
              overflowY: 'auto',
            }}
          >
            <h2>{selectedEmail.subject}</h2>
            <p><b>Date:</b> {selectedEmail.date}</p>
            <p><b>From:</b> {selectedEmail.sender}</p>

            <div
              style={{
                background: '#f9fafb',
                padding: '16px',
                borderRadius: '8px',
                whiteSpace: 'pre-wrap',
                marginTop: '16px',
              }}
              dangerouslySetInnerHTML={{ __html: selectedEmail.body }}
            />

            <div style={{ textAlign: 'right', marginTop: '16px' }}>
              <button
                onClick={handleCloseModal}
                style={{
                  padding: '8px 16px',
                  background: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EmailHistory
