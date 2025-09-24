import express from 'express';
import { prisma } from '../server';

const router = express.Router();

// Admin login (API key verification)
router.post('/login', async (req, res) => {
  try {
    const { key } = req.body;

    if (!key) {
      return res.status(400).json({ error: 'API key is required' });
    }

    // Check if key exists in database or matches environment variable
    const adminKey = await prisma.adminKey.findUnique({
      where: { key }
    });

    const envKey = process.env.ADMIN_API_KEY;

    if (adminKey || key === envKey) {
      res.json({ 
        success: true, 
        message: 'Authentication successful',
        user: { name: adminKey?.name || 'Admin' }
      });
    } else {
      res.status(401).json({ error: 'Invalid API key' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

export default router;