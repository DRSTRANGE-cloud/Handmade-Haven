import React from 'react';
import styled from 'styled-components';
const Footer = () => {
  return (
    <Wrapper>
      <p>
        Copyright &copy;{new Date().getFullYear()}
        <span> Handmade Haven</span>
      </p>
    </Wrapper>
  );
};

const Wrapper = styled.footer`
  min-height: 4rem;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: var(--clr-primary-2);
  text-align: center;
  
  p {
    color: var(--clr-white);
    margin: 0.1rem;

    font-weight: 400;
    text-transform: none;
    line-height: 1.25;
  }
  @media (min-width: 776px) {
    flex-direction: row;
  }
`;

export default Footer;