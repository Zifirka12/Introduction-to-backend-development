import { Router } from 'express';
import {
  deleteBookById,
  getBookById,
  getBooks,
  updateBookById,
} from '../controllers/booksController.js';

const booksRouter = Router();

booksRouter.get('/', getBooks);
booksRouter.get('/:id', getBookById);
booksRouter.patch('/:id', updateBookById);
booksRouter.delete('/:id', deleteBookById);

export default booksRouter;
