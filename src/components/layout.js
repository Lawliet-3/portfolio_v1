import React, { useState, useEffect, useCallback } from 'react';
import { withPrefix } from 'gatsby';
import PropTypes from 'prop-types';
import styled, { ThemeProvider } from 'styled-components';
import { Loader, Nav, Social, Email, Footer } from '@components';
import { GlobalStyle, theme } from '@styles';

const StyledContent = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const normalizePath = pathname => pathname.replace(/\/+$/, '') || '/';

const Layout = ({ children, location }) => {
  const isHome =
    normalizePath(location.pathname) === '/' ||
    normalizePath(location.pathname) === normalizePath(withPrefix('/'));
  const [isLoading, setIsLoading] = useState(isHome);

  const handleFinishLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('hidden', isLoading && isHome);
    return () => {
      document.body.classList.remove('hidden');
    };
  }, [isLoading, isHome]);

  useEffect(() => {
    if (isLoading) {
      return undefined;
    }

    if (location.hash) {
      const id = location.hash.substring(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView();
          el.focus();
        }
      }, 0);
      return () => clearTimeout(timer);
    }

    return undefined;
  }, [isLoading, location.hash]);

  return (
    <div id="root">
      <ThemeProvider theme={theme}>
        <GlobalStyle />

        <a className="skip-to-content" href="#content">
          Skip to Content
        </a>

        {isLoading && isHome && <Loader finishLoading={handleFinishLoading} />}

        <StyledContent>
          <Nav isHome={isHome} />
          <Social isHome={isHome} />
          <Email isHome={isHome} />

          <div id="content">
            {children}
            <Footer />
          </div>
        </StyledContent>
      </ThemeProvider>
    </div>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  location: PropTypes.object.isRequired,
};

export default Layout;
