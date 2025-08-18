import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
}

export default function SEOHead({
  title = "TEKO Personal Transportation Vehicle - Coming Soon | tekoptv.com",
  description = "TEKO Personal Transportation Vehicle - Revolutionary personal transportation solutions coming soon. Contact us at 1-844-847-9438 for the latest updates on TEKO PTV innovations.",
  keywords = "TEKO Personal Transportation Vehicle, TEKO, Personal Transportation Vehicles, PTV, TEKO PTV, transportation technology",
  ogTitle,
  ogDescription,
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
      "telephone": "+1-844-847-9438",
      "description": "TEKO Personal Transportation Vehicle - Revolutionary personal transportation solutions",
      "sameAs": []
    });
  }, [title, description, keywords, ogTitle, ogDescription]);

  return null;
}
