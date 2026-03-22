import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import CookieBanner from './CookieBanner'
import './Layout.css'

function Layout({ children }) {
  const location = useLocation()
  const [isHeroVisible, setIsHeroVisible] = useState(false)
  
  // Only home page has a hero section now
  const hasHeroSection = location.pathname === '/'
  
  const isActive = (path) => location.pathname === path

  useEffect(() => {
    const handleScroll = () => {
      if (hasHeroSection) {
        const heroSection = document.querySelector('.hero')
        if (heroSection) {
          const heroBottom = heroSection.offsetHeight
          const scrollPosition = window.scrollY
          setIsHeroVisible(scrollPosition < heroBottom - 100)
        }
      }
    }

    if (hasHeroSection) {
      window.addEventListener('scroll', handleScroll)
      handleScroll()
      // Set initial state for hero visibility
      setIsHeroVisible(true)
    } else {
      // Non-hero pages should always show dark navbar
      setIsHeroVisible(false)
    }

    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname, hasHeroSection])

  return (
    <div className="layout">
      <CookieBanner />
      <header className={`header ${hasHeroSection && isHeroVisible ? 'header-white' : 'header-black'}`}>
        <div className="container">
          <Link to="/" className="logo">
            <img src="/logo.png" alt="60 Property Ltd" className="logo-image" />
          </Link>
          <nav className="nav">
            <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
            <Link to="/approach" className={isActive('/approach') ? 'active' : ''}>Approach</Link>
            <Link to="/opportunities" className={isActive('/opportunities') ? 'active' : ''}>Opportunities</Link>
            <Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
            <Link to="/professional-information" className={isActive('/professional-information') ? 'active' : ''}>Professional Information</Link>
          </nav>
          <Link to="/contact" className="contact-button">
            Contact us →
          </Link>
        </div>
      </header>
      
      <main className="main">{children}</main>
      
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-column footer-brand">
              <Link to="/" className="footer-logo">
                <img src="/logo.png" alt="60 Property Ltd" className="footer-logo-image" />
              </Link>
              <p className="footer-tagline">
                Governance-Led Residential Investment
              </p>
              <p className="footer-description">
                Structured North West residential opportunities for investors allocating £150,000+ per acquisition cycle.
              </p>
            </div>
            
            <div className="footer-column">
              <h4>Navigation</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/approach">Investment Approach</Link></li>
                <li><Link to="/opportunities">Current Opportunities</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/professional-information">Professional Information</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Investment Services</h4>
              <ul className="footer-links">
                <li>High-Quality Buy-to-Let</li>
                <li>Structured BRR Projects</li>
                <li>High-Cashflow HMOs</li>
                <li>Portfolio Construction</li>
                <li>Due Diligence Support</li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Contact Information</h4>
              <div className="footer-contact">
                <p className="contact-region">Chester–Manchester Corridor</p>
                <p className="contact-location">North West, England</p>
                <p className="contact-note">Minimum allocation: £150,000+</p>
              </div>
              <div className="footer-social">
                <a href="#" aria-label="LinkedIn" className="social-link">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="copyright">&copy; {new Date().getFullYear()} 60 Property Ltd. All rights reserved.</p>
              <div className="footer-legal">
                <Link to="/terms" className="legal-link">Terms & Conditions</Link>
                <span className="separator">|</span>
                <Link to="/complaints" className="legal-link">Complaints Procedure</Link>
                <span className="separator">|</span>
                <Link to="/aml-policy" className="legal-link">AML Policy</Link>
                <span className="separator">|</span>
                <Link to="/privacy-policy" className="legal-link">Privacy Policy</Link>
                <span className="separator">|</span>
                <Link to="/cookie-policy" className="legal-link">Cookie Policy</Link>
                <span className="separator">|</span>
                <span className="legal-text">Regulated by HMRC</span>
                <span className="separator">|</span>
                <span className="legal-text">Member of The Property Redress Scheme</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
