import './Opportunities.css'

function Opportunities() {
  return (
    <div className="opportunities">
      <section className="page-hero">
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1920&q=80" alt="Investment opportunities" />
        </div>
        <div className="container">
          <div className="hero-content">
            <h1>Current Opportunities</h1>
            <p className="hero-subtitle">
              Structured residential investments for disciplined capital deployment
            </p>
          </div>
        </div>
      </section>

      <section className="role-section">
        <div className="container">
          <div className="role-content">
            <h2>Our Role</h2>
            <p className="lead-text">
              60 Property Ltd identifies and structures residential investment opportunities, introducing 
              them to suitable investors through a disciplined assessment process.
            </p>
            <div className="disclaimer-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <div>
                <strong>Important Notice:</strong> We are not financial advisers and do not provide investment 
                recommendations. Investors must carry out their own independent assessment and obtain professional advice.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="opportunities-section">
        <div className="container">
          <div className="section-header">
            <h2>Investment Categories</h2>
            <p className="section-subtitle">Three primary opportunity types aligned with different investment objectives</p>
          </div>
          
          <div className="opportunity-grid">
            <div className="opportunity-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9,22 9,12 15,12 15,22"/>
                </svg>
              </div>
              <h3>Income-Led Buy-to-Let</h3>
              <p className="card-description">
                Yield-focused acquisitions with strong rental comparables and resilient tenant demand.
              </p>
              <ul className="card-features">
                <li>Stable income generation</li>
                <li>Strong rental fundamentals</li>
                <li>Conservative underwriting</li>
                <li>Long-term hold strategy</li>
              </ul>
            </div>
            
            <div className="opportunity-card featured">
              <div className="featured-badge">Most Active</div>
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27,6.96 12,12.01 20.73,6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <h3>Refurbishment & Refinance (BRR)</h3>
              <p className="card-description">
                Value creation through controlled improvement and structured refinance planning.
              </p>
              <ul className="card-features">
                <li>Defined improvement scope</li>
                <li>Structured exit strategy</li>
                <li>Capital recycling potential</li>
                <li>Risk-managed execution</li>
              </ul>
            </div>
            
            <div className="opportunity-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <line x1="9" y1="3" x2="9" y2="21"/>
                  <line x1="15" y1="3" x2="15" y2="21"/>
                  <line x1="3" y1="9" x2="21" y2="9"/>
                  <line x1="3" y1="15" x2="21" y2="15"/>
                </svg>
              </div>
              <h3>Operational Assets (HMO)</h3>
              <p className="card-description">
                Cashflow-driven properties requiring ongoing management discipline and operational oversight.
              </p>
              <ul className="card-features">
                <li>Enhanced yield potential</li>
                <li>Active management required</li>
                <li>Regulatory compliance focus</li>
                <li>Operational sustainability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="documentation-section">
        <div className="container">
          <div className="documentation-grid">
            <div className="documentation-content">
              <h2>Investment Documentation</h2>
              <p className="intro-text">
                Each opportunity is presented with comprehensive documentation designed to support informed decision-making.
              </p>
              <p className="philosophy-text">
                We aim to provide clarity rather than persuasion, ensuring investors have access to all material 
                information required for independent assessment.
              </p>
            </div>
            
            <div className="documentation-list">
              <div className="doc-item">
                <div className="doc-icon">→</div>
                <div className="doc-content">
                  <h4>Acquisition Rationale</h4>
                  <p>Strategic justification and opportunity overview</p>
                </div>
              </div>
              <div className="doc-item">
                <div className="doc-icon">→</div>
                <div className="doc-content">
                  <h4>Comparable Evidence</h4>
                  <p>Market data and rental analysis</p>
                </div>
              </div>
              <div className="doc-item">
                <div className="doc-icon">→</div>
                <div className="doc-content">
                  <h4>Cost Analysis</h4>
                  <p>Detailed financial breakdown and projections</p>
                </div>
              </div>
              <div className="doc-item">
                <div className="doc-icon">→</div>
                <div className="doc-content">
                  <h4>Risk Considerations</h4>
                  <p>Identified risks and mitigation strategies</p>
                </div>
              </div>
              <div className="doc-item">
                <div className="doc-icon">→</div>
                <div className="doc-content">
                  <h4>Exit Overview</h4>
                  <p>Multiple exit routes and flexibility options</p>
                </div>
              </div>
              <div className="doc-item">
                <div className="doc-icon">→</div>
                <div className="doc-content">
                  <h4>Supporting Documentation</h4>
                  <p>Legal, planning, and compliance materials</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fees-section">
        <div className="container">
          <div className="fees-content">
            <h2>Fee Structure</h2>
            <p className="fees-intro">
              Our fee structure varies by project complexity and is disclosed in full before any commitment is required.
            </p>
            
            <div className="fees-grid">
              <div className="fee-option">
                <h4>Fixed Sourcing Fee</h4>
                <p>Predetermined fee agreed at project outset, providing cost certainty for straightforward acquisitions.</p>
              </div>
              <div className="fee-option">
                <h4>Percentage-Based Fee</h4>
                <p>Acquisition fee calculated as a percentage of purchase price, typically for larger or more complex transactions.</p>
              </div>
            </div>
            
            <div className="fees-disclosure">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <p>
                <strong>Transparency Commitment:</strong> We do not retain hidden interests in transactions. 
                All fees and potential conflicts are disclosed in writing before engagement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Opportunities
