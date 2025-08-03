import React from 'react'
import { Contact } from '../types/Data'
import ContactCard from '../components/ContactCard'
import './ContactSection.css'

interface ContactSectionProps {
  contacts: Contact[];
}

const ContactSection: React.FC<ContactSectionProps> = ({ contacts }) => {
  return (
    <section className="contact-section">
      <span className="title">Get in Touch</span>
      <span className="subtitle">Let's build something together :)</span>
      <div className="contact-body" id="contact">
        {contacts.map((contact, index) => (
          <ContactCard
            key={index}
            icon={contact.icon}
            title={contact.title}
            description={contact.description}
            action={contact.action}
          />
        ))}
      </div>
    </section>
  )
}

export default ContactSection