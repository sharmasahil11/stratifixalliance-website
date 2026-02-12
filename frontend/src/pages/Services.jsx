import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { services } from '../mock';

const Services = () => {
  const [activeTab, setActiveTab] = useState('all');

  const getIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName.charAt(0).toUpperCase() + iconName.slice(1)];
    return IconComponent ? <IconComponent size={28} /> : null;
  };

  const filteredServices = () => {
    if (activeTab === 'all') {
      return [...services.technology, ...services.marketing];
    } else if (activeTab === 'technology') {
      return services.technology;
    } else {
      return services.marketing;
    }
  };

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">
            Comprehensive IT development and digital marketing solutions designed to drive measurable business growth. From strategy to execution, we deliver integrated services that scale with your business.
          </p>
        </div>
      </section>

      {/* Services Filter */}
      <section className="services-filter-section">
        <div className="services-tabs">
          <button
            className={`service-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Services
          </button>
          <button
            className={`service-tab ${activeTab === 'technology' ? 'active' : ''}`}
            onClick={() => setActiveTab('technology')}
          >
            Technology Services
          </button>
          <button
            className={`service-tab ${activeTab === 'marketing' ? 'active' : ''}`}
            onClick={() => setActiveTab('marketing')}
          >
            Marketing Services
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-listing-section">
        <div className="services-detail-grid">
          {filteredServices().map((service) => (
            <div key={service.id} className="service-detail-card">
              <div className="service-detail-icon">
                {getIcon(service.icon)}
              </div>
              <h3 className="service-detail-title">{service.title}</h3>
              <p className="service-detail-description">{service.description}</p>
              <div className="service-keywords">
                {service.keywords.split(', ').map((keyword, idx) => (
                  <span key={idx} className="keyword-tag">{keyword}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="section-header-center">
          <h2 className="section-title">Our Strategic Process</h2>
          <p className="section-subtitle">A proven framework for delivering exceptional results</p>
        </div>
        <div className="process-grid">
          <div className="process-step">
            <div className="process-number">01</div>
            <h3 className="process-title">Discovery & Strategy</h3>
            <p className="process-description">
              Deep dive into your business, goals, challenges, and market. We develop a comprehensive strategy aligned with your objectives.
            </p>
          </div>
          <div className="process-step">
            <div className="process-number">02</div>
            <h3 className="process-title">Planning & Design</h3>
            <p className="process-description">
              Detailed roadmap, architecture, and design. We map out the technology stack, marketing channels, and execution timeline.
            </p>
          </div>
          <div className="process-step">
            <div className="process-number">03</div>
            <h3 className="process-title">Development & Execution</h3>
            <p className="process-description">
              Agile development with regular check-ins. We build, test, and refine with continuous feedback and iteration.
            </p>
          </div>
          <div className="process-step">
            <div className="process-number">04</div>
            <h3 className="process-title">Launch & Optimization</h3>
            <p className="process-description">
              Strategic launch followed by data analysis and continuous optimization to maximize performance and ROI.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="tech-stack-section">
        <div className="section-header-center">
          <h2 className="section-title">Technology We Work With</h2>
          <p className="section-subtitle">Modern, scalable, and proven technology stacks</p>
        </div>
        <div className="tech-categories">
          <div className="tech-category">
            <h3 className="tech-category-title">Frontend</h3>
            <div className="tech-tags">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Next.js</span>
              <span className="tech-tag">Vue.js</span>
              <span className="tech-tag">TypeScript</span>
              <span className="tech-tag">Tailwind CSS</span>
            </div>
          </div>
          <div className="tech-category">
            <h3 className="tech-category-title">Backend</h3>
            <div className="tech-tags">
              <span className="tech-tag">Node.js</span>
              <span className="tech-tag">Python</span>
              <span className="tech-tag">FastAPI</span>
              <span className="tech-tag">Django</span>
              <span className="tech-tag">Express</span>
            </div>
          </div>
          <div className="tech-category">
            <h3 className="tech-category-title">Mobile</h3>
            <div className="tech-tags">
              <span className="tech-tag">React Native</span>
              <span className="tech-tag">Flutter</span>
              <span className="tech-tag">Swift</span>
              <span className="tech-tag">Kotlin</span>
            </div>
          </div>
          <div className="tech-category">
            <h3 className="tech-category-title">Cloud & DevOps</h3>
            <div className="tech-tags">
              <span className="tech-tag">AWS</span>
              <span className="tech-tag">Azure</span>
              <span className="tech-tag">GCP</span>
              <span className="tech-tag">Docker</span>
              <span className="tech-tag">Kubernetes</span>
            </div>
          </div>
          <div className="tech-category">
            <h3 className="tech-category-title">Databases</h3>
            <div className="tech-tags">
              <span className="tech-tag">PostgreSQL</span>
              <span className="tech-tag">MongoDB</span>
              <span className="tech-tag">Redis</span>
              <span className="tech-tag">MySQL</span>
            </div>
          </div>
          <div className="tech-category">
            <h3 className="tech-category-title">Marketing Tools</h3>
            <div className="tech-tags">
              <span className="tech-tag">Google Analytics</span>
              <span className="tech-tag">SEMrush</span>
              <span className="tech-tag">HubSpot</span>
              <span className="tech-tag">Mailchimp</span>
              <span className="tech-tag">Google Ads</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Get Started?</h2>
          <p className="cta-subtitle">Let's discuss which services will best help you achieve your business goals.</p>
          <Link to="/contact" className="btn-primary btn-large">
            Schedule a Consultation
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
