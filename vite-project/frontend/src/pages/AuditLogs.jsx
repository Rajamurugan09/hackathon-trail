import React, { useState } from 'react'
import '../styles/globals.css'

const AuditLogs = () => {
  const [selectedFilter, setSelectedFilter] = useState('all')

  const sampleLogs = [
    { id: 1, action: 'Login', timestamp: '2025-12-11 10:30 AM', user: 'John Doe' },
    { id: 2, action: 'Viewed HR Policy', timestamp: '2025-12-11 10:35 AM', user: 'John Doe' },
    { id: 3, action: 'Submitted Expense Report', timestamp: '2025-12-11 11:00 AM', user: 'Jane Smith' },
    { id: 4, action: 'Viewed Manager Queries', timestamp: '2025-12-11 11:15 AM', user: 'Bob Wilson' },
    { id: 5, action: 'Downloaded Policy Document', timestamp: '2025-12-11 11:30 AM', user: 'Alice Johnson' },
  ]

  // Filter logs based on selected filter
  const getFilteredLogs = () => {
    if (selectedFilter === 'all') return sampleLogs
    if (selectedFilter === 'login') return sampleLogs.filter(log => log.action === 'Login')
    if (selectedFilter === 'viewed') return sampleLogs.filter(log => log.action.includes('Viewed'))
    if (selectedFilter === 'submitted') return sampleLogs.filter(log => log.action.includes('Submitted'))
    if (selectedFilter === 'downloaded') return sampleLogs.filter(log => log.action.includes('Downloaded'))
    return sampleLogs
  }

  const filteredLogs = getFilteredLogs()

  return (
    <div className="audit-logs-container">
      <h2>Audit Logs</h2>
      <p className="page-description">View all user activities and system events.</p>

      {/* Filter Options */}
      <div className="audit-filters">
        <button
          className={`audit-filter-btn ${selectedFilter === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('all')}
        >
          All Activities
        </button>
        <button
          className={`audit-filter-btn ${selectedFilter === 'login' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('login')}
        >
          🔐 Login
        </button>
        <button
          className={`audit-filter-btn ${selectedFilter === 'viewed' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('viewed')}
        >
          👁️ Viewed
        </button>
        <button
          className={`audit-filter-btn ${selectedFilter === 'submitted' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('submitted')}
        >
          📤 Submitted
        </button>
        <button
          className={`audit-filter-btn ${selectedFilter === 'downloaded' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('downloaded')}
        >
          📥 Downloaded
        </button>
      </div>

      <table className="audit-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Action</th>
            <th>User</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {filteredLogs.map((log) => (
            <tr key={log.id}>
              <td>#{log.id}</td>
              <td>{log.action}</td>
              <td>{log.user}</td>
              <td>{log.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AuditLogs
