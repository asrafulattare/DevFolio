import React from 'react'
import './ProjectCard.css'

interface ProjectCardProps {
  title: string;
  description: string;
  icon: string;
  banner: string;
  url: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  icon,
  banner,
  url,
}) => {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="banner-card">
      <div
        className="banner-image"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: 'cover',
        }}
      ></div>
      <img src={icon} height="40" alt={title} />
      <span className="service-title">{title}</span>
      <span className="service-description">{description}</span>
    </a>
  )
}

export default ProjectCard