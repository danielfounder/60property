import './Privacy.css'

function Privacy() {
  return (
    <div className="privacy">
      <section className="page-header">
        <div className="container">
          <h1>Privacy Policy</h1>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="privacy-content">
            <div className="privacy-section">
              <div className="section-number">01</div>
              <h2>Introduction</h2>
              <p>
                60 Property Limited respects your privacy and is committed to protecting your personal data.
              </p>
              <div className="ico-registration">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <p>We are registered with the ICO under number: <strong>ZC086925</strong></p>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-number">02</div>
              <h2>Data We Collect</h2>
              <p>We may collect:</p>
              <ul className="data-list">
                <li>Name, address, email, phone number</li>
                <li>Proof of ID and address</li>
                <li>Financial or property-related information</li>
              </ul>
            </div>

            <div className="privacy-section">
              <div className="section-number">03</div>
              <h2>How We Use Your Data</h2>
              <p>Your data is used to:</p>
              <div className="usage-grid">
                <div className="usage-item">
                  <div className="usage-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <p>Provide property sourcing and rental services</p>
                </div>
                <div className="usage-item">
                  <div className="usage-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <p>Comply with legal and regulatory obligations</p>
                </div>
                <div className="usage-item">
                  <div className="usage-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <p>Communicate with you</p>
                </div>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-number">04</div>
              <h2>Legal Basis</h2>
              <p>Data is processed under:</p>
              <div className="legal-basis-grid">
                <div className="basis-item">
                  <h4>Contractual Necessity</h4>
                  <p>Processing necessary for the performance of a contract</p>
                </div>
                <div className="basis-item">
                  <h4>Legal Obligation</h4>
                  <p>Processing necessary to comply with legal requirements</p>
                </div>
                <div className="basis-item">
                  <h4>Legitimate Interest</h4>
                  <p>Processing necessary for legitimate business interests</p>
                </div>
              </div>
            </div>

            <div className="privacy-section highlight">
              <div className="section-number">05</div>
              <h2>Data Sharing</h2>
              <p>We may share data with:</p>
              <ul className="sharing-list">
                <li>Solicitors</li>
                <li>Letting agents</li>
                <li>Compliance providers</li>
                <li>Regulatory bodies where required</li>
              </ul>
              <p className="no-sell-notice">
                <strong>We do not sell personal data.</strong>
              </p>
            </div>

            <div className="privacy-section">
              <div className="section-number">06</div>
              <h2>Data Retention</h2>
              <p>
                Data is retained only as long as necessary and in line with legal requirements.
              </p>
              <div className="retention-info">
                <p>
                  We review data retention periods regularly to ensure we only keep data for as long as required 
                  for the purposes for which it was collected or as required by law.
                </p>
              </div>
            </div>

            <div className="privacy-section">
              <div className="section-number">07</div>
              <h2>Your Rights</h2>
              <p>You have the right to:</p>
              <div className="rights-grid">
                <div className="right-item">
                  <div className="right-icon">→</div>
                  <div className="right-content">
                    <h4>Access Your Data</h4>
                    <p>Request a copy of the personal data we hold about you</p>
                  </div>
                </div>
                <div className="right-item">
                  <div className="right-icon">→</div>
                  <div className="right-content">
                    <h4>Request Correction</h4>
                    <p>Ask us to correct inaccurate or incomplete data</p>
                  </div>
                </div>
                <div className="right-item">
                  <div className="right-icon">→</div>
                  <div className="right-content">
                    <h4>Request Erasure</h4>
                    <p>Request deletion of your data (where applicable)</p>
                  </div>
                </div>
                <div className="right-item">
                  <div className="right-icon">→</div>
                  <div className="right-content">
                    <h4>Lodge a Complaint</h4>
                    <p>Contact the ICO if you have concerns about data processing</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="privacy-section contact-section">
              <div className="section-number">08</div>
              <h2>Contact</h2>
              <p>For any privacy-related queries or to exercise your rights, please contact us:</p>
              <div className="contact-box">
                <div className="contact-method">
                  <strong>Email:</strong>
                  <a href="mailto:enquires@60property.co.uk">enquires@60property.co.uk</a>
                </div>
              </div>
            </div>

            <div className="privacy-footer">
              <p className="footer-note">
                This Privacy Policy is reviewed regularly and updated as necessary to ensure compliance with current 
                data protection legislation.
              </p>
              <p className="footer-note">
                Last updated: {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long' })}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Privacy
