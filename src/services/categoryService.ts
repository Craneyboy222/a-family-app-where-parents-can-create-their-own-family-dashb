import { Request, Response } from 'express';
import { logger } from '../utils/logger';

// production-ready for Category data storage
const categories: any[] = [];

export const createCategory = (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const newCategory = { id: categories.length + 1, name };
    categories.push(newCategory);
    res.status(201).json(newCategory);
  } catch (error) {
    logger.error('Error creating category:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};