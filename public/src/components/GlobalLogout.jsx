import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BiPowerOff } from 'react-icons/bi';
import styled from 'styled-components';
import axios from 'axios';
import { logoutRoute } from '../utils/APIRoutes';

export default function GlobalLogout() {
  const navigate = useNavigate();

  const handleClick = async () => {
    const stored = localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY);
    if (!stored) {
      navigate('/login');
      return;
    }
    const id = JSON.parse(stored)._id;
    const res = await axios.get(`${logoutRoute}/${id}`);
    if (res.status === 200) {
      localStorage.clear();
      navigate('/login');
    }
  };

  return (
    <Container>
      <button onClick={handleClick} aria-label='Logout' title='Logout'>
        <BiPowerOff />
      </button>
    </Container>
  );
}

const Container = styled.div`
  position: fixed;
  top: 14px;
  right: 14px;
  z-index: 1000;
  button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 40px;
    height: 40px;
    border-radius: 999px;
    border: 1px solid var(--glass-stroke);
    background: linear-gradient(180deg, var(--brand), var(--brand-2));
    color: #fff;
    box-shadow: 0 12px 20px rgba(124, 92, 255, 0.25);
    cursor: pointer;
  }
`;
