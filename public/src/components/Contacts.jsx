import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Logo from '../assets/logo.svg';
import Logout from './Logout';

export default function Contacts({
  contacts,
  changeChat,
  onlineUserIds = [],
  unreadCounts = {},
}) {
  const [currentUserName, setCurrentUserName] = useState(undefined);
  const [currentUserImage, setCurrentUserImage] = useState(undefined);
  const [currentSelected, setCurrentSelected] = useState(undefined);
  useEffect(async () => {
    const data = await JSON.parse(
      localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
    );
    setCurrentUserName(data.username);
    setCurrentUserImage(data.avatarImage);
  }, []);
  const changeCurrentChat = (index, contact) => {
    setCurrentSelected(index);
    changeChat(contact);
  };
  return (
    <>
      {currentUserImage && currentUserImage && (
        <Container>
          <div className='brand'>
            <img src={Logo} alt='logo' />
            <h3>Luma</h3>
          </div>
          <div className='contacts'>
            {contacts.map((contact, index) => {
              return (
                <div
                  key={contact._id}
                  className={`contact ${
                    index === currentSelected ? 'selected' : ''
                  }`}
                  onClick={() => changeCurrentChat(index, contact)}
                >
                  <div className='avatar'>
                    <img
                      src={`data:image/svg+xml;base64,${contact.avatarImage}`}
                      alt=''
                    />
                  </div>
                  <div className='username'>
                    <h3>{contact.username}</h3>
                    <span
                      className={`status ${
                        onlineUserIds.includes(contact._id)
                          ? 'online'
                          : 'offline'
                      }`}
                    ></span>
                    {unreadCounts[contact._id] > 0 && (
                      <span className='badge'>{unreadCounts[contact._id]}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className='current-user'>
            <div className='left'>
              <div className='avatar'>
                <img
                  src={`data:image/svg+xml;base64,${currentUserImage}`}
                  alt='avatar'
                />
              </div>
              <div className='username'>
                <h2>{currentUserName}</h2>
              </div>
            </div>
            <div className='right'>
              <Logout />
            </div>
          </div>
        </Container>
      )}
    </>
  );
}
const Container = styled.div`
  display: grid;
  grid-template-rows: 12% 73% 15%;
  overflow: hidden;
  background: var(--glass-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-right: 1px solid var(--glass-stroke);
  box-shadow: var(--glass-shadow);
  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    justify-content: center;
    border-bottom: 1px solid var(--glass-stroke);
    img {
      height: 2rem;
      filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.3));
    }
    h3 {
      color: var(--text);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      background: linear-gradient(90deg, var(--brand), var(--brand-2));
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }
  .contacts {
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: auto;
    gap: 0.8rem;
    padding: 0.75rem 0.5rem;
    &::-webkit-scrollbar {
      width: 6px;
      &-thumb {
        background: linear-gradient(180deg, var(--brand), var(--brand-2));
        border-radius: 8px;
      }
    }
    .contact {
      background: var(--glass-bg);
      min-height: 4.2rem;
      cursor: pointer;
      width: 94%;
      border-radius: 0.8rem;
      padding: 0.55rem 0.7rem;
      display: flex;
      gap: 0.9rem;
      align-items: center;
      transition: transform 180ms ease, background 180ms ease,
        box-shadow 180ms ease;
      border: 1px solid var(--glass-stroke);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
      position: relative;
      &:hover {
        transform: translateY(-1px);
        background: var(--card-hover-bg);
        border-color: var(--card-hover-border);
        filter: saturate(108%);
      }
      .avatar {
        img {
          height: 2.8rem;
          width: 2.8rem;
          border-radius: 50%;
          background: #f4f6ff;
          padding: 6px;
        }
      }
      .username {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        h3 {
          color: var(--text);
          font-weight: 600;
        }
        .status {
          width: 8px;
          height: 8px;
          border-radius: 999px;
        }
        .status.online {
          background: #34d399;
        }
        .status.offline {
          background: #6b7280;
        }
      }
      .badge {
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--brand), var(--brand-2));
        color: #fff;
        font-size: 0.75rem;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 8px 16px rgba(124, 92, 255, 0.25);
        border: 1px solid rgba(255, 255, 255, 0.4);
      }
    }
    .selected {
      background: linear-gradient(
        180deg,
        rgba(100, 112, 255, 0.2),
        rgba(158, 150, 255, 0.16)
      );
      border: 1px solid rgba(100, 112, 255, 0.4);
      box-shadow: 0 10px 24px rgba(100, 112, 255, 0.15);
    }
  }

  .current-user {
    background: rgba(255, 255, 255, 0.04);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.9rem;
    padding: 0 0.75rem;
    border-top: 1px solid var(--glass-stroke);
    .left {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .right {
      display: flex;
      align-items: center;
    }
    .avatar {
      img {
        height: 3.2rem;
        width: 3.2rem;
        border-radius: 50%;
        background: #0e0f24;
        padding: 6px;
      }
    }
    .username {
      h2 {
        color: var(--text);
        font-size: 1.1rem;
        font-weight: 700;
      }
    }
    @media screen and (min-width: 720px) and (max-width: 1080px) {
      gap: 0.5rem;
      .username {
        h2 {
          font-size: 1rem;
        }
      }
    }
  }
`;
