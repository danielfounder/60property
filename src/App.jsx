import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Approach from './pages/Approach'
import Opportunities from './pages/Opportunities'
import About from './pages/About'
import ProfessionalInfo from './pages/ProfessionalInfo'
import Contact from './pages/Contact'
import Terms from './pages/Terms'
import Complaints from './pages/Complaints'
import AMLPolicy from './pages/AMLPolicy'
import Privacy from './pages/Privacy'
import Cookies from './pages/Cookies'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/approach" element={<Approach />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/about" element={<About />} />
          <Route path="/professional-information" element={<ProfessionalInfo />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/aml-policy" element={<AMLPolicy />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/cookie-policy" element={<Cookies />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
