import './Complaints.css'

function Complaints() {
  return (
    <div className="complaints">
      <section className="page-header">
        <div className="container">
          <h1>Complaints Procedure</h1>
          <p className="company-info">60 Property Limited (Company Number: 16988271)</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="complaints-content">
            <div className="complaint-section">
              <div className="section-number">01</div>
              <h2>Our Commitment</h2>
              <p>
                60 Property Ltd is committed to providing a professional, transparent, and high-quality service always. 
                We take complaints seriously and see them as an opportunity to improve our service. This procedure 
                explains how you can raise a complaint and how we will handle it.
              </p>
            </div>

            <div className="complaint-section">
              <div className="section-number">02</div>
              <h2>How to Make a Complaint</h2>
              <p>
                If you are unhappy with any aspect of our service, please contact us as soon as possible so we can 
                try to resolve the issue promptly.
              </p>
              <p className="subsection-title">Complaints should be made in writing, either by email or letter:</p>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>Email:</strong>
                  <a href="mailto:enquires@60property.co.uk">enquires@60property.co.uk</a>
                </div>
                <div className="contact-item">
                  <strong>Post:</strong>
                  <span>60 Property Ltd, 71-75 Shelton Street, London WC2H 9JQ</span>
                </div>
              </div>
              <p className="subsection-title">Please include:</p>
              <ul className="requirement-list">
                <li>Your name and contact details</li>
                <li>The property address (if applicable)</li>
                <li>A clear description of the issue</li>
                <li>Any supporting information or documents</li>
              </ul>
            </div>

            <div className="complaint-section">
              <div className="section-number">03</div>
              <h2>Acknowledgement of Your Complaint</h2>
              <p>
                We will acknowledge your complaint in writing within <strong>5 working days</strong> of receipt.
              </p>
            </div>

            <div className="complaint-section">
              <div className="section-number">04</div>
              <h2>Investigation and Response</h2>
              <p>
                Your complaint will be investigated by the Director of 60 Property Ltd.
              </p>
              <p>
                We will provide a written response within <strong>15 working days</strong>, explaining our findings 
                and any proposed resolution.
              </p>
              <p>
                If the investigation is complex and requires more time, we will keep you informed and confirm when 
                you can expect a full response.
              </p>
            </div>

            <div className="complaint-section">
              <div className="section-number">05</div>
              <h2>Final Viewpoint Letter</h2>
              <p>
                If you remain dissatisfied after receiving our response, you may request a Final Viewpoint Letter. 
                This letter confirms our final position and explains your right to refer the matter to our redress scheme.
              </p>
            </div>

            <div className="complaint-section highlight">
              <div className="section-number">06</div>
              <h2>Independent Redress – Property Redress Scheme</h2>
              <p>
                If we cannot resolve your complaint to your satisfaction, you may refer the matter to the Property 
                Redress Scheme (PRS), of which we are a member.
              </p>
              <p>
                You must do this within <strong>6 months</strong> of the event occurring and no sooner than 
                <strong> 8 weeks</strong> after first raising your complaint with us.
              </p>
              <div className="redress-details">
                <h3>The Property Redress Scheme</h3>
                <p>7th Floor Corn Exchange</p>
                <p>55 Mark Lane, London, England, EC3R 7NE</p>
                <p>Website: <a href="https://www.propertyredress.co.uk" target="_blank" rel="noopener noreferrer">www.propertyredress.co.uk</a></p>
              </div>
            </div>

            <div className="complaint-section">
              <div className="section-number">07</div>
              <h2>Record Keeping</h2>
              <p>
                We will keep a written record of all complaints and the actions taken for a minimum of six years, 
                in line with regulatory requirements.
              </p>
            </div>

            <div className="complaint-section">
              <div className="section-number">08</div>
              <h2>Accessibility</h2>
              <p>
                If you require this Complaints Procedure in an alternative format or need assistance submitting a 
                complaint, please let us know and we will be happy to help.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Complaints
