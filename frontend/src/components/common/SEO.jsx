import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, url = 'https://visperastudios.in/' }) {
  const defaultTitle = 'Vispera Studios | Cinematic Visual Excellence';
  const defaultDesc = 'Vispera Studios is a premier video production agency specializing in corporate films, documentaries, commercials, and brand storytelling.';
  const defaultImage = 'https://visperastudios.in/logo.png';

  const seo = {
    title: title || defaultTitle,
    description: description || defaultDesc,
    url: url,
    image: defaultImage,
  };

  return (
    <Helmet>
      {/* Standard SEO */}
      <title>{seo.title}</title>
      <meta name="title" content={seo.title} />
      <meta name="description" content={seo.description} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={seo.url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={seo.url} />
      <meta property="twitter:title" content={seo.title} />
      <meta property="twitter:description" content={seo.description} />
      <meta property="twitter:image" content={seo.image} />
    </Helmet>
  );
}
