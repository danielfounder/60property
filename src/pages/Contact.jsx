import { useState } from 'react'
import Button from '../components/Button'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    type: 'private-investor',
    allocation: '150k-250k',
    funding: 'capital-available',
    objective: 'long-term-income',
    geographic: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      
      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you for your introduction. We will respond where there appears to be a suitable strategic fit.'
        })
        setFormData({
          name: '',
          type: 'private-investor',
          allocation: '150k-250k',
          funding: 'capital-available',
          objective: 'long-term-income',
          geographic: '',
          message: ''
        })
        // Scroll to success message
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'There was an error submitting your form. Please try again.'
        })
      }
    } catch (error) {
      console.error('Error:', error)
      setSubmitStatus({
        type: 'error',
        message: 'Unable to submit form. Please check your connection and try again, or contact us directly at enquires@60property.co.uk'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact">
      <section className="page-header">
        <div className="container">
          <h1>Introductions</h1>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          {submitStatus && (
            <div className={`submit-status ${submitStatus.type}`}>
              <div className="status-icon">
                {submitStatus.type === 'success' ? '✓' : '!'}
              </div>
              <p>{submitStatus.message}</p>
            </div>
          )}
          
          <div className="contact-intro">
            <p className="intro-lead">
              60 Property Ltd works with a limited number of capital partners deploying £150,000+ per acquisition cycle.
            </p>
            <p className="intro-text">
              The purpose of this form is not to request information packs, but to establish whether a working 
              relationship is likely to be appropriate.
            </p>
            <p className="intro-text">
              We review each introduction and respond where there appears to be strategic alignment.
            </p>
          </div>

          <div className="before-submitting">
            <h2>Before Submitting</h2>
            <p className="before-intro">We are generally suitable for individuals or professional advisers who:</p>
            <ul className="suitability-list">
              <li>Are allocating capital into residential property as a structured investment</li>
              <li>Prefer measured deployment rather than frequent transactions</li>
              <li>Value downside protection alongside yield</li>
              <li>Are comfortable undertaking independent due diligence</li>
            </ul>
            <p className="before-note">
              If this does not reflect your approach, we may not be the right fit — and that is entirely understood.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="type">You are:</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="private-investor">Private investor</option>
                <option value="professional-adviser">Professional adviser / introducer</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="allocation">Typical capital allocation</label>
              <select
                id="allocation"
                name="allocation"
                value={formData.allocation}
                onChange={handleChange}
              >
                <option value="50k-150k">£50k–£150k</option>
                <option value="150k-250k">£150k–£250k</option>
                <option value="250k-500k">£250k–£500k</option>
                <option value="500k+">£500k+</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="funding">Funding position</label>
              <select
                id="funding"
                name="funding"
                value={formData.funding}
                onChange={handleChange}
              >
                <option value="capital-available">Capital available</option>
                <option value="finance-arranged">Finance arranged in principle</option>
                <option value="planning-allocation">Planning allocation</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="objective">Primary objective</label>
              <select
                id="objective"
                name="objective"
                value={formData.objective}
                onChange={handleChange}
              >
                <option value="long-term-income">Long-term income</option>
                <option value="capital-efficiency">Capital efficiency</option>
                <option value="balanced-portfolio">Balanced portfolio construction</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="geographic">Geographic interest (optional)</label>
              <input
                type="text"
                id="geographic"
                name="geographic"
                value={formData.geographic}
                onChange={handleChange}
                placeholder="e.g., Chester, Manchester, Warrington"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Please include any context helpful in understanding your investment approach."
              ></textarea>
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Introduction'}
            </Button>
          </form>

          <p className="form-footer">
            We respond where there appears to be a suitable strategic fit.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Contact
