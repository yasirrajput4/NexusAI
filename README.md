<div align="center">

# NexusAI

**A full-stack AI chat application with authentication and persistent conversation history.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://nexus-ai-yasir.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs)](https://nodejs.org)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](./LICENSE)

[Live Demo](https://nexus-ai-yasir.vercel.app) · [Report a Bug](https://github.com/yasirrajput4/NexusAI/issues) · [Request a Feature](https://github.com/yasirrajput4/NexusAI/issues)

<!-- TODO: replace with a screenshot of the current UI -->

![NexusAI chat interface](https://github.com/user-attachments/assets/6e8d6bba-4dae-412a-b863-1e6647b7a06b)

</div>

## Overview

NexusAI is a chat interface for GPT-OSS 120B, served through the Groq API. Each user has a private set of conversations stored in MongoDB. The Groq API key stays on the server and is never exposed to the browser.

## Features

- **Authentication:** email and password sign-up with JWT sessions. Passwords are hashed with bcrypt.
- **Conversations:** create, rename, delete and clear threads. Titles are generated from the first message.
- **Persistence:** chat history is stored in the database and available after signing in on another device.
- **Rich responses:** GitHub-flavored Markdown (including tables), syntax-highlighted code and one-click copy.
- **Interface:** a calm dark theme, a readable centered chat column, prompt suggestions and a mobile sidebar.

## Architecture

```
React client (Vercel)
        │  HTTPS + JWT
        ▼
Express API (Render) ──► Groq API (GPT-OSS 120B)
        │
        ▼
MongoDB Atlas (users, threads)
```

## Tech Stack

| Layer          | Technology                                           |
| -------------- | ---------------------------------------------------- |
| Frontend       | React 19, Vite 6, Tailwind CSS v4                    |
| Rendering      | react-markdown, remark-gfm, react-syntax-highlighter |
| Backend        | Node.js, Express 4                                   |
| Database       | MongoDB Atlas, Mongoose 8                            |
| Authentication | JSON Web Tokens, bcryptjs                            |
| AI inference   | Groq API                                             |
| Hosting        | Vercel (frontend), Render (backend)                  |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A [Groq API key](https://console.groq.com)

### 1. Clone the repository

```bash
git clone https://github.com/yasirrajput4/NexusAI.git
cd NexusAI
```

### 2. Start the backend

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/nexusai
JWT_SECRET=<long-random-string>
JWT_EXPIRES_IN=7d
GROQ_API_KEY=<your-groq-api-key>
FRONTEND_URL=http://localhost:5173
```

```bash
cd backend
npm install
npm run dev
```

### 3. Start the frontend

In a second terminal, from the repository root, create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

### Scripts

| Directory  | Command         | Description                  |
| ---------- | --------------- | ---------------------------- |
| `backend`  | `npm run dev`   | Start the API in watch mode  |
| `backend`  | `npm start`     | Start the API for production |
| `frontend` | `npm run dev`   | Start the Vite dev server    |
| `frontend` | `npm run build` | Create a production build    |
| `frontend` | `npm run lint`  | Run ESLint                   |

## API Reference

Routes marked ✓ require an `Authorization: Bearer <token>` header.

| Method   | Endpoint             | Auth | Description                     |
| -------- | -------------------- | :--: | ------------------------------- |
| `POST`   | `/api/auth/register` |      | Create an account               |
| `POST`   | `/api/auth/login`    |      | Sign in and receive a token     |
| `GET`    | `/api/auth/me`       |  ✓   | Get the current user            |
| `GET`    | `/api/threads`       |  ✓   | List threads (without messages) |
| `GET`    | `/api/threads/:id`   |  ✓   | Get a thread with its messages  |
| `POST`   | `/api/threads`       |  ✓   | Create a thread                 |
| `PATCH`  | `/api/threads/:id`   |  ✓   | Rename a thread                 |
| `DELETE` | `/api/threads/:id`   |  ✓   | Delete a thread                 |
| `DELETE` | `/api/threads`       |  ✓   | Delete all threads              |
| `POST`   | `/api/chat`          |  ✓   | Send messages and get a reply   |
| `GET`    | `/health`            |      | Health check                    |

## Project Structure

```
NexusAI/
├── frontend/src/
│   ├── components/     # Auth page, sidebar, chat, messages, composer
│   ├── hooks/          # useAuth, useThreads, useGroqAPI
│   ├── App.jsx         # Auth gate and layout
│   ├── index.css       # Design tokens and global styles
│   └── constants.js    # API base URL
└── backend/src/
    ├── controllers/    # Auth, thread and chat logic
    ├── routes/         # API routes
    ├── models/         # User and Thread schemas
    ├── middleware/     # JWT protection and error handling
    ├── utils/          # Database connection
    └── index.js        # Server entry point
```

## Deployment

### Backend (Render)

1. Create a Web Service from this repository and set **Root Directory** to `backend`.
2. Set the build command to `npm install` and the start command to `npm start`.
3. Add the variables from `backend/.env`. Set `FRONTEND_URL` to your Vercel URL, without a trailing slash.

### Frontend (Vercel)

1. Import the repository and set **Root Directory** to `frontend`.
2. Add `VITE_API_BASE_URL` with your Render service URL.
3. Deploy. Redeploy whenever this variable changes, since it is applied at build time.

## Known Limitations

- Replies are not streamed and are capped at 1,024 tokens.
- The model sees only recent history (about 24,000 characters), so it can forget early parts of a long chat.
- Chat requests are limited to 1 MB.
- Email addresses are not verified, and there is no password reset.
- The JWT is stored in `localStorage`.
- On Render's free tier, the first request after inactivity can be slow.

## Roadmap

- [ ] Streaming responses
- [ ] Summaries of older messages in long chats
- [ ] Email verification and password reset
- [ ] Model selection

## License

Released under the [MIT License](./LICENSE). Built by [Yasir Rajput](https://github.com/yasirrajput4).
