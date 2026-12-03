import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronLeft, FiChevronRight, FiClock } from 'react-icons/fi';
import { blogArticles, blogCategories, getReadingTime } from '../data/blogArticles';
import { useLanguage } from '../context/LanguageContext';
import './BlogJournal.css';

export const BlogCard = ({ article, className = '', index = 0 }) => (
  <BlogCardContent article={article} className={className} index={index} />
);

const BlogCardContent = ({ article, className, index }) => {
  const { language, t } = useLanguage();
  const title = language === 'hi' ? article.titleHi : article.title;
  const excerpt = language === 'hi' ? article.excerptHi : article.excerpt;
  return (
    <article className={`journal-card ${className}`} style={{ '--journal-index': index }}>
      <Link to={`/blogs/${article.slug}`} className="journal-card-image" aria-label={`${t('Read Article')}: ${title}`}>
        <img src={article.image} alt={language === 'hi' ? title : article.imageAlt} loading="lazy" />
        <span className="journal-card-image-mark">{t('Wellness Journal')}</span>
      </Link>
      {article.category && <span className="journal-card-category">{t(article.category)}</span>}
      <div className="journal-card-content">
        <div className="journal-card-meta"><time dateTime={article.publishedAt}>{language === 'hi' ? article.dateHi : article.date}</time><span><FiClock aria-hidden="true" /> {getReadingTime(article)} {t('min read')}</span></div>
        <h3><Link to={`/blogs/${article.slug}`}>{title}</Link></h3>
        <p>{excerpt}</p>
        <Link className="journal-view-link" to={`/blogs/${article.slug}`}>{t('Read Article')} <FiArrowRight aria-hidden="true" /></Link>
      </div>
    </article>
  );
};

