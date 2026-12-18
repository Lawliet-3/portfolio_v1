import React from 'react';
import { Link } from 'gatsby';
import styled, { keyframes } from 'styled-components';

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
  min-height: 100vh;
  height: 100vh;
  padding: 0;

  @media (max-height: 700px) and (min-width: 700px), (max-width: 360px) {
    height: auto;
    padding-top: var(--nav-height);
  }

  .hero-item {
    @media (prefers-reduced-motion: no-preference) {
      animation: ${fadeUp} 0.5s var(--easing) both;
    }
  }

  h1 {
    margin: 0 0 30px 4px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 400;

    @media (max-width: 480px) {
      margin: 0 0 20px 2px;
    }
  }

  h3 {
    margin-top: 5px;
    color: var(--slate);
    line-height: 0.9;
  }

  p {
    margin: 20px 0 0;
    max-width: 540px;
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 50px;
  }
`;

const Hero = () => {
  const one = <h1>Hi, my name is</h1>;
  const two = <h2 className="big-heading">Kaung Khant Kyaw.</h2>;
  const three = (
    <h3 className="big-heading">I craft smart tools that learn, predict, and improve.</h3>
  );
  const four = (
    <p>
      I'm an aspiring Machine Learning Engineer &amp; Full-Stack Developer who loves building smart
      systems that actually work. Right now, I'm diving into MLOps — making sure ML projects don't
      break the moment they go live.
    </p>
  );
  const five = (
    <Link className="email-link" to="/#projects">
      Check out my projects
    </Link>
  );

  const items = [one, two, three, four, five];

  return (
    <StyledHeroSection>
      {items.map((item, i) => (
        <div key={i} className="hero-item" style={{ animationDelay: `${(i + 1) * 100}ms` }}>
          {item}
        </div>
      ))}
    </StyledHeroSection>
  );
};

export default Hero;
