import React from 'react'
import { motion } from 'framer-motion'
import { FiInstagram, FiMail, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import './Footer.css'
import { contactNumbers, formatPhone } from '../config/contact'
import { useLanguage } from '../context/LanguageContext'

const Footer = () => {
  const { t } = useLanguage()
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
            <p>{t('Premium herbal products crafted with care using traditional Ayurvedic wisdom and modern science. Experience the healing power of nature with our 100% organic, cruelty-free formulations.')}</p>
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
            <h3>{t('Quick Links')}</h3>
            <ul>
              <li><Link to="/privacy-policy">{t('Privacy Policy')}</Link></li>
              <li><Link to="/disclaimer">{t('Disclaimer')}</Link></li>
              <li><Link to="/terms-and-conditions">{t('Terms & Conditions')}</Link></li>
              <li><Link to="/cancellation-refund-policy">{t('Cancellation & Refund Policy')}</Link></li>
              <li><Link to="/shipping-policy">{t('Shipping Policy')}</Link></li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-contact"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3>{t('Contact Us')}</h3>
            <ul>
              <li>
                <FiMail size={18} />
                <span>care@activecoreherbs.com</span>
              </li>
              <li>
                <FiPhone size={18} />
                <span>{t('Customer Care')}: <a href={`tel:${contactNumbers.customerCare}`}>{formatPhone(contactNumbers.customerCare)}</a></span>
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
          <p>{t('© 2026 Active Core Herbs. All rights reserved.')}</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
