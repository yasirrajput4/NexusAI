<div align="center">

# NexusAI

**A full-stack AI chat application with authentication and persistent conversation history.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://nexus-ai-yasir.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)](https://www.mongodb.com/atlas)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](./LICENSE)

[**Live Demo**](https://nexus-ai-yasir.vercel.app) · [Report a Bug](https://github.com/yasirrajput4/NexusAI/issues) · [Request a Feature](https://github.com/yasirrajput4/NexusAI/issues)

<img width="900" alt="NexusAI chat interface" src="https://github.com/user-attachments/assets/b3ac14bc-b426-49b4-977d-238556441f8f" />

</div>

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Project Structure](#project-structure)
- [License](#license)

## Features

| Area           | What you get                                                                 |
| -------------- | ---------------------------------------------------------------------------- |
| Authentication | Email and password sign-up, JWT sessions, bcrypt password hashing            |
| Conversations  | Create, rename, delete and clear threads, with automatic titles              |
| Persistence    | History stored in MongoDB and available from any device after sign-in        |
| Responses      | GitHub-flavored Markdown, tables, highlighted code and one-click copy        |
| Interface      | Calm dark theme, centered reading column, prompt suggestions, mobile sidebar |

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
MONGODB_URI=<your-mongodb-uri>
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

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

In a second terminal, from the project root:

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
│   ├── main.jsx        # React entry point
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

## License

Released under the [MIT License](./LICENSE). Built by [Yasir Rajput](https://github.com/yasirrajput4).
