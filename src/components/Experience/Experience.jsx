import { experience } from '../../config/data';
import { useFadeUp } from '../../hooks/useScrollAnimation';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const TimelineItem = ({ item, index, isLast }) => {
  const itemRef = useScrollAnimation((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  const isWork = item.type === 'work';

  return (
    <div
      ref={itemRef}
      className={`timeline__item ${index % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'}`}
      style={{ opacity: 0 }}
    >
      {/* Connector dot */}
      <div className="timeline__dot">
        <span className="timeline__dot-icon">
          {isWork ? '💼' : '🎓'}
        </span>
      </div>

      {/* Card */}
      <div className="timeline__card">
        {/* Header */}
        <div className="timeline__card-header">
          <div>
            <span className="timeline__type-badge">
              {isWork ? 'Work Experience' : 'Education'}
            </span>
            <h3 className="timeline__role">{item.title}</h3>
            <p className="timeline__org">
              <strong>{item.organization}</strong>
              <span className="timeline__sep">·</span>
              {item.location}
            </p>
          </div>
          <span className="timeline__duration">{item.duration}</span>
        </div>

        <p className="timeline__description">{item.description}</p>

        {/* Skills */}
        <div className="timeline__skills">
          {item.skills.map((skill) => (
            <span key={skill} className="tech-badge">{skill}</span>
          ))}
        </div>
      </div>

      {!isLast && <div className="timeline__line" />}
    </div>
  );
};

const Experience = () => {
  const headerRef = useFadeUp();

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div ref={headerRef} className="section__header">
          <span className="section__tag">Journey</span>
          <h2 className="section__title">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
          <p className="section__subtitle">
            The path that shaped my skills, perspective, and passion for building great software.
          </p>
        </div>

        <div className="timeline">
          {experience.map((item, i) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={i}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
