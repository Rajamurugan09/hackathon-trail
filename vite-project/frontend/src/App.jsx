import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Login from './pages/Login'
import Signup from './pages/SignUp'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import AuditLogs from './pages/AuditLogs'
import Sources from './pages/Sources'
import History from './pages/History'
import EmailHistory from './pages/EmailHistory'
import './styles/globals.css'
import './styles/chatbot.css'
import { SnackbarProvider } from "notistack";

function App() {
  const { isAuthenticated } = useApp()

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/"
        element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}
      >
        <Route index element={<Home />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="sources" element={<Sources />} />
        <Route path="history" element={<History />} />
        <Route path="/email-history" element={<EmailHistory />} />
      </Route>
      <Route path="*" element={<Navigate to={isAuthenticated ? '/' : '/login'} />} />
    </Routes>
  )
}

export default App
