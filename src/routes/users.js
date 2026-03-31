import { Router } from 'express';
import {
  deleteUserById,
  getUserById,
  getUsers,
  updateUserById,
} from '../controllers/usersController.js';

const usersRouter = Router();

usersRouter.get('/', getUsers);
usersRouter.get('/:id', getUserById);
usersRouter.patch('/:id', updateUserById);
usersRouter.delete('/:id', deleteUserById);

export default usersRouter;
