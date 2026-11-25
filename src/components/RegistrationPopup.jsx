import React, { useEffect, useState } from 'react'
import { FiX } from 'react-icons/fi'
import { useProfile } from '../context/ProfileContext'
import image from '../assets/images/big.png'
import '../pages/Registration.css'

const DISMISSED_KEY = 'activeCoreRegistrationDismissed'
const fields = [
  ['fullName', 'Full Name', 'text'], ['mobile', 'Mobile Number', 'tel'], ['email', 'Email Address', 'email'],
  ['address', 'Complete Address', 'text'], ['city', 'City', 'text'], ['state', 'State', 'text'], ['pincode', 'Pincode', 'text']
]
const emptyDetails = { fullName: '', mobile: '', email: '', address: '', city: '', state: '', pincode: '' }

const RegistrationPopup = () => {
  const { profile, saveProfile } = useProfile()
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(emptyDetails)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (profile || sessionStorage.getItem(DISMISSED_KEY)) return undefined
    const timer = window.setTimeout(() => setOpen(true), 10000)
    return () => window.clearTimeout(timer)
  }, [profile])

  const close = () => {
    sessionStorage.setItem(DISMISSED_KEY, 'true')
    setOpen(false)
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    fields.forEach(([name, label]) => { if (!details[name].trim()) nextErrors[name] = `${label} is required` })
    if (details.mobile && !/^\d{10}$/.test(details.mobile)) nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number'
    if (details.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(details.email)) nextErrors.email = 'Enter a valid email address'
    if (details.pincode && !/^\d{6}$/.test(details.pincode)) nextErrors.pincode = 'Enter a valid 6-digit pincode'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    saveProfile(details)
    sessionStorage.setItem(DISMISSED_KEY, 'true')
    setOpen(false)
    setNotice('Registration successful. Your profile is ready.')
    window.setTimeout(() => setNotice(''), 4500)
  }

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
          <form className="registration-form" onSubmit={submit} noValidate>
            {fields.map(([name, label, type]) => <label key={name} className={name === 'address' ? 'registration-wide' : ''}>{label}
              <input type={type} name={name} value={details[name]} onChange={(event) => setDetails((current) => ({ ...current, [name]: name === 'mobile' || name === 'pincode' ? event.target.value.replace(/\D/g, '').slice(0, name === 'mobile' ? 10 : 6) : event.target.value }))} inputMode={name === 'mobile' || name === 'pincode' ? 'numeric' : undefined} aria-invalid={Boolean(errors[name])} />
              {errors[name] && <small>{errors[name]}</small>}
            </label>)}
            <button className="registration-submit registration-wide" type="submit">Register</button>
          </form>
          <div className="registration-note">Frontend demo profile · Your details stay in this browser</div>
        </div>
      </section>
    </div>}
    {notice && <div className="registration-toast" role="status">{notice}</div>}
  </>
}

export default RegistrationPopup
