import React from 'react'
import { FiArrowLeft, FiRefreshCw } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import AnnouncementBar from '../components/AnnouncementBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './CancellationRefundPolicyPage.css'

const CancellationRefundPolicyPage = () => (
  <div className="refund-policy-page">
    <AnnouncementBar />
    <Navbar />
    <main className="refund-policy-main">
      <div className="refund-policy-container">
        <Link to="/" className="refund-policy-back"><FiArrowLeft /> Back to home</Link>
        <header className="refund-policy-header">
          <span className="refund-policy-icon"><FiRefreshCw /></span>
          <span className="refund-policy-eyebrow">ACTIVE CORE HERBS</span>
          <h1>Cancellation &amp; Refund Policy</h1>
          <p>Last updated: 26 November 2026</p>
        </header>

        <article className="refund-policy-content">
          <p className="refund-policy-intro">Thank you for shopping with Active Core Herbs. This policy applies to all orders placed through activecoreherbs.com. By placing an order, you agree to the terms below.</p>

          <section><h2><span>1</span> Cancellation</h2>
            <ul>
              <li>You can cancel an order any time <strong>before it is shipped</strong>. To cancel, call or WhatsApp us on <a href="tel:+916269463325">+91 62694 63325</a> or email <a href="mailto:care@activecoreherbs.com">care@activecoreherbs.com</a> with your name and order number.</li>
              <li>Once an order has been shipped, it cannot be cancelled.</li>
              <li>For Cash on Delivery (COD) orders, our consultant will call you to confirm the order. If you do not confirm, we may cancel it.</li>
              <li>If you refuse to accept a shipped order without a valid reason, we may not accept future COD orders from you.</li>
              <li>If we cancel an order (for example, the product is out of stock), we will inform you and refund any amount you have paid.</li>
            </ul>
          </section>

          <section><h2><span>2</span> When you can get a refund or replacement</h2>
            <p>Our products are consumed, so we cannot accept returns of opened or used products. You can request a refund or replacement only if:</p>
            <ul>
              <li>The product arrived <strong>damaged or leaking</strong></li>
              <li>You received the <strong>wrong product</strong></li>
              <li>The product is <strong>expired or tampered with</strong></li>
            </ul>
            <p>You must contact us within <strong>48 hours of delivery</strong>. Refunds are not given for change of mind, opened or used products, or for results that differ from what you expected.</p>
          </section>

          <section><h2><span>3</span> How to request</h2>
            <ol>
              <li>Call or WhatsApp <a href="tel:+916269463325">+91 62694 63325</a>, or email <a href="mailto:care@activecoreherbs.com">care@activecoreherbs.com</a>.</li>
              <li>Share your name, order number, registered phone number, and what went wrong.</li>
              <li>Send clear photos of the product and the package, or an unboxing video. This helps us process your claim quickly.</li>
              <li>We will review your request within 2 business days and tell you whether it is approved.</li>
            </ol>
          </section>

          <section><h2><span>4</span> Pickup and checking</h2>
            <p>If approved, we may arrange a courier pickup, or ask you to keep the product ready for checking. Please keep the product and its original packaging safe until we confirm. We may inspect the returned product before completing the refund.</p>
          </section>

          <section><h2><span>5</span> How refunds are paid</h2>
            <ul>
              <li><strong>Online payments (UPI etc.):</strong> refunded to the original payment method.</li>
              <li><strong>COD orders:</strong> refunded by bank transfer or UPI to the account you give us.</li>
              <li>We will start the refund within 2 business days after approval. It usually reaches your account in 5 to 7 business days, depending on your bank or payment provider.</li>
              <li>Shipping charges are refunded only if the mistake was ours (damaged, wrong or expired product).</li>
            </ul>
          </section>

          <section><h2><span>6</span> Our rights</h2>
            <p>We may refuse a request that does not meet the conditions above, or where we find misuse. We are not responsible for delays caused by couriers, banks or payment providers. We may update this policy from time to time, and the latest version on this page applies.</p>
          </section>

          <section className="refund-policy-contact"><h2><span>7</span> Contact us</h2>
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

export default CancellationRefundPolicyPage
