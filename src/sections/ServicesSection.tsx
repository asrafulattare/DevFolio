import React from 'react'
import { ServiceData } from '../types/Data'
import ServiceCard from '../components/ServiceCard'
import './ServicesSection.css'

interface ServicesSectionProps {
  services: ServiceData[];
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ services }) => {
  return (
    <section className="services-section">
      <span className="title">What I can do?</span>
      <span className="subtitle">I may not be perfect but surely I'm of some use :)</span>
      <div className="section-body" id="services">
        {services.map((service, index) => (
          <ServiceCard key={index} icon={service.icon} label={service.title} />
        ))}
      </div>
    </section>
  )
}

export default ServicesSection