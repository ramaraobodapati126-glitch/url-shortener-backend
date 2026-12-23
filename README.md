# URL Shortener Backend

A RESTful URL Shortener API built using **Node.js, Express.js, PostgreSQL, Drizzle ORM, and JWT authentication**. It allows users to register, log in, generate short URLs using custom or randomly generated shortcodes, retrieve their URLs, and delete them.

## Features

- **User Registration:** Create a new account with password hashing.
- **User Login:** Authenticate users using email and password.
- **JWT Authentication:** Secure protected API endpoints using Bearer tokens.
- **URL Shortening:** Convert long URLs into short URLs.
- **Custom Shortcodes:** Allow users to choose their own shortcodes.
- **Random Shortcodes:** Automatically generate six-character shortcodes using NanoID when a custom shortcode is not provided.
- **User URL Management:** Retrieve all URLs belonging to the authenticated user.
- **Delete URLs:** Delete a shortened URL owned by the authenticated user.
- **URL Redirection:** Redirect short URLs to their original destinations.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| PostgreSQL | Relational database |
| Drizzle ORM | Database operations |
| JWT | Authentication |
| Zod | Request validation |
| NanoID | Shortcode generation |
| Docker | Database containerization |
| Postman | API testing |

## Project Structure

```text
URL-SHORTENER/
│
├── db/
│   └── index.js
│
├── middlewares/
│   └── auth.middleware.js
│
├── models/
│   └── schema.js
│
├── routes/
│   ├── user.routes.js
│   └── url.routes.js
│
├── services/
│   └── user.services.js
│
├── utils/
│   ├── hash.js
│   └── jwttoken.js
│
├── validation/
│   └── request.validation.js
│
├── docker-compose.yml
├── drizzle.config.js
├── index.js
├── package.json
├── pnpm-lock.yaml
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ramaraobodapati126-glitch/url-shortener-backend.git
cd url-shortener-backend
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=8000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own database credentials and a secure JWT secret.

### 4. Start PostgreSQL

Configure and start your PostgreSQL database using Docker Compose:

```bash
docker compose up -d
```

Ensure that the database connection string matches your Docker configuration.

### 5. Apply database schema

```bash
pnpm drizzle-kit push
```

### 6. Start the development server

```bash
pnpm dev
```

The backend should be available at:

```text
http://localhost:8000
```

## API Endpoints

### User Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/user/signup` | Register a new user |
| POST | `/user/login` | Log in and receive JWT |

### URL Management

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/shorten` | Create a shortened URL | Required |
| GET | `/codes` | Retrieve the logged-in user's URLs | Required |
| DELETE | `/user/:id` | Delete an owned shortened URL | Required |
| GET | `/:shortcode` | Redirect to the original URL | Not required |

Protected endpoints require:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Example API Requests

### 1. User Signup

**POST** `/user/signup`

```json
{
  "firstname": "Jaideep",
  "lastname": "Naidu",
  "email": "jaideep@example.com",
  "password": "your_password"
}
```

### 2. User Login

**POST** `/user/login`

```json
{
  "email": "jaideep@example.com",
  "password": "your_password"
}
```

The response provides a JWT token. Use it for protected endpoints.

### 3. Create a Short URL

**POST** `/shorten`

```json
{
  "url": "https://www.google.com",
  "shortcode": "jaideep"
}
```

You can omit `shortcode` to generate a random six-character code.

Example response:

```json
{
  "id": "your-url-id",
  "shortcode": "jaideep",
  "targetURL": "https://www.google.com"
}
```

### 4. Retrieve Your URLs

**GET** `/codes`

Returns the shortened URLs associated with the authenticated user.

### 5. Delete a Short URL

**DELETE** `/user/YOUR_URL_ID`

Deletes the specified URL if it belongs to the authenticated user.

### 6. Redirect

Open:

```text
http://localhost:8000/jaideep
```

The server redirects you to the original URL.

## Testing

All API endpoints were tested using **Postman**.

Testing includes:
- User registration and login.
- JWT authentication.
- Custom and random shortcode generation.
- URL retrieval.
- URL deletion.
- Short URL redirection.

## Future Improvements

- React frontend and user dashboard.
- URL click analytics.
- Expiration dates for shortened URLs.
- Duplicate shortcode validation.
- Rate limiting and additional security.
- Production deployment with a public domain.

## Author

**Jaideep Naidu**

GitHub: https://github.com/ramaraobodapati126-glitch

---

*This project was developed as a backend development project to practice REST APIs, authentication, database integration, and Docker-based development.*
