import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiCheck, FiMail, FiMapPin, FiPhone, FiSend, FiMessageCircle } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import AnnouncementBar from '../components/AnnouncementBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ContactPage.css'
import { contactNumbers, formatPhone } from '../config/contact'
import { useLanguage } from '../context/LanguageContext'

const initialForm = { name: '', email: '', phone: '', subject: '', message: '' }

const ContactPage = () => {
  const { t } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const submissionTimer = useRef(null)

  useEffect(() => () => window.clearTimeout(submissionTimer.current), [])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    if (feedback) setFeedback(null)
  }

  const submitForm = (event) => {
    event.preventDefault()
    if (isSubmitting) return
    const formElement = event.currentTarget
    if (!formElement.reportValidity()) return

    setIsSubmitting(true)
    setFeedback(null)
    const subject = encodeURIComponent(form.subject.trim())
    const body = encodeURIComponent(`Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nPhone: ${form.phone.trim() || 'Not provided'}\n\n${form.message.trim()}`)

    submissionTimer.current = window.setTimeout(() => {
      try {
        window.location.href = `mailto:care@activecoreherbs.com?subject=${subject}&body=${body}`
        setFeedback({ type: 'success', message: 'Your email app should open with your message. Send it there to complete your enquiry.' })
      } catch {
        setFeedback({ type: 'error', message: 'We could not open your email app. Please email care@activecoreherbs.com directly.' })
      } finally {
        setIsSubmitting(false)
      }
    }, 450)
  }

  const whatsappUrl = `https://wa.me/${contactNumbers.customerCare.replace('+', '')}?text=Hello%20Active%20Core%20Herbs%2C%20I%20need%20some%20assistance.`
  const departments = [
    { label: 'Customer Care', number: contactNumbers.customerCare, detail: 'Product questions and order support' },
    { label: 'Sales Enquiry', number: contactNumbers.salesEnquiry, detail: 'Product and purchase enquiries' },
    { label: 'Business Enquiry', number: contactNumbers.businessEnquiry, detail: 'Partnerships and business enquiries' },
  ]

  return (
    <div className="contact-page">
      <AnnouncementBar />
      <Navbar />
      <main className="contact-page-main">
        <section className="contact-page-hero">
          <div className="contact-page-hero-glow contact-page-hero-glow-one" />
          <div className="contact-page-hero-glow contact-page-hero-glow-two" />
          <motion.div className="contact-page-hero-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
            <span className="contact-page-eyebrow">WE'RE HERE FOR YOU</span>
            <h1>{t('Let’s Talk')} <em>{t('Wellness')}</em></h1>
            <p>{t('Questions about our products, an order, or how we can help? Get in touch with the Active Core Herbs team. We’re happy to assist.')}</p>
          </motion.div>
          <span className="contact-page-hero-index" aria-hidden="true">ACTIVE CORE HERBS <i>·</i> CARE</span>
        </section>

        <section className="contact-page-content" aria-label="Contact information and message form">
          <div className="contact-page-section-heading">
            <span className="contact-page-eyebrow">GET IN TOUCH</span>
            <h2>{t('We’d love to hear from you.')}</h2>
          </div>
          <div className="contact-page-grid">
            <div className="contact-page-details">
              <a className="contact-detail-card" href="mailto:care@activecoreherbs.com">
                <span className="contact-detail-icon"><FiMail /></span>
                <span className="contact-detail-copy"><small>{t('EMAIL US')}</small><strong>care@activecoreherbs.com</strong><span>{t('Product questions and order support')}</span></span>
                <FiArrowUpRight className="contact-detail-arrow" />
              </a>
              {departments.map(({ label, number, detail }) => <div className="contact-detail-card" key={label}>
                <span className="contact-detail-icon"><FiPhone /></span>
                <span className="contact-detail-copy"><small>{t(label)}</small><strong>{number ? <a href={`tel:${number}`}>{formatPhone(number)}</a> : formatPhone(number)}</strong><span>{detail}</span></span>
                {number && <FiArrowUpRight className="contact-detail-arrow" />}
              </div>)}
              <a className="contact-detail-card" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <span className="contact-detail-icon"><FaWhatsapp /></span>
                <span className="contact-detail-copy"><small>WHATSAPP</small><strong>{formatPhone(contactNumbers.customerCare)}</strong><span>{t('Message us for friendly assistance')}</span></span>
                <FiArrowUpRight className="contact-detail-arrow" />
              </a>
              <div className="contact-detail-card contact-address-card">
                <span className="contact-detail-icon"><FiMapPin /></span>
                <span className="contact-detail-copy"><small>{t('VISIT / WRITE TO US')}</small><strong>Market by Active Core Herbs</strong><span>Nearby Balaji Mandir, Soni Building, Hatta, Madhya Pradesh – 470775</span></span>
              </div>
            </div>

            <motion.form className="contact-page-form" onSubmit={submitForm} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5 }}>
              <div className="contact-form-heading"><span className="contact-form-icon"><FiMessageCircle /></span><div><h3>{t('Send us a message')}</h3><p>{t('Fill in the details and we’ll help you get in touch.')}</p></div></div>
              <div className="contact-form-fields">
                <label>{t('Full Name')}<input name="name" value={form.name} onChange={updateField} autoComplete="name" placeholder={t('Your name')} required minLength="2" maxLength="100" /></label>
                <label>{t('Email Address')}<input type="email" name="email" value={form.email} onChange={updateField} autoComplete="email" placeholder="you@example.com" required maxLength="150" /></label>
                <label>{t('Phone Number')}<input type="tel" name="phone" value={form.phone} onChange={updateField} autoComplete="tel" placeholder="+91 00000 00000" pattern="[+0-9() -]{7,20}" title={t('Enter a valid phone number')} maxLength="20" /></label>
                <label>{t('Subject')}<input name="subject" value={form.subject} onChange={updateField} placeholder={t('How can we help?')} required minLength="3" maxLength="120" /></label>
                <label className="contact-message-field">{t('Message')}<textarea name="message" value={form.message} onChange={updateField} placeholder={t('Tell us a little about what you need...')} rows="5" required minLength="10" maxLength="3000" /></label>
              </div>
              {feedback && <div className={`contact-form-feedback ${feedback.type}`} role="status">{feedback.type === 'success' && <FiCheck />}{feedback.message}</div>}
              <button className="contact-form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? <><span className="contact-submit-spinner" /> {t('Preparing your message...')}</> : <><FiSend /> {t('Submit Message')}</>}</button>
              <p className="contact-form-note">Your email app will open with your message ready to send.</p>
            </motion.form>
          </div>
        </section>

        <section className="contact-support-section">
          <div className="contact-support-inner">
            <div><span className="contact-page-eyebrow">PERSONAL SUPPORT, ROOTED IN CARE</span><h2>Your Wellness Matters</h2><p>Every question deserves a thoughtful answer. Chat with our team directly for personal assistance with products and orders.</p></div>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-support-button"><FaWhatsapp /> Chat with us on WhatsApp <FiArrowUpRight /></a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default ContactPage
