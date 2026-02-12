import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Heart } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { industries, teamMembers, companyValues } from '../mock';

const About = () => {
  const getIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName.charAt(0).toUpperCase() + iconName.slice(1)];
    return IconComponent ? <IconComponent size={20} /> : null;
  };

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">About Stratix Alliance</h1>
          <p className="page-subtitle">Strategic technology and growth partner helping businesses scale through integrated IT solutions and data-driven digital marketing.</p>
        </div>
      </section>

      {/* Vision, Mission, Goals */}
      <section className="vmg-section">
        <div className="vmg-grid">
          <div className="vmg-card">
            <div className="vmg-icon-wrapper">
              <Eye size={32} />
            </div>
            <h3 className="vmg-title">Vision</h3>
            <p className="vmg-description">
              To become the leading strategic partner for businesses navigating digital transformation, pioneering the future where technology and marketing create unprecedented growth opportunities.
            </p>
          </div>

          <div className="vmg-card">
            <div className="vmg-icon-wrapper">
              <Target size={32} />
            </div>
            <h3 className="vmg-title">Mission</h3>
            <p className="vmg-description">
              Empower businesses to scale sustainably by delivering integrated IT solutions and strategic marketing that drive measurable outcomes, long-term partnerships, and transformative growth.
            </p>
          </div>

          <div className="vmg-card">
            <div className="vmg-icon-wrapper">
              <Heart size={32} />
            </div>
            <h3 className="vmg-title">Our Goal</h3>
            <p className="vmg-description">
              Deliver innovation-driven solutions focused on measurable outcomes, building lasting partnerships that help businesses achieve sustainable competitive advantages in their markets.
            </p>
          </div>
        </div>
      </section>

      {/* Our Point of View */}
      <section className="pov-section">
        <div className="section-header-center">
          <h2 className="section-title">Our Point of View</h2>
          <p className="section-subtitle">Thought leadership on the future of digital growth and business transformation</p>
        </div>
        <div className="pov-content">
          <div className="pov-article">
            <h3 className="pov-heading">The Future is Integrated</h3>
            <p className="pov-text">
              The era of siloed technology and marketing teams is over. Modern businesses need integrated solutions where systems communicate seamlessly and strategies align perfectly. When your CRM talks to your marketing automation, when your analytics inform your development roadmap, and when your technology enables your marketing vision - that's when transformation happens.
            </p>
          </div>

          <div className="pov-article">
            <h3 className="pov-heading">AI-Driven Transformation</h3>
            <p className="pov-text">
              Artificial Intelligence isn't just a buzzword - it's the foundation of competitive advantage in 2024 and beyond. From predictive analytics to intelligent automation, AI integration separates leaders from followers. We help businesses harness AI not because it's trendy, but because it delivers measurable improvements in efficiency, decision-making, and customer experience.
            </p>
          </div>

          <div className="pov-article">
            <h3 className="pov-heading">Strategy Over Tools</h3>
            <p className="pov-text">
              Technology and tools are commodities. What matters is strategic thinking. We've seen businesses invest millions in the latest tech stack without a clear strategy and fail, while others with modest budgets but excellent strategy achieve exponential growth. Our approach starts with understanding your business, your market, and your goals - then we apply the right technology and marketing to achieve them.
            </p>
          </div>

          <div className="pov-article">
            <h3 className="pov-heading">Data-Driven, Human-Centered</h3>
            <p className="pov-text">
              Data guides our decisions, but humans remain at the center. We combine rigorous analytics with deep understanding of human behavior, market psychology, and brand storytelling. This balance between quantitative insights and qualitative understanding creates solutions that don't just work technically - they resonate with real people and drive real business outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="industries-section">
        <div className="section-header-center">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-subtitle">Strategic expertise across diverse sectors</p>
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

      {/* Company Values */}
      <section className="values-section">
        <div className="section-header-center">
          <h2 className="section-title">Our Values</h2>
          <p className="section-subtitle">The principles that guide everything we do</p>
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

      {/* Team */}
      <section className="team-section">
        <div className="section-header-center">
          <h2 className="section-title">Meet Our Leadership Team</h2>
          <p className="section-subtitle">Strategic expertise driving innovation and client success</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <div className="team-image-wrapper">
                <img src={member.imageUrl} alt={member.name} className="team-image" />
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <div className="team-role">{member.role}</div>
                <div className="team-expertise">{member.expertise}</div>
                <p className="team-bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Let's Build Something Great Together</h2>
          <p className="cta-subtitle">Partner with a team that's invested in your long-term success.</p>
          <Link to="/contact" className="btn-primary btn-large">
            Start a Conversation
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
