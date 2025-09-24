import express from 'express';
import { apiKeyAuth } from '../middleware/apiKeyAuth';
import {
  getSections,
  createSection,
  updateSection,
  deleteSection,
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  getMedia,
  createMedia,
  deleteMedia,
  getMessages,
  deleteMessage
} from '../controllers';

const router = express.Router();

// All admin routes require API key authentication
router.use(apiKeyAuth);

// Sections CRUD
router.get('/sections', getSections);
router.post('/sections', createSection);
router.put('/sections/:id', updateSection);
router.delete('/sections/:id', deleteSection);

// Courses CRUD
router.get('/courses', getCourses);
router.post('/courses', createCourse);
router.put('/courses/:id', updateCourse);
router.delete('/courses/:id', deleteCourse);

// Media CRUD
router.get('/media', getMedia);
router.post('/media', createMedia);
router.delete('/media/:id', deleteMedia);

// Messages
router.get('/messages', getMessages);
router.delete('/messages/:id', deleteMessage);

export default router;