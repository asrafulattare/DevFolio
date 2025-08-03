import React from 'react'
import { Basic, Social } from '../types/Data'
import './BasicInfoSection.css'

interface BasicInfoSectionProps {
  basic: Basic;
  socials: Social[];
}

const BasicInfoSection: React.FC<BasicInfoSectionProps> = ({ basic, socials }) => {
  return (
    <section className="info-section">
      <div className="info">
        <div className="welcome">
          <span className="welcome-text">WELCOME TO MY PORTFOLIO</span>
          <img className="wave" src="/images/hi.gif" height="35" alt="wave" />
        </div>
        <h1 className="first-name">{basic.firstName}</h1>
        <h1 className="last-name">{basic.lastName}</h1>
        <span className="subtitle">
          <i className="fa-solid fa-play play-icon"></i>
          <span className="dynamic-subtitles">Flutter Enthusiast</span>
        </span>
        <div className="socials">
          {socials.map((social, index) => (
            <a
              key={index}
              className="social-icon"
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
      </div>
      <div className="main-image"></div>
    </section>
  )
}

export default BasicInfoSection