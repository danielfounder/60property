import './AMLPolicy.css'

function AMLPolicy() {
  return (
    <div className="aml-policy">
      <section className="page-header">
        <div className="container">
          <h1>Anti-Money Laundering (AML) Policy</h1>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="aml-content">
            <div className="aml-section">
              <div className="section-number">01</div>
              <h2>Policy Statement</h2>
              <p>
                60 Property Limited is committed to preventing money laundering and terrorist financing in accordance 
                with the Money Laundering Regulations 2017.
              </p>
            </div>

            <div className="aml-section">
              <div className="section-number">02</div>
              <h2>Scope</h2>
              <p>This policy applies to:</p>
              <ul className="scope-list">
                <li>Property deal sourcing</li>
                <li>Introductions between landlords, investors, and operators</li>
                <li>Rent-to-rent and contractor let arrangements</li>
              </ul>
            </div>

            <div className="aml-section">
              <div className="section-number">03</div>
              <h2>Risk Assessment</h2>
              <p>
                As a small, UK-based, single-director company, our overall AML risk is considered low to medium. 
                Higher risk may arise from:
              </p>
              <ul className="risk-list">
                <li>High-value transactions</li>
                <li>Overseas clients</li>
                <li>Complex ownership structures</li>
              </ul>
            </div>

            <div className="aml-section highlight">
              <div className="section-number">04</div>
              <h2>Customer Due Diligence (CDD)</h2>
              <p>Before entering into any agreement, we will obtain and verify:</p>
              <div className="cdd-requirements">
                <div className="cdd-item">
                  <div className="cdd-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <div className="cdd-content">
                    <h4>Photo ID</h4>
                    <p>Passport or driving licence</p>
                  </div>
                </div>
                <div className="cdd-item">
                  <div className="cdd-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                      <polyline points="9,22 9,12 15,12 15,22"/>
                    </svg>
                  </div>
                  <div className="cdd-content">
                    <h4>Proof of Address</h4>
                    <p>Utility bill or bank statement</p>
                  </div>
                </div>
                <div className="cdd-item">
                  <div className="cdd-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                    </svg>
                  </div>
                  <div className="cdd-content">
                    <h4>Company Documents</h4>
                    <p>Where applicable</p>
                  </div>
                </div>
              </div>
              <p className="enhanced-note">
                <strong>Enhanced Due Diligence</strong> will be applied where higher risk is identified.
              </p>
            </div>

            <div className="aml-section">
              <div className="section-number">05</div>
              <h2>Record Keeping</h2>
              <p>
                All AML records are retained for at least <strong>5 years</strong> in accordance with regulatory requirements.
              </p>
            </div>

            <div className="aml-section">
              <div className="section-number">06</div>
              <h2>Reporting Suspicious Activity</h2>
              <p>
                Any suspicious activity will be reported to the National Crime Agency (NCA) via a Suspicious Activity 
                Report (SAR).
              </p>
              <div className="reporting-info">
                <h4>National Crime Agency (NCA)</h4>
                <p>Suspicious Activity Reports are submitted through the NCA's secure reporting system in accordance with legal obligations.</p>
              </div>
            </div>

            <div className="aml-section">
              <div className="section-number">07</div>
              <h2>Responsibility</h2>
              <p>
                The Director of 60 Property Limited is the <strong>Nominated Officer</strong> responsible for AML compliance.
              </p>
            </div>

            <div className="aml-footer">
              <p className="footer-note">
                This policy is reviewed annually and updated as necessary to ensure compliance with current legislation 
                and regulatory guidance.
              </p>
              <p className="footer-note">
                60 Property Limited is supervised by HM Revenue & Customs (HMRC) for anti-money laundering purposes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AMLPolicy
