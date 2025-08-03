import React from 'react'
import './ServiceCard.css'

interface ServiceCardProps {
  icon: string;
  label: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, label }) => {
  return (
    <div className="service-card">
      <img src={icon} height="80" alt={label} />
      <span className="service-title">{label}</span>
    </div>
  )
}

export default ServiceCard