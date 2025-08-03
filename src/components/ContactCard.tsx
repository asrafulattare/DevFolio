import React from 'react'
import './ContactCard.css'

interface ContactCardProps {
  icon: string;
  title: string;
  description: string;
  action: string;
}

const ContactCard: React.FC<ContactCardProps> = ({
  icon,
  title,
  description,
  action,
}) => {
  return (
    <a href={action} target="_blank" rel="noopener noreferrer" className="contact-card">
      <i className={`${icon} c-icon`}></i>
      <span className="c-title">{title}</span>
      <span className="c-description">{description}</span>
    </a>
  )
}

export default ContactCard