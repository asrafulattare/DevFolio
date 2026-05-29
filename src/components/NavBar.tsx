import React from 'react'
import AppButton from './AppButton'
import './NavBar.css'

interface NavBarProps {
  onOpenAdmin?: () => void
}

const NavBar: React.FC<NavBarProps> = ({ onOpenAdmin }) => {
  return (
    <section className="navbar">
      <div>
        <span>&lt; </span>
        <span className="brand">Hamza</span>
        <span> /&gt;</span>
      </div>
      <div className="labels">
        <a className="navbar-label" href="#">
          HOME
        </a>
        <a href="#about" className="navbar-label">
          ABOUT
        </a>
        <a href="#services" className="navbar-label">
          SERVICES
        </a>
        <a href="#projects" className="navbar-label">
          PROJECTS
        </a>
        <a href="#contact" className="navbar-label">
          CONTACT
        </a>
        <AppButton
          label="RESUME"
          href="https://drive.google.com/drive/u/0/folders/1E6NxJlmnW2lTYTszcbODdpXiPFYe_kBM"
        />
        {onOpenAdmin && (
          <button onClick={onOpenAdmin} className="admin-btn" title="Admin Panel">
            ⚙️ Admin
          </button>
        )}
      </div>
    </section>
  )
}

export default NavBar