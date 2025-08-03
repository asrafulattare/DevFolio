import React from 'react'
import { About, Basic } from '../types/Data'
import AppButton from '../components/AppButton'
import './AboutMeSection.css'

interface AboutMeSectionProps {
  about: About;
  basic: Basic;
}

const AboutMeSection: React.FC<AboutMeSectionProps> = ({ about, basic }) => {
  return (
    <section className="about-me-section">
      <span className="title" id="about">
        About Me
      </span>
      <span className="subtitle">Get to know me :)</span>
      <div className="about-section-body">
        <div className="profile-picture"></div>
        <div className="about-details">
          <span className="intro-label" style={{ color: '#C0392B' }}>
            Who am I?
          </span>
          <span className="intro-heading">{about.heading}</span>
          <span className="intro-details" style={{ color: '#d3d3d3' }}>
            {about.description}
          </span>
          <div className="divider"></div>
          <span className="tech-label" style={{ color: '#C0392B' }}>
            Technologies I have worked with:
          </span>
          <div className="tech-stack">
            {about.tech.map((tech, index) => (
              <span key={index}>
                <i className="fa-solid fa-play play-icon"></i>
                <span className="tech-item">{tech}</span>
              </span>
            ))}
          </div>
          <div className="divider"></div>
          <div className="personal-row">
            <div>
              <span className="personal-label">Name: </span>
              <span className="personal-value">
                {basic.firstName} {basic.lastName}
              </span>
            </div>
            <div>
              <span className="personal-label">Email: </span>
              <span className="personal-value">{basic.email}</span>
            </div>
          </div>
          <div style={{ height: '15px' }}></div>
          <div className="personal-row">
            <div>
              <span className="personal-label">Age: </span>
              <span className="personal-value">{basic.age.toString()}</span>
            </div>
            <div>
              <span className="personal-label">From: </span>
              <span className="personal-value">{basic.address}</span>
            </div>
          </div>
          <div style={{ height: '25px' }}></div>
          <div className="work-row">
            <AppButton label="RESUME" href={basic.resume} />
            <div className="divider" style={{ width: '80px' }}></div>
            {about.works.map((work, index) => (
              <a
                key={index}
                className="work-item"
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={work.image} height={work.height} alt="work" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMeSection