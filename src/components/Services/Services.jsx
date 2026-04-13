import { services } from '../../config/data';
import { useFadeUp, useStaggerReveal } from '../../hooks/useScrollAnimation';
import './Services.css';

const Services = () => {
  const headerRef = useFadeUp();
  const gridRef = useStaggerReveal('.service-card', 0.1);

  return (
    <section id="services" className="section services">
      <div className="container">
        <div ref={headerRef} className="section__header">
          <span className="section__tag">What I Do</span>
          <h2 className="section__title">
            Services I <span className="gradient-text">Offer</span>
          </h2>
          <p className="section__subtitle">
            End-to-end development services to help you build, launch, and scale your digital products.
          </p>
        </div>

        <div ref={gridRef} className="services__grid">
          {services.map((service, i) => (
            <div key={i} className="service-card">
              {/* Icon */}
              <div className="service-card__icon-wrap">
                <span className="service-card__icon">{service.icon}</span>
              </div>

              {/* Gradient line */}
              <div className="service-card__accent" />

              {/* Content */}
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>

              {/* Arrow */}
              <div className="service-card__arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="services__cta">
          <div className="services__cta-content">
            <h3 className="services__cta-title">Have a project in mind?</h3>
            <p className="services__cta-text">
              Let's build something exceptional together. I'm currently available for freelance work.
            </p>
          </div>
          <a
            href="#contact"
            className="btn btn--primary"
            id="services-contact-cta"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Let's Talk
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
