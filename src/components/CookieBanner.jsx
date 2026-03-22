import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './CookieBanner.css'

function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent')
    if (!cookieConsent) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="cookie-banner">
      <div className="cookie-banner-content">
        <div className="cookie-banner-text">
          <strong>Cookie Notice</strong>
          <span className="cookie-banner-message">
            This website uses limited essential cookies to ensure proper functionality and security. 
            We do not use advertising or behavioural tracking technologies.
          </span>
          <Link to="/cookie-policy" className="cookie-policy-link">
            See our Cookie Policy for further information.
          </Link>
        </div>
        <button onClick={handleAccept} className="cookie-banner-button">
          OK
        </button>
      </div>
    </div>
  )
}

export default CookieBanner
