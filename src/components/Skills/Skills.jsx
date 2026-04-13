import { useState, useRef, useEffect } from 'react';
import { skills as skillsData } from '../../config/data';
import { useFadeUp } from '../../hooks/useScrollAnimation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const categories = Object.keys(skillsData);

const SkillBar = ({ name, level, index }) => {
  const barRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const trig = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        gsap.fromTo(
          el.querySelector('.skill-bar__fill'),
          { width: '0%' },
          {
            width: `${level}%`,
            duration: 1.2,
            delay: index * 0.08,
            ease: 'power2.out',
          }
        );
        gsap.fromTo(
          el.querySelector('.skill-bar__percent'),
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5, delay: index * 0.08 + 0.8 }
        );
      },
    });

    return () => trig.kill();
  }, [level, index]);

  return (
    <div ref={barRef} className="skill-bar">
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__percent" style={{ opacity: 0 }}>{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{ width: 0 }}
          data-level={level}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const headerRef = useFadeUp();
  const tabsRef = useFadeUp(0.1);
  const panelRef = useRef(null);

  const handleTabChange = (cat) => {
    if (cat === activeCategory) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    );
    setActiveCategory(cat);
  };

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div ref={headerRef} className="section__header">
          <span className="section__tag">Expertise</span>
          <h2 className="section__title">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section__subtitle">
            A curated overview of the technologies I use to build robust, scalable products.
          </p>
        </div>

        {/* Category Tabs */}
        <div ref={tabsRef} className="skills__tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`skill-tab-${cat.toLowerCase()}`}
              className={`skills__tab ${activeCategory === cat ? 'skills__tab--active' : ''}`}
              onClick={() => handleTabChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Panel */}
        <div ref={panelRef} className="skills__panel">
          <div className="skills__grid">
            {skillsData[activeCategory].map((skill, i) => (
              <SkillBar key={skill.name} {...skill} index={i} />
            ))}
          </div>

          {/* Tech word cloud */}
          <div className="skills__tags">
            {skillsData[activeCategory].map((skill) => (
              <span key={skill.name} className="tech-badge">
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom row of all tech icons */}
        <div className="skills__all-tech">
          {Object.values(skillsData).flat().map((s) => (
            <span key={s.name} className="skills__tech-pill">{s.name}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
