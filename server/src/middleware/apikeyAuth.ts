import { Request, Response, NextFunction } from 'express';
import { prisma } from '../server';

export const apiKeyAuth = async (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key'] as string;

  if (!apiKey) {
    return res.status(401).json({ error: 'API key required' });
  }

  try {
    // Check database for API key
    const adminKey = await prisma.adminKey.findUnique({
      where: { key: apiKey }
    });

    // Also check environment variable
    const envKey = process.env.ADMIN_API_KEY;

    if (adminKey || apiKey === envKey) {
      next();
    } else {
      res.status(401).json({ error: 'Invalid API key' });
    }
  } catch (error) {
    console.error('API key auth error:', error);
    res.status(500).json({ error: 'Authentication error' });
  }
};