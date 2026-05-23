import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title = "Arge Reklam - Profesyonel Insert Tasarım ve Baskı Hizmetleri",
  description = "25+ yıllık tecrübe ile reklam danışmanlığı, matbaa, insert tasarımı, katalog hazırlama ve dağıtım planlama hizmetleri. Türkiye'nin güvenilir reklam ajansı.",
  keywords = "insert tasarım, katalog hazırlama, reklam ajansı, baskı hizmetleri, dağıtım planlama, İstanbul reklam, matbaa hizmetleri",
  image = "/c2331dc6-8a25-433c-8c8e-816cc0134c09.JPG",
  url = "https://argereklam.com",
  type = "website"
}) => {
  const fullTitle = title.includes("Arge Reklam") ? title : `${title} | Arge Reklam`;
  const fullUrl = url.startsWith('http') ? url : `https://argereklam.com${url}`;
  const fullImage = image.startsWith('http') ? image : `https://argereklam.com${image}`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Arge Reklam" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Language" content="tr" />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="Arge Reklam" />
      <meta property="og:locale" content="tr_TR" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />

      {/* Additional SEO Tags */}
      <meta name="theme-color" content="#dc2626" />
      <meta name="msapplication-TileColor" content="#dc2626" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Arge Reklam",
          "description": description,
          "url": "https://argereklam.com",
          "logo": "https://argereklam.com/c2331dc6-8a25-433c-8c8e-816cc0134c09.JPG",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+90-533-592-93-13",
            "contactType": "customer service",
            "availableLanguage": "Turkish"
          },
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "TR",
            "addressLocality": "İzmir",
            "streetAddress": "Anadolu Caddesi No:41/1 MyPlaza Kat 18 Daire 18001",
            "addressRegion": "Bayraklı"
          },
          "sameAs": [
            "https://wa.me/905335929313"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEOHead;