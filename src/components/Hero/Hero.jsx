import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { personalInfo } from '../../config/data';
import './Hero.css';
import HeroCanvas from './HeroCanvas';

const Hero = () => {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);
  const statsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(tagRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.4 }
    )
      .fromTo(nameRef.current.querySelectorAll('.hero__name-word'),
        { opacity: 0, y: 80, rotationX: -60 },
        { opacity: 1, y: 0, rotationX: 0, duration: 0.9, stagger: 0.12 },
        '-=0.2'
      )
      .fromTo(roleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.3'
      )
      .fromTo(taglineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.3'
      )
      .fromTo(ctaRef.current.children,
        { opacity: 0, y: 24, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1 },
        '-=0.2'
      )
      .fromTo(statsRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
        '-=0.2'
      )
      .fromTo(scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        '-=0.2'
      );
  }, []);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  // const handleScrollToAbout = (e) => {
  //   e.preventDefault();
  //   document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  // };

  const nameWords = personalInfo.name.split(' ');

  return (
    <section id="hero" ref={sectionRef} className="hero">
      {/* Three.js Background */}
      <HeroCanvas />

      {/* Gradient orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      <div className="hero__content">
        {/* Tag */}
        <div ref={tagRef} className="hero__tag">
          <span className="hero__tag-dot" />
          Available for new opportunities
        </div>

        {/* Name */}
        <h1 ref={nameRef} className="hero__name">
          {nameWords.map((word, i) => (
            <span key={i} className="hero__name-word">{word}</span>
          ))}
        </h1>

        {/* Role */}
        <div ref={roleRef} className="hero__role">
          <span className="hero__role-prefix">{'<'}</span>
          <span className="hero__role-text gradient-text">{personalInfo.role}</span>
          <span className="hero__role-prefix">{'/>'}</span>
        </div>

        {/* Tagline */}
        <p ref={taglineRef} className="hero__tagline">
          {personalInfo.tagline}
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="hero__cta">
          <a
            href="#projects"
            className="btn btn--primary"
            onClick={handleScrollToProjects}
            id="hero-view-projects"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            View Projects
          </a>
          <a
            href={personalInfo.cvUrl}
            download="Raj Bhanderi CV.pdf"
            className="btn btn--outline"
            id="hero-download-cv"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </div>

        {/* Quick Stats */}
        <div ref={statsRef} className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">2</span>
            <span className="hero__stat-label">Years Exp.</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">30+</span>
            <span className="hero__stat-label">Mobile Applications</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">10+</span>
            <span className="hero__stat-label">Web Applications</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <button
        ref={scrollIndicatorRef}
        className="hero__scroll"
        onClick={handleScrollToAbout}
        aria-label="Scroll to about section"
        id="scroll-indicator"
      >
        <span className="hero__scroll-text">Scroll</span>
        <span className="hero__scroll-line">
          <span className="hero__scroll-dot" />
        </span>
      </button> */}
    </section>
  );
};

export default Hero;
