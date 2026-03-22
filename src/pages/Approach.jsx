import './Approach.css'

function Approach() {
  return (
    <div className="approach">
      <section className="page-hero">
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80" alt="Investment approach" />
        </div>
        <div className="container">
          <div className="hero-content">
            <h1>Our Approach</h1>
          </div>
        </div>
      </section>

      <section className="approach-intro-section">
        <div className="container">
          <p className="approach-lead">
            Residential property outcomes are determined less by identifying opportunities and more by controlling 
            risk within them.
          </p>
          <p className="approach-statement">
            Our role is to structure acquisitions so they remain viable beyond favourable conditions.
          </p>
        </div>
      </section>

      <section className="decision-framework">
        <div className="container">
          <h2>Decision Framework</h2>
          <p className="framework-intro">
            Each acquisition proceeds only where three elements align:
          </p>
          
          <div className="framework-grid">
            <div className="framework-card">
              <h3>Structural Position</h3>
              <p>
                Clear legal title, acceptable covenant exposure and appropriate regulatory use.
              </p>
            </div>
            
            <div className="framework-card">
              <h3>Financial Resilience</h3>
              <p>
                Sustainable performance under interest rate movement, cost variation and letting fluctuation.
              </p>
            </div>
            
            <div className="framework-card">
              <h3>Operational Practicality</h3>
              <p>
                A management model capable of consistent execution over time.
              </p>
            </div>
          </div>
          
          <p className="framework-conclusion">
            If any one of these elements is uncertain, the acquisition is not progressed.
          </p>
        </div>
      </section>

      <section className="underwriting-section">
        <div className="container">
          <h2>Underwriting Philosophy</h2>
          <p className="underwriting-lead">
            We prioritise durability over projection.
          </p>
          
          <div className="underwriting-content">
            <p className="underwriting-intro">Key considerations typically include:</p>
            <ul className="underwriting-list">
              <li>Evidence-based rental demand</li>
              <li>Margin against financing cost change</li>
              <li>Realistic refurbishment scope</li>
              <li>Conservative valuation assumptions</li>
              <li>Exit optionality rather than dependency</li>
            </ul>
            <p className="underwriting-emphasis">
              Forecast performance is less important than resilience of outcome.
            </p>
          </div>
        </div>
      </section>

      <section className="discipline-section">
        <div className="container">
          <h2>Acquisition Discipline</h2>
          <p className="discipline-text">
            We do not operate a volume model.
          </p>
          <p className="discipline-text">
            Projects are pursued selectively and introduced only where suitable for a specific capital partner profile.
          </p>
          <p className="discipline-text">
            The objective is familiarity with investor requirements rather than continual distribution.
          </p>
        </div>
      </section>

      <section className="role-section">
        <div className="container">
          <h2>Role of the Firm</h2>
          <p className="role-lead">
            60 Property Ltd operates as a structuring counterparty within the acquisition process.
          </p>
          
          <div className="role-grid">
            <div className="role-item">
              <h4>Legal scrutiny</h4>
              <p>Title examination, covenant analysis and regulatory compliance review</p>
            </div>
            <div className="role-item">
              <h4>Transaction coordination</h4>
              <p>Structured acquisition process with appropriate documentation and oversight</p>
            </div>
            <div className="role-item">
              <h4>Practical operational oversight</h4>
              <p>Active property operations informing realistic execution assessment</p>
            </div>
          </div>
          
          <p className="role-conclusion">
            This reduces the separation between analysis and execution that often creates avoidable risk within 
            residential investment.
          </p>
        </div>
      </section>

      <section className="responsibility-section">
        <div className="container">
          <h2>Investor Responsibility</h2>
          <div className="responsibility-content">
            <p className="responsibility-statement">
              We do not provide investment advice.
            </p>
            <p className="responsibility-text">
              Investors must undertake their own independent legal and financial assessment prior to proceeding. 
              All information provided is intended to assist that process, not replace it.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Approach
