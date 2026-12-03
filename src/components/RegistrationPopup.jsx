import React, { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiMapPin, FiSearch, FiX } from 'react-icons/fi'
import { useLocation, useNavigate } from 'react-router-dom'
import { useProfile } from '../context/ProfileContext'
import image from '../assets/images/big.png'
import '../pages/Registration.css'
import { normalizeNominatimResult, validateLocation, validateRegistration } from '../utils/registrationValidation'

const fields = [
  ['fullName', 'Full Name', 'text'], ['mobile', 'Mobile Number', 'tel'], ['email', 'Email Address', 'email'],
  ['address', 'Complete Address', 'text'], ['locality', 'Area / Locality', 'text'], ['city', 'City', 'text'], ['state', 'State', 'text'], ['pincode', 'Pincode', 'text']
]
const emptyDetails = { fullName: '', mobile: '', email: '', address: '', locality: '', city: '', state: '', pincode: '' }

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org'
const NOMINATIM_LAST_REQUEST_KEY = 'ach-nominatim-last-request'

const waitForNominatimLimit = async () => {
  let previousRequest = 0
  try { previousRequest = Number(localStorage.getItem(NOMINATIM_LAST_REQUEST_KEY) || 0) } catch { /* Storage may be disabled. */ }
  const waitMs = Math.max(0, 1100 - (Date.now() - previousRequest))
  if (waitMs) await new Promise((resolve) => window.setTimeout(resolve, waitMs))
  try { localStorage.setItem(NOMINATIM_LAST_REQUEST_KEY, String(Date.now())) } catch { /* Storage may be disabled. */ }
}

const fetchNominatim = async (url) => {
  let response
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 12000)
  try {
    response = await fetch(url, { headers: { Accept: 'application/json' }, referrerPolicy: 'origin', signal: controller.signal })
  } catch {
    throw new Error('OpenStreetMap could not be reached. Check your connection or try again.')
  } finally {
    window.clearTimeout(timeout)
  }
  if (!response.ok) {
    if (response.status === 429) throw new Error('Address lookup is busy. Please wait a moment and try again.')
    throw new Error('Address lookup failed. Please try again.')
  }
  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('OpenStreetMap returned an unreadable response. Please try again.')
  }
  return result
}

const reverseGeocode = async (latitude, longitude) => {
  const url = new URL(`${NOMINATIM_BASE_URL}/reverse`)
  url.search = new URLSearchParams({ format: 'jsonv2', addressdetails: '1', lat: String(latitude), lon: String(longitude), 'accept-language': 'en' }).toString()
  return normalizeNominatimResult(await fetchNominatim(url))
}

const searchAddresses = async (query) => {
  const url = new URL(`${NOMINATIM_BASE_URL}/search`)
  url.search = new URLSearchParams({ format: 'jsonv2', addressdetails: '1', limit: '6', countrycodes: 'in', 'accept-language': 'en', q: query }).toString()
  return (await fetchNominatim(url)).map(normalizeNominatimResult)
}

