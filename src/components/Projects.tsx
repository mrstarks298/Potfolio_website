import React, { useEffect, useState } from 'react';
import './Projects.css';

type Project = {
  title: string;
  description: string;
  images: string[];
  tags: string[];
  liveUrl?: string;
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const [activeImage, setActiveImage] = useState(0);
  const hasMultipleImages = project.images.length > 1;

  useEffect(() => {
    if (!hasMultipleImages) return;
    const timer = window.setInterval(() => {
      setActiveImage((prev) => (prev + 1) % project.images.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [hasMultipleImages, project.images.length]);

  const goPrev = () => {
    setActiveImage((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setActiveImage((prev) => (prev + 1) % project.images.length);
  };

  return (
    <div className="project-card">
      <div className="project-image">
        <img src={project.images[activeImage]} alt={project.title} />
        {hasMultipleImages && (
          <>
            <button
              type="button"
              className="carousel-btn carousel-btn-prev"
              aria-label="Previous project image"
              onClick={goPrev}
            >
              ‹
            </button>
            <button
              type="button"
              className="carousel-btn carousel-btn-next"
              aria-label="Next project image"
              onClick={goNext}
            >
              ›
            </button>
            <div className="carousel-dots">
              {project.images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`carousel-dot ${activeImage === index ? 'active' : ''}`}
                  aria-label={`Go to image ${index + 1}`}
                  onClick={() => setActiveImage(index)}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="project-content">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-live-link"
            >
              Try it &#8594;
            </a>
          )}
        </div>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag, tagIndex) => (
            <span key={tagIndex} className="tech-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "GymManago",
      description: "A multi-tenant gym management platform built to help gym owners handle member records, subscriptions, reminders, dashboards, and daily operations from a single system.",
      images: [
        "/projects image/Gymmanago.png",
        "/projects image/g1.png",
        "/projects image/g2.png",
        "/projects image/g3.png",
      ],
      tags: ["React", "Express", "Prisma (PostgreSQL) / Supabase Auth"],
      liveUrl: "https://gym-system-red.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2>Projects</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
        <p className="projects-coming-soon"> More are comming soon &gt;&gt;&gt;</p>
      </div>
    </section>
  );
};

export default Projects;
