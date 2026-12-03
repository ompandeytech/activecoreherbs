import React, { useEffect } from 'react';
import AnnouncementBar from '../components/AnnouncementBar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogJournal from '../components/BlogJournal';
import { useLanguage } from '../context/LanguageContext';

const BlogIndexPage = () => {
  const { language } = useLanguage();
  useEffect(() => {
    document.title = language === 'hi' ? 'वेलनेस जर्नल | Active Core Herbs' : 'Wellness Journal | Active Core Herbs';
    const setMeta = (name, content, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let node = document.head.querySelector(selector);
      if (!node) { node = document.createElement('meta'); property ? node.setAttribute('property', name) : node.setAttribute('name', name); document.head.appendChild(node); }
      node.content = content;
    };
    setMeta('description', language === 'hi' ? 'स्वस्थ जीवनशैली, पुरुषों की सेहत, पोषण और प्राकृतिक स्वास्थ्य पर व्यावहारिक लेख पढ़ें।' : 'Explore practical articles on men’s wellness, relationships, nutrition, herbs and healthy living from Active Core Herbs.');
    setMeta('og:title', document.title, true);
    setMeta('og:description', language === 'hi' ? 'स्वस्थ जीवनशैली, पुरुषों की सेहत, पोषण और प्राकृतिक स्वास्थ्य पर व्यावहारिक लेख पढ़ें।' : 'Explore practical articles on men’s wellness, relationships, nutrition, herbs and healthy living from Active Core Herbs.', true);
    setMeta('og:type', 'website', true);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = 'https://activecoreherbs.com/blogs';
  }, [language]);
  return <div className="journal-page journal-page-index"><AnnouncementBar /><Navbar /><main><BlogJournal standalone /></main><Footer /></div>;
};

export default BlogIndexPage;
