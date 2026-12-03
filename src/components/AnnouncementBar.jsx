import React from 'react';
import { FaBolt, FaLeaf, FaTruckFast, FaCircleCheck, FaShieldHalved } from 'react-icons/fa6';
import './AnnouncementBar.css';

const AnnouncementBar = () => {
  const announcements = [
    { icon: <FaBolt />, english: 'Fuel Your Strength Naturally', hindi: 'प्राकृतिक रूप से अपनी शक्ति बढ़ाएँ' },
    { icon: <FaLeaf />, english: 'Premium Herbal Collection', hindi: 'प्रीमियम हर्बल संग्रह' },
    { icon: <FaTruckFast />, english: 'Free Shipping Across India', hindi: 'पूरे भारत में निःशुल्क डिलीवरी' },
    { icon: <FaCircleCheck />, english: 'Quality You Can Trust', hindi: 'भरोसेमंद गुणवत्ता' },
    { icon: <FaShieldHalved />, english: 'Secure Shopping Experience', hindi: 'सुरक्षित खरीदारी का अनुभव' },
  ];

  // Duplicate the announcements for seamless looping
  const allAnnouncements = [...announcements, ...announcements, ...announcements];

  return (
    <div className="announcement-bar">
      <div className="announcement-marquee">
        {allAnnouncements.map((item, index) => (
          <div key={index} className="announcement-item">
            <span className="announcement-icon">{item.icon}</span>
            <span className="announcement-text">
              <span>{item.english}</span><span className="announcement-language-separator"> / </span><span lang="hi" className="announcement-hindi">{item.hindi}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
