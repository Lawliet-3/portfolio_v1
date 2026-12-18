/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */

const React = require('react');

exports.onRenderBody = ({ setHtmlAttributes, setHeadComponents }) => {
  setHtmlAttributes({ lang: 'en' });
  setHeadComponents([
    <noscript key="noscript-loader-fallback">
      <style>{`.loader { display: none !important; } body.hidden { overflow: visible !important; }`}</style>
    </noscript>,
  ]);
};
