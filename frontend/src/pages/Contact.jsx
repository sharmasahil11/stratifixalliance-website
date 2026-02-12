import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { companyInfo } from '../mock';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        budget: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Let's Start a Conversation</h1>
          <p className="page-subtitle">
            Ready to scale your business? Share your goals and challenges with us. We'll schedule a consultation to discuss how we can help you achieve measurable growth.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <h2 className="contact-form-title">Send Us a Message</h2>
            <p className="contact-form-subtitle">Fill out the form below and we'll get back to you within 24 hours.</p>
            
            {submitted && (
              <div className="success-message">
                Thank you! We've received your message and will be in touch soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="company" className="form-label">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="service" className="form-label">Service Interested In *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="website">Website Development</option>
                    <option value="webapp">Web Application</option>
                    <option value="mobile">Mobile App Development</option>
                    <option value="uiux">UI/UX Design</option>
                    <option value="seo">SEO Services</option>
                    <option value="marketing">Performance Marketing</option>
                    <option value="automation">Automation Solutions</option>
                    <option value="ai">AI Integration</option>
                    <option value="consulting">Strategic Consulting</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="budget" className="form-label">Project Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Select budget range</option>
                    <option value="10k-25k">$10K - $25K</option>
                    <option value="25k-50k">$25K - $50K</option>
                    <option value="50k-100k">$50K - $100K</option>
                    <option value="100k+">$100K+</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Project Details *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  rows="6"
                  placeholder="Tell us about your project, goals, and challenges..."
                  required
                />
              </div>

              <button type="submit" className="btn-primary btn-full">
                Send Message
                <Send size={20} />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="contact-info-wrapper">
            <h2 className="contact-info-title">Get in Touch</h2>
            <p className="contact-info-subtitle">Prefer to reach out directly? Use any of the methods below.</p>

            <div className="contact-info-cards">
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Mail size={24} />
                </div>
                <h3 className="contact-info-label">Email</h3>
                <a href={`mailto:${companyInfo.email}`} className="contact-info-value">
                  {companyInfo.email}
                </a>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Phone size={24} />
                </div>
                <h3 className="contact-info-label">Phone</h3>
                <a href={`tel:${companyInfo.phone}`} className="contact-info-value">
                  {companyInfo.phone}
                </a>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <MapPin size={24} />
                </div>
                <h3 className="contact-info-label">Office</h3>
                <p className="contact-info-value">{companyInfo.address}</p>
              </div>
            </div>

            <div className="meeting-cta">
              <h3 className="meeting-cta-title">Schedule a Meeting</h3>
              <p className="meeting-cta-text">
                Prefer a video call? Book a 30-minute consultation to discuss your project in detail.
              </p>
              <button className="btn-secondary btn-full">
                Book a Consultation
              </button>
            </div>

            <div className="response-time">
              <h4 className="response-time-title">Our Response Time</h4>
              <p className="response-time-text">
                We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call us directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="contact-faq-section">
        <div className="section-header-center">
          <h2 className="section-title">Before You Reach Out</h2>
          <p className="section-subtitle">Quick answers to common questions</p>
        </div>
        <div className="contact-faq-grid">
          <div className="contact-faq-card">
            <h3 className="contact-faq-question">What information should I prepare?</h3>
            <p className="contact-faq-answer">
              Project goals, timeline expectations, budget range, and any existing materials (website, branding, etc.) you'd like to share.
            </p>
          </div>
          <div className="contact-faq-card">
            <h3 className="contact-faq-question">What's the typical project timeline?</h3>
            <p className="contact-faq-answer">
              Depends on scope. Websites typically take 4-8 weeks, while complex applications may take 3-6 months. We provide detailed timelines during discovery.
            </p>
          </div>
          <div className="contact-faq-card">
            <h3 className="contact-faq-question">Do you work with startups?</h3>
            <p className="contact-faq-answer">
              Absolutely! We have experience working with early-stage startups to large enterprises. We adapt our approach to your stage and budget.
            </p>
          </div>
          <div className="contact-faq-card">
            <h3 className="contact-faq-question">What happens after I submit this form?</h3>
            <p className="contact-faq-answer">
              You'll receive a confirmation email, and our team will review your inquiry. We'll schedule a call within 24-48 hours to discuss next steps.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
