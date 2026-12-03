import React, { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiStar, FiX } from 'react-icons/fi'
import './Testimonials.css'
import { useLanguage } from '../context/LanguageContext'

const ROW_COUNT = 3

const Testimonials = ({ testimonials = [], sectionRef, sectionId = 'testimonials' }) => {
  const { t } = useLanguage()
  const [selectedReview, setSelectedReview] = useState(null)
  const reduceMotion = useReducedMotion()

  const rows = useMemo(() => Array.from({ length: ROW_COUNT }, (_, rowIndex) => {
    const offset = rowIndex % testimonials.length
    const ordered = [...testimonials.slice(offset), ...testimonials.slice(0, offset)]
    return [...ordered, ...ordered]
  }), [testimonials])

  if (!testimonials.length) return null

  const closeReview = () => setSelectedReview(null)
  const stars = (rating = 0) => <span className="testimonial-marquee-stars" aria-label={`${rating} ${t('out of 5 stars')}`}>
    {Array.from({ length: 5 }, (_, index) => <FiStar key={index} className={index < rating ? 'is-filled' : ''} aria-hidden="true" />)}
  </span>

  return <>
    <section id={sectionId} className="testimonial-marquee-section" ref={sectionRef}>
      <header className="testimonial-marquee-heading">
        <span className="testimonial-marquee-eyebrow">{t('COMMUNITY STORIES')}</span>
        <h2>{t('What Our Customers Say')}</h2>
        <p>{t('Real experiences from our wellness community')}</p>
      </header>
      <div className="testimonial-marquee-rows">
        {rows.map((row, rowIndex) => <div className={`testimonial-marquee-row row-${rowIndex + 1}`} key={`row-${rowIndex + 1}`}>
          <div className="testimonial-marquee-track">
            {row.map((review, index) => {
              const clone = index >= testimonials.length
              const rating = Number(review.rating) || 0
              const fullReview = t(review.text || review.review || '')
              const initial = review.name?.trim()?.split(/\s+/)[0]?.[0]?.toUpperCase() || '?'
              return <button
                className="testimonial-marquee-card"
                type="button"
                key={`${rowIndex}-${review.name}-${index}`}
                onClick={() => setSelectedReview(review)}
                tabIndex={clone ? -1 : 0}
                aria-hidden={clone || undefined}
                aria-label={`${t('Read full review by')} ${review.name}`}
              >
                <span className="testimonial-marquee-card-rating">{stars(rating)}</span>
                <span className="testimonial-marquee-review">“{fullReview}”</span>
                <span className="testimonial-marquee-author">
                  <span className="testimonial-marquee-avatar" aria-hidden="true">{initial}</span>
                  <span className="testimonial-marquee-author-copy"><strong>{review.name}</strong><small>{t(review.role || 'Customer')}</small></span>
                </span>
              </button>
            })}
          </div>
        </div>)}
      </div>
    </section>

    <AnimatePresence>
      {selectedReview && <motion.div
        className="testimonial-review-backdrop"
        role="presentation"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.22 }}
        onMouseDown={event => event.target === event.currentTarget && closeReview()}
      >
        <motion.section
          className="testimonial-review-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="testimonial-review-name"
          initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <button className="testimonial-review-close" type="button" onClick={closeReview} aria-label={t('Close customer review')}><FiX /></button>
          <div className="testimonial-review-profile">
            <span className="testimonial-marquee-avatar modal-avatar" aria-hidden="true">{selectedReview.name?.trim()?.split(/\s+/)[0]?.[0]?.toUpperCase() || '?'}</span>
            <div><h3 id="testimonial-review-name">{selectedReview.name}</h3><p>{t(selectedReview.role || 'Customer')}</p></div>
          </div>
          {stars(Number(selectedReview.rating) || 0)}
          <p className="testimonial-review-full">“{t(selectedReview.text || selectedReview.review || '')}”</p>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  </>
}

export default Testimonials
