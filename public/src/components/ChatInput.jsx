import React, { useState } from 'react';
import { BsEmojiSmileFill } from 'react-icons/bs';
import { IoMdSend } from 'react-icons/io';
import styled from 'styled-components';
import Picker from 'emoji-picker-react';

export default function ChatInput({ handleSendMsg }) {
  const [msg, setMsg] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const handleEmojiPickerhideShow = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  const handleEmojiClick = (event, emojiObject) => {
    let message = msg;
    message += emojiObject.emoji;
    setMsg(message);
  };

  const sendChat = (event) => {
    event.preventDefault();
    if (msg.length > 0) {
      handleSendMsg(msg);
      setMsg('');
    }
  };

  return (
    <Container>
      <div className='button-container'>
        <div className='emoji'>
          <button
            type='button'
            className='emoji-btn'
            onClick={handleEmojiPickerhideShow}
            aria-label='Toggle emojis'
            title='Emojis'
          >
            <BsEmojiSmileFill />
          </button>
          {showEmojiPicker && <Picker onEmojiClick={handleEmojiClick} />}
        </div>
      </div>
      <form className='input-container' onSubmit={(event) => sendChat(event)}>
        <input
          type='text'
          placeholder='type your message here'
          onChange={(e) => setMsg(e.target.value)}
          value={msg}
        />
        <button type='submit'>
          <IoMdSend />
        </button>
      </form>
    </Container>
  );
}

const Container = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 5% 95%;
  background: rgba(255, 255, 255, 0.04);
  border-top: 1px solid var(--glass-stroke);
  padding: 0 1rem;
  @media screen and (min-width: 720px) and (max-width: 1080px) {
    padding: 0 1rem;
    gap: 1rem;
  }
  .button-container {
    display: flex;
    align-items: center;
    color: var(--text);
    gap: 1rem;
    .emoji {
      position: relative;
      .emoji-btn {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        width: 38px;
        height: 38px;
        border-radius: 999px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-stroke);
        box-shadow: 0 10px 16px rgba(0, 0, 0, 0.12);
        cursor: pointer;
        transition: transform 120ms ease, box-shadow 120ms ease,
          background 120ms ease;
      }
      .emoji-btn:hover {
        transform: translateY(-1px);
        box-shadow: 0 12px 20px rgba(0, 0, 0, 0.15);
        background: var(--card-hover-bg);
        border-color: var(--card-hover-border);
      }
      .emoji-btn svg {
        font-size: 1.2rem;
        color: var(--brand);
      }
      .emoji-picker-react {
        position: absolute;
        top: -350px;
        background: rgba(8, 4, 32, 0.96);
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.35);
        border: 1px solid var(--glass-stroke);
        border-radius: 12px;
        overflow: hidden;
        .emoji-scroll-wrapper::-webkit-scrollbar {
          background-color: transparent;
          width: 6px;
          &-thumb {
            background: linear-gradient(180deg, var(--brand), var(--brand-2));
            border-radius: 8px;
          }
        }
        .emoji-categories {
          button {
            filter: contrast(0);
          }
        }
        .emoji-search {
          background-color: transparent;
          border-color: var(--brand-2);
          color: var(--text);
        }
        .emoji-group:before {
          background-color: #080420;
        }
      }
    }
  }
  .input-container {
    width: 100%;
    border-radius: 1.2rem;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid var(--glass-stroke);
    padding: 0.4rem 0.6rem 0.4rem 0.6rem;
    input {
      width: 100%;
      height: 2.8rem;
      background-color: transparent;
      color: var(--text);
      border: none;
      padding: 0 0.6rem;
      font-size: 1rem;
      &::selection {
        background-color: #9a86f3;
      }
      &:focus {
        outline: none;
      }
    }
    button {
      padding: 0.5rem 0.9rem;
      border-radius: 0.9rem;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(180deg, var(--brand), var(--brand-2));
      border: none;
      box-shadow: 0 8px 16px rgba(124, 92, 255, 0.25);
      transition: transform 120ms ease, box-shadow 120ms ease;
      @media screen and (min-width: 720px) and (max-width: 1080px) {
        padding: 0.4rem 0.8rem;
        svg {
          font-size: 1.1rem;
        }
      }
      &:active {
        transform: translateY(1px);
        box-shadow: 0 6px 12px rgba(124, 92, 255, 0.2);
      }
      svg {
        font-size: 1.3rem;
        color: white;
      }
    }
  }
`;
