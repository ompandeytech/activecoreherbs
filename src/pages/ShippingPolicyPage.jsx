import React from 'react'
import { FiArrowLeft, FiTruck } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import AnnouncementBar from '../components/AnnouncementBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ShippingPolicyPage.css'

const ShippingPolicyPage = () => (
  <div className="shipping-policy-page">
    <AnnouncementBar />
    <Navbar />
    <main className="shipping-policy-main">
      <div className="shipping-policy-container">
        <Link to="/" className="shipping-policy-back"><FiArrowLeft /> Back to home</Link>
        <header className="shipping-policy-header">
          <span className="shipping-policy-icon"><FiTruck /></span>
          <span className="shipping-policy-eyebrow">ACTIVE CORE HERBS</span>
          <h1>Shipping Policy</h1>
          <p>Last updated: 26 November 2026</p>
        </header>

        <article className="shipping-policy-content">
          <p className="shipping-policy-intro">We want your order to reach you safely and on time. Here is how shipping works at Active Core Herbs.</p>

          <section className="shipping-policy-summary"><h2>At a glance</h2>
            <ul>
              <li>We ship across India</li>
              <li>Orders are processed within <strong>24 hours</strong> of confirmation</li>
              <li>Delivery usually takes <strong>5 to 7 business days</strong></li>
              <li><strong>Free shipping</strong> on all orders</li>
              <li>You get tracking details once your order ships</li>
            </ul>
          </section>

          <section><h2><span>1</span> Order processing</h2><p>Orders are processed within 24 hours of confirmation. For Cash on Delivery (COD) orders, our consultant will first call you to confirm your order and address. We ship the order after this confirmation, so please keep your phone reachable.</p></section>
          <section><h2><span>2</span> Shipping partners</h2><p>We ship through Shiprocket and its trusted courier partners.</p></section>
          <section><h2><span>3</span> Delivery time</h2><p>Delivery usually takes 5 to 7 business days from the date your order is confirmed. This is an estimate. The actual time depends on your location, the courier, and factors like weather, festivals or strikes. Remote areas may take longer.</p></section>
          <section><h2><span>4</span> Shipping charges</h2><p>Shipping is currently free on all orders. We may change this in the future, but the price you see at checkout is what you pay.</p></section>
          <section><h2><span>5</span> Tracking your order</h2><p>Once your order ships, we will send you the tracking details by SMS, WhatsApp or email. You can use them to track your parcel on the courier's website.</p></section>
          <section><h2><span>6</span> Delivery and address</h2><p>Please enter a complete and correct address and phone number. If the courier cannot reach you, or the address is wrong, delivery may be delayed or the order returned to us. Please check the parcel at delivery. If it looks damaged or tampered with, contact us within 48 hours, as explained in our <Link to="/cancellation-refund-policy">Cancellation &amp; Refund Policy</Link>.</p></section>
          <section><h2><span>7</span> Delays</h2><p>Sometimes couriers get delayed for reasons outside our control. If your order is late, please contact us and we will follow up with the courier for you.</p></section>
          <section className="shipping-policy-contact"><h2><span>8</span> Contact us</h2>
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

export default ShippingPolicyPage
