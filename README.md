## Express + MongoDB REST API №4

### Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file (or copy from `.env.example`):

```env
PORT=3005
MONGODB_URI=mongodb://127.0.0.1:27017/bek
```

3. Start the server:

```bash
npm run dev
```

or

```bash
npm start
```

Server address: `http://127.0.0.1:3005`

### Endpoints

- `GET /users` - get all users
- `GET /users/:id` - get user by id
- `PATCH /users/:id` - update user by id
- `DELETE /users/:id` - delete user by id

- `GET /books` - get all books
- `GET /books/:id` - get book by id
- `PATCH /books/:id` - update book by id
- `DELETE /books/:id` - delete book by id

### Validation

User:
- `firstName`: string, min 2, max 20
- `lastName`: string, min 2, max 20
- `username`: string, length 5

Book:
- `title`: string, min 2, max 20
- `author`: string, min 2, max 20
- `releaseYear`: number

### Errors

- `404` JSON when route/entity not found
- `500` JSON when unexpected server error occurs
