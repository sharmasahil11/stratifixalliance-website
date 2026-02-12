import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { caseStudies } from '../mock';

const Portfolio = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('All');

  const industries = ['All', ...new Set(caseStudies.map(cs => cs.industry))];

  const filteredCaseStudies = selectedIndustry === 'All'
    ? caseStudies
    : caseStudies.filter(cs => cs.industry === selectedIndustry);

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Our Work</h1>
          <p className="page-subtitle">
            Real results from real clients. Explore how we've helped businesses scale through strategic technology and marketing solutions.
          </p>
        </div>
      </section>

      {/* Industry Filter */}
      <section className="portfolio-filter-section">
        <div className="portfolio-filters">
          {industries.map((industry) => (
            <button
              key={industry}
              className={`filter-button ${selectedIndustry === industry ? 'active' : ''}`}
              onClick={() => setSelectedIndustry(industry)}
            >
              {industry}
            </button>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section className="case-studies-section">
        <div className="case-studies-grid">
          {filteredCaseStudies.map((caseStudy) => (
            <div key={caseStudy.id} className="case-study-card">
              <div className="case-study-image-wrapper">
                <img src={caseStudy.imageUrl} alt={caseStudy.title} className="case-study-image" />
                <div className="case-study-overlay">
                  <div className="case-study-industry-badge">{caseStudy.industry}</div>
                </div>
              </div>

              <div className="case-study-content">
                <h3 className="case-study-title">{caseStudy.title}</h3>
                <div className="case-study-client">{caseStudy.client}</div>

                <div className="case-study-section">
                  <h4 className="case-study-section-title">Challenge</h4>
                  <p className="case-study-text">{caseStudy.challenge}</p>
                </div>

                <div className="case-study-section">
                  <h4 className="case-study-section-title">Strategy</h4>
                  <p className="case-study-text">{caseStudy.strategy}</p>
                </div>

                <div className="case-study-section">
                  <h4 className="case-study-section-title">Technologies</h4>
                  <div className="tech-tags">
                    {caseStudy.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="case-study-section">
                  <h4 className="case-study-section-title">Results</h4>
                  <ul className="results-list">
                    {caseStudy.results.map((result, idx) => (
                      <li key={idx} className="result-item">{result}</li>
                    ))}
                  </ul>
                </div>

                <Link to="/contact" className="case-study-cta">
                  Discuss Your Project
                  <ExternalLink size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Results Summary */}
      <section className="results-summary-section">
        <div className="section-header-center">
          <h2 className="section-title">Impact by Numbers</h2>
          <p className="section-subtitle">Measurable outcomes across our client portfolio</p>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">300%</div>
            <div className="stat-label">Average ROI Increase</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">$50M+</div>
            <div className="stat-label">Revenue Generated for Clients</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">150+</div>
            <div className="stat-label">Successful Projects Delivered</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">98%</div>
            <div className="stat-label">Client Satisfaction Rate</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Let's Create Your Success Story</h2>
          <p className="cta-subtitle">Ready to achieve similar results for your business? Let's talk about your goals.</p>
          <Link to="/contact" className="btn-primary btn-large">
            Start Your Project
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
