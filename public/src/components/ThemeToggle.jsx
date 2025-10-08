import React from 'react';
import styled from 'styled-components';

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <Container>
      <button onClick={onToggle} aria-label='Toggle theme' title='Toggle theme'>
        {theme === 'dark' ? '🌙' : '🌞'}
      </button>
    </Container>
  );
}

const Container = styled.div`
  position: fixed;
  right: 14px;
  bottom: 14px;
  z-index: 1000;
  button {
    background: linear-gradient(180deg, var(--brand), var(--brand-2));
    color: white;
    border: none;
    width: 44px;
    height: 44px;
    border-radius: 999px;
    box-shadow: 0 12px 20px rgba(124, 92, 255, 0.25);
    cursor: pointer;
    font-size: 18px;
  }
`;
