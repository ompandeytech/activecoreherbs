import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiShoppingCart, FiChevronDown, FiCheck, FiStar, FiTruck, FiShield, FiCreditCard, FiMail, FiPhone, FiUser, FiTrendingUp, FiHeart, FiDroplet, FiActivity, FiAward, FiChevronLeft, FiChevronRight, FiSearch, FiClock, FiWind } from 'react-icons/fi';
import { FaCartShopping, FaBagShopping, FaLeaf, FaLock, FaTruck, FaLeaf as FaLeaf6, FaBolt, FaHandFist, FaPersonRunning, FaShieldHalved, FaArrowRight, FaSpoon, FaMars } from 'react-icons/fa6';
import { getDiscountPercentage, products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import AnnouncementBar from '../components/AnnouncementBar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Testimonials from '../components/Testimonials';
import CartDrawer from '../components/CartDrawer';
import CheckoutModal from '../components/CheckoutModal';
import BlogJournal from '../components/BlogJournal';
import img1 from '../assets/images/img1.png';
import img7 from '../assets/images/img7.png';
import blackProductImage from '../assets/images/black.png';
import img6 from '../assets/images/img6.png';
import ashwagandhaFallback from '../assets/herbs/ashwagandha.jpg';
import shatavariFallback from '../assets/herbs/shatavari.jpg';
import safedMusliFallback from '../assets/herbs/safed-musli.jpg';
import gokhruFallback from '../assets/herbs/gokhru.jpg';
import kaunchBeejFallback from '../assets/herbs/kaunch-beej.jpg';
import vidarikandFallback from '../assets/herbs/vidarikand.jpg';
import shilajitFallback from '../assets/herbs/shilajit.jpg';
import amalakiFallback from '../assets/herbs/amalaki.jpg';
import './ProductDetailsPage.css';

const whyLovePhrases = ['Pure & Safe', 'For Your Daily Wellness'];

const ProductDetailsPage = ({ useDefaultProduct = false }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { addToCart, setIsCheckoutOpen } = useCart();
  
  // If useDefaultProduct is true (landing page), use black-edition by default
  // Otherwise use the slug from URL params
  const productSlug = useDefaultProduct ? 'black-edition' : slug;
  const product = products.find(p => p.slug === productSlug);
  const relatedProducts = products.filter(p => p.slug !== productSlug);
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [whyLovePhraseIndex, setWhyLovePhraseIndex] = useState(0);
  const [herbBlendEntered, setHerbBlendEntered] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);
  const sectionRefs = useRef({});
  const galleryFocusRef = useRef(false);

  const tabs = ['description', 'benefits', 'ingredients', 'comparison', 'reviews', 'faq'];

  const herbBlendReveal = (delay = 0, distance = 18, heading = false) => ({
    initial: prefersReducedMotion ? false : {
      opacity: 0,
      y: distance,
      ...(heading ? { clipPath: 'inset(0 0 65% 0)' } : {}),
    },
    whileInView: {
      opacity: 1,
      y: 0,
      ...(heading ? { clipPath: 'inset(0 0 0% 0)' } : {}),
    },
    viewport: { once: true, amount: 0.22 },
    transition: {
      duration: prefersReducedMotion ? 0 : heading ? 0.9 : 0.7,
      delay: prefersReducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  if (!product) {
    return (
      <div className="product-not-found">
        <h1>{t('Product Not Found')}</h1>
        <Link to="/">{t('Back to Home')}</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setIsCheckoutOpen(true);
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const showPreviousImage = () => {
    setSlideDirection(-1);
    setCurrentImageIndex((index) => (index - 1 + product.images.length) % product.images.length);
  };

  const showNextImage = () => {
    setSlideDirection(1);
    setCurrentImageIndex((index) => (index + 1) % product.images.length);
  };

  const scrollToSection = (tab) => {
    setActiveTab(tab);
    const element = sectionRefs.current[tab];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    }, observerOptions);

    tabs.forEach((tab) => {
      const element = sectionRefs.current[tab];
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      tabs.forEach((tab) => {
        const element = sectionRefs.current[tab];
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  useEffect(() => {
    if (!location.hash) return
    const targetId = decodeURIComponent(location.hash.slice(1))
    const timer = window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
    return () => window.clearTimeout(timer)
  }, [location.hash, productSlug])

  useEffect(() => {
    setCurrentImageIndex(0);
    setSlideDirection(1);
    setIsGalleryPaused(false);
  }, [productSlug]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event) => setPrefersReducedMotion(event.matches);
    setPrefersReducedMotion(mediaQuery.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updatePreference);
    } else {
      mediaQuery.addListener(updatePreference);
    }
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', updatePreference);
      } else {
        mediaQuery.removeListener(updatePreference);
      }
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setWhyLovePhraseIndex(0);
      return undefined;
    }
    const timer = window.setInterval(() => {
      setWhyLovePhraseIndex(index => (index + 1) % whyLovePhrases.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!product || product.images.length < 2 || isGalleryPaused || prefersReducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setCurrentImageIndex((index) => (index + 1) % product.images.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [product, productSlug, currentImageIndex, isGalleryPaused, prefersReducedMotion]);

  const benefits = [
    {
      icon: <FaSpoon className="benefit-icon" />,
      title: "EASY-TO-MIX POWDER",
      description: "Convenient and easy to consume daily."
    },
    {
      icon: <FiTrendingUp className="benefit-icon" />,
      title: "IMPROVES PERFORMANCE",
      description: "Helps you stay active and focused."
    },
    {
      icon: <FaHandFist className="benefit-icon" />,
      title: "BOOSTS STAMINA",
      description: "Helps you do more, go further."
    },
    {
      icon: <FaBolt className="benefit-icon" />,
      title: "INCREASES ENERGY",
      description: "Supports energy and reduces fatigue."
    },
    {
      icon: <FiClock className="benefit-icon" />,
      title: "SUPPORTS LONGER STAY",
      description: "Helps maintain endurance naturally."
    },
    {
      icon: <FaLeaf className="benefit-icon" />,
      title: "NATURAL 15 HERB BLEND",
      description: "Powered by 15 potent herbs for overall wellness."
    }
  ];

  const ingredients = [
    { name: "Ashwagandha", botanical: "Withania somnifera", desc: "Reduces stress & anxiety", image: "https://i.pinimg.com/1200x/39/34/68/393468c680fdf3b38f72dfa384c9d895.jpg", fallback: ashwagandhaFallback },
    { name: "Shatavari", botanical: "Asparagus racemosus", desc: "Supports vitality", image: "https://i.pinimg.com/736x/48/f3/6b/48f36be1c698efbb3e1ffac65909128c.jpg", fallback: shatavariFallback },
    { name: "Safed Musli", botanical: "Chlorophytum borivilianum", desc: "Enhances strength", image: "https://i.pinimg.com/736x/70/83/e0/7083e0644aa80800053c388ff66386ae.jpg", fallback: safedMusliFallback },
    { name: "Gokhru", botanical: "Tribulus terrestris", desc: "Supports wellness", image: "https://i.pinimg.com/1200x/e3/24/ff/e324ff2eea714a37807b74923b6cbcba.jpg", fallback: gokhruFallback },
    { name: "Kaunch Beej", botanical: "Mucuna pruriens", desc: "Natural vitality", image: "https://cdn.shopify.com/s/files/1/0586/8234/3501/files/kaunch-beej.jpg?v=1767155054", fallback: kaunchBeejFallback },
    { name: "Vidarikand", botanical: "Pueraria tuberosa", desc: "Traditional herb", image: "https://5.imimg.com/data5/SELLER/Default/2025/8/540061083/GJ/VK/DZ/48834380/dried-vidarikand-roots-1000x1000.jpeg", fallback: vidarikandFallback },
    { name: "Shilajit", botanical: "Asphaltum punjabianum", desc: "Enhances vitality", image: "https://wellbeingnutrition.com/cdn/shop/files/white-bowl-dried-plum-fruits-placed-white-background-high-quality-photo.jpg?v=1744800058", fallback: shilajitFallback },
    { name: "Amalaki", botanical: "Phyllanthus emblica", desc: "Rich in Vitamin C", image: "https://www.muniyalayurveda.in/cdn/shop/articles/c4c983e85efa1cccba5d9a9299e2811d_1200x.jpg?v=1614852029", fallback: amalakiFallback }
  ];

  const howItWorks = [
    { step: 1, title: "Take Capsule", desc: "1-2 capsules daily" },
    { step: 2, title: "Daily Routine", desc: "After meals with water" },
    { step: 3, title: "Feel Better", desc: "Experience wellness" }
  ];

  const whyChoose = [
    { icon: <FiTruck />, title: "Free Shipping", desc: "On orders over ₹999" },
    { icon: <FiCreditCard />, title: "COD Available", desc: "Pay on delivery" },
    { icon: <FiShield />, title: "Secure Payment", desc: "100% safe checkout" },
    { icon: <FiAward />, title: "Premium Packaging", desc: "Gift-ready boxes" },
    { icon: <FiMail />, title: "Customer Support", desc: "24/7 assistance" }
  ];

  const reviews = [
    { name: "Arjun Mehta", avatar: "A", rating: 5, date: "2 days ago", text: "Absolutely like this product. It fits easily into my routine and the packaging feels premium.", verified: true },
    { name: "Rahul Verma", avatar: "R", rating: 5, date: "1 week ago", text: "Best herbal supplement I've tried for daily wellness support. The quality feels outstanding and consistent.", verified: true },
    { name: "Karan Patel", avatar: "K", rating: 4, date: "2 weeks ago", text: "Great product. The taste is mild and it's easy to incorporate into my morning routine.", verified: true },
    { name: "Vikram Singh", avatar: "V", rating: 5, date: "3 weeks ago", text: "Premium quality and a good fit for men's wellness. The customer service is also excellent.", verified: true }
  ];

  const faqData = [
    { question: "How long does it take to see results? / परिणाम दिखने में कितना समय लगता है?", answer: "Most customers start noticing positive changes within 2-3 weeks of consistent daily use. / नियमित रूप से रोज़ाना सेवन करने पर अधिकांश ग्राहकों को 2–3 सप्ताह में सकारात्मक बदलाव दिखने लगते हैं।" },
    { question: "Are there any side effects? / क्या इसके कोई दुष्प्रभाव हैं?", answer: "Our products are made with 100% natural ingredients and are generally well-tolerated. If you have specific medical conditions, please consult your physician. / हमारे उत्पाद 100% प्राकृतिक सामग्री से बने हैं और सामान्यतः आसानी से सहन किए जाते हैं। यदि आपको कोई विशेष स्वास्थ्य समस्या है, तो कृपया अपने चिकित्सक से सलाह लें।" },
    { question: "Is this product suitable for vegetarians? / क्या यह उत्पाद शाकाहारियों के लिए उपयुक्त है?", answer: "Yes! All our products are 100% vegetarian and vegan-friendly. / हाँ! हमारे सभी उत्पाद 100% शाकाहारी हैं और वीगन आहार के अनुकूल हैं।" },
    { question: "What is the shelf life? / उत्पाद की शेल्फ लाइफ़ कितनी है?", answer: "Each product has a shelf life of 24 months from the date of manufacture. / हर उत्पाद की निर्माण तिथि से 24 महीने की शेल्फ लाइफ़ होती है।" },
    { question: "Do you offer a money-back guarantee? / क्या आप पैसे वापस करने की गारंटी देते हैं?", answer: "Yes, we offer a 30-day satisfaction guarantee. If you're not happy, contact us for a full refund. / हाँ, हम 30 दिनों की संतुष्टि गारंटी देते हैं। यदि आप संतुष्ट नहीं हैं, तो पूरी धनवापसी के लिए हमसे संपर्क करें।" }
  ];

  const tabLabels = {
    description: 'Description', benefits: 'Benefits', ingredients: 'Ingredients',
    comparison: 'Comparison', reviews: 'Reviews', faq: 'FAQ',
  };

  return (
    <div className={`product-details-page ${useDefaultProduct ? 'landing-page' : ''}`}>
      <AnnouncementBar />
      <Navbar />
      <CartDrawer />
      <CheckoutModal />

      <div className="product-details-content">
        {/* Back button - only show on product detail page, not landing page */}
        {!useDefaultProduct && (
          <div className="product-details-breadcrumb">
              <button onClick={handleBack} className="back-button">
              <FiArrowLeft /> {t('Back')}
            </button>
          </div>
        )}

        {/* Main Product Section - Three Column Layout */}
        <div className="product-details-main">
          {/* Column 1: Product Gallery */}
          <div
            className="product-details-gallery"
            onFocusCapture={() => {
              galleryFocusRef.current = true;
              setIsGalleryPaused(true);
            }}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                galleryFocusRef.current = false;
                setIsGalleryPaused(Boolean(event.currentTarget.querySelector('.product-details-main-image-wrapper')?.matches(':hover')));
              }
            }}
          >
            <div
              className="product-details-main-image-wrapper"
              onMouseEnter={() => setIsGalleryPaused(true)}
              onMouseLeave={() => setIsGalleryPaused(galleryFocusRef.current)}
            >
              <AnimatePresence initial={false} custom={slideDirection} mode="sync">
                <motion.img
                  key={`${productSlug}-${currentImageIndex}`}
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className="product-details-main-image"
                  custom={slideDirection}
                  style={{ gridArea: '1 / 1' }}
                  variants={{
                    enter: (direction) => ({ x: prefersReducedMotion ? 0 : `${direction * 100}%` }),
                    center: { x: 0 },
                    exit: (direction) => ({ x: prefersReducedMotion ? 0 : `${direction * -100}%` })
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
                />
              </AnimatePresence>
              <button
                type="button"
                className="product-gallery-arrow product-gallery-arrow-previous"
                onClick={showPreviousImage}
                aria-label="Show previous product image"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                className="product-gallery-arrow product-gallery-arrow-next"
                onClick={showNextImage}
                aria-label="Show next product image"
              >
                <FiChevronRight />
              </button>
            </div>
            <div className="product-details-thumbnails">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  className={`product-details-thumbnail ${
                    index === currentImageIndex ? 'active' : ''
                  }`}
                  onClick={() => {
                    setSlideDirection(index >= currentImageIndex ? 1 : -1);
                    setCurrentImageIndex(index);
                  }}
                >
                  <img src={img} alt={`${product.name} view ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Product Info */}
          <div className="product-details-info">
            <div className="product-details-title-row">
              <h1 className="product-details-name">Active Core Herbs</h1>
              <div className="premium-badge">{t('Premium Formula')}</div>
            </div>
            <p className="product-details-subtitle">{t('Stamina | Energy | Vitality')}</p>

            <div className="product-details-rating">
              <div className="product-details-star-rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="star">
                    {i < Math.floor(product.rating) ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <span className="product-details-rating-value">
                {product.rating} ({product.reviews} {t('reviews')})
              </span>
              <span className="customer-count">{t('5,000+ customers')}</span>
            </div>

            <div className="product-details-price-section">
              <span className="product-details-offer-price">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="product-details-mrp">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="product-details-offer-badge">
                {getDiscountPercentage(product)}
              </span>
            </div>

            <div className="product-details-stock">
              {product.stock > 10 ? (
                <span className="in-stock">✓ {t('In Stock')}</span>
              ) : (
                <span className="low-stock">
                  ⚠️ {t('Limited Stock')}: {product.stock} {t('left')}
                </span>
              )}
            </div>

            <p className="product-details-short-desc">
              {t(product.shortDescription)}
            </p>

            <div className="product-details-actions">
              <div className="product-details-quantity-selector">
                <button
                  className="product-details-qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <span className="product-details-qty-value">{quantity}</span>
                <button
                  className="product-details-qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>

              <div className="product-details-action-buttons">
                <button
                  className="product-details-action-btn product-details-buy-now"
                  onClick={handleBuyNow}
                >
                  <FaBagShopping />
                  {t('Buy Now')}
                </button>
                <button
                  className="product-details-action-btn product-details-add-to-cart"
                  onClick={handleAddToCart}
                >
                  <FaCartShopping />
                  {t('Add to Cart')}
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="product-details-delivery">
              <div className="delivery-item">
                <FaLeaf6 className="delivery-icon" />
                <span className="delivery-text">{t('100% Herbal & Natural')}</span>
              </div>
              <div className="delivery-item">
                <FaLock className="delivery-icon" />
                <span className="delivery-text">{t('Secure Payment')}</span>
              </div>
              <div className="delivery-item">
                <FaTruck className="delivery-icon" />
                <span className="delivery-text">{t('Free Shipping Across India')}</span>
              </div>
            </div>
          </div>


        </div>

        {/* Sticky Tab Navigation */}
        <div className="sticky-tabs-container">
          <nav className="sticky-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                onClick={() => scrollToSection(tab)}
              >
                {t(tabLabels[tab])}
              </button>
            ))}
          </nav>
        </div>

        {/* All Premium Sections */}
        <div className="premium-sections">
          {/* Product Description - Two Column */}
          <section 
            className="premium-section herbs-blend-section"
            id="description"
            ref={(el) => (sectionRefs.current.description = el)}
          >
            <motion.div
              className="description-two-column"
              initial={false}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.16 }}
              onViewportEnter={() => !prefersReducedMotion && setHerbBlendEntered(true)}
            >
              <div className="description-left">
                <motion.h2 className="premium-heading" {...herbBlendReveal(0, 22, true)}>{t('The Essence of Wellness')}</motion.h2>
                <motion.p className="premium-description" {...herbBlendReveal(0.16)}>{t('A premium herbal blend featuring 15 carefully selected herbs.')}</motion.p>
                <motion.p className="premium-description" {...herbBlendReveal(0.28)}>{t('Discover a thoughtfully formulated blend designed to complement your daily wellness routine.')}</motion.p>
                <motion.div className="description-highlights" {...herbBlendReveal(0.38, 14)}>
                  <motion.span className="highlight-badge premium-formula-badge" {...herbBlendReveal(0.06, 12)}>{t('Premium Herbal Formula')}</motion.span>
                  <motion.span className={`highlight-badge ${herbBlendEntered && !prefersReducedMotion ? 'herbs-blend-float' : ''}`} {...herbBlendReveal(0.16, 12)}>{t('15 Herbs Blend')}</motion.span>
                </motion.div>
              </div>
              <div className="description-right">
                <motion.img
                  src={img7}
                  alt={t('Premium Herbal Formula')}
                  className="description-image"
                  {...herbBlendReveal(0.24, 8)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.95, delay: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          </section>

          {/* Why You'll Love It */}
          <section className="premium-section why-love-section" id="why-love">
            <div className="why-love-content">
              <h2 className="why-love-heading">
                <span className="why-love-line"></span>
                {t("Why You'll Love It")}
                <span className="why-love-line"></span>
              </h2>
              <h3 className="why-love-headline">
                <span className="why-love-highlight">{t('100% Natural.')}</span>
                <span className="why-love-phrase-slot">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={whyLovePhrases[whyLovePhraseIndex]}
                      className="why-love-rotating-phrase"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {t(whyLovePhrases[whyLovePhraseIndex])}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h3>
              <p className="why-love-description">
                {t('Active Core Herbs is a premium herbal blend made with ')}<strong className="why-love-bold-highlight">{t('15 carefully selected herbs')}</strong>{t(' to support your energy, stamina, and overall vitality. It\'s ')}<strong className="why-love-bold-highlight">{t('100% natural, free from harmful chemicals')}</strong>{t(', ')}<strong className="why-love-bold-highlight">{t('lab tested for quality')}</strong>{t(', and proudly ')}<strong className="why-love-bold-highlight">{t('made in India')}</strong>{t(' — a trusted addition to your daily wellness routine.')}
              </p>
              <button
                className="why-love-buy-btn"
                onClick={handleBuyNow}
              >
                <FaBagShopping className="why-love-buy-icon" />
                {t('Buy Now')}
                <FaArrowRight />
              </button>
            </div>
          </section>

          {/* Benefits Section */}
          <section
            className="premium-section"
            id="benefits"
            ref={(el) => (sectionRefs.current.benefits = el)}
          >
            <div className="benefits-header-container">
              <h2 className="benefits-heading">
                <span className="benefits-heading-maroon">{t('Key')}</span>
                <span className="benefits-heading-black">{t(' Benefits')}</span>
              </h2>
              <div className="benefits-heading-decorator">
                <span className="decorator-line"></span>
                <span className="decorator-line"></span>
              </div>
              <p className="benefits-subtitle">{t('Discover the natural benefits of our 15-herb blend.')}</p>
            </div>
            <div className="benefits-two-column">
              {/* Left side - Infographic image */}
              <div className="benefits-image-side">
                <img src={img6} alt={t('Key Benefits Infographic')} className="benefits-infographic-img" />
              </div>

              {/* Right side - Benefits grid */}
              <div className="benefits-content-side">
                <div className="benefits-grid">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="benefit-card">
                      <div className="benefit-icon-circle">
                        {benefit.icon}
                      </div>
                      <div className="benefit-text-wrapper">
                        <h3 className="benefit-title">{t(benefit.title)}</h3>
                        <p className="benefit-description">{t(benefit.description)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Ingredients Section */}
          <section
            className="premium-section"
            id="ingredients"
            ref={(el) => (sectionRefs.current.ingredients = el)}
          >
            <h2 className="premium-heading centered">{t('Powerful Ingredients')}</h2>
            <div className="ingredients-grid">
              {ingredients.map((ingredient, index) => (
                <motion.div
                  key={index}
                  className="ingredient-card"
                  whileHover={{ y: -5 }}
                >
                  <div className="ingredient-image-container">
                    <img
                      className="ingredient-image"
                      src={ingredient.image}
                      alt={t(ingredient.name)}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null
                        event.currentTarget.src = ingredient.fallback
                      }}
                    />
                  </div>
                  <h3 className="ingredient-name">{t(ingredient.name)}</h3>
                  <p className="ingredient-botanical">{ingredient.botanical}</p>
                  <p className="ingredient-desc">{t(ingredient.desc)}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Product Comparison Section */}
          <section
            className="premium-section comparison-section"
            id="comparison"
            ref={(el) => (sectionRefs.current.comparison = el)}
          >
            <h2 className="premium-heading centered">{t('Product Comparison')}</h2>
            <div className="comparison-table-wrapper">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th className="comparison-header">{t('Feature')}</th>
                    <th className="comparison-header active-core">Active Core Herbs</th>
                    <th className="comparison-header standard">{t('Standard Herbal Powder')}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="comparison-feature">{t('Number of Herbs')}</td>
                    <td className="comparison-value active-core">
                      <strong>{t('15 herbs')}</strong>
                      <span className="comparison-detail">{t('Carefully selected blend')}</span>
                    </td>
                    <td className="comparison-value standard">
                      {t('General blend')}
                      <span className="comparison-detail">{t('Ingredient details may vary')}</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="comparison-feature">{t('Formulation')}</td>
                    <td className="comparison-value active-core">
                      <strong>{t('Herbal blend')}</strong>
                      <span className="comparison-detail">{t('Precision crafted formula')}</span>
                    </td>
                    <td className="comparison-value standard">
                      {t('Whole-herb powder')}
                      <span className="comparison-detail">{t('Basic preparation')}</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="comparison-feature">{t('Daily Wellness Support')}</td>
                    <td className="comparison-value active-core">
                      <strong>{t('Designed for regular use')}</strong>
                      <span className="comparison-detail">{t('As directed')}</span>
                    </td>
                    <td className="comparison-value standard">
                      {t('Varies')}
                      <span className="comparison-detail">{t('Formulation and usage vary')}</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="comparison-feature">{t('Sourcing & Quality')}</td>
                    <td className="comparison-value active-core">
                      <strong>{t('Verified sourcing')}</strong>
                      <span className="comparison-detail">{t('Quality information available')}</span>
                    </td>
                    <td className="comparison-value standard">
                      {t('Varies')}
                      <span className="comparison-detail">{t('Sourcing and transparency vary by product')}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <Testimonials
            testimonials={reviews}
            sectionId="testimonials"
            sectionRef={(el) => (sectionRefs.current.reviews = el)}
          />

          {/* FAQ Accordion */}
          <section 
            className="premium-section" 
            id="faq"
            ref={(el) => (sectionRefs.current.faq = el)}
          >
            <h2 className="premium-heading centered">Frequently Asked Questions</h2>
            <div className="faq-container">
              {faqData.map((faq, index) => (
                <div key={index} className="faq-item">
                  <button className="faq-question" onClick={() => toggleFAQ(index)}>
                    <span>{faq.question}</span>
                    <FiChevronDown className={`faq-icon ${openFAQ === index ? 'rotated' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFAQ === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="faq-answer"
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Related Products - Large Horizontal Cards - only show on product detail page */}
          {!useDefaultProduct && relatedProducts.length > 0 && (
            <section className="premium-section" id="related">
              <h2 className="premium-heading centered">{t('You May Also Like')}</h2>
              <div className="related-products">
                {relatedProducts.map((relatedProduct) => (
                  <Link key={relatedProduct.id} to={`/product/${relatedProduct.slug}`} className="related-product-card-large">
                    <div className="related-product-image-large">
                      <img src={relatedProduct.image} alt={relatedProduct.name} />
                    </div>
                    <div className="related-product-info-large">
                      <h3 className="related-product-name-large">{relatedProduct.name}</h3>
                      <p className="related-product-short-desc">{t(relatedProduct.shortDescription)}</p>
                      <div className="related-product-price-large">
                        <span className="offer-price">₹{relatedProduct.price.toLocaleString('en-IN')}</span>
                        <span className="mrp">₹{relatedProduct.originalPrice.toLocaleString('en-IN')}</span>
                        <span className="offer">{getDiscountPercentage(relatedProduct)}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {useDefaultProduct && <BlogJournal />}

          {/* CTA Banner */}
          <section className="cta-banner">
            <div className="cta-content">
              <h2 className="cta-heading">{t('Ready to Experience Natural Wellness?')}</h2>
              <div className="cta-buttons">
                <button className="cta-btn primary" onClick={handleBuyNow}>{t('Buy Now')}</button>
                <a href="mailto:contact@activecoreherbs.com" className="cta-btn secondary">{t('Contact Us')}</a>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetailsPage;
