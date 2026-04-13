import { useEffect, useRef, useState } from 'react';
import { personalInfo, stats } from '../../config/data';
import { useFadeUp, useStaggerReveal } from '../../hooks/useScrollAnimation';
import { animateCounter } from '../../utils/helpers';
import './About.css';

const StatCard = ({ value, label, suffix }) => {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCounter({
            target: value,
            duration: 1800,
            onUpdate: setCount,
          });
        }
      },
      { threshold: 0.4 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={cardRef} className="about__stat stagger-item">
      <span className="about__stat-value">
        {count}
        <span className="about__stat-suffix">{suffix}</span>
      </span>
      <span className="about__stat-label">{label}</span>
    </div>
  );
};

const About = () => {
  const headerRef = useFadeUp();
  const contentRef = useStaggerReveal('.about__bio-para');
  const statsRef = useStaggerReveal('.stagger-item', 0.12);

  const techStack = [
    'Flutter', 'Dart', 'React', 'Node.js',
    'Express.js', 'REST APIs', 'MongoDB',
    'PostgreSQL', 'Firebase', 'Python',
    'Git', 'Postman', 'Figma', 'CSS / Tailwind',
    'Responsive UI', 'Web Socket',
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        {/* Header */}
        <div ref={headerRef} className="section__header">
          <span className="section__tag">About Me</span>
          <h2 className="section__title">
            Passionate Developer,<br />
            <span className="gradient-text">Problem Solver</span>
          </h2>
          <p className="section__subtitle">
            Building impactful experiences at the intersection of design and engineering.
          </p>
        </div>

        <div className="about__grid">
          {/* Left — Bio */}
          <div ref={contentRef} className="about__bio">
            {personalInfo.bio.map((para, i) => (
              <p key={i} className="about__bio-para">
                {para}
              </p>
            ))}

            {/* Tech Stack */}
            <div className="about__tech">
              <p className="about__tech-title">Technologies I worked with:</p>
              <div className="about__tech-grid">
                {techStack.map((tech) => (
                  <span key={tech} className="about__tech-item">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="var(--accent-primary)">
                      <circle cx="5" cy="5" r="5" />
                    </svg>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="about__cta">
              <a
                href={personalInfo.cvUrl}
                download="Raj Bhanderi CV.pdf"
                className="btn btn--primary"
                id="about-download-cv"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download CV
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                id="about-linkedin"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right — Stats + Image card */}
          <div className="about__right">
            {/* Profile card */}
            <div className="about__profile-card">
              <div className="about__profile-avatar">
                <span className="about__profile-initials">RB</span>
                <div className="about__profile-ring" />
              </div>
              <div className="about__profile-info">
                <h3 className="about__profile-name">{personalInfo.name}</h3>
                <p className="about__profile-role">{personalInfo.role}</p>
                <p className="about__profile-location">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {personalInfo.location}
                </p>
              </div>
              <div className="about__profile-status">
                <span className="about__profile-dot" />
                Open to work
              </div>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="about__stats">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
