import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiClock, FiShare2, FiLink } from 'react-icons/fi';
import AnnouncementBar from '../components/AnnouncementBar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { blogArticles, getReadingTime } from '../data/blogArticles';
import { BlogCard } from '../components/BlogJournal';
import { useLanguage } from '../context/LanguageContext';
import '../components/BlogJournal.css';

const makeHeadingId = (text) => text.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const publishedDate = (article) => article.publishedAt;

const BlogDetailPage = () => {
  const { slug } = useParams();
  const { language, t } = useLanguage();
  const [linkCopied, setLinkCopied] = useState(false);
  const article = blogArticles.find((item) => item.slug === slug);
  const title = article ? (language === 'hi' ? article.titleHi : article.title) : '';
  const description = article ? (language === 'hi' ? article.excerptHi : article.metaDescription) : '';
  const headings = useMemo(() => article?.sections.filter((section) => section.type === 'h' || section.type === 'h3') || [], [article]);
  const articleUrl = `https://activecoreherbs.com/blogs/${slug}`;
  const schema = article ? {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: article.image,
    datePublished: publishedDate(article),
    dateModified: publishedDate(article),
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: 'Active Core Herbs', url: 'https://activecoreherbs.com' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    articleSection: article.category,
    inLanguage: language === 'hi' ? 'hi-IN' : 'en-IN',
    keywords: article.keywords?.join(', '),
    citation: article.references?.map((item) => item.url),
  } : null;

  useEffect(() => {
    if (!article) return;
    document.title = `${title} | Active Core Herbs`;
    const setMeta = (name, content, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let node = document.head.querySelector(selector);
      if (!node) { node = document.createElement('meta'); property ? node.setAttribute('property', name) : node.setAttribute('name', name); document.head.appendChild(node); }
      node.content = content || '';
    };
    setMeta('description', description);
    setMeta('keywords', article.keywords?.join(', ') || 'wellness, Active Core Herbs');
    setMeta('og:type', 'article', true);
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:url', articleUrl, true);
    setMeta('og:image', article.image, true);
    setMeta('og:image:alt', article.imageAlt, true);
    setMeta('article:published_time', publishedDate(article), true);
    setMeta('article:author', article.author, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', article.image);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = articleUrl;
  }, [article, articleUrl, description, title]);

  const shareArticle = async () => {
    if (navigator.share) {
      try { await navigator.share({ title, text: description, url: window.location.href }); } catch { /* Share dialog dismissed. */ }
    } else {
      await copyArticleLink();
    }
  };

  const copyArticleLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch { setLinkCopied(false); }
  };

  if (!article) return <main className="journal-not-found"><h1>Article not found</h1><Link to="/blogs">Back to Blogs</Link></main>;

  const related = [...blogArticles.filter((item) => item.slug !== article.slug && item.category === article.category), ...blogArticles.filter((item) => item.slug !== article.slug && item.category !== article.category)].slice(0, 3);
  return (
    <div className="journal-page">
      <AnnouncementBar /><Navbar />
      <main className="journal-detail" lang={language}>
        <div className="journal-detail-container">
          <nav className="journal-breadcrumbs" aria-label={t('Breadcrumb')}>
            <Link to="/">{t('Home')}</Link><span aria-hidden="true">/</span><Link to="/blogs">{t('Blogs')}</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span>
          </nav>
          <Link className="journal-back-link" to="/blogs"><FiArrowLeft aria-hidden="true" /> {t('Back to Blogs')}</Link>
          <header className="journal-article-header">
            <span className="journal-eyebrow">{t('Wellness Journal')}{article.category ? ` · ${t(article.category)}` : ''}</span>
            <h1>{title}</h1>
            <div className="journal-article-byline"><span>{t('By')} {article.author}</span><time dateTime={publishedDate(article)}>{language === 'hi' ? article.dateHi : article.date}</time><span><FiClock aria-hidden="true" /> {getReadingTime(article)} {t('min read')}</span></div>
          </header>
          <div className="journal-hero-image"><img src={article.image} alt={language === 'hi' ? article.titleHi : article.imageAlt} loading="eager" /></div>
          <div className="journal-social-actions">
            <button type="button" onClick={shareArticle}><FiShare2 /> {t('Share Article')}</button>
            <button type="button" onClick={copyArticleLink}><FiLink /> {linkCopied ? t('Link copied') : t('Copy Link')}</button>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <article className="journal-article-body">
            <nav className="journal-toc" aria-label={t('Table of Contents')}>
              <h2>{t('Table of Contents')}</h2>
              <ol>{headings.map((section) => <li key={makeHeadingId(section.text)}><a href={`#${makeHeadingId(section.text)}`}>{section.text}</a></li>)}</ol>
            </nav>
            {article.sections.map((section, index) => {
              if (section.type === 'h') return <h2 id={makeHeadingId(section.text)} key={index}>{section.text}</h2>;
              if (section.type === 'h3') return <h3 id={makeHeadingId(section.text)} key={index}>{section.text}</h3>;
              if (section.type === 'ul' || section.type === 'ol') {
                const List = section.type === 'ol' ? 'ol' : 'ul';
                return <List key={index}>{section.items.map((item) => <li key={item}>{item}</li>)}</List>;
              }
              return <p key={index}>{section.text}</p>;
            })}
            {article.references?.length > 0 && <section className="journal-article-references"><h2>{t('Sources and further reading')}</h2><ul>{article.references.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul></section>}
          </article>
          <aside className="journal-disclaimer"><strong>Disclaimer</strong><p>{article.disclaimer.replace(/^Disclaimer:\s*/, '')}</p></aside>
          <section className="journal-related">
            <div className="journal-related-heading"><span className="journal-eyebrow">KEEP READING</span><h2>{t('Related Articles')}</h2></div>
            <div className="journal-grid journal-related-grid">{related.map((item, index) => <BlogCard key={item.slug} article={item} index={index} className="journal-related-card" />)}</div>
          </section>
          <Link className="journal-back-link journal-back-link-bottom" to="/blogs"><FiArrowLeft aria-hidden="true" /> {t('Back to Blogs')}</Link>
        </div>
        {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
      </main>
      <Footer />
    </div>
  );
};

export default BlogDetailPage;