const RegistrationPopup = () => {
  const { profile, saveProfile } = useProfile()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(() => ({ ...emptyDetails, ...(profile || {}) }))
  const [locationVerified, setLocationVerified] = useState(() => profile?.locationVerified === true && Object.keys(validateLocation(profile)).length === 0)
  const [isLocating, setIsLocating] = useState(false)
  const [isSearchingAddress, setIsSearchingAddress] = useState(false)
  const [addressMatches, setAddressMatches] = useState([])
  const [locationError, setLocationError] = useState('')
  const locationAttempt = useRef(0)
  const addressSearchAttempt = useRef(0)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false)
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

  const resetVerifiedAddress = () => {
    locationAttempt.current += 1
    setLocationVerified(false)
    setDetails((current) => {
      const { place_id, ...rest } = current
      return { ...rest, latitude: null, longitude: null, location: null, locationVerified: false }
    })
  }

  const updateLocationField = (name, value) => {
    resetVerifiedAddress()
    addressSearchAttempt.current += 1
    setIsSearchingAddress(false)
    setDetails((current) => {
      const { place_id, ...rest } = current
      return { ...rest, [name]: value, latitude: null, longitude: null, location: null, locationVerified: false }
    })
    setAddressMatches([])
    setLocationError('')
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const updateTextField = (name, value) => {
    setDetails((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const selectVerifiedAddress = (candidate, source) => {
    const locationErrors = validateLocation(candidate)
    if (Object.keys(locationErrors).length) {
      setLocationError('This result is incomplete. Choose another result with address, locality, city, state and a valid PIN code.')
      return
    }
    const location = { lat: candidate.latitude, lng: candidate.longitude, source }
    setDetails((current) => ({ ...current, ...candidate, location, locationVerified: true }))
    setLocationVerified(true)
    setAddressMatches([])
    setLocationError('')
    setErrors((current) => ({ ...current, address: '', locality: '', city: '', state: '', pincode: '' }))
    setTouched((current) => ({ ...current, address: true, locality: true, city: true, state: true, pincode: true }))
  }

  const handleSearchAddress = async () => {
    const attempt = ++addressSearchAttempt.current
    locationAttempt.current += 1
    setIsLocating(false)
    setTouched((current) => ({ ...current, address: true }))
    setLocationError('')
    setAddressMatches([])
    if (!details.address.trim()) {
      setLocationError('Enter an address, area or landmark before searching.')
      return
    }
    setIsSearchingAddress(true)
    setLocationVerified(false)
    setDetails((current) => ({ ...current, latitude: null, longitude: null, location: null, locationVerified: false }))
    try {
      await waitForNominatimLimit()
      const query = [details.address, details.locality, details.city, details.state, details.pincode].filter(Boolean).join(', ')
      const matches = await searchAddresses(query)
      if (attempt !== addressSearchAttempt.current) return
      const validMatches = matches.filter((match) => Object.keys(validateLocation(match)).length === 0)
      setAddressMatches(validMatches)
      if (!validMatches.length) setLocationError('No complete matching address was found. Add more detail and search again.')
    } catch (error) {
      if (attempt === addressSearchAttempt.current) setLocationError(error.message || 'Address search failed. Please try again.')
    } finally {
      if (attempt === addressSearchAttempt.current) setIsSearchingAddress(false)
    }
  }

  const handleUseCurrentLocation = () => {
    const attempt = ++locationAttempt.current
    addressSearchAttempt.current += 1
    setAddressMatches([])
    setLocationError('')
    setTouched((current) => ({ ...current, address: true }))
    if (!navigator.geolocation) {
      setLocationError('Location is not available in this browser. You can search for or enter an address manually.')
      return
    }

    setIsLocating(true)
    setIsSearchingAddress(false)
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        if (attempt !== locationAttempt.current) return
        setLocationVerified(false)
        setDetails((current) => ({ ...current, latitude: null, longitude: null, location: null, locationVerified: false }))
        await waitForNominatimLimit()
        const latitude = coords.latitude
        const longitude = coords.longitude
        const address = await reverseGeocode(latitude, longitude)
        if (attempt !== locationAttempt.current) return
        const candidate = { ...address, latitude, longitude }
        const locationErrors = validateLocation(candidate)
        if (Object.keys(locationErrors).length) {
          setDetails((current) => ({ ...current, ...address, latitude: null, longitude: null, location: null, locationVerified: false }))
          setLocationVerified(false)
          setErrors((current) => ({ ...current, ...locationErrors }))
          setTouched((current) => ({ ...current, address: true, locality: true, city: true, state: true, pincode: true }))
          setLocationError('Your current location did not return every required address detail. Search for the address or complete the missing fields, then verify it.')
          return
        }
        selectVerifiedAddress(candidate, 'browser-geolocation')
      } catch (error) {
        if (attempt === locationAttempt.current) setLocationError(error?.message || 'Could not find your address. Search for it or enter it manually.')
      } finally {
        if (attempt === locationAttempt.current) setIsLocating(false)
      }
    }, (error) => {
      if (attempt !== locationAttempt.current) return
      const message = error.code === 1
        ? 'Location permission was denied. Allow access or search for your address manually.'
        : error.code === 2
          ? 'Your location is unavailable right now. Search for your address manually.'
          : error.code === 3
            ? 'Location detection took too long. Please try again or search for your address.'
            : 'Could not detect your location. Search for your address manually.'
      setLocationError(message)
      setIsLocating(false)
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 })
  }

  const validationErrors = validateRegistration(details, locationVerified)
  const isFormValid = Object.keys(validationErrors).length === 0 && !isLocating && !isSearchingAddress
  const visibleError = (name) => (hasTriedSubmit || touched[name]) ? (errors[name] || validationErrors[name]) : ''

  const renderField = ([name, label, type]) => name === 'address' ? (
    <div key={name} className="registration-address-field registration-wide">
      <label htmlFor="registration-address">{label}</label>
      <input id="registration-address" type="text" name="address" autoComplete="street-address" value={details.address || ''} onChange={(event) => updateLocationField('address', event.target.value)} onBlur={() => setTouched((current) => ({ ...current, address: true }))} aria-invalid={Boolean(visibleError('address'))} aria-describedby="registration-address-help" />
      <div className="registration-address-actions">
        <button className="registration-search-address" type="button" onClick={handleSearchAddress} disabled={isSearchingAddress || isLocating} aria-busy={isSearchingAddress}>
          {isSearchingAddress ? <span className="registration-location-spinner" aria-hidden="true" /> : <FiSearch aria-hidden="true" />}
          {isSearchingAddress ? 'Searching OpenStreetMap…' : 'Find Matching Addresses'}
        </button>
        <button className="registration-location-button" type="button" onClick={handleUseCurrentLocation} disabled={isLocating || isSearchingAddress} aria-busy={isLocating}>
          {isLocating ? <span className="registration-location-spinner" aria-hidden="true" /> : <FiMapPin aria-hidden="true" />}
          {isLocating ? 'Detecting your location…' : 'Use My Current Location'}
        </button>
      </div>
      {addressMatches.length > 0 && <ul className="registration-address-matches" aria-label="Matching addresses">
        {addressMatches.map((candidate, index) => <li key={`${candidate.latitude}-${candidate.longitude}-${index}`}>
          <button type="button" onClick={() => selectVerifiedAddress(candidate, 'nominatim-search')}>
            <strong>{candidate.address}</strong>
            <small>{[candidate.locality, candidate.city, candidate.state, candidate.pincode].filter(Boolean).join(' · ')}</small>
          </button>
        </li>)}
      </ul>}
      {locationVerified && <small className="registration-location-verified" role="status">Address verified with OpenStreetMap.</small>}
      {visibleError('address') && <small className="registration-field-error" role="alert">{visibleError('address')}</small>}
      {locationError && <small className="registration-location-error" role="status">{locationError}</small>}
      <small id="registration-address-help" className="registration-location-attribution">Location data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></small>
    </div>
  ) : (
    <label key={name}>{label}
      <input type={type} name={name} autoComplete={{ fullName: 'name', mobile: 'tel', email: 'email', locality: 'address-level3', city: 'address-level2', state: 'address-level1', pincode: 'postal-code' }[name]} value={details[name] || ''} onChange={(event) => {
        const value = name === 'mobile' || name === 'pincode' ? event.target.value.replace(/\D/g, '').slice(0, name === 'mobile' ? 10 : 6) : event.target.value
        if (['locality', 'city', 'state', 'pincode'].includes(name)) updateLocationField(name, value)
        else updateTextField(name, value)
      }} onBlur={() => setTouched((current) => ({ ...current, [name]: true }))} inputMode={name === 'mobile' || name === 'pincode' ? 'numeric' : undefined} aria-invalid={Boolean(visibleError(name))} />
      {visibleError(name) && <small className="registration-field-error" role="alert">{visibleError(name)}</small>}
    </label>
  )

  const renderRegistrationForm = (submitLabel) => <form className="registration-form" onSubmit={submit} noValidate>
    <div className="registration-form-fields">{fields.map(renderField)}</div>
    <div className="registration-form-footer">
      <button className="registration-submit" type="submit" disabled={!isFormValid || isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? 'Saving…' : submitLabel}{!isSubmitting && submitLabel === 'Create Account' && <FiArrowRight />}
      </button>
      {!isFormValid && <small className="registration-form-hint">Complete the required fields and verify your address to continue.</small>}
    </div>
  </form>

  const submit = async (event) => {
    event.preventDefault()
    if (submittingRef.current) return
    setHasTriedSubmit(true)
    setTouched(Object.fromEntries(fields.map(([name]) => [name, true])))
    const nextErrors = validateRegistration(details, locationVerified)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    submittingRef.current = true
    setIsSubmitting(true)
    setFormError('')
    try {
      await saveProfile({ ...details, locationVerified: true })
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
          {renderRegistrationForm('Create Account')}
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
          {renderRegistrationForm('Register')}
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
