import { Link } from 'react-router-dom'
import Button from '../components/Button'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-image">
          <img src="/1-3.jpg" alt="Chester-Manchester corridor" />
        </div>
        <div className="container hero-content">
          <h1 className="hero-headline">Governance-Led Residential Investment</h1>
          <p className="hero-subheadline">
            Structured acquisitions designed to perform under scrutiny, not assumption.
          </p>
          <p className="hero-support">
            We structure residential property investments across the Chester–Manchester corridor for investors allocating £150,000+ per acquisition cycle.
          </p>
          <Link to="/contact">
            <Button variant="secondary">Request an Introductory Conversation</Button>
          </Link>
        </div>
      </section>

      <section className="governance">
        <div className="container">
          <h2>Why Governance Matters</h2>
          <p className="governance-lead">
            Residential property performance increasingly depends on structure rather than selection.
          </p>
          <p className="governance-text">
            Financing terms, regulatory positioning and operational sustainability now determine outcomes as much as yield. 
            Projects that rely solely on optimistic assumptions rarely remain resilient.
          </p>
          <p className="governance-distinction">
            60 Property Ltd integrates legal structuring and active operational oversight within the same acquisition 
            process — reducing the gap between analysis and execution.
          </p>
          <p className="governance-focus">
            Our focus is durability of outcome, not velocity of transaction.
          </p>
        </div>
      </section>

      <section className="risk-control">
        <div className="container">
          <h2>How Risk Is Controlled</h2>
          <p className="risk-intro">
            Each acquisition is assessed through two concurrent lenses:
          </p>
          
          <div className="risk-grid">
            <div className="risk-column">
              <h3>Legal & Structural Review</h3>
              <ul className="risk-list">
                <li>Title and covenant scrutiny</li>
                <li>Planning and regulatory position</li>
                <li>Contractual exposure analysis</li>
                <li>Funding structure assessment</li>
              </ul>
            </div>
            
            <div className="risk-column">
              <h3>Operational & Commercial Review</h3>
              <ul className="risk-list">
                <li>Evidence-based rental demand</li>
                <li>Realistic refurbishment scope</li>
                <li>Margin against rate movement</li>
                <li>Exit flexibility</li>
                <li>Management sustainability</li>
              </ul>
            </div>
          </div>
          
          <p className="risk-conclusion">
            If a project requires best-case conditions to perform, it is unlikely to be presented.
          </p>
        </div>
      </section>

      <section className="portfolio">
        <div className="container">
          <h2>Portfolio Construction</h2>
          <p className="portfolio-intro">
            We structure acquisitions across three primary asset categories, each serving a distinct role within 
            a balanced residential portfolio:
          </p>
          
          <div className="portfolio-grid">
            <div className="portfolio-card">
              <div className="portfolio-image">
                <img src="/3-1.jpg" alt="Income stability property" />
              </div>
              <h3>Income Stability Assets</h3>
              <p>
                High-quality Buy-to-Let properties supported by strong rental fundamentals and sustainable tenant demand.
              </p>
            </div>
            
            <div className="portfolio-card">
              <div className="portfolio-image">
                <img src="/3-2.jpg" alt="Value creation project" />
              </div>
              <h3>Value Creation Projects</h3>
              <p>
                Structured refurbishment and refinance acquisitions designed to enhance capital efficiency while 
                preserving downside protection.
              </p>
            </div>
            
            <div className="portfolio-card">
              <div className="portfolio-image">
                <img src="/3-3.jpg" alt="Operational yield property" />
              </div>
              <h3>Operational Yield Assets</h3>
              <p>
                High-cashflow HMOs assessed primarily on management sustainability rather than headline yield metrics.
              </p>
            </div>
          </div>
          
          <p className="portfolio-footer">
            Asset selection is determined by portfolio objective, not trend.
          </p>
        </div>
      </section>

      <section className="relationship">
        <div className="container">
          <h2>Relationship Model</h2>
          <div className="relationship-content">
            <p className="relationship-text">
              We operate a selective, relationship-led model with a limited number of capital partners.
            </p>
            <p className="relationship-text">
              We do not circulate mass-market acquisition lists. Projects are introduced discreetly where there 
              is strategic alignment.
            </p>
            <p className="relationship-text">
              We typically work with investors allocating £150,000+ per acquisition cycle, allowing appropriate 
              contingency provision and reduced leverage pressure — both essential to long-term capital resilience.
            </p>
            <p className="relationship-emphasis">
              We only proceed where incentives remain aligned throughout the lifecycle of the asset.
            </p>
          </div>
        </div>
      </section>

      <section className="about-home">
        <div className="container">
          <h2>About 60 Property Ltd</h2>
          <p className="about-lead">
            60 Property Ltd is a governance-led residential investment firm operating across the North West corridor.
          </p>
          <p className="about-text">
            The firm integrates active property operations with 27 years' experience in commercial legal practice. 
            This combination shapes the acquisition process — disciplined documentation, structural clarity and 
            operational realism.
          </p>
          <p className="about-text">
            The objective is not volume acquisition, but consistent capital deployment within repeat, well-understood 
            relationships.
          </p>
        </div>
      </section>

      <section className="professional-home">
        <div className="container">
          <h2>Professional Information</h2>
          <div className="professional-content">
            <p className="professional-company">
              <strong>60 Property Ltd</strong><br />
              Registered in England & Wales
            </p>
            <div className="professional-credentials">
              <p>Member – Property Redress Scheme</p>
              <p>AML Supervised – HMRC</p>
              <p>Registered – Information Commissioner's Office</p>
            </div>
            <p className="professional-note">
              The company does not hold client money.
            </p>
            <p className="professional-note">
              Further documentation available upon request.
            </p>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="container">
          <h2>Introductions</h2>
          <p className="closing-text">
            We respond to introductions where there appears to be a suitable strategic fit.
          </p>
          <p className="closing-subtext">
            If you are allocating capital into structured North West residential acquisitions and value governance 
            alongside yield, you are welcome to make contact.
          </p>
          <Link to="/contact">
            <Button>Request an Introductory Conversation</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
