import React, { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { FiUser, FiPackage, FiMapPin, FiHeart, FiSettings, FiLogOut, FiEdit2, FiX, FiPlus, FiCheck, FiTruck, FiShoppingBag, FiShield, FiStar, FiArrowLeft, FiArrowRight, FiSearch, FiChevronRight, FiCalendar, FiRotateCcw, FiTag, FiHome, FiCreditCard } from 'react-icons/fi'
import { useProfile } from '../context/ProfileContext'
import { useCart } from '../context/CartContext'
import { products, getDiscountPercentage } from '../data/products'
import AnnouncementBar from '../components/AnnouncementBar'
import Navbar from '../components/Navbar'
import './ProfilePage.css'

const fields = [['fullName','Full Name'],['mobile','Mobile Number'],['email','Email Address'],['address','Address'],['city','City'],['state','State'],['pincode','Pincode']]
const profileEditFields = [['fullName','Full Name','text','name'],['mobile','Mobile Number','tel','tel'],['email','Email Address','email','email'],['address','Complete Address','text','street-address'],['city','City','text','address-level2'],['state','State','text','address-level1'],['pincode','Pincode','text','postal-code']]
const initialProfile = { userId: 'ACH-DEMO-2025', fullName: 'Demo User', mobile: '+91 98765 43210', email: 'demo.user@email.com', address: '24, Green Park Extension', city: 'New Delhi', state: 'Delhi', pincode: '110016' }
const initialAddresses = [
  { id: 1, label: 'Home', name: 'Demo User', mobile: '+91 98765 43210', address: '24, Green Park Extension', city: 'New Delhi', state: 'Delhi', pincode: '110016', isDefault: true },
  { id: 2, label: 'Work', name: 'Demo User', mobile: '+91 98765 43210', address: 'Suite 402, Meridian Business Park', city: 'Gurugram', state: 'Haryana', pincode: '122002', isDefault: false },
]
const demoOrders = [
  { id: 'ACH-240918-0082', date: '18 Sep 2025', status: 'On the way', qty: 2, price: 2998, step: 2, expectedDelivery: '23 Sep 2025' },
  { id: 'ACH-240805-0041', date: '05 Aug 2025', status: 'Delivered', qty: 1, price: 1499, step: 3, deliveryDate: '09 Aug 2025' },
]
const navItems = [ ['profile','My Profile',FiUser], ['orders','My Orders',FiPackage], ['addresses','Saved Addresses',FiMapPin], ['wishlist','Wishlist',FiHeart], ['settings','Account Settings',FiSettings] ]
const orderSidebarItems = [
  ['overview','Account Overview',FiHome], ['orders','Orders & Returns',FiPackage], ['coupons','Coupons',FiTag], ['cards','Saved Cards',FiCreditCard],
  ['addresses','Saved Addresses',FiMapPin], ['wishlist','Wishlist',FiHeart], ['profile','Profile',FiUser], ['settings','Account Settings',FiSettings],
]
const orderProgress = ['Order Placed', 'Packed', 'Shipped', 'Delivered']

const getOrderKind = (status = '') => {
  const normalized = status.toLowerCase()
  if (normalized.includes('cancel')) return 'cancelled'
  if (normalized.includes('return')) return 'returned'
  if (normalized.includes('deliver')) return 'delivered'
  return 'processing'
}

export default function ProfilePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { orderId } = useParams()
  const isOrderDetails = Boolean(orderId)
  const { profile: savedProfile, saveProfile, logout } = useProfile()
  const { addToCart } = useCart()
  const [active, setActive] = useState(isOrderDetails ? 'orders' : location.state?.accountTab === 'settings' ? 'profile' : location.state?.accountTab || 'profile')
  const [profile, setProfile] = useState({ ...initialProfile, ...(savedProfile || {}) })
  const [modal, setModal] = useState('')
  const [editingAddress, setEditingAddress] = useState(null)
  const [form, setForm] = useState(profile)
  const [addresses, setAddresses] = useState(initialAddresses)
  const [wishlisted, setWishlisted] = useState(products.map(product => String(product.id)))
  const [similarFor, setSimilarFor] = useState(null)
  const [notice, setNotice] = useState('')
  const [orderSearch, setOrderSearch] = useState('')
  const [orderFilter, setOrderFilter] = useState('all')
  useEffect(() => {
    const routeState = location.state || {}
    if (isOrderDetails) setActive('orders')
    else if (navItems.some(([key]) => key === routeState.accountTab) && routeState.accountTab !== 'settings') setActive(routeState.accountTab)
  }, [location.key, isOrderDetails])
  const flash = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 2600) }
  const openProfileEdit = () => { setForm(profile); setModal('profile') }
  const saveProfileForm = (event) => { event.preventDefault(); const next = { ...form, userId: profile.userId }; saveProfile(next); setProfile(next); setModal(''); flash('Your profile has been updated.') }
  const editAddress = (address = null) => {
    setEditingAddress(address)
    if (!address) {
      setForm({ name: '', mobile: '', pincode: '', state: '', houseNumber: '', street: '', locality: '', city: '', type: 'home', isDefault: addresses.length === 0 })
    } else {
      const addressParts = (address.address || '').split(',').map(part => part.trim()).filter(Boolean)
      setForm({
        name: address.name || '', mobile: address.mobile || '', pincode: address.pincode || '', state: address.state || '',
        houseNumber: address.houseNumber || addressParts.shift() || '', street: address.street || addressParts.join(', '),
        locality: address.locality || address.city || '', city: address.city || '', type: address.type || (address.label === 'Work' ? 'office' : 'home'),
        isDefault: Boolean(address.isDefault),
      })
    }
    setModal('address')
  }
  const saveAddress = (event) => {
    event.preventDefault()
    const nextId = editingAddress?.id || Date.now()
    const nextAddress = {
      ...form,
      id: nextId,
      label: form.type === 'office' ? 'Work' : 'Home',
      address: [form.houseNumber, form.street, form.locality].filter(Boolean).join(', '),
      isDefault: Boolean(form.isDefault) || addresses.length === 0,
    }
    setAddresses(previous => {
      const updated = editingAddress
        ? previous.map(address => address.id === editingAddress.id ? nextAddress : address)
        : [...previous, nextAddress]
      return nextAddress.isDefault ? updated.map(address => ({ ...address, isDefault: address.id === nextId })) : updated
    })
    setModal('')
    flash(editingAddress ? 'Address updated.' : 'New address saved.')
  }
  const removeAddress = (address) => {
    if (!window.confirm(`Remove ${address.label.toLowerCase()} address for ${address.name}?`)) return
    setAddresses(previous => {
      const remaining = previous.filter(item => item.id !== address.id)
      if (address.isDefault && remaining.length) remaining[0] = { ...remaining[0], isDefault: true }
      return remaining
    })
    flash('Address removed.')
  }
  const makeDefaultAddress = (selected) => setAddresses(previous => previous.map(address => ({ ...address, isDefault: address.id === selected.id })))
  const toggleWish = (id) => setWishlisted(prev => prev.includes(String(id)) ? prev.filter(x => x !== String(id)) : [...prev, String(id)])
  const handleLogout = () => { logout(); setModal(''); flash('You are signed out of this demo.') }
  const filteredOrders = useMemo(() => demoOrders.filter(order => {
    const kind = getOrderKind(order.status)
    const matchesFilter = orderFilter === 'all' || kind === orderFilter
    const query = orderSearch.trim().toLowerCase()
    const matchesSearch = !query || `${order.id} ${products[0].name} Active Core Herbs`.toLowerCase().includes(query)
    return matchesFilter && matchesSearch
  }), [orderFilter, orderSearch])
  const selectedOrder = demoOrders.find(order => order.id === orderId)
  const goToOrders = () => navigate('/profile', { state: { accountTab: 'orders' } })
  const navigateBackPage = () => {
    if (window.history.length > 1) navigate(-1)
    else navigate('/')
  }
  const backButton = <button className="account-page-back" type="button" onClick={navigateBackPage}><FiArrowLeft aria-hidden="true"/><span>Back</span></button>
  const wishlistProducts = products.filter(product => wishlisted.includes(String(product.id)))
  const similarProducts = similarFor
    ? products.filter(product => product.id !== similarFor && product.category === products.find(item => item.id === similarFor)?.category && product.stock > 0)
    : []
  const showSimilar = (product) => {
    const matches = products.filter(item => item.id !== product.id && item.category === product.category && item.stock > 0)
    if (matches.length) setSimilarFor(product.id)
    else flash('No similar in-stock products are available right now.')
  }
  const defaultAddress = addresses.find(address => address.isDefault)
  const otherAddresses = addresses.filter(address => !address.isDefault)
  const renderAddressCard = (address, isDefaultAddress = false) => <article className="saved-address-card" key={address.id}>
    <div className="saved-address-card-heading"><strong>{address.name}</strong><span>{(address.type || (address.label === 'Work' ? 'office' : 'home')).toUpperCase()}</span></div>
    <p>{address.address}</p>
    <p>{address.city}, {address.state} {address.pincode}</p>
    <p>Mobile: {address.mobile}</p>
    {isDefaultAddress && <small className="saved-address-default-label">DEFAULT ADDRESS</small>}
    <div className="saved-address-actions">
      <button onClick={() => editAddress(address)}>EDIT</button>
      {!isDefaultAddress && <button onClick={() => makeDefaultAddress(address)}>SET AS DEFAULT</button>}
      <button onClick={() => removeAddress(address)}>REMOVE</button>
    </div>
  </article>

  if (active === 'profile' && !isOrderDetails) return <div className="profile-settings-page">
    <AnnouncementBar />
    <Navbar />
    <main className="profile-settings-main">
      {backButton}
      <header className="profile-settings-heading"><h1>Account Settings</h1></header>
      <section className="profile-settings-section" aria-labelledby="profile-settings-title">
        <div className="profile-settings-section-heading"><h2 id="profile-settings-title">Profile Information</h2><p>Update your personal and contact details.</p></div>
        <form className="profile-settings-form" onSubmit={saveProfileForm}>
          {profileEditFields.map(([key, label, type, autoComplete]) => <label className={key === 'address' ? 'profile-settings-field profile-settings-field-wide' : 'profile-settings-field'} key={key}>
            {label}
            <input type={type} name={key} autoComplete={autoComplete} required value={form[key] || ''} onChange={event => setForm(previous => ({ ...previous, [key]: event.target.value }))}/>
          </label>)}
          <div className="profile-settings-actions">
            <button className="profile-settings-cancel" type="button" onClick={() => setForm(profile)}>Cancel</button>
            <button className="profile-settings-save" type="submit">Save Changes</button>
          </div>
        </form>
      </section>
    </main>
    {notice && <div className="account-toast" role="status"><FiCheck/>{notice}</div>}
  </div>

  if (active === 'wishlist' && !isOrderDetails) return <div className="wishlist-page">
    <AnnouncementBar />
    <Navbar />
    <main className="wishlist-container">
      {backButton}
      <div className="wishlist-heading-row">
        <div><h1>{similarFor ? 'Similar Products' : 'My Wishlist'}</h1><span>{wishlistProducts.length} items</span></div>
        {similarFor && <button className="wishlist-back" onClick={() => setSimilarFor(null)}>Back to Wishlist</button>}
      </div>
      <div className="wishlist-product-grid">
        {(similarFor ? similarProducts : wishlistProducts).map(product => {
          const isOutOfStock = product.stock !== undefined && product.stock <= 0
          return <article className="wishlist-product-card" key={product.id}>
            <div className="wishlist-product-image">
              <img src={product.image} alt={product.name}/>
              {!similarFor && <button className="wishlist-remove" aria-label={`Remove ${product.name} from wishlist`} onClick={() => toggleWish(product.id)}><FiX/></button>}
              {isOutOfStock && <div className="wishlist-stock-overlay">OUT OF STOCK</div>}
            </div>
            <div className="wishlist-product-info">
              <h2 title={product.name}>{product.name}</h2>
              <div className="wishlist-price-line"><strong>₹{product.price.toLocaleString('en-IN')}</strong><del>₹{product.originalPrice.toLocaleString('en-IN')}</del><span>{getDiscountPercentage(product)}</span></div>
            </div>
            <div className="wishlist-product-action">
              {isOutOfStock
                ? <button onClick={() => showSimilar(product)}>SHOW SIMILAR</button>
                : <button onClick={() => { addToCart(product); flash(`${product.name} moved to your bag.`) }}>MOVE TO BAG</button>}
            </div>
          </article>
        })}
      </div>
      {!similarFor && wishlistProducts.length === 0 && <div className="wishlist-empty"><h2>Your wishlist is empty</h2><p>Save products here to find them easily later.</p></div>}
      {similarFor && similarProducts.length === 0 && <div className="wishlist-empty"><h2>No similar products available</h2><p>Try again when more products are in stock.</p></div>}
    </main>
    {notice && <div className="account-toast" role="status"><FiCheck/>{notice}</div>}
  </div>

  const isOrdersArea = active === 'orders' || isOrderDetails
  return <div className={`account-page ${isOrdersArea ? 'account-page-orders' : ''} ${active === 'addresses' ? 'account-page-addresses' : ''}`}><AnnouncementBar />
    <main className={`account-main ${isOrdersArea ? 'account-main-orders' : ''} ${active === 'addresses' ? 'account-main-addresses' : ''}`}>{active !== 'addresses' && <div className="account-leaf account-leaf-right">❧</div>}
      <div className={`account-container ${isOrdersArea ? 'account-container-orders' : ''} ${active === 'addresses' ? 'account-container-addresses' : ''}`}>
        <div className={`account-layout ${isOrdersArea ? 'account-layout-orders' : ''} ${active === 'addresses' ? 'account-layout-addresses' : ''}`}>
          {!isOrdersArea && active !== 'addresses' && <aside className="account-sidebar">
            {(active === 'orders' || isOrderDetails) && <div className="orders-account-title">MY ACCOUNT</div>}
            <div className={`account-user ${(active === 'orders' || isOrderDetails) ? 'orders-account-user' : ''}`}><span className="account-user-avatar">{profile.fullName.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase()}</span><div><small>CUSTOMER ACCOUNT</small><strong>{profile.fullName}</strong><span>{profile.email}</span></div></div>
            <nav className={`account-nav ${(active === 'orders' || isOrderDetails) ? 'orders-account-nav' : ''}`} aria-label="Account pages">
              {(active === 'orders' || isOrderDetails ? orderSidebarItems : navItems).map(([key,label,Icon]) => <button key={key} className={key === active || (key === 'overview' && active === 'profile') ? 'active' : ''} onClick={() => {
                if (key === 'settings') { navigate('/account-settings'); return }
                if (key === 'coupons') { flash('No coupons are available right now.'); return }
                if (key === 'cards') { flash('Saved cards are not available in this demo.'); return }
                if (key === 'overview') { setActive('profile'); if (isOrderDetails) navigate('/profile', { state: { accountTab: 'profile' } }); return }
                if (key === 'orders' && isOrderDetails) { goToOrders(); return }
                if (isOrderDetails) navigate('/profile', { state: { accountTab: key } })
                setActive(key)
              }}><Icon /><span>{label}</span>{key === 'wishlist' && wishlisted.length > 0 && <em>{wishlisted.length}</em>}</button>)}
              <div className="account-nav-divider"/><button className="account-logout-link" onClick={() => setModal('logout')}><FiLogOut /><span>Logout</span></button>
            </nav>
            <div className="account-sidebar-note"><FiShield /><span>Your information is protected<br/>with secure encryption.</span></div>
          </aside>}
          <section className="account-content" aria-live="polite">
            {active === 'addresses' && <section className="saved-addresses-page">
              {backButton}
              <div className="saved-addresses-heading"><h1>Saved Addresses</h1><button onClick={() => editAddress()}><FiPlus/> ADD NEW ADDRESS</button></div>
              <section className="saved-address-group"><h2>DEFAULT ADDRESS</h2>{defaultAddress ? renderAddressCard(defaultAddress, true) : <p className="saved-address-empty">No default address selected.</p>}</section>
              {otherAddresses.length > 0 && <section className="saved-address-group"><h2>OTHER ADDRESSES</h2><div className="saved-address-list">{otherAddresses.map(address => renderAddressCard(address))}</div></section>}
            </section>}
            {active === 'profile' && <section className="account-card profile-summary"><div className="account-card-heading"><div className="account-icon-circle"><FiUser/></div><div><h3>Personal Information</h3><p>Your details are used to personalize your experience.</p></div><button className="account-outline" onClick={openProfileEdit}><FiEdit2/> Edit Profile</button></div><div className="profile-data-grid">{[['DEMO USER ID',profile.userId],...fields.map(([k,l])=>[l,profile[k] || '—'])].map(([label,value])=><div className="profile-data" key={label}><small>{label}</small><span>{value}</span></div>)}</div></section>}
            {active === 'orders' && !isOrderDetails && <section className="orders-page">
              {backButton}
              <div className="orders-page-heading"><div><span className="account-eyebrow">ORDERS &amp; RETURNS</span><h1>All Orders</h1><p>Review your purchases and order updates.</p></div><span className="orders-count">{demoOrders.length} orders</span></div>
              <div className="orders-toolbar">
                <label className="orders-search"><FiSearch/><input type="search" value={orderSearch} onChange={event => setOrderSearch(event.target.value)} placeholder="Search by product or order ID" aria-label="Search orders"/></label>
                <label className="orders-filter-label">Filter orders<select value={orderFilter} onChange={event => setOrderFilter(event.target.value)} aria-label="Filter orders"><option value="all">All Orders</option><option value="delivered">Delivered</option><option value="processing">Processing</option><option value="cancelled">Cancelled</option><option value="returned">Returned</option></select></label>
              </div>
              <div className="orders-list">
                {filteredOrders.map(order => {
                  const kind = getOrderKind(order.status)
                  const StatusIcon = kind === 'delivered' ? FiCheck : kind === 'cancelled' ? FiX : kind === 'returned' ? FiRotateCcw : FiTruck
                  return <article
                    className={`account-card order-card order-card-${kind}`}
                    key={order.id}
                    role="link"
                    tabIndex={0}
                    onClick={event => !event.target.closest('button, a, select') && navigate(`/profile/orders/${order.id}`)}
                    onKeyDown={event => (event.key === 'Enter' || event.key === ' ') && navigate(`/profile/orders/${order.id}`)}
                  >
                    <div className="order-card-meta"><span className={`order-status order-status-${kind}`}><StatusIcon/> {kind === 'processing' ? 'Processing' : order.status}</span><span><FiCalendar/> Order placed {order.date}</span><b>Order #{order.id}</b></div>
                    <div className="orders-product-row">
                      <img src={products[0].image} alt={`${products[0].name} herbal supplement`}/>
                      <div className="orders-product-info"><span className="orders-brand">ACTIVE CORE HERBS</span><h2>{products[0].name}</h2><p>Premium herbal blend · 60 capsules</p><span>Qty: {order.qty} <i>·</i> Variant: 60 capsules</span></div>
                      <div className="orders-price"><small>Order amount</small><strong>₹{order.price.toLocaleString('en-IN')}</strong></div>
                      <FiChevronRight className="orders-chevron"/>
                    </div>
                    {kind === 'delivered' && <div className="orders-status-note delivered-note"><FiCheck/><span>Delivered on {order.deliveryDate || order.date}. Return or exchange support is available through customer care.</span></div>}
                    {kind === 'processing' && <div className="orders-status-note"><FiTruck/><span>{order.status}{order.expectedDelivery ? ` · Expected delivery by ${order.expectedDelivery}` : ' · Your order is being processed.'}</span></div>}
                    {kind === 'cancelled' && <div className="orders-status-note cancelled-note"><FiX/><span>Cancelled on {order.cancelledDate || order.date}{order.cancellationReason ? ` · ${order.cancellationReason}` : ''}</span></div>}
                    {kind === 'returned' && <div className="orders-status-note"><FiRotateCcw/><span>Return status: {order.returnStatus || 'In progress'}</span></div>}
                    {kind === 'delivered' && <div className="order-review-strip"><div><span>Rate this product</span><div className="order-review-stars" aria-label="5 star rating">{[1,2,3,4,5].map(star => <FiStar key={star} fill="currentColor"/>)}</div></div><button onClick={event => { event.stopPropagation(); flash('Review form is not available for this demo order yet.') }}>Write Review <FiChevronRight/></button><button className="order-buy-again" onClick={event => { event.stopPropagation(); addToCart(products[0]); flash(`${products[0].name} added to your cart.`) }}>Buy Again</button></div>}
                    {kind !== 'delivered' && <div className="orders-card-actions"><button className="account-primary" onClick={event => { event.stopPropagation(); addToCart(products[0]); flash(`${products[0].name} added to your cart.`) }}><FiShoppingBag/> Buy Again</button></div>}
                  </article>
                })}
                {filteredOrders.length === 0 && <div className="orders-empty"><FiPackage/><h2>No orders found</h2><p>Try a different search or order status.</p></div>}
              </div>
            </section>}
            {isOrderDetails && selectedOrder && (() => {
              const kind = getOrderKind(selectedOrder.status)
              const address = addresses[0]
              const unitPrice = selectedOrder.price / selectedOrder.qty
              return <section className="order-details-page">
                <button className="order-back-button" onClick={goToOrders}><FiArrowRight/> Back to My Orders</button>
                <div className="order-details-title"><div><span className="account-eyebrow">ORDER DETAILS</span><h1>Order #{selectedOrder.id}</h1></div><button className="account-outline" onClick={() => window.print()}>Download Invoice <FiArrowRight/></button></div>
                <section className="order-detail-product account-card">
                  <img src={products[0].image} alt={`${products[0].name} herbal supplement`}/>
                  <div><span className="orders-brand">ACTIVE CORE HERBS</span><h2>{products[0].name}</h2><p>Premium herbal blend · 60 capsules</p><p>Quantity: {selectedOrder.qty} <i>·</i> Variant: 60 capsules</p><span className={`order-status order-status-${kind}`}>{kind === 'delivered' ? <FiCheck/> : kind === 'cancelled' ? <FiX/> : <FiTruck/>}{selectedOrder.status}</span></div>
                </section>
                <div className="order-details-grid">
                  <section className="account-card order-detail-panel-card"><h2>Delivery updates</h2><p className="order-delivery-message">{kind === 'delivered' ? `Delivered on ${selectedOrder.deliveryDate || selectedOrder.date}` : selectedOrder.expectedDelivery ? `Expected delivery by ${selectedOrder.expectedDelivery}` : selectedOrder.status}</p><div className="order-detail-tracking">{orderProgress.map((step, index) => <div className={`orders-progress-step ${kind === 'delivered' || index < selectedOrder.step ? 'complete' : ''} ${kind === 'processing' && index === selectedOrder.step ? 'current' : ''}`} key={step}><span>{kind === 'delivered' || index < selectedOrder.step ? <FiCheck/> : index + 1}</span><small>{step}</small></div>)}</div><h3>Order updates</h3><div className="order-update-line"><span/><div><strong>Order placed</strong><small>{selectedOrder.date}</small></div></div>{kind === 'processing' && <div className="order-update-line"><span/><div><strong>{selectedOrder.status}</strong><small>Latest update</small></div></div>}{kind === 'delivered' && <div className="order-update-line"><span/><div><strong>Delivered</strong><small>{selectedOrder.deliveryDate || selectedOrder.date}</small></div></div>}</section>
                  <section className="account-card order-detail-panel-card"><h2>Delivery address</h2><strong>{address.name}</strong><p>{address.address}, {address.city}, {address.state} {address.pincode}</p><div className="order-contact"><span>Contact details</span><b>{profile.mobile}</b><b>{profile.email}</b></div></section>
                  <section className="account-card order-detail-panel-card"><h2>Price details</h2><div className="order-price-line"><span>Price ({selectedOrder.qty} item{selectedOrder.qty > 1 ? 's' : ''})</span><span>₹{unitPrice.toLocaleString('en-IN')} × {selectedOrder.qty}</span></div><div className="order-price-line"><span>Delivery</span><span className="free-delivery">Free</span></div><div className="order-price-total"><strong>Total amount</strong><strong>₹{selectedOrder.price.toLocaleString('en-IN')}</strong></div><div className="order-payment-status"><FiCheck/> Payment status: Paid · Visa ending 2048</div></section>
                  <section className="account-card order-detail-panel-card"><h2>Complete order information</h2><div className="order-info-line"><span>Order ID</span><b>{selectedOrder.id}</b></div><div className="order-info-line"><span>Order date</span><b>{selectedOrder.date}</b></div><div className="order-info-line"><span>Quantity</span><b>{selectedOrder.qty}</b></div><div className="order-info-line"><span>Order status</span><b>{selectedOrder.status}</b></div><div className="order-info-line"><span>Sold by</span><b>Active Core Herbs</b></div></section>
                </div>
              </section>
            })()}
            {isOrderDetails && !selectedOrder && <div className="orders-empty"><FiPackage/><h2>Order not found</h2><button className="account-outline" onClick={goToOrders}>Back to My Orders</button></div>}
          </section>
        </div>
      </div>
    </main>
    {notice&&<div className="account-toast" role="status"><FiCheck/>{notice}</div>}
    {modal === 'address' && <div className="saved-address-modal-backdrop" onMouseDown={event => event.target === event.currentTarget && setModal('')}>
      <section className="saved-address-modal" role="dialog" aria-modal="true" aria-labelledby="saved-address-modal-title">
        <header className="saved-address-modal-header"><h2 id="saved-address-modal-title">{editingAddress ? 'EDIT ADDRESS' : 'ADD NEW ADDRESS'}</h2><button type="button" onClick={() => setModal('')} aria-label="Close"><FiX/></button></header>
        <form className="saved-address-form" onSubmit={saveAddress}>
          <div className="saved-address-form-fields">
            <label className="saved-address-field">Name *<input required value={form.name || ''} onChange={event => setForm(previous => ({ ...previous, name: event.target.value }))}/></label>
            <label className="saved-address-field">Mobile *<input required type="tel" pattern="[0-9+() -]{10,18}" value={form.mobile || ''} onChange={event => setForm(previous => ({ ...previous, mobile: event.target.value }))}/></label>
            <div className="saved-address-field-row">
              <label className="saved-address-field">Pincode *<input required inputMode="numeric" pattern="[0-9]{6}" value={form.pincode || ''} onChange={event => setForm(previous => ({ ...previous, pincode: event.target.value }))}/></label>
              <label className="saved-address-field">State *<input required value={form.state || ''} onChange={event => setForm(previous => ({ ...previous, state: event.target.value }))}/></label>
            </div>
            <label className="saved-address-field">House Number / Tower / Block *<input required value={form.houseNumber || ''} onChange={event => setForm(previous => ({ ...previous, houseNumber: event.target.value }))}/></label>
            <label className="saved-address-field">Address (Building, Street, Area) *<input required value={form.street || ''} onChange={event => setForm(previous => ({ ...previous, street: event.target.value }))}/></label>
            <label className="saved-address-field">Locality / Town *<input required value={form.locality || ''} onChange={event => setForm(previous => ({ ...previous, locality: event.target.value }))}/></label>
            <label className="saved-address-field">City / District *<input required value={form.city || ''} onChange={event => setForm(previous => ({ ...previous, city: event.target.value }))}/></label>
            <fieldset className="saved-address-type"><legend>TYPE OF ADDRESS *</legend>
              <label><input required type="radio" name="address-type" value="home" checked={form.type === 'home'} onChange={event => setForm(previous => ({ ...previous, type: event.target.value }))}/> HOME</label>
              <label><input type="radio" name="address-type" value="office" checked={form.type === 'office'} onChange={event => setForm(previous => ({ ...previous, type: event.target.value }))}/> OFFICE</label>
            </fieldset>
            <label className="saved-address-default-check"><input type="checkbox" checked={Boolean(form.isDefault)} onChange={event => setForm(previous => ({ ...previous, isDefault: event.target.checked }))}/> Make this as my default address</label>
          </div>
          <footer className="saved-address-modal-footer"><button type="button" onClick={() => setModal('')}>CANCEL</button><button type="submit">SAVE</button></footer>
        </form>
      </section>
    </div>}
    {modal && modal !== 'address' && <div className="account-modal-backdrop" onMouseDown={event => event.target === event.currentTarget && setModal('')}><section className={`account-modal ${modal === 'logout' ? 'logout-modal' : ''}`} role="dialog" aria-modal="true">
      <button className="modal-close" onClick={() => setModal('')} aria-label="Close"><FiX/></button>
      {modal === 'logout' ? <><div className="logout-illustration"><span className="logout-sun"/><div className="logout-door"><FiArrowRight/></div><FiLogOut className="logout-person"/></div><span className="account-eyebrow">TAKE A LITTLE BREAK</span><h2>Leaving so soon?</h2><p>Are you sure you want to log out of your Active Core Herbs account?</p><div className="modal-actions"><button className="account-outline" onClick={() => setModal('')}>Stay signed in</button><button className="account-primary" onClick={handleLogout}><FiLogOut/> Logout</button></div></> : <><span className="account-eyebrow">YOUR ACCOUNT</span><h2>Edit Profile</h2><p>Keep your personal information up to date.</p><form className="account-form" onSubmit={saveProfileForm}>{fields.filter(([key]) => key !== 'userId').map(([key,label]) => <label key={key}>{label}<input required value={form[key] || ''} onChange={event => setForm(previous => ({ ...previous, [key]: event.target.value }))}/></label>)}<button className="account-primary modal-save" type="submit">Save changes <FiArrowRight/></button></form></>}
    </section></div>}
  </div>
}
