import React, { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, ChevronDown, ChevronUp } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { heroContent, services, industries, testimonials, faqs } from '../mock';

const Spline = lazy(() => import('@splinetool/react-spline'));

const Home = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const getIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName.charAt(0).toUpperCase() + iconName.slice(1)];
    return IconComponent ? <IconComponent size={24} /> : null;
  };

  return (
    <div className="page-container">
      {/* Hero Section with Spline */}
      <section className="hero-section">
        <div className="hero-content-wrapper">
          <div className="hero-text-column">
            <h1 className="hero-headline">{heroContent.headline}</h1>
            <p className="hero-subheadline">{heroContent.subheadline}</p>
            <div className="hero-cta-group">
              <Link to="/contact" className="btn-primary">
                {heroContent.cta}
                <ArrowRight size={20} />
              </Link>
              <Link to="/services" className="btn-secondary">
                {heroContent.ctaSecondary}
              </Link>
            </div>
          </div>

          <div className="hero-visual-column">
            <Suspense fallback={<div className="spline-loader">Loading 3D Experience...</div>}>
              <div className="spline-container">
                <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
              </div>
            </Suspense>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="industries-section">
        <div className="section-header-center">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-subtitle">Strategic solutions tailored to your industry's unique challenges</p>
        </div>
        <div className="industries-grid">
          {industries.map((industry, index) => (
            <div key={index} className="industry-card">
              <div className="industry-icon">
                {getIcon(industry.icon)}
              </div>
              <h3 className="industry-name">{industry.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview-section">
        <div className="section-header-center">
          <h2 className="section-title">Technology & Marketing Solutions</h2>
          <p className="section-subtitle">Integrated IT development and digital marketing services that drive measurable growth</p>
        </div>

        <div className="services-category">
          <h3 className="category-title">Technology Services</h3>
          <div className="services-grid">
            {services.technology.slice(0, 6).map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon-wrapper">
                  {getIcon(service.icon)}
                </div>
                <h4 className="service-title">{service.title}</h4>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="services-category">
          <h3 className="category-title">Marketing Services</h3>
          <div className="services-grid">
            {services.marketing.slice(0, 6).map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon-wrapper">
                  {getIcon(service.icon)}
                </div>
                <h4 className="service-title">{service.title}</h4>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link to="/services" className="btn-primary">
            View All Services
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section">
        <div className="section-header-center">
          <h2 className="section-title">Why Partner with Stratix Alliance</h2>
          <p className="section-subtitle">We deliver measurable outcomes through strategic technology and marketing integration</p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <CheckCircle size={32} className="benefit-icon" />
            <h3 className="benefit-title">Integrated Approach</h3>
            <p className="benefit-description">Technology and marketing working together seamlessly for maximum impact and ROI.</p>
          </div>
          <div className="benefit-card">
            <CheckCircle size={32} className="benefit-icon" />
            <h3 className="benefit-title">Data-Driven Strategy</h3>
            <p className="benefit-description">Every decision backed by research, analytics, and proven frameworks that deliver results.</p>
          </div>
          <div className="benefit-card">
            <CheckCircle size={32} className="benefit-icon" />
            <h3 className="benefit-title">Scalable Solutions</h3>
            <p className="benefit-description">Built to grow with your business from MVP to enterprise scale operations.</p>
          </div>
          <div className="benefit-card">
            <CheckCircle size={32} className="benefit-icon" />
            <h3 className="benefit-title">Long-term Partnership</h3>
            <p className="benefit-description">We're invested in your success with ongoing support and strategic guidance.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="section-header-center">
          <h2 className="section-title">Client Success Stories</h2>
          <p className="section-subtitle">Real results from businesses we've helped scale</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <div>
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                  <div className="author-company">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="section-header-center">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Everything you need to know about working with us</p>
        </div>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                className="faq-question"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span>{faq.question}</span>
                {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {openFaq === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Scale Your Business?</h2>
          <p className="cta-subtitle">Let's discuss how we can help you achieve your growth goals through strategic technology and marketing solutions.</p>
          <Link to="/contact" className="btn-primary btn-large">
            Get Started Today
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