export const BlogJournal = ({ standalone = false }) => {
  const { language, t } = useLanguage();
  const sliderRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);
  const [category, setCategory] = useState('All Articles');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const updateSliderControls = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    setCanGoBack(slider.scrollLeft > 2);
    setCanGoForward(slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || standalone) return undefined;
    updateSliderControls();
    slider.addEventListener('scroll', updateSliderControls, { passive: true });
    window.addEventListener('resize', updateSliderControls);
    return () => {
      slider.removeEventListener('scroll', updateSliderControls);
      window.removeEventListener('resize', updateSliderControls);
    };
  }, [standalone, updateSliderControls]);

  const moveSlider = (direction) => {
    const slider = sliderRef.current;
    if (slider) slider.scrollBy({ left: direction * slider.clientWidth, behavior: 'smooth' });
  };

  const featureArticle = blogArticles[5];
  const homepageArticles = blogArticles.slice(0, 5);
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const filteredArticles = blogArticles.filter((article) => {
    const categoryMatches = category === 'All Articles' || article.category === category;
    const searchableText = [article.title, article.titleHi, article.excerpt, article.excerptHi, article.category, ...(article.keywords || []), ...article.sections.map((section) => section.text || ''), ...article.sections.flatMap((section) => section.items || [])].join(' ').toLocaleLowerCase();
    return categoryMatches && (!normalizedSearch || searchableText.includes(normalizedSearch));
  });
  const isDefaultListing = category === 'All Articles' && !normalizedSearch;
  const gridArticles = isDefaultListing ? filteredArticles.filter((article) => article.slug !== featureArticle.slug) : filteredArticles;
  const visibleArticles = gridArticles.slice(0, visibleCount);

  useEffect(() => { setVisibleCount(6); }, [category, normalizedSearch]);

  return (
    <section className={`journal-section${standalone ? ' journal-section-standalone' : ' journal-section-home'}`} id="wellness-journal">
      <div className="journal-container">
        {standalone ? (
          <header className="journal-magazine-hero">
            <span className="journal-eyebrow">{t('ACTIVE CORE HERBS JOURNAL')}</span>
            <h1>{t('Explore Wellness, Naturally.')}</h1>
            <p>{t('Discover expert insights, natural wellness knowledge and practical tips for a healthier lifestyle.')}</p>
            <span className="journal-hero-rule" aria-hidden="true" />
          </header>
        ) : (
          <div className="journal-heading">
            <span className="journal-eyebrow">ACTIVE CORE HERBS</span>
            <h2>Wellness Journal</h2>
            <p>Knowledge for a Healthier You</p>
          </div>
        )}
        {standalone ? (
          <div className="journal-magazine-content">
            {isDefaultListing && featureArticle && (
              <article className="journal-featured-article">
                <Link className="journal-featured-image" to={`/blogs/${featureArticle.slug}`} aria-label={`${t('Read Article')}: ${language === 'hi' ? featureArticle.titleHi : featureArticle.title}`}>
                  <img src={featureArticle.image} alt={language === 'hi' ? featureArticle.titleHi : featureArticle.imageAlt} />
                </Link>
                <div className="journal-featured-copy">
                  <span className="journal-featured-badge">{t('Featured Article')}</span>
                  <span className="journal-eyebrow">{t(featureArticle.category)}</span>
                  <h2><Link to={`/blogs/${featureArticle.slug}`}>{language === 'hi' ? featureArticle.titleHi : featureArticle.title}</Link></h2>
                  <p>{language === 'hi' ? featureArticle.excerptHi : featureArticle.excerpt}</p>
                  <div className="journal-card-meta"><time dateTime={featureArticle.publishedAt}>{language === 'hi' ? featureArticle.dateHi : featureArticle.date}</time><span><FiClock aria-hidden="true" /> {getReadingTime(featureArticle)} {t('min read')}</span></div>
                  <Link className="journal-featured-link" to={`/blogs/${featureArticle.slug}`}>{t('Read Full Article')} <FiArrowRight aria-hidden="true" /></Link>
                </div>
              </article>
            )}
            <div className="journal-filter-area">
              <div className="journal-filter-heading"><span className="journal-eyebrow">{t('THE JOURNAL')}</span><h2>{t('Explore All Articles')}</h2></div>
              <label className="journal-search"><span className="sr-only">{t('Search articles')}</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('Search articles by title or topic')} /><span aria-hidden="true">⌕</span></label>
            </div>
            <div className="journal-category-filters" role="group" aria-label={t('Filter articles by category')}>
              {blogCategories.map((item) => <button key={item} type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{t(item)}</button>)}
            </div>
            <div className="journal-results-summary" aria-live="polite">{filteredArticles.length} {t('articles')}</div>
            {visibleArticles.length ? (
              <div className="journal-grid">
                {visibleArticles.map((article, index) => <BlogCard key={article.slug} article={article} index={index} />)}
              </div>
            ) : (
              <div className="journal-empty-state"><h3>{t('No articles found')}</h3><p>{t('Try another search term or category.')}</p><button type="button" onClick={() => { setSearch(''); setCategory('All Articles'); }}>{t('Clear filters')}</button></div>
            )}
            {visibleCount < gridArticles.length && <div className="journal-load-more-wrap"><button type="button" className="journal-load-more" onClick={() => setVisibleCount((count) => count + 6)}>{t('Load More Articles')} <FiArrowRight /></button></div>}
          </div>
        ) : (
          <>
            <div className="journal-carousel-tools">
              <button type="button" onClick={() => moveSlider(-1)} disabled={!canGoBack} aria-label="Previous articles"><FiChevronLeft /></button>
              <button type="button" onClick={() => moveSlider(1)} disabled={!canGoForward} aria-label="Next articles"><FiChevronRight /></button>
            </div>
            <div className="journal-slider" ref={sliderRef} role="region" aria-label="Featured articles" tabIndex="0">
              <div className="journal-slider-track">
                {homepageArticles.map((article, index) => <BlogCard key={article.slug} article={article} index={index} className="journal-slider-card" />)}
              </div>
            </div>
            <div className="journal-all-link-wrap">
              <Link to="/blogs" className="journal-all-link">View All Articles <FiArrowRight aria-hidden="true" /></Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default BlogJournal;
