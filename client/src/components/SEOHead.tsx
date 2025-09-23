import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageWidth?: string;
  ogImageHeight?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
}

export default function SEOHead({
  title = "TEKO Personal Transportation Vehicle - Coming Soon | tekoptv.com",
  description = "TEKO Personal Transportation Vehicle - Revolutionary personal transportation solutions coming soon with cutting-edge mobility technology. Call 1-844-844-6638.",
  keywords = "TEKO Personal Transportation Vehicle, TEKO, Personal Transportation Vehicles, PTV, TEKO PTV, transportation technology",
  ogTitle,
  ogDescription,
  ogImage = "/og/logo.png",
  ogImageWidth = "1200",
  ogImageHeight = "630",
  twitterCard = "summary_large_image",
  twitterTitle,
  twitterDescription,
  twitterImage,
}: SEOHeadProps) {
  useEffect(() => {
    // Update title
    document.title = title;
    
    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);
    
    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords);
    
    // Update Open Graph title
    let ogTitleMeta = document.querySelector('meta[property="og:title"]');
    if (!ogTitleMeta) {
      ogTitleMeta = document.createElement('meta');
      ogTitleMeta.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitleMeta);
    }
    ogTitleMeta.setAttribute('content', ogTitle || title);
    
    // Update Open Graph description
    let ogDescMeta = document.querySelector('meta[property="og:description"]');
    if (!ogDescMeta) {
      ogDescMeta = document.createElement('meta');
      ogDescMeta.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescMeta);
    }
    ogDescMeta.setAttribute('content', ogDescription || description);
    
    // Update Open Graph image
    let ogImageMeta = document.querySelector('meta[property="og:image"]');
    if (!ogImageMeta) {
      ogImageMeta = document.createElement('meta');
      ogImageMeta.setAttribute('property', 'og:image');
      document.head.appendChild(ogImageMeta);
    }
    ogImageMeta.setAttribute('content', ogImage);
    
    // Update Open Graph image width
    let ogImageWidthMeta = document.querySelector('meta[property="og:image:width"]');
    if (!ogImageWidthMeta) {
      ogImageWidthMeta = document.createElement('meta');
      ogImageWidthMeta.setAttribute('property', 'og:image:width');
      document.head.appendChild(ogImageWidthMeta);
    }
    ogImageWidthMeta.setAttribute('content', ogImageWidth);
    
    // Update Open Graph image height
    let ogImageHeightMeta = document.querySelector('meta[property="og:image:height"]');
    if (!ogImageHeightMeta) {
      ogImageHeightMeta = document.createElement('meta');
      ogImageHeightMeta.setAttribute('property', 'og:image:height');
      document.head.appendChild(ogImageHeightMeta);
    }
    ogImageHeightMeta.setAttribute('content', ogImageHeight);
    
    // Update Twitter card
    let twitterCardMeta = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCardMeta) {
      twitterCardMeta = document.createElement('meta');
      twitterCardMeta.setAttribute('name', 'twitter:card');
      document.head.appendChild(twitterCardMeta);
    }
    twitterCardMeta.setAttribute('content', twitterCard);
    
    // Update Twitter title
    let twitterTitleMeta = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitleMeta) {
      twitterTitleMeta = document.createElement('meta');
      twitterTitleMeta.setAttribute('name', 'twitter:title');
      document.head.appendChild(twitterTitleMeta);
    }
    twitterTitleMeta.setAttribute('content', twitterTitle || ogTitle || title);
    
    // Update Twitter description
    let twitterDescMeta = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDescMeta) {
      twitterDescMeta = document.createElement('meta');
      twitterDescMeta.setAttribute('name', 'twitter:description');
      document.head.appendChild(twitterDescMeta);
    }
    twitterDescMeta.setAttribute('content', twitterDescription || ogDescription || description);
    
    // Update Twitter image
    let twitterImageMeta = document.querySelector('meta[name="twitter:image"]');
    if (!twitterImageMeta) {
      twitterImageMeta = document.createElement('meta');
      twitterImageMeta.setAttribute('name', 'twitter:image');
      document.head.appendChild(twitterImageMeta);
    }
    twitterImageMeta.setAttribute('content', twitterImage || ogImage);
    
    // Add structured data
    let structuredData = document.querySelector('script[type="application/ld+json"]');
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.setAttribute('type', 'application/ld+json');
      document.head.appendChild(structuredData);
    }
    
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "TEKO Personal Transportation Vehicle",
      "alternateName": "TEKO PTV",
      "url": "https://tekoptv.com",
      "telephone": "+1-844-844-6638",
      "description": "TEKO Personal Transportation Vehicle - Revolutionary personal transportation solutions",
      "sameAs": []
    });
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, ogImageWidth, ogImageHeight, twitterCard, twitterTitle, twitterDescription, twitterImage]);

  return null;
}
