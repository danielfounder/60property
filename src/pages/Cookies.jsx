import './Cookies.css'

function Cookies() {
  return (
    <div className="cookies">
      <section className="page-header">
        <div className="container">
          <h1>Cookie Policy</h1>
          <p className="header-subtitle">60 Property Limited</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="cookies-content">
            <div className="last-updated">
              Last updated: February 2026
            </div>

            <div className="cookies-section">
              <div className="section-number">01</div>
              <h2>Introduction</h2>
              <p>
                This Cookie Policy explains how 60 Property Limited ("we", "us", "our") uses cookies and similar 
                technologies when you visit this website.
              </p>
              <p>
                It should be read alongside our Privacy Policy, which explains how we process personal data more broadly.
              </p>
            </div>

            <div className="cookies-section">
              <div className="section-number">02</div>
              <h2>What Are Cookies?</h2>
              <p>
                Cookies are small text files placed on your device when you visit a website. They help the website 
                function correctly and may provide information about how the site is used.
              </p>
              <div className="info-box">
                <p>
                  <strong>Cookies do not give us access to your computer or device beyond the data you choose to share.</strong>
                </p>
              </div>
            </div>

            <div className="cookies-section">
              <div className="section-number">03</div>
              <h2>Types of Cookies We Use</h2>
              <p className="section-intro">
                Given the nature of this website, cookie usage is limited.
              </p>

              <div className="cookie-type">
                <h3>(a) Strictly Necessary Cookies</h3>
                <p>
                  These cookies are essential for the website to function properly. They may include:
                </p>
                <ul className="cookie-list">
                  <li>Session cookies</li>
                  <li>Security and performance cookies</li>
                  <li>Basic load-balancing functionality</li>
                </ul>
                <div className="consent-notice">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="16" x2="12" y2="12"/>
                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                  </svg>
                  <p>
                    Without these cookies, the website may not operate correctly.<br/>
                    <strong>These cookies do not require consent.</strong>
                  </p>
                </div>
              </div>

              <div className="cookie-type">
                <h3>(b) Analytics Cookies (If enabled)</h3>
                <p>
                  We may use basic analytics tools to understand how visitors use the website. This helps us improve 
                  structure and usability.
                </p>
                <p>Information collected may include:</p>
                <div className="analytics-grid">
                  <div className="analytics-item">IP address (anonymised where possible)</div>
                  <div className="analytics-item">Browser type</div>
                  <div className="analytics-item">Device type</div>
                  <div className="analytics-item">Pages visited</div>
                  <div className="analytics-item">Time spent on pages</div>
                  <div className="analytics-item">Referral source</div>
                </div>
                <p className="analytics-note">
                  This data is aggregated and is not used to identify individuals.
                </p>
                <div className="consent-notice consent-required">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  <p>
                    <strong>Analytics cookies are only used where consent has been provided via the cookie banner.</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="cookies-section">
              <div className="section-number">04</div>
              <h2>Information Collected via Contact Forms</h2>
              <p>
                When you submit an enquiry via the website, we collect the information you choose to provide, which may include:
              </p>
              <div className="form-data-grid">
                <div className="form-data-item">
                  <div className="data-icon">→</div>
                  <p>Name</p>
                </div>
                <div className="form-data-item">
                  <div className="data-icon">→</div>
                  <p>Email address</p>
                </div>
                <div className="form-data-item">
                  <div className="data-icon">→</div>
                  <p>Capital allocation range</p>
                </div>
                <div className="form-data-item">
                  <div className="data-icon">→</div>
                  <p>Investment objectives</p>
                </div>
                <div className="form-data-item">
                  <div className="data-icon">→</div>
                  <p>Other contextual information</p>
                </div>
              </div>
              <p>We also record:</p>
              <ul className="technical-list">
                <li>IP address</li>
                <li>Date and time of submission</li>
              </ul>
              <p>
                This information is collected for security, fraud prevention and record-keeping purposes.
              </p>
              <div className="important-note">
                <strong>Form data is not collected via cookies but through direct submission by you.</strong>
              </div>
            </div>

            <div className="cookies-section highlight">
              <div className="section-number">05</div>
              <h2>What We Do Not Use</h2>
              <p>We do not use:</p>
              <div className="not-used-grid">
                <div className="not-used-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                  </svg>
                  <p>Advertising cookies</p>
                </div>
                <div className="not-used-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                  </svg>
                  <p>Behavioural profiling tools</p>
                </div>
                <div className="not-used-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                  </svg>
                  <p>Social media tracking pixels</p>
                </div>
                <div className="not-used-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                  </svg>
                  <p>Third-party marketing cookies</p>
                </div>
                <div className="not-used-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                  </svg>
                  <p>Automated decision-making tools</p>
                </div>
              </div>
              <p className="clarification">
                The website is informational in nature and does not rely on targeted marketing technologies.
              </p>
            </div>

            <div className="cookies-section">
              <div className="section-number">06</div>
              <h2>Managing Cookies</h2>
              <p>
                When you first visit the website, you may be presented with a cookie consent notice.
              </p>
              <p>You can:</p>
              <div className="management-options">
                <div className="option-item">
                  <div className="option-icon">✓</div>
                  <p>Accept analytics cookies</p>
                </div>
                <div className="option-item">
                  <div className="option-icon">✓</div>
                  <p>Reject non-essential cookies</p>
                </div>
                <div className="option-item">
                  <div className="option-icon">✓</div>
                  <p>Adjust browser settings to block cookies</p>
                </div>
              </div>
              <p className="browser-note">
                Most web browsers allow you to control cookies through their settings. Please note that disabling 
                strictly necessary cookies may affect site functionality.
              </p>
            </div>

            <div className="cookies-section">
              <div className="section-number">07</div>
              <h2>Data Protection</h2>
              <p>
                IP addresses and limited usage data are processed under the lawful basis of legitimate interests, namely:
              </p>
              <div className="protection-grid">
                <div className="protection-item">
                  <h4>Maintaining website security</h4>
                  <p>Protecting against unauthorized access and malicious activity</p>
                </div>
                <div className="protection-item">
                  <h4>Preventing misuse</h4>
                  <p>Detecting and preventing fraudulent submissions</p>
                </div>
                <div className="protection-item">
                  <h4>Improving website structure</h4>
                  <p>Understanding how visitors navigate and use the site</p>
                </div>
              </div>
              <p className="policy-reference">
                Personal data submitted through the contact form is processed in accordance with our Privacy Policy.
              </p>
            </div>

            <div className="cookies-section">
              <div className="section-number">08</div>
              <h2>Changes to This Policy</h2>
              <p>
                We may update this Cookie Policy from time to time to reflect changes in technology or regulation. 
                The latest version will always be available on this page.
              </p>
            </div>

            <div className="cookies-section contact-section">
              <div className="section-number">09</div>
              <h2>Contact</h2>
              <p>If you have any questions regarding this Cookie Policy, please contact:</p>
              <div className="contact-box">
                <div className="contact-details">
                  <p><strong>60 Property Limited</strong></p>
                  <p>71-75 Shelton Street, Covent Garden</p>
                  <p>London WC2H 9JQ</p>
                  <p className="contact-email">
                    Email: <a href="mailto:enquires@60property.co.uk">enquires@60property.co.uk</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Cookies
