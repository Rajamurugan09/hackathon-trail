import React from 'react'
import '../../styles/globals.css'

const Button = ({ children, onClick, variant = 'primary', disabled = false, className = '', type = 'button', ...props }) => {
  const baseClass = `btn btn-${variant}`
  return (
    <button
      type={type}
      className={`${baseClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
