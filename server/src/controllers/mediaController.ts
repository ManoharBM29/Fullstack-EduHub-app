import { Request, Response } from 'express';
import { prisma } from '../server';

export const getMedia = async (req: Request, res: Response) => {
  try {
    const media = await prisma.media.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(media);
  } catch (error) {
    console.error('Error fetching media:', error);
    res.status(500).json({ error: 'Failed to fetch media' });
  }
};

export const createMedia = async (req: Request, res: Response) => {
  try {
    const { url, alt } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const media = await prisma.media.create({
      data: {
        url,
        alt: alt || '',
        type: 'image'
      }
    });

    res.status(201).json(media);
  } catch (error) {
    console.error('Error creating media:', error);
    res.status(500).json({ error: 'Failed to create media' });
  }
};

export const deleteMedia = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.media.delete({
      where: { id }
    });

    res.json({ message: 'Media deleted successfully' });
  } catch (error) {
    console.error('Error deleting media:', error);
    res.status(500).json({ error: 'Failed to delete media' });
  }
};