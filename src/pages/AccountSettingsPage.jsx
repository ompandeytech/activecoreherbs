import React, { useEffect, useState } from 'react'
import { FiBell, FiGlobe, FiLogOut, FiShield, FiUser, FiX, FiArrowRight, FiCheck } from 'react-icons/fi'
import { useProfile } from '../context/ProfileContext'
import AnnouncementBar from '../components/AnnouncementBar'
import Navbar from '../components/Navbar'
import './AccountSettingsPage.css'

const defaultProfile = {
  userId: 'ACH-DEMO-2025', fullName: 'Demo User', mobile: '+91 98765 43210',
  email: 'demo.user@email.com', address: '24, Green Park Extension',
  city: 'New Delhi', state: 'Delhi', pincode: '110016',
}

const profileFields = [
  ['fullName', 'Full Name'], ['mobile', 'Mobile Number'], ['email', 'Email Address'],
  ['address', 'Address'], ['city', 'City'], ['state', 'State'], ['pincode', 'Pincode'],
]

export default function AccountSettingsPage() {
  const { profile: savedProfile, saveProfile, logout } = useProfile()
  const [profile, setProfile] = useState({ ...defaultProfile, ...(savedProfile || {}) })
  const [form, setForm] = useState(profile)
  const [modal, setModal] = useState('')
  const [notice, setNotice] = useState('')
  const [preferences, setPreferences] = useState({ orderUpdates: true, offers: false, wellness: true, language: 'English', currency: 'INR (₹)' })

  useEffect(() => {
    if (savedProfile) setProfile({ ...defaultProfile, ...savedProfile })
  }, [savedProfile])

  const flash = message => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  const openProfileEdit = () => {
    setForm(profile)
    setModal('profile')
  }

  const saveProfileForm = event => {
    event.preventDefault()
    const next = { ...form, userId: profile.userId }
    saveProfile(next)
    setProfile(next)
    setModal('')
    flash('Your profile has been updated.')
  }

  return <div className="settings-page">
    <AnnouncementBar />
    <Navbar />
    <main className="settings-page-main">
      <div className="settings-page-container">
        <header className="settings-page-heading">
          <h1>Account Settings</h1>
          <p>Manage your profile, security and shopping preferences.</p>
        </header>

        <div className="settings-page-grid">
          <section className="settings-panel">
            <div className="settings-panel-heading"><FiUser/><div><h2>Profile Information</h2><p>Manage your personal details</p></div><button className="settings-action" onClick={openProfileEdit}>Edit profile <FiArrowRight/></button></div>
            <div className="settings-profile-details"><span>{profile.fullName}</span><span>{profile.email}</span><span>{profile.mobile}</span></div>
          </section>

          <section className="settings-panel">
            <div className="settings-panel-heading"><FiShield/><div><h2>Security &amp; Login</h2><p>Keep your account safe</p></div></div>
            <div className="settings-row"><div><strong>Password</strong><small>Last updated recently</small></div><button className="settings-action" onClick={() => flash('Password management is a demo interaction.')}>Change password <FiArrowRight/></button></div>
          </section>

          <section className="settings-panel">
            <div className="settings-panel-heading"><FiBell/><div><h2>Notification Preferences</h2><p>Choose the updates you would like to receive</p></div></div>
            {[
              ['orderUpdates', 'Order updates', 'Shipping and delivery notifications'],
              ['offers', 'Offers & promotions', 'Special deals and product launches'],
              ['wellness', 'Wellness tips', 'Herbal guides and wellness advice'],
            ].map(([key, title, subtitle]) => <div className="settings-row" key={key}>
              <div><strong>{title}</strong><small>{subtitle}</small></div>
              <button type="button" role="switch" aria-checked={preferences[key]} className={`settings-toggle ${key === 'orderUpdates' || key === 'wellness' ? 'settings-toggle-pill' : ''} ${preferences[key] ? 'on' : ''}`} onClick={() => setPreferences(previous => ({ ...previous, [key]: !previous[key] }))}><span/></button>
            </div>)}
          </section>

          <section className="settings-panel">
            <div className="settings-panel-heading"><FiGlobe/><div><h2>Shopping Preferences</h2><p>Set your preferred language and currency</p></div></div>
            <div className="settings-preference-fields">
              <label>Language<select value={preferences.language} onChange={event => setPreferences(previous => ({ ...previous, language: event.target.value }))}><option>English</option><option>हिन्दी</option></select></label>
              <label>Currency<select value={preferences.currency} onChange={event => setPreferences(previous => ({ ...previous, currency: event.target.value }))}><option>INR (₹)</option><option>USD ($)</option></select></label>
            </div>
          </section>

          <section className="settings-panel settings-privacy-panel">
            <div className="settings-panel-heading"><FiShield/><div><h2>Privacy &amp; Account Management</h2><p>Manage your current account session</p></div><button className="settings-logout" onClick={() => setModal('logout')}><FiLogOut/> Logout</button></div>
          </section>
        </div>
      </div>
    </main>

    {notice && <div className="settings-notice" role="status"><FiCheck/>{notice}</div>}
    {modal && <div className="settings-modal-backdrop" onMouseDown={event => event.target === event.currentTarget && setModal('')}>
      <section className="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <header><h2 id="settings-modal-title">{modal === 'profile' ? 'Edit Profile' : 'Log out'}</h2><button onClick={() => setModal('')} aria-label="Close"><FiX/></button></header>
        {modal === 'profile'
          ? <form onSubmit={saveProfileForm}>
            <div className="settings-modal-fields">{profileFields.map(([key, label]) => <label key={key}>{label}<input required value={form[key] || ''} onChange={event => setForm(previous => ({ ...previous, [key]: event.target.value }))}/></label>)}</div>
            <footer><button type="button" onClick={() => setModal('')}>Cancel</button><button type="submit">Save changes</button></footer>
          </form>
          : <div className="settings-logout-confirm"><p>Are you sure you want to log out of your Active Core Herbs account?</p><footer><button onClick={() => setModal('')}>Cancel</button><button onClick={() => { logout(); setModal(''); flash('You are signed out of this demo.') }}>Logout</button></footer></div>}
      </section>
    </div>}
  </div>
}
