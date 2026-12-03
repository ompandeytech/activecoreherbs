import React, { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiMapPin, FiX } from 'react-icons/fi'
import { useLocation, useNavigate } from 'react-router-dom'
import { useProfile } from '../context/ProfileContext'
import image from '../assets/images/big.png'
import '../pages/Registration.css'

const fields = [
  ['fullName', 'Full Name', 'text'], ['mobile', 'Mobile Number', 'tel'], ['email', 'Email Address', 'email'],
  ['address', 'Complete Address', 'text'], ['locality', 'Area / Locality', 'text'], ['city', 'City', 'text'], ['state', 'State', 'text'], ['pincode', 'Pincode', 'text']
]
const emptyDetails = { fullName: '', mobile: '', email: '', address: '', locality: '', city: '', state: '', pincode: '' }

const getAddressPart = (address, keys) => {
  for (const key of keys) if (address?.[key]) return address[key]
  return ''
}

const reverseGeocode = async (latitude, longitude) => {
  const url = new URL('https://nominatim.openstreetmap.org/reverse')
  url.search = new URLSearchParams({
    format: 'jsonv2',
    addressdetails: '1',
    lat: String(latitude),
    lon: String(longitude),
    'accept-language': 'en',
  }).toString()
  let response
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 12000)
  try {
    response = await fetch(url, { headers: { Accept: 'application/json' }, referrerPolicy: 'origin', signal: controller.signal })
  } catch {
    throw new Error('Location lookup is temporarily unavailable. Please enter your address manually.')
  } finally {
    window.clearTimeout(timeout)
  }
  if (!response.ok) {
    if (response.status === 429) throw new Error('Location lookup is busy. Please try again shortly or enter your address manually.')
    throw new Error('Could not look up this location. Please enter your address manually.')
  }
  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('The location service returned an unreadable response. Please enter your address manually.')
  }
  if (!result.display_name || !result.address) throw new Error('No readable address was found. Please enter your address manually.')
  const parts = result.address
  return {
    address: result.display_name,
    locality: getAddressPart(parts, ['neighbourhood', 'suburb', 'quarter', 'hamlet', 'city_district', 'village']),
    city: getAddressPart(parts, ['city', 'town', 'municipality', 'village', 'county']),
    state: parts.state || '',
    pincode: parts.postcode || '',
  }
}

const RegistrationPopup = () => {
  const { profile, saveProfile } = useProfile()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(() => ({ ...emptyDetails, ...(profile || {}) }))
  const [isLocating, setIsLocating] = useState(false)
  const [locationError, setLocationError] = useState('')
  const locationAttempt = useRef(0)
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

  const updateAddressText = (event) => {
    locationAttempt.current += 1
    setIsLocating(false)
    const address = event.target.value
    setDetails((current) => {
      const { place_id, ...withoutPlaceId } = current
      return { ...withoutPlaceId, address, locality: '', city: '', state: '', pincode: '', latitude: null, longitude: null, location: null }
    })
    setLocationError('')
    if (errors.address) setErrors((current) => ({ ...current, address: '' }))
  }

  const handleUseCurrentLocation = () => {
    const attempt = ++locationAttempt.current
    setLocationError('')
    if (!navigator.geolocation) {
      setLocationError('Location is not available in this browser. You can enter your address manually.')
      return
    }

    setIsLocating(true)
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        if (attempt !== locationAttempt.current) return
        let previousLookup = 0
        try { previousLookup = Number(localStorage.getItem('ach-nominatim-last-request') || 0) } catch { /* Storage may be disabled. */ }
        const waitMs = Math.max(0, 1100 - (Date.now() - previousLookup))
        if (waitMs) await new Promise((resolve) => window.setTimeout(resolve, waitMs))
        if (attempt !== locationAttempt.current) return
        try { localStorage.setItem('ach-nominatim-last-request', String(Date.now())) } catch { /* Storage may be disabled. */ }
        const latitude = coords.latitude
        const longitude = coords.longitude
        const address = await reverseGeocode(latitude, longitude)
        if (attempt !== locationAttempt.current) return
        setDetails((current) => {
          const { place_id, ...withoutPlaceId } = current
          return {
            ...withoutPlaceId,
            ...address,
            latitude,
            longitude,
            location: { lat: latitude, lng: longitude, source: 'browser-geolocation' },
          }
        })
        setErrors((current) => ({ ...current, address: '' }))
      } catch (error) {
        if (attempt === locationAttempt.current) setLocationError(error?.message || 'Could not find your address. Please enter it manually.')
      } finally {
        if (attempt === locationAttempt.current) setIsLocating(false)
      }
    }, (error) => {
      if (attempt !== locationAttempt.current) return
      const message = error.code === 1
        ? 'Location permission was denied. Allow access or enter your address manually.'
        : error.code === 2
          ? 'Your location is unavailable right now. Please enter your address manually.'
          : error.code === 3
            ? 'Location detection took too long. Please try again or enter your address manually.'
            : 'Could not detect your location. Please enter your address manually.'
      setLocationError(message)
      setIsLocating(false)
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 })
  }

  const renderField = ([name, label, type]) => name === 'address' ? (
    <label key={name} className="registration-wide">
      {label}
      <input type="text" name="address" autoComplete="street-address" value={details.address || ''} onChange={updateAddressText} aria-invalid={Boolean(errors.address)} />
      <button className="registration-location-button" type="button" onClick={handleUseCurrentLocation} disabled={isLocating} aria-busy={isLocating}>
        {isLocating ? <span className="registration-location-spinner" aria-hidden="true" /> : <FiMapPin aria-hidden="true" />}
        {isLocating ? 'Detecting your location…' : 'Use My Current Location'}
      </button>
      <small className="registration-location-attribution">Location data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></small>
      {locationError && <small className="registration-location-error" role="status">{locationError}</small>}
      {errors[name] && <small>{errors[name]}</small>}
    </label>
  ) : (
    <label key={name}>{label}
      <input type={type} name={name} autoComplete={{ fullName: 'name', mobile: 'tel', email: 'email', locality: 'address-level3', city: 'address-level2', state: 'address-level1', pincode: 'postal-code' }[name]} value={details[name] || ''} onChange={(event) => setDetails((current) => ({ ...current, [name]: name === 'mobile' || name === 'pincode' ? event.target.value.replace(/\D/g, '').slice(0, name === 'mobile' ? 10 : 6) : event.target.value }))} inputMode={name === 'mobile' || name === 'pincode' ? 'numeric' : undefined} aria-invalid={Boolean(errors[name])} />
      {errors[name] && <small>{errors[name]}</small>}
    </label>
  )

  const submit = async (event) => {
    event.preventDefault()
    if (submittingRef.current) return
    const nextErrors = {}
    fields.forEach(([name, label]) => {
      if (name !== 'locality' && !String(details[name] || '').trim()) nextErrors[name] = `${label} is required`
    })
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
            {fields.map(renderField)}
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
            {fields.map(renderField)}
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
