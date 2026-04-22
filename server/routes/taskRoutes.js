import express from 'express';
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  assignTask,
} from '../controllers/taskController.js';
import { protect, authorize } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.use(protect); // All routes require authentication

router.route('/')
  .get(getTasks)
  .post(upload.single('image'), createTask);

router.route('/:id')
  .get(getTask)
  .put(upload.single('image'), updateTask)
  .delete(deleteTask);

router.put('/:id/assign', authorize('admin', 'moderator'), assignTask);

export default router;