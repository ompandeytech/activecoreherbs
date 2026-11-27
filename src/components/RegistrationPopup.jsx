import React, { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiX } from 'react-icons/fi'
import { useLocation, useNavigate } from 'react-router-dom'
import { useProfile } from '../context/ProfileContext'
import image from '../assets/images/big.png'
import '../pages/Registration.css'

const fields = [
  ['fullName', 'Full Name', 'text'], ['mobile', 'Mobile Number', 'tel'], ['email', 'Email Address', 'email'],
  ['address', 'Complete Address', 'text'], ['city', 'City', 'text'], ['state', 'State', 'text'], ['pincode', 'Pincode', 'text']
]
const emptyDetails = { fullName: '', mobile: '', email: '', address: '', city: '', state: '', pincode: '' }

const RegistrationPopup = () => {
  const { profile, saveProfile } = useProfile()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(() => ({ ...emptyDetails, ...(profile || {}) }))
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const submittingRef = useRef(false)

  useEffect(() => {
    if (profile || open) return undefined
    const timer = window.setTimeout(() => setOpen(true), 20000)
    return () => window.clearTimeout(timer)
  }, [profile, open])

  useEffect(() => {
    if (!notice) return undefined
    const timer = window.setTimeout(() => setNotice(''), 4500)
    return () => window.clearTimeout(timer)
  }, [notice])

  const close = () => {
    setOpen(false)
  }

  const startRegistration = () => {
    close()
    navigate('/register', { state: { from: `${location.pathname}${location.search}` } })
  }

  const goBack = () => {
    if (location.key !== 'default' && location.state?.from) navigate(-1)
    else navigate('/')
  }

  const submit = async (event) => {
    event.preventDefault()
    if (submittingRef.current) return
    const nextErrors = {}
    fields.forEach(([name, label]) => { if (!details[name].trim()) nextErrors[name] = `${label} is required` })
    if (details.mobile && !/^\d{10}$/.test(details.mobile)) nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number'
    if (details.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(details.email)) nextErrors.email = 'Enter a valid email address'
    if (details.pincode && !/^\d{6}$/.test(details.pincode)) nextErrors.pincode = 'Enter a valid 6-digit pincode'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    submittingRef.current = true
    setIsSubmitting(true)
    setFormError('')
    try {
      await saveProfile(details)
      setOpen(false)
      setNotice('Registration successful! Welcome to Active Core Herbs.')
      navigate('/')
    } catch (error) {
      setFormError(error?.message || 'We could not complete your registration. Please try again.')
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  if (location.pathname === '/register') return <main className="registration-page">
    <div className="registration-page-shell">
      <button className="registration-back" type="button" onClick={goBack}><FiArrowLeft /> Back</button>
      <section className="registration-page-card">
        <div className="registration-page-visual"><img src={image} alt="Active Core Herbs wellness products" /></div>
        <div className="registration-page-content">
          <span className="registration-eyebrow">YOUR WELLNESS JOURNEY</span>
          <h1>Create your profile</h1>
          <p>Save your details for a smoother shopping experience.</p>
          {formError && <p className="registration-form-error" role="alert">{formError}</p>}
          <form className="registration-form" onSubmit={submit} noValidate>
            {fields.map(([name, label, type]) => <label key={name} className={name === 'address' ? 'registration-wide' : ''}>{label}
              <input type={type} name={name} autoComplete={{ fullName: 'name', mobile: 'tel', email: 'email', address: 'street-address', city: 'address-level2', state: 'address-level1', pincode: 'postal-code' }[name]} value={details[name]} onChange={(event) => setDetails((current) => ({ ...current, [name]: name === 'mobile' || name === 'pincode' ? event.target.value.replace(/\D/g, '').slice(0, name === 'mobile' ? 10 : 6) : event.target.value }))} inputMode={name === 'mobile' || name === 'pincode' ? 'numeric' : undefined} aria-invalid={Boolean(errors[name])} />
              {errors[name] && <small>{errors[name]}</small>}
            </label>)}
            <button className="registration-submit registration-wide" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>Create Account <FiArrowRight /></button>
          </form>
          <div className="registration-note">Your details stay in this browser</div>
        </div>
      </section>
    </div>
    {notice && <div className="registration-toast" role="status">{notice}</div>}
  </main>

  if (!open && !notice) return null
  return <>
    {open && <div className="registration-backdrop" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <section className="registration-modal" role="dialog" aria-modal="true" aria-labelledby="registration-title">
        <button className="registration-close" type="button" onClick={close} aria-label="Close registration"><FiX /></button>
        <div className="registration-visual"><img src={image} alt="Active Core Herbs wellness products" /><div className="registration-visual-copy"><span>ACTIVE CORE HERBS</span><h2>Wellness, rooted in nature.</h2></div></div>
        <div className="registration-content">
          <span className="registration-eyebrow">YOUR WELLNESS JOURNEY</span>
          <h2 id="registration-title">Create your profile</h2>
          <p>Save your details for a smoother shopping experience.</p>
          {formError && <p className="registration-form-error" role="alert">{formError}</p>}
          <form className="registration-form" onSubmit={submit} noValidate>
            {fields.map(([name, label, type]) => <label key={name} className={name === 'address' ? 'registration-wide' : ''}>{label}
              <input type={type} name={name} value={details[name]} onChange={(event) => setDetails((current) => ({ ...current, [name]: name === 'mobile' || name === 'pincode' ? event.target.value.replace(/\D/g, '').slice(0, name === 'mobile' ? 10 : 6) : event.target.value }))} inputMode={name === 'mobile' || name === 'pincode' ? 'numeric' : undefined} aria-invalid={Boolean(errors[name])} />
              {errors[name] && <small>{errors[name]}</small>}
            </label>)}
            <button className="registration-submit registration-wide" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>Register</button>
          </form>
          <div className="registration-note">Frontend demo profile · Your details stay in this browser</div>
        </div>
        <div className="registration-mobile-content">
          <span className="registration-eyebrow">YOUR WELLNESS JOURNEY</span>
          <h2 id="registration-title">Your Wellness Journey</h2>
          <p>Discover thoughtful herbal care, made to support your everyday wellbeing.</p>
          <button className="registration-submit" type="button" onClick={startRegistration}>Register Now <FiArrowRight /></button>
        </div>
      </section>
    </div>}
    {notice && <div className="registration-toast" role="status">{notice}</div>}
  </>
}

export default RegistrationPopup
