import React from 'react'
import { FiArrowLeft, FiShield } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import AnnouncementBar from '../components/AnnouncementBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './PrivacyPolicyPage.css'

const PrivacyPolicyPage = () => (
  <div className="privacy-policy-page">
    <AnnouncementBar />
    <Navbar />
    <main className="privacy-policy-main">
      <div className="privacy-policy-container">
        <Link to="/" className="privacy-policy-back"><FiArrowLeft /> Back to home</Link>
        <header className="privacy-policy-header">
          <span className="privacy-policy-icon"><FiShield /></span>
          <span className="privacy-policy-eyebrow">ACTIVE CORE HERBS</span>
          <h1>Privacy Policy</h1>
          <p>Last updated: 26 November 2026</p>
        </header>

        <article className="privacy-policy-content">
          <p>Active Core Herbs (&quot;we&quot;, &quot;us&quot;) operates activecoreherbs.com. This page explains what information we collect, why we collect it, and how we protect it. By using our website or placing an order, you agree to this policy.</p>

          <section><h2>What we collect</h2>
            <p><strong>Details you give us:</strong> name, phone number, email, delivery address, order details, and any messages you send us.</p>
            <p><strong>Account and comments:</strong> if you create an account or leave a comment, we store the details you enter, plus your IP address and browser information to prevent spam.</p>
            <p><strong>Automatic data:</strong> IP address, browser type, device and pages visited, collected through cookies.</p>
            <p>We do not ask for your medical history. Please do not share health details in public comments or reviews.</p>
          </section>

          <section><h2>How we use it</h2>
            <ul>
              <li>To confirm, ship and deliver your order</li>
              <li>To handle payments, refunds, returns and customer support</li>
              <li>To send order updates, and offers by SMS, WhatsApp, email or call (you can opt out anytime)</li>
              <li>To improve our website and prevent fraud or spam</li>
              <li>To follow legal and tax requirements</li>
            </ul>
          </section>

          <section><h2>Payments</h2>
            <p>Online payments (UPI etc.) are processed securely through Shiprocket and its payment partners. We never store your card or UPI PIN details. For Cash on Delivery, our consultant will call you to confirm your order.</p>
          </section>

          <section><h2>Who we share it with</h2>
            <p>We never sell your data. We share it only with:</p>
            <ul>
              <li>Shiprocket and its payment partners</li>
              <li>Courier partners, to deliver your order</li>
              <li>Website hosting, email and messaging service providers</li>
              <li>Authorities, if the law requires</li>
            </ul>
          </section>

          <section><h2>Cookies</h2>
            <p>We use cookies to keep you logged in, remember your cart, and make the website work properly. If you leave a comment, you can choose to save your name, email and website in cookies for one year. You can delete or block cookies in your browser settings, but some parts of the website may not work properly.</p>
          </section>

          <section><h2>Comments and profile picture</h2>
            <p>An anonymized version of your email (a hash) may be sent to Gravatar to check for a profile picture. Once your comment is approved, your picture is visible to the public next to it. Comments are kept so we can approve your future comments automatically.</p>
          </section>

          <section><h2>How long we keep your data</h2>
            <p>We keep order and billing records as long as the law requires. Marketing data is kept until you ask us to stop. You can ask us to delete your account data anytime.</p>
          </section>

          <section><h2>Your rights</h2>
            <p>You can ask us to show, correct or delete your personal data, or stop our marketing messages, anytime. Just contact us below. We may need to verify your identity first.</p>
          </section>

          <section><h2>Security</h2>
            <p>We use reasonable measures, including secure HTTPS connections, to protect your data. No online system is 100% secure, so we cannot guarantee absolute security.</p>
          </section>

          <section><h2>Children</h2>
            <p>Our products and website are for people 18 and above. We do not knowingly collect data from children.</p>
          </section>

          <section><h2>Changes</h2>
            <p>We may update this policy from time to time. The &quot;Last updated&quot; date above will change when we do.</p>
          </section>

          <section className="privacy-policy-contact"><h2>Contact us</h2>
            <p>For any questions, complaints or data requests:</p>
            <p><strong>Email:</strong> <a href="mailto:care@activecoreherbs.com">care@activecoreherbs.com</a></p>
            <p><strong>Phone/WhatsApp:</strong> <a href="tel:+916269463325">+91 62694 63325</a></p>
            <p><strong>Address:</strong> Market by Active Core Herbs, Nearby Balaji Mandir, Soni Building, Hatta, Madhya Pradesh – 470775</p>
          </section>
        </article>
      </div>
    </main>
    <Footer />
  </div>
)

export default PrivacyPolicyPage
