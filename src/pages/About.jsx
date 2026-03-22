import './About.css'

function About() {
  return (
    <div className="about">
      <section className="page-hero">
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80" alt="About 60 Property Ltd" />
        </div>
        <div className="container">
          <div className="hero-content">
            <h1>About 60 Property Ltd</h1>
            <p className="hero-subtitle">
              Governance-led residential investment across the North West corridor
            </p>
          </div>
        </div>
      </section>

      <section className="about-overview">
        <div className="container">
          <div className="overview-content">
            <p className="lead-statement">
              60 Property Ltd is a governance-led residential investment firm operating across the North West corridor, 
              integrating active property operations with 27 years' experience as a commercial solicitor.
            </p>
            
            <div className="approach-grid">
              <div className="approach-item">
                <div className="approach-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <h3>Legal Foundation</h3>
                <p>
                  27 years of commercial solicitor experience informs our approach to structure, 
                  documentation and risk assessment.
                </p>
              </div>
              
              <div className="approach-item">
                <div className="approach-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9,22 9,12 15,12 15,22"/>
                  </svg>
                </div>
                <h3>Active Operations</h3>
                <p>
                  Direct property operations provide practical insight into management realities 
                  and operational sustainability.
                </p>
              </div>
              
              <div className="approach-item">
                <div className="approach-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12,6 12,12 16,14"/>
                  </svg>
                </div>
                <h3>Long-term Focus</h3>
                <p>
                  Emphasis on disciplined capital deployment and sustained relationships 
                  rather than transactional volume.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="philosophy-section">
        <div className="container">
          <div className="philosophy-content">
            <h2>Our Philosophy</h2>
            <div className="philosophy-grid">
              <div className="philosophy-item">
                <h4>Disciplined Capital Deployment</h4>
                <p>
                  The intention is not volume acquisition but disciplined capital deployment across 
                  repeat relationships. Each opportunity undergoes rigorous assessment before introduction.
                </p>
              </div>
              <div className="philosophy-item">
                <h4>Structural Emphasis</h4>
                <p>
                  This combination of legal expertise and operational experience shapes our approach — 
                  emphasis on structure, documentation and realistic execution over optimistic projection.
                </p>
              </div>
              <div className="philosophy-item">
                <h4>Selective Relationships</h4>
                <p>
                  We work primarily with investors and professional introducers who value consistency, 
                  transparency and longevity over transactional interactions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2>Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-number">01</div>
              <h3>Conservative Underwriting</h3>
              <p>
                Prioritising durability over projection, with realistic assumptions and proper 
                contingency provision in all assessments.
              </p>
            </div>
            <div className="value-card">
              <div className="value-number">02</div>
              <h3>Contractual Scrutiny</h3>
              <p>
                Thorough legal review of all documentation, covenants, and obligations before 
                any opportunity is presented to investors.
              </p>
            </div>
            <div className="value-card">
              <div className="value-number">03</div>
              <h3>Regulatory Awareness</h3>
              <p>
                Maintaining current knowledge of regulatory requirements and ensuring all 
                opportunities meet compliance standards.
              </p>
            </div>
            <div className="value-card">
              <div className="value-number">04</div>
              <h3>Operational Realism</h3>
              <p>
                Assessment based on practical management realities rather than theoretical 
                best-case scenarios or market optimism.
              </p>
            </div>
            <div className="value-card">
              <div className="value-number">05</div>
              <h3>Transparency</h3>
              <p>
                Clear disclosure of all fees, potential conflicts, and material information 
                relevant to investment decisions.
              </p>
            </div>
            <div className="value-card">
              <div className="value-number">06</div>
              <h3>Long-term Resilience</h3>
              <p>
                Focus on capital preservation and sustainable performance across market 
                cycles rather than short-term gains.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="region-section">
        <div className="container">
          <div className="region-content">
            <h2>Operating Region</h2>
            <div className="region-grid">
              <div className="region-text">
                <h3>Chester–Manchester Corridor</h3>
                <p className="region-description">
                  Our focus on the Chester–Manchester corridor reflects a deliberate strategy of 
                  geographic concentration, enabling detailed market knowledge and operational efficiency.
                </p>
                <ul className="region-benefits">
                  <li>Deep local market understanding</li>
                  <li>Established professional networks</li>
                  <li>Efficient property management oversight</li>
                  <li>Strong rental demand fundamentals</li>
                  <li>Diverse opportunity types</li>
                </ul>
              </div>
              <div className="region-stats">
                <div className="stat-box">
                  <div className="stat-label">Primary Region</div>
                  <div className="stat-value">North West England</div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">Operating Corridor</div>
                  <div className="stat-value">Chester–Manchester</div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">Market Focus</div>
                  <div className="stat-value">Residential Investment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
