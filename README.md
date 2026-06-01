# ✍️ Scalable Blog App API

A RESTful backend API built with Node.js, Express, and MongoDB for a full-featured scalable blog platform.

## 🚀 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** Helmet, CORS, Rate Limiting
- **Logging:** Morgan
- **Extras:** Auto slug generation, read-time estimation, nested comments

---

## ⚙️ Setup & Installation

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Rename `.env.example` to `.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Run the server

```bash
npm run dev    # Development
npm start      # Production
```

---

## 📡 API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint           | Description          | Access  |
|--------|--------------------|----------------------|---------|
| POST   | /api/auth/register | Register new user    | Public  |
| POST   | /api/auth/login    | Login user           | Public  |
| GET    | /api/auth/me       | Get my profile       | Private |
| PUT    | /api/auth/me       | Update my profile    | Private |

### Post Routes (`/api/posts`)

| Method | Endpoint                    | Description                    | Access          |
|--------|-----------------------------|--------------------------------|-----------------|
| GET    | /api/posts                  | Get all published posts        | Public          |
| GET    | /api/posts/slug/:slug       | Get post by slug               | Public          |
| GET    | /api/posts/stats            | Get blog statistics            | Admin only      |
| GET    | /api/posts/my-posts         | Get my posts (all statuses)    | Private         |
| POST   | /api/posts                  | Create new post                | Author/Admin    |
| GET    | /api/posts/:id              | Get post by ID                 | Public/Private  |
| PUT    | /api/posts/:id              | Update post                    | Owner/Admin     |
| DELETE | /api/posts/:id              | Delete post                    | Owner/Admin     |
| POST   | /api/posts/:id/like         | Like / Unlike a post           | Private         |
| GET    | /api/posts/:postId/comments | Get comments for a post        | Public          |
| POST   | /api/posts/:postId/comments | Add comment to a post          | Private         |

### Comment Routes (`/api/comments`)

| Method | Endpoint                 | Description              | Access        |
|--------|--------------------------|--------------------------|---------------|
| PUT    | /api/comments/:id        | Update comment           | Owner/Admin   |
| DELETE | /api/comments/:id        | Delete comment           | Owner/Admin   |
| POST   | /api/comments/:id/like   | Like / Unlike comment    | Private       |

---

## 🔍 Query Parameters for GET /api/posts

| Parameter | Example              | Description             |
|-----------|----------------------|-------------------------|
| category  | ?category=technology | Filter by category      |
| tag       | ?tag=nodejs          | Filter by tag           |
| author    | ?author=userId       | Filter by author        |
| search    | ?search=express api  | Full-text search        |
| status    | ?status=draft        | Filter by status        |
| page      | ?page=2              | Pagination              |
| limit     | ?limit=5             | Results per page        |
| sortBy    | ?sortBy=views        | Sort field              |
| order     | ?order=desc          | asc / desc              |

---

## 🔐 Authentication

All protected routes require:
```
Authorization: Bearer <your_token>
```

**Roles:** `reader` → `author` → `admin`

---

## 🌟 Special Features

- **Auto slug** generated from post title (URL-friendly)
- **Read time** auto-calculated from word count
- **Auto excerpt** generated from content if not provided
- **Nested comments** — replies to comments supported
- **Like/Unlike toggle** on both posts and comments
- **View counter** increments on every post fetch
- **Cascade delete** — deleting a post removes all its comments

---

## 🌐 Deployment on Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo and set env variables
4. Build: `npm install` | Start: `node server.js`

---

## 📂 Folder Structure

```
scalable-blog-app/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── postController.js
│   └── commentController.js
├── middleware/
│   ├── auth.js
│   ├── errorHandler.js
│   └── logger.js
├── models/
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
├── routes/
│   ├── auth.js
│   ├── posts.js
│   └── comments.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```
