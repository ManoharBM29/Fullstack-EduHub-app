import { Request, Response } from 'express';
import { prisma } from '../server';

export const getSections = async (req: Request, res: Response) => {
  try {
    const sections = await prisma.section.findMany({
      orderBy: { order: 'asc' }
    });
    res.json(sections);
  } catch (error) {
    console.error('Error fetching sections:', error);
    res.status(500).json({ error: 'Failed to fetch sections' });
  }
};

export const createSection = async (req: Request, res: Response) => {
  try {
    const { slug, title, content, order, visible } = req.body;

    const section = await prisma.section.create({
      data: { slug, title, content, order: order || 0, visible: visible !== false }
    });

    res.status(201).json(section);
  } catch (error) {
    console.error('Error creating section:', error);
    res.status(500).json({ error: 'Failed to create section' });
  }
};

export const updateSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { slug, title, content, order, visible } = req.body;

    const section = await prisma.section.update({
      where: { id },
      data: { slug, title, content, order, visible }
    });

    res.json(section);
  } catch (error) {
    console.error('Error updating section:', error);
    res.status(500).json({ error: 'Failed to update section' });
  }
};

export const deleteSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.section.delete({
      where: { id }
    });

    res.json({ message: 'Section deleted successfully' });
  } catch (error) {
    console.error('Error deleting section:', error);
    res.status(500).json({ error: 'Failed to delete section' });
  }
};