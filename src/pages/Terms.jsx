import './Terms.css'

function Terms() {
  return (
    <div className="terms">
      <section className="page-header">
        <div className="container">
          <h1>Terms & Conditions</h1>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="terms-content">
            <div className="term-section">
              <div className="term-number">01</div>
              <h2>About Us</h2>
              <p>
                60 Property Limited provides property deal sourcing and rental services. We are not estate 
                agents nor solicitors. Our services are limited to identifying and structuring residential 
                investment opportunities for introduction to suitable investors.
              </p>
            </div>

            <div className="term-section">
              <div className="term-number">02</div>
              <h2>Our Services</h2>
              <p>Services may include:</p>
              <ul className="term-list">
                <li>Identifying and introducing property investment opportunities</li>
                <li>Structuring residential acquisition proposals</li>
                <li>Negotiating rent-to-rent arrangements</li>
                <li>Facilitating contractor lets and operational agreements</li>
                <li>Providing market analysis and comparable evidence</li>
              </ul>
            </div>

            <div className="term-section">
              <div className="term-number">03</div>
              <h2>No Financial or Legal Advice</h2>
              <p>
                We do not provide financial, investment, legal, or tax advice. All clients and investors 
                must obtain independent professional advice appropriate to their circumstances before making 
                any investment decisions or entering into any agreements.
              </p>
              <p className="term-emphasis">
                Independent advice should be sought from qualified professionals including solicitors, 
                financial advisers, and tax specialists as appropriate.
              </p>
            </div>

            <div className="term-section">
              <div className="term-number">04</div>
              <h2>Fees</h2>
              <p>
                Fees will be agreed in writing before any service is provided. Our fee structure varies 
                by project complexity and may include:
              </p>
              <ul className="term-list">
                <li>Fixed sourcing fees for straightforward acquisitions</li>
                <li>Percentage-based acquisition fees for larger transactions</li>
                <li>Arrangement fees for structured opportunities</li>
              </ul>
              <p>
                Fees are non-refundable once a service has been delivered. All fees and potential conflicts 
                are disclosed in full before engagement.
              </p>
            </div>

            <div className="term-section">
              <div className="term-number">05</div>
              <h2>Client Responsibilities</h2>
              <p>Clients and investors are responsible for:</p>
              <ul className="term-list">
                <li>Carrying out their own comprehensive due diligence</li>
                <li>Ensuring mortgage, insurance, and lender consent where applicable</li>
                <li>Compliance with all relevant laws, regulations, and planning requirements</li>
                <li>Obtaining independent professional advice before commitment</li>
                <li>Verifying all information provided and conducting independent assessment</li>
                <li>Understanding and accepting all risks associated with property investment</li>
              </ul>
            </div>

            <div className="term-section">
              <div className="term-number">06</div>
              <h2>Limitation of Liability</h2>
              <p>
                Our liability is limited to the fees paid for the specific service provided. We are not 
                liable for indirect, consequential, or special losses including but not limited to:
              </p>
              <ul className="term-list">
                <li>Loss of profit or rental income</li>
                <li>Loss of business opportunity</li>
                <li>Property value fluctuations</li>
                <li>Market condition changes</li>
                <li>Financing or refinancing difficulties</li>
              </ul>
              <p>
                Nothing in these terms excludes or limits liability for death or personal injury caused 
                by negligence, fraud, or fraudulent misrepresentation.
              </p>
            </div>

            <div className="term-section">
              <div className="term-number">07</div>
              <h2>Complaints</h2>
              <p>
                Complaints are handled in accordance with our Complaints Procedure. We are members of 
                The Property Redress Scheme, providing independent dispute resolution.
              </p>
              <p>
                Complaints should be submitted in writing and will be acknowledged within 3 working days, 
                with full response provided within 15 working days where possible.
              </p>
            </div>

            <div className="term-section">
              <div className="term-number">08</div>
              <h2>Data Protection</h2>
              <p>
                We are registered with the Information Commissioner's Office and comply with all applicable 
                data protection legislation. Personal data is processed in accordance with our Privacy Policy.
              </p>
            </div>

            <div className="term-section">
              <div className="term-number">09</div>
              <h2>Governing Law</h2>
              <p>
                These terms are governed by English law, and disputes are subject to the exclusive 
                jurisdiction of English courts.
              </p>
            </div>
          </div>
          
          <div className="terms-footer">
            <p>Last updated: {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p>For questions regarding these terms, please contact us through our Contact page.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Terms
