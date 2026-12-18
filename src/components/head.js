import React from 'react';
import PropTypes from 'prop-types';
import { useStaticQuery, graphql } from 'gatsby';

const Head = ({ title, description, image, pathname }) => {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          defaultTitle: title
          defaultDescription: description
          siteUrl
          defaultImage: image
          twitterUsername
        }
      }
    }
  `);

  const { defaultTitle, defaultDescription, siteUrl, defaultImage, twitterUsername } =
    site.siteMetadata;

  const normalizedSiteUrl = siteUrl.replace(/\/$/, '');
  const basePath = new URL(normalizedSiteUrl).pathname.replace(/\/$/, '');
  const rawPath = pathname || '/';
  const normalizedPath =
    basePath && (rawPath === basePath || rawPath.startsWith(`${basePath}/`))
      ? rawPath.slice(basePath.length) || '/'
      : rawPath;
  const pageUrl = `${normalizedSiteUrl}${
    normalizedPath.startsWith('/') ? normalizedPath : `/${normalizedPath}`
  }`;

  const seo = {
    title: title ? `${title} | ${defaultTitle}` : defaultTitle,
    description: description || defaultDescription,
    image: `${normalizedSiteUrl}${image || defaultImage}`,
    url: pageUrl,
  };

  return (
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="image" content={seo.image} />
      <link rel="canonical" href={seo.url} />

      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={twitterUsername} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
    </>
  );
};

export default Head;

Head.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  image: PropTypes.string,
  pathname: PropTypes.string,
};

Head.defaultProps = {
  title: null,
  description: null,
  image: null,
  pathname: '/',
};
