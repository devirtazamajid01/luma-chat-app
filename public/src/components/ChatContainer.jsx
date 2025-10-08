import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import ChatInput from './ChatInput';
import Logout from './Logout';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { sendMessageRoute, recieveMessageRoute } from '../utils/APIRoutes';

export default function ChatContainer({
  currentChat,
  socket,
  isOnline = false,
}) {
  const [messages, setMessages] = useState([]);
  const scrollRef = useRef();
  const [arrivalMessage, setArrivalMessage] = useState(null);

  useEffect(async () => {
    const data = await JSON.parse(
      localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
    );
    const response = await axios.post(recieveMessageRoute, {
      from: data._id,
      to: currentChat._id,
    });
    setMessages(response.data);
  }, [currentChat]);

  useEffect(() => {
    const getCurrentChat = async () => {
      if (currentChat) {
        await JSON.parse(
          localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
        )._id;
      }
    };
    getCurrentChat();
  }, [currentChat]);

  const handleSendMsg = async (msg) => {
    const data = await JSON.parse(
      localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
    );
    socket.current.emit('send-msg', {
      to: currentChat._id,
      from: data._id,
      msg,
    });
    await axios.post(sendMessageRoute, {
      from: data._id,
      to: currentChat._id,
      message: msg,
    });

    const msgs = [...messages];
    msgs.push({ fromSelf: true, message: msg });
    setMessages(msgs);
  };

  useEffect(() => {
    if (socket.current) {
      socket.current.on('msg-recieve', (payload) => {
        const content = typeof payload === 'string' ? payload : payload.msg;
        setArrivalMessage({ fromSelf: false, message: content });
      });
    }
  }, []);

  useEffect(() => {
    arrivalMessage && setMessages((prev) => [...prev, arrivalMessage]);
  }, [arrivalMessage]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <Container>
      <div className='chat-header'>
        <div className='user-details'>
          <div className='avatar'>
            <img
              src={`data:image/svg+xml;base64,${currentChat.avatarImage}`}
              alt=''
            />
          </div>
          <div className='username'>
            <h3>{currentChat.username}</h3>
            <div className='presence'>
              <span className={`dot ${isOnline ? 'on' : 'off'}`} />{' '}
              {isOnline ? 'Active' : 'Offline'}
            </div>
          </div>
        </div>
      </div>
      <div className='chat-messages'>
        {messages.map((message) => {
          return (
            <div ref={scrollRef} key={uuidv4()}>
              <div
                className={`message ${
                  message.fromSelf ? 'sended' : 'recieved'
                }`}
              >
                <div className='content '>
                  <p>{message.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <ChatInput handleSendMsg={handleSendMsg} />
    </Container>
  );
}

const Container = styled.div`
  display: grid;
  grid-template-rows: 12% 73% 15%;
  gap: 0.4rem;
  overflow: hidden;
  background: var(--glass-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--glass-shadow);
  border-left: 1px solid var(--glass-stroke);
  @media screen and (min-width: 720px) and (max-width: 1080px) {
    grid-template-rows: 15% 70% 15%;
  }
  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 1.2rem;
    border-bottom: 1px solid var(--glass-stroke);
    .user-details {
      display: flex;
      align-items: center;
      gap: 0.9rem;
      .avatar {
        img {
          height: 2.6rem;
          width: 2.6rem;
          border-radius: 50%;
          background: #0e0f24;
          padding: 6px;
        }
      }
      .username {
        h3 {
          color: var(--text);
          font-weight: 700;
          letter-spacing: 0.3px;
        }
        .presence {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 2px;
          font-size: 0.85rem;
          color: var(--text-dim);
          .dot {
            display: inline-block;
            width: 8px;
            height: 8px;
            border-radius: 999px;
            &.on {
              background: linear-gradient(180deg, #34d399, #22c55e);
              box-shadow: 0 0 0 3px rgba(52, 211, 153, 0.12);
            }
            &.off {
              background: #6b7280;
              box-shadow: 0 0 0 3px rgba(107, 114, 128, 0.12);
            }
          }
        }
      }
    }
  }
  .chat-messages {
    padding: 1rem 1.2rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    overflow: auto;
    &::-webkit-scrollbar {
      width: 6px;
      &-thumb {
        background: linear-gradient(180deg, var(--brand), var(--brand-2));
        border-radius: 8px;
      }
    }
    .message {
      display: flex;
      align-items: center;
      .content {
        max-width: 52%;
        overflow-wrap: break-word;
        padding: 0.8rem 1rem;
        font-size: 1rem;
        border-radius: 1.1rem;
        color: var(--text);
        border: 1px solid var(--glass-stroke);
        box-shadow: 0 8px 14px rgba(0, 0, 0, 0.12);
        position: relative;
        animation: bubbleIn 160ms ease-out;
        @media screen and (min-width: 720px) and (max-width: 1080px) {
          max-width: 70%;
        }
      }
      .content:after {
        content: '';
        position: absolute;
        bottom: 0.3rem;
        width: 10px;
        height: 10px;
        transform: rotate(45deg);
        border: 1px solid var(--glass-stroke);
        border-left: none;
        border-top: none;
        background: inherit;
      }
    }
    .sended {
      justify-content: flex-end;
      .content {
        background: linear-gradient(
          180deg,
          rgba(124, 92, 255, 0.2),
          rgba(154, 134, 243, 0.1)
        );
      }
      .content:after {
        right: -5px;
      }
    }
    .recieved {
      justify-content: flex-start;
      .content {
        background: rgba(255, 255, 255, 0.85);
        color: #0e1320;
        border: 1px solid rgba(16, 18, 26, 0.08);
      }
      .content:after {
        left: -5px;
      }
    }
  }
  @keyframes bubbleIn {
    from {
      transform: translateY(4px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;
