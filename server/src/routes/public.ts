
import express from 'express';
import { prisma } from '../server';

const router = express.Router();

// Get site data including sections and courses
router.get('/site', async (req, res) => {
  try {
    const [sections, courses] = await Promise.all([
      prisma.section.findMany({
        where: { visible: true },
        orderBy: { order: 'asc' }
      }),
      prisma.course.findMany({
        orderBy: { createdAt: 'desc' }
      })
    ]);

    res.json({ sections, courses });
  } catch (error) {
    console.error('Error fetching site data:', error);
    res.status(500).json({ error: 'Failed to fetch site data' });
  }
});

// Get all courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await prisma.course.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// Get course by slug
router.get('/courses/:slug', async (req, res) => {
  try {
    const course = await prisma.course.findUnique({
      where: { slug: req.params.slug }
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ error: 'Failed to fetch course' });
  }
});

// Submit contact message
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const contactMessage = await prisma.contactMessage.create({
      data: { name, email, message }
    });

    res.status(201).json({ message: 'Contact message submitted successfully', data: contactMessage });
  } catch (error) {
    console.error('Error submitting contact message:', error);
    res.status(500).json({ error: 'Failed to submit contact message' });
  }
});

export default router;