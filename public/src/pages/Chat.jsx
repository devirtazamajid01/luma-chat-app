import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import styled from 'styled-components';
import { allUsersRoute, host } from '../utils/APIRoutes';
import ChatContainer from '../components/ChatContainer';
import Contacts from '../components/Contacts';
import Welcome from '../components/Welcome';

export default function Chat() {
  const navigate = useNavigate();
  const socket = useRef();
  const [contacts, setContacts] = useState([]);
  const [currentChat, setCurrentChat] = useState(undefined);
  const [currentUser, setCurrentUser] = useState(undefined);
  const [onlineUserIds, setOnlineUserIds] = useState([]);
  const [unreadCounts, setUnreadCounts] = useState({});
  useEffect(async () => {
    if (!localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) {
      navigate('/login');
    } else {
      setCurrentUser(
        await JSON.parse(
          localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
        )
      );
    }
  }, []);
  useEffect(() => {
    if (currentUser) {
      socket.current = io(host);
      socket.current.emit('add-user', currentUser._id);
      socket.current.emit('get-online-users');
      socket.current.on('online-users', (ids) => {
        setOnlineUserIds(ids || []);
      });
      socket.current.on('msg-recieve', (payload) => {
        const { from } =
          typeof payload === 'string' ? { from: undefined } : payload;
        if (from && (!currentChat || currentChat._id !== from)) {
          setUnreadCounts((prev) => ({
            ...prev,
            [from]: (prev[from] || 0) + 1,
          }));
        }
      });
    }
  }, [currentUser]);

  useEffect(async () => {
    if (currentUser) {
      if (currentUser.isAvatarImageSet) {
        const data = await axios.get(`${allUsersRoute}/${currentUser._id}`);
        setContacts(data.data);
      } else {
        navigate('/setAvatar');
      }
    }
  }, [currentUser]);
  const handleChatChange = (chat) => {
    setCurrentChat(chat);
    setUnreadCounts((prev) => ({ ...prev, [chat._id]: 0 }));
  };
  return (
    <>
      <Container>
        <div className='container'>
          <Contacts
            contacts={contacts}
            changeChat={handleChatChange}
            onlineUserIds={onlineUserIds}
            unreadCounts={unreadCounts}
          />
          {currentChat === undefined ? (
            <Welcome />
          ) : (
            <ChatContainer
              currentChat={currentChat}
              socket={socket}
              isOnline={onlineUserIds.includes(currentChat?._id)}
            />
          )}
        </div>
      </Container>
    </>
  );
}

const Container = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  align-items: center;
  background: transparent;
  .container {
    height: 85vh;
    width: 85vw;
    background: var(--glass-bg);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--glass-stroke);
    border-radius: 16px;
    box-shadow: var(--glass-shadow);
    display: grid;
    grid-template-columns: 25% 75%;
    @media screen and (min-width: 720px) and (max-width: 1080px) {
      grid-template-columns: 35% 65%;
    }
  }
`;
