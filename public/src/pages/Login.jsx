import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../assets/logo.svg';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { loginRoute } from '../utils/APIRoutes';

export default function Login() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ username: '', password: '' });
  const toastOptions = {
    position: 'bottom-right',
    autoClose: 8000,
    pauseOnHover: true,
    draggable: true,
    theme: 'dark',
  };
  useEffect(() => {
    if (localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) {
      navigate('/');
    }
  }, []);

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const validateForm = () => {
    const { username, password } = values;
    if (username === '') {
      toast.error('Email and Password is required.', toastOptions);
      return false;
    } else if (password === '') {
      toast.error('Email and Password is required.', toastOptions);
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (validateForm()) {
      const { username, password } = values;
      const { data } = await axios.post(loginRoute, {
        username,
        password,
      });
      if (data.status === false) {
        toast.error(data.msg, toastOptions);
      }
      if (data.status === true) {
        localStorage.setItem(
          process.env.REACT_APP_LOCALHOST_KEY,
          JSON.stringify(data.user)
        );

        navigate('/');
      }
    }
  };

  return (
    <>
      <FormContainer>
        <form action='' onSubmit={(event) => handleSubmit(event)}>
          <div className='brand'>
            <img src={Logo} alt='logo' />
            <h1>Luma</h1>
          </div>
          <input
            type='text'
            placeholder='Username'
            name='username'
            onChange={(e) => handleChange(e)}
            min='3'
          />
          <input
            type='password'
            placeholder='Password'
            name='password'
            onChange={(e) => handleChange(e)}
          />
          <button type='submit'>Log In</button>
          <span>
            Don't have an account ? <Link to='/register'>Create One.</Link>
          </span>
        </form>
      </FormContainer>
      <ToastContainer />
    </>
  );
}

const FormContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  align-items: center;
  background: transparent;
  .brand {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 1rem;
    img {
      height: 4.5rem;
      filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.35));
    }
    h1 {
      text-transform: uppercase;
      letter-spacing: 0.08em;
      background: linear-gradient(90deg, var(--brand), var(--brand-2));
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid var(--glass-stroke);
    border-radius: 1.2rem;
    padding: 2.2rem 2rem;
    width: min(92vw, 420px);
    box-shadow: var(--glass-shadow);
  }
  input {
    background-color: rgba(255, 255, 255, 0.04);
    padding: 0.9rem 1rem;
    border: 1px solid var(--glass-stroke);
    border-radius: 0.8rem;
    color: var(--text);
    width: 100%;
    font-size: 1rem;
    transition: border 120ms ease, box-shadow 120ms ease;
    &:focus {
      border: 1px solid rgba(124, 92, 255, 0.55);
      outline: none;
      box-shadow: 0 0 0 4px rgba(124, 92, 255, 0.12);
    }
  }
  button {
    background: linear-gradient(180deg, var(--brand), var(--brand-2));
    color: white;
    padding: 0.9rem 1.2rem;
    border: none;
    font-weight: 700;
    cursor: pointer;
    border-radius: 0.8rem;
    font-size: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    box-shadow: 0 12px 20px rgba(124, 92, 255, 0.25);
    transition: transform 120ms ease, box-shadow 120ms ease;
    &:active {
      transform: translateY(1px);
      box-shadow: 0 10px 16px rgba(124, 92, 255, 0.22);
    }
  }
  span {
    color: var(--text-dim);
    text-transform: none;
    font-size: 0.95rem;
    a {
      color: var(--brand-2);
      text-decoration: none;
      font-weight: 700;
    }
  }
`;
