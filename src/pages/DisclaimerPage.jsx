import React from 'react'
import { FiAlertCircle, FiArrowLeft } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import AnnouncementBar from '../components/AnnouncementBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './DisclaimerPage.css'

const DisclaimerPage = () => (
  <div className="disclaimer-page">
    <AnnouncementBar />
    <Navbar />
    <main className="disclaimer-main">
      <div className="disclaimer-container">
        <Link to="/" className="disclaimer-back"><FiArrowLeft /> Back to home</Link>
        <header className="disclaimer-header">
          <span className="disclaimer-icon"><FiAlertCircle /></span>
          <span className="disclaimer-eyebrow">ACTIVE CORE HERBS</span>
          <h1>Disclaimer</h1>
          <p>Please read this carefully before using any Active Core Herbs product.</p>
        </header>

        <article className="disclaimer-content">
          <section><h2>Dietary supplement, not medicine</h2>
            <p>Our products are herbal dietary supplements. They are not medicines and are not intended to diagnose, treat, cure or prevent any disease. They are not a substitute for professional medical advice or treatment.</p>
          </section>
          <section><h2>Who can use it</h2>
            <p>Our products are meant for adults aged 18 and above. They are not for children. Keep out of reach of children.</p>
          </section>
          <section><h2>Talk to your doctor first</h2>
            <p>If you have a medical condition, take regular medication, are pregnant or breastfeeding, or have an upcoming surgery, please consult a qualified doctor before use. Stop using the product and seek medical help if you notice any discomfort or adverse reaction.</p>
          </section>
          <section><h2>Results vary</h2>
            <p>Results differ from person to person depending on age, body type, lifestyle, diet and overall health. We do not guarantee any specific result.</p>
          </section>
          <section><h2>Information is for education only</h2>
            <p>Everything on this website is for general information only. It is not medical advice. Statements on this website have not been evaluated to diagnose or treat any condition.</p>
          </section>
          <section><h2>Your responsibility</h2>
            <p>By buying or using our products, you confirm that you have read and understood this disclaimer, and you use the product at your own responsibility, following the label directions.</p>
          </section>
          <section className="disclaimer-contact">
            <p>For questions, contact us at <a href="mailto:care@activecoreherbs.com">care@activecoreherbs.com</a> or <a href="tel:+916269463325">+91 62694 63325</a>.</p>
          </section>
        </article>
      </div>
    </main>
    <Footer />
  </div>
)

export default DisclaimerPage
