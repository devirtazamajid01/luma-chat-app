# Luma - Realtime Chat Application

Luma is a modern, realtime chat application built with the MERN stack and Socket.io.

Key features:

- Light/dark theme toggle with persisted preference
- Beautiful glass UI with responsive layout
- Realtime messaging via Socket.io
- Online presence (Active/Offline) and unread badges per contact
- Avatar picker with customization (seed, count, hue, saturation, frame)
- Auth (register/login), profile avatar setup

## Installation Guide

### Requirements

- [Nodejs](https://nodejs.org/en/download)
- [Mongodb](https://www.mongodb.com/docs/manual/administration/install-community/)

Both should be installed and make sure mongodb is running.

### Installation

#### First Method

```shell
git clone git@github.com:devirtazamajid01/luma-chat-app.git
cd luma-chat-app
```

Now rename env files from .env.example to .env

```shell
cd public
mv .env.example .env
cd ..
cd server
mv .env.example .env
cd ..
```

Now install the dependencies (npm or yarn)

```shell
cd server
npm install
cd ..
cd public
npm install
```

We are almost done, Now just start the development server.

For Frontend

```shell
cd public
npm start
```

For Backend

Open another terminal in folder, Also make sure mongodb is running in background.

```shell
cd server
npm start
```

Done! Now open localhost:3000 in your browser.

#### Second Method (Docker)

- This method requires docker and docker-compose to be installed in your system.
- Make sure you are in the root of your project and run the following command.

```shell
docker compose build --no-cache
```

after the build is complete run the containers using the following command

```shell
docker compose up
```

Now open http://localhost:3000 in your browser. API runs at http://localhost:5000.

Environment variables:

- Frontend: `public/.env` should define `REACT_APP_LOCALHOST_KEY` (e.g., luma-user)
- Backend: `server/.env` should define `PORT=5000` and `MONGO_URL=mongodb://localhost:27017/luma`

### Seed data

Create demo users quickly:

```shell
cd server
npm run seed
```

This creates: `ir_taza`, `fahad`, `test1`, `test2`, `test3` with password `password123` and a placeholder avatar.
