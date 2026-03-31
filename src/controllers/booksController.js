import mongoose from 'mongoose';
import { Book } from '../models/Book.js';

function ensureValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function getBooks(req, res, next) {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
}

export async function getBookById(req, res, next) {
  try {
    const { id } = req.params;

    if (!ensureValidId(id)) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    return res.status(200).json(book);
  } catch (error) {
    return next(error);
  }
}

export async function updateBookById(req, res, next) {
  try {
    const { id } = req.params;

    if (!ensureValidId(id)) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    const book = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!book) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    return res.status(200).json(book);
  } catch (error) {
    return next(error);
  }
}

export async function deleteBookById(req, res, next) {
  try {
    const { id } = req.params;

    if (!ensureValidId(id)) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    const book = await Book.findByIdAndDelete(id);
    if (!book) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    return res.status(200).json(book);
  } catch (error) {
    return next(error);
  }
}
