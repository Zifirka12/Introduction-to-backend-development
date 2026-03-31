import cors from 'cors';
import express from 'express';
import booksRouter from './routes/books.js';
import usersRouter from './routes/users.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFound.js';

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || /^https?:\/\/localhost(:\d+)?$/.test(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('CORS is not allowed'));
    },
  })
);

app.use(express.json());

app.use((req, res, next) => {
  console.log(req.originalUrl);
  next();
});

app.use('/users', usersRouter);
app.use('/books', booksRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;