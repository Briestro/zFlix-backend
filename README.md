# zFlix API

RESTful backend for **zFlix**, a movie catalog app. It handles user authentication, a movie catalog managed by admins, and comments from signed-in users.

This API powers the [zFlix web app](https://github.com/Briestro/zFlix-frontend).

## Tech Stack

- **Node.js** and **Express 5**
- **MongoDB** with **Mongoose**
- **JWT** authentication (`jsonwebtoken`) and **bcryptjs** password hashing
- **CORS** enabled for the hosted frontend

## Features

- User registration and login with JWT access tokens
- Role-based access: only admins can add, update, or delete movies
- Movie catalog with title, director, year, genre, and description
- Comments on movies from signed-in users

## Getting Started

### Prerequisites

- Node.js 20 or later
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### Installation

```bash
git clone https://github.com/Briestro/zFlix-backend.git
cd zFlix-backend
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=4000
MONGODB_STRING=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key
```

### Run

```bash
npm start
```

For development with auto-reload, use `npm run dev`. The API runs at `http://localhost:4000`.

## API Endpoints

Protected routes require the header `Authorization: Bearer <token>`.

### Users — `/users`

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| POST | `/register` | Public | Register a new user |
| POST | `/login` | Public | Log in and receive an access token |

### Movies — `/movies`

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| GET | `/getMovies` | User | List all movies |
| GET | `/getMovie/:id` | User | Get a single movie |
| POST | `/addMovie` | Admin | Add a movie |
| PUT | `/updateMovie/:id` | Admin | Update a movie |
| DELETE | `/deleteMovie/:id` | Admin | Delete a movie |
| POST | `/addComment/:id` | User | Add a comment to a movie |
| GET | `/getComments/:id` | User | Get a movie's comments |

## Data Models

- **User:** email, hashed password, admin flag
- **Movie:** title, director, year, genre, description, and embedded comments

## Project Structure

```
├── models/       # Mongoose schemas (User, Movie)
├── routes/       # User and movie routes
├── auth.js       # JWT verification middleware
└── index.js      # App entry point
```

## Deployment

The API runs on **Render** with a **MongoDB Atlas** database. The frontend is hosted separately on Vercel.

## Author

**Brian Kelly Roque**
