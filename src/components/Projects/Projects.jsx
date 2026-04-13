import { useEffect, useState } from 'react';
import { projects } from '../../config/data';
import { useFadeUp, useStaggerReveal } from '../../hooks/useScrollAnimation';
import './Projects.css';

const normalizeCategory = (value) => value.trim().toLowerCase();

const categories = [
  { key: 'all', label: 'All' },
  { key: 'mobile application', label: 'Mobile Application' },
  { key: 'web application', label: 'Web Application' },
  { key: 'iot projects', label: 'IOT Projects' },
];

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close modal">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="modal__header">
          <span className="section__tag" style={{ marginBottom: 0 }}>{project.category}</span>
          <h3 className="modal__title">{project.title}</h3>
        </div>

        <p className="modal__description">{project.details}</p>

        <div className="modal__tech">
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">{t}</span>
          ))}
        </div>

        <div className="modal__actions">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">Live Demo</a>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline btn--sm">GitHub</a>
        </div>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, onViewDetails }) => (
  <article className="project-card stagger-item">
    <div className="project-card__banner">
      <div className="project-card__banner-bg" />
      <div className="project-card__banner-content">
        <span className="project-card__category">
          {project.category === 'Mobile Application' ? '📱 Mobile' :
            project.category === 'Web Application' ? '🌐 Web' :
              project.category === 'IOT Projects' ? '💡 IOT' : project.category}
        </span>
        {project.featured && (
          <span className="project-card__featured">⭐ Featured</span>
        )}
      </div>
      <h3 className="project-card__title">{project.title}</h3>
    </div>

    <div className="project-card__body">
      <p className="project-card__description">{project.description}</p>

      <div className="project-card__tech">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t} className="tech-badge">{t}</span>
        ))}
      </div>

      {/* <div className="project-card__links">
        <button
          className="btn btn--outline btn--sm"
          onClick={() => onViewDetails(project)}
        >
          View Details
        </button>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary btn--sm"
        >
          Live Demo
        </a>
      </div> */}
    </div>
  </article>
);

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [modalProject, setModalProject] = useState(null);
  const headerRef = useFadeUp();

  const filtered = activeCategory === 'all'
    ? projects
    : projects.filter((p) => normalizeCategory(p.category) === activeCategory);

  const gridRef = useStaggerReveal('.stagger-item', 0.08, [filtered]);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div ref={headerRef} className="section__header">
          <span className="section__tag">Portfolio</span>
          <h2 className="section__title">
            Selected <span className="gradient-text">Projects</span>
          </h2>
          <p className="section__subtitle">
            A curated selection of real-world products I've built using modern technologies.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="projects__filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`projects__filter-btn ${activeCategory === cat.key ? 'projects__filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div ref={gridRef} className="projects__grid">
          {filtered.length === 0 ? (
            <div className="projects__empty">
              <div className="projects__empty-icon">📂</div>
              <h3>No Projects Found</h3>
              <p>I haven't added any projects in this category yet. Stay tuned!</p>
              <button
                className="btn btn--outline btn--sm"
                onClick={() => setActiveCategory('all')}
              >
                View All Projects
              </button>
            </div>
          ) : (
            filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onViewDetails={setModalProject}
              />
            ))
          )}
        </div>
      </div>

      {modalProject && (
        <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
      )}
    </section>
  );
};

export default Projects;
