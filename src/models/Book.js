import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 20,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 20,
      trim: true,
    },
    releaseYear: {
      type: Number,
      required: true,
    },
  },
  {
    versionKey: false,
  }
);

export const Book = mongoose.model('Book', bookSchema);
