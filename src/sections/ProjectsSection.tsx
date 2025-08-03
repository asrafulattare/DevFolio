import React from 'react'
import { Project } from '../types/Data'
import ProjectCard from '../components/ProjectCard'
import AppButton from '../components/AppButton'
import './ProjectsSection.css'

interface ProjectsSectionProps {
  projects: Project[];
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  return (
    <section className="projects-section">
      <span className="title">Portfolio</span>
      <span className="subtitle">Here are few samples of my work :)</span>
      <div className="section-body-projects" id="projects">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            banner={project.banner}
            icon={project.icon}
            title={project.title}
            description={project.description}
            url={project.link}
          />
        ))}
      </div>
      <div style={{ height: '45px' }}></div>
      <AppButton label="See more" href="https://github.com/mhmzdev" />
    </section>
  )
}

export default ProjectsSection