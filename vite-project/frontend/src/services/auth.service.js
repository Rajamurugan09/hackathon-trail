const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
export const authService = {
  async signIn(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()
      // Backend returns { status: "success", user_info: {...} } or { status: "error", message: "..." }
      if (data.status === 'success') {
        return {
          success: true,
          user: data.user_info
        }
      }
      return {
        success: false,
        message: data.message || data.detail || 'Login failed'
      }
    } catch (error) {
      console.error('Sign in error:', error)
      return {
        success: false,
        message: 'Network error. Please try again.',
        user: null,
      }
    }
  },

  async signUp(userData) {
    try {
      // Backend expects: { email, password, name, designation }
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      })
      const data = await response.json()

      if (data.status === 'success') {
        return { success: true }
      }
      return {
        success: false,
        message: data.message || 'Registration failed'
      }
    } catch (error) {
      console.error('Sign up error:', error)
      return { success: false, message: 'Network error' }
    }
  }
}
