import './ProfessionalInfo.css'

function ProfessionalInfo() {
  return (
    <div className="professional-info">
      <section className="page-hero">
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80" alt="Professional information" />
        </div>
        <div className="container">
          <div className="hero-content">
            <h1>Professional Information</h1>
            <p className="hero-subtitle">
              Regulatory compliance and professional credentials
            </p>
          </div>
        </div>
      </section>

      <section className="company-details">
        <div className="container">
          <div className="details-grid">
            <div className="detail-card primary">
              <div className="card-header">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                </svg>
                <h3>Company Information</h3>
              </div>
              <div className="detail-item">
                <span className="label">Registered Name:</span>
                <span className="value">60 Property Ltd</span>
              </div>
              <div className="detail-item">
                <span className="label">Jurisdiction:</span>
                <span className="value">England & Wales</span>
              </div>
              <div className="detail-item">
                <span className="label">Business Type:</span>
                <span className="value">Property Deal Sourcing & Rental Services</span>
              </div>
            </div>

            <div className="detail-card">
              <div className="card-header">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <h3>Regulatory Compliance</h3>
              </div>
              <div className="detail-item">
                <span className="label">Member of:</span>
                <span className="value">The Property Redress Scheme</span>
              </div>
              <div className="detail-item">
                <span className="label">AML Supervised by:</span>
                <span className="value">HM Revenue & Customs (HMRC)</span>
              </div>
              <div className="detail-item">
                <span className="label">Data Protection:</span>
                <span className="value">Registered with Information Commissioner's Office</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="professional-standards">
        <div className="container">
          <h2>Professional Standards</h2>
          <div className="standards-grid">
            <div className="standard-item">
              <div className="standard-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
              <h4>Legal Expertise</h4>
              <p>27 years' experience as a commercial solicitor informs our approach to documentation and risk assessment.</p>
            </div>
            <div className="standard-item">
              <div className="standard-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
              <h4>Regulatory Awareness</h4>
              <p>Maintained compliance with all relevant property, financial services, and data protection regulations.</p>
            </div>
            <div className="standard-item">
              <div className="standard-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
              <h4>Client Money Protection</h4>
              <p>The company does not hold client money, eliminating associated risks and regulatory requirements.</p>
            </div>
            <div className="standard-item">
              <div className="standard-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              </div>
              <h4>Transparent Operations</h4>
              <p>All fees, potential conflicts, and material information disclosed in writing before engagement.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="disclaimers-section">
        <div className="container">
          <div className="disclaimer-box">
            <h3>Important Disclaimers</h3>
            <div className="disclaimer-content">
              <div className="disclaimer-item">
                <strong>Not Financial Advisers:</strong>
                <p>
                  60 Property Ltd does not provide financial, investment, legal, or tax advice. All investors 
                  must obtain independent professional advice appropriate to their circumstances.
                </p>
              </div>
              <div className="disclaimer-item">
                <strong>Not Estate Agents:</strong>
                <p>
                  We are not estate agents or solicitors. Our role is limited to identifying and structuring 
                  investment opportunities for introduction to suitable investors.
                </p>
              </div>
              <div className="disclaimer-item">
                <strong>Independent Assessment Required:</strong>
                <p>
                  Investors are responsible for carrying out their own due diligence, ensuring mortgage and 
                  lender consent, and compliance with all relevant laws and regulations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="documentation-section">
        <div className="container">
          <div className="documentation-content">
            <h2>Additional Documentation</h2>
            <p className="documentation-intro">
              Further documentation is available on request to support investor due diligence and compliance requirements.
            </p>
            <div className="documentation-list">
              <div className="doc-item">
                <span className="doc-icon">→</span>
                <span>Company registration documents</span>
              </div>
              <div className="doc-item">
                <span className="doc-icon">→</span>
                <span>Professional indemnity insurance details</span>
              </div>
              <div className="doc-item">
                <span className="doc-icon">→</span>
                <span>Complaints procedure documentation</span>
              </div>
              <div className="doc-item">
                <span className="doc-icon">→</span>
                <span>Data protection and privacy policies</span>
              </div>
              <div className="doc-item">
                <span className="doc-icon">→</span>
                <span>Anti-money laundering procedures</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProfessionalInfo
