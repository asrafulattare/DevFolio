import React from 'react'
import './AppButton.css'

interface AppButtonProps {
  label: string;
  href: string;
  width?: string;
  height?: string;
}

const AppButton: React.FC<AppButtonProps> = ({ label, href, width, height }) => {
  return (
    <a
      className="app-button"
      target="_blank"
      rel="noopener noreferrer"
      style={{ width, height }}
      href={href}
    >
      <span className="label">{label}</span>
    </a>
  )
}

export default AppButton