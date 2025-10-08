import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import loader from '../assets/loader.gif';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { setAvatarRoute } from '../utils/APIRoutes';
import multiavatar from '@multiavatar/multiavatar/esm';

export default function SetAvatar() {
  const navigate = useNavigate();
  const [avatars, setAvatars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAvatar, setSelectedAvatar] = useState(undefined);
  const [seedPrefix, setSeedPrefix] = useState('');
  const [count, setCount] = useState(12);
  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(100);
  const [frame, setFrame] = useState('rounded');

  const toastOptions = {
    position: 'bottom-right',
    autoClose: 8000,
    pauseOnHover: true,
    draggable: true,
    theme: 'dark',
  };

  useEffect(() => {
    const user = localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY);
    if (!user) navigate('/login');
  }, [navigate]);

  const generateRandomName = () => Math.random().toString(36).substring(2, 10);

  const generateAvatars = (prefix = seedPrefix, total = count) => {
    const data = [];
    for (let i = 0; i < total; i++) {
      const seed = `${prefix}${prefix ? '-' : ''}${generateRandomName()}`;
      const svgCode = multiavatar(seed);
      const encoded = btoa(unescape(encodeURIComponent(svgCode)));
      data.push(encoded);
    }
    setAvatars(data);
    setIsLoading(false);
  };

  useEffect(() => {
    generateAvatars();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRegenerate = () => {
    setIsLoading(true);
    setTimeout(() => generateAvatars(), 0);
  };

  const regenerateOne = (index) => {
    const seed = `${seedPrefix}${seedPrefix ? '-' : ''}${generateRandomName()}`;
    const svgCode = multiavatar(seed);
    const encoded = btoa(unescape(encodeURIComponent(svgCode)));
    setAvatars((prev) => {
      const next = [...prev];
      next[index] = encoded;
      return next;
    });
  };

  const setProfilePicture = async () => {
    if (selectedAvatar === undefined) {
      toast.error('Please select an avatar', toastOptions);
      return;
    }

    const user = await JSON.parse(
      localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
    );

    const { data } = await axios.post(`${setAvatarRoute}/${user._id}`, {
      image: avatars[selectedAvatar],
    });

    if (data.isSet) {
      user.isAvatarImageSet = true;
      user.avatarImage = data.image;
      localStorage.setItem(
        process.env.REACT_APP_LOCALHOST_KEY,
        JSON.stringify(user)
      );
      navigate('/');
    } else {
      toast.error('Error setting avatar. Please try again.', toastOptions);
    }
  };

  return (
    <>
      {isLoading ? (
        <Container>
          <img src={loader} alt='loader' className='loader' />
        </Container>
      ) : (
        <Container>
          <div className='title-container'>
            <h1>Pick an Avatar as your profile picture</h1>
          </div>
          <div className='controls advanced'>
            <label>
              Hue
              <input
                type='range'
                min='0'
                max='360'
                value={hue}
                onChange={(e) => setHue(parseInt(e.target.value) || 0)}
              />
            </label>
            <label>
              Saturation
              <input
                type='range'
                min='50'
                max='200'
                value={saturation}
                onChange={(e) => setSaturation(parseInt(e.target.value) || 100)}
              />
            </label>
            <label>
              Frame
              <select value={frame} onChange={(e) => setFrame(e.target.value)}>
                <option value='rounded'>Rounded</option>
                <option value='circle'>Circle</option>
                <option value='square'>Square</option>
              </select>
            </label>
          </div>
          <div className='controls'>
            <input
              type='text'
              placeholder='Enter a keyword (e.g., your name)'
              value={seedPrefix}
              onChange={(e) => setSeedPrefix(e.target.value)}
            />
            <select
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value) || 12)}
              aria-label='Avatar count'
            >
              <option value={8}>8</option>
              <option value={12}>12</option>
              <option value={16}>16</option>
              <option value={20}>20</option>
            </select>
            <button className='regen' onClick={handleRegenerate}>
              Regenerate
            </button>
          </div>
          <div className='avatars'>
            {avatars.map((avatar, index) => (
              <div
                key={index}
                className={`avatar ${frame} ${
                  selectedAvatar === index ? 'selected' : ''
                }`}
                onClick={() => setSelectedAvatar(index)}
              >
                <img
                  src={`data:image/svg+xml;base64,${avatar}`}
                  alt={`avatar-${index}`}
                  style={{
                    filter: `hue-rotate(${hue}deg) saturate(${saturation}%)`,
                  }}
                />
                <button
                  type='button'
                  className='shuffle'
                  onClick={(e) => {
                    e.stopPropagation();
                    regenerateOne(index);
                  }}
                >
                  ↻
                </button>
              </div>
            ))}
          </div>
          <button onClick={setProfilePicture} className='submit-btn'>
            Set as Profile Picture
          </button>
          <ToastContainer />
        </Container>
      )}
    </>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 2rem;
  background: transparent;
  height: 100vh;
  width: 100vw;

  .loader {
    max-inline-size: 100%;
  }

  .title-container {
    h1 {
      color: var(--text);
      letter-spacing: 0.02em;
      background: linear-gradient(90deg, var(--brand), var(--brand-2));
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }

  .controls {
    display: flex;
    gap: 0.6rem;
    align-items: center;
    background: var(--glass-bg);
    border: 1px solid var(--glass-stroke);
    border-radius: 0.8rem;
    padding: 0.6rem;
    box-shadow: var(--glass-shadow);
    input {
      background: transparent;
      border: 1px solid var(--glass-stroke);
      color: var(--text);
      padding: 0.5rem 0.8rem;
      border-radius: 0.6rem;
      min-width: 220px;
    }
    select {
      background: transparent;
      border: 1px solid var(--glass-stroke);
      color: var(--text);
      padding: 0.5rem 0.6rem;
      border-radius: 0.6rem;
    }
    .regen {
      background: linear-gradient(180deg, var(--brand), var(--brand-2));
      color: white;
      border: none;
      padding: 0.6rem 0.9rem;
      border-radius: 0.6rem;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 10px 16px rgba(124, 92, 255, 0.25);
    }
  }
  .controls.advanced {
    margin-top: 0.2rem;
    label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-dim);
      input[type='range'] {
        width: 160px;
      }
      select {
        min-width: 130px;
      }
    }
  }

  .avatars {
    display: grid;
    grid-template-columns: repeat(4, minmax(120px, 1fr));
    gap: 1rem;

    .avatar {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid var(--glass-stroke);
      padding: 0.8rem;
      border-radius: 1rem;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: transform 160ms ease, box-shadow 160ms ease, border 160ms ease;
      box-shadow: var(--glass-shadow);
      position: relative;
      img {
        height: 6rem;
        transition: transform 160ms ease;
      }
      &:hover {
        cursor: pointer;
        transform: translateY(-2px);
      }
      .shuffle {
        position: absolute;
        top: 6px;
        right: 6px;
        border: none;
        width: 28px;
        height: 28px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--brand), var(--brand-2));
        color: white;
        cursor: pointer;
        box-shadow: 0 8px 16px rgba(124, 92, 255, 0.25);
      }
    }

    .selected {
      border: 1px solid rgba(124, 92, 255, 0.55);
      box-shadow: 0 12px 20px rgba(124, 92, 255, 0.25);
    }
  }

  .submit-btn {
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
`;
