import React from 'react'
import { motion } from 'framer-motion'
import { FiInstagram, FiMail, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Active Core Herbs</h2>
            <p>
              Premium herbal products crafted with care using traditional Ayurvedic wisdom and modern science. 
              Experience the healing power of nature with our 100% organic, cruelty-free formulations.
            </p>
            <div className="footer-social">
              <a href="https://www.instagram.com/activecoreherbs?igsh=MWg5ZmRkNjd6bHBscQ==" target="_blank" rel="noopener noreferrer">
                <FiInstagram size={24} />
              </a>
              <a href="mailto:care@activecoreherbs.com">
                <FiMail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="footer-links"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/disclaimer">Disclaimer</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link to="/cancellation-refund-policy">Cancellation &amp; Refund Policy</Link></li>
              <li><Link to="/shipping-policy">Shipping Policy</Link></li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-contact"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3>Contact Us</h3>
            <ul>
              <li>
                <FiMail size={18} />
                <span>care@activecoreherbs.com</span>
              </li>
              <li>
                <FiPhone size={18} />
                <span>Phone: <a href="tel:+916269463325">+91 62694 63325</a></span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p>&copy; 2026 Active Core Herbs. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
