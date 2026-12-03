import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'
import './FAQ.css'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const bilingual = (english, hindi) => `${english} / ${hindi}`

  const faqs = [
    {
      question: bilingual('Are your products 100% organic?', 'क्या आपके उत्पाद 100% जैविक हैं?'),
      answer: bilingual('Yes, all our products are made from 100% organic ingredients sourced from certified organic farms. We believe in purity and transparency in every product we offer.', 'हाँ, हमारे सभी उत्पाद प्रमाणित जैविक खेतों से प्राप्त 100% जैविक सामग्री से बने हैं। हम अपने हर उत्पाद में शुद्धता और पारदर्शिता बनाए रखते हैं।')
    },
    {
      question: bilingual('How long does shipping take?', 'डिलीवरी में कितना समय लगता है?'),
      answer: bilingual('We offer free shipping on orders above ₹999. Standard delivery takes 5-7 business days, while express delivery takes 2-3 business days. You can track your order in real-time once shipped.', '₹999 से अधिक के ऑर्डर पर निःशुल्क डिलीवरी उपलब्ध है। सामान्य डिलीवरी में 5–7 कार्यदिवस और एक्सप्रेस डिलीवरी में 2–3 कार्यदिवस लगते हैं। ऑर्डर भेजे जाने के बाद आप उसे ट्रैक कर सकते हैं।')
    },
    {
      question: bilingual('Do you offer international shipping?', 'क्या आप अंतरराष्ट्रीय डिलीवरी करते हैं?'),
      answer: bilingual('Currently, we ship within India only. We are working on expanding our shipping to international destinations and will update our customers as soon as international shipping becomes available.', 'फिलहाल हम केवल भारत में डिलीवरी करते हैं। हम अंतरराष्ट्रीय डिलीवरी शुरू करने की तैयारी कर रहे हैं और उपलब्ध होते ही ग्राहकों को सूचित करेंगे।')
    },
    {
      question: bilingual('What is your return policy?', 'आपकी वापसी नीति क्या है?'),
      answer: bilingual('We offer a 15-day return policy for unopened and unused products. If you are not satisfied with your purchase, please contact our customer service team within 15 days of delivery for a full refund.', 'बिना खोले और उपयोग न किए गए उत्पादों के लिए 15 दिनों की वापसी नीति है। खरीद से संतुष्ट न होने पर, पूरी धनवापसी के लिए डिलीवरी के 15 दिनों के भीतर हमारी ग्राहक सेवा टीम से संपर्क करें।')
    },
    {
      question: bilingual('Are your products tested on animals?', 'क्या आपके उत्पादों का पशुओं पर परीक्षण किया जाता है?'),
      answer: bilingual('Absolutely not! We are a cruelty-free brand and none of our products are ever tested on animals. We love and respect all living beings.', 'बिल्कुल नहीं! हम पशु-परीक्षण से मुक्त ब्रांड हैं और अपने किसी भी उत्पाद का पशुओं पर परीक्षण नहीं करते। हम सभी जीवों से प्रेम और उनका सम्मान करते हैं।')
    },
    {
      question: bilingual('How should I store the products?', 'उत्पादों को कैसे रखें?'),
      answer: bilingual('Most of our products should be stored in a cool, dry place away from direct sunlight. Specific storage instructions are provided on each product label. Please follow them for best results.', 'अधिकांश उत्पादों को सीधी धूप से दूर, ठंडी और सूखी जगह पर रखें। रखने के विशेष निर्देश हर उत्पाद के लेबल पर दिए गए हैं। बेहतर परिणाम के लिए उनका पालन करें।')
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section faq">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Frequently Asked Questions
        </motion.h2>
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {bilingual('Find answers to common questions about our products and services', 'हमारे उत्पादों और सेवाओं से जुड़े आम सवालों के जवाब यहाँ पाएँ।')}
        </motion.p>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="faq-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <button
                className={`faq-question ${openIndex === index ? 'active' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <motion.div
                  className="faq-icon"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FiChevronDown size={24} />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
