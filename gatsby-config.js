const config = require('./src/config');

module.exports = {
  pathPrefix: '/portfolio_v1',
  siteMetadata: {
    title: 'Kaung Khant Kyaw',
    description:
      'Kaung Khant Kyaw is an aspiring Machine Learning Engineer & Full-stack Developer who loves building smart systems that actually work.',
    siteUrl: 'https://lawliet-3.github.io/portfolio_v1', // No trailing slash allowed!
    image: '/og.png', // Path to your image placed in the 'static' folder
    twitterUsername: '@whizz21k',
  },
  plugins: [
    `gatsby-plugin-styled-components`,
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sitemap`,
    {
      resolve: `gatsby-plugin-robots-txt`,
      options: {
        host: 'https://lawliet-3.github.io/portfolio_v1',
        sitemap: 'https://lawliet-3.github.io/portfolio_v1/sitemap-index.xml',
        policy: [{ userAgent: '*', allow: '/' }],
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: 'Kaung Khant Kyaw',
        short_name: 'Kaung Khant Kyaw',
        start_url: '/',
        background_color: config.colors.darkNavy,
        theme_color: config.colors.navy,
        display: 'minimal-ui',
        icon: 'src/images/logo.png',
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `content`,
        path: `${__dirname}/content/`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            // https://www.gatsbyjs.org/packages/gatsby-remark-external-links
            resolve: 'gatsby-remark-external-links',
            options: {
              target: '_blank',
              rel: 'noopener noreferrer',
            },
          },
        ],
      },
    },
  ],
};
