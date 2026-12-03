import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiShoppingCart, FiInstagram, FiMenu, FiX, FiUser } from 'react-icons/fi'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useProfile } from '../context/ProfileContext'
import { useLanguage } from '../context/LanguageContext'
import './Navbar.css'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)
  const [logoutConfirmed, setLogoutConfirmed] = useState(false)
  const menuRef = useRef(null)
  const { language, setLanguage, t } = useLanguage()
  const { cartCount, setIsCartOpen } = useCart()
  const { profile, logout } = useProfile()
  const location = useLocation()
  const { pathname } = location

  useEffect(() => {
    if (!profile) {
      setIsProfileOpen(false)
      setIsLogoutModalOpen(false)
      setLogoutConfirmed(false)
    }
  }, [profile])

  const navLinks = [
    { to: '/', label: 'Home' },
    { href: '#description', label: 'Products' },
    { href: '#benefits', label: 'Why Choose Us' },
    { href: '#reviews', label: 'Testimonials' },
    { href: '#faq', label: 'FAQ' },
    { to: '/contact', label: 'Contact' }
  ]

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined
    const closeOnOutside = (event) => { if (!menuRef.current?.contains(event.target)) setIsMobileMenuOpen(false) }
    const closeOnScroll = () => setIsMobileMenuOpen(false)
    document.addEventListener('pointerdown', closeOnOutside)
    window.addEventListener('scroll', closeOnScroll, { passive: true })
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside)
      window.removeEventListener('scroll', closeOnScroll)
    }
  }, [isMobileMenuOpen])

  useEffect(() => { setIsMobileMenuOpen(false) }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Set scrolled state for background change
      setScrolled(currentScrollY > 0)

      // Hide/show navbar based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scrolling down - hide navbar
        setIsVisible(false)
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up - show navbar
        setIsVisible(true)
      }

      // Always show navbar at the top
      if (currentScrollY < 10) {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    const handleScrollWithThreshold = () => {
      requestAnimationFrame(handleScroll)
    }

    window.addEventListener('scroll', handleScrollWithThreshold, { passive: true })
    return () => window.removeEventListener('scroll', handleScrollWithThreshold)
  }, [lastScrollY])

  const profileView = location.state?.accountTab || 'profile'
  const hideMainNavbar = pathname === '/account-settings'
    || (pathname === '/profile' && ['profile', 'wishlist', 'settings'].includes(profileView))

  if (hideMainNavbar) return null

  return (
    <motion.nav
      className={`navbar ${isVisible ? 'navbar-visible' : 'navbar-hidden'}`}
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <div className="container navbar-container" ref={menuRef}>
        <motion.div 
          className="navbar-logo"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1>Active Core Herbs</h1>
        </motion.div>

        <nav className="navbar-page-links" aria-label="Main navigation">
          <Link to="/" className={pathname === '/' ? 'active' : ''} aria-current={pathname === '/' ? 'page' : undefined}>{t('Home')}</Link>
          <Link to="/contact" className={pathname === '/contact' ? 'active' : ''} aria-current={pathname === '/contact' ? 'page' : undefined}>{t('Contact')}</Link>
        </nav>

        <motion.div 
          className="navbar-icons"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <button
            className="navbar-icon mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
          <div className="language-switcher" role="group" aria-label="Language">
            <button type="button" className={language === 'en' ? 'selected' : ''} onClick={() => setLanguage('en')}>EN</button>
            <button type="button" className={language === 'hi' ? 'selected' : ''} onClick={() => setLanguage('hi')}>हिंदी</button>
          </div>

          <a 
            href="https://www.instagram.com/activecoreherbs?igsh=MWg5ZmRkNjd6bHBscQ==" 
            target="_blank" 
            rel="noopener noreferrer"
            className="navbar-icon"
          >
            <FiInstagram size={24} />
          </a>
          <button 
            className="navbar-icon cart-icon"
            onClick={() => setIsCartOpen(true)}
          >
            <FiShoppingCart size={24} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  className="cart-count"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          {profile && <div
            className="profile-menu-area"
            onMouseEnter={() => setIsProfileOpen(true)}
            onMouseLeave={() => setIsProfileOpen(false)}
            onKeyDown={(event) => event.key === 'Escape' && (setIsProfileOpen(false), setIsLogoutModalOpen(false))}
          >
            <button
              type="button"
              className="navbar-icon profile-nav-link"
              aria-label="My profile"
              aria-haspopup="true"
              aria-expanded={isProfileOpen}
              onClick={() => setIsProfileOpen((open) => !open)}
            >
              <FiUser size={22} />
            </button>
            <AnimatePresence>
              {isProfileOpen && <motion.div
                className="profile-dropdown"
                initial={{ opacity: 0, y: -7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -7 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              >
                <Link to="/profile" state={{ accountTab: 'profile' }} className="profile-dropdown-user" onClick={() => setIsProfileOpen(false)}>
                  <strong>Hello, {profile.fullName || 'there'}</strong>
                  {profile.mobile && <span>{profile.mobile}</span>}
                </Link>
                <div className="profile-dropdown-divider" />
                <nav className="profile-dropdown-links" aria-label="Account menu">
                  <Link to="/profile" state={{ accountTab: 'orders' }} onClick={() => setIsProfileOpen(false)}>Orders</Link>
                  <Link to="/profile" state={{ accountTab: 'wishlist' }} onClick={() => setIsProfileOpen(false)}>Wishlist</Link>
                  <Link to="/profile" state={{ accountTab: 'addresses' }} onClick={() => setIsProfileOpen(false)}>Saved Addresses</Link>
                  <Link to="/account-settings" onClick={() => setIsProfileOpen(false)}>Account Settings</Link>
                </nav>
                <div className="profile-dropdown-divider" />
                <nav className="profile-dropdown-links" aria-label="Profile actions">
                  <Link to="/profile" state={{ accountTab: 'profile' }} onClick={() => setIsProfileOpen(false)}>Edit Profile</Link>
                  <button type="button" onClick={() => { setIsProfileOpen(false); setLogoutConfirmed(false); setIsLogoutModalOpen(true) }}>Logout</button>
                </nav>
              </motion.div>}
            </AnimatePresence>
          </div>}
        </motion.div>
      </div>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-nav-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-language-switcher"><button type="button" className={language === 'en' ? 'selected' : ''} onClick={() => setLanguage('en')}>EN</button><button type="button" className={language === 'hi' ? 'selected' : ''} onClick={() => setLanguage('hi')}>हिंदी</button></div>
            {navLinks.map((link) => link.to ? (
              <Link key={link.to} to={link.to} className={pathname === link.to ? 'active' : ''} aria-current={pathname === link.to ? 'page' : undefined} onClick={() => setIsMobileMenuOpen(false)}>{t(link.label)}</Link>
            ) : (
              <Link key={link.href} to={pathname === '/' ? link.href : `/${link.href}`} onClick={() => setIsMobileMenuOpen(false)}>{t(link.label)}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isLogoutModalOpen && <motion.div
          className="profile-logout-backdrop"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && setIsLogoutModalOpen(false)}
        >
          <motion.section
            className="profile-logout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-logout-title"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
          >
            <h2 id="profile-logout-title">{logoutConfirmed ? 'You are signed out of this demo.' : 'Are you sure you want to log out?'}</h2>
            <div className="profile-logout-actions">
              {logoutConfirmed
                ? <button type="button" className="profile-logout-primary" onClick={() => setIsLogoutModalOpen(false)}>Close</button>
                : <><button type="button" onClick={() => setIsLogoutModalOpen(false)}>Cancel</button><button type="button" className="profile-logout-primary" onClick={() => { logout(); setIsProfileOpen(false); setIsLogoutModalOpen(false) }}>Logout</button></>}
            </div>
          </motion.section>
        </motion.div>}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
