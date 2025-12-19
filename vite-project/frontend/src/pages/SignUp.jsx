import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/globals.css'
import { authService } from '../services/auth.service'
import { useSnackbar } from "notistack";

const Signup = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    username: '',
    password: ''
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  const { enqueueSnackbar } = useSnackbar();
  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')

    const { name, designation, username, password } = formData

    if (!name || !designation || !username || !password) {
      setError('All fields are required')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    //call backend api
    try {
      const payload = {
        email: username, // Mapping username to email as per backend schema
        password: password,
        name: name,
        designation: designation
      }

      const res = await authService.signUp(payload)

      if (res.success) {
        enqueueSnackbar("Registration Successful! Please login.", { variant: "success" });
        setTimeout(() => navigate("/login"), 1000);
      } else {
        enqueueSnackbar("Registration Failed. Try again.", { variant: "error" });
      }

    } catch (err) {
      enqueueSnackbar("An error occurred. Please try again.", { variant: "error" });
    }
  }

  return (
    <div className="login-container">
      <div className="login-orb-bg"></div>

      <div className="login-card">
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Create Account</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Register to access AssistHub
        </p>

        <form onSubmit={handleSignup}>
          <input
            className="input-base"
            placeholder="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            className="input-base"
            placeholder="Designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            style={{ marginTop: '16px' }}
          />

          <input
            className="input-base"
            placeholder="Email (Username)"
            name="username"
            type="email"
            value={formData.username}
            onChange={handleChange}
            style={{ marginTop: '16px' }}
          />

          <input
            className="input-base"
            placeholder="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            style={{ marginTop: '16px' }}
          />

          {error && (
            <p style={{ color: '#ef4444', marginTop: '12px', textAlign: 'center' }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '24px' }}
          >
            Sign Up
          </button>
        </form>

        <p style={{ marginTop: '20px', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <span
            style={{ color: '#41B3A2', cursor: 'pointer' }}
            onClick={() => navigate('/login')}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  )
}

export default Signup
