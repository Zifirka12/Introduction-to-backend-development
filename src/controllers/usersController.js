import mongoose from 'mongoose';
import { User } from '../models/User.js';

function ensureValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function getUsers(req, res, next) {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req, res, next) {
  try {
    const { id } = req.params;

    if (!ensureValidId(id)) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}

export async function updateUserById(req, res, next) {
  try {
    const { id } = req.params;

    if (!ensureValidId(id)) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    const user = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}

export async function deleteUserById(req, res, next) {
  try {
    const { id } = req.params;

    if (!ensureValidId(id)) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: 'Entity not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}
