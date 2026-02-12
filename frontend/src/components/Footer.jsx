import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import { companyInfo } from '../mock';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-column">
            <div className="footer-logo">STRATIX ALLIANCE</div>
            <p className="footer-tagline">{companyInfo.tagline}</p>
            <p className="footer-description">{companyInfo.description}</p>
            
            <div className="social-links">
              <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon">
                <Linkedin size={20} />
              </a>
              <a href={companyInfo.social.twitter} target="_blank" rel="noopener noreferrer" className="social-icon">
                <Twitter size={20} />
              </a>
              <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="social-icon">
                <Facebook size={20} />
              </a>
              <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="social-icon">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Services</h3>
            <Link to="/services" className="footer-link">Website Development</Link>
            <Link to="/services" className="footer-link">Mobile App Development</Link>
            <Link to="/services" className="footer-link">UI/UX Design</Link>
            <Link to="/services" className="footer-link">SEO Services</Link>
            <Link to="/services" className="footer-link">Performance Marketing</Link>
            <Link to="/services" className="footer-link">AI Integration</Link>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Company</h3>
            <Link to="/about" className="footer-link">About Us</Link>
            <Link to="/portfolio" className="footer-link">Portfolio</Link>
            <Link to="/blog" className="footer-link">Blog</Link>
            <Link to="/careers" className="footer-link">Careers</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Contact</h3>
            <div className="contact-item">
              <Mail size={18} />
              <span>{companyInfo.email}</span>
            </div>
            <div className="contact-item">
              <Phone size={18} />
              <span>{companyInfo.phone}</span>
            </div>
            <div className="contact-item">
              <MapPin size={18} />
              <span>{companyInfo.address}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Stratix Alliance. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy" className="footer-legal-link">Privacy Policy</Link>
            <Link to="/terms" className="footer-legal-link">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
