import React from 'react'
import './Footer.css'

const Footer: React.FC = () => {
  return (
    <footer className="foot">
      <span>Developed in 💙 with</span>
      <a
        href="https://react.dev"
        className="tech-name"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: '#1977d1' }}
      >
        React
      </a>
    </footer>
  )
}

export default Footer