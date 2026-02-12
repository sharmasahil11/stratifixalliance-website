import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, Briefcase } from 'lucide-react';
import { careers, companyValues } from '../mock';

const Careers = () => {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Join Our Team</h1>
          <p className="page-subtitle">
            Build your career with a team that's shaping the future of digital transformation. We're looking for talented individuals who are passionate about technology, marketing, and driving client success.
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="why-work-section">
        <div className="section-header-center">
          <h2 className="section-title">Why Work at Stratix Alliance</h2>
          <p className="section-subtitle">A culture built on innovation, growth, and meaningful impact</p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <h3 className="benefit-title">Innovation-Driven Culture</h3>
            <p className="benefit-description">
              Work on cutting-edge projects using the latest technologies. We embrace experimentation and encourage creative problem-solving.
            </p>
          </div>
          <div className="benefit-card">
            <h3 className="benefit-title">Growth Opportunities</h3>
            <p className="benefit-description">
              Invest in your professional development with learning budgets, conference attendance, and mentorship from industry leaders.
            </p>
          </div>
          <div className="benefit-card">
            <h3 className="benefit-title">Flexible Work Environment</h3>
            <p className="benefit-description">
              Remote-first culture with flexible hours. We trust our team to deliver results while maintaining work-life balance.
            </p>
          </div>
          <div className="benefit-card">
            <h3 className="benefit-title">Meaningful Work</h3>
            <p className="benefit-description">
              Make a real impact on businesses across industries. Your work directly contributes to client success and business growth.
            </p>
          </div>
          <div className="benefit-card">
            <h3 className="benefit-title">Collaborative Team</h3>
            <p className="benefit-description">
              Work alongside talented professionals who value collaboration, knowledge sharing, and mutual support.
            </p>
          </div>
          <div className="benefit-card">
            <h3 className="benefit-title">Competitive Compensation</h3>
            <p className="benefit-description">
              Fair market rates, performance bonuses, equity options, and comprehensive benefits package.
            </p>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="values-section">
        <div className="section-header-center">
          <h2 className="section-title">Our Values</h2>
          <p className="section-subtitle">What drives us every day</p>
        </div>
        <div className="values-grid">
          {companyValues.map((value, index) => (
            <div key={index} className="value-card">
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="open-positions-section">
        <div className="section-header-center">
          <h2 className="section-title">Open Positions</h2>
          <p className="section-subtitle">Find your next career opportunity</p>
        </div>
        <div className="positions-grid">
          {careers.map((position) => (
            <div key={position.id} className="position-card">
              <div className="position-header">
                <h3 className="position-title">{position.title}</h3>
                <div className="position-department">{position.department}</div>
              </div>
              <p className="position-description">{position.description}</p>
              <div className="position-meta">
                <div className="position-meta-item">
                  <MapPin size={16} />
                  <span>{position.location}</span>
                </div>
                <div className="position-meta-item">
                  <Clock size={16} />
                  <span>{position.type}</span>
                </div>
                <div className="position-meta-item">
                  <Briefcase size={16} />
                  <span>{position.department}</span>
                </div>
              </div>
              <Link to="/contact" className="position-apply-button">
                Apply Now
                <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Application Process */}
      <section className="application-process-section">
        <div className="section-header-center">
          <h2 className="section-title">Our Hiring Process</h2>
          <p className="section-subtitle">What to expect when you apply</p>
        </div>
        <div className="process-timeline">
          <div className="timeline-step">
            <div className="timeline-number">01</div>
            <h3 className="timeline-title">Application Review</h3>
            <p className="timeline-description">
              Submit your application. Our team reviews all applications within 5 business days.
            </p>
          </div>
          <div className="timeline-step">
            <div className="timeline-number">02</div>
            <h3 className="timeline-title">Initial Interview</h3>
            <p className="timeline-description">
              30-minute conversation to discuss your experience, goals, and interest in the role.
            </p>
          </div>
          <div className="timeline-step">
            <div className="timeline-number">03</div>
            <h3 className="timeline-title">Skills Assessment</h3>
            <p className="timeline-description">
              Practical assessment relevant to the role. This helps us understand how you approach problems.
            </p>
          </div>
          <div className="timeline-step">
            <div className="timeline-number">04</div>
            <h3 className="timeline-title">Team Interview</h3>
            <p className="timeline-description">
              Meet potential team members and leadership. Culture fit is important to us.
            </p>
          </div>
          <div className="timeline-step">
            <div className="timeline-number">05</div>
            <h3 className="timeline-title">Offer & Onboarding</h3>
            <p className="timeline-description">
              Receive your offer and begin the onboarding process. We set you up for success from day one.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Don't See a Perfect Match?</h2>
          <p className="cta-subtitle">We're always looking for talented people. Send us your resume and let's talk about opportunities.</p>
          <Link to="/contact" className="btn-primary btn-large">
            Get in Touch
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Careers;
